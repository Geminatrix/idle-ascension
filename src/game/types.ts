export const SAVE_VERSION = 3;
export const SAVE_KEY = "shadow-sovereign-v1";

export type RankId =
  | "E"
  | "D"
  | "C"
  | "B"
  | "A"
  | "S"
  | "National"
  | "Monarch";

export type StatId = "str" | "agi" | "vit" | "int" | "per";
export type OriginId = "weakest" | "isolated" | "desperate";
export type RoleId =
  | "knight"
  | "beast"
  | "tank"
  | "mage"
  | "assassin"
  | "ranger"
  | "support";
export type AssignId = "idle" | "party" | "farm" | "guard";
export type SkillPath = "shadow" | "combat" | "army";
export type ItemSlot = "weapon" | "armor" | "artifact";
export type Rarity = "common" | "rare" | "heroic" | "legendary" | "monarch";
export type ScreenId = "title" | "create" | "intro" | "main" | "combat";
export type TabId = "sanctuary" | "gates" | "army" | "system" | "story" | "goals";
export type DungeonAlgo = "bsp" | "cellular";
export type MusicTheme = "title" | "hub" | "combat" | "abyss" | "shop";
export type EncounterKind = "shop" | "system" | "rest" | "cache" | "omen";
export type BagId = "vial" | "incense" | "tonic" | "ward";
export type OfferKind = "bag" | "gear" | "potion" | "key";

export interface Player {
  name: string;
  origin: OriginId;
  rank: RankId;
  level: number;
  exp: number;
  stats: Record<StatId, number>;
  unspent: number;
  title: string;
  job: string;
}

export interface Resources {
  gold: number;
  crystals: number;
  essence: number;
  keys: number;
}

export interface ShadowInst {
  id: string;
  defId: string;
  level: number;
  exp: number;
  stars: number;
  assignment: AssignId;
  farmGateId: string | null;
}

export interface ItemInst {
  id: string;
  defId: string;
  level: number;
  equipped: boolean;
}

export interface BaseState {
  levels: Record<string, number>;
}

export interface StoryState {
  introStep: number;
  read: string[];
  choices: Record<string, string>;
}

export interface QuestProgress {
  id: string;
  progress: number;
  claimed: boolean;
}

export interface QuestState {
  day: string;
  week: string;
  daily: QuestProgress[];
  weekly: QuestProgress[];
  main: string[];
}

export interface FarmAccum {
  gold: number;
  crystals: number;
  essence: number;
  exp: number;
  clears: number;
}

export interface Settings {
  sfx: boolean;
  music: boolean;
  shake: boolean;
  haptics: boolean;
  reducedJuice: boolean;
  masterVol: number;
  sfxVol: number;
  musicVol: number;
  combatSpeed: number;
  autoExtract: boolean;
  damageNumbers: boolean;
  combatHelp: boolean;
}

export interface PrestigeState {
  count: number;
  aura: boolean;
}

export interface Lifetime {
  clears: number;
  extracts: number;
  abyss: number;
  purchases: number;
}

export interface LogEntry {
  id: string;
  t: number;
  text: string;
  kind: "system" | "loot" | "story" | "combat" | "event";
}

export interface Toast {
  id: string;
  text: string;
  kind: "system" | "loot" | "rank";
}

export interface OfflineReport {
  seconds: number;
  gold: number;
  crystals: number;
  essence: number;
  exp: number;
  clears: number;
  capped: boolean;
}

export interface PendingExtract {
  defId: string;
  sourceName: string;
  guaranteed: boolean;
}

export interface BagState {
  vial: number;
  incense: number;
  tonic: number;
  ward: number;
}

export interface RunBuffs {
  incense: boolean;
  tonic: boolean;
  ward: boolean;
}

export interface ShopOffer {
  id: string;
  kind: OfferKind;
  name: string;
  blurb: string;
  gold: number;
  crystals: number;
  bagId?: BagId;
  itemId?: string;
}

export interface EncounterChoice {
  id: string;
  label: string;
  result: string;
  grantGold?: number;
  grantCrystals?: number;
  grantEssence?: number;
  grantKeys?: number;
  grantBag?: Partial<BagState>;
  healPct?: number;
  manaPct?: number;
  potions?: number;
  costGold?: number;
}

export interface EncounterDef {
  id: string;
  kind: EncounterKind;
  kicker: string;
  title: string;
  body: string;
  art?: string;
  merchant?: string;
  once?: boolean;
  choices: EncounterChoice[];
}

export interface ActiveEncounter {
  id: string;
  kind: EncounterKind;
  shopOffers: ShopOffer[];
}

export interface ScreenMsg {
  id: string;
  kicker: string;
  text: string;
  born: number;
}

export interface SaveData {
  version: number;
  createdAt: number;
  lastTick: number;
  player: Player;
  resources: Resources;
  shadows: ShadowInst[];
  inventory: ItemInst[];
  bag: BagState;
  buffs: RunBuffs;
  skills: Record<string, number>;
  base: BaseState;
  story: StoryState;
  quests: QuestState;
  farmBank: FarmAccum;
  settings: Settings;
  prestige: PrestigeState;
  flags: Record<string, boolean>;
  log: LogEntry[];
  gatesCleared: Record<string, number>;
  potions: number;
  achievements: string[];
  lifetime: Lifetime;
  seenHelp: boolean;
}

