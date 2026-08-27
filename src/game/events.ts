import { GATES, ITEMS } from "./content";
import { rankIndex, uid } from "./formulas";
import type {
  ActiveEncounter,
  BagDef,
  BagId,
  BagState,
  CombatState,
  EncounterDef,
  MerchantDef,
  RankId,
  SaveData,
  ShopOffer,
} from "./types";

export const EMPTY_BAG = (): BagState => ({ vial: 0, incense: 0, tonic: 0, ward: 0 });

export const BAG_DEFS: Record<BagId, BagDef> = {
  vial: {
    id: "vial",
    name: "Health Vial",
    desc: "A System-stamped flask. Restores a third of your HP in a gate.",
    use: "Add one vial to the next fight (max 6).",
  },
  incense: {
    id: "incense",
    name: "Shadow Incense",
    desc: "Ash that remembers a name. Shadows listen closer.",
    use: "Next gate: extraction chance +18%.",
  },
  tonic: {
    id: "tonic",
    name: "Mana Tonic",
    desc: "Blue glass. The System hums when it uncorks.",
    use: "Next gate: start with extra MP.",
  },
  ward: {
    id: "ward",
    name: "Night Ward",
    desc: "A folded charm of black thread. The first blow lands softer.",
    use: "Next gate: enter with a shield fragment.",
  },
};

export const MERCHANTS: Record<string, MerchantDef> = {
  broker: {
    id: "broker",
    name: "The Pale Broker",
    title: "Stall that should not exist",
    art: "/art/merchants/broker.jpg",
    greeting: "Rank tags mean little here. Gold still does. Spend, hunter.",
  },
  reliquary: {
    id: "reliquary",
    name: "The Reliquarist",
    title: "Choir leftover",
    art: "/art/merchants/reliquary.jpg",
    greeting: "The hymn ended. The inventory did not. Choose carefully.",
  },
  peddler: {
    id: "peddler",
    name: "Rime Peddler",
    title: "Frost hollow trader",
    art: "/art/merchants/peddler.jpg",
    greeting: "Everything here keeps. Including you, if you buy the ward.",
  },
  lantern: {
    id: "lantern",
    name: "Lantern Sister",
    title: "Nave stall",
    art: "/art/merchants/lantern.jpg",
    greeting: "Light is not free. Neither is walking out.",
  },
};

