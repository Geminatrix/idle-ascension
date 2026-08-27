import { cn } from "@/lib/utils";
import { algoLabel } from "@/game/dungeon";
import type { Dungeon } from "@/game/types";

export function DungeonMap({
  dungeon,
  compact,
  className,
}: {
  dungeon: Dungeon;
  compact?: boolean;
  className?: string;
}) {
  const current = dungeon.rooms[dungeon.current];
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-inset", className)}>
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${dungeon.w}, minmax(0, 1fr))`,
          aspectRatio: `${dungeon.w} / ${dungeon.h}`,
        }}
      >
        {dungeon.tiles.map((t, i) => {
          const x = i % dungeon.w;
          const y = Math.floor(i / dungeon.w);
          const here =
            current &&
            x >= current.x &&
            y >= current.y &&
            x < current.x + current.w &&
            y < current.y + current.h;
          return (
            <span
              key={i}
              className={cn(
                "block min-h-[3px]",
                t === 0 && "bg-transparent",
                t === 1 && "bg-accent/25",
                t === 2 && "bg-accent/45",
                t === 3 && "bg-hp",
                t === 4 && "bg-danger",
                t === 5 && "bg-gold",
                t === 6 && "bg-gold",
                t === 7 && "bg-shadow",
                here && t !== 0 && "brightness-150 ring-1 ring-accent/80",
              )}
            />
          );
        })}
      </div>
      {!compact && (
        <p className="px-3 py-2 text-[10px] tracking-wide text-muted uppercase">
          {algoLabel(dungeon.algo)} · seed {dungeon.seed.toString(16).slice(0, 6)}
        </p>
      )}
    </div>
  );
}
