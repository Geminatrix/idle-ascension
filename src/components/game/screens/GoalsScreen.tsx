import { Lock, Target, Trophy } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/ui/button";
import { achievementProgress, collection, currentObjectives } from "@/game/goals";
import { SYNERGIES } from "@/game/synergy";
import { useGame } from "@/game/store";
import { sfxTab, sfxUi } from "@/game/audio";
import { RankBadge } from "../bits";
import { cn } from "@/lib/utils";

export function GoalsScreen() {
  const setTab = useGame((s) => s.setTab);
  const snapshot = useGame(
    useShallow((s) => ({
      flags: s.flags,
      player: s.player,
      shadows: s.shadows,
      story: s.story,
      quests: s.quests,
      resources: s.resources,
      achievements: s.achievements,
      lifetime: s.lifetime,
      gatesCleared: s.gatesCleared,
      inventory: s.inventory,
      bag: s.bag,
      buffs: s.buffs,
      skills: s.skills,
      base: s.base,
    })),
  );
  const save = useGame.getState();
  const objectives = currentObjectives(save);
  const ach = achievementProgress(save);
  const col = collection(save);
  const unlocked = ach.filter((a) => a.have).length;
  const synHave = snapshot.flags.synergyOnce;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[28px] border border-border">
        <img src="/art/codex.jpg" alt="" className="h-40 w-full object-cover sm:h-48" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="font-display text-[11px] tracking-[0.3em] text-accent uppercase">Codex</p>
          <h2 className="font-display text-2xl">Goals & unlocks</h2>
          <p className="text-xs text-muted">
            {unlocked}/{ach.length} seals broken · {col.shadows.filter((s) => s.have).length}/
            {col.shadows.length} shadows
          </p>
        </div>
      </div>

      <section>
        <div className="mb-2 flex items-center gap-2">
          <Target className="size-4 text-accent" strokeWidth={1.75} />
          <h3 className="font-display text-lg">Now</h3>
        </div>
        {objectives.length === 0 ? (
          <p className="text-sm text-muted">The ledger is quiet. Hunt, or wait for dawn.</p>
        ) : (
          <div className="space-y-2">
            {objectives.map((o, i) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  sfxTab();
                  setTab(o.tab);
                }}
                className="stagger-in flex w-full items-start justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-left transition-transform duration-150 active:scale-[0.98]"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div>
                  <p className="font-medium">{o.title}</p>
                  <p className="mt-1 text-xs text-muted">{o.hint}</p>
                </div>
                <span className="shrink-0 text-[10px] tracking-wide text-accent uppercase">Go</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-center gap-2">
          <Trophy className="size-4 text-gold" strokeWidth={1.75} />
          <h3 className="font-display text-lg">Seals</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {ach.map(({ def, have }) => (
            <div
              key={def.id}
              className={cn(
                "rounded-2xl border p-3",
                have ? "border-gold/40 bg-gold/10" : "border-border bg-surface",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className={cn("font-display text-sm", have ? "text-gold" : "text-muted")}>{def.name}</p>
                {!have && <Lock className="size-3.5 text-faint" strokeWidth={1.75} />}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{def.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-display text-lg">Shadow vault</h3>
        <p className="mt-1 text-xs text-muted">Extract bosses to fill the court.</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {col.shadows.map(({ def, have }) => (
            <div key={def.id} className="overflow-hidden rounded-2xl border border-border bg-inset">
              <img
                src={def.art}
                alt=""
                className={cn("aspect-[3/4] w-full object-cover", !have && "opacity-30 grayscale")}
              />
              <p className="truncate px-1.5 py-1 text-[10px]">{have ? def.name : "Unknown"}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-display text-lg">Gate stamps</h3>
        <div className="mt-3 space-y-2">
          {col.gates.map(({ def, have, n }) => (
            <div key={def.id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-2">
              <img
                src={def.art}
                alt=""
                className={cn("size-12 rounded-xl object-cover", !have && "opacity-40 grayscale")}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium">{def.name}</p>
                  <RankBadge rank={def.rank} />
                </div>
                <p className="text-[11px] text-muted">{have ? `Cleared ${n}` : "Sealed"}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-display text-lg">Synergy rites</h3>
        <img src="/art/synergy.jpg" alt="" className="mt-2 h-28 w-full rounded-2xl object-cover" />
        <div className="mt-3 space-y-2">
          {SYNERGIES.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border bg-surface p-3">
              <p className={cn("font-display text-sm", synHave ? "text-shadow" : "text-fg")}>{s.name}</p>
              <p className="mt-1 text-xs text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className="mt-3 w-full"
          onClick={() => {
            sfxUi();
            setTab("army");
          }}
        >
          Assign the court
        </Button>
      </section>
    </div>
  );
}
