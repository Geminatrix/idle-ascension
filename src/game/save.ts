import { SAVE_KEY, SAVE_VERSION, type BagState, type RunBuffs, type SaveData } from "./types";

const emptyBag = (): BagState => ({ vial: 0, incense: 0, tonic: 0, ward: 0 });
const emptyBuffs = (): RunBuffs => ({ incense: false, tonic: false, ward: false });

export function defaultSave(): SaveData {
  return {
    version: SAVE_VERSION,
    createdAt: Date.now(),
    lastTick: Date.now(),
    player: {
      name: "",
      origin: "weakest",
      rank: "E",
      level: 1,
      exp: 0,
      stats: { str: 5, agi: 5, vit: 5, int: 5, per: 5 },
      unspent: 0,
      title: "E-Rank Hunter",
      job: "None",
    },
    resources: { gold: 40, crystals: 8, essence: 0, keys: 2 },
    shadows: [],
    inventory: [
      { id: "start-weapon", defId: "broken-sword", level: 0, equipped: true },
      { id: "start-armor", defId: "scrap-mail", level: 0, equipped: true },
    ],
    bag: { vial: 1, incense: 0, tonic: 0, ward: 0 },
    buffs: emptyBuffs(),
    skills: {},
    base: { levels: { well: 0, vault: 0, radar: 0, barracks: 0, forge: 0 } },
    story: { introStep: 0, read: [], choices: {} },
    quests: { day: "", week: "", daily: [], weekly: [], main: [] },
    farmBank: { gold: 0, crystals: 0, essence: 0, exp: 0, clears: 0 },
    settings: {
      sfx: true,
      music: true,
      shake: true,
      haptics: true,
      reducedJuice: false,
      masterVol: 0.85,
      sfxVol: 0.85,
      musicVol: 0.78,
      combatSpeed: 1,
      autoExtract: false,
      damageNumbers: true,
      combatHelp: true,
    },
    prestige: { count: 0, aura: false },
    flags: {},
    log: [],
    gatesCleared: {},
    potions: 3,
    achievements: [],
    lifetime: { clears: 0, extracts: 0, abyss: 0, purchases: 0 },
    seenHelp: false,
  };
}

function migrate(raw: SaveData): SaveData {
  const base = defaultSave();
  const s = { ...base, ...raw, version: SAVE_VERSION };
  s.player = { ...base.player, ...raw.player, stats: { ...base.player.stats, ...raw.player?.stats } };
  s.resources = { ...base.resources, ...raw.resources };
  s.settings = { ...base.settings, ...raw.settings };
  s.prestige = { ...base.prestige, ...raw.prestige };
  s.base = { levels: { ...base.base.levels, ...raw.base?.levels } };
  s.story = { ...base.story, ...raw.story, choices: { ...base.story.choices, ...raw.story?.choices } };
  s.quests = { ...base.quests, ...raw.quests };
  s.farmBank = { ...base.farmBank, ...raw.farmBank };
  s.shadows = raw.shadows ?? [];
  s.inventory = raw.inventory ?? base.inventory;
  s.bag = { ...emptyBag(), ...raw.bag };
  s.buffs = { ...emptyBuffs(), ...raw.buffs };
  s.skills = raw.skills ?? {};
  s.flags = raw.flags ?? {};
  s.log = raw.log ?? [];
  s.gatesCleared = raw.gatesCleared ?? {};
  s.achievements = raw.achievements ?? [];
  s.lifetime = { ...base.lifetime, ...raw.lifetime };
  s.seenHelp = raw.seenHelp ?? false;
  if (typeof s.settings.masterVol !== "number") s.settings.masterVol = 0.85;
  if (typeof s.settings.sfxVol !== "number") s.settings.sfxVol = 0.85;
  if (typeof s.settings.musicVol !== "number") s.settings.musicVol = 0.78;
  if (typeof s.settings.combatSpeed !== "number") s.settings.combatSpeed = 1;
  if (typeof s.settings.autoExtract !== "boolean") s.settings.autoExtract = false;
  if (typeof s.settings.damageNumbers !== "boolean") s.settings.damageNumbers = true;
  if (typeof s.settings.combatHelp !== "boolean") s.settings.combatHelp = true;
  if (typeof s.lifetime.purchases !== "number") s.lifetime.purchases = 0;
  return s;
}

export function loadSave(): SaveData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SaveData;
    return migrate(parsed);
  } catch {
    try {
      const bak = localStorage.getItem(`${SAVE_KEY}:bak`);
      if (!bak) return null;
      return migrate(JSON.parse(bak) as SaveData);
    } catch {
      return null;
    }
  }
}

export function writeSave(data: SaveData): void {
  if (typeof window === "undefined") return;
  try {
    const prev = localStorage.getItem(SAVE_KEY);
    if (prev) localStorage.setItem(`${SAVE_KEY}:bak`, prev);
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    /* private mode / quota */
  }
}

export function clearSave(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem(`${SAVE_KEY}:bak`);
  } catch {
    /* ignore */
  }
}

export function exportSave(data: SaveData): string {
  return JSON.stringify(data);
}

export function importSave(json: string): SaveData | null {
  try {
    const parsed = JSON.parse(json) as SaveData;
    if (!parsed || typeof parsed !== "object") return null;
    return migrate(parsed);
  } catch {
    return null;
  }
}

export function hasSave(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}
