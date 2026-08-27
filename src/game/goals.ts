import { ACHIEVEMENTS, GATES, SHADOWS, STORY } from "./content";
import { canRankUp, rankAtLeast } from "./formulas";
import type { AchievementDef, Objective, SaveData } from "./types";

export function currentObjectives(data: SaveData): Objective[] {
  const out: Objective[] = [];
  if (!data.flags.extractedOnce && (data.gatesCleared.station ?? 0) === 0) {
    out.push({
      id: "first-gate",
      title: "Clear the Abandoned Station",
      hint: "Your first gate. Tap Enter. Skills are on the bottom row.",
      tab: "gates",
      ready: true,
    });
  }
  if ((data.gatesCleared.station ?? 0) > 0 && data.shadows.length === 0) {
    out.push({
      id: "extract",
      title: "Extract a shadow",
      hint: "When a remnant kneels, choose Extract. Assign them to farm.",
      tab: "army",
      ready: true,
    });
  }
  if (data.shadows.some((s) => s.assignment === "idle") && data.shadows.length > 0) {
    out.push({
      id: "deploy",
      title: "Deploy idle shadows",
      hint: "Send them to farm a gate or hold them in the party.",
      tab: "army",
      ready: true,
    });
  }
  if (data.player.unspent > 0) {
    out.push({
      id: "stats",
      title: `Spend ${data.player.unspent} stat points`,
      hint: "STR hits harder. VIT lives longer. PER extracts more often.",
      tab: "system",
      ready: true,
    });
  }
  const nxt = canRankUp(data);
  if (nxt) {
    out.push({
      id: "rank",
      title: `Promote to ${nxt}-Rank`,
      hint: "The System will rewrite your hunter tag.",
      tab: "sanctuary",
      ready: true,
    });
  }
  const unread = STORY.find((ch) => {
    if (data.story.read.includes(ch.id) && data.story.choices[ch.id]) return false;
    if (ch.requireFlag && !data.flags[ch.requireFlag]) return false;
    if (ch.requireRank && !rankAtLeast(data.player.rank, ch.requireRank)) return false;
    return ch.id !== "awakening" || !data.story.choices.awakening;
  });
  if (unread) {
    out.push({
      id: "lore",
      title: `Read “${unread.title}”`,
      hint: "Lore choices grant small, permanent leans.",
      tab: "story",
    });
  }
  const dailyLeft = data.quests.daily.filter((q) => !q.claimed);
  if (dailyLeft.length && out.length < 4) {
    out.push({
      id: "daily",
      title: "Finish daily quests",
      hint: `${dailyLeft.length} still open. Claims pay gold and essence.`,
      tab: "system",
    });
  }
  if (data.flags["cleared-station"] && !data.flags.metBroker) {
    out.push({
      id: "shop",
      title: "Find a stall between waves",
      hint: "Shopkeepers wait on the road. Buy vials. The System will speak.",
      tab: "gates",
      ready: true,
    });
  }
  if (data.flags["cleared-station"] && (data.gatesCleared.abyss ?? 0) === 0 && data.resources.keys > 0) {
    out.push({
      id: "abyss",
      title: "Descend the Daily Abyss",
      hint: "A seeded wound. Costs one key. Layout changes at dawn.",
      tab: "gates",
      ready: true,
    });
  }
  const locked = Object.values(GATES).find(
    (g) => !g.procedural && rankAtLeast(data.player.rank, g.minRank) && (!g.storyFlag || data.flags[g.storyFlag]) && !data.gatesCleared[g.id],
  );
  if (locked && out.length < 4) {
    out.push({
      id: "next-gate",
      title: `Clear ${locked.name}`,
      hint: locked.blurb,
      tab: "gates",
    });
  }
  return out.slice(0, 4);
}

export function unlockedAchievements(data: SaveData): AchievementDef[] {
  const have = new Set(data.achievements);
  return ACHIEVEMENTS.filter((a) => have.has(a.id));
}

export function achievementProgress(data: SaveData): { def: AchievementDef; have: boolean }[] {
  const have = new Set(data.achievements);
  return ACHIEVEMENTS.map((def) => ({ def, have: have.has(def.id) }));
}

export function checkAchievements(data: SaveData): string[] {
  const have = new Set(data.achievements);
  const newly: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (have.has(a.id)) continue;
    if (a.test(data)) newly.push(a.id);
  }
  return newly;
}

export function collection(data: SaveData) {
  const owned = new Set(data.shadows.map((s) => s.defId));
  const shadows = Object.values(SHADOWS).map((d) => ({ def: d, have: owned.has(d.id) }));
  const gates = Object.values(GATES).map((g) => ({
    def: g,
    have: (data.gatesCleared[g.id] ?? 0) > 0,
    n: data.gatesCleared[g.id] ?? 0,
  }));
  return { shadows, gates };
}
