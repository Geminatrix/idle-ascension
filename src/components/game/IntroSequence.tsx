import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { INTRO_PAGES } from "@/game/content";
import { useGame } from "@/game/store";
import { sfxUi } from "@/game/audio";

export function IntroSequence() {
  const step = useGame((s) => s.story.introStep);
  const name = useGame((s) => s.player.name);
  const advanceIntro = useGame((s) => s.advanceIntro);
  const page = INTRO_PAGES[Math.min(step, INTRO_PAGES.length - 1)];
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    const full = page.body.replace("Hunter", name || "Hunter");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(full.slice(0, i));
      if (i >= full.length) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [page, name]);

  const done = shown.length >= page.body.replace("Hunter", name || "Hunter").length;

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col justify-between px-6 py-12">
      <div>
        <p className="font-display text-[11px] tracking-[0.4em] text-accent uppercase">{page.kicker}</p>
        <pre
          className={`mt-8 whitespace-pre-wrap font-sans text-lg leading-relaxed text-fg ${done ? "" : "sys-cursor"}`}
        >
          {shown}
        </pre>
      </div>
      <div className="flex gap-3">
        <Button
          variant="accent"
          size="lg"
          className="flex-1"
          onClick={() => {
            sfxUi();
            advanceIntro();
          }}
        >
          {step >= 3 ? "Enter the gate" : "Continue"}
        </Button>
      </div>
    </main>
  );
}
