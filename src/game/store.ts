import { create } from "zustand";
import { startCombat, stepCombat, type CombatInput } from "./combat";
import { ACHIEVEMENTS, BASE_UPGRADES, GATE_LIST, GATES, ITEMS, SHADOWS, SKILLS, STORY } from "./content";
import { generateDungeon } from "./dungeon";
import { BAG_DEFS, ENCOUNTERS, hubStock } from "./events";
import {
  armyFarmDps,
  baseCost,
  canRankUp,
  dailyKey,
  derivePlayer,
  expToNext,
  forgeCost,
  rankAtLeast,
  rankIndex,
  skillCost,
  skillLv,
  starCost,
  shadowXpToNext,
  uid,
  weekKey,
} from "./formulas";
import { checkAchievements } from "./goals";
import { clearSave, defaultSave, importSave, loadSave, writeSave, exportSave } from "./save";
import { partySynergies } from "./synergy";
import { sfxUnlock } from "./audio";
import type {
  AssignId,
  BagId,
  CombatState,
  FarmAccum,
  OfflineReport,
  OriginId,
  PendingExtract,
  SaveData,
  ScreenId,
  ShadowInst,
  ShopOffer,
  StatId,
  TabId,
  Toast,
} from "./types";

type GameStore = SaveData & {
  hydrated: boolean;
  hasSave: boolean;
  screen: ScreenId;
  tab: TabId;
  combat: CombatState | null;
  pendingOffline: OfflineReport | null;
  pendingExtract: PendingExtract | null;
  pendingRank: string | null;
  levelFlash: number;
  toasts: Toast[];
  hydrate: () => void;
  tick: (now: number) => void;
  persistNow: () => void;
  createHunter: (name: string, origin: OriginId) => void;
  continueGame: () => void;
  newHunter: () => void;
  advanceIntro: () => void;
  setTab: (tab: TabId) => void;
  allocateStat: (id: StatId) => void;
  buySkill: (id: string) => void;
  assignShadow: (id: string, assignment: AssignId, gateId?: string | null) => void;
  deployFarm: () => void;
  claimFarm: () => void;
  enterGate: (gateId: string) => void;
  combatTick: (dt: number, input: CombatInput) => void;
  setCombatAuto: (auto: boolean) => void;
  finishCombat: () => void;
  retreatCombat: () => void;
  extractNow: () => void;
  skipExtract: () => void;
  starShadow: (id: string) => void;
  upgradeBase: (id: string) => void;
  equipItem: (id: string) => void;
  upgradeItem: (id: string) => void;
  claimOffline: () => void;
  tryRankUp: () => void;
  dismissRank: () => void;
  readChapter: (id: string, choiceId: string) => void;
  claimDaily: (id: string) => void;
  reclaimThrone: () => void;
  patchSettings: (p: Partial<SaveData["settings"]>) => void;
  pushToast: (text: string, kind?: Toast["kind"]) => void;
  dismissHelp: () => void;
  importSaveJson: (json: string) => boolean;
  exportSaveJson: () => string;
  resolveEncounter: (choiceId: string) => void;
  buyOffer: (offerId: string, source: "combat" | "hub") => void;
  useBagItem: (id: BagId) => void;
  setHubShop: (open: boolean) => void;
  hubShop: boolean;
};

const emptyFarm = (): FarmAccum => ({ gold: 0, crystals: 0, essence: 0, exp: 0, clears: 0 });

function snapshot(s: GameStore): SaveData {
  return {
    version: s.version,
    createdAt: s.createdAt,
    lastTick: s.lastTick,
    player: s.player,
    resources: s.resources,
    shadows: s.shadows,
    inventory: s.inventory,
    bag: s.bag,
    buffs: s.buffs,
    skills: s.skills,
    base: s.base,
    story: s.story,
    quests: s.quests,
    farmBank: s.farmBank,
    settings: s.settings,
    prestige: s.prestige,
    flags: s.flags,
    log: s.log.slice(0, 40),
    gatesCleared: s.gatesCleared,
    potions: s.potions,
    achievements: s.achievements,
    lifetime: s.lifetime,
    seenHelp: s.seenHelp,
  };
}

let persistTimer: number | null = null;
function schedulePersist(get: () => GameStore): void {
  if (typeof window === "undefined") return;
  if (persistTimer) window.clearTimeout(persistTimer);
  persistTimer = window.setTimeout(() => {
    const s = get();
    if (s.hydrated && s.player.name) writeSave(snapshot(s));
  }, 400);
}

function bumpQuest(list: SaveData["quests"]["daily"], id: string, n = 1) {
  return list.map((q) => (q.id === id ? { ...q, progress: q.progress + n } : q));
}

