import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { sfxExtract, sfxRank, sfxUi } from "@/game/audio";
import { SHADOWS } from "@/game/content";
import { fmt, fmtTime } from "@/game/formulas";
import { useGame } from "@/game/store";

export function Modals() {
  const offline = useGame((s) => s.pendingOffline);
  const extract = useGame((s) => s.pendingExtract);
  const rank = useGame((s) => s.pendingRank);
  const levelFlash = useGame((s) => s.levelFlash);
  const claimOffline = useGame((s) => s.claimOffline);
  const extractNow = useGame((s) => s.extractNow);
  const skipExtract = useGame((s) => s.skipExtract);
  const dismissRank = useGame((s) => s.dismissRank);

  useEffect(() => {
    if (extract) sfxExtract();
  }, [extract]);
  useEffect(() => {
    if (rank) sfxRank();
  }, [rank]);

  if (offline) {
    return (
      <Scrim>
        <p className="font-display text-[11px] tracking-[0.32em] text-accent uppercase">While you were away</p>
        <h2 className="mt-2 font-display text-3xl">Shadows hunted</h2>
        <p className="mt-1 text-sm text-muted">
          {fmtTime(offline.seconds)}
          {offline.capped ? " · cap reached" : ""}
        </p>
        <ul className="mt-5 space-y-2 text-sm">
          <Row k="Gold" v={fmt(offline.gold)} />
          <Row k="Crystals" v={fmt(offline.crystals)} />
          <Row k="Essence" v={fmt(offline.essence)} />
          <Row k="Experience" v={fmt(offline.exp)} />
          <Row k="Gates cleared" v={fmt(offline.clears)} />
        </ul>
        <Button
          variant="accent"
          size="lg"
          className="mt-6 w-full"
          onClick={() => {
            sfxUi();
            claimOffline();
          }}
        >
          Claim all
        </Button>
      </Scrim>
    );
  }

  if (extract) {
    const def = SHADOWS[extract.defId];
    return (
      <Scrim>
        <img src="/art/extract.jpg" alt="" className="mb-4 h-36 w-full rounded-2xl object-cover" />
        <p className="font-display text-[11px] tracking-[0.32em] text-shadow uppercase">Shadow extraction</p>
        <h2 className="mt-2 font-display text-3xl">{def?.name ?? "Unknown"}</h2>
        <p className="mt-1 text-sm text-muted">{def?.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Arise. The System will bind this remnant to you
          {extract.guaranteed ? " — extraction locked in." : "."}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <Button
            variant="shadow"
            size="lg"
            onClick={() => {
              sfxUi();
              extractNow();
            }}
          >
            Extract
          </Button>
          <Button variant="outline" size="lg" onClick={skipExtract}>
            Let it fade
          </Button>
        </div>
      </Scrim>
    );
  }

  if (rank || levelFlash > 0) {
    return (
      <Scrim>
        <p className="font-display text-[11px] tracking-[0.32em] text-gold uppercase">System</p>
        <h2 className="animate-rank mt-2 font-display text-3xl">
          {rank === "Reclaim" ? "Throne reclaimed" : rank ? `Rank ${rank}` : "Level up"}
        </h2>
        <p className="mt-3 text-sm text-muted">
          {rank
            ? "Your hunter tag has been rewritten. New gates will notice."
            : `You gained ${levelFlash} level${levelFlash > 1 ? "s" : ""}. Spend the points.`}
        </p>
        <Button
          variant="gold"
          size="lg"
          className="mt-6 w-full"
          onClick={() => {
            sfxUi();
            dismissRank();
          }}
        >
          Continue
        </Button>
      </Scrim>
    );
  }

  return null;
}

function Scrim({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-bg/75 p-4 backdrop-blur-sm sm:items-center">
      <div className="animate-pop w-full max-w-md rounded-[28px] border border-border bg-surface p-6 shadow-glow">
        {children}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex justify-between border-b border-border py-2 text-sm">
      <span className="text-muted">{k}</span>
      <span className="tabular text-fg">{v}</span>
    </li>
  );
}
