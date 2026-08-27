import { SHADOWS } from "./content";
import type { ActiveSynergy, RoleId, SaveData, ShadowInst, SynergyDef } from "./types";

export const SYNERGIES: SynergyDef[] = [
  {
    id: "vanguard",
    name: "Iron Vanguard",
    desc: "Knight and tank share a wall. Party defense and vitality rise.",
    roles: ["knight", "tank"],
    def: 0.18,
    hp: 0.12,
  },
  {
    id: "coven",
    name: "Hollow Coven",
    desc: "Mage and lantern braid. Pulse hits harder. Mana returns faster.",
    roles: ["mage", "support"],
    pulse: 0.22,
    mana: 0.28,
  },
  {
    id: "ambush",
    name: "Night Ambush",
    desc: "Assassin and ranger open the gate together. Crits and first blood.",
    roles: ["assassin", "ranger"],
    crit: 10,
    opener: 0.32,
    atk: 0.06,
  },
  {
    id: "pack",
    name: "Ashen Pack",
    desc: "Two beasts hunt as one. Attack speed climbs.",
    minSame: "beast",
    spd: 0.16,
    atk: 0.08,
  },
  {
    id: "bastion",
    name: "Living Bastion",
    desc: "Tank and support refuse to fall. The line holds.",
    roles: ["tank", "support"],
    hp: 0.16,
    def: 0.08,
  },
  {
    id: "duelists",
    name: "Oath and Edge",
    desc: "Knight and assassin — honor, then the cut.",
    roles: ["knight", "assassin"],
    atk: 0.14,
  },
  {
    id: "court",
    name: "Sovereign Court",
    desc: "Four different roles. The army remembers it has a monarch.",
    uniqueMin: 4,
    atk: 0.12,
    def: 0.08,
    hp: 0.08,
    spd: 0.06,
  },
  {
    id: "legion",
    name: "Full Legion",
    desc: "Five shadows in the field. Formation is a weapon.",
    partyMin: 5,
    atk: 0.08,
    hp: 0.08,
  },
  {
    id: "tide",
    name: "Shadow Tide",
    desc: "Three or more grinding the same gate. Idle clears accelerate.",
    farmMin: 3,
    idle: 0.22,
  },
];

function rolesOf(list: ShadowInst[]): RoleId[] {
  return list.map((s) => SHADOWS[s.defId]?.role).filter(Boolean) as RoleId[];
}

function matches(def: SynergyDef, list: ShadowInst[], farmGate?: string): boolean {
  const roles = rolesOf(list);
  const set = new Set(roles);
  if (def.roles && !def.roles.every((r) => set.has(r))) return false;
  if (def.minSame && roles.filter((r) => r === def.minSame).length < 2) return false;
  if (def.uniqueMin && set.size < def.uniqueMin) return false;
  if (def.partyMin && list.length < def.partyMin) return false;
  if (def.farmMin) {
    if (!farmGate) return false;
    const n = list.filter((s) => s.assignment === "farm" && s.farmGateId === farmGate).length;
    if (n < def.farmMin) return false;
  }
  return Boolean(def.roles || def.minSame || def.uniqueMin || def.partyMin || def.farmMin);
}

function toActive(def: SynergyDef): ActiveSynergy {
  return {
    id: def.id,
    name: def.name,
    desc: def.desc,
    atk: def.atk ?? 0,
    def: def.def ?? 0,
    hp: def.hp ?? 0,
    spd: def.spd ?? 0,
    crit: def.crit ?? 0,
    idle: def.idle ?? 0,
    pulse: def.pulse ?? 0,
    mana: def.mana ?? 0,
    opener: def.opener ?? 0,
  };
}

export function partySynergies(data: SaveData): ActiveSynergy[] {
  const party = data.shadows.filter((s) => s.assignment === "party");
  if (party.length === 0) return [];
  return SYNERGIES.filter((d) => !d.farmMin && matches(d, party)).map(toActive);
}

export function farmSynergies(data: SaveData, gateId: string): ActiveSynergy[] {
  const farm = data.shadows.filter((s) => s.assignment === "farm" && s.farmGateId === gateId);
  if (farm.length === 0) return [];
  return SYNERGIES.filter((d) => matches(d, farm, gateId)).map(toActive);
}

export function foldSynergies(list: ActiveSynergy[]): ActiveSynergy {
  return list.reduce(
    (acc, s) => ({
      id: "folded",
      name: "folded",
      desc: "",
      atk: acc.atk + s.atk,
      def: acc.def + s.def,
      hp: acc.hp + s.hp,
      spd: acc.spd + s.spd,
      crit: acc.crit + s.crit,
      idle: acc.idle + s.idle,
      pulse: acc.pulse + s.pulse,
      mana: acc.mana + s.mana,
      opener: Math.max(acc.opener, s.opener),
    }),
    {
      id: "folded",
      name: "folded",
      desc: "",
      atk: 0,
      def: 0,
      hp: 0,
      spd: 0,
      crit: 0,
      idle: 0,
      pulse: 0,
      mana: 0,
      opener: 0,
    },
  );
}

export function potentialSynergies(owned: ShadowInst[]): SynergyDef[] {
  const have = new Set(rolesOf(owned));
  return SYNERGIES.filter((d) => {
    if (d.farmMin) return owned.length >= d.farmMin;
    if (d.roles) return d.roles.some((r) => have.has(r));
    if (d.minSame) return have.has(d.minSame);
    return true;
  });
}
