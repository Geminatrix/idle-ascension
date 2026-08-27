import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ORIGINS } from "@/game/content";
import type { OriginId } from "@/game/types";
import { useGame } from "@/game/store";
import { sfxUi } from "@/game/audio";
import { cn } from "@/lib/utils";

export function CreateHunter() {
  const createHunter = useGame((s) => s.createHunter);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState<OriginId>("weakest");

  const valid = name.trim().length >= 2;

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col px-5 py-10">
      <button
        type="button"
        className="self-start text-sm text-muted hover:text-fg"
        onClick={() => useGame.setState({ screen: "title" })}
      >
        Back
      </button>
      <p className="mt-8 font-display text-[11px] tracking-[0.32em] text-accent uppercase">Registration</p>
      <h1 className="mt-2 font-display text-3xl tracking-[-0.03em]">Name the hunter</h1>
      <p className="mt-2 text-sm text-muted">The Association will file this. The System will not care.</p>

      <label className="mt-8 text-xs font-medium tracking-wide text-muted uppercase">Hunter name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value.slice(0, 18))}
        placeholder="Your name"
        autoComplete="off"
        className="mt-2 h-12 rounded-xl border border-border bg-raised px-4 text-base text-fg placeholder:text-faint focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/30"
      />

      <p className="mt-8 text-xs font-medium tracking-wide text-muted uppercase">Origin</p>
      <div className="mt-3 grid gap-3">
        {ORIGINS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              sfxUi();
              setOrigin(o.id);
            }}
            className={cn(
              "rounded-2xl border p-4 text-left transition-colors",
              origin === o.id
                ? "border-accent/50 bg-accent/10"
                : "border-border bg-surface hover:border-border-strong",
            )}
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-lg">{o.name}</span>
              <span className="text-xs text-muted">{o.tag}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{o.desc}</p>
          </button>
        ))}
      </div>

      <Button
        variant="accent"
        size="lg"
        className="mt-10"
        disabled={!valid}
        onClick={() => {
          sfxUi();
          createHunter(name, origin);
        }}
      >
        Confirm awakening
      </Button>
    </main>
  );
}
