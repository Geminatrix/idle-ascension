import { GATES } from "./content";
import { rankAtLeast, rankIndex } from "./formulas";
import type { RankId, Resources, SaveData, TabId } from "./types";

export interface ContractDef {
  id: string;
  title: string;
  line: string;
  hint: string;
  tab: TabId;
  requireFlag?: string;
  requireRank?: RankId;
  need: (s: SaveData) => { have: number; goal: number };
  done: (s: SaveData) => boolean;
  grant: Partial<Resources>;
  ambush?: { gateIds: string[]; enemyId: string };
}

export const MIRA = {
  name: "Mira Chen",
  title: "Association handler",
  art: "/art/mira.jpg",
};

export const CONTRACTS: ContractDef[] = [
  {
    id: "station",
    title: "Daily Quest: Survive",
    line: "The System and I agree for once. Clear the Abandoned Station. Come back breathing.",
    hint: "Enter the Station. Skills on the bottom row.",
    tab: "gates",
    need: (s) => ({ have: Math.min(1, s.gatesCleared.station ?? 0), goal: 1 }),
    done: (s) => (s.gatesCleared.station ?? 0) > 0,
    grant: { gold: 40, crystals: 6 },
  },
  {
    id: "arise",
    title: "Name the remnant",
    line: "If something kneels, don't leave it. Association protocol says otherwise. I'm not writing this one down.",
    hint: "Extract your first shadow after a boss falls.",
    tab: "army",
    requireFlag: "cleared-station",
    need: (s) => ({ have: Math.min(1, s.shadows.length), goal: 1 }),
    done: (s) => s.shadows.length >= 1,
    grant: { essence: 12 },
  },
  {
    id: "nest",
    title: "Unlogged nest",
    line: "Sewer nest under 8th. Voss will not assign it. That is why you will.",
    hint: "Clear the Sewer Nest.",
    tab: "gates",
    requireFlag: "cleared-station",
    need: (s) => ({ have: Math.min(1, s.gatesCleared.nest ?? 0), goal: 1 }),
    done: (s) => (s.gatesCleared.nest ?? 0) > 0,
    grant: { gold: 70, crystals: 8 },
  },
  {
    id: "watcher",
    title: "Something followed you",
    line: "An inspector pin showed up in a gate that has no inspectors. If it steps through again, kill it. Don't file the report.",
    hint: "Re-enter Nest or Den. An unlogged boss may wait after the last wave.",
    tab: "gates",
    requireFlag: "cleared-nest",
    need: (s) => ({ have: s.flags["killed-watcher"] ? 1 : 0, goal: 1 }),
    done: (s) => Boolean(s.flags["killed-watcher"]),
    grant: { essence: 24, crystals: 16, keys: 1 },
    ambush: { gateIds: ["nest", "den", "station"], enemyId: "watcher" },
  },
  {
    id: "choir",
    title: "Silence the Choir",
    line: "The catacombs are conducting. I can hear it through the tablet. End the hymn.",
    hint: "Clear Whispering Catacombs. D-Rank.",
    tab: "gates",
    requireRank: "D",
    need: (s) => ({ have: Math.min(1, s.gatesCleared.catacombs ?? 0), goal: 1 }),
    done: (s) => (s.gatesCleared.catacombs ?? 0) > 0,
    grant: { essence: 20, gold: 120 },
  },
  {
    id: "frost",
    title: "The statues were not carved",
    line: "Frost Hollow. Hunters go in walking and come out standing still. I need you not still.",
    hint: "Clear Frost Hollow. C-Rank.",
    tab: "gates",
    requireRank: "C",
    need: (s) => ({ have: Math.min(1, s.gatesCleared.frost ?? 0), goal: 1 }),
    done: (s) => (s.gatesCleared.frost ?? 0) > 0,
    grant: { crystals: 22, essence: 18 },
  },
  {
    id: "job",
    title: "Pick a name",
    line: "The System is offering a job change. Association ranks don't have a box for this. Choose before Voss invents one.",
    hint: "Open Lore and take a Job Change.",
    tab: "story",
    requireRank: "C",
    need: (s) => ({ have: s.player.job !== "None" ? 1 : 0, goal: 1 }),
    done: (s) => s.player.job !== "None",
    grant: { crystals: 20 },
  },
  {
    id: "nave",
    title: "Red mass",
    line: "The nave is still holding service. National tags are starting to say your name like a problem. Go be a problem there, not here.",
    hint: "Clear the Crimson Nave.",
    tab: "gates",
    requireRank: "B",
    need: (s) => ({ have: Math.min(1, s.gatesCleared.nave ?? 0), goal: 1 }),
    done: (s) => (s.gatesCleared.nave ?? 0) > 0,
    grant: { essence: 36, gold: 240 },
  },
  {
    id: "remnant",
    title: "A throne that lies",
    line: "Something in the high gates is wearing a crown that isn't yours. Cut it down before the rumor becomes a religion.",
    hint: "Clear Citadel or Vestige. A false remnant may follow the boss.",
    tab: "gates",
    requireRank: "A",
    need: (s) => ({ have: s.flags["killed-remnant"] ? 1 : 0, goal: 1 }),
    done: (s) => Boolean(s.flags["killed-remnant"]),
    grant: { essence: 60, crystals: 40, keys: 2 },
    ambush: { gateIds: ["citadel", "vestige", "colosseum"], enemyId: "remnant" },
  },
  {
    id: "throne",
    title: "The empty seat",
    line: "I can't protect this file anymore. If you're going to sit, sit. If not, vanish. Either way, I was never here.",
    hint: "Clear the Monarch's Vestige.",
    tab: "gates",
    requireRank: "S",
    need: (s) => ({ have: s.flags["cleared-vestige"] ? 1 : 0, goal: 1 }),
    done: (s) => Boolean(s.flags["cleared-vestige"]),
    grant: { gold: 800, essence: 80, crystals: 50 },
  },
];