function grantNewAchievements(
  set: (partial: Partial<GameStore> | ((s: GameStore) => Partial<GameStore>)) => void,
  get: () => GameStore,
): void {
  const s = get();
  if (!s.player.name) return;
  const newly = checkAchievements(snapshot(s));
  if (!newly.length) return;
  set({ achievements: [...s.achievements, ...newly] });
  if (newly.length === 1) {
    const def = ACHIEVEMENTS.find((a) => a.id === newly[0]);
    if (def) get().pushToast(`Unlocked: ${def.name}`, "rank");
  } else {
    get().pushToast(`${newly.length} seals unlocked.`, "rank");
  }
  sfxUnlock();
}

function freshDailies() {
  return [
    { id: "login", progress: 1, claimed: false },
    { id: "gates", progress: 0, claimed: false },
    { id: "extract", progress: 0, claimed: false },
    { id: "stats", progress: 0, claimed: false },
  ];
}

function freshWeeklies() {
  return [
    { id: "clears", progress: 0, claimed: false },
    { id: "essence", progress: 0, claimed: false },
  ];
}

function ensureQuests(s: SaveData): SaveData {
  const day = dailyKey();
  const week = weekKey();
  let quests = s.quests;
  if (quests.day !== day) quests = { ...quests, day, daily: freshDailies() };
  if (quests.week !== week) quests = { ...quests, week, weekly: freshWeeklies() };
  return { ...s, quests };
}

function grantExp(s: SaveData, amount: number): { s: SaveData; levels: number } {
  let exp = s.player.exp + amount;
  let level = s.player.level;
  let unspent = s.player.unspent;
  let levels = 0;
  while (exp >= expToNext(level) && level < 200) {
    exp -= expToNext(level);
    level += 1;
    unspent += 3;
    levels += 1;
  }
  return {
    s: { ...s, player: { ...s.player, exp, level, unspent } },
    levels,
  };
}

function grantShadowXp(shadows: ShadowInst[], dt: number, barracks: number): ShadowInst[] {
  return shadows.map((sh) => {
    if (sh.assignment !== "farm" && sh.assignment !== "party") return sh;
    let exp = sh.exp + dt * (3 + barracks * 0.8);
    let level = sh.level;
    while (exp >= shadowXpToNext(level) && level < 80) {
      exp -= shadowXpToNext(level);
      level += 1;
    }
    return { ...sh, exp, level };
  });
}

function simulateIdle(data: SaveData, dt: number): { data: SaveData; report: OfflineReport } {
  const der = derivePlayer(data);
  const farmGates = new Set(
    data.shadows.filter((s) => s.assignment === "farm" && s.farmGateId).map((s) => s.farmGateId as string),
  );
  const report: OfflineReport = {
    seconds: dt,
    gold: 0,
    crystals: 0,
    essence: 0,
    exp: 0,
    clears: 0,
    capped: dt >= der.offlineHours * 3600 - 1,
  };
  let gold = 0;
  let crystals = (data.base.levels.well ?? 0) * 0.015 * dt;
  let essence = 0;
  let exp = 0;
  let clears = 0;

  for (const gateId of farmGates) {
    const gate = GATES[gateId];
    if (!gate) continue;
    const dps = armyFarmDps(data, gateId);
    if (dps <= 0) continue;
    const perClear = Math.max(6, gate.idleHp / Math.max(8, dps));
    const n = Math.min(400, dt / perClear);
    const whole = Math.floor(n);
    const frac = n - whole;
    gold += gate.rewards.gold * n * 0.85;
    crystals += gate.rewards.crystals * n * 0.7;
    essence += gate.rewards.essence * n * 0.55;
    exp += gate.rewards.exp * n * 0.45;
    clears += whole;
    if (frac > 0 && whole === 0) {
      gold += gate.rewards.gold * frac * 0.85;
      crystals += gate.rewards.crystals * frac * 0.7;
      essence += gate.rewards.essence * frac * 0.55;
      exp += gate.rewards.exp * frac * 0.45;
    }
  }

  report.gold = Math.round(gold);
  report.crystals = Math.round(crystals);
  report.essence = Math.round(essence);
  report.exp = Math.round(exp);
  report.clears = clears;

  let next: SaveData = {
    ...data,
    resources: {
      ...data.resources,
      gold: data.resources.gold + report.gold,
      crystals: data.resources.crystals + report.crystals,
      essence: data.resources.essence + report.essence,
    },
    farmBank: {
      gold: data.farmBank.gold + report.gold,
      crystals: data.farmBank.crystals + report.crystals,
      essence: data.farmBank.essence + report.essence,
      exp: data.farmBank.exp + report.exp,
      clears: data.farmBank.clears + report.clears,
    },
    shadows: grantShadowXp(data.shadows, dt, data.base.levels.barracks ?? 0),
    quests: {
      ...data.quests,
      daily: bumpQuest(data.quests.daily, "gates", report.clears),
      weekly: bumpQuest(data.quests.weekly, "clears", report.clears),
    },
  };
  const g = grantExp(next, report.exp);
  next = g.s;
  return { data: next, report };
}

