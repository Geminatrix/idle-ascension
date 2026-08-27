import {
  BookOpen,
  Castle,
  Hexagon,
  Landmark,
  Target,
  Users,
} from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import { useGame } from "@/game/store";
import { derivePlayer, expToNext, fmt } from "@/game/formulas";
import { currentObjectives } from "@/game/goals";
import { sfxTab } from "@/game/audio";
import { MusicBars, RankBadge } from "./bits";
import type { TabId } from "@/game/types";
import { SanctuaryScreen } from "@/components/game/screens/SanctuaryScreen";
import { GatesScreen } from "@/components/game/screens/GatesScreen";
import { ArmyScreen } from "@/components/game/screens/ArmyScreen";
import { SystemScreen } from "@/components/game/screens/SystemScreen";
import { StoryScreen } from "@/components/game/screens/StoryScreen";
import { GoalsScreen } from "@/components/game/screens/GoalsScreen";

const TABS: { id: TabId; label: string; icon: typeof Castle }[] = [
  { id: "sanctuary", label: "Base", icon: Landmark },
  { id: "gates", label: "Gates", icon: Castle },
  { id: "army", label: "Army", icon: Users },
  { id: "system", label: "Sys", icon: Hexagon },
  { id: "story", label: "Lore", icon: BookOpen },
  { id: "goals", label: "Goals", icon: Target },
];

export function AppShell() {
  const tab = useGame((s) => s.tab);
  const setTab = useGame((s) => s.setTab);
  const player = useGame((s) => s.player);
  const resources = useGame((s) => s.resources);
  const toasts = useGame((s) => s.toasts);
  const flags = useGame((s) => s.flags);
  const logHead = useGame((s) => s.log[0]);
  const derived = useGame(useShallow((s) => derivePlayer(s)));
  const objectiveTitle = useGame((s) => currentObjectives(s)[0]?.title ?? "");
  const objectiveTab = useGame((s) => currentObjectives(s)[0]?.tab ?? "gates");
  const xpNeed = expToNext(player.level);

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col bg-bg">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate font-display text-lg leading-tight">{player.name}</h1>
              <RankBadge rank={player.rank} className="shrink-0" />
            </div>
            <p className="mt-0.5 text-xs text-muted">
              {player.title}
              {player.job !== "None" ? ` · ${player.job}` : ""} · Lv {player.level}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-right text-xs tabular sm:grid-cols-4">
            <Res k="Gold" v={fmt(resources.gold)} />
            <Res k="Crystal" v={fmt(resources.crystals)} />
            <Res k="Essence" v={fmt(resources.essence)} />
            <Res k="Keys" v={fmt(resources.keys)} />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="w-10 text-[10px] tracking-wide text-muted uppercase">XP</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-inset">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${Math.min(100, (player.exp / xpNeed) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-muted tabular">
            {fmt(player.exp)}/{fmt(xpNeed)}
          </span>
          <MusicBars className="hidden sm:flex" />
        </div>
        {objectiveTitle && tab !== "goals" && (
          <button
            type="button"
            onClick={() => {
              sfxTab();
              setTab(objectiveTab);
            }}
            className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-accent/25 bg-accent/10 px-3 py-2 text-left transition-transform duration-150 active:scale-[0.98]"
          >
            <span className="min-w-0 truncate text-xs text-accent">{objectiveTitle}</span>
            <span className="shrink-0 text-[10px] tracking-wide text-muted uppercase">Go</span>
          </button>
        )}
        {logHead && (logHead.kind === "event" || logHead.kind === "system") && (
          <p className="mt-2 truncate text-[11px] text-muted">
            <span className="tracking-wide text-accent uppercase">System · </span>
            {logHead.text}
          </p>
        )}
      </header>

      <main className="relative min-h-0 flex-1 overflow-y-auto px-4 py-4 pb-36">
        <div key={tab} className="animate-pop">
          {tab === "sanctuary" && <SanctuaryScreen derived={derived} />}
          {tab === "gates" && <GatesScreen />}
          {tab === "army" && <ArmyScreen derived={derived} />}
          {tab === "system" && <SystemScreen derived={derived} />}
          {tab === "story" && <StoryScreen />}
          {tab === "goals" && <GoalsScreen />}
        </div>
      </main>

      <div className="pointer-events-none fixed inset-x-0 top-20 z-30 mx-auto flex max-w-3xl flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-ticker pointer-events-auto rounded-lg border border-accent/30 bg-surface/95 px-3 py-2 text-center text-xs tracking-wide text-accent shadow-glow"
          >
            {t.text}
          </div>
        ))}
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-3xl border-t border-border bg-bg/95 px-1 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] backdrop-blur-md">
        <ul className="grid grid-cols-6 gap-0.5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            const pulse = t.id === "gates" && flags.tutorialGate;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => {
                    sfxTab();
                    setTab(t.id);
                  }}
                  className={cn(
                    "flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-[9px] font-medium tracking-normal whitespace-nowrap transition-colors duration-150",
                    active ? "bg-raised text-fg" : "text-muted",
                    pulse && "gate-pulse text-accent",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                  {t.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function Res({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] tracking-wide text-muted uppercase">{k}</div>
      <div className="font-medium text-fg">{v}</div>
    </div>
  );
}