export function contractUnlocked(c: ContractDef, data: SaveData): boolean {
  if (c.requireFlag && !data.flags[c.requireFlag] && !c.done(data)) return false;
  if (c.requireRank && !rankAtLeast(data.player.rank, c.requireRank) && !c.done(data)) return false;
  return true;
}

export function activeContract(data: SaveData): ContractDef | null {
  const done = new Set(data.quests.main);
  return CONTRACTS.find((c) => contractUnlocked(c, data) && !done.has(c.id) && !c.done(data))
    ?? CONTRACTS.find((c) => contractUnlocked(c, data) && !done.has(c.id) && c.done(data))
    ?? null;
}

export function claimedContract(data: SaveData, id: string): boolean {
  return data.quests.main.includes(id);
}

export function planAmbush(
  data: SaveData,
  gateId: string,
): { enemyId: string; label: string } | null {
  if (gateId === "station" && (data.gatesCleared.station ?? 0) === 0) return null;
  const done = new Set(data.quests.main);
  for (const c of CONTRACTS) {
    if (!c.ambush) continue;
    if (done.has(c.id) || c.done(data)) continue;
    if (!contractUnlocked(c, data)) continue;
    if (!c.ambush.gateIds.includes(gateId)) continue;
    return {
      enemyId: c.ambush.enemyId,
      label: c.ambush.enemyId === "watcher" ? "Unlogged inspector" : "A throne that lies",
    };
  }
  const gate = GATES[gateId];
  if (!gate) return null;
  const gi = rankIndex(gate.rank);
  const clears = data.gatesCleared[gateId] ?? 0;
  if (gi >= 3 && clears >= 1 && (data.lifetime.clears + gateId.length) % 7 === 0) {
    return { enemyId: gi >= 5 ? "remnant" : "watcher", label: "Unlogged signature" };
  }
  if (gi >= 2 && clears >= 2 && (data.lifetime.clears + clears) % 5 === 1) {
    return { enemyId: "watcher", label: "Something followed you in" };
  }
  return null;
}

export const DAILY_LABELS: Record<string, string> = {
  login: "Log in today",
  gates: "Clear 3 gates",
  extract: "Extract or upgrade a shadow",
  stats: "Spend 3 stat points",
  clears: "Clear 15 gates this week",
  essence: "Hold 200 essence",
};