export const ENCOUNTERS: Record<string, EncounterDef> = {
  "first-signal": {
    id: "first-signal",
    kind: "system",
    kicker: "SYSTEM",
    title: "Ambient signal",
    body: "Mana density is irregular. A second presence is logging your pulse.\n\nThis is not a threat. It is a notice.\n\nFurther gates will speak like this. Read them. Some can be answered.",
    once: true,
    choices: [
      {
        id: "ack",
        label: "Acknowledged",
        result: "The letters cool. The tunnel ahead is quieter for a breath.",
        manaPct: 0.15,
      },
    ],
  },
  "shop-broker": {
    id: "shop-broker",
    kind: "shop",
    kicker: "ENCOUNTER",
    title: "A stall in the dark",
    body: "Crates. Bottled essence. A lantern that does not gutter. The Pale Broker smiles as if you were expected.",
    art: "/art/merchants/broker.jpg",
    merchant: "broker",
    choices: [{ id: "leave", label: "Move on", result: "The stall folds into shadow behind you." }],
  },
  "shop-reliquary": {
    id: "shop-reliquary",
    kind: "shop",
    kicker: "ENCOUNTER",
    title: "Reliquary of the Choir",
    body: "Bone stacked like inventory. A masked attendant waits with the patience of a hymn.",
    art: "/art/merchants/reliquary.jpg",
    merchant: "reliquary",
    choices: [{ id: "leave", label: "Leave the reliquary", result: "The candles lean toward the boss hall." }],
  },
  "shop-peddler": {
    id: "shop-peddler",
    kind: "shop",
    kicker: "ENCOUNTER",
    title: "Sled in the hollow",
    body: "Frost on vials. Breath like smoke. The peddler has been here longer than the ice.",
    art: "/art/merchants/peddler.jpg",
    merchant: "peddler",
    choices: [{ id: "leave", label: "Walk on", result: "The sled is already a rumor." }],
  },
  "shop-lantern": {
    id: "shop-lantern",
    kind: "shop",
    kicker: "ENCOUNTER",
    title: "Light for sale",
    body: "A nave stall under cracked glass. The Sister sells warmth as if it were contraband.",
    art: "/art/merchants/lantern.jpg",
    merchant: "lantern",
    choices: [{ id: "leave", label: "Return to the dark", result: "The halo-mask watches you go." }],
  },
  "cache-drip": {
    id: "cache-drip",
    kind: "cache",
    kicker: "SYSTEM",
    title: "Unclaimed cache",
    body: "A hunter's pack, still warm. The System does not record a name.\n\nTake what you need. Leave the rest for the dark.",
    choices: [
      {
        id: "take",
        label: "Take the pack",
        result: "Gold, a vial, and a smell like rain on iron.",
        grantGold: 45,
        potions: 1,
      },
      {
        id: "essence",
        label: "Search for essence",
        result: "A thumb of shadow-ash. It will do.",
        grantEssence: 8,
      },
    ],
  },
  "rest-well": {
    id: "rest-well",
    kind: "rest",
    kicker: "SYSTEM",
    title: "Kind mana",
    body: "The air here is wrong in a useful way. Wounds remember how to close.\n\nSit. The gate will wait.",
    choices: [
      {
        id: "rest",
        label: "Rest",
        result: "HP and mana climb. The next room will not.",
        healPct: 0.45,
        manaPct: 0.35,
      },
    ],
  },
  "omen-steps": {
    id: "omen-steps",
    kind: "omen",
    kicker: "SYSTEM",
    title: "Footsteps that are not yours",
    body: "Something walks the same corridor one wall over.\n\nInvestigate, or let it pass. Both are recorded.",
    choices: [
      {
        id: "follow",
        label: "Follow the sound",
        result: "A dropped crystal. Whoever it was did not want to be seen.",
        grantCrystals: 10,
      },
      {
        id: "press",
        label: "Press on",
        result: "You keep your pace. The footsteps stop first.",
        manaPct: 0.1,
      },
    ],
  },
  "lost-hunter": {
    id: "lost-hunter",
    kind: "omen",
    kicker: "ENCOUNTER",
    title: "A hunter who should have left",
    body: "E-rank tag. Empty quiver. He looks at your shadows the way men look at a fire they cannot afford.\n\nHe asks for a vial. He does not ask twice.",
    once: true,
    choices: [
      {
        id: "give",
        label: "Give a vial",
        result: "He does not thank you. He lives. That is the thanks.",
        potions: -1,
        grantEssence: 12,
      },
      {
        id: "keep",
        label: "Keep moving",
        result: "He sits back down. The gate has no mercy to spare.",
        grantGold: 20,
      },
    ],
  },
  "association-scout": {
    id: "association-scout",
    kind: "omen",
    kicker: "SYSTEM",
    title: "Watcher in the nave",
    body: "An Association pin on a coat that does not belong in this gate.\n\nThey have not seen the army yet. They will, if you let them.",
    once: true,
    choices: [
      {
        id: "hide",
        label: "Fade the shadows",
        result: "They file you as lucky. Lucky hunters live longer.",
        grantCrystals: 14,
      },
      {
        id: "bribe",
        label: "Buy the report",
        result: "Gold changes hands. The file stays thin.",
        costGold: 80,
        grantKeys: 1,
      },
    ],
  },
  "monarch-echo": {
    id: "monarch-echo",
    kind: "system",
    kicker: "SYSTEM",
    title: "A throne remembers",
    body: "For a second the corridor is a hall, and the hall has a seat that knows your weight.\n\nYou are not ready. The System disagrees, quietly.",
    once: true,
    choices: [
      {
        id: "bow",
        label: "Do not sit",
        result: "The vision folds. Essence beads on your gloves.",
        grantEssence: 20,
        manaPct: 0.2,
      },
    ],
  },
  "frost-lullaby": {
    id: "frost-lullaby",
    kind: "rest",
    kicker: "SYSTEM",
    title: "Something sings in the ice",
    body: "A lullaby with no mouth. Your shadows slow. The cold is almost kind.\n\nStay, and the next blow will hurt less. Leave, and keep your pace.",
    once: true,
    choices: [
      {
        id: "listen",
        label: "Listen",
        result: "The song ends. Heat returns to your hands.",
        healPct: 0.35,
        grantEssence: 10,
      },
      {
        id: "walk",
        label: "Do not linger",
        result: "The ice keeps the song. You keep moving.",
        manaPct: 0.12,
      },
    ],
  },
  "library-page": {
    id: "library-page",
    kind: "cache",
    kicker: "SYSTEM",
    title: "A page that rewrites itself",
    body: "Do not read the last line. The System recommends you do anyway.",
    once: true,
    choices: [
      {
        id: "read",
        label: "Read it",
        result: "A void-smear of knowledge. Crystal beads on the margin.",
        grantCrystals: 16,
      },
      {
        id: "pocket",
        label: "Pocket it unread",
        result: "The page goes still. Useful later. Maybe.",
        grantBag: { incense: 1 },
      },
    ],
  },
  "abyss-whisper": {
    id: "abyss-whisper",
    kind: "system",
    kicker: "SYSTEM",
    title: "Seed archived",
    body: "This layout will not exist tomorrow.\nThe walls remember a different hunter's footsteps.\nDo not expect the same map twice.",
    choices: [
      {
        id: "note",
        label: "Log it",
        result: "You keep a scrap of the grammar. Crystal answers.",
        grantCrystals: 8,
      },
    ],
  },
};