function applyDrop(data: SaveData, gateId: string): SaveData {
  const gate = GATES[gateId];
  if (!gate || gate.dropIds.length === 0) return data;
  if (Math.random() > 0.35) return data;
  const defId = gate.dropIds[Math.floor(Math.random() * gate.dropIds.length)];
  const def = ITEMS[defId];
  if (!def) return data;
  if (data.inventory.some((i) => i.defId === defId)) return data;
  return {
    ...data,
    inventory: [...data.inventory, { id: uid("it"), defId, level: 0, equipped: false }],
    log: [{ id: uid("lg"), t: Date.now(), text: `Acquired ${def.name}.`, kind: "loot" as const }, ...data.log].slice(0, 40),
  };
}

function applyOffer(data: SaveData, offer: ShopOffer): SaveData | null {
  const crystals = offer.crystals ?? 0;
  if (data.resources.gold < offer.gold || data.resources.crystals < crystals) return null;
  if (offer.kind === "gear" && offer.itemId && data.inventory.some((i) => i.defId === offer.itemId)) return null;
  let next: SaveData = {
    ...data,
    resources: {
      ...data.resources,
      gold: data.resources.gold - offer.gold,
      crystals: data.resources.crystals - crystals,
    },
    lifetime: { ...data.lifetime, purchases: (data.lifetime.purchases ?? 0) + 1 },
    flags: { ...data.flags, metBroker: true },
    bag: { ...data.bag },
  };
  if (offer.kind === "potion") next.potions = Math.min(6, next.potions + 1);
  if (offer.kind === "key") next.resources = { ...next.resources, keys: next.resources.keys + 1 };
  if (offer.kind === "bag" && offer.bagId) {
    next.bag = { ...next.bag, [offer.bagId]: (next.bag[offer.bagId] ?? 0) + 1 };
  }
  if (offer.kind === "gear" && offer.itemId) {
    next.inventory = [...next.inventory, { id: uid("it"), defId: offer.itemId, level: 0, equipped: false }];
  }
  next.log = [
    { id: uid("lg"), t: Date.now(), text: `Bought ${offer.name}.`, kind: "loot" as const },
    ...next.log,
  ].slice(0, 40);
  return next;
}

const blank = defaultSave();

