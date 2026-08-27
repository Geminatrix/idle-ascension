import { Button } from "@/components/ui/button";
import { ITEMS, SKILL_LIST, STAT_HINT, STAT_LABEL } from "@/game/content";
import { BAG_DEFS } from "@/game/events";
import { expToNext, fmt, forgeCost, skillCost, STAT_IDS } from "@/game/formulas";
import { useGame } from "@/game/store";
import type { BagId, Derived, SkillPath } from "@/game/types";
import { applySettingsAudio, musicInfo, sfxUi } from "@/game/audio";
import { cn } from "@/lib/utils";
import { rankAtLeast } from "@/game/formulas";
import { MusicBars } from "../bits";

const PATHS: { id: SkillPath; label: string }[] = [
  { id: "shadow", label: "Shadow" },
  { id: "combat", label: "Combat" },
  { id: "army", label: "Army" },
];

export function SystemScreen({ derived }: { derived: Derived }) {
  const player = useGame((s) => s.player);
  const skills = useGame((s) => s.skills);
  const inventory = useGame((s) => s.inventory);
  const bag = useGame((s) => s.bag);
  const buffs = useGame((s) => s.buffs);
  const potions = useGame((s) => s.potions);
  const resources = useGame((s) => s.resources);
  const settings = useGame((s) => s.settings);
  const quests = useGame((s) => s.quests);
  const allocateStat = useGame((s) => s.allocateStat);
  const buySkill = useGame((s) => s.buySkill);
  const equipItem = useGame((s) => s.equipItem);
  const upgradeItem = useGame((s) => s.upgradeItem);
  const useBagItem = useGame((s) => s.useBagItem);
  const claimDaily = useGame((s) => s.claimDaily);
  const patchSettings = useGame((s) => s.patchSettings);
  const newHunter = useGame((s) => s.newHunter);
  const exportSaveJson = useGame((s) => s.exportSaveJson);
  const importSaveJson = useGame((s) => s.importSaveJson);
  const track = musicInfo();

  const patch = (p: Partial<typeof settings>) => {
    patchSettings(p);
    applySettingsAudio({ ...settings, ...p });
    sfxUi();
  };

  return (
    <div className="space-y-6">
      <section>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl">Status</h2>
          <p className="text-sm text-muted">
            {player.unspent > 0 ? `${player.unspent} points waiting` : `Lv ${player.level}`}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <StatChip label="ATK" value={fmt(derived.atk)} />
          <StatChip label="DEF" value={fmt(derived.def)} />
          <StatChip label="HP" value={fmt(derived.hp)} />
          <StatChip label="CRIT" value={`${derived.crit.toFixed(0)}%`} />
          <StatChip label="Extract" value={`${derived.extract.toFixed(0)}%`} />
          <StatChip label="Idle" value={`×${derived.idleMult.toFixed(2)}`} />
        </div>
        <div className="mt-3 space-y-2">
          {STAT_IDS.map((id) => (
            <div key={id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2">
              <div className="w-10 font-display text-sm text-accent">{STAT_LABEL[id]}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium tabular">{player.stats[id]}</p>
                <p className="text-[11px] text-muted">{STAT_HINT[id]}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                disabled={player.unspent <= 0}
                onClick={() => {
                  sfxUi();
                  allocateStat(id);
                }}
              >
                +
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          Next level {fmt(player.exp)}/{fmt(expToNext(player.level))} xp
        </p>
      </section>

      <section>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl">Pack</h2>
          <p className="text-xs text-muted">Vials {potions}/6</p>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(BAG_DEFS) as BagId[]).map((id) => {
            const def = BAG_DEFS[id];
            const qty = bag?.[id] ?? 0;
            const primed = id !== "vial" && Boolean(buffs?.[id]);
            return (
              <div key={id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {def.name}{" "}
                    <span className="text-xs text-muted tabular">×{qty}</span>
                  </p>
                  <p className="text-[11px] text-muted">{primed ? "Prepared for next gate." : def.use}</p>
                </div>
                <Button
                  size="sm"
                  variant={primed ? "ghost" : "outline"}
                  disabled={qty <= 0 || primed}
                  onClick={() => {
                    sfxUi();
                    useBagItem(id);
                  }}
                >
                  {primed ? "Set" : "Use"}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl">Skill paths</h2>
        {PATHS.map((p) => (
          <div key={p.id} className="mt-3">
            <p className="text-[11px] tracking-[0.2em] text-muted uppercase">{p.label}</p>
            <div className="mt-2 space-y-2">
              {SKILL_LIST.filter((sk) => sk.path === p.id).map((sk) => {
                const lv = skills[sk.id] ?? 0;
                const cost = skillCost(sk.id, lv + 1);
                const locked = !rankAtLeast(player.rank, sk.reqRank);
                const need = sk.reqSkill && (skills[sk.reqSkill.id] ?? 0) < sk.reqSkill.level;
                const maxed = lv >= sk.max;
                const can =
                  !maxed &&
                  !locked &&
                  !need &&
                  resources.essence >= cost.essence &&
                  resources.crystals >= cost.crystals;
                return (
                  <div key={sk.id} className="rounded-2xl border border-border bg-surface p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">
                          {sk.name}{" "}
                          <span className="text-xs text-muted">
                            {lv}/{sk.max}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-muted">{sk.desc}</p>
                        {locked && <p className="mt-1 text-[11px] text-gold">Requires {sk.reqRank}-Rank</p>}
                      </div>
                      <Button
                        size="sm"
                        variant="system"
                        disabled={!can}
                        onClick={() => {
                          sfxUi();
                          buySkill(sk.id);
                        }}
                      >
                        {maxed ? "Max" : `${fmt(cost.essence)} es`}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl">Gear</h2>
        <div className="mt-3 space-y-2">
          {inventory.map((it) => {
            const def = ITEMS[it.defId];
            const cost = forgeCost(it.level, useGame.getState());
            return (
              <div key={it.id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {def.name}{" "}
                    <span className="text-xs text-muted">
                      {def.rarity}
                      {it.level > 0 ? ` +${it.level}` : ""}
                    </span>
                  </p>
                  <p className="text-xs text-muted">
                    {def.slot}
                    {it.equipped ? " · equipped" : ""}
                  </p>
                </div>
                <Button size="sm" variant={it.equipped ? "ghost" : "outline"} onClick={() => equipItem(it.id)}>
                  {it.equipped ? "Worn" : "Equip"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={it.level >= 8 || resources.gold < cost.gold || resources.crystals < cost.crystals}
                  onClick={() => upgradeItem(it.id)}
                >
                  +
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl">Quests</h2>
        <div className="mt-3 space-y-2">
          {quests.daily.map((q) => {
            const labels: Record<string, string> = {
              login: "Log in today",
              gates: "Clear 3 gates",
              extract: "Extract or upgrade a shadow",
              stats: "Spend 3 stat points",
            };
            const need: Record<string, number> = { login: 1, gates: 3, extract: 1, stats: 3 };
            const n = need[q.id] ?? 1;
            const ready = q.progress >= n && !q.claimed;
            return (
              <div key={q.id} className="flex items-center justify-between rounded-2xl border border-border bg-surface px-3 py-3">
                <div>
                  <p className="text-sm">{labels[q.id]}</p>
                  <p className="text-xs text-muted tabular">
                    {Math.min(q.progress, n)}/{n}
                  </p>
                </div>
                <Button size="sm" variant="accent" disabled={!ready} onClick={() => claimDaily(q.id)}>
                  {q.claimed ? "Done" : "Claim"}
                </Button>
              </div>
            );
          })}
          {quests.weekly.map((q) => {
            const labels: Record<string, string> = {
              clears: "Clear 15 gates this week",
              essence: "Hold 200 essence",
            };
            const need = q.id === "clears" ? 15 : 200;
            const have = q.id === "clears" ? q.progress : resources.essence;
            const ready = have >= need && !q.claimed;
            return (
              <div key={q.id} className="flex items-center justify-between rounded-2xl border border-border bg-surface px-3 py-3">
                <div>
                  <p className="text-sm">{labels[q.id] ?? q.id}</p>
                  <p className="text-xs text-muted tabular">
                    {Math.min(have, need)}/{need} · weekly
                  </p>
                </div>
                <Button size="sm" variant="outline" disabled={!ready} onClick={() => claimDaily(q.id)}>
                  {q.claimed ? "Done" : "Claim"}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-display text-2xl">Settings</h2>
          <div className="flex items-center gap-2">
            <MusicBars />
            <p className="text-[10px] tracking-wide text-muted uppercase">{track.name}</p>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {(
            [
              ["sfx", "Sound effects"],
              ["music", "Music"],
              ["shake", "Screen shake"],
              ["haptics", "Haptics"],
              ["reducedJuice", "Reduced motion"],
              ["damageNumbers", "Damage numbers"],
              ["autoExtract", "Auto-extract remnants"],
              ["combatHelp", "Show combat help"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              className="flex min-h-11 w-full items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3 text-sm transition-transform duration-150 active:scale-[0.98]"
              onClick={() => patch({ [k]: !settings[k] })}
            >
              {label}
              <span className={cn("text-xs tracking-wide uppercase", settings[k] ? "text-accent" : "text-muted")}>
                {settings[k] ? "On" : "Off"}
              </span>
            </button>
          ))}

          <Vol label="Master" value={settings.masterVol} onChange={(v) => patch({ masterVol: v })} />
          <Vol label="Effects" value={settings.sfxVol} onChange={(v) => patch({ sfxVol: v })} />
          <Vol label="Music" value={settings.musicVol} onChange={(v) => patch({ musicVol: v })} />

          <div className="rounded-2xl border border-border bg-surface px-4 py-3">
            <p className="text-sm">Combat speed</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[1, 1.5, 2].map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant={settings.combatSpeed === n ? "accent" : "outline"}
                  onClick={() => patch({ combatSpeed: n })}
                >
                  {n.toFixed(1)}×
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => {
                const blob = new Blob([exportSaveJson()], { type: "application/json" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = `shadow-sovereign-${player.name || "save"}.json`;
                a.click();
                URL.revokeObjectURL(a.href);
              }}
            >
              Export save
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const input = document.createElement("input");
                input.type = "file";
                input.accept = "application/json";
                input.onchange = () => {
                  const file = input.files?.[0];
                  if (!file) return;
                  void file.text().then((t) => {
                    if (!importSaveJson(t)) {
                      window.alert("That file is not a valid hunter save.");
                    }
                  });
                };
                input.click();
              }}
            >
              Import save
            </Button>
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              if (typeof window !== "undefined" && window.confirm("Start a new hunter? Current save stays until you confirm.")) {
                newHunter();
              }
            }}
          >
            New hunter
          </Button>
        </div>
      </section>
    </div>
  );
}

function Vol({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block rounded-2xl border border-border bg-surface px-4 py-3">
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="text-xs text-muted tabular">{Math.round(value * 100)}</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="mt-2 h-11 w-full accent-[var(--color-accent)]"
      />
    </label>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface px-3 py-2">
      <div className="text-[10px] tracking-wide text-muted uppercase">{label}</div>
      <div className="font-medium tabular">{value}</div>
    </div>
  );
}