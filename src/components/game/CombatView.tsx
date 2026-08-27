import { useEffect, useRef, useState } from "react";
import { CircleHelp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMBAT_SKILLS, CONTROL_LINES, GATES } from "@/game/content";
import { SYNERGIES } from "@/game/synergy";
import { useGame } from "@/game/store";
import { sfxHit, sfxSkill, sfxWin, sfxLose, sfxUi, sfxWave, sfxWaveSoft, sfxSynergy } from "@/game/audio";
import { cn } from "@/lib/utils";
import type { CombatInput } from "@/game/combat";
import type { VfxEvent } from "@/game/types";
import { Bar } from "./bits";
import { DungeonMap } from "./DungeonMap";
import { EventOverlay, SystemTicker } from "./EventOverlay";

export function CombatView() {
  const combat = useGame((s) => s.combat);
  const combatTick = useGame((s) => s.combatTick);
  const setCombatAuto = useGame((s) => s.setCombatAuto);
  const finishCombat = useGame((s) => s.finishCombat);
  const retreatCombat = useGame((s) => s.retreatCombat);
  const settings = useGame((s) => s.settings);
  const seenHelp = useGame((s) => s.seenHelp);
  const dismissHelp = useGame((s) => s.dismissHelp);
  const inputRef = useRef<CombatInput>({});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastResult = useRef<string>("ongoing");
  const lastWave = useRef(1);
  const synOnce = useRef(false);
  const [help, setHelp] = useState(false);
  const [mapOpen, setMapOpen] = useState(true);

  useEffect(() => {
    if (!seenHelp && settings.combatHelp) setHelp(true);
  }, [seenHelp, settings.combatHelp]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const input = inputRef.current;
      inputRef.current = {};
      combatTick(dt, input);
      const c = useGame.getState().combat;
      if (c) {
        for (const v of c.vfx) {
          if (v.life > v.max - dt * 1.5) {
            if (v.kind === "hit" || v.kind === "crit") sfxHit(v.kind === "crit");
            if (v.kind === "wave" && c.wave !== lastWave.current) {
              lastWave.current = c.wave;
              if (c.wave <= 1) sfxWave();
              else sfxWaveSoft();
            }
            if (v.kind === "synergy" && !synOnce.current) {
              synOnce.current = true;
              sfxSynergy();
            }
          }
        }
        if (settings.haptics && c.shake > 0.4 && navigator.vibrate) navigator.vibrate(8);
        drawVfx(canvasRef.current, c.vfx, settings.shake && !settings.reducedJuice ? c.shake : 0);
        if (c.result !== lastResult.current) {
          lastResult.current = c.result;
          if (c.result === "victory") {
            const first = useGame.getState().lifetime.clears === 0;
            sfxWin(!first);
          }
          if (c.result === "defeat") sfxLose();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [combatTick, settings.haptics, settings.shake, settings.reducedJuice]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const map: Record<string, CombatInput["skill"]> = {
        Digit1: "slash",
        Digit2: "bind",
        Digit3: "pulse",
        Digit4: "step",
        KeyQ: "potion",
        Space: "potion",
      };
      if (map[e.code]) {
        e.preventDefault();
        sfxSkill(map[e.code] ?? "slash");
        inputRef.current = { ...inputRef.current, skill: map[e.code] };
      }
      if (e.code === "KeyA") {
        e.preventDefault();
        const cur = useGame.getState().combat;
        if (cur) setCombatAuto(!cur.auto);
      }
      if (e.code === "Escape") {
        e.preventDefault();
        retreatCombat();
      }
      if (e.code === "Slash" || e.code === "KeyH") {
        e.preventDefault();
        setHelp((h) => !h);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [retreatCombat, setCombatAuto]);

  if (!combat) return null;
  const gate = GATES[combat.gateId];
  const player = combat.allies.find((a) => a.id === "player");
  const foe = combat.enemies.filter((e) => !e.dead)[0] ?? combat.enemies[0];
  const party = combat.allies.filter((a) => a.id !== "player");
  const over = combat.result !== "ongoing";
  const synNames = combat.synergyIds
    .map((id) => SYNERGIES.find((s) => s.id === id)?.name)
    .filter(Boolean);

  const cast = (skill: CombatInput["skill"]) => {
    if (over) return;
    sfxSkill(skill ?? "slash");
    inputRef.current = { ...inputRef.current, skill };
  };

  const shake = settings.shake && !settings.reducedJuice ? combat.shake * combat.shake * 8 : 0;
  const ox = Math.sin(combat.t * 37) * shake;
  const oy = Math.cos(combat.t * 29) * shake;

  return (
    <div className="relative min-h-dvh overflow-hidden bg-bg">
      <img src={gate.art} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/30" />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div
        className="relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col"
        style={{ transform: `translate(${ox}px, ${oy}px)` }}
      >
        <header className="flex items-start justify-between gap-3 px-4 pt-[max(0.8rem,env(safe-area-inset-top))]">
          <div className="min-w-0">
            <p className="font-display text-sm tracking-wide text-accent uppercase">{gate.name}</p>
            <p className="text-xs text-muted">
              Wave {combat.wave}/{combat.waveCount}
              {combat.dungeon ? ` · ${combat.dungeon.algo === "cellular" ? "cavern" : "chambers"}` : ""}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-xl border border-border text-muted"
              onClick={() => setHelp(true)}
              aria-label="Controls"
            >
              <CircleHelp className="size-4" strokeWidth={1.75} />
            </button>
            <Button size="sm" variant="ghost" className="shrink-0" onClick={retreatCombat}>
              Retreat
            </Button>
          </div>
        </header>

        {combat.dungeon && mapOpen && (
          <button
            type="button"
            className="mx-4 mt-2 max-w-[11rem]"
            onClick={() => setMapOpen(false)}
            aria-label="Hide dungeon map"
          >
            <DungeonMap dungeon={combat.dungeon} compact className="shadow-void" />
          </button>
        )}
        {combat.dungeon && !mapOpen && (
          <button
            type="button"
            className="mx-4 mt-2 self-start rounded-md border border-border px-2 py-1 text-[10px] tracking-wide text-muted uppercase"
            onClick={() => setMapOpen(true)}
          >
            Map
          </button>
        )}

        {(() => {
          const msg = combat.messages.at(-1);
          if (!msg || combat.t - msg.born > 4.2) return null;
          return <SystemTicker kicker={msg.kicker} text={msg.text} />;
        })()}

        {synNames.length > 0 && combat.t < 3 && (
          <p className="animate-ticker mx-4 mt-2 rounded-lg border border-shadow/40 bg-surface/80 px-3 py-1.5 text-center text-[11px] tracking-wide text-shadow">
            {synNames.join(" · ")}
          </p>
        )}

        <div className="flex flex-1 items-end justify-between gap-3 px-4 pb-2 pt-6">
          <Fighter
            art={player?.art ?? "/art/hero.jpg"}
            name={player?.name ?? "You"}
            hp={player?.hp ?? 0}
            max={player?.maxHp ?? 1}
            flash={Boolean(player?.flash)}
            align="left"
            party={party.map((p) => ({ art: p.art, hp: p.hp / p.maxHp, dead: p.dead }))}
            invuln={combat.invuln > 0}
          />
          <Fighter
            art={foe?.art ?? "/art/enemies/goblin.jpg"}
            name={foe?.name ?? "—"}
            hp={foe?.hp ?? 0}
            max={foe?.maxHp ?? 1}
            flash={Boolean(foe?.flash)}
            align="right"
            boss={foe?.isBoss}
            waiting={combat.enemies.filter((e) => !e.dead).slice(1).map((e) => e.art)}
          />
        </div>

        <div className="relative z-10 border-t border-border bg-bg/90 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md">
          <div className="mb-3 flex items-center gap-2">
            <span className="w-7 text-[10px] text-mp uppercase">MP</span>
            <Bar value={combat.mana} max={combat.maxMana} color="bg-mp" className="h-2 flex-1" />
            <span className="text-[10px] text-muted tabular">
              {Math.floor(combat.mana)}/{combat.maxMana}
            </span>
            <button
              type="button"
              className={cn(
                "min-h-11 rounded-md border px-2 py-1 text-[10px] tracking-wide uppercase",
                combat.auto ? "border-accent text-accent" : "border-border text-muted",
              )}
              onClick={() => setCombatAuto(!combat.auto)}
            >
              Auto
            </button>
            <button
              type="button"
              disabled={over || combat.potions <= 0}
              onClick={() => cast("potion")}
              className="min-h-11 rounded-md border border-border px-2 py-1 text-[10px] tracking-wide uppercase text-hp"
            >
              Vial ×{combat.potions}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {COMBAT_SKILLS.map((sk) => {
              const cd = combat.skillCd[sk.id] ?? 0;
              const ready = cd <= 0 && combat.mana >= sk.mana && !over;
              return (
                <button
                  key={sk.id}
                  type="button"
                  disabled={!ready}
                  onClick={() => cast(sk.id)}
                  className={cn(
                    "relative flex h-14 flex-col items-center justify-center rounded-xl border text-[11px] leading-tight whitespace-nowrap transition-transform duration-150 active:scale-[0.96]",
                    ready ? "border-accent/40 bg-accent/10 text-fg" : "border-border bg-raised text-muted",
                  )}
                >
                  <span className="font-medium">{sk.name}</span>
                  <span className="text-[10px] text-muted">
                    {sk.mana} · {sk.key}
                  </span>
                  {cd > 0 && (
                    <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-bg/55 font-medium tabular">
                      {cd.toFixed(1)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {help && (
        <div className="absolute inset-0 z-30 flex items-end justify-center bg-bg/70 p-4 backdrop-blur-sm sm:items-center">
          <div className="animate-pop w-full max-w-md rounded-[28px] border border-border bg-surface p-6">
            <p className="font-display text-[11px] tracking-[0.3em] text-accent uppercase">Controls</p>
            <h2 className="mt-2 font-display text-2xl">How to fight</h2>
            <ul className="mt-4 space-y-2">
              {CONTROL_LINES.map((row) => (
                <li key={row.k} className="flex justify-between gap-3 border-b border-border py-2 text-sm">
                  <span className="text-fg">{row.k}</span>
                  <span className="text-right text-muted">{row.v}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">
              Speed {settings.combatSpeed.toFixed(1)}× · damage numbers{" "}
              {settings.damageNumbers ? "on" : "off"}
            </p>
            <Button
              variant="accent"
              size="lg"
              className="mt-5 w-full"
              onClick={() => {
                sfxUi();
                setHelp(false);
                if (!seenHelp) dismissHelp();
              }}
            >
              Understood
            </Button>
          </div>
        </div>
      )}

      {combat.encounter && combat.result === "ongoing" && <EventOverlay />}

      {over && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg/70 px-6 backdrop-blur-sm">
          <div className="animate-pop w-full max-w-sm rounded-[28px] border border-border bg-surface p-6 text-center">
            <p className="font-display text-[11px] tracking-[0.3em] text-accent uppercase">System</p>
            <h2 className="mt-2 font-display text-3xl">
              {combat.result === "victory" ? "Gate cleared" : "Withdrawn"}
            </h2>
            {combat.result === "victory" && (
              <p className="mt-3 text-sm text-muted">
                +{combat.rewards.gold} gold · +{combat.rewards.exp} xp · +{combat.rewards.essence} essence
              </p>
            )}
            <Button
              variant="accent"
              size="lg"
              className="mt-6 w-full"
              onClick={() => {
                sfxUi();
                finishCombat();
              }}
            >
              {combat.result === "victory" ? "Collect" : "Return"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Fighter({
  art,
  name,
  hp,
  max,
  flash,
  align,
  party,
  boss,
  waiting,
  invuln,
}: {
  art: string;
  name: string;
  hp: number;
  max: number;
  flash: boolean;
  align: "left" | "right";
  party?: { art: string; hp: number; dead: boolean }[];
  boss?: boolean;
  waiting?: string[];
  invuln?: boolean;
}) {
  return (
    <div className={cn("w-[46%]", align === "right" && "text-right")}>
      {party && party.length > 0 && (
        <div className={cn("mb-2 flex gap-1", align === "right" && "justify-end")}>
          {party.map((p, i) => (
            <span key={i} className="relative">
              <img
                src={p.art}
                alt=""
                className={cn(
                  "size-8 rounded-full object-cover ring-1 ring-shadow/50",
                  p.dead && "opacity-30 grayscale",
                )}
              />
              <span className="absolute inset-x-1 bottom-0 h-0.5 overflow-hidden rounded-full bg-inset">
                <span className="block h-full bg-hp" style={{ width: `${Math.max(0, p.hp) * 100}%` }} />
              </span>
            </span>
          ))}
        </div>
      )}
      {waiting && waiting.length > 0 && (
        <div className={cn("mb-2 flex gap-1", align === "right" ? "justify-end" : "")}>
          {waiting.map((src, i) => (
            <img key={i} src={src} alt="" className="size-6 rounded-full object-cover opacity-60 ring-1 ring-border" />
          ))}
        </div>
      )}
      <div className={cn("relative", boss && "boss-ring")}>
        <img
          src={art}
          alt=""
          className={cn(
            "fighter-bob h-44 w-full rounded-[22px] object-cover object-top ring-1 sm:h-56",
            boss ? "ring-danger/50" : "ring-border",
            flash && "hit-flash",
            invuln && "opacity-80 ring-2 ring-accent",
          )}
        />
      </div>
      <p className="mt-2 truncate font-display text-sm">{name}</p>
      <Bar value={hp} max={max} color={align === "left" ? "bg-hp" : "bg-danger"} className="mt-1 h-2.5" />
      <p className="text-[10px] text-muted tabular">
        {Math.max(0, Math.ceil(hp))}/{Math.ceil(max)}
      </p>
    </div>
  );
}

function drawVfx(
  canvas: HTMLCanvasElement | null,
  vfx: VfxEvent[],
  shake: number,
) {
  if (!canvas) return;
  const parent = canvas.parentElement;
  if (!parent) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = parent.clientWidth;
  const h = parent.clientHeight;
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, Math.sin(performance.now() / 40) * shake * 6, Math.cos(performance.now() / 53) * shake * 6);
  ctx.clearRect(-20, -20, w + 40, h + 40);
  for (const v of vfx) {
    const a = Math.max(0, v.life / v.max);
    const x = v.x * w;
    const y = v.y * h - (1 - a) * 36;
    if (v.kind === "slash") {
      ctx.strokeStyle = `rgba(62,165,255,${a})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 40, y - 30);
      ctx.quadraticCurveTo(x, y + 10, x + 50, y - 20);
      ctx.stroke();
    } else if (v.kind === "pulse" || v.kind === "bind" || v.kind === "synergy" || v.kind === "wave") {
      ctx.strokeStyle = `rgba(123,108,255,${a * 0.8})`;
      ctx.lineWidth = v.kind === "wave" ? 1.5 : 2;
      ctx.beginPath();
      ctx.arc(x, y, 20 + (1 - a) * 70, 0, Math.PI * 2);
      ctx.stroke();
    } else if (v.kind === "step") {
      ctx.fillStyle = `rgba(232,237,247,${a * 0.25})`;
      ctx.fillRect(0, 0, w, h);
    } else if (v.kind === "spark") {
      ctx.fillStyle = v.color;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(x, y, 3 + (1 - a) * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (v.kind === "heal") {
      ctx.strokeStyle = `rgba(62,207,142,${a})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 12 + (1 - a) * 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (v.text) {
      ctx.font = v.kind === "crit" ? "700 22px Outfit, sans-serif" : "600 16px Outfit, sans-serif";
      ctx.fillStyle = v.color;
      ctx.globalAlpha = a;
      ctx.textAlign = "center";
      ctx.fillText(v.text, x, y);
      ctx.globalAlpha = 1;
    }
  }
}
