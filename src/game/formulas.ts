import { BASE_UPGRADES, ITEMS, RANK_ORDER, RANKS, SHADOWS, SKILLS } from "./content";
import { farmSynergies, foldSynergies } from "./synergy";
import type {
  Derived,
  ItemInst,
  RankId,
  SaveData,
  ShadowInst,
  StatId,
} from "./types";

export function rankIndex(r: RankId): number {
  return Math.max(0, RANK_ORDER.indexOf(r));
}

export function rankAtLeast(have: RankId, need: RankId): boolean {
  return rankIndex(have) >= rankIndex(need);
}

export function expToNext(level: number): number {
  return Math.round(16 * Math.pow(level, 1.18));
}

export function fmt(n: number): string {
  const v = Math.floor(n);
  if (Math.abs(v) < 1000) return String(v);
  const units = ["k", "m", "b", "t"];
  let x = v;
  let i = -1;
  while (Math.abs(x) >= 1000 && i < units.length - 1) {
    x /= 1000;
    i += 1;
  }
  const digits = Math.abs(x) >= 10 ? 1 : 2;
  return `${x.toFixed(digits).replace(/\.0$/, "")}${units[i]}`;
}

export function fmtTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s % 60}s`;
  return `${s}s`;
}

export function skillLv(data: SaveData, id: string): number {
  return data.skills[id] ?? 0;
}

export function equipped(data: SaveData): ItemInst[] {
  return data.inventory.filter((i) => i.equipped);
}

export function itemBonus(data: SaveData): {
  atk: number;
  def: number;
  hp: number;
  crit: number;
} {
  const out = { atk: 0, def: 0, hp: 0, crit: 0 };
  for (const inst of equipped(data)) {
    const def = ITEMS[inst.defId];
    if (!def) continue;
    const m = 1 + inst.level * 0.12;
    out.atk += (def.atk ?? 0) * m;
    out.def += (def.def ?? 0) * m;
    out.hp += (def.hp ?? 0) * m;
    out.crit += (def.crit ?? 0) * m;
  }
  return out;
}

export function prestigeMult(data: SaveData): number {
  return 1 + data.prestige.count * 0.12;
}

export function derivePlayer(data: SaveData): Derived {
  const p = data.player;
  const gear = itemBonus(data);
  const originIdle = p.origin === "weakest" ? 0.15 : 0;
  const originCombat = p.origin === "desperate" ? 0.15 : 0;
  const originExtract = p.origin === "isolated" ? 0.2 : 0;
  const originPer = p.origin === "isolated" ? 2 : 0;
  const originStr = p.origin === "desperate" ? 2 : 0;
  const str = p.stats.str + originStr;
  const agi = p.stats.agi;
  const vit = p.stats.vit;
  const intel = p.stats.int;
  const per = p.stats.per + originPer;
  const fatal = skillLv(data, "fatal");
  const armor = skillLv(data, "armor");
  const overclock = skillLv(data, "overclock");
  const extraction = skillLv(data, "extraction");
  const rally = skillLv(data, "rally");
  const logistics = skillLv(data, "logistics");
  const legion = skillLv(data, "legion");
  const vault = data.base.levels.vault ?? 0;
  const well = data.base.levels.well ?? 0;
  const radar = data.base.levels.radar ?? 0;
  const job = p.job;
  const jobIdle = job === "Marshal" ? 0.12 : 0;
  const jobCombat = job === "Duelist" ? 0.12 : 0;
  const jobExtract = job === "Shadowmancer" ? 0.15 : 0;
  const pm = prestigeMult(data);
  const ri = rankIndex(p.rank);

  const hp = Math.round((80 + vit * 12 + p.level * 8 + gear.hp) * (1 + armor * 0.04) * pm);
  const atk = Math.round(
    (8 + str * 3.1 + agi * 0.8 + intel * 0.4 + gear.atk) *
      (1 + fatal * 0.06) *
      (1 + originCombat + jobCombat) *
      pm,
  );
  const def = Math.round((4 + vit * 2.1 + gear.def) * (1 + armor * 0.05) * pm);
  const spd = 0.82 + agi * 0.018 + overclock * 0.03;
  const crit = 5 + per * 0.7 + agi * 0.25 + fatal * 1.2 + gear.crit;
  const extract =
    18 +
    per * 1.6 +
    extraction * 7 +
    originExtract * 100 * 0.2 +
    jobExtract * 100 * 0.15 +
    (data.buffs?.incense ? 18 : 0);
  const idleMult =
    (1 + originIdle + jobIdle + rally * 0.08 + radar * 0.03) * pm;
  const combatMult = (1 + originCombat + jobCombat) * pm;
  const shadowCap = 2 + ri * 2 + vault + (p.origin === "weakest" ? 1 : 0);
  const partyCap = 1 + Math.min(4, Math.floor(ri / 1.5) + (skillLv(data, "formation") > 0 ? 1 : 0));
  const farmSlots = 1 + Math.floor(ri / 2) + legion + (radar >= 3 ? 1 : 0);
  const offlineHours = 8 + logistics * 1.5 + well * 0.4 + (data.flags.quietReports ? 2 : 0);

  return {
    hp,
    atk,
    def,
    spd: Math.min(1.8, spd),
    crit: Math.min(65, crit),
    extract: Math.min(85, extract),
    idleMult,
    combatMult,
    shadowCap,
    partyCap: Math.min(5, partyCap),
    farmSlots: Math.min(4, farmSlots),
    offlineHours: Math.min(16, offlineHours),
  };
}

export function shadowPower(sh: ShadowInst, data: SaveData): number {
  const def = SHADOWS[sh.defId];
  if (!def) return 0;
  const star = 1 + sh.stars * 0.18;
  const lv = 1 + (sh.level - 1) * 0.11;
  const rankM = 1 + rankIndex(def.rank) * 0.08;
  const dominion = 1 + skillLv(data, "dominion") * 0.07;
  const job = data.player.job === "Shadowmancer" ? 1.1 : 1;
  const guard = sh.assignment === "guard" ? 0.25 : 1;
  return def.baseAtk * star * lv * rankM * dominion * job * guard * prestigeMult(data);
}

export function shadowHp(sh: ShadowInst, data: SaveData): number {
  const def = SHADOWS[sh.defId];
  if (!def) return 80;
  const star = 1 + sh.stars * 0.14;
  const lv = 1 + (sh.level - 1) * 0.1;
  return Math.round(def.baseHp * star * lv * prestigeMult(data));
}

export function armyFarmDps(data: SaveData, gateId: string): number {
  const assigned = data.shadows.filter(
    (s) => s.assignment === "farm" && s.farmGateId === gateId,
  );
  const dps = assigned.reduce((sum, s) => {
    const def = SHADOWS[s.defId];
    const spd = def?.spd ?? 1;
    return sum + shadowPower(s, data) * spd;
  }, 0);
  const barracks = 1 + (data.base.levels.barracks ?? 0) * 0.04;
  const syn = foldSynergies(farmSynergies(data, gateId));
  return dps * derivePlayer(data).idleMult * barracks * (1 + syn.idle);
}

export function shadowXpToNext(level: number): number {
  return Math.round(24 * Math.pow(level, 1.15));
}

export function skillCost(id: string, nextLevel: number): { essence: number; crystals: number } {
  const def = SKILLS[id];
  const m = nextLevel;
  return {
    essence: Math.round(def.essence * m * 1.15),
    crystals: Math.round(def.crystals * m * 1.1),
  };
}

export function baseCost(id: string, nextLevel: number): { gold: number; crystals: number } {
  const def = BASE_UPGRADES[id];
  const m = Math.pow(1.35, nextLevel - 1);
  return {
    gold: Math.round(def.gold * m),
    crystals: Math.round(def.crystals * m),
  };
}

export function forgeCost(level: number, data: SaveData): { gold: number; crystals: number } {
  const disc = 1 - Math.min(0.4, (data.base.levels.forge ?? 0) * 0.07);
  return {
    gold: Math.round(80 * Math.pow(1.4, level) * disc),
    crystals: Math.round(6 * Math.pow(1.28, level) * disc),
  };
}

export function starCost(stars: number): { essence: number; gold: number } {
  return {
    essence: Math.round(25 * Math.pow(1.6, stars)),
    gold: Math.round(120 * Math.pow(1.5, stars)),
  };
}

export function nextRank(current: RankId): RankId | null {
  const i = rankIndex(current);
  return RANK_ORDER[i + 1] ?? null;
}

export function canRankUp(data: SaveData): RankId | null {
  const nxt = nextRank(data.player.rank);
  if (!nxt || nxt === data.player.rank) return null;
  const def = RANKS.find((r) => r.id === nxt);
  if (!def) return null;
  if ((data.player.level ?? 0) < def.levelReq) return null;
  if ((data.shadows?.length ?? 0) < def.shadowReq) return null;
  if (def.gateReq && !(data.gatesCleared?.[def.gateReq] > 0)) return null;
  return nxt;
}

export function dailyKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function weekKey(d = new Date()): string {
  const tmp = new Date(d);
  tmp.setHours(0, 0, 0, 0);
  tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
  const week1 = new Date(tmp.getFullYear(), 0, 4);
  const w =
    1 +
    Math.round(
      ((tmp.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7,
    );
  return `${tmp.getFullYear()}-W${w}`;
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;
}

export function clamp(n: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, n));
}

export const STAT_IDS: StatId[] = ["str", "agi", "vit", "int", "per"];