const GATE_SHOP: Record<string, string> = {
  station: "shop-broker",
  nest: "shop-broker",
  den: "shop-broker",
  catacombs: "shop-reliquary",
  frost: "shop-peddler",
  library: "shop-peddler",
  nave: "shop-lantern",
  colosseum: "shop-lantern",
  citadel: "shop-lantern",
  vestige: "shop-lantern",
  abyss: "shop-broker",
};

const WAVE_FLAVOR = [
  "Hostiles detected.",
  "The dark thickens.",
  "Mana density rising.",
  "Something larger is ahead.",
  "The System marks this room.",
  "Shadows lean toward the next door.",
];

export function flavorForWave(wave: number, waveCount: number): string {
  if (wave >= waveCount) return "Boss signature confirmed.";
  return WAVE_FLAVOR[(wave - 1) % WAVE_FLAVOR.length];
}

export function merchantForGate(gateId: string): MerchantDef {
  const enc = ENCOUNTERS[GATE_SHOP[gateId] ?? "shop-broker"];
  return MERCHANTS[enc?.merchant ?? "broker"] ?? MERCHANTS.broker;
}

function gearOffer(itemId: string, gold: number, crystals = 0): ShopOffer | null {
  const def = ITEMS[itemId];
  if (!def) return null;
  return {
    id: `gear-${itemId}`,
    kind: "gear",
    name: def.name,
    blurb: `${def.rarity} ${def.slot}`,
    gold,
    crystals,
    itemId,
  };
}

