import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GATE_LIST, SHADOWS } from "@/game/content";
import { fmt, rankAtLeast, starCost } from "@/game/formulas";
import { farmSynergies, partySynergies, SYNERGIES } from "@/game/synergy";
import { useGame } from "@/game/store";
import type { AssignId, Derived } from "@/game/types";
import { sfxUi } from "@/game/audio";
import { RankBadge } from "../bits";
import { cn } from "@/lib/utils";

export function ArmyScreen({ derived }: { derived: Derived }) {
  const shadows = useGame((s) => s.shadows);
  const resources = useGame((s) => s.resources);
  const assignShadow = useGame((s) => s.assignShadow);
  const starShadow = useGame((s) => s.starShadow);
  const player = useGame((s) => s.player);
  const save = useGame.getState();
  const [sel, setSel] = useState<string | null>(shadows[0]?.id ?? null);
  const current = shadows.find((s) => s.id === sel) ?? shadows[0];
  const def = current ? SHADOWS[current.defId] : null;
  const party = partySynergies(save);
  const farmGate = shadows.find((s) => s.assignment === "farm")?.farmGateId;
  const farm = farmGate ? farmSynergies(save, farmGate) : [];

  if (shadows.length === 0) {
    return (
      <div className="py-16 text-center">
        <h2 className="font-display text-2xl">No shadows yet</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
          Defeat a gate boss and extract. The first one is waiting in the Abandoned Station.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[24px] border border-border">
        <img src="/art/synergy.jpg" alt="" className="h-32 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h2 className="font-display text-2xl">Shadow army</h2>
          <p className="text-sm text-muted">
            {shadows.length}/{derived.shadowCap} bound · party {derived.partyCap}
          </p>
        </div>
      </div>

      {(party.length > 0 || farm.length > 0) && (
        <div className="space-y-2">
          <p className="text-[11px] tracking-[0.2em] text-shadow uppercase">Active synergy</p>
          {[...party, ...farm.filter((s) => !party.some((p) => p.id === s.id))].map((s) => (
            <div key={s.id} className="rounded-2xl border border-shadow/40 bg-shadow/10 px-3 py-2">
              <p className="font-display text-sm text-shadow">{s.name}</p>
              <p className="text-xs text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {shadows.map((sh) => {
          const d = SHADOWS[sh.defId];
          return (
            <button
              key={sh.id}
              type="button"
              onClick={() => setSel(sh.id)}
              className={cn(
                "overflow-hidden rounded-2xl border text-left transition-transform duration-150 active:scale-[0.98]",
                sel === sh.id ? "border-shadow ring-1 ring-shadow/40" : "border-border",
              )}
            >
              <img src={d.art} alt="" className="aspect-[3/4] w-full object-cover" />
              <div className="px-2 py-1.5">
                <p className="truncate text-xs font-medium">{d.name}</p>
                <p className="text-[10px] text-muted">
                  Lv {sh.level} · {sh.assignment}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {current && def && (
        <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
          <div className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr]">
            <img src={def.art} alt="" className="h-full max-h-44 min-h-36 object-cover" />
            <div className="p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl">{def.name}</h3>
                <RankBadge rank={def.rank} />
              </div>
              <p className="text-xs tracking-wide text-muted uppercase">{def.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{def.lore}</p>
              <p className="mt-3 text-xs text-muted">
                Lv {current.level} · Stars {current.stars}/5 · Role {def.role}
              </p>
            </div>
          </div>
          <div className="border-t border-border p-4">
            <p className="text-[11px] tracking-wide text-muted uppercase">Assignment</p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(["idle", "party", "farm", "guard"] as AssignId[]).map((a) => (
                <Button
                  key={a}
                  size="sm"
                  className="capitalize"
                  variant={current.assignment === a ? "shadow" : "outline"}
                  onClick={() => {
                    sfxUi();
                    assignShadow(current.id, a, a === "farm" ? current.farmGateId : null);
                  }}
                >
                  {a}
                </Button>
              ))}
            </div>
            {current.assignment === "farm" && (
              <div className="mt-3 flex flex-wrap gap-2">
                {GATE_LIST.filter(
                  (g) => !g.procedural && (g.minRank === "E" || rankAtLeast(player.rank, g.minRank)),
                ).map((g) => (
                  <Button
                    key={g.id}
                    size="sm"
                    variant={current.farmGateId === g.id ? "accent" : "ghost"}
                    onClick={() => assignShadow(current.id, "farm", g.id)}
                  >
                    {g.name}
                  </Button>
                ))}
              </div>
            )}
            <div className="mt-4">
              {(() => {
                const cost = starCost(current.stars);
                const can =
                  current.stars < 5 &&
                  resources.essence >= cost.essence &&
                  resources.gold >= cost.gold;
                return (
                  <Button
                    variant="outline"
                    disabled={!can}
                    onClick={() => {
                      sfxUi();
                      starShadow(current.id);
                    }}
                  >
                    {current.stars >= 5
                      ? "Max stars"
                      : `Star up · ${fmt(cost.essence)} essence`}
                  </Button>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      <div>
        <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Rites</p>
        <p className="mt-1 text-xs text-muted">Pair roles in the party or on the same farm gate.</p>
        <div className="mt-2 space-y-2">
          {SYNERGIES.map((s) => {
            const on = party.some((p) => p.id === s.id) || farm.some((p) => p.id === s.id);
            return (
              <div
                key={s.id}
                className={cn(
                  "rounded-2xl border px-3 py-2",
                  on ? "border-shadow/50 bg-shadow/10" : "border-border bg-surface",
                )}
              >
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-muted">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}