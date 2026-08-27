import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { RankId } from "@/game/types";
import { musicLevels } from "@/game/audio";

const RANK_TONE: Record<RankId, string> = {
  E: "text-muted border-border",
  D: "text-accent border-accent/40",
  C: "text-accent border-accent/50",
  B: "text-gold border-gold/40",
  A: "text-gold border-gold/55",
  S: "text-shadow border-shadow/50",
  National: "text-gold border-gold/60",
  Monarch: "text-shadow border-shadow/70",
};

export function RankBadge({ rank, className }: { rank: RankId; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-display text-[11px] tracking-[0.14em] uppercase",
        RANK_TONE[rank],
        className,
      )}
    >
      {rank === "Monarch" ? "Monarch" : rank === "National" ? "National" : `${rank}-Rank`}
    </span>
  );
}

export function Bar({
  value,
  max,
  color,
  className,
}: {
  value: number;
  max: number;
  color: string;
  className?: string;
}) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-inset", className)}>
      <div
        className={cn("h-full rounded-full transition-[width] duration-200 ease-out", color)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Panel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("panel p-4", className)}>{children}</div>;
}

export function MusicBars({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const buf = new Uint8Array(32);
    let raf = 0;
    const tick = () => {
      musicLevels(buf);
      const el = ref.current;
      if (el) {
        const kids = el.children;
        for (let i = 0; i < kids.length; i++) {
          const v = buf[i * 3] ?? 0;
          (kids[i] as HTMLElement).style.transform = `scaleY(${0.22 + v / 220})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={ref} className={cn("flex h-6 items-end gap-0.5", className)} aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className="h-full w-1 origin-bottom rounded-full bg-accent/80" />
      ))}
    </div>
  );
}