export function shopStock(gateId: string, rank: RankId, owned: Set<string>): ShopOffer[] {
  const ri = rankIndex(rank);
  const vialGold = 36 + ri * 8;
  const offers: ShopOffer[] = [
    {
      id: "potion",
      kind: "potion",
      name: "Health Vial",
      blurb: "One more flask for this gate.",
      gold: vialGold,
      crystals: 0,
    },
    {
      id: "bag-incense",
      kind: "bag",
      bagId: "incense",
      name: "Shadow Incense",
      blurb: BAG_DEFS.incense.use,
      gold: 70 + ri * 16,
      crystals: 0,
    },
    {
      id: "bag-tonic",
      kind: "bag",
      bagId: "tonic",
      name: "Mana Tonic",
      blurb: BAG_DEFS.tonic.use,
      gold: 55 + ri * 12,
      crystals: 0,
    },
    {
      id: "bag-ward",
      kind: "bag",
      bagId: "ward",
      name: "Night Ward",
      blurb: BAG_DEFS.ward.use,
      gold: 64 + ri * 14,
      crystals: 0,
    },
  ];
  if (ri >= 1) {
    offers.push({
      id: "key",
      kind: "key",
      name: "Gate Key",
      blurb: "Opens the Daily Abyss.",
      gold: 110 + ri * 20,
      crystals: 4,
    });
  }
  const drops = GATES[gateId]?.dropIds ?? [];
  const candidate = drops.find((id) => !owned.has(id));
  if (candidate) {
    const g = gearOffer(candidate, 90 + ri * 40, ri >= 2 ? 6 : 0);
    if (g) offers.push(g);
  }
  return offers;
}

export function hubStock(data: SaveData): ShopOffer[] {
  return shopStock("station", data.player.rank, new Set(data.inventory.map((i) => i.defId)));
}

export function pickEncounterId(
  gateId: string,
  waveCleared: number,
  waveCount: number,
  data: SaveData,
): string | null {
  if (gateId === "station" && waveCleared === 1 && !data.flags.seenSystemEvent) {
    return "first-signal";
  }

  if (waveCleared === 1) {
    if (gateId === "den" && !data.flags["event-lost-hunter"]) return "lost-hunter";
    if (gateId === "nave" && !data.flags["event-association-scout"]) return "association-scout";
    if (gateId === "frost" && !data.flags["event-frost-lullaby"]) return "frost-lullaby";
    if (gateId === "library" && !data.flags["event-library-page"]) return "library-page";
    if ((gateId === "vestige" || gateId === "citadel") && !data.flags["event-monarch-echo"]) {
      return "monarch-echo";
    }
    if (gateId === "abyss") return "abyss-whisper";
  }

  const shopId = GATE_SHOP[gateId] ?? "shop-broker";
  const shopWave = waveCount >= 3 ? Math.min(waveCount - 1, 2) : 1;
  if (waveCleared === shopWave && waveCount >= 2) {
    return shopId;
  }

  if (waveCleared === 1 && gateId !== "station") {
    const n = (data.lifetime.clears + waveCleared + gateId.length) % 5;
    if (n === 0) return "cache-drip";
    if (n === 1) return "omen-steps";
    if (n === 2) return "rest-well";
  }

  if (waveCount >= 3 && waveCleared === waveCount - 1) {
    const n = (data.lifetime.clears + 3) % 4;
    if (n === 0) return "rest-well";
    if (n === 1) return "cache-drip";
  }
  return null;
}

export function makeEncounter(id: string, data: SaveData, gateId: string): ActiveEncounter | null {
  const def = ENCOUNTERS[id];
  if (!def) return null;
  const owned = new Set(data.inventory.map((i) => i.defId));
  return {
    id,
    kind: def.kind,
    shopOffers: def.kind === "shop" ? shopStock(gateId, data.player.rank, owned) : [],
  };
}

export function pushMsg(c: CombatState, kicker: string, text: string): void {
  c.messages = [
    ...c.messages.slice(-4),
    { id: uid("msg"), kicker, text, born: c.t },
  ];
}

export function emptyBag(): BagState {
  return EMPTY_BAG();
}