export const useGame = create<GameStore>((set, get) => ({
  ...blank,
  hydrated: false,
  hasSave: false,
  screen: "title",
  tab: "sanctuary",
  combat: null,
  pendingOffline: null,
  pendingExtract: null,
  pendingRank: null,
  levelFlash: 0,
  toasts: [],
  hubShop: false,

  hydrate: () => {
    const loaded = loadSave();
    if (!loaded || !loaded.player.name) {
      set({ hydrated: true, hasSave: Boolean(loaded?.player.name), screen: "title" });
      return;
    }
    let data = ensureQuests(loaded);
    const now = Date.now();
    const dt = Math.max(0, (now - data.lastTick) / 1000);
    const cap = derivePlayer(data).offlineHours * 3600;
    const sim = Math.min(dt, cap);
    if (sim > 90) {
      const { data: next, report } = simulateIdle(data, sim);
      set({
        ...next,
        lastTick: now,
        hydrated: true,
        hasSave: true,
        screen: "main",
        pendingOffline: report,
      });
    } else {
      if (sim > 1) {
        const { data: next } = simulateIdle(data, sim);
        data = next;
      }
      set({ ...data, lastTick: now, hydrated: true, hasSave: true, screen: "main" });
    }
    queueMicrotask(() => grantNewAchievements(set, get));
  },

  tick: (now) => {
    const s = get();
    if (!s.hydrated || !s.player.name || s.screen === "title" || s.screen === "create" || s.screen === "intro") return;
    if (s.pendingOffline) return;
    const dt = Math.max(0, (now - s.lastTick) / 1000);
    if (dt < 0.25) return;
    const { data } = simulateIdle(snapshot(s), Math.min(dt, 2.5));
    set({ ...data, lastTick: now, levelFlash: s.levelFlash });
    schedulePersist(get);
  },

  persistNow: () => {
    const s = get();
    if (s.hydrated && s.player.name) writeSave(snapshot(s));
  },

  createHunter: (name, origin) => {
    const d = defaultSave();
    d.player.name = name.trim().slice(0, 18);
    d.player.origin = origin;
    d.createdAt = Date.now();
    d.lastTick = Date.now();
    d.quests = { day: dailyKey(), week: weekKey(), daily: freshDailies(), weekly: freshWeeklies(), main: [] };
    d.log = [{ id: uid("lg"), t: Date.now(), text: "The Player System has awakened.", kind: "system" }];
    set({
      ...d,
      hydrated: true,
      hasSave: true,
      screen: "intro",
      tab: "sanctuary",
      combat: null,
      pendingOffline: null,
      hubShop: false,
    });
    writeSave(d);
  },

  continueGame: () => {
    const s = get();
    if (s.player.name) set({ screen: s.story.introStep >= 4 ? "main" : "intro" });
  },

  newHunter: () => {
    clearSave();
    set({
      ...defaultSave(),
      hydrated: true,
      hasSave: false,
      screen: "create",
      tab: "sanctuary",
      combat: null,
      pendingOffline: null,
      pendingExtract: null,
      pendingRank: null,
      toasts: [],
      hubShop: false,
    });
  },

  advanceIntro: () => {
    const s = get();
    const next = s.story.introStep + 1;
    if (next >= 4) {
      set({
        screen: "main",
        tab: "gates",
        story: { ...s.story, introStep: next, read: ["awakening"] },
        flags: { ...s.flags, tutorialGate: true },
      });
      get().pushToast("A gate has opened. Enter it.", "system");
    } else {
      set({ story: { ...s.story, introStep: next } });
    }
    schedulePersist(get);
  },

  setTab: (tab) => set({ tab }),

  allocateStat: (id) => {
    const s = get();
    if (s.player.unspent <= 0) return;
    set({
      player: {
        ...s.player,
        unspent: s.player.unspent - 1,
        stats: { ...s.player.stats, [id]: s.player.stats[id] + 1 },
      },
      quests: { ...s.quests, daily: bumpQuest(s.quests.daily, "stats") },
    });
    schedulePersist(get);
  },

  buySkill: (id) => {
    const s = get();
    const def = SKILLS[id];
    const lv = skillLv(s, id);
    if (lv >= def.max) return;
    if (!rankAtLeast(s.player.rank, def.reqRank)) return;
    if (def.reqSkill && skillLv(s, def.reqSkill.id) < def.reqSkill.level) return;
    const cost = skillCost(id, lv + 1);
    if (s.resources.essence < cost.essence || s.resources.crystals < cost.crystals) return;
    set({
      skills: { ...s.skills, [id]: lv + 1 },
      resources: {
        ...s.resources,
        essence: s.resources.essence - cost.essence,
        crystals: s.resources.crystals - cost.crystals,
      },
    });
    get().pushToast(`${def.name} advanced.`, "system");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  assignShadow: (id, assignment, gateId = null) => {
    const s = get();
    const der = derivePlayer(s);
    const sh = s.shadows.find((x) => x.id === id);
    if (!sh) return;
    if (assignment === "party") {
      const n = s.shadows.filter((x) => x.assignment === "party" && x.id !== id).length;
      if (n >= der.partyCap) {
        get().pushToast("Party is full.", "system");
        return;
      }
    }
    if (assignment === "farm") {
      const used = new Set(
        s.shadows.filter((x) => x.assignment === "farm" && x.farmGateId && x.id !== id).map((x) => x.farmGateId),
      );
      const gid = gateId ?? [...used][0] ?? "nest";
      const slots = used.has(gid) ? used.size : used.size + 1;
      if (!used.has(gid) && slots > der.farmSlots) {
        get().pushToast("No free farm slots. Upgrade Legion or Radar.", "system");
        return;
      }
      set({
        shadows: s.shadows.map((x) =>
          x.id === id ? { ...x, assignment: "farm", farmGateId: gid } : x,
        ),
      });
      schedulePersist(get);
      return;
    }
    set({
      shadows: s.shadows.map((x) =>
        x.id === id ? { ...x, assignment, farmGateId: null } : x,
      ),
    });
    schedulePersist(get);
  },

  deployFarm: () => {
    const s = get();
    const unlocked = GATE_LIST.filter(
      (g) => rankAtLeast(s.player.rank, g.minRank) && (!g.storyFlag || s.flags[g.storyFlag]),
    ).sort((a, b) => rankIndex(a.rank) - rankIndex(b.rank));
    const target = unlocked[unlocked.length - 1] ?? unlocked[0];
    if (!target) return;
    const idle = s.shadows.filter((sh) => sh.assignment !== "party");
    if (idle.length === 0) {
      get().pushToast("No free shadows to deploy.", "system");
      return;
    }
    let farmed = 0;
    const next = s.shadows.map((sh) => {
      if (sh.assignment === "party" || sh.assignment === "guard") return sh;
      if (farmed >= 12) return sh;
      farmed += 1;
      return { ...sh, assignment: "farm" as const, farmGateId: target.id };
    });
    set({ shadows: next });
    get().pushToast(`Shadows deployed to ${target.name}.`, "system");
    schedulePersist(get);
  },

  claimFarm: () => {
    const s = get();
    const b = s.farmBank;
    if (b.gold + b.crystals + b.essence + b.exp <= 0) {
      get().pushToast("Nothing waiting in the vault.", "system");
      return;
    }
    const g = grantExp(s, 0);
    set({
      ...g.s,
      farmBank: emptyFarm(),
    });
    get().pushToast("Vault claimed. Yield already in your pack.", "loot");
    schedulePersist(get);
  },

  enterGate: (gateId) => {
    const s = get();
    const gate = GATES[gateId];
    if (!gate) return;
    if (!rankAtLeast(s.player.rank, gate.minRank)) {
      get().pushToast("Rank too low for this gate.", "system");
      return;
    }
    if (gate.storyFlag && !s.flags[gate.storyFlag]) {
      get().pushToast("This gate is still sealed.", "system");
      return;
    }
    if (gate.keyCost && s.resources.keys < gate.keyCost) {
      get().pushToast("Need a gate key. Dailies and promotions grant them.", "system");
      return;
    }
    const resources = gate.keyCost
      ? { ...s.resources, keys: s.resources.keys - gate.keyCost }
      : s.resources;
    const data = { ...snapshot(s), resources };
    const dungeon = generateDungeon(gateId, data);
    const combat = startCombat(data, gateId, dungeon);
    if (!s.flags.extractedOnce) combat.extractOffer = null;
    const syn = partySynergies(data);
    set({
      screen: "combat",
      combat,
      resources,
      buffs: { incense: data.buffs?.incense ?? false, tonic: false, ward: false },
      flags: {
        ...s.flags,
        tutorialExtract: gateId === "station" && !s.flags.extractedOnce,
        synergyOnce: s.flags.synergyOnce || syn.length > 0,
      },
    });
  },

  combatTick: (dt, input) => {
    const s = get();
    if (!s.combat || s.combat.result !== "ongoing") return;
    const speed = Math.max(1, Math.min(2, s.settings.combatSpeed || 1));
    const next = stepCombat(s.combat, snapshot(s), dt * speed, input);
    set({ combat: { ...next } });
  },

  setCombatAuto: (auto) => {
    const s = get();
    if (!s.combat) return;
    set({ combat: { ...s.combat, auto } });
  },

  finishCombat: () => {
    const s = get();
    const c = s.combat;
    if (!c) return;
    if (c.result === "victory") {
      let data: SaveData = snapshot(s);
      data.resources = {
        ...data.resources,
        gold: data.resources.gold + c.rewards.gold,
        crystals: data.resources.crystals + c.rewards.crystals,
        essence: data.resources.essence + c.rewards.essence,
      };
      data.gatesCleared = {
        ...data.gatesCleared,
        [c.gateId]: (data.gatesCleared[c.gateId] ?? 0) + 1,
      };
      data.flags = {
        ...data.flags,
        [`cleared-${c.gateId}`]: true,
        tutorialGate: false,
      };
      data.quests = {
        ...data.quests,
        daily: bumpQuest(data.quests.daily, "gates"),
        weekly: bumpQuest(data.quests.weekly, "clears"),
      };
      data.potions = Math.max(2, Math.min(6, c.potions));
      data.buffs = { incense: false, tonic: false, ward: false };
      data.lifetime = {
        ...data.lifetime,
        clears: data.lifetime.clears + 1,
        abyss: data.lifetime.abyss + (c.gateId === "abyss" ? 1 : 0),
      };
      if (c.synergyIds.length) data.flags.synergyOnce = true;
      data.log = [
        {
          id: uid("lg"),
          t: Date.now(),
          text: `${GATES[c.gateId].name} cleared.`,
          kind: "combat" as const,
        },
        ...data.log,
      ].slice(0, 40);
      const g = grantExp(data, c.rewards.exp);
      data = applyDrop(g.s, c.gateId);
      const extract = c.extractOffer;
      set({
        ...data,
        screen: "main",
        tab: extract ? "army" : "sanctuary",
        combat: null,
        pendingExtract: extract,
        levelFlash: g.levels,
        potions: data.potions,
        hubShop: false,
      });
      if (g.levels > 0) get().pushToast(`Level up. +${g.levels * 3} stat points.`, "rank");
      get().pushToast("Gate cleared.", "loot");
      grantNewAchievements(set, get);
    } else {
      const gate = GATES[c.gateId];
      const refund = gate?.keyCost ? s.resources.keys + gate.keyCost : s.resources.keys;
      set({
        screen: "main",
        combat: null,
        potions: Math.max(1, s.potions),
        resources: { ...s.resources, keys: refund },
      });
      get().pushToast("You withdrew. No penalty — try again when ready.", "system");
    }
    schedulePersist(get);
  },

  retreatCombat: () => {
    const s = get();
    const gate = s.combat ? GATES[s.combat.gateId] : null;
    const keys = gate?.keyCost ? s.resources.keys + gate.keyCost : s.resources.keys;
    set({ screen: "main", combat: null, resources: { ...s.resources, keys } });
    get().pushToast("Retreated. The gate remains.", "system");
  },

  extractNow: () => {
    const s = get();
    const p = s.pendingExtract;
    if (!p) return;
    const def = SHADOWS[p.defId];
    if (!def) {
      set({ pendingExtract: null });
      return;
    }
    if (s.shadows.some((sh) => sh.defId === p.defId)) {
      set({
        pendingExtract: null,
        resources: { ...s.resources, essence: s.resources.essence + 18 },
      });
      get().pushToast("Already bound. Essence gathered instead.", "loot");
      schedulePersist(get);
      return;
    }
    const der = derivePlayer(s);
    if (s.shadows.length >= der.shadowCap) {
      get().pushToast("Vault is full. Upgrade Shadow Vault.", "system");
      return;
    }
    const inst: ShadowInst = {
      id: uid("sh"),
      defId: p.defId,
      level: 1,
      exp: 0,
      stars: 0,
      assignment: "idle",
      farmGateId: null,
    };
    set({
      pendingExtract: null,
      shadows: [...s.shadows, inst],
      flags: { ...s.flags, extractedOnce: true, tutorialExtract: false },
      resources: { ...s.resources, essence: s.resources.essence + 10 },
      lifetime: { ...s.lifetime, extracts: s.lifetime.extracts + 1 },
      quests: { ...s.quests, daily: bumpQuest(s.quests.daily, "extract") },
      log: [
        { id: uid("lg"), t: Date.now(), text: `Shadow extracted: ${def.name}.`, kind: "system" as const },
        ...s.log,
      ].slice(0, 40),
    });
    get().pushToast(`${def.name} kneels. Assign them to farm.`, "rank");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  skipExtract: () => {
    const s = get();
    set({
      pendingExtract: null,
      resources: { ...s.resources, essence: s.resources.essence + 6 },
    });
    schedulePersist(get);
  },

  starShadow: (id) => {
    const s = get();
    const sh = s.shadows.find((x) => x.id === id);
    if (!sh || sh.stars >= 5) return;
    const cost = starCost(sh.stars);
    if (s.resources.essence < cost.essence || s.resources.gold < cost.gold) return;
    set({
      shadows: s.shadows.map((x) => (x.id === id ? { ...x, stars: x.stars + 1 } : x)),
      resources: {
        ...s.resources,
        essence: s.resources.essence - cost.essence,
        gold: s.resources.gold - cost.gold,
      },
    });
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  upgradeBase: (id) => {
    const s = get();
    const def = BASE_UPGRADES[id];
    const lv = s.base.levels[id] ?? 0;
    if (lv >= def.max) return;
    const cost = baseCost(id, lv + 1);
    if (s.resources.gold < cost.gold || s.resources.crystals < cost.crystals) return;
    set({
      base: { levels: { ...s.base.levels, [id]: lv + 1 } },
      resources: {
        ...s.resources,
        gold: s.resources.gold - cost.gold,
        crystals: s.resources.crystals - cost.crystals,
      },
    });
    get().pushToast(`${def.name} improved.`, "system");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  equipItem: (id) => {
    const s = get();
    const item = s.inventory.find((i) => i.id === id);
    if (!item) return;
    const def = ITEMS[item.defId];
    set({
      inventory: s.inventory.map((i) => {
        const d = ITEMS[i.defId];
        if (i.id === id) return { ...i, equipped: true };
        if (d.slot === def.slot) return { ...i, equipped: false };
        return i;
      }),
    });
    schedulePersist(get);
  },

  upgradeItem: (id) => {
    const s = get();
    const item = s.inventory.find((i) => i.id === id);
    if (!item || item.level >= 8) return;
    const cost = forgeCost(item.level, s);
    if (s.resources.gold < cost.gold || s.resources.crystals < cost.crystals) return;
    set({
      inventory: s.inventory.map((i) => (i.id === id ? { ...i, level: i.level + 1 } : i)),
      resources: {
        ...s.resources,
        gold: s.resources.gold - cost.gold,
        crystals: s.resources.crystals - cost.crystals,
      },
    });
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  claimOffline: () => set({ pendingOffline: null }),

  tryRankUp: () => {
    const s = get();
    const nxt = canRankUp(s);
    if (!nxt) return;
    const titles: Record<string, string> = {
      D: "D-Rank Hunter",
      C: "C-Rank Hunter",
      B: "B-Rank Hunter",
      A: "A-Rank Hunter",
      S: "S-Rank Hunter",
      National: "National Hunter",
      Monarch: "Shadow Monarch",
    };
    set({
      player: { ...s.player, rank: nxt, title: titles[nxt] ?? nxt },
      pendingRank: nxt,
      flags: { ...s.flags, [`rank-${nxt}`]: true },
      resources: { ...s.resources, keys: s.resources.keys + 1 },
      log: [
        { id: uid("lg"), t: Date.now(), text: `Rank promoted: ${nxt}.`, kind: "system" as const },
        ...s.log,
      ].slice(0, 40),
    });
    get().pushToast(`Rank promoted to ${nxt}.`, "rank");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  dismissRank: () => set({ pendingRank: null, levelFlash: 0 }),

  readChapter: (id, choiceId) => {
    const s = get();
    if (s.story.read.includes(id) && s.story.choices[id]) return;
    const ch = STORY.find((c) => c.id === id);
    if (!ch) return;
    const choice = ch.choices.find((c) => c.id === choiceId);
    const grant = choice?.grant;
    let job = s.player.job;
    let title = s.player.title;
    const flags = { ...s.flags };
    if (id === "job") {
      job =
        choiceId === "shadowmancer"
          ? "Shadowmancer"
          : choiceId === "duelist"
            ? "Duelist"
            : "Marshal";
    }
    if (id === "choir" && choiceId === "title") title = "Grave Listener";
    if (id === "association" && choiceId === "low") flags.quietFarm = true;
    if (id === "nave" && choiceId === "quiet") flags.quietReports = true;
    set({
      story: {
        ...s.story,
        read: s.story.read.includes(id) ? s.story.read : [...s.story.read, id],
        choices: { ...s.story.choices, [id]: choiceId },
      },
      player: { ...s.player, job, title },
      flags,
      resources: grant
        ? {
            ...s.resources,
            gold: s.resources.gold + (grant.gold ?? 0),
            crystals: s.resources.crystals + (grant.crystals ?? 0),
            essence: s.resources.essence + (grant.essence ?? 0),
            keys: s.resources.keys + (grant.keys ?? 0),
          }
        : s.resources,
    });
    if (choice?.result) get().pushToast(choice.result, "system");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  claimDaily: (id) => {
    const s = get();
    const q = s.quests.daily.find((x) => x.id === id);
    const w = s.quests.weekly.find((x) => x.id === id);
    const targets: Record<string, number> = {
      login: 1,
      gates: 3,
      extract: 1,
      stats: 3,
      clears: 15,
      essence: 1,
    };
    if (q && !q.claimed && q.progress >= (targets[id] ?? 1)) {
      set({
        quests: {
          ...s.quests,
          daily: s.quests.daily.map((x) => (x.id === id ? { ...x, claimed: true } : x)),
        },
        resources: {
          ...s.resources,
          gold: s.resources.gold + 60,
          crystals: s.resources.crystals + 8,
          essence: s.resources.essence + 6,
          keys: s.resources.keys + (id === "login" ? 1 : 0),
        },
      });
      get().pushToast("Daily quest claimed.", "loot");
    } else if (w && !w.claimed) {
      const need = id === "clears" ? 15 : 200;
      const have = id === "clears" ? w.progress : s.resources.essence;
      if (have >= need) {
        set({
          quests: {
            ...s.quests,
            weekly: s.quests.weekly.map((x) => (x.id === id ? { ...x, claimed: true } : x)),
          },
          resources: {
            ...s.resources,
            gold: s.resources.gold + 400,
            crystals: s.resources.crystals + 40,
            essence: s.resources.essence + 30,
          },
        });
        get().pushToast("Weekly quest claimed.", "loot");
      }
    }
    schedulePersist(get);
  },

  reclaimThrone: () => {
    const s = get();
    if (s.player.rank !== "Monarch" && !s.flags["cleared-vestige"]) return;
    set({
      prestige: { count: s.prestige.count + 1, aura: true },
      player: {
        ...s.player,
        rank: "D",
        level: 10,
        exp: 0,
        unspent: s.player.unspent,
        title: "Reclaimed Sovereign",
      },
      pendingRank: "Reclaim",
    });
    get().pushToast("The throne is yours again. Permanent power remains.", "rank");
    schedulePersist(get);
  },

  patchSettings: (p) => {
    const s = get();
    set({ settings: { ...s.settings, ...p } });
    schedulePersist(get);
  },

  dismissHelp: () => {
    set({ seenHelp: true, settings: { ...get().settings, combatHelp: false } });
    schedulePersist(get);
  },

  exportSaveJson: () => exportSave(snapshot(get())),

  importSaveJson: (json) => {
    const parsed = importSave(json);
    if (!parsed || !parsed.player.name) return false;
    set({
      ...parsed,
      hydrated: true,
      hasSave: true,
      screen: "main",
      tab: "sanctuary",
      combat: null,
      pendingOffline: null,
      pendingExtract: null,
      pendingRank: null,
      toasts: [],
      hubShop: false,
    });
    writeSave(parsed);
    get().pushToast("Save imported.", "system");
    return true;
  },

  resolveEncounter: (choiceId) => {
    const s = get();
    const c = s.combat;
    if (!c?.encounter) return;
    const def = ENCOUNTERS[c.encounter.id];
    if (!def) return;
    const choice = def.choices.find((ch) => ch.id === choiceId);
    if (!choice) return;
    if ((choice.costGold ?? 0) > s.resources.gold) {
      get().pushToast("Not enough gold.", "system");
      return;
    }
    if ((choice.potions ?? 0) < 0 && c.potions <= 0) {
      get().pushToast("No vial to give.", "system");
      return;
    }
    const player = c.allies.find((a) => a.id === "player");
    if (player && choice.healPct) {
      player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * choice.healPct));
    }
    if (choice.manaPct) {
      c.mana = Math.min(c.maxMana, c.mana + Math.round(c.maxMana * choice.manaPct));
    }
    c.potions = Math.max(0, Math.min(6, c.potions + (choice.potions ?? 0)));
    c.encounterDoneFor = c.wave;
    c.encounter = null;
    const bag = { ...s.bag };
    if (choice.grantBag) {
      (Object.keys(choice.grantBag) as (keyof typeof bag)[]).forEach((k) => {
        bag[k] = (bag[k] ?? 0) + (choice.grantBag?.[k] ?? 0);
      });
    }
    set({
      combat: { ...c, allies: c.allies.map((a) => ({ ...a })), messages: [...c.messages] },
      bag,
      potions: c.potions,
      resources: {
        ...s.resources,
        gold: s.resources.gold + (choice.grantGold ?? 0) - (choice.costGold ?? 0),
        crystals: s.resources.crystals + (choice.grantCrystals ?? 0),
        essence: s.resources.essence + (choice.grantEssence ?? 0),
        keys: s.resources.keys + (choice.grantKeys ?? 0),
      },
      flags: {
        ...s.flags,
        seenSystemEvent: true,
        metBroker: s.flags.metBroker || def.kind === "shop",
        [`event-${def.id}`]: true,
      },
      log: [
        { id: uid("lg"), t: Date.now(), text: choice.result, kind: "event" as const },
        ...s.log,
      ].slice(0, 40),
    });
    get().pushToast(choice.result, "system");
    schedulePersist(get);
  },

  buyOffer: (offerId, source) => {
    const s = get();
    const offers =
      source === "combat" ? (s.combat?.encounter?.shopOffers ?? []) : hubStock(s);
    const offer = offers.find((o) => o.id === offerId);
    if (!offer) return;
    const next = applyOffer(snapshot(s), offer);
    if (!next) {
      get().pushToast("Cannot buy that.", "system");
      return;
    }
    const combat = s.combat
      ? {
          ...s.combat,
          potions: offer.kind === "potion" ? Math.min(6, s.combat.potions + 1) : s.combat.potions,
        }
      : s.combat;
    set({
      ...next,
      combat,
      potions: next.potions,
    });
    get().pushToast(`Bought ${offer.name}.`, "loot");
    grantNewAchievements(set, get);
    schedulePersist(get);
  },

  useBagItem: (id) => {
    const s = get();
    const n = s.bag?.[id] ?? 0;
    if (n <= 0) return;
    if (id === "vial") {
      const cap = 6;
      const inFight = s.combat && s.combat.result === "ongoing";
      const have = inFight ? s.combat!.potions : s.potions;
      if (have >= cap) {
        get().pushToast("Vials are full.", "system");
        return;
      }
      const potions = have + 1;
      set({
        bag: { ...s.bag, vial: n - 1 },
        potions: inFight ? s.potions : potions,
        combat: inFight && s.combat ? { ...s.combat, potions } : s.combat,
      });
      get().pushToast("Vial ready.", "loot");
      schedulePersist(get);
      return;
    }
    if (s.buffs[id]) {
      get().pushToast("Already prepared for the next gate.", "system");
      return;
    }
    set({
      bag: { ...s.bag, [id]: n - 1 },
      buffs: { ...s.buffs, [id]: true },
    });
    get().pushToast(`${BAG_DEFS[id].name} prepared.`, "system");
    schedulePersist(get);
  },

  setHubShop: (open) => set({ hubShop: open }),

  pushToast: (text, kind = "system") => {
    const t: Toast = { id: uid("t"), text, kind };
    set((st) => ({ toasts: [...st.toasts.slice(-4), t] }));
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        set((st) => ({ toasts: st.toasts.filter((x) => x.id !== t.id) }));
      }, 3200);
    }
  },
}));
