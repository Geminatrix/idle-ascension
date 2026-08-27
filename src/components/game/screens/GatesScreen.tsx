import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { GATE_LIST, SHADOWS } from "@/game/content";
import { generateDungeon, algoLabel } from "@/game/dungeon";
import { armyFarmDps, dailyKey, fmt, rankAtLeast } from "@/game/formulas";
import { useGame } from "@/game/store";
import { sfxUi } from "@/game/audio";
import { RankBadge } from "../bits";
import { DungeonMap } from "../DungeonMap";

export function GatesScreen() {
  const player = useGame((s) => s.player);
  const flags = useGame((s) => s.flags);
  const shadows = useGame((s) => s.shadows);
  const cleared = useGame((s) => s.gatesCleared);
  const keys = useGame((s) => s.resources.keys);
  const lifetime = useGame((s) => s.lifetime);
  const enterGate = useGame((s) => s.enterGate);
  const assignShadow = useGame((s) => s.assignShadow);
  const save = useGame.getState();

  const abyssMap = useMemo(() => {
    if (!flags["cleared-station"]) return null;
    try {
      return generateDungeon("abyss", save);
    } catch {
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [player.name, flags["cleared-station"], lifetime.abyss, dailyKey()]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl">Gates</h2>
        <p className="mt-1 text-sm text-muted">
          Enter high-value gates yourself. Let shadows grind the rest. Abyss layouts are generated from a daily seed.
        </p>
      </div>
      {GATE_LIST.map((g) => {
        const lockedRank = !rankAtLeast(player.rank, g.minRank);
        const lockedStory = Boolean(g.storyFlag && !flags[g.storyFlag]);
        const locked = lockedRank || lockedStory;
        const farmers = shadows.filter((s) => s.assignment === "farm" && s.farmGateId === g.id);
        const dps = farmers.length ? armyFarmDps(save, g.id) : 0;
        const eta = dps > 0 ? Math.max(1, g.idleHp / dps) : 0;
        const algo = g.algo ?? (g.id === "nest" || g.id === "frost" || g.id === "library" ? "cellular" : "bsp");
        return (
          <article
            key={g.id}
            className="overflow-hidden rounded-[24px] border border-border bg-surface"
          >
            <div className="relative h-32 sm:h-36">
              <img src={g.art} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
              <div className="absolute top-3 left-3 flex flex-col items-start gap-1">
                <RankBadge rank={g.rank} />
                <span className="rounded-md border border-border bg-bg/80 px-2 py-0.5 font-display text-[10px] tracking-wide text-muted uppercase">
                  {algoLabel(algo)}
                </span>
              </div>
              <p className="absolute right-3 bottom-3 text-[11px] text-muted tabular">
                Cleared {cleared[g.id] ?? 0}
              </p>
            </div>
            <div className="p-4">
              <h3 className="font-display text-xl">{g.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{g.blurb}</p>
              {g.procedural && abyssMap && !locked && (
                <div className="mt-3">
                  <DungeonMap dungeon={abyssMap} />
                  <p className="mt-2 text-[11px] text-muted">{abyssMap.flavor}</p>
                </div>
              )}
              <p className="mt-2 text-xs text-muted">
                Reward {fmt(g.rewards.gold)}g · {fmt(g.rewards.exp)} xp ·{" "}
                {g.procedural ? "seeded waves" : `${g.waves.length} waves`}
                {g.keyCost ? ` · ${g.keyCost} key` : ""}
                {farmers.length > 0 ? ` · Farm ${fmt(eta)}s / clear` : ""}
              </p>
              {farmers.length > 0 && (
                <div className="mt-2 flex -space-x-2">
                  {farmers.map((sh) => (
                    <img
                      key={sh.id}
                      src={SHADOWS[sh.defId].art}
                      alt=""
                      className="size-7 rounded-full object-cover ring-2 ring-surface"
                    />
                  ))}
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <Button
                  variant={g.id === "station" && flags.tutorialGate ? "accent" : "default"}
                  className="flex-1"
                  disabled={locked || Boolean(g.keyCost && keys < g.keyCost)}
                  onClick={() => {
                    sfxUi();
                    enterGate(g.id);
                  }}
                >
                  {locked
                    ? lockedRank
                      ? "Rank locked"
                      : "Sealed"
                    : g.keyCost && keys < g.keyCost
                      ? "Need a key"
                      : g.keyCost
                        ? `Enter · ${g.keyCost} key`
                        : "Enter"}
                </Button>
                {!g.procedural && (
                  <Button
                    variant="outline"
                    disabled={locked || shadows.length === 0}
                    onClick={() => {
                      sfxUi();
                      const free = shadows.find((s) => s.assignment !== "party") ?? shadows[0];
                      if (free) assignShadow(free.id, "farm", g.id);
                    }}
                  >
                    Deploy
                  </Button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}