export interface Derived {
  hp: number;
  atk: number;
  def: number;
  spd: number;
  crit: number;
  extract: number;
  idleMult: number;
  combatMult: number;
  shadowCap: number;
  partyCap: number;
  farmSlots: number;
  offlineHours: number;
}

export interface CUnit {
  id: string;
  side: "ally" | "enemy";
  name: string;
  art: string;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  spd: number;
  cd: number;
  stun: number;
  isBoss: boolean;
  extractId?: string;
  dead: boolean;
  flash: number;
  role?: RoleId | "hunter";
  defId?: string;
  enraged?: boolean;
  summoned?: boolean;
}

export interface VfxEvent {
  id: string;
  kind: "slash" | "bind" | "pulse" | "hit" | "crit" | "death" | "step" | "spark" | "heal" | "synergy" | "wave";
  x: number;
  y: number;
  text?: string;
  life: number;
  max: number;
  color: string;
}

export interface DungeonRoom {
  i: number;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "entrance" | "combat" | "elite" | "boss" | "shop" | "event";
}

export interface Dungeon {
  seed: number;
  algo: DungeonAlgo;
  w: number;
  h: number;
  tiles: number[];
  rooms: DungeonRoom[];
  waves: { enemyIds: string[] }[];
  flavor: string;
  current: number;
  scaled: boolean;
}

export interface CombatState {
  gateId: string;
  wave: number;
  waveCount: number;
  pendingWaves: { enemyIds: string[] }[];
  allies: CUnit[];
  enemies: CUnit[];
  t: number;
  result: "ongoing" | "victory" | "defeat";
  extractOffer: PendingExtract | null;
  mana: number;
  maxMana: number;
  skillCd: Record<string, number>;
  auto: boolean;
  shake: number;
  hitstop: number;
  potions: number;
  invuln: number;
  vfx: VfxEvent[];
  rewards: FarmAccum;
  dungeon: Dungeon | null;
  synergyIds: string[];
  openerUntil: number;
  encounter: ActiveEncounter | null;
  messages: ScreenMsg[];
  stagesCleared: number;
  encounterDoneFor: number;
  ambush: string | null;
  slain: string[];
}

export interface SkillDef {
  id: string;
  name: string;
  path: SkillPath;
  desc: string;
  max: number;
  reqRank: RankId;
  reqSkill?: { id: string; level: number };
  essence: number;
  crystals: number;
}

export interface ShadowDef {
  id: string;
  name: string;
  title: string;
  role: RoleId;
  rank: RankId;
  art: string;
  lore: string;
  baseAtk: number;
  baseHp: number;
  baseDef: number;
  spd: number;
}

export interface EnemyDef {
  id: string;
  name: string;
  art: string;
  rank: RankId;
  hp: number;
  atk: number;
  def: number;
  spd: number;
  isBoss?: boolean;
  extractId?: string;
}

export interface GateDef {
  id: string;
  name: string;
  rank: RankId;
  blurb: string;
  art: string;
  minRank: RankId;
  storyFlag?: string;
  waves: { enemyIds: string[] }[];
  idleHp: number;
  rewards: { gold: number; crystals: number; essence: number; exp: number };
  dropIds: string[];
  procedural?: boolean;
  algo?: DungeonAlgo;
  keyCost?: number;
}

export interface ItemDef {
  id: string;
  name: string;
  slot: ItemSlot;
  rarity: Rarity;
  atk?: number;
  def?: number;
  hp?: number;
  crit?: number;
}

export interface OriginDef {
  id: OriginId;
  name: string;
  tag: string;
  desc: string;
}

export interface RankDef {
  id: RankId;
  name: string;
  color: "muted" | "accent" | "gold" | "shadow";
  levelReq: number;
  shadowReq: number;
  gateReq?: string;
}

export interface BaseDef {
  id: string;
  name: string;
  desc: string;
  max: number;
  gold: number;
  crystals: number;
}

export interface Chapter {
  id: string;
  title: string;
  requireFlag?: string;
  requireRank?: RankId;
  pages: string[];
  choices: { id: string; label: string; result: string; grant?: Partial<Resources> }[];
}

export interface SynergyDef {
  id: string;
  name: string;
  desc: string;
  roles?: RoleId[];
  minSame?: RoleId;
  uniqueMin?: number;
  partyMin?: number;
  farmMin?: number;
  atk?: number;
  def?: number;
  hp?: number;
  spd?: number;
  crit?: number;
  idle?: number;
  pulse?: number;
  mana?: number;
  opener?: number;
}

export interface ActiveSynergy {
  id: string;
  name: string;
  desc: string;
  atk: number;
  def: number;
  hp: number;
  spd: number;
  crit: number;
  idle: number;
  pulse: number;
  mana: number;
  opener: number;
}

export interface Objective {
  id: string;
  title: string;
  hint: string;
  tab: TabId;
  ready?: boolean;
}

export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
}

export interface BagDef {
  id: BagId;
  name: string;
  desc: string;
  use: string;
}

export interface MerchantDef {
  id: string;
  name: string;
  title: string;
  art: string;
  greeting: string;
}
