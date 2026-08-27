import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { useGame } from "@/game/store";
import { applySettingsAudio, resumeIfNeeded, setMusicTheme, unlockAudio } from "@/game/audio";
import { TitleScreen } from "./TitleScreen";
import { CreateHunter } from "./CreateHunter";
import { IntroSequence } from "./IntroSequence";
import { AppShell } from "./AppShell";
import { CombatView } from "./CombatView";
import { Modals } from "./Modals";

export function GameRoot() {
  const screen = useGame((s) => s.screen);
  const tab = useGame((s) => s.tab);
  const gateId = useGame((s) => s.combat?.gateId);
  const encounterKind = useGame((s) => s.combat?.encounter?.kind);
  const hydrate = useGame((s) => s.hydrate);
  const tick = useGame((s) => s.tick);
  const persistNow = useGame((s) => s.persistNow);
  const settings = useGame(useShallow((s) => s.settings));
  const pendingExtract = useGame((s) => s.pendingExtract);
  const extractNow = useGame((s) => s.extractNow);
  const extractedOnce = useGame((s) => s.flags.extractedOnce);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const onFirst = () => {
      unlockAudio();
      applySettingsAudio(useGame.getState().settings);
    };
    window.addEventListener("pointerdown", onFirst, { once: true });
    window.addEventListener("keydown", onFirst, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("keydown", onFirst);
    };
  }, []);

  useEffect(() => {
    applySettingsAudio(settings);
  }, [settings]);

  useEffect(() => {
    if (screen === "combat") {
      if (encounterKind === "shop") setMusicTheme("shop");
      else setMusicTheme(gateId === "abyss" ? "abyss" : "combat");
    } else if (screen === "title" || screen === "create" || screen === "intro") setMusicTheme("title");
    else setMusicTheme("hub");
  }, [screen, tab, gateId, encounterKind]);

  useEffect(() => {
    if (pendingExtract && settings.autoExtract && extractedOnce) extractNow();
  }, [pendingExtract, settings.autoExtract, extractedOnce, extractNow]);

  useEffect(() => {
    const id = window.setInterval(() => tick(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [tick]);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "hidden") persistNow();
      else resumeIfNeeded();
    };
    window.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", persistNow);
    return () => {
      window.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", persistNow);
    };
  }, [persistNow]);

  return (
    <div className={`relative min-h-dvh bg-bg text-fg${settings.reducedJuice ? " reduce-juice" : ""}`}>
      {screen === "title" && <TitleScreen />}
      {screen === "create" && <CreateHunter />}
      {screen === "intro" && <IntroSequence />}
      {screen === "main" && <AppShell />}
      {screen === "combat" && <CombatView />}
      <Modals />
    </div>
  );
}