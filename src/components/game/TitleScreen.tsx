import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useGame } from "@/game/store";
import { musicInfo, sfxUi, unlockAudio, applySettingsAudio } from "@/game/audio";
import { MusicBars } from "./bits";

export function TitleScreen() {
  const hasSave = useGame((s) => s.hasSave);
  const player = useGame((s) => s.player);
  const continueGame = useGame((s) => s.continueGame);
  const setScreen = (screen: "create") => useGame.setState({ screen });
  const [track, setTrack] = useState(musicInfo().name);

  useEffect(() => {
    const id = window.setInterval(() => setTrack(musicInfo().name), 800);
    return () => window.clearInterval(id);
  }, []);

  const go = (fn: () => void) => {
    unlockAudio();
    applySettingsAudio(useGame.getState().settings);
    sfxUi();
    fn();
  };

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <img
        src="/art/title.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="vignette absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="mote absolute size-1 rounded-full bg-accent"
            style={{
              left: `${8 + (i * 7) % 84}%`,
              top: `${12 + (i * 11) % 70}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 flex min-h-dvh flex-col justify-end px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 sm:justify-center sm:px-10">
        <div className="mx-auto w-full max-w-lg animate-pop">
          <p className="mb-3 font-display text-[11px] tracking-[0.38em] text-accent uppercase">
            Player System online
          </p>
          <h1 className="font-display text-4xl leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl">
            Shadow
            <br />
            Sovereign
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Idle ascension. Command a shadow army. Become something the Association cannot rank.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <MusicBars />
            <span className="text-[10px] tracking-[0.2em] text-muted uppercase">{track}</span>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {hasSave && player.name ? (
              <>
                <Button variant="accent" size="lg" className="flex-1" onClick={() => go(continueGame)}>
                  Continue as {player.name}
                </Button>
                <Button variant="outline" size="lg" onClick={() => go(() => setScreen("create"))}>
                  New hunter
                </Button>
              </>
            ) : (
              <Button variant="accent" size="lg" className="sm:min-w-48" onClick={() => go(() => setScreen("create"))}>
                Awaken
              </Button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
