import { useState } from "react";
import { Button } from "@/components/ui/button";
import { STORY } from "@/game/content";
import { rankAtLeast } from "@/game/formulas";
import { useGame } from "@/game/store";
import { sfxUi } from "@/game/audio";

export function StoryScreen() {
  const flags = useGame((s) => s.flags);
  const player = useGame((s) => s.player);
  const story = useGame((s) => s.story);
  const log = useGame((s) => s.log);
  const readChapter = useGame((s) => s.readChapter);
  const [open, setOpen] = useState<string | null>(null);

  const available = STORY.filter((ch) => {
    if (ch.id === "awakening") return true;
    if (ch.requireFlag && !flags[ch.requireFlag] && !story.read.includes(ch.id)) return false;
    if (ch.requireRank && !rankAtLeast(player.rank, ch.requireRank)) return false;
    return true;
  });

  const current = STORY.find((c) => c.id === open);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl">Records</h2>
        <p className="mt-1 text-sm text-muted">The System keeps a quieter ledger than the Association.</p>
      </div>
      {available.map((ch) => {
        const read = story.read.includes(ch.id);
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              sfxUi();
              setOpen(ch.id);
            }}
            className="w-full rounded-2xl border border-border bg-surface p-4 text-left"
          >
            <p className="font-display text-lg">{ch.title}</p>
            <p className="mt-1 text-xs text-muted">{read ? "Logged" : "Unread"}</p>
          </button>
        );
      })}

      {current && (
        <article className="rounded-[24px] border border-accent/30 bg-inset p-4">
          <p className="font-display text-[11px] tracking-[0.3em] text-accent uppercase">System</p>
          <h3 className="mt-2 font-display text-xl">{current.title}</h3>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-fg">
            {current.pages.map((p) => (
              <p key={p} className="whitespace-pre-wrap text-muted">
                {p}
              </p>
            ))}
          </div>
          {!story.choices[current.id] ? (
            <div className="mt-4 space-y-2">
              {current.choices.map((c) => (
                <Button
                  key={c.id}
                  variant="system"
                  className="w-full"
                  onClick={() => {
                    sfxUi();
                    readChapter(current.id, c.id);
                  }}
                >
                  {c.label}
                </Button>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-accent">
              {current.choices.find((c) => c.id === story.choices[current.id])?.result}
            </p>
          )}
        </article>
      )}

      <section>
        <h3 className="font-display text-lg">System log</h3>
        <ul className="mt-2 space-y-1">
          {log.slice(0, 12).map((e) => (
            <li key={e.id} className="text-xs text-muted">
              <span className="text-accent">[{e.kind}]</span> {e.text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
