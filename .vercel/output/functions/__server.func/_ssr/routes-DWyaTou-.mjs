import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Lock, c as CircleHelp, i as Target, l as Castle, n as Trophy, o as Landmark, s as Hexagon, t as Users, u as BookOpen } from "../_libs/lucide-react.mjs";
import { n as useShallow, t as create } from "../_libs/zustand.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DWyaTou-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RANK_ORDER = [
	"E",
	"D",
	"C",
	"B",
	"A",
	"S",
	"National",
	"Monarch"
];
var STAT_LABEL = {
	str: "STR",
	agi: "AGI",
	vit: "VIT",
	int: "INT",
	per: "PER"
};
var STAT_HINT = {
	str: "Raw striking power.",
	agi: "Attack speed and crit.",
	vit: "Vitality and armor.",
	int: "Mana and skill damage.",
	per: "Extraction and rare finds."
};
var RANKS = [
	{
		id: "E",
		name: "E-Rank",
		color: "muted",
		levelReq: 1,
		shadowReq: 0
	},
	{
		id: "D",
		name: "D-Rank",
		color: "accent",
		levelReq: 10,
		shadowReq: 1,
		gateReq: "station"
	},
	{
		id: "C",
		name: "C-Rank",
		color: "accent",
		levelReq: 20,
		shadowReq: 3,
		gateReq: "catacombs"
	},
	{
		id: "B",
		name: "B-Rank",
		color: "gold",
		levelReq: 32,
		shadowReq: 5,
		gateReq: "frost"
	},
	{
		id: "A",
		name: "A-Rank",
		color: "gold",
		levelReq: 45,
		shadowReq: 6,
		gateReq: "nave"
	},
	{
		id: "S",
		name: "S-Rank",
		color: "shadow",
		levelReq: 60,
		shadowReq: 7,
		gateReq: "colosseum"
	},
	{
		id: "National",
		name: "National",
		color: "gold",
		levelReq: 75,
		shadowReq: 7,
		gateReq: "citadel"
	},
	{
		id: "Monarch",
		name: "Shadow Monarch",
		color: "shadow",
		levelReq: 90,
		shadowReq: 7,
		gateReq: "vestige"
	}
];
var ORIGINS = [
	{
		id: "weakest",
		name: "The Weakest",
		tag: "They wrote you off.",
		desc: "Idle farming +15%. +1 shadow vault slot. The long game is yours."
	},
	{
		id: "isolated",
		name: "The Isolated",
		tag: "You hunted alone.",
		desc: "+2 PER. Extraction chance +20%. Shadows answer more readily."
	},
	{
		id: "desperate",
		name: "The Desperate",
		tag: "Nothing left to lose.",
		desc: "+2 STR. Personal combat damage +15%. You hit first, and harder."
	}
];
var SHADOWS = {
	kael: {
		id: "kael",
		name: "Kael",
		title: "The Fallen Knight",
		role: "knight",
		rank: "D",
		art: "/art/shadows/kael.jpg",
		lore: "A warden who knelt rather than break. His oath now belongs to you.",
		baseAtk: 22,
		baseHp: 160,
		baseDef: 14,
		spd: .85
	},
	nightfang: {
		id: "nightfang",
		name: "Nightfang",
		title: "Ashen Wolf",
		role: "beast",
		rank: "E",
		art: "/art/shadows/nightfang.jpg",
		lore: "Born of alley smoke and hunger. It hunts whatever you point at.",
		baseAtk: 18,
		baseHp: 90,
		baseDef: 6,
		spd: 1.25
	},
	ironshade: {
		id: "ironshade",
		name: "Ironshade",
		title: "Bastion Golem",
		role: "tank",
		rank: "C",
		art: "/art/shadows/ironshade.jpg",
		lore: "A vault door given will. It does not step aside.",
		baseAtk: 16,
		baseHp: 260,
		baseDef: 22,
		spd: .65
	},
	vesper: {
		id: "vesper",
		name: "Vesper",
		title: "Hollow Magus",
		role: "mage",
		rank: "C",
		art: "/art/shadows/vesper.jpg",
		lore: "A librarian who read one page too far. The page read back.",
		baseAtk: 28,
		baseHp: 110,
		baseDef: 7,
		spd: .9
	},
	mire: {
		id: "mire",
		name: "Mire",
		title: "Night Blade",
		role: "assassin",
		rank: "B",
		art: "/art/shadows/mire.jpg",
		lore: "It never announces the cut. Only the silence after.",
		baseAtk: 34,
		baseHp: 120,
		baseDef: 8,
		spd: 1.35
	},
	ashen: {
		id: "ashen",
		name: "Ashen",
		title: "Pale Bowman",
		role: "ranger",
		rank: "B",
		art: "/art/shadows/ashen.jpg",
		lore: "Every arrow is a held breath. It never misses twice.",
		baseAtk: 30,
		baseHp: 130,
		baseDef: 9,
		spd: 1.1
	},
	lumen: {
		id: "lumen",
		name: "Lumen",
		title: "Lantern Saint",
		role: "support",
		rank: "A",
		art: "/art/shadows/lumen.jpg",
		lore: "A kindness that refused to die. She mends the army that marches.",
		baseAtk: 14,
		baseHp: 150,
		baseDef: 12,
		spd: .95
	}
};
var ENEMIES = {
	rat: {
		id: "rat",
		name: "Dungeon Rat",
		art: "/art/enemies/rat.jpg",
		rank: "E",
		hp: 42,
		atk: 7,
		def: 2,
		spd: 1.1
	},
	goblin: {
		id: "goblin",
		name: "Feral Goblin",
		art: "/art/enemies/goblin.jpg",
		rank: "E",
		hp: 68,
		atk: 11,
		def: 4,
		spd: .95,
		extractId: "nightfang"
	},
	warden: {
		id: "warden",
		name: "Tunnel Warden",
		art: "/art/enemies/warden.jpg",
		rank: "E",
		hp: 220,
		atk: 12,
		def: 8,
		spd: .7,
		isBoss: true,
		extractId: "kael"
	},
	skeleton: {
		id: "skeleton",
		name: "Bone Levy",
		art: "/art/enemies/skeleton.jpg",
		rank: "D",
		hp: 95,
		atk: 14,
		def: 7,
		spd: .9
	},
	conductor: {
		id: "conductor",
		name: "Bone Cantor",
		art: "/art/enemies/conductor.jpg",
		rank: "D",
		hp: 420,
		atk: 22,
		def: 10,
		spd: .75,
		isBoss: true
	},
	wraith: {
		id: "wraith",
		name: "Ice Wraith",
		art: "/art/enemies/wraith.jpg",
		rank: "C",
		hp: 140,
		atk: 20,
		def: 6,
		spd: 1.05
	},
	golem: {
		id: "golem",
		name: "Rime Colossus",
		art: "/art/shadows/ironshade.jpg",
		rank: "C",
		hp: 620,
		atk: 24,
		def: 18,
		spd: .55,
		isBoss: true,
		extractId: "ironshade"
	},
	priest: {
		id: "priest",
		name: "Crimson Celebrant",
		art: "/art/enemies/priest.jpg",
		rank: "B",
		hp: 880,
		atk: 32,
		def: 14,
		spd: .8,
		isBoss: true,
		extractId: "mire"
	},
	acolyte: {
		id: "acolyte",
		name: "Nave Acolyte",
		art: "/art/enemies/priest.jpg",
		rank: "B",
		hp: 210,
		atk: 26,
		def: 10,
		spd: .95,
		extractId: "ashen"
	},
	seraph: {
		id: "seraph",
		name: "Broken Seraph",
		art: "/art/shadows/lumen.jpg",
		rank: "A",
		hp: 1400,
		atk: 40,
		def: 16,
		spd: .85,
		isBoss: true,
		extractId: "lumen"
	},
	magus: {
		id: "magus",
		name: "Rime Magus",
		art: "/art/shadows/vesper.jpg",
		rank: "C",
		hp: 540,
		atk: 28,
		def: 8,
		spd: .88,
		isBoss: true,
		extractId: "vesper"
	}
};
var GATES = {
	station: {
		id: "station",
		name: "Abandoned Station",
		rank: "E",
		blurb: "The first gate opened under the city. Something still keeps the timetable.",
		art: "/art/gates/station.jpg",
		minRank: "E",
		waves: [
			{ enemyIds: ["rat", "rat"] },
			{ enemyIds: ["goblin", "rat"] },
			{ enemyIds: ["warden"] }
		],
		idleHp: 420,
		rewards: {
			gold: 85,
			crystals: 6,
			essence: 8,
			exp: 160
		},
		dropIds: ["iron-splinter"]
	},
	nest: {
		id: "nest",
		name: "Sewer Nest",
		rank: "E",
		blurb: "A wet dark that breeds. Good practice. Worse smell.",
		art: "/art/gates/station.jpg",
		minRank: "E",
		storyFlag: "cleared-station",
		waves: [{ enemyIds: [
			"rat",
			"rat",
			"rat"
		] }, { enemyIds: ["rat", "goblin"] }],
		idleHp: 280,
		rewards: {
			gold: 55,
			crystals: 4,
			essence: 5,
			exp: 70
		},
		dropIds: ["scrap-mail"]
	},
	den: {
		id: "den",
		name: "Goblin Den",
		rank: "E",
		blurb: "They learned to fear the dark. You are about to teach them why.",
		art: "/art/gates/station.jpg",
		minRank: "E",
		storyFlag: "cleared-station",
		waves: [{ enemyIds: ["goblin", "goblin"] }, { enemyIds: [
			"goblin",
			"goblin",
			"rat"
		] }],
		idleHp: 360,
		rewards: {
			gold: 70,
			crystals: 5,
			essence: 7,
			exp: 90
		},
		dropIds: ["bone-knife"]
	},
	catacombs: {
		id: "catacombs",
		name: "Whispering Catacombs",
		rank: "D",
		blurb: "Names carved into bone. The walls remember every hunter who came through.",
		art: "/art/gates/catacombs.jpg",
		minRank: "D",
		waves: [
			{ enemyIds: ["skeleton", "skeleton"] },
			{ enemyIds: ["skeleton", "goblin"] },
			{ enemyIds: ["conductor"] }
		],
		idleHp: 900,
		rewards: {
			gold: 160,
			crystals: 12,
			essence: 16,
			exp: 220
		},
		dropIds: ["choir-ring"]
	},
	frost: {
		id: "frost",
		name: "Frost Hollow",
		rank: "C",
		blurb: "A cavern that never thawed. Statues here were not carved.",
		art: "/art/gates/frost.jpg",
		minRank: "C",
		waves: [
			{ enemyIds: ["wraith", "wraith"] },
			{ enemyIds: ["wraith", "skeleton"] },
			{ enemyIds: ["golem"] }
		],
		idleHp: 1600,
		rewards: {
			gold: 260,
			crystals: 20,
			essence: 24,
			exp: 340
		},
		dropIds: ["rime-plate"]
	},
	library: {
		id: "library",
		name: "Sunken Library",
		rank: "C",
		blurb: "Books that rewrite themselves. Do not read the last page.",
		art: "/art/gates/frost.jpg",
		minRank: "C",
		storyFlag: "cleared-frost",
		waves: [{ enemyIds: ["wraith", "skeleton"] }, { enemyIds: ["magus"] }],
		idleHp: 1500,
		rewards: {
			gold: 240,
			crystals: 18,
			essence: 28,
			exp: 320
		},
		dropIds: ["void-page"]
	},
	nave: {
		id: "nave",
		name: "Crimson Nave",
		rank: "B",
		blurb: "A cathedral that kept holding mass after the congregation died.",
		art: "/art/gates/cathedral.jpg",
		minRank: "B",
		waves: [
			{ enemyIds: ["acolyte", "acolyte"] },
			{ enemyIds: ["acolyte", "wraith"] },
			{ enemyIds: ["priest"] }
		],
		idleHp: 2800,
		rewards: {
			gold: 420,
			crystals: 32,
			essence: 36,
			exp: 480
		},
		dropIds: ["mask-shard"]
	},
	colosseum: {
		id: "colosseum",
		name: "Iron Colosseum",
		rank: "B",
		blurb: "The crowd is gone. The games never ended.",
		art: "/art/gates/cathedral.jpg",
		minRank: "B",
		storyFlag: "cleared-nave",
		waves: [{ enemyIds: ["acolyte", "skeleton"] }, { enemyIds: ["golem"] }],
		idleHp: 2600,
		rewards: {
			gold: 400,
			crystals: 30,
			essence: 34,
			exp: 460
		},
		dropIds: ["ash-bow"]
	},
	citadel: {
		id: "citadel",
		name: "Sky Citadel",
		rank: "A",
		blurb: "A fortress hanging in a wound of light. National-level hunters turn back here.",
		art: "/art/gates/cathedral.jpg",
		minRank: "A",
		waves: [
			{ enemyIds: [
				"acolyte",
				"wraith",
				"acolyte"
			] },
			{ enemyIds: ["priest"] },
			{ enemyIds: ["seraph"] }
		],
		idleHp: 5200,
		rewards: {
			gold: 720,
			crystals: 55,
			essence: 60,
			exp: 720
		},
		dropIds: ["lantern-heart"]
	},
	vestige: {
		id: "vestige",
		name: "Monarch's Vestige",
		rank: "S",
		blurb: "A throne with no king. Sit, and the System will ask if you are ready.",
		art: "/art/sanctuary.jpg",
		minRank: "S",
		waves: [
			{ enemyIds: ["priest", "magus"] },
			{ enemyIds: ["seraph"] },
			{ enemyIds: [
				"warden",
				"golem",
				"priest"
			] }
		],
		idleHp: 9e3,
		rewards: {
			gold: 1400,
			crystals: 90,
			essence: 110,
			exp: 1200
		},
		dropIds: ["sovereign-core"]
	},
	abyss: {
		id: "abyss",
		name: "Daily Abyss",
		rank: "D",
		blurb: "A wound that rewrites itself at dawn. Seeded layout. Costs one key.",
		art: "/art/gates/abyss.jpg",
		minRank: "E",
		storyFlag: "cleared-station",
		waves: [{ enemyIds: ["goblin"] }, { enemyIds: ["warden"] }],
		idleHp: 720,
		rewards: {
			gold: 160,
			crystals: 16,
			essence: 20,
			exp: 240
		},
		dropIds: ["void-page"],
		procedural: true,
		algo: "cellular",
		keyCost: 1
	}
};
var GATE_LIST = Object.values(GATES);
var SKILLS = {
	extraction: {
		id: "extraction",
		name: "Shadow Extraction",
		path: "shadow",
		desc: "Raise the chance to bind fallen enemies as shadows.",
		max: 5,
		reqRank: "E",
		essence: 12,
		crystals: 8
	},
	exchange: {
		id: "exchange",
		name: "Shadow Exchange",
		path: "shadow",
		desc: "Combat invulnerability after Shadow Step lasts longer.",
		max: 5,
		reqRank: "D",
		reqSkill: {
			id: "extraction",
			level: 1
		},
		essence: 20,
		crystals: 14
	},
	dominion: {
		id: "dominion",
		name: "Quiet Dominion",
		path: "shadow",
		desc: "All shadows deal more damage, in farm and in the field.",
		max: 5,
		reqRank: "C",
		reqSkill: {
			id: "extraction",
			level: 2
		},
		essence: 32,
		crystals: 22
	},
	domain: {
		id: "domain",
		name: "Domain of Night",
		path: "shadow",
		desc: "Army pulse hits harder and restores mana on kill.",
		max: 3,
		reqRank: "A",
		reqSkill: {
			id: "dominion",
			level: 2
		},
		essence: 60,
		crystals: 40
	},
	fatal: {
		id: "fatal",
		name: "Fatal Step",
		path: "combat",
		desc: "Sovereign Slash damage and crit chance.",
		max: 5,
		reqRank: "E",
		essence: 12,
		crystals: 8
	},
	armor: {
		id: "armor",
		name: "Blood Armor",
		path: "combat",
		desc: "Bonus defense and a shield fragment on entering a gate.",
		max: 5,
		reqRank: "D",
		reqSkill: {
			id: "fatal",
			level: 1
		},
		essence: 20,
		crystals: 14
	},
	overclock: {
		id: "overclock",
		name: "Overclock",
		path: "combat",
		desc: "Attack speed and mana regen in manual combat.",
		max: 5,
		reqRank: "C",
		reqSkill: {
			id: "fatal",
			level: 2
		},
		essence: 32,
		crystals: 22
	},
	limit: {
		id: "limit",
		name: "Limit Break",
		path: "combat",
		desc: "Execute enemies below 18% HP for massive damage.",
		max: 3,
		reqRank: "A",
		reqSkill: {
			id: "overclock",
			level: 2
		},
		essence: 60,
		crystals: 40
	},
	rally: {
		id: "rally",
		name: "Rally",
		path: "army",
		desc: "Idle clear speed. Watch the army work.",
		max: 5,
		reqRank: "E",
		essence: 12,
		crystals: 8
	},
	formation: {
		id: "formation",
		name: "Formation",
		path: "army",
		desc: "Party shadows deal more in manual gates.",
		max: 5,
		reqRank: "D",
		reqSkill: {
			id: "rally",
			level: 1
		},
		essence: 20,
		crystals: 14
	},
	logistics: {
		id: "logistics",
		name: "Logistics",
		path: "army",
		desc: "Longer, richer offline progress.",
		max: 5,
		reqRank: "C",
		reqSkill: {
			id: "rally",
			level: 2
		},
		essence: 32,
		crystals: 22
	},
	legion: {
		id: "legion",
		name: "Legion",
		path: "army",
		desc: "Additional farm slots for simultaneous gates.",
		max: 3,
		reqRank: "B",
		reqSkill: {
			id: "formation",
			level: 2
		},
		essence: 48,
		crystals: 32
	}
};
var SKILL_LIST = Object.values(SKILLS);
var BASE_UPGRADES = {
	well: {
		id: "well",
		name: "Mana Well",
		desc: "Passive mana crystals while idle.",
		max: 8,
		gold: 120,
		crystals: 10
	},
	vault: {
		id: "vault",
		name: "Shadow Vault",
		desc: "Raise the number of shadows you can command.",
		max: 6,
		gold: 160,
		crystals: 14
	},
	radar: {
		id: "radar",
		name: "Gate Radar",
		desc: "Rare-gate finds and slightly faster farm.",
		max: 6,
		gold: 180,
		crystals: 16
	},
	barracks: {
		id: "barracks",
		name: "Barracks",
		desc: "Farming shadows gain experience faster.",
		max: 8,
		gold: 140,
		crystals: 12
	},
	forge: {
		id: "forge",
		name: "Black Forge",
		desc: "Cheaper equipment upgrades.",
		max: 5,
		gold: 200,
		crystals: 18
	}
};
var ITEMS = {
	"broken-sword": {
		id: "broken-sword",
		name: "Broken Shortsword",
		slot: "weapon",
		rarity: "common",
		atk: 4
	},
	"iron-splinter": {
		id: "iron-splinter",
		name: "Iron Splinter",
		slot: "weapon",
		rarity: "rare",
		atk: 9
	},
	"bone-knife": {
		id: "bone-knife",
		name: "Bone Knife",
		slot: "weapon",
		rarity: "rare",
		atk: 8,
		crit: 4
	},
	"ash-bow": {
		id: "ash-bow",
		name: "Ash Recurve",
		slot: "weapon",
		rarity: "heroic",
		atk: 18,
		crit: 6
	},
	"scrap-mail": {
		id: "scrap-mail",
		name: "Scrap Mail",
		slot: "armor",
		rarity: "common",
		def: 4,
		hp: 12
	},
	"rime-plate": {
		id: "rime-plate",
		name: "Rime Plate",
		slot: "armor",
		rarity: "heroic",
		def: 14,
		hp: 40
	},
	"choir-ring": {
		id: "choir-ring",
		name: "Choir Ring",
		slot: "artifact",
		rarity: "rare",
		crit: 5,
		atk: 3
	},
	"void-page": {
		id: "void-page",
		name: "Void Page",
		slot: "artifact",
		rarity: "heroic",
		atk: 8,
		crit: 4
	},
	"mask-shard": {
		id: "mask-shard",
		name: "Gold Mask Shard",
		slot: "artifact",
		rarity: "legendary",
		atk: 12,
		def: 6
	},
	"lantern-heart": {
		id: "lantern-heart",
		name: "Lantern Heart",
		slot: "artifact",
		rarity: "legendary",
		hp: 80,
		def: 8
	},
	"sovereign-core": {
		id: "sovereign-core",
		name: "Sovereign Core",
		slot: "artifact",
		rarity: "monarch",
		atk: 22,
		def: 12,
		crit: 8
	}
};
var STORY = [
	{
		id: "awakening",
		title: "Awakening",
		pages: [
			"The gate opened on a Tuesday. No sirens. No Association banner. Just a rectangle of blue light in the abandoned station, humming like a held breath.",
			"You stepped through because there was no one else left to. The System noticed.",
			"[SYSTEM] Player detected.\n[SYSTEM] Class: UNDEFINED\n[SYSTEM] Path: OPEN\n\nDaily Quest has arrived. Survive."
		],
		choices: [{
			id: "accept",
			label: "Accept the quest",
			result: "The letters burn behind your eyes. You are no longer only a hunter."
		}]
	},
	{
		id: "first-blood",
		title: "First Blood",
		requireFlag: "cleared-station",
		pages: ["The Warden knelt, then came apart like smoke that had been waiting for permission.", "Mira Chen from the Association will write this up as a lucky E-rank clear. She will be wrong. You felt the System smile."],
		choices: [{
			id: "hide",
			label: "Keep the System secret",
			result: "Better they think you are lucky. Lucky hunters live longer.",
			grant: { crystals: 12 }
		}, {
			id: "hint",
			label: "Tell Mira something shifted",
			result: "She files it under 'anomaly' and buys you coffee. A small alliance.",
			grant: { gold: 80 }
		}]
	},
	{
		id: "abyss-wound",
		title: "The Wound",
		requireFlag: "cleared-abyss",
		pages: [
			"The Daily Abyss is not a place. It is a sentence the System writes again each dawn, then erases.",
			"You walked a cavern that did not exist yesterday. The walls remembered a different hunter's footsteps.",
			"[SYSTEM] Procedural instance logged.\n[SYSTEM] Seed archived. Do not expect the same map twice."
		],
		choices: [{
			id: "study",
			label: "Study the generation",
			result: "Rooms from partitions. Caves from automata. You start to see the grammar.",
			grant: { crystals: 18 }
		}, {
			id: "bleed",
			label: "Bleed another key tomorrow",
			result: "The wound will open again. You intend to be there.",
			grant: { keys: 1 }
		}]
	},
	{
		id: "association",
		title: "The Association",
		requireRank: "D",
		pages: [
			"Captain Voss looks at your rank tag the way men look at a forged stamp. 'E to D overnight. That does not happen.'",
			"Mira stands between you. 'It happened. Assign the next gate.'",
			"Voss does. He also assigns a watcher. You will have to be careful how large your army grows in public."
		],
		choices: [{
			id: "low",
			label: "Play the modest hunter",
			result: "You take smaller contracts and farm in the dark. Idle rates tick a little faster.",
			grant: { essence: 16 }
		}, {
			id: "high",
			label: "Ask for harder gates",
			result: "Voss smiles without kindness. The Association will test you. Combat feels sharper.",
			grant: { crystals: 16 }
		}]
	},
	{
		id: "choir",
		title: "The Choir",
		requireFlag: "cleared-catacombs",
		pages: ["The Bone Cantor was conducting a hymn for the dead. When it fell, the catacombs went quiet in a way that felt like applause.", "[SYSTEM] Hidden quest complete: Silence the Choir.\n[SYSTEM] Title available: Grave Listener."],
		choices: [{
			id: "title",
			label: "Take the title",
			result: "Grave Listener. Shadows level slightly faster in the dark.",
			grant: { essence: 20 }
		}, {
			id: "refuse",
			label: "Remain unnamed",
			result: "You decline. The System notes your restraint, and pays in crystal.",
			grant: { crystals: 20 }
		}]
	},
	{
		id: "job",
		title: "A Name in the Dark",
		requireRank: "C",
		pages: ["[SYSTEM] Job Change available.\nThe path splits. You will not walk all three as one person."],
		choices: [
			{
				id: "shadowmancer",
				label: "Shadowmancer — command the dead",
				result: "The army leans closer. Extraction and dominion feel native."
			},
			{
				id: "duelist",
				label: "Duelist — cut the gate yourself",
				result: "Your hands remember every fight. Personal combat sings."
			},
			{
				id: "marshal",
				label: "Marshal — wage a quiet war",
				result: "Farm lines, formations, logistics. A monarch is an administrator of violence."
			}
		]
	},
	{
		id: "nave",
		title: "Red Mass",
		requireFlag: "cleared-nave",
		pages: ["The Celebrant asked if you had come to pray. You had not. Gold cracked. The nave went dark except for the System's blue.", "Outside, National-level hunters are beginning to say your name like a rumor they do not enjoy."],
		choices: [{
			id: "shadow",
			label: "Let the rumor grow",
			result: "Fear is a kind of territory. Shadow damage rises with your legend.",
			grant: { essence: 40 }
		}, {
			id: "quiet",
			label: "Vanish from the reports",
			result: "Mira buries the file. Offline hours stretch. You prefer the dark anyway.",
			grant: { crystals: 40 }
		}]
	},
	{
		id: "throne",
		title: "The Empty Throne",
		requireFlag: "cleared-vestige",
		pages: ["The vestige is a hall with a throne that knows your weight before you sit.", "[SYSTEM] Path complete: SOVEREIGN.\n[SYSTEM] Reclaim the Throne is now available.\nYou may begin again, stronger, or remain and rule."],
		choices: [{
			id: "sit",
			label: "Sit, for now",
			result: "The shadows kneel without being asked. The world still thinks you are only a hunter.",
			grant: {
				gold: 2e3,
				essence: 80,
				crystals: 80
			}
		}]
	}
];
var INTRO_PAGES = [
	{
		kicker: "UNKNOWN",
		body: "A Player has been detected."
	},
	{
		kicker: "SYSTEM",
		body: "Welcome, Hunter.\nYou have been selected."
	},
	{
		kicker: "SYSTEM",
		body: "Class: PLAYER\nRank: E\nPath: UNDEFINED"
	},
	{
		kicker: "SYSTEM",
		body: "A gate has opened beneath your city.\nDaily Quest: Clear the Abandoned Station.\nFailure is not expected."
	}
];
var COMBAT_SKILLS = [
	{
		id: "slash",
		name: "Slash",
		hint: "Heavy cut. Scales with STR.",
		key: "1",
		mana: 18,
		cd: 3.2
	},
	{
		id: "bind",
		name: "Bind",
		hint: "Stun the current foe.",
		key: "2",
		mana: 28,
		cd: 8
	},
	{
		id: "pulse",
		name: "Pulse",
		hint: "Army surge. Hits all.",
		key: "3",
		mana: 36,
		cd: 11
	},
	{
		id: "step",
		name: "Step",
		hint: "Brief invulnerability.",
		key: "4",
		mana: 16,
		cd: 9
	}
];
var CONTROL_LINES = [
	{
		k: "Tap skills",
		v: "Cast. Cooldown covers the button."
	},
	{
		k: "Auto",
		v: "The System fights. You still tap vials."
	},
	{
		k: "Vial",
		v: "Restore a third of your HP."
	},
	{
		k: "Retreat",
		v: "Leave. No penalty. The gate remains."
	},
	{
		k: "Keys 1–4",
		v: "Slash, Bind, Pulse, Step."
	},
	{
		k: "A / Q / Esc",
		v: "Auto, vial, retreat."
	}
];
var ACHIEVEMENTS = [
	{
		id: "first-gate",
		name: "First Blood",
		desc: "Clear any gate.",
		test: (s) => Object.values(s.gatesCleared).some((n) => n > 0)
	},
	{
		id: "arise",
		name: "Arise",
		desc: "Extract your first shadow.",
		test: (s) => s.shadows.length >= 1
	},
	{
		id: "pack",
		name: "A Pack",
		desc: "Command three shadows.",
		test: (s) => s.shadows.length >= 3
	},
	{
		id: "court",
		name: "Named Court",
		desc: "Bind all seven named shadows.",
		test: (s) => s.shadows.length >= 7
	},
	{
		id: "synergy",
		name: "Resonance",
		desc: "Activate a shadow synergy in the field.",
		test: (s) => Boolean(s.flags.synergyOnce)
	},
	{
		id: "farm50",
		name: "Quiet War",
		desc: "Clear fifty gates, farm or field.",
		test: (s) => s.lifetime.clears >= 50
	},
	{
		id: "rank-d",
		name: "Not the Weakest",
		desc: "Reach D-Rank.",
		test: (s) => RANK_ORDER.indexOf(s.player.rank) >= RANK_ORDER.indexOf("D")
	},
	{
		id: "rank-c",
		name: "Recognized",
		desc: "Reach C-Rank.",
		test: (s) => RANK_ORDER.indexOf(s.player.rank) >= RANK_ORDER.indexOf("C")
	},
	{
		id: "rank-a",
		name: "Watchlist",
		desc: "Reach A-Rank.",
		test: (s) => RANK_ORDER.indexOf(s.player.rank) >= RANK_ORDER.indexOf("A")
	},
	{
		id: "abyss",
		name: "Into the Wound",
		desc: "Clear a Daily Abyss.",
		test: (s) => (s.gatesCleared.abyss ?? 0) > 0 || s.lifetime.abyss > 0
	},
	{
		id: "reader",
		name: "Ledger",
		desc: "Read three lore records.",
		test: (s) => s.story.read.length >= 3
	},
	{
		id: "forged",
		name: "Black Forge",
		desc: "Upgrade a piece of gear to +3.",
		test: (s) => s.inventory.some((i) => i.level >= 3)
	},
	{
		id: "skills",
		name: "Path Chosen",
		desc: "Raise any skill to rank 3.",
		test: (s) => Object.values(s.skills).some((n) => n >= 3)
	},
	{
		id: "well",
		name: "Sanctuary Works",
		desc: "Raise any sanctuary work to 3.",
		test: (s) => Object.values(s.base.levels).some((n) => n >= 3)
	},
	{
		id: "monarch",
		name: "The Empty Throne",
		desc: "Clear the Monarch's Vestige.",
		test: (s) => Boolean(s.flags["cleared-vestige"])
	},
	{
		id: "stars",
		name: "Fivefold",
		desc: "Raise a shadow to five stars.",
		test: (s) => s.shadows.some((sh) => sh.stars >= 5)
	}
];
var SYNERGIES = [
	{
		id: "vanguard",
		name: "Iron Vanguard",
		desc: "Knight and tank share a wall. Party defense and vitality rise.",
		roles: ["knight", "tank"],
		def: .18,
		hp: .12
	},
	{
		id: "coven",
		name: "Hollow Coven",
		desc: "Mage and lantern braid. Pulse hits harder. Mana returns faster.",
		roles: ["mage", "support"],
		pulse: .22,
		mana: .28
	},
	{
		id: "ambush",
		name: "Night Ambush",
		desc: "Assassin and ranger open the gate together. Crits and first blood.",
		roles: ["assassin", "ranger"],
		crit: 10,
		opener: .32,
		atk: .06
	},
	{
		id: "pack",
		name: "Ashen Pack",
		desc: "Two beasts hunt as one. Attack speed climbs.",
		minSame: "beast",
		spd: .16,
		atk: .08
	},
	{
		id: "bastion",
		name: "Living Bastion",
		desc: "Tank and support refuse to fall. The line holds.",
		roles: ["tank", "support"],
		hp: .16,
		def: .08
	},
	{
		id: "duelists",
		name: "Oath and Edge",
		desc: "Knight and assassin — honor, then the cut.",
		roles: ["knight", "assassin"],
		atk: .14
	},
	{
		id: "court",
		name: "Sovereign Court",
		desc: "Four different roles. The army remembers it has a monarch.",
		uniqueMin: 4,
		atk: .12,
		def: .08,
		hp: .08,
		spd: .06
	},
	{
		id: "legion",
		name: "Full Legion",
		desc: "Five shadows in the field. Formation is a weapon.",
		partyMin: 5,
		atk: .08,
		hp: .08
	},
	{
		id: "tide",
		name: "Shadow Tide",
		desc: "Three or more grinding the same gate. Idle clears accelerate.",
		farmMin: 3,
		idle: .22
	}
];
function rolesOf(list) {
	return list.map((s) => SHADOWS[s.defId]?.role).filter(Boolean);
}
function matches(def, list, farmGate) {
	const roles = rolesOf(list);
	const set = new Set(roles);
	if (def.roles && !def.roles.every((r) => set.has(r))) return false;
	if (def.minSame && roles.filter((r) => r === def.minSame).length < 2) return false;
	if (def.uniqueMin && set.size < def.uniqueMin) return false;
	if (def.partyMin && list.length < def.partyMin) return false;
	if (def.farmMin) {
		if (!farmGate) return false;
		if (list.filter((s) => s.assignment === "farm" && s.farmGateId === farmGate).length < def.farmMin) return false;
	}
	return Boolean(def.roles || def.minSame || def.uniqueMin || def.partyMin || def.farmMin);
}
function toActive(def) {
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
		opener: def.opener ?? 0
	};
}
function partySynergies(data) {
	const party = data.shadows.filter((s) => s.assignment === "party");
	if (party.length === 0) return [];
	return SYNERGIES.filter((d) => !d.farmMin && matches(d, party)).map(toActive);
}
function farmSynergies(data, gateId) {
	const farm = data.shadows.filter((s) => s.assignment === "farm" && s.farmGateId === gateId);
	if (farm.length === 0) return [];
	return SYNERGIES.filter((d) => matches(d, farm, gateId)).map(toActive);
}
function foldSynergies(list) {
	return list.reduce((acc, s) => ({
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
		opener: Math.max(acc.opener, s.opener)
	}), {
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
		opener: 0
	});
}
function rankIndex(r) {
	return Math.max(0, RANK_ORDER.indexOf(r));
}
function rankAtLeast(have, need) {
	return rankIndex(have) >= rankIndex(need);
}
function expToNext(level) {
	return Math.round(16 * Math.pow(level, 1.18));
}
function fmt(n) {
	const v = Math.floor(n);
	if (Math.abs(v) < 1e3) return String(v);
	const units = [
		"k",
		"m",
		"b",
		"t"
	];
	let x = v;
	let i = -1;
	while (Math.abs(x) >= 1e3 && i < units.length - 1) {
		x /= 1e3;
		i += 1;
	}
	const digits = Math.abs(x) >= 10 ? 1 : 2;
	return `${x.toFixed(digits).replace(/\.0$/, "")}${units[i]}`;
}
function fmtTime(seconds) {
	const s = Math.max(0, Math.floor(seconds));
	const h = Math.floor(s / 3600);
	const m = Math.floor(s % 3600 / 60);
	if (h > 0) return `${h}h ${m}m`;
	if (m > 0) return `${m}m ${s % 60}s`;
	return `${s}s`;
}
function skillLv(data, id) {
	return data.skills[id] ?? 0;
}
function equipped(data) {
	return data.inventory.filter((i) => i.equipped);
}
function itemBonus(data) {
	const out = {
		atk: 0,
		def: 0,
		hp: 0,
		crit: 0
	};
	for (const inst of equipped(data)) {
		const def = ITEMS[inst.defId];
		if (!def) continue;
		const m = 1 + inst.level * .12;
		out.atk += (def.atk ?? 0) * m;
		out.def += (def.def ?? 0) * m;
		out.hp += (def.hp ?? 0) * m;
		out.crit += (def.crit ?? 0) * m;
	}
	return out;
}
function prestigeMult(data) {
	return 1 + data.prestige.count * .12;
}
function derivePlayer(data) {
	const p = data.player;
	const gear = itemBonus(data);
	const originIdle = p.origin === "weakest" ? .15 : 0;
	const originCombat = p.origin === "desperate" ? .15 : 0;
	const originExtract = p.origin === "isolated" ? .2 : 0;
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
	const jobIdle = job === "Marshal" ? .12 : 0;
	const jobCombat = job === "Duelist" ? .12 : 0;
	const jobExtract = job === "Shadowmancer" ? .15 : 0;
	const pm = prestigeMult(data);
	const ri = rankIndex(p.rank);
	const hp = Math.round((80 + vit * 12 + p.level * 8 + gear.hp) * (1 + armor * .04) * pm);
	const atk = Math.round((8 + str * 3.1 + agi * .8 + intel * .4 + gear.atk) * (1 + fatal * .06) * (1 + originCombat + jobCombat) * pm);
	const def = Math.round((4 + vit * 2.1 + gear.def) * (1 + armor * .05) * pm);
	const spd = .82 + agi * .018 + overclock * .03;
	const crit = 5 + per * .7 + agi * .25 + fatal * 1.2 + gear.crit;
	const extract = 18 + per * 1.6 + extraction * 7 + originExtract * 100 * .2 + jobExtract * 100 * .15;
	const idleMult = (1 + originIdle + jobIdle + rally * .08 + radar * .03) * pm;
	const combatMult = (1 + originCombat + jobCombat) * pm;
	const shadowCap = 2 + ri * 2 + vault + (p.origin === "weakest" ? 1 : 0);
	const partyCap = 1 + Math.min(4, Math.floor(ri / 1.5) + (skillLv(data, "formation") > 0 ? 1 : 0));
	const farmSlots = 1 + Math.floor(ri / 2) + legion + (radar >= 3 ? 1 : 0);
	const offlineHours = 8 + logistics * 1.5 + well * .4 + (data.flags.quietReports ? 2 : 0);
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
		offlineHours: Math.min(16, offlineHours)
	};
}
function shadowPower(sh, data) {
	const def = SHADOWS[sh.defId];
	if (!def) return 0;
	const star = 1 + sh.stars * .18;
	const lv = 1 + (sh.level - 1) * .11;
	const rankM = 1 + rankIndex(def.rank) * .08;
	const dominion = 1 + skillLv(data, "dominion") * .07;
	const job = data.player.job === "Shadowmancer" ? 1.1 : 1;
	const guard = sh.assignment === "guard" ? .25 : 1;
	return def.baseAtk * star * lv * rankM * dominion * job * guard * prestigeMult(data);
}
function shadowHp(sh, data) {
	const def = SHADOWS[sh.defId];
	if (!def) return 80;
	const star = 1 + sh.stars * .14;
	const lv = 1 + (sh.level - 1) * .1;
	return Math.round(def.baseHp * star * lv * prestigeMult(data));
}
function armyFarmDps(data, gateId) {
	const dps = data.shadows.filter((s) => s.assignment === "farm" && s.farmGateId === gateId).reduce((sum, s) => {
		const spd = SHADOWS[s.defId]?.spd ?? 1;
		return sum + shadowPower(s, data) * spd;
	}, 0);
	const barracks = 1 + (data.base.levels.barracks ?? 0) * .04;
	const syn = foldSynergies(farmSynergies(data, gateId));
	return dps * derivePlayer(data).idleMult * barracks * (1 + syn.idle);
}
function shadowXpToNext(level) {
	return Math.round(24 * Math.pow(level, 1.15));
}
function skillCost(id, nextLevel) {
	const def = SKILLS[id];
	const m = nextLevel;
	return {
		essence: Math.round(def.essence * m * 1.15),
		crystals: Math.round(def.crystals * m * 1.1)
	};
}
function baseCost(id, nextLevel) {
	const def = BASE_UPGRADES[id];
	const m = Math.pow(1.35, nextLevel - 1);
	return {
		gold: Math.round(def.gold * m),
		crystals: Math.round(def.crystals * m)
	};
}
function forgeCost(level, data) {
	const disc = 1 - Math.min(.4, (data.base.levels.forge ?? 0) * .07);
	return {
		gold: Math.round(80 * Math.pow(1.4, level) * disc),
		crystals: Math.round(6 * Math.pow(1.28, level) * disc)
	};
}
function starCost(stars) {
	return {
		essence: Math.round(25 * Math.pow(1.6, stars)),
		gold: Math.round(120 * Math.pow(1.5, stars))
	};
}
function nextRank(current) {
	return RANK_ORDER[rankIndex(current) + 1] ?? null;
}
function canRankUp(data) {
	const nxt = nextRank(data.player.rank);
	if (!nxt || nxt === data.player.rank) return null;
	const def = RANKS.find((r) => r.id === nxt);
	if (!def) return null;
	if ((data.player.level ?? 0) < def.levelReq) return null;
	if ((data.shadows?.length ?? 0) < def.shadowReq) return null;
	if (def.gateReq && !(data.gatesCleared?.[def.gateReq] > 0)) return null;
	return nxt;
}
function dailyKey(d = /* @__PURE__ */ new Date()) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function weekKey(d = /* @__PURE__ */ new Date()) {
	const tmp = new Date(d);
	tmp.setHours(0, 0, 0, 0);
	tmp.setDate(tmp.getDate() + 3 - (tmp.getDay() + 6) % 7);
	const week1 = new Date(tmp.getFullYear(), 0, 4);
	const w = 1 + Math.round(((tmp.getTime() - week1.getTime()) / 864e5 - 3 + (week1.getDay() + 6) % 7) / 7);
	return `${tmp.getFullYear()}-W${w}`;
}
function uid(prefix = "id") {
	return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;
}
var STAT_IDS = [
	"str",
	"agi",
	"vit",
	"int",
	"per"
];
function vfx(kind, x, y, color, text, life = .7) {
	return {
		id: uid("fx"),
		kind,
		x,
		y,
		color,
		text,
		life,
		max: life
	};
}
function living(units) {
	return units.filter((u) => !u.dead && u.hp > 0);
}
function spawnEnemy(id, scale) {
	const d = ENEMIES[id] ?? ENEMIES.rat;
	const hp = Math.max(8, Math.round(d.hp * scale));
	return {
		id: uid("en"),
		side: "enemy",
		name: d.name,
		art: d.art,
		hp,
		maxHp: hp,
		atk: Math.max(1, Math.round(d.atk * scale)),
		def: Math.round(d.def * Math.min(1.8, scale)),
		spd: d.spd,
		cd: .4 + Math.random() * .5,
		stun: 0,
		isBoss: Boolean(d.isBoss),
		extractId: d.extractId,
		dead: false,
		flash: 0
	};
}
function startCombat(data, gateId, dungeon) {
	const gate = GATES[gateId];
	const der = derivePlayer(data);
	const syns = partySynergies(data);
	const fold = foldSynergies(syns);
	const scale = dungeon?.scaled ? 1 + rankIndex(data.player.rank) * .28 : 1;
	const player = {
		id: "player",
		side: "ally",
		name: data.player.name,
		art: "/art/hero.jpg",
		hp: Math.round(der.hp * (1 + fold.hp)),
		maxHp: Math.round(der.hp * (1 + fold.hp)),
		atk: Math.round(der.atk * (1 + fold.atk)),
		def: Math.round(der.def * (1 + fold.def)),
		spd: der.spd * (1 + fold.spd * .5),
		cd: .2,
		stun: 0,
		isBoss: false,
		dead: false,
		flash: 0,
		role: "hunter"
	};
	if (skillLv(data, "armor") > 0) player.hp = Math.min(player.maxHp, player.hp + Math.round(der.hp * .04 * skillLv(data, "armor")));
	const party = data.shadows.filter((s) => s.assignment === "party").slice(0, der.partyCap).map((s) => {
		const def = SHADOWS[s.defId];
		const hp = Math.round(shadowHp(s, data) * (1 + fold.hp));
		const atk = shadowPower(s, data) * (1 + skillLv(data, "formation") * .06) * (1 + fold.atk);
		return {
			id: s.id,
			side: "ally",
			name: def.name,
			art: def.art,
			hp,
			maxHp: hp,
			atk: Math.round(atk),
			def: Math.round(def.baseDef * (1 + (s.level - 1) * .08) * (1 + fold.def)),
			spd: def.spd * (1 + fold.spd),
			cd: .6 + Math.random() * .4,
			stun: 0,
			isBoss: false,
			dead: false,
			flash: 0,
			role: def.role
		};
	});
	const sourceWaves = dungeon?.waves?.length ? dungeon.waves : gate.waves;
	const waves = sourceWaves.map((w) => ({ enemyIds: [...w.enemyIds] }));
	const enemies = waves.shift().enemyIds.map((id) => spawnEnemy(id, scale));
	const map = dungeon ? {
		...dungeon,
		current: Math.min(1, dungeon.rooms.length - 1)
	} : null;
	const vfx0 = [vfx("wave", .5, .18, "#3ea5ff", "Wave 1")];
	if (syns.length) vfx0.push(vfx("synergy", .5, .28, "#7b6cff", syns.map((s) => s.name).join(" · "), 2.2));
	return {
		gateId,
		wave: 1,
		waveCount: sourceWaves.length,
		pendingWaves: waves,
		allies: [player, ...party],
		enemies,
		t: 0,
		result: "ongoing",
		extractOffer: null,
		mana: 40 + data.player.stats.int * 6,
		maxMana: 40 + data.player.stats.int * 6,
		skillCd: {
			slash: 0,
			bind: 0,
			pulse: 0,
			step: 0
		},
		auto: false,
		shake: 0,
		hitstop: 0,
		potions: Math.min(3, data.potions),
		invuln: 0,
		vfx: vfx0,
		rewards: {
			gold: 0,
			crystals: 0,
			essence: 0,
			exp: 0,
			clears: 0
		},
		dungeon: map,
		synergyIds: syns.map((s) => s.id),
		openerUntil: fold.opener > 0 ? 8 : 0
	};
}
function deal(c, target, raw, critChance, color, x, data, opener = false) {
	if (target.dead) return;
	const juice = !data.settings.reducedJuice;
	const variance = .9 + Math.random() * .2;
	const crit = Math.random() * 100 < critChance;
	let dmg = Math.max(1, Math.round((raw - target.def * .35) * variance * (crit ? 1.75 : 1)));
	if (opener) dmg = Math.round(dmg * 1.32);
	target.hp -= dmg;
	target.flash = .12;
	const text = data.settings.damageNumbers ? `${crit ? "CRIT " : ""}${dmg}` : void 0;
	c.vfx.push(vfx(crit ? "crit" : "hit", x, .42 + Math.random() * .1, color, text));
	if (juice) c.vfx.push(vfx("spark", x + (Math.random() - .5) * .08, .46 + Math.random() * .08, color, void 0, .35));
	const shakeAmt = juice ? crit ? .45 : .22 : crit ? .12 : .05;
	c.shake = Math.min(1, c.shake + shakeAmt);
	c.hitstop = Math.max(c.hitstop, juice ? crit ? .07 : .035 : .01);
	if (target.hp <= 0) {
		target.hp = 0;
		target.dead = true;
		c.vfx.push(vfx("death", x, .48, color, target.name));
	}
}
function firstFoe(c) {
	return living(c.enemies)[0];
}
function tryExtract(c, data, unit) {
	if (!unit.extractId) return;
	if (c.extractOffer) return;
	if (data.shadows.some((s) => s.defId === unit.extractId)) return;
	if (!data.flags.extractedOnce && !unit.isBoss) return;
	const chance = derivePlayer(data).extract + (unit.isBoss ? 25 : 0);
	const guaranteed = Boolean(data.flags.tutorialExtract && unit.extractId === "kael") || !data.flags.extractedOnce;
	if (guaranteed || Math.random() * 100 < chance) {
		const def = SHADOWS[unit.extractId];
		c.extractOffer = {
			defId: unit.extractId,
			sourceName: def?.name ?? unit.name,
			guaranteed: guaranteed || unit.isBoss
		};
	}
}
function nextWaveOrWin(c, data) {
	if (living(c.enemies).length > 0) return;
	if (c.pendingWaves.length > 0) {
		const w = c.pendingWaves.shift();
		c.wave += 1;
		const scale = c.dungeon?.scaled ? 1 + rankIndex(data.player.rank) * .28 : 1;
		c.enemies = w.enemyIds.map((id) => spawnEnemy(id, scale));
		if (c.dungeon) c.dungeon.current = Math.min(c.wave, c.dungeon.rooms.length - 1);
		c.vfx.push(vfx("wave", .5, .2, "#3ea5ff", `Wave ${c.wave}`, 1.1));
		return;
	}
	c.result = "victory";
	const gate = GATES[c.gateId];
	const m = 1 + (c.dungeon?.scaled ? rankIndex(data.player.rank) : 0) * .35;
	c.rewards = {
		gold: Math.round(gate.rewards.gold * m),
		crystals: Math.round(gate.rewards.crystals * m),
		essence: Math.round(gate.rewards.essence * m),
		exp: Math.round(gate.rewards.exp * m),
		clears: 1
	};
}
function pulseBonus(c) {
	if (c.synergyIds.includes("coven")) return .22;
	return 0;
}
function manaBonus(c) {
	if (c.synergyIds.includes("coven")) return .28;
	return 0;
}
function openerOn(c) {
	return c.openerUntil > 0 && c.t < c.openerUntil;
}
function cast(c, data, skill) {
	if (!skill || c.result !== "ongoing") return;
	const der = derivePlayer(data);
	const player = c.allies.find((a) => a.id === "player");
	if (!player || player.dead) return;
	if (skill === "potion") {
		if (c.potions <= 0) return;
		c.potions -= 1;
		const heal = Math.round(player.maxHp * .32);
		player.hp = Math.min(player.maxHp, player.hp + heal);
		c.vfx.push(vfx("heal", .22, .4, "#3ecf8e", `+${heal}`));
		return;
	}
	const spec = COMBAT_SKILLS.find((s) => s.id === skill);
	if (!spec) return;
	if (c.skillCd[skill] > 0) return;
	if (c.mana < spec.mana) return;
	c.mana -= spec.mana;
	c.skillCd[skill] = spec.cd * (1 - skillLv(data, "overclock") * .04);
	const open = openerOn(c);
	if (skill === "slash") {
		const t = firstFoe(c);
		if (!t) return;
		c.vfx.push(vfx("slash", .72, .5, "#3ea5ff"));
		let raw = player.atk * (1.35 + skillLv(data, "fatal") * .12);
		if (skillLv(data, "limit") > 0 && t.hp / t.maxHp < .18) raw *= 1.8 + skillLv(data, "limit") * .4;
		deal(c, t, raw, der.crit + 8 + (c.synergyIds.includes("ambush") ? 10 : 0), "#3ea5ff", .74, data, open);
		if (t.dead) tryExtract(c, data, t);
	} else if (skill === "bind") {
		const t = firstFoe(c);
		if (!t) return;
		c.vfx.push(vfx("bind", .74, .48, "#7b6cff"));
		t.stun = 1.8 + skillLv(data, "exchange") * .15;
		deal(c, t, player.atk * .55, der.crit * .5, "#7b6cff", .74, data, open);
		if (t.dead) tryExtract(c, data, t);
	} else if (skill === "pulse") {
		c.vfx.push(vfx("pulse", .5, .5, "#7b6cff"));
		const bonus = 1 + skillLv(data, "domain") * .2 + skillLv(data, "dominion") * .05 + pulseBonus(c);
		const army = c.allies.filter((a) => a.id !== "player" && !a.dead).length;
		const raw = (player.atk * .7 + army * 8) * bonus;
		for (const t of living(c.enemies)) {
			deal(c, t, raw, der.crit * .7, "#7b6cff", .7 + Math.random() * .15, data, open);
			if (t.dead) tryExtract(c, data, t);
		}
	} else if (skill === "step") {
		c.vfx.push(vfx("step", .22, .5, "#e8edf7"));
		c.invuln = .45 + skillLv(data, "exchange") * .12;
		player.cd = Math.max(0, player.cd - .4);
	}
}
function autoCast(c, data) {
	if (!c.auto) return;
	const player = c.allies.find((a) => a.id === "player");
	if (player && !player.dead && c.potions > 0 && player.hp / player.maxHp < .38) {
		cast(c, data, "potion");
		return;
	}
	const foes = living(c.enemies).length;
	if (c.skillCd.pulse <= 0 && c.mana >= 36 && foes >= 2) {
		cast(c, data, "pulse");
		return;
	}
	if (living(c.enemies).find((e) => e.isBoss) && c.skillCd.bind <= 0 && c.mana >= 28) {
		cast(c, data, "bind");
		return;
	}
	if (c.skillCd.slash <= 0 && c.mana >= 18) cast(c, data, "slash");
}
function stepCombat(c, data, dtRaw, input) {
	if (c.result !== "ongoing") {
		c.vfx = c.vfx.filter((v) => v.life > 0);
		return c;
	}
	const dt0 = Math.min(.05, dtRaw);
	if (input.auto !== void 0) c.auto = input.auto;
	if (input.skill) cast(c, data, input.skill);
	if (c.hitstop > 0) {
		c.hitstop -= dt0;
		c.vfx.forEach((v) => {
			v.life -= dt0;
		});
		c.vfx = c.vfx.filter((v) => v.life > 0);
		return c;
	}
	const dt = dt0;
	c.t += dt;
	c.shake = Math.max(0, c.shake - dt * 2.2);
	c.invuln = Math.max(0, c.invuln - dt);
	const regen = (6 + data.player.stats.int * .4 + skillLv(data, "overclock") * 1.2) * (1 + manaBonus(c)) * dt;
	c.mana = Math.min(c.maxMana, c.mana + regen);
	for (const k of Object.keys(c.skillCd)) c.skillCd[k] = Math.max(0, c.skillCd[k] - dt);
	autoCast(c, data);
	const der = derivePlayer(data);
	const player = c.allies.find((a) => a.id === "player");
	const open = openerOn(c);
	const ambushCrit = c.synergyIds.includes("ambush") ? 10 : 0;
	for (const u of c.allies) {
		u.flash = Math.max(0, u.flash - dt);
		u.stun = Math.max(0, u.stun - dt);
		if (u.dead || u.stun > 0) continue;
		u.cd -= dt * u.spd;
		if (u.cd <= 0) {
			const t = firstFoe(c);
			if (t) {
				u.cd = 1;
				const crit = u.id === "player" ? der.crit + ambushCrit : 8 + ambushCrit * .5;
				deal(c, t, u.atk, crit, u.id === "player" ? "#3ea5ff" : "#7b6cff", .74, data, open);
				if (t.dead) tryExtract(c, data, t);
			}
		}
	}
	for (const u of c.enemies) {
		u.flash = Math.max(0, u.flash - dt);
		u.stun = Math.max(0, u.stun - dt);
		if (u.dead || u.stun > 0) continue;
		u.cd -= dt * u.spd;
		if (u.cd <= 0) {
			u.cd = 1;
			if (c.invuln > 0) {
				c.vfx.push(vfx("step", .22, .42, "#e8edf7", "MISS"));
				continue;
			}
			const target = living(c.allies).sort((a, b) => {
				return (a.role === "tank" || a.role === "knight" ? -1 : 0) - (b.role === "tank" || b.role === "knight" ? -1 : 0);
			})[0];
			if (target) {
				deal(c, target, u.atk, 4, "#e85d5d", target.id === "player" ? .24 : .32, data);
				if (target.dead && target.id === "player") c.result = "defeat";
			}
		}
	}
	for (const a of c.allies) if (a.role === "support" && !a.dead && player && !player.dead) {
		if (Math.floor(c.t * 2) !== Math.floor((c.t - dt) * 2)) {
			const extra = c.synergyIds.includes("bastion") ? .28 : .15;
			player.hp = Math.min(player.maxHp, player.hp + Math.round(a.atk * extra));
		}
	}
	nextWaveOrWin(c, data);
	c.vfx.forEach((v) => {
		v.life -= dt;
	});
	c.vfx = c.vfx.filter((v) => v.life > 0).slice(-48);
	return c;
}
var W = 28;
var H = 16;
function xmur3(str) {
	let h = 1779033703 ^ str.length;
	for (let i = 0; i < str.length; i++) {
		h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
		h = h << 13 | h >>> 19;
	}
	return (h ^= h >>> 16) >>> 0;
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function idx(x, y) {
	return y * W + x;
}
function inb(x, y) {
	return x >= 0 && y >= 0 && x < W && y < H;
}
function pick(rng, arr) {
	return arr[Math.floor(rng() * arr.length) % arr.length];
}
function randInt(rng, a, b) {
	return a + Math.floor(rng() * (b - a + 1));
}
var CAVE_GATES = /* @__PURE__ */ new Set([
	"nest",
	"frost",
	"library",
	"abyss"
]);
var POOL = {
	E: {
		trash: ["rat", "goblin"],
		elite: ["goblin", "rat"],
		boss: ["warden"]
	},
	D: {
		trash: ["skeleton", "goblin"],
		elite: ["skeleton", "conductor"],
		boss: ["conductor"]
	},
	C: {
		trash: ["wraith", "skeleton"],
		elite: ["wraith", "magus"],
		boss: ["golem", "magus"]
	},
	B: {
		trash: ["acolyte", "wraith"],
		elite: ["acolyte", "priest"],
		boss: ["priest"]
	},
	A: {
		trash: ["acolyte", "wraith"],
		elite: ["priest", "acolyte"],
		boss: ["seraph"]
	},
	S: {
		trash: ["acolyte", "priest"],
		elite: ["magus", "priest"],
		boss: ["seraph"]
	},
	National: {
		trash: ["priest", "magus"],
		elite: ["seraph", "priest"],
		boss: ["seraph"]
	},
	Monarch: {
		trash: ["priest", "seraph"],
		elite: ["seraph", "magus"],
		boss: ["seraph"]
	}
};
function split(leaf, rng, depth) {
	if (depth <= 0 || leaf.w < 8 || leaf.h < 7) return;
	if ((leaf.w < leaf.h ? true : leaf.h < leaf.w ? false : rng() > .5) && leaf.h >= 8) {
		const cut = randInt(rng, 3, leaf.h - 4);
		leaf.left = {
			x: leaf.x,
			y: leaf.y,
			w: leaf.w,
			h: cut
		};
		leaf.right = {
			x: leaf.x,
			y: leaf.y + cut,
			w: leaf.w,
			h: leaf.h - cut
		};
	} else if (leaf.w >= 8) {
		const cut = randInt(rng, 3, leaf.w - 4);
		leaf.left = {
			x: leaf.x,
			y: leaf.y,
			w: cut,
			h: leaf.h
		};
		leaf.right = {
			x: leaf.x + cut,
			y: leaf.y,
			w: leaf.w - cut,
			h: leaf.h
		};
	} else return;
	if (leaf.left) split(leaf.left, rng, depth - 1);
	if (leaf.right) split(leaf.right, rng, depth - 1);
}
function placeRooms(leaf, rng, rooms) {
	if (leaf.left && leaf.right) {
		placeRooms(leaf.left, rng, rooms);
		placeRooms(leaf.right, rng, rooms);
		return;
	}
	const rw = Math.max(3, randInt(rng, 3, Math.max(3, leaf.w - 2)));
	const rh = Math.max(3, randInt(rng, 3, Math.max(3, leaf.h - 2)));
	const rx = leaf.x + randInt(rng, 1, Math.max(1, leaf.w - rw - 1));
	const ry = leaf.y + randInt(rng, 1, Math.max(1, leaf.h - rh - 1));
	leaf.room = {
		x: rx,
		y: ry,
		w: rw,
		h: rh
	};
	rooms.push({
		i: rooms.length,
		x: rx,
		y: ry,
		w: rw,
		h: rh,
		kind: "combat"
	});
}
function carveRoom(tiles, r, v = 2) {
	for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (inb(x, y)) tiles[idx(x, y)] = v;
}
function carveHall(tiles, x0, y0, x1, y1, rng) {
	let x = x0;
	let y = y0;
	const horizFirst = rng() > .5;
	const step = () => {
		if (inb(x, y) && tiles[idx(x, y)] === 0) tiles[idx(x, y)] = 1;
	};
	if (horizFirst) {
		while (x !== x1) {
			x += x < x1 ? 1 : -1;
			step();
		}
		while (y !== y1) {
			y += y < y1 ? 1 : -1;
			step();
		}
	} else {
		while (y !== y1) {
			y += y < y1 ? 1 : -1;
			step();
		}
		while (x !== x1) {
			x += x < x1 ? 1 : -1;
			step();
		}
	}
}
function connectLeaves(leaf, tiles, rng) {
	if (!leaf.left || !leaf.right) return;
	connectLeaves(leaf.left, tiles, rng);
	connectLeaves(leaf.right, tiles, rng);
	const a = centroid(leaf.left);
	const b = centroid(leaf.right);
	if (a && b) carveHall(tiles, a.x, a.y, b.x, b.y, rng);
}
function centroid(leaf) {
	if (leaf.room) return {
		x: leaf.room.x + Math.floor(leaf.room.w / 2),
		y: leaf.room.y + Math.floor(leaf.room.h / 2)
	};
	if (leaf.left) return centroid(leaf.left);
	if (leaf.right) return centroid(leaf.right);
	return {
		x: leaf.x + Math.floor(leaf.w / 2),
		y: leaf.y + Math.floor(leaf.h / 2)
	};
}
function flood(tiles, sx, sy) {
	const seen = /* @__PURE__ */ new Set();
	const q = [idx(sx, sy)];
	if (!inb(sx, sy) || tiles[idx(sx, sy)] === 0) return seen;
	seen.add(q[0]);
	while (q.length) {
		const i = q.pop();
		const x = i % W;
		const y = Math.floor(i / W);
		for (const [dx, dy] of [
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1]
		]) {
			const nx = x + dx;
			const ny = y + dy;
			const ni = idx(nx, ny);
			if (!inb(nx, ny) || seen.has(ni) || tiles[ni] === 0) continue;
			seen.add(ni);
			q.push(ni);
		}
	}
	return seen;
}
function generateBsp(rng) {
	const tiles = new Array(448).fill(0);
	const root = {
		x: 1,
		y: 1,
		w: 26,
		h: 14
	};
	split(root, rng, 4);
	const rooms = [];
	placeRooms(root, rng, rooms);
	for (const r of rooms) carveRoom(tiles, r, 2);
	connectLeaves(root, tiles, rng);
	return {
		tiles,
		rooms
	};
}
function generateCellular(rng) {
	let tiles = Array.from({ length: 448 }, (_, i) => {
		const x = i % W;
		const y = Math.floor(i / W);
		if (x === 0 || y === 0 || x === 27 || y === 15) return 0;
		return rng() < .45 ? 0 : 1;
	});
	for (let n = 0; n < 5; n++) {
		const next = tiles.slice();
		for (let y = 1; y < 15; y++) for (let x = 1; x < 27; x++) {
			let walls = 0;
			for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
				if (dx === 0 && dy === 0) continue;
				if (tiles[idx(x + dx, y + dy)] === 0) walls += 1;
			}
			next[idx(x, y)] = walls >= 5 ? 0 : 1;
		}
		tiles = next;
	}
	let best = /* @__PURE__ */ new Set();
	const seen = /* @__PURE__ */ new Set();
	for (let i = 0; i < tiles.length; i++) {
		if (tiles[i] === 0 || seen.has(i)) continue;
		const region = flood(tiles, i % W, Math.floor(i / W));
		region.forEach((v) => seen.add(v));
		if (region.size > best.size) best = region;
	}
	tiles = tiles.map((t, i) => best.has(i) ? 1 : 0);
	const rooms = [];
	const attempts = 18;
	for (let a = 0; a < attempts && rooms.length < 6; a++) {
		const w = randInt(rng, 3, 5);
		const h = randInt(rng, 3, 4);
		const x = randInt(rng, 1, W - w - 2);
		const y = randInt(rng, 1, H - h - 2);
		let floor = 0;
		for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) if (tiles[idx(xx, yy)] !== 0) floor += 1;
		if (floor < w * h * .55) continue;
		if (rooms.some((r) => Math.abs(r.x - x) < 4 && Math.abs(r.y - y) < 3)) continue;
		rooms.push({
			i: rooms.length,
			x,
			y,
			w,
			h,
			kind: "combat"
		});
		carveRoom(tiles, {
			x,
			y,
			w,
			h
		}, 2);
	}
	if (rooms.length < 3) {
		const floors = [];
		tiles.forEach((t, i) => {
			if (t !== 0) floors.push(i);
		});
		while (rooms.length < 3 && floors.length) {
			const i = floors[Math.floor(rng() * floors.length)];
			const x = Math.max(1, i % W - 1);
			const y = Math.max(1, Math.floor(i / W) - 1);
			rooms.push({
				i: rooms.length,
				x,
				y,
				w: 3,
				h: 3,
				kind: "combat"
			});
		}
	}
	return {
		tiles,
		rooms
	};
}
function ensureConnected(tiles, rooms, rng) {
	if (rooms.length === 0) return;
	const start = rooms[0];
	const sx = start.x + Math.floor(start.w / 2);
	const sy = start.y + Math.floor(start.h / 2);
	let reach = flood(tiles, sx, sy);
	for (const r of rooms) {
		const cx = r.x + Math.floor(r.w / 2);
		const cy = r.y + Math.floor(r.h / 2);
		if (reach.has(idx(cx, cy))) continue;
		carveHall(tiles, sx, sy, cx, cy, rng);
		reach = flood(tiles, sx, sy);
	}
}
function paintSpecials(tiles, rooms) {
	rooms.forEach((r, i) => {
		const cx = r.x + Math.floor(r.w / 2);
		const cy = r.y + Math.floor(r.h / 2);
		if (!inb(cx, cy)) return;
		if (i === 0) {
			r.kind = "entrance";
			tiles[idx(cx, cy)] = 3;
		} else if (i === rooms.length - 1) {
			r.kind = "boss";
			tiles[idx(cx, cy)] = 4;
		} else if (r.kind === "elite") tiles[idx(cx, cy)] = 5;
	});
}
function enemyWaves(rng, rooms, rank, gateId, scaled) {
	const pool = POOL[rank] ?? POOL.E;
	const gate = GATES[gateId];
	const waves = [];
	const combatRooms = rooms.filter((r) => r.kind !== "entrance");
	if (combatRooms.length === 0) return gate.waves.map((w) => ({ enemyIds: [...w.enemyIds] }));
	combatRooms.forEach((r, i) => {
		if (i === combatRooms.length - 1) {
			r.kind = "boss";
			const boss = scaled ? pick(rng, pool.boss) : gate.waves.at(-1)?.enemyIds[0] ?? pick(rng, pool.boss);
			waves.push({ enemyIds: [boss] });
			return;
		}
		if (i === combatRooms.length - 2 && combatRooms.length >= 3) {
			r.kind = "elite";
			waves.push({ enemyIds: [pick(rng, pool.elite), pick(rng, pool.trash)] });
			return;
		}
		const n = 1 + (rng() > .45 ? 1 : 0) + (rng() > .75 ? 1 : 0);
		const ids = [];
		for (let k = 0; k < n; k++) ids.push(pick(rng, pool.trash));
		waves.push({ enemyIds: ids });
	});
	return waves;
}
function generateDungeon(gateId, data) {
	const gate = GATES[gateId];
	const procedural = Boolean(gate.procedural);
	const algo = gate.algo ?? (CAVE_GATES.has(gateId) ? "cellular" : "bsp");
	const day = dailyKey();
	const seed = xmur3(procedural ? `abyss-${day}-${data.player.name}-${data.lifetime.abyss}` : `${gateId}-${data.gatesCleared[gateId] ?? 0}-${data.player.name}`) || 1;
	const rng = mulberry32(seed);
	let gen = algo === "cellular" ? generateCellular(rng) : generateBsp(rng);
	if (gen.rooms.length < 3) gen = generateBsp(mulberry32(seed ^ 2654435769));
	if (!procedural && gate.waves.length > 0) {
		const need = Math.max(3, gate.waves.length + 1);
		if (gen.rooms.length > need) gen.rooms = gen.rooms.slice(0, need);
	}
	ensureConnected(gen.tiles, gen.rooms, rng);
	const rank = procedural ? data.player.rank : gate.rank;
	const waves = procedural ? enemyWaves(rng, gen.rooms, rank, gateId, true) : gate.waves.map((w) => ({ enemyIds: [...w.enemyIds] }));
	if (!procedural) {
		const combat = gen.rooms.filter((_, i) => i > 0);
		combat.forEach((r, i) => {
			r.kind = i === combat.length - 1 ? "boss" : i === combat.length - 2 && combat.length > 2 ? "elite" : "combat";
		});
	}
	paintSpecials(gen.tiles, gen.rooms);
	const flavor = algo === "cellular" ? "Cellular caverns. Largest chamber kept. Corridors carved to the boss." : "Binary space partition. Rooms in leaves, L-corridors, flood-checked.";
	return {
		seed,
		algo,
		w: W,
		h: H,
		tiles: gen.tiles,
		rooms: gen.rooms,
		waves,
		flavor,
		current: 0,
		scaled: procedural
	};
}
function algoLabel(algo) {
	return algo === "cellular" ? "Cellular automata" : "BSP chambers";
}
function currentObjectives(data) {
	const out = [];
	if (!data.flags.extractedOnce && (data.gatesCleared.station ?? 0) === 0) out.push({
		id: "first-gate",
		title: "Clear the Abandoned Station",
		hint: "Your first gate. Tap Enter. Skills are on the bottom row.",
		tab: "gates",
		ready: true
	});
	if ((data.gatesCleared.station ?? 0) > 0 && data.shadows.length === 0) out.push({
		id: "extract",
		title: "Extract a shadow",
		hint: "When a remnant kneels, choose Extract. Assign them to farm.",
		tab: "army",
		ready: true
	});
	if (data.shadows.some((s) => s.assignment === "idle") && data.shadows.length > 0) out.push({
		id: "deploy",
		title: "Deploy idle shadows",
		hint: "Send them to farm a gate or hold them in the party.",
		tab: "army",
		ready: true
	});
	if (data.player.unspent > 0) out.push({
		id: "stats",
		title: `Spend ${data.player.unspent} stat points`,
		hint: "STR hits harder. VIT lives longer. PER extracts more often.",
		tab: "system",
		ready: true
	});
	const nxt = canRankUp(data);
	if (nxt) out.push({
		id: "rank",
		title: `Promote to ${nxt}-Rank`,
		hint: "The System will rewrite your hunter tag.",
		tab: "sanctuary",
		ready: true
	});
	const unread = STORY.find((ch) => {
		if (data.story.read.includes(ch.id) && data.story.choices[ch.id]) return false;
		if (ch.requireFlag && !data.flags[ch.requireFlag]) return false;
		if (ch.requireRank && !rankAtLeast(data.player.rank, ch.requireRank)) return false;
		return ch.id !== "awakening" || !data.story.choices.awakening;
	});
	if (unread) out.push({
		id: "lore",
		title: `Read “${unread.title}”`,
		hint: "Lore choices grant small, permanent leans.",
		tab: "story"
	});
	const dailyLeft = data.quests.daily.filter((q) => !q.claimed);
	if (dailyLeft.length && out.length < 4) out.push({
		id: "daily",
		title: "Finish daily quests",
		hint: `${dailyLeft.length} still open. Claims pay gold and essence.`,
		tab: "system"
	});
	if (data.flags["cleared-station"] && (data.gatesCleared.abyss ?? 0) === 0 && data.resources.keys > 0) out.push({
		id: "abyss",
		title: "Descend the Daily Abyss",
		hint: "A seeded wound. Costs one key. Layout changes at dawn.",
		tab: "gates",
		ready: true
	});
	const locked = Object.values(GATES).find((g) => !g.procedural && rankAtLeast(data.player.rank, g.minRank) && (!g.storyFlag || data.flags[g.storyFlag]) && !data.gatesCleared[g.id]);
	if (locked && out.length < 4) out.push({
		id: "next-gate",
		title: `Clear ${locked.name}`,
		hint: locked.blurb,
		tab: "gates"
	});
	return out.slice(0, 4);
}
function achievementProgress(data) {
	const have = new Set(data.achievements);
	return ACHIEVEMENTS.map((def) => ({
		def,
		have: have.has(def.id)
	}));
}
function checkAchievements(data) {
	const have = new Set(data.achievements);
	const newly = [];
	for (const a of ACHIEVEMENTS) {
		if (have.has(a.id)) continue;
		if (a.test(data)) newly.push(a.id);
	}
	return newly;
}
function collection(data) {
	const owned = new Set(data.shadows.map((s) => s.defId));
	return {
		shadows: Object.values(SHADOWS).map((d) => ({
			def: d,
			have: owned.has(d.id)
		})),
		gates: Object.values(GATES).map((g) => ({
			def: g,
			have: (data.gatesCleared[g.id] ?? 0) > 0,
			n: data.gatesCleared[g.id] ?? 0
		}))
	};
}
var SAVE_KEY = "shadow-sovereign-v1";
function defaultSave() {
	return {
		version: 2,
		createdAt: Date.now(),
		lastTick: Date.now(),
		player: {
			name: "",
			origin: "weakest",
			rank: "E",
			level: 1,
			exp: 0,
			stats: {
				str: 5,
				agi: 5,
				vit: 5,
				int: 5,
				per: 5
			},
			unspent: 0,
			title: "E-Rank Hunter",
			job: "None"
		},
		resources: {
			gold: 40,
			crystals: 8,
			essence: 0,
			keys: 2
		},
		shadows: [],
		inventory: [{
			id: "start-weapon",
			defId: "broken-sword",
			level: 0,
			equipped: true
		}, {
			id: "start-armor",
			defId: "scrap-mail",
			level: 0,
			equipped: true
		}],
		skills: {},
		base: { levels: {
			well: 0,
			vault: 0,
			radar: 0,
			barracks: 0,
			forge: 0
		} },
		story: {
			introStep: 0,
			read: [],
			choices: {}
		},
		quests: {
			day: "",
			week: "",
			daily: [],
			weekly: [],
			main: []
		},
		farmBank: {
			gold: 0,
			crystals: 0,
			essence: 0,
			exp: 0,
			clears: 0
		},
		settings: {
			sfx: true,
			music: true,
			shake: true,
			haptics: true,
			reducedJuice: false,
			masterVol: .85,
			sfxVol: .85,
			musicVol: .7,
			combatSpeed: 1,
			autoExtract: false,
			damageNumbers: true,
			combatHelp: true
		},
		prestige: {
			count: 0,
			aura: false
		},
		flags: {},
		log: [],
		gatesCleared: {},
		potions: 3,
		achievements: [],
		lifetime: {
			clears: 0,
			extracts: 0,
			abyss: 0
		},
		seenHelp: false
	};
}
function migrate(raw) {
	const base = defaultSave();
	const s = {
		...base,
		...raw,
		version: 2
	};
	s.player = {
		...base.player,
		...raw.player,
		stats: {
			...base.player.stats,
			...raw.player?.stats
		}
	};
	s.resources = {
		...base.resources,
		...raw.resources
	};
	s.settings = {
		...base.settings,
		...raw.settings
	};
	s.prestige = {
		...base.prestige,
		...raw.prestige
	};
	s.base = { levels: {
		...base.base.levels,
		...raw.base?.levels
	} };
	s.story = {
		...base.story,
		...raw.story,
		choices: {
			...base.story.choices,
			...raw.story?.choices
		}
	};
	s.quests = {
		...base.quests,
		...raw.quests
	};
	s.farmBank = {
		...base.farmBank,
		...raw.farmBank
	};
	s.shadows = raw.shadows ?? [];
	s.inventory = raw.inventory ?? base.inventory;
	s.skills = raw.skills ?? {};
	s.flags = raw.flags ?? {};
	s.log = raw.log ?? [];
	s.gatesCleared = raw.gatesCleared ?? {};
	s.achievements = raw.achievements ?? [];
	s.lifetime = {
		...base.lifetime,
		...raw.lifetime
	};
	s.seenHelp = raw.seenHelp ?? false;
	if (typeof s.settings.masterVol !== "number") s.settings.masterVol = .85;
	if (typeof s.settings.sfxVol !== "number") s.settings.sfxVol = .85;
	if (typeof s.settings.musicVol !== "number") s.settings.musicVol = .7;
	if (typeof s.settings.combatSpeed !== "number") s.settings.combatSpeed = 1;
	if (typeof s.settings.autoExtract !== "boolean") s.settings.autoExtract = false;
	if (typeof s.settings.damageNumbers !== "boolean") s.settings.damageNumbers = true;
	if (typeof s.settings.combatHelp !== "boolean") s.settings.combatHelp = true;
	return s;
}
function loadSave() {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(SAVE_KEY);
		if (!raw) return null;
		return migrate(JSON.parse(raw));
	} catch {
		try {
			const bak = localStorage.getItem(`${SAVE_KEY}:bak`);
			if (!bak) return null;
			return migrate(JSON.parse(bak));
		} catch {
			return null;
		}
	}
}
function writeSave(data) {
	if (typeof window === "undefined") return;
	try {
		const prev = localStorage.getItem(SAVE_KEY);
		if (prev) localStorage.setItem(`${SAVE_KEY}:bak`, prev);
		localStorage.setItem(SAVE_KEY, JSON.stringify(data));
	} catch {}
}
function clearSave() {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(SAVE_KEY);
		localStorage.removeItem(`${SAVE_KEY}:bak`);
	} catch {}
}
function exportSave(data) {
	return JSON.stringify(data);
}
function importSave(json) {
	try {
		const parsed = JSON.parse(json);
		if (!parsed || typeof parsed !== "object") return null;
		return migrate(parsed);
	} catch {
		return null;
	}
}
var ctx = null;
var master = null;
var sfxGain = null;
var musicGain = null;
var analyser = null;
var unlocked = false;
var THEMES = {
	title: {
		name: "Player Detected",
		bpm: 56,
		pad: [36, 43],
		bass: [
			36,
			0,
			0,
			0,
			36,
			0,
			34,
			0,
			36,
			0,
			0,
			0,
			31,
			0,
			34,
			0
		],
		lead: [
			0,
			0,
			55,
			0,
			0,
			58,
			0,
			0,
			55,
			0,
			51,
			0,
			0,
			58,
			0,
			0
		]
	},
	hub: {
		name: "Quiet Dominion",
		bpm: 64,
		pad: [38, 45],
		bass: [
			38,
			0,
			0,
			45,
			0,
			0,
			43,
			0,
			38,
			0,
			41,
			0,
			0,
			45,
			0,
			0
		],
		lead: [
			62,
			0,
			0,
			65,
			0,
			67,
			0,
			65,
			62,
			0,
			58,
			0,
			0,
			65,
			0,
			0
		]
	},
	combat: {
		name: "Gate Pulse",
		bpm: 100,
		pad: [31, 38],
		bass: [
			31,
			0,
			31,
			31,
			34,
			0,
			31,
			0,
			31,
			31,
			0,
			38,
			34,
			0,
			31,
			0
		],
		lead: [
			55,
			0,
			58,
			55,
			0,
			62,
			58,
			0,
			55,
			53,
			0,
			58,
			0,
			62,
			0,
			58
		]
	},
	abyss: {
		name: "The Wound",
		bpm: 76,
		pad: [29, 36],
		bass: [
			29,
			0,
			29,
			0,
			32,
			0,
			28,
			0,
			29,
			29,
			0,
			24,
			0,
			32,
			0,
			0
		],
		lead: [
			0,
			53,
			0,
			56,
			0,
			0,
			51,
			0,
			53,
			0,
			48,
			0,
			0,
			56,
			0,
			51
		]
	}
};
var theme = "title";
var wantMusic = true;
var step = 0;
var nextNote = 0;
var timer = null;
var pads = [];
function ac() {
	if (typeof window === "undefined") return null;
	if (!ctx) {
		const C = window.AudioContext || window.webkitAudioContext;
		if (!C) return null;
		ctx = new C({ latencyHint: "interactive" });
		master = ctx.createGain();
		sfxGain = ctx.createGain();
		musicGain = ctx.createGain();
		analyser = ctx.createAnalyser();
		analyser.fftSize = 64;
		analyser.smoothingTimeConstant = .8;
		master.gain.value = .7;
		sfxGain.gain.value = .8;
		musicGain.gain.value = 1e-4;
		sfxGain.connect(master);
		musicGain.connect(analyser);
		analyser.connect(master);
		master.connect(ctx.destination);
	}
	return ctx;
}
function midi(n) {
	return 440 * Math.pow(2, (n - 69) / 12);
}
function curve(v) {
	const x = Math.max(0, Math.min(1, v));
	return x * x;
}
function unlockAudio() {
	const c = ac();
	if (!c) return;
	if (c.state === "suspended") c.resume();
	unlocked = true;
}
function setBuses(opts) {
	const c = ac();
	if (!c || !sfxGain || !musicGain || !master) return;
	const t = c.currentTime;
	master.gain.setTargetAtTime(curve(opts.masterVol ?? .85) * .9, t, .05);
	sfxGain.gain.setTargetAtTime(opts.sfx ? curve(opts.sfxVol ?? .85) * .9 : 0, t, .04);
	wantMusic = opts.music;
	const mv = opts.music ? curve(opts.musicVol ?? .7) * .32 : 0;
	musicGain.gain.setTargetAtTime(Math.max(1e-4, mv), t, .08);
	if (opts.music && unlocked) startSequencer();
	else stopSequencer();
}
function applySettingsAudio(s) {
	setBuses({
		sfx: s.sfx,
		music: s.music,
		masterVol: s.masterVol,
		sfxVol: s.sfxVol,
		musicVol: s.musicVol
	});
}
function envGain(duration, peak, dest) {
	const c = ac();
	if (!c || !dest) return null;
	const g = c.createGain();
	g.gain.setValueAtTime(1e-4, c.currentTime);
	g.gain.exponentialRampToValueAtTime(peak, c.currentTime + .018);
	g.gain.exponentialRampToValueAtTime(1e-4, c.currentTime + duration);
	g.connect(dest);
	return g;
}
function tone(freq, duration, type, peak = .12, detune = 0) {
	const c = ac();
	if (!c || !sfxGain || !unlocked) return;
	const o = c.createOscillator();
	o.type = type;
	o.frequency.value = freq;
	o.detune.value = detune;
	const g = envGain(duration, peak, sfxGain);
	if (!g) return;
	o.connect(g);
	o.start();
	o.stop(c.currentTime + duration + .02);
}
function noise(duration, peak = .08) {
	const c = ac();
	if (!c || !sfxGain || !unlocked) return;
	const n = Math.floor(c.sampleRate * duration);
	const buf = c.createBuffer(1, n, c.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
	const src = c.createBufferSource();
	src.buffer = buf;
	const filter = c.createBiquadFilter();
	filter.type = "bandpass";
	filter.frequency.value = 900 + Math.random() * 700;
	const g = envGain(duration, peak, sfxGain);
	if (!g) return;
	src.connect(filter);
	filter.connect(g);
	src.start();
}
function schedTone(dest, when, freq, dur, type, peak) {
	const c = ac();
	if (!c) return;
	const o = c.createOscillator();
	const g = c.createGain();
	o.type = type;
	o.frequency.value = freq;
	g.gain.setValueAtTime(1e-4, when);
	g.gain.exponentialRampToValueAtTime(peak, when + .02);
	g.gain.exponentialRampToValueAtTime(1e-4, when + dur);
	o.connect(g);
	g.connect(dest);
	o.start(when);
	o.stop(when + dur + .02);
}
function startPads() {
	const c = ac();
	if (!c || !musicGain) return;
	stopPads();
	const spec = THEMES[theme];
	for (const n of spec.pad) {
		const o = c.createOscillator();
		const g = c.createGain();
		o.type = "sine";
		o.frequency.value = midi(n);
		o.detune.value = (Math.random() - .5) * 8;
		g.gain.value = 1e-4;
		o.connect(g);
		g.connect(musicGain);
		o.start();
		g.gain.setTargetAtTime(.11, c.currentTime, .8);
		pads.push({
			osc: o,
			gain: g
		});
	}
}
function stopPads() {
	const c = ac();
	for (const p of pads) try {
		if (c) p.gain.gain.setTargetAtTime(1e-4, c.currentTime, .12);
		p.osc.stop((c?.currentTime ?? 0) + .4);
	} catch {}
	pads.length = 0;
}
function playStep(when, i) {
	if (!ac() || !musicGain) return;
	const spec = THEMES[theme];
	const bass = spec.bass[i % spec.bass.length];
	const lead = spec.lead[i % spec.lead.length];
	if (bass) {
		schedTone(musicGain, when, midi(bass), .28, "sine", .16);
		schedTone(musicGain, when, midi(bass) * 2, .12, "triangle", .04);
	}
	if (lead) schedTone(musicGain, when, midi(lead), .22, "triangle", .07);
}
function tickScheduler() {
	const c = ac();
	if (!c || !wantMusic || !unlocked) return;
	const stepDur = 60 / (THEMES[theme].bpm * 2);
	if (nextNote < c.currentTime) nextNote = c.currentTime;
	while (nextNote < c.currentTime + .18) {
		playStep(nextNote, step);
		nextNote += stepDur;
		step = (step + 1) % 16;
	}
}
function startSequencer() {
	if (timer != null) return;
	const c = ac();
	if (!c || !unlocked || !wantMusic) return;
	nextNote = c.currentTime + .05;
	step = 0;
	startPads();
	timer = window.setInterval(tickScheduler, 25);
}
function stopSequencer() {
	if (timer != null) {
		window.clearInterval(timer);
		timer = null;
	}
	stopPads();
}
function setMusicTheme(next) {
	if (theme === next) {
		if (wantMusic && unlocked && timer == null) startSequencer();
		return;
	}
	theme = next;
	if (!wantMusic || !unlocked) return;
	stopSequencer();
	startSequencer();
}
function musicInfo() {
	return {
		theme,
		name: THEMES[theme].name
	};
}
function musicLevels(out) {
	if (!analyser) {
		out.fill(0);
		return out;
	}
	analyser.getByteFrequencyData(out);
	return out;
}
function duckMusic(amount = .45, ms = 180) {
	const c = ac();
	if (!c || !musicGain || !wantMusic) return;
	const now = c.currentTime;
	const cur = musicGain.gain.value;
	musicGain.gain.cancelScheduledValues(now);
	musicGain.gain.setValueAtTime(cur, now);
	musicGain.gain.linearRampToValueAtTime(Math.max(1e-4, cur * amount), now + .03);
	musicGain.gain.linearRampToValueAtTime(cur, now + ms / 1e3);
}
function sfxUi() {
	tone(620 + Math.random() * 40, .05, "square", .04);
}
function sfxTab() {
	tone(480 + Math.random() * 30, .06, "triangle", .045);
}
function sfxHit(crit = false) {
	noise(.08, crit ? .14 : .07);
	tone(crit ? 220 : 140, .09, "sawtooth", crit ? .1 : .06, (Math.random() - .5) * 40);
	if (crit) duckMusic(.5, 140);
}
function sfxSkill(kind) {
	if (kind === "slash") {
		noise(.12, .1);
		tone(180, .16, "sawtooth", .09);
	} else if (kind === "bind") {
		tone(90, .28, "sine", .1);
		tone(240, .2, "triangle", .06);
	} else if (kind === "pulse") {
		tone(70, .35, "sine", .12);
		noise(.2, .1);
		duckMusic(.4, 220);
	} else if (kind === "step") {
		tone(520, .1, "sine", .07);
		tone(780, .12, "triangle", .04);
	} else if (kind === "potion") {
		tone(392, .12, "sine", .07);
		tone(523, .16, "triangle", .05);
	} else tone(300, .08, "square", .05);
}
function sfxRank() {
	[
		261,
		329,
		392,
		523,
		659,
		784
	].forEach((f, i) => {
		window.setTimeout(() => tone(f, .28, "sine", .1), i * 110);
	});
}
function sfxExtract() {
	tone(55, .6, "sine", .14);
	window.setTimeout(() => tone(110, .5, "triangle", .08), 120);
	window.setTimeout(() => {
		tone(440, .3, "sine", .07);
		tone(880, .4, "triangle", .05);
	}, 400);
}
function sfxWin() {
	[
		392,
		523,
		659
	].forEach((f, i) => {
		window.setTimeout(() => tone(f, .22, "triangle", .08), i * 100);
	});
}
function sfxLose() {
	tone(180, .3, "sine", .08);
	window.setTimeout(() => tone(110, .4, "triangle", .07), 160);
}
function sfxUnlock() {
	[
		392,
		494,
		587,
		784
	].forEach((f, i) => {
		window.setTimeout(() => tone(f, .2, "triangle", .07), i * 80);
	});
}
function sfxSynergy() {
	tone(110, .4, "sine", .1);
	window.setTimeout(() => tone(165, .35, "triangle", .07), 90);
	window.setTimeout(() => tone(330, .3, "sine", .05), 180);
}
function sfxWave() {
	tone(98, .25, "sine", .08);
	noise(.12, .05);
}
function resumeIfNeeded() {
	const c = ac();
	if (c && c.state === "suspended") c.resume();
}
var emptyFarm = () => ({
	gold: 0,
	crystals: 0,
	essence: 0,
	exp: 0,
	clears: 0
});
function snapshot(s) {
	return {
		version: s.version,
		createdAt: s.createdAt,
		lastTick: s.lastTick,
		player: s.player,
		resources: s.resources,
		shadows: s.shadows,
		inventory: s.inventory,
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
		seenHelp: s.seenHelp
	};
}
var persistTimer = null;
function schedulePersist(get) {
	if (typeof window === "undefined") return;
	if (persistTimer) window.clearTimeout(persistTimer);
	persistTimer = window.setTimeout(() => {
		const s = get();
		if (s.hydrated && s.player.name) writeSave(snapshot(s));
	}, 400);
}
function bumpQuest(list, id, n = 1) {
	return list.map((q) => q.id === id ? {
		...q,
		progress: q.progress + n
	} : q);
}
function grantNewAchievements(set, get) {
	const s = get();
	if (!s.player.name) return;
	const newly = checkAchievements(snapshot(s));
	if (!newly.length) return;
	set({ achievements: [...s.achievements, ...newly] });
	if (newly.length === 1) {
		const def = ACHIEVEMENTS.find((a) => a.id === newly[0]);
		if (def) get().pushToast(`Unlocked: ${def.name}`, "rank");
	} else get().pushToast(`${newly.length} seals unlocked.`, "rank");
	sfxUnlock();
}
function freshDailies() {
	return [
		{
			id: "login",
			progress: 1,
			claimed: false
		},
		{
			id: "gates",
			progress: 0,
			claimed: false
		},
		{
			id: "extract",
			progress: 0,
			claimed: false
		},
		{
			id: "stats",
			progress: 0,
			claimed: false
		}
	];
}
function freshWeeklies() {
	return [{
		id: "clears",
		progress: 0,
		claimed: false
	}, {
		id: "essence",
		progress: 0,
		claimed: false
	}];
}
function ensureQuests(s) {
	const day = dailyKey();
	const week = weekKey();
	let quests = s.quests;
	if (quests.day !== day) quests = {
		...quests,
		day,
		daily: freshDailies()
	};
	if (quests.week !== week) quests = {
		...quests,
		week,
		weekly: freshWeeklies()
	};
	return {
		...s,
		quests
	};
}
function grantExp(s, amount) {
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
		s: {
			...s,
			player: {
				...s.player,
				exp,
				level,
				unspent
			}
		},
		levels
	};
}
function grantShadowXp(shadows, dt, barracks) {
	return shadows.map((sh) => {
		if (sh.assignment !== "farm" && sh.assignment !== "party") return sh;
		let exp = sh.exp + dt * (3 + barracks * .8);
		let level = sh.level;
		while (exp >= shadowXpToNext(level) && level < 80) {
			exp -= shadowXpToNext(level);
			level += 1;
		}
		return {
			...sh,
			exp,
			level
		};
	});
}
function simulateIdle(data, dt) {
	const der = derivePlayer(data);
	const farmGates = new Set(data.shadows.filter((s) => s.assignment === "farm" && s.farmGateId).map((s) => s.farmGateId));
	const report = {
		seconds: dt,
		gold: 0,
		crystals: 0,
		essence: 0,
		exp: 0,
		clears: 0,
		capped: dt >= der.offlineHours * 3600 - 1
	};
	let gold = 0;
	let crystals = (data.base.levels.well ?? 0) * .015 * dt;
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
		gold += gate.rewards.gold * n * .85;
		crystals += gate.rewards.crystals * n * .7;
		essence += gate.rewards.essence * n * .55;
		exp += gate.rewards.exp * n * .45;
		clears += whole;
		if (frac > 0 && whole === 0) {
			gold += gate.rewards.gold * frac * .85;
			crystals += gate.rewards.crystals * frac * .7;
			essence += gate.rewards.essence * frac * .55;
			exp += gate.rewards.exp * frac * .45;
		}
	}
	report.gold = Math.round(gold);
	report.crystals = Math.round(crystals);
	report.essence = Math.round(essence);
	report.exp = Math.round(exp);
	report.clears = clears;
	let next = {
		...data,
		resources: {
			...data.resources,
			gold: data.resources.gold + report.gold,
			crystals: data.resources.crystals + report.crystals,
			essence: data.resources.essence + report.essence
		},
		farmBank: {
			gold: data.farmBank.gold + report.gold,
			crystals: data.farmBank.crystals + report.crystals,
			essence: data.farmBank.essence + report.essence,
			exp: data.farmBank.exp + report.exp,
			clears: data.farmBank.clears + report.clears
		},
		shadows: grantShadowXp(data.shadows, dt, data.base.levels.barracks ?? 0),
		quests: {
			...data.quests,
			daily: bumpQuest(data.quests.daily, "gates", report.clears),
			weekly: bumpQuest(data.quests.weekly, "clears", report.clears)
		}
	};
	next = grantExp(next, report.exp).s;
	return {
		data: next,
		report
	};
}
function applyDrop(data, gateId) {
	const gate = GATES[gateId];
	if (!gate || gate.dropIds.length === 0) return data;
	if (Math.random() > .35) return data;
	const defId = gate.dropIds[Math.floor(Math.random() * gate.dropIds.length)];
	const def = ITEMS[defId];
	if (!def) return data;
	if (data.inventory.some((i) => i.defId === defId)) return data;
	return {
		...data,
		inventory: [...data.inventory, {
			id: uid("it"),
			defId,
			level: 0,
			equipped: false
		}],
		log: [{
			id: uid("lg"),
			t: Date.now(),
			text: `Acquired ${def.name}.`,
			kind: "loot"
		}, ...data.log].slice(0, 40)
	};
}
var blank = defaultSave();
var useGame = create((set, get) => ({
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
	hydrate: () => {
		const loaded = loadSave();
		if (!loaded || !loaded.player.name) {
			set({
				hydrated: true,
				hasSave: Boolean(loaded?.player.name),
				screen: "title"
			});
			return;
		}
		let data = ensureQuests(loaded);
		const now = Date.now();
		const dt = Math.max(0, (now - data.lastTick) / 1e3);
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
				pendingOffline: report
			});
		} else {
			if (sim > 1) {
				const { data: next } = simulateIdle(data, sim);
				data = next;
			}
			set({
				...data,
				lastTick: now,
				hydrated: true,
				hasSave: true,
				screen: "main"
			});
		}
		queueMicrotask(() => grantNewAchievements(set, get));
	},
	tick: (now) => {
		const s = get();
		if (!s.hydrated || !s.player.name || s.screen === "title" || s.screen === "create" || s.screen === "intro") return;
		if (s.pendingOffline) return;
		const dt = Math.max(0, (now - s.lastTick) / 1e3);
		if (dt < .25) return;
		const { data } = simulateIdle(snapshot(s), Math.min(dt, 2.5));
		set({
			...data,
			lastTick: now,
			levelFlash: s.levelFlash
		});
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
		d.quests = {
			day: dailyKey(),
			week: weekKey(),
			daily: freshDailies(),
			weekly: freshWeeklies(),
			main: []
		};
		d.log = [{
			id: uid("lg"),
			t: Date.now(),
			text: "The Player System has awakened.",
			kind: "system"
		}];
		set({
			...d,
			hydrated: true,
			hasSave: true,
			screen: "intro",
			tab: "sanctuary",
			combat: null,
			pendingOffline: null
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
			toasts: []
		});
	},
	advanceIntro: () => {
		const s = get();
		const next = s.story.introStep + 1;
		if (next >= 4) {
			set({
				screen: "main",
				tab: "gates",
				story: {
					...s.story,
					introStep: next,
					read: ["awakening"]
				},
				flags: {
					...s.flags,
					tutorialGate: true
				}
			});
			get().pushToast("A gate has opened. Enter it.", "system");
		} else set({ story: {
			...s.story,
			introStep: next
		} });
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
				stats: {
					...s.player.stats,
					[id]: s.player.stats[id] + 1
				}
			},
			quests: {
				...s.quests,
				daily: bumpQuest(s.quests.daily, "stats")
			}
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
			skills: {
				...s.skills,
				[id]: lv + 1
			},
			resources: {
				...s.resources,
				essence: s.resources.essence - cost.essence,
				crystals: s.resources.crystals - cost.crystals
			}
		});
		get().pushToast(`${def.name} advanced.`, "system");
		grantNewAchievements(set, get);
		schedulePersist(get);
	},
	assignShadow: (id, assignment, gateId = null) => {
		const s = get();
		const der = derivePlayer(s);
		if (!s.shadows.find((x) => x.id === id)) return;
		if (assignment === "party") {
			if (s.shadows.filter((x) => x.assignment === "party" && x.id !== id).length >= der.partyCap) {
				get().pushToast("Party is full.", "system");
				return;
			}
		}
		if (assignment === "farm") {
			const used = new Set(s.shadows.filter((x) => x.assignment === "farm" && x.farmGateId && x.id !== id).map((x) => x.farmGateId));
			const gid = gateId ?? [...used][0] ?? "nest";
			const slots = used.has(gid) ? used.size : used.size + 1;
			if (!used.has(gid) && slots > der.farmSlots) {
				get().pushToast("No free farm slots. Upgrade Legion or Radar.", "system");
				return;
			}
			set({ shadows: s.shadows.map((x) => x.id === id ? {
				...x,
				assignment: "farm",
				farmGateId: gid
			} : x) });
			schedulePersist(get);
			return;
		}
		set({ shadows: s.shadows.map((x) => x.id === id ? {
			...x,
			assignment,
			farmGateId: null
		} : x) });
		schedulePersist(get);
	},
	deployFarm: () => {
		const s = get();
		const unlocked = GATE_LIST.filter((g) => rankAtLeast(s.player.rank, g.minRank) && (!g.storyFlag || s.flags[g.storyFlag])).sort((a, b) => rankIndex(a.rank) - rankIndex(b.rank));
		const target = unlocked[unlocked.length - 1] ?? unlocked[0];
		if (!target) return;
		if (s.shadows.filter((sh) => sh.assignment !== "party").length === 0) {
			get().pushToast("No free shadows to deploy.", "system");
			return;
		}
		let farmed = 0;
		set({ shadows: s.shadows.map((sh) => {
			if (sh.assignment === "party" || sh.assignment === "guard") return sh;
			if (farmed >= 12) return sh;
			farmed += 1;
			return {
				...sh,
				assignment: "farm",
				farmGateId: target.id
			};
		}) });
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
		set({
			...grantExp(s, 0).s,
			farmBank: emptyFarm()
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
		const resources = gate.keyCost ? {
			...s.resources,
			keys: s.resources.keys - gate.keyCost
		} : s.resources;
		const data = {
			...snapshot(s),
			resources
		};
		const combat = startCombat(data, gateId, generateDungeon(gateId, data));
		if (!s.flags.extractedOnce) combat.extractOffer = null;
		const syn = partySynergies(data);
		set({
			screen: "combat",
			combat,
			resources,
			flags: {
				...s.flags,
				tutorialExtract: gateId === "station" && !s.flags.extractedOnce,
				synergyOnce: s.flags.synergyOnce || syn.length > 0
			}
		});
	},
	combatTick: (dt, input) => {
		const s = get();
		if (!s.combat || s.combat.result !== "ongoing") return;
		const speed = Math.max(1, Math.min(2, s.settings.combatSpeed || 1));
		set({ combat: { ...stepCombat(s.combat, snapshot(s), dt * speed, input) } });
	},
	setCombatAuto: (auto) => {
		const s = get();
		if (!s.combat) return;
		set({ combat: {
			...s.combat,
			auto
		} });
	},
	finishCombat: () => {
		const s = get();
		const c = s.combat;
		if (!c) return;
		if (c.result === "victory") {
			let data = snapshot(s);
			data.resources = {
				...data.resources,
				gold: data.resources.gold + c.rewards.gold,
				crystals: data.resources.crystals + c.rewards.crystals,
				essence: data.resources.essence + c.rewards.essence
			};
			data.gatesCleared = {
				...data.gatesCleared,
				[c.gateId]: (data.gatesCleared[c.gateId] ?? 0) + 1
			};
			data.flags = {
				...data.flags,
				[`cleared-${c.gateId}`]: true,
				tutorialGate: false
			};
			data.quests = {
				...data.quests,
				daily: bumpQuest(data.quests.daily, "gates"),
				weekly: bumpQuest(data.quests.weekly, "clears")
			};
			data.potions = 3;
			data.lifetime = {
				...data.lifetime,
				clears: data.lifetime.clears + 1,
				abyss: data.lifetime.abyss + (c.gateId === "abyss" ? 1 : 0)
			};
			if (c.synergyIds.length) data.flags.synergyOnce = true;
			data.log = [{
				id: uid("lg"),
				t: Date.now(),
				text: `${GATES[c.gateId].name} cleared.`,
				kind: "combat"
			}, ...data.log].slice(0, 40);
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
				potions: 3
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
				resources: {
					...s.resources,
					keys: refund
				}
			});
			get().pushToast("You withdrew. No penalty — try again when ready.", "system");
		}
		schedulePersist(get);
	},
	retreatCombat: () => {
		const s = get();
		const gate = s.combat ? GATES[s.combat.gateId] : null;
		const keys = gate?.keyCost ? s.resources.keys + gate.keyCost : s.resources.keys;
		set({
			screen: "main",
			combat: null,
			resources: {
				...s.resources,
				keys
			}
		});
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
				resources: {
					...s.resources,
					essence: s.resources.essence + 18
				}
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
		const inst = {
			id: uid("sh"),
			defId: p.defId,
			level: 1,
			exp: 0,
			stars: 0,
			assignment: "idle",
			farmGateId: null
		};
		set({
			pendingExtract: null,
			shadows: [...s.shadows, inst],
			flags: {
				...s.flags,
				extractedOnce: true,
				tutorialExtract: false
			},
			resources: {
				...s.resources,
				essence: s.resources.essence + 10
			},
			lifetime: {
				...s.lifetime,
				extracts: s.lifetime.extracts + 1
			},
			quests: {
				...s.quests,
				daily: bumpQuest(s.quests.daily, "extract")
			},
			log: [{
				id: uid("lg"),
				t: Date.now(),
				text: `Shadow extracted: ${def.name}.`,
				kind: "system"
			}, ...s.log].slice(0, 40)
		});
		get().pushToast(`${def.name} kneels. Assign them to farm.`, "rank");
		grantNewAchievements(set, get);
		schedulePersist(get);
	},
	skipExtract: () => {
		const s = get();
		set({
			pendingExtract: null,
			resources: {
				...s.resources,
				essence: s.resources.essence + 6
			}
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
			shadows: s.shadows.map((x) => x.id === id ? {
				...x,
				stars: x.stars + 1
			} : x),
			resources: {
				...s.resources,
				essence: s.resources.essence - cost.essence,
				gold: s.resources.gold - cost.gold
			}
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
			base: { levels: {
				...s.base.levels,
				[id]: lv + 1
			} },
			resources: {
				...s.resources,
				gold: s.resources.gold - cost.gold,
				crystals: s.resources.crystals - cost.crystals
			}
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
		set({ inventory: s.inventory.map((i) => {
			const d = ITEMS[i.defId];
			if (i.id === id) return {
				...i,
				equipped: true
			};
			if (d.slot === def.slot) return {
				...i,
				equipped: false
			};
			return i;
		}) });
		schedulePersist(get);
	},
	upgradeItem: (id) => {
		const s = get();
		const item = s.inventory.find((i) => i.id === id);
		if (!item || item.level >= 8) return;
		const cost = forgeCost(item.level, s);
		if (s.resources.gold < cost.gold || s.resources.crystals < cost.crystals) return;
		set({
			inventory: s.inventory.map((i) => i.id === id ? {
				...i,
				level: i.level + 1
			} : i),
			resources: {
				...s.resources,
				gold: s.resources.gold - cost.gold,
				crystals: s.resources.crystals - cost.crystals
			}
		});
		grantNewAchievements(set, get);
		schedulePersist(get);
	},
	claimOffline: () => set({ pendingOffline: null }),
	tryRankUp: () => {
		const s = get();
		const nxt = canRankUp(s);
		if (!nxt) return;
		const titles = {
			D: "D-Rank Hunter",
			C: "C-Rank Hunter",
			B: "B-Rank Hunter",
			A: "A-Rank Hunter",
			S: "S-Rank Hunter",
			National: "National Hunter",
			Monarch: "Shadow Monarch"
		};
		set({
			player: {
				...s.player,
				rank: nxt,
				title: titles[nxt] ?? nxt
			},
			pendingRank: nxt,
			flags: {
				...s.flags,
				[`rank-${nxt}`]: true
			},
			resources: {
				...s.resources,
				keys: s.resources.keys + 1
			},
			log: [{
				id: uid("lg"),
				t: Date.now(),
				text: `Rank promoted: ${nxt}.`,
				kind: "system"
			}, ...s.log].slice(0, 40)
		});
		get().pushToast(`Rank promoted to ${nxt}.`, "rank");
		grantNewAchievements(set, get);
		schedulePersist(get);
	},
	dismissRank: () => set({
		pendingRank: null,
		levelFlash: 0
	}),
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
		if (id === "job") job = choiceId === "shadowmancer" ? "Shadowmancer" : choiceId === "duelist" ? "Duelist" : "Marshal";
		if (id === "choir" && choiceId === "title") title = "Grave Listener";
		if (id === "association" && choiceId === "low") flags.quietFarm = true;
		if (id === "nave" && choiceId === "quiet") flags.quietReports = true;
		set({
			story: {
				...s.story,
				read: s.story.read.includes(id) ? s.story.read : [...s.story.read, id],
				choices: {
					...s.story.choices,
					[id]: choiceId
				}
			},
			player: {
				...s.player,
				job,
				title
			},
			flags,
			resources: grant ? {
				...s.resources,
				gold: s.resources.gold + (grant.gold ?? 0),
				crystals: s.resources.crystals + (grant.crystals ?? 0),
				essence: s.resources.essence + (grant.essence ?? 0),
				keys: s.resources.keys + (grant.keys ?? 0)
			} : s.resources
		});
		if (choice?.result) get().pushToast(choice.result, "system");
		grantNewAchievements(set, get);
		schedulePersist(get);
	},
	claimDaily: (id) => {
		const s = get();
		const q = s.quests.daily.find((x) => x.id === id);
		const w = s.quests.weekly.find((x) => x.id === id);
		if (q && !q.claimed && q.progress >= ({
			login: 1,
			gates: 3,
			extract: 1,
			stats: 3,
			clears: 15,
			essence: 1
		}[id] ?? 1)) {
			set({
				quests: {
					...s.quests,
					daily: s.quests.daily.map((x) => x.id === id ? {
						...x,
						claimed: true
					} : x)
				},
				resources: {
					...s.resources,
					gold: s.resources.gold + 60,
					crystals: s.resources.crystals + 8,
					essence: s.resources.essence + 6,
					keys: s.resources.keys + (id === "login" ? 1 : 0)
				}
			});
			get().pushToast("Daily quest claimed.", "loot");
		} else if (w && !w.claimed) {
			const need = id === "clears" ? 15 : 200;
			if ((id === "clears" ? w.progress : s.resources.essence) >= need) {
				set({
					quests: {
						...s.quests,
						weekly: s.quests.weekly.map((x) => x.id === id ? {
							...x,
							claimed: true
						} : x)
					},
					resources: {
						...s.resources,
						gold: s.resources.gold + 400,
						crystals: s.resources.crystals + 40,
						essence: s.resources.essence + 30
					}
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
			prestige: {
				count: s.prestige.count + 1,
				aura: true
			},
			player: {
				...s.player,
				rank: "D",
				level: 10,
				exp: 0,
				unspent: s.player.unspent,
				title: "Reclaimed Sovereign"
			},
			pendingRank: "Reclaim"
		});
		get().pushToast("The throne is yours again. Permanent power remains.", "rank");
		schedulePersist(get);
	},
	patchSettings: (p) => {
		set({ settings: {
			...get().settings,
			...p
		} });
		schedulePersist(get);
	},
	dismissHelp: () => {
		set({
			seenHelp: true,
			settings: {
				...get().settings,
				combatHelp: false
			}
		});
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
			toasts: []
		});
		writeSave(parsed);
		get().pushToast("Save imported.", "system");
		return true;
	},
	pushToast: (text, kind = "system") => {
		const t = {
			id: uid("t"),
			text,
			kind
		};
		set((st) => ({ toasts: [...st.toasts.slice(-4), t] }));
		if (typeof window !== "undefined") window.setTimeout(() => {
			set((st) => ({ toasts: st.toasts.filter((x) => x.id !== t.id) }));
		}, 3200);
	}
}));
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium select-none transition-[transform,background-color,opacity,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-fg text-bg hover:bg-fg/90",
			accent: "bg-accent text-bg hover:bg-accent/90",
			gold: "bg-gold text-bg hover:bg-gold/90",
			shadow: "bg-shadow text-fg hover:bg-shadow/90",
			outline: "border border-border bg-transparent text-fg hover:bg-raised",
			ghost: "text-fg hover:bg-raised",
			danger: "bg-danger text-fg hover:bg-danger/90",
			system: "border border-accent/40 bg-accent/10 text-accent hover:bg-accent/20"
		},
		size: {
			sm: "h-9 rounded-md px-3 text-sm",
			md: "h-11 rounded-lg px-4 text-sm",
			lg: "h-12 rounded-xl px-5 text-base",
			icon: "size-11 rounded-lg"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "md"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
var RANK_TONE = {
	E: "text-muted border-border",
	D: "text-accent border-accent/40",
	C: "text-accent border-accent/50",
	B: "text-gold border-gold/40",
	A: "text-gold border-gold/55",
	S: "text-shadow border-shadow/50",
	National: "text-gold border-gold/60",
	Monarch: "text-shadow border-shadow/70"
};
function RankBadge({ rank, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-md border px-2 py-0.5 font-display text-[11px] tracking-[0.14em] uppercase", RANK_TONE[rank], className),
		children: rank === "Monarch" ? "Monarch" : rank === "National" ? "National" : `${rank}-Rank`
	});
}
function Bar({ value, max, color, className }) {
	const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, value / max * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("h-1.5 overflow-hidden rounded-full bg-inset", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full transition-[width] duration-200 ease-out", color),
			style: { width: `${pct}%` }
		})
	});
}
function Panel({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("panel p-4", className),
		children
	});
}
function MusicBars({ className }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const buf = /* @__PURE__ */ new Uint8Array(32);
		let raf = 0;
		const tick = () => {
			musicLevels(buf);
			const el = ref.current;
			if (el) {
				const kids = el.children;
				for (let i = 0; i < kids.length; i++) {
					const v = buf[i * 3] ?? 0;
					kids[i].style.transform = `scaleY(${.22 + v / 220})`;
				}
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("flex h-6 items-end gap-0.5", className),
		"aria-hidden": true,
		children: Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-full w-1 origin-bottom rounded-full bg-accent/80" }, i))
	});
}
function TitleScreen() {
	const hasSave = useGame((s) => s.hasSave);
	const player = useGame((s) => s.player);
	const continueGame = useGame((s) => s.continueGame);
	const setScreen = (screen) => useGame.setState({ screen });
	const go = (fn) => {
		unlockAudio();
		sfxUi();
		fn();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-dvh overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/art/title.jpg",
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover object-center"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "vignette absolute inset-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 opacity-40",
				"aria-hidden": true,
				children: Array.from({ length: 12 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mote absolute size-1 rounded-full bg-accent",
					style: {
						left: `${8 + i * 7 % 84}%`,
						top: `${12 + i * 11 % 70}%`,
						animationDelay: `${i * .4}s`
					}
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex min-h-dvh flex-col justify-end px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 sm:justify-center sm:px-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-lg animate-pop",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 font-display text-[11px] tracking-[0.38em] text-accent uppercase",
							children: "Player System online"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-4xl leading-[1.05] tracking-[-0.03em] text-fg sm:text-5xl",
							children: [
								"Shadow",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Sovereign"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-sm text-sm leading-relaxed text-muted",
							children: "Idle ascension. Command a shadow army. Become something the Association cannot rank."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicBars, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] tracking-[0.2em] text-muted uppercase",
								children: musicInfo().name
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 flex flex-col gap-3 sm:flex-row",
							children: hasSave && player.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "accent",
								size: "lg",
								className: "flex-1",
								onClick: () => go(continueGame),
								children: ["Continue as ", player.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "lg",
								onClick: () => go(() => setScreen("create")),
								children: "New hunter"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "accent",
								size: "lg",
								className: "sm:min-w-48",
								onClick: () => go(() => setScreen("create")),
								children: "Awaken"
							})
						})
					]
				})
			})
		]
	});
}
function CreateHunter() {
	const createHunter = useGame((s) => s.createHunter);
	const [name, setName] = (0, import_react.useState)("");
	const [origin, setOrigin] = (0, import_react.useState)("weakest");
	const valid = name.trim().length >= 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh max-w-lg flex-col px-5 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "self-start text-sm text-muted hover:text-fg",
				onClick: () => useGame.setState({ screen: "title" }),
				children: "Back"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 font-display text-[11px] tracking-[0.32em] text-accent uppercase",
				children: "Registration"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl tracking-[-0.03em]",
				children: "Name the hunter"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "The Association will file this. The System will not care."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "mt-8 text-xs font-medium tracking-wide text-muted uppercase",
				children: "Hunter name"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: name,
				onChange: (e) => setName(e.target.value.slice(0, 18)),
				placeholder: "Your name",
				autoComplete: "off",
				className: "mt-2 h-12 rounded-xl border border-border bg-raised px-4 text-base text-fg placeholder:text-faint focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/30"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-xs font-medium tracking-wide text-muted uppercase",
				children: "Origin"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3",
				children: ORIGINS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						sfxUi();
						setOrigin(o.id);
					},
					className: cn("rounded-2xl border p-4 text-left transition-colors", origin === o.id ? "border-accent/50 bg-accent/10" : "border-border bg-surface hover:border-border-strong"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg",
							children: o.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: o.tag
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: o.desc
					})]
				}, o.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "accent",
				size: "lg",
				className: "mt-10",
				disabled: !valid,
				onClick: () => {
					sfxUi();
					createHunter(name, origin);
				},
				children: "Confirm awakening"
			})
		]
	});
}
function IntroSequence() {
	const step = useGame((s) => s.story.introStep);
	const name = useGame((s) => s.player.name);
	const advanceIntro = useGame((s) => s.advanceIntro);
	const page = INTRO_PAGES[Math.min(step, INTRO_PAGES.length - 1)];
	const [shown, setShown] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setShown("");
		const full = page.body.replace("Hunter", name || "Hunter");
		let i = 0;
		const id = window.setInterval(() => {
			i += 1;
			setShown(full.slice(0, i));
			if (i >= full.length) window.clearInterval(id);
		}, 16);
		return () => window.clearInterval(id);
	}, [page, name]);
	const done = shown.length >= page.body.replace("Hunter", name || "Hunter").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh max-w-lg flex-col justify-between px-6 py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-[11px] tracking-[0.4em] text-accent uppercase",
			children: page.kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: `mt-8 whitespace-pre-wrap font-sans text-lg leading-relaxed text-fg ${done ? "" : "sys-cursor"}`,
			children: shown
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "accent",
				size: "lg",
				className: "flex-1",
				onClick: () => {
					sfxUi();
					advanceIntro();
				},
				children: step >= 3 ? "Enter the gate" : "Continue"
			})
		})]
	});
}
function SanctuaryScreen({ derived }) {
	const player = useGame((s) => s.player);
	const shadows = useGame((s) => s.shadows);
	const farmBank = useGame((s) => s.farmBank);
	const base = useGame((s) => s.base);
	const resources = useGame((s) => s.resources);
	const flags = useGame((s) => s.flags);
	const deployFarm = useGame((s) => s.deployFarm);
	const claimFarm = useGame((s) => s.claimFarm);
	const setTab = useGame((s) => s.setTab);
	const tryRankUp = useGame((s) => s.tryRankUp);
	const upgradeBase = useGame((s) => s.upgradeBase);
	const reclaimThrone = useGame((s) => s.reclaimThrone);
	const rank = useGame((s) => canRankUp(s));
	const farmed = shadows.filter((s) => s.assignment === "farm");
	const farmGate = farmed[0]?.farmGateId ? GATES[farmed[0].farmGateId] : null;
	const farmGateId = farmed[0]?.farmGateId ?? null;
	const dps = useGame((s) => farmGateId ? armyFarmDps(s, farmGateId) : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-[28px] border border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/art/sanctuary.jpg",
						alt: "",
						className: "h-48 w-full object-cover sm:h-56"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-x-0 bottom-0 flex items-end gap-3 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/art/hero.jpg",
							alt: "",
							className: "size-16 rounded-2xl object-cover ring-1 ring-accent/40 sm:size-20"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl leading-tight",
							children: player.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted",
							children: [
								"Shadows ",
								shadows.length,
								"/",
								derived.shadowCap,
								" · Party ",
								derived.partyCap,
								" · Farm ",
								derived.farmSlots
							]
						})] })]
					})
				]
			}),
			rank && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "border-gold/40 bg-gold/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-gold",
						children: "Rank promotion ready"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"The System will rewrite your tag to ",
							rank,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "gold",
						className: "mt-3",
						onClick: () => {
							sfxUi();
							tryRankUp();
						},
						children: "Promote"
					})
				]
			}),
			flags.tutorialGate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "border-accent/40 bg-accent/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-accent",
						children: "Daily Quest"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Clear the Abandoned Station. The gate is waiting."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "accent",
						className: "mt-3",
						onClick: () => setTab("gates"),
						children: "Open gates"
					})
				]
			}),
			flags["cleared-station"] && !flags.tutorialGate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "border-shadow/30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-shadow",
						children: "Daily Abyss"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"A seeded wound. Costs one key. You have ",
							resources.keys,
							". Layout rewrites at dawn."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "shadow",
						className: "mt-3",
						onClick: () => setTab("gates"),
						children: "Descend"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg",
						children: "Shadow farm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: farmGate ? `${farmed.length} deployed · ${farmGate.name} · ${fmt(dps)} dps` : "No shadows farming. Deploy them."
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-4 gap-2 text-center text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yield, {
							k: "Gold",
							v: fmt(farmBank.gold)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yield, {
							k: "Crystal",
							v: fmt(farmBank.crystals)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yield, {
							k: "Essence",
							v: fmt(farmBank.essence)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yield, {
							k: "Clears",
							v: fmt(farmBank.clears)
						})
					]
				}),
				farmed.length > 0 && farmGate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex -space-x-2",
					children: farmed.slice(0, 8).map((sh) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: SHADOWS[sh.defId]?.art,
						alt: SHADOWS[sh.defId]?.name,
						className: "size-9 rounded-full object-cover ring-2 ring-bg"
					}, sh.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "shadow",
						onClick: () => {
							sfxUi();
							deployFarm();
						},
						children: "Send to farm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => {
							sfxUi();
							claimFarm();
						},
						children: "Claim all"
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg",
				children: "Sanctuary works"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-2",
				children: Object.values(BASE_UPGRADES).map((b) => {
					const lv = base.levels[b.id] ?? 0;
					const cost = baseCost(b.id, lv + 1);
					const maxed = lv >= b.max;
					const can = !maxed && resources.gold >= cost.gold && resources.crystals >= cost.crystals;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-border bg-surface p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: b.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted tabular",
									children: [
										lv,
										"/",
										b.max
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: b.desc
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: !can,
							onClick: () => {
								sfxUi();
								upgradeBase(b.id);
							},
							children: maxed ? "Max" : `${fmt(cost.gold)}g`
						})]
					}, b.id);
				})
			})] }),
			(player.rank === "Monarch" || flags["cleared-vestige"]) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "border-shadow/40",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-shadow",
						children: "Reclaim the Throne"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Soft prestige. Keep shadows, skills, and a permanent multiplier. Rank returns to D."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "shadow",
						className: "mt-3",
						onClick: reclaimThrone,
						children: "Reclaim"
					})
				]
			})
		]
	});
}
function Yield({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-inset px-2 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] tracking-wide text-muted uppercase",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 font-medium tabular",
			children: v
		})]
	});
}
function DungeonMap({ dungeon, compact, className }) {
	const current = dungeon.rooms[dungeon.current];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("overflow-hidden rounded-xl border border-border bg-inset", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid",
			style: {
				gridTemplateColumns: `repeat(${dungeon.w}, minmax(0, 1fr))`,
				aspectRatio: `${dungeon.w} / ${dungeon.h}`
			},
			children: dungeon.tiles.map((t, i) => {
				const x = i % dungeon.w;
				const y = Math.floor(i / dungeon.w);
				const here = current && x >= current.x && y >= current.y && x < current.x + current.w && y < current.y + current.h;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("block min-h-[3px]", t === 0 && "bg-transparent", t === 1 && "bg-accent/25", t === 2 && "bg-accent/45", t === 3 && "bg-hp", t === 4 && "bg-danger", t === 5 && "bg-gold", here && t !== 0 && "brightness-150 ring-1 ring-accent/80") }, i);
			})
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "px-3 py-2 text-[10px] tracking-wide text-muted uppercase",
			children: [
				algoLabel(dungeon.algo),
				" · seed ",
				dungeon.seed.toString(16).slice(0, 6)
			]
		})]
	});
}
function GatesScreen() {
	const player = useGame((s) => s.player);
	const flags = useGame((s) => s.flags);
	const shadows = useGame((s) => s.shadows);
	const cleared = useGame((s) => s.gatesCleared);
	const keys = useGame((s) => s.resources.keys);
	const lifetime = useGame((s) => s.lifetime);
	const enterGate = useGame((s) => s.enterGate);
	const assignShadow = useGame((s) => s.assignShadow);
	const save = useGame.getState();
	const abyssMap = (0, import_react.useMemo)(() => {
		if (!flags["cleared-station"]) return null;
		try {
			return generateDungeon("abyss", save);
		} catch {
			return null;
		}
	}, [
		player.name,
		flags["cleared-station"],
		lifetime.abyss,
		dailyKey()
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "Gates"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "Enter high-value gates yourself. Let shadows grind the rest. Abyss layouts are generated from a daily seed."
		})] }), GATE_LIST.map((g) => {
			const lockedRank = !rankAtLeast(player.rank, g.minRank);
			const lockedStory = Boolean(g.storyFlag && !flags[g.storyFlag]);
			const locked = lockedRank || lockedStory;
			const farmers = shadows.filter((s) => s.assignment === "farm" && s.farmGateId === g.id);
			const dps = farmers.length ? armyFarmDps(save, g.id) : 0;
			const eta = dps > 0 ? Math.max(1, g.idleHp / dps) : 0;
			const algo = g.algo ?? (g.id === "nest" || g.id === "frost" || g.id === "library" ? "cellular" : "bsp");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "overflow-hidden rounded-[24px] border border-border bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-32 sm:h-36",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: g.art,
							alt: "",
							className: "h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-surface to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-3 left-3 flex flex-col items-start gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankBadge, { rank: g.rank }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md border border-border bg-bg/80 px-2 py-0.5 font-display text-[10px] tracking-wide text-muted uppercase",
								children: algoLabel(algo)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "absolute right-3 bottom-3 text-[11px] text-muted tabular",
							children: ["Cleared ", cleared[g.id] ?? 0]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl",
							children: g.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-muted",
							children: g.blurb
						}),
						g.procedural && abyssMap && !locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DungeonMap, { dungeon: abyssMap }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[11px] text-muted",
								children: abyssMap.flavor
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-muted",
							children: [
								"Reward ",
								fmt(g.rewards.gold),
								"g · ",
								fmt(g.rewards.exp),
								" xp ·",
								" ",
								g.procedural ? "seeded waves" : `${g.waves.length} waves`,
								g.keyCost ? ` · ${g.keyCost} key` : "",
								farmers.length > 0 ? ` · Farm ${fmt(eta)}s / clear` : ""
							]
						}),
						farmers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex -space-x-2",
							children: farmers.map((sh) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: SHADOWS[sh.defId].art,
								alt: "",
								className: "size-7 rounded-full object-cover ring-2 ring-surface"
							}, sh.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: g.id === "station" && flags.tutorialGate ? "accent" : "default",
								className: "flex-1",
								disabled: locked || Boolean(g.keyCost && keys < g.keyCost),
								onClick: () => {
									sfxUi();
									enterGate(g.id);
								},
								children: locked ? lockedRank ? "Rank locked" : "Sealed" : g.keyCost && keys < g.keyCost ? "Need a key" : g.keyCost ? `Enter · ${g.keyCost} key` : "Enter"
							}), !g.procedural && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: locked || shadows.length === 0,
								onClick: () => {
									sfxUi();
									const free = shadows.find((s) => s.assignment !== "party") ?? shadows[0];
									if (free) assignShadow(free.id, "farm", g.id);
								},
								children: "Deploy"
							})]
						})
					]
				})]
			}, g.id);
		})]
	});
}
function ArmyScreen({ derived }) {
	const shadows = useGame((s) => s.shadows);
	const resources = useGame((s) => s.resources);
	const assignShadow = useGame((s) => s.assignShadow);
	const starShadow = useGame((s) => s.starShadow);
	const player = useGame((s) => s.player);
	const save = useGame.getState();
	const [sel, setSel] = (0, import_react.useState)(shadows[0]?.id ?? null);
	const current = shadows.find((s) => s.id === sel) ?? shadows[0];
	const def = current ? SHADOWS[current.defId] : null;
	const party = partySynergies(save);
	const farmGate = shadows.find((s) => s.assignment === "farm")?.farmGateId;
	const farm = farmGate ? farmSynergies(save, farmGate) : [];
	if (shadows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "No shadows yet"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto mt-2 max-w-xs text-sm text-muted",
			children: "Defeat a gate boss and extract. The first one is waiting in the Abandoned Station."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-[24px] border border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/art/synergy.jpg",
						alt: "",
						className: "h-32 w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-x-0 bottom-0 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Shadow army"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								shadows.length,
								"/",
								derived.shadowCap,
								" bound · party ",
								derived.partyCap
							]
						})]
					})
				]
			}),
			(party.length > 0 || farm.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.2em] text-shadow uppercase",
					children: "Active synergy"
				}), [...party, ...farm.filter((s) => !party.some((p) => p.id === s.id))].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-shadow/40 bg-shadow/10 px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm text-shadow",
						children: s.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: s.desc
					})]
				}, s.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2 sm:grid-cols-4",
				children: shadows.map((sh) => {
					const d = SHADOWS[sh.defId];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSel(sh.id),
						className: cn("overflow-hidden rounded-2xl border text-left transition-transform duration-150 active:scale-[0.98]", sel === sh.id ? "border-shadow ring-1 ring-shadow/40" : "border-border"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: d.art,
							alt: "",
							className: "aspect-[3/4] w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2 py-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs font-medium",
								children: d.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted",
								children: [
									"Lv ",
									sh.level,
									" · ",
									sh.assignment
								]
							})]
						})]
					}, sh.id);
				})
			}),
			current && def && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-[24px] border border-border bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: def.art,
						alt: "",
						className: "h-full max-h-44 min-h-36 object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl",
									children: def.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankBadge, { rank: def.rank })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-wide text-muted uppercase",
								children: def.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: def.lore
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-muted",
								children: [
									"Lv ",
									current.level,
									" · Stars ",
									current.stars,
									"/5 · Role ",
									def.role
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-wide text-muted uppercase",
							children: "Assignment"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4",
							children: [
								"idle",
								"party",
								"farm",
								"guard"
							].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "capitalize",
								variant: current.assignment === a ? "shadow" : "outline",
								onClick: () => {
									sfxUi();
									assignShadow(current.id, a, a === "farm" ? current.farmGateId : null);
								},
								children: a
							}, a))
						}),
						current.assignment === "farm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: GATE_LIST.filter((g) => !g.procedural && (g.minRank === "E" || rankAtLeast(player.rank, g.minRank))).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: current.farmGateId === g.id ? "accent" : "ghost",
								onClick: () => assignShadow(current.id, "farm", g.id),
								children: g.name
							}, g.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: (() => {
								const cost = starCost(current.stars);
								const can = current.stars < 5 && resources.essence >= cost.essence && resources.gold >= cost.gold;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									disabled: !can,
									onClick: () => {
										sfxUi();
										starShadow(current.id);
									},
									children: current.stars >= 5 ? "Max stars" : `Star up · ${fmt(cost.essence)} essence`
								});
							})()
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.2em] text-muted uppercase",
					children: "Rites"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: "Pair roles in the party or on the same farm gate."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 space-y-2",
					children: SYNERGIES.map((s) => {
						const on = party.some((p) => p.id === s.id) || farm.some((p) => p.id === s.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("rounded-2xl border px-3 py-2", on ? "border-shadow/50 bg-shadow/10" : "border-border bg-surface"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: s.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: s.desc
							})]
						}, s.id);
					})
				})
			] })
		]
	});
}
var PATHS = [
	{
		id: "shadow",
		label: "Shadow"
	},
	{
		id: "combat",
		label: "Combat"
	},
	{
		id: "army",
		label: "Army"
	}
];
function SystemScreen({ derived }) {
	const player = useGame((s) => s.player);
	const skills = useGame((s) => s.skills);
	const inventory = useGame((s) => s.inventory);
	const resources = useGame((s) => s.resources);
	const settings = useGame((s) => s.settings);
	const quests = useGame((s) => s.quests);
	const allocateStat = useGame((s) => s.allocateStat);
	const buySkill = useGame((s) => s.buySkill);
	const equipItem = useGame((s) => s.equipItem);
	const upgradeItem = useGame((s) => s.upgradeItem);
	const claimDaily = useGame((s) => s.claimDaily);
	const patchSettings = useGame((s) => s.patchSettings);
	const newHunter = useGame((s) => s.newHunter);
	const exportSaveJson = useGame((s) => s.exportSaveJson);
	const importSaveJson = useGame((s) => s.importSaveJson);
	const track = musicInfo();
	const patch = (p) => {
		patchSettings(p);
		applySettingsAudio({
			...settings,
			...p
		});
		sfxUi();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: player.unspent > 0 ? `${player.unspent} points waiting` : `Lv ${player.level}`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "ATK",
							value: fmt(derived.atk)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "DEF",
							value: fmt(derived.def)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "HP",
							value: fmt(derived.hp)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "CRIT",
							value: `${derived.crit.toFixed(0)}%`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "Extract",
							value: `${derived.extract.toFixed(0)}%`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
							label: "Idle",
							value: `×${derived.idleMult.toFixed(2)}`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-2",
					children: STAT_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 font-display text-sm text-accent",
								children: STAT_LABEL[id]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium tabular",
									children: player.stats[id]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted",
									children: STAT_HINT[id]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: player.unspent <= 0,
								onClick: () => {
									sfxUi();
									allocateStat(id);
								},
								children: "+"
							})
						]
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-muted",
					children: [
						"Next level ",
						fmt(player.exp),
						"/",
						fmt(expToNext(player.level)),
						" xp"
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Skill paths"
			}), PATHS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.2em] text-muted uppercase",
					children: p.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 space-y-2",
					children: SKILL_LIST.filter((sk) => sk.path === p.id).map((sk) => {
						const lv = skills[sk.id] ?? 0;
						const cost = skillCost(sk.id, lv + 1);
						const locked = !rankAtLeast(player.rank, sk.reqRank);
						const need = sk.reqSkill && (skills[sk.reqSkill.id] ?? 0) < sk.reqSkill.level;
						const maxed = lv >= sk.max;
						const can = !maxed && !locked && !need && resources.essence >= cost.essence && resources.crystals >= cost.crystals;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-border bg-surface p-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [
											sk.name,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted",
												children: [
													lv,
													"/",
													sk.max
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted",
										children: sk.desc
									}),
									locked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-[11px] text-gold",
										children: [
											"Requires ",
											sk.reqRank,
											"-Rank"
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "system",
									disabled: !can,
									onClick: () => {
										sfxUi();
										buySkill(sk.id);
									},
									children: maxed ? "Max" : `${fmt(cost.essence)} es`
								})]
							})
						}, sk.id);
					})
				})]
			}, p.id))] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Armory"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-2",
				children: inventory.map((it) => {
					const def = ITEMS[it.defId];
					const cost = forgeCost(it.level, useGame.getState());
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-border bg-surface p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										def.name,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted",
											children: [def.rarity, it.level > 0 ? ` +${it.level}` : ""]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [def.slot, it.equipped ? " · equipped" : ""]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: it.equipped ? "ghost" : "outline",
								onClick: () => equipItem(it.id),
								children: it.equipped ? "Worn" : "Equip"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: it.level >= 8 || resources.gold < cost.gold || resources.crystals < cost.crystals,
								onClick: () => upgradeItem(it.id),
								children: "+"
							})
						]
					}, it.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Quests"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2",
				children: [quests.daily.map((q) => {
					const labels = {
						login: "Log in today",
						gates: "Clear 3 gates",
						extract: "Extract or upgrade a shadow",
						stats: "Spend 3 stat points"
					};
					const n = {
						login: 1,
						gates: 3,
						extract: 1,
						stats: 3
					}[q.id] ?? 1;
					const ready = q.progress >= n && !q.claimed;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-border bg-surface px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: labels[q.id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted tabular",
							children: [
								Math.min(q.progress, n),
								"/",
								n
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "accent",
							disabled: !ready,
							onClick: () => claimDaily(q.id),
							children: q.claimed ? "Done" : "Claim"
						})]
					}, q.id);
				}), quests.weekly.map((q) => {
					const labels = {
						clears: "Clear 15 gates this week",
						essence: "Hold 200 essence"
					};
					const need = q.id === "clears" ? 15 : 200;
					const have = q.id === "clears" ? q.progress : resources.essence;
					const ready = have >= need && !q.claimed;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-border bg-surface px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: labels[q.id] ?? q.id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted tabular",
							children: [
								Math.min(have, need),
								"/",
								need,
								" · weekly"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: !ready,
							onClick: () => claimDaily(q.id),
							children: q.claimed ? "Done" : "Claim"
						})]
					}, q.id);
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Settings"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicBars, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] tracking-wide text-muted uppercase",
						children: track.name
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2",
				children: [
					[
						["sfx", "Sound effects"],
						["music", "Music"],
						["shake", "Screen shake"],
						["haptics", "Haptics"],
						["reducedJuice", "Reduced motion"],
						["damageNumbers", "Damage numbers"],
						["autoExtract", "Auto-extract remnants"],
						["combatHelp", "Show combat help"]
					].map(([k, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 w-full items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3 text-sm transition-transform duration-150 active:scale-[0.98]",
						onClick: () => patch({ [k]: !settings[k] }),
						children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("text-xs tracking-wide uppercase", settings[k] ? "text-accent" : "text-muted"),
							children: settings[k] ? "On" : "Off"
						})]
					}, k)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vol, {
						label: "Master",
						value: settings.masterVol,
						onChange: (v) => patch({ masterVol: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vol, {
						label: "Effects",
						value: settings.sfxVol,
						onChange: (v) => patch({ sfxVol: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vol, {
						label: "Music",
						value: settings.musicVol,
						onChange: (v) => patch({ musicVol: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-surface px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: "Combat speed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid grid-cols-3 gap-2",
							children: [
								1,
								1.5,
								2
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: settings.combatSpeed === n ? "accent" : "outline",
								onClick: () => patch({ combatSpeed: n }),
								children: [n.toFixed(1), "×"]
							}, n))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => {
								const blob = new Blob([exportSaveJson()], { type: "application/json" });
								const a = document.createElement("a");
								a.href = URL.createObjectURL(blob);
								a.download = `shadow-sovereign-${player.name || "save"}.json`;
								a.click();
								URL.revokeObjectURL(a.href);
							},
							children: "Export save"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => {
								const input = document.createElement("input");
								input.type = "file";
								input.accept = "application/json";
								input.onchange = () => {
									const file = input.files?.[0];
									if (!file) return;
									file.text().then((t) => {
										if (!importSaveJson(t)) window.alert("That file is not a valid hunter save.");
									});
								};
								input.click();
							},
							children: "Import save"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "w-full",
						onClick: () => {
							if (typeof window !== "undefined" && window.confirm("Start a new hunter? Current save stays until you confirm.")) newHunter();
						},
						children: "New hunter"
					})
				]
			})] })
		]
	});
}
function Vol({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block rounded-2xl border border-border bg-surface px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted tabular",
				children: Math.round(value * 100)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min: 0,
			max: 100,
			value: Math.round(value * 100),
			onChange: (e) => onChange(Number(e.target.value) / 100),
			className: "mt-2 h-11 w-full accent-[var(--color-accent)]"
		})]
	});
}
function StatChip({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-surface px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] tracking-wide text-muted uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-medium tabular",
			children: value
		})]
	});
}
function StoryScreen() {
	const flags = useGame((s) => s.flags);
	const player = useGame((s) => s.player);
	const story = useGame((s) => s.story);
	const log = useGame((s) => s.log);
	const readChapter = useGame((s) => s.readChapter);
	const [open, setOpen] = (0, import_react.useState)(null);
	const available = STORY.filter((ch) => {
		if (ch.id === "awakening") return true;
		if (ch.requireFlag && !flags[ch.requireFlag] && !story.read.includes(ch.id)) return false;
		if (ch.requireRank && !rankAtLeast(player.rank, ch.requireRank)) return false;
		return true;
	});
	const current = STORY.find((c) => c.id === open);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Records"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "The System keeps a quieter ledger than the Association."
			})] }),
			available.map((ch) => {
				const read = story.read.includes(ch.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						sfxUi();
						setOpen(ch.id);
					},
					className: "w-full rounded-2xl border border-border bg-surface p-4 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg",
						children: ch.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: read ? "Logged" : "Unread"
					})]
				}, ch.id);
			}),
			current && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-[24px] border border-accent/30 bg-inset p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-[11px] tracking-[0.3em] text-accent uppercase",
						children: "System"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 font-display text-xl",
						children: current.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-3 text-sm leading-relaxed text-fg",
						children: current.pages.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap text-muted",
							children: p
						}, p))
					}),
					!story.choices[current.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-2",
						children: current.choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "system",
							className: "w-full",
							onClick: () => {
								sfxUi();
								readChapter(current.id, c.id);
							},
							children: c.label
						}, c.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-accent",
						children: current.choices.find((c) => c.id === story.choices[current.id])?.result
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg",
				children: "System log"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-1",
				children: log.slice(0, 12).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-accent",
							children: [
								"[",
								e.kind,
								"]"
							]
						}),
						" ",
						e.text
					]
				}, e.id))
			})] })
		]
	});
}
function GoalsScreen() {
	const setTab = useGame((s) => s.setTab);
	const snapshot = useGame(useShallow((s) => ({
		flags: s.flags,
		player: s.player,
		shadows: s.shadows,
		story: s.story,
		quests: s.quests,
		resources: s.resources,
		achievements: s.achievements,
		lifetime: s.lifetime,
		gatesCleared: s.gatesCleared,
		inventory: s.inventory,
		skills: s.skills,
		base: s.base
	})));
	const save = useGame.getState();
	const objectives = currentObjectives(save);
	const ach = achievementProgress(save);
	const col = collection(save);
	const unlocked = ach.filter((a) => a.have).length;
	const synHave = snapshot.flags.synergyOnce;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-[28px] border border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/art/codex.jpg",
						alt: "",
						className: "h-40 w-full object-cover sm:h-48"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-x-0 bottom-0 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-[11px] tracking-[0.3em] text-accent uppercase",
								children: "Codex"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "Goals & unlocks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									unlocked,
									"/",
									ach.length,
									" seals broken · ",
									col.shadows.filter((s) => s.have).length,
									"/",
									col.shadows.length,
									" shadows"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
					className: "size-4 text-accent",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg",
					children: "Now"
				})]
			}), objectives.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "The ledger is quiet. Hunt, or wait for dawn."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: objectives.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						sfxTab();
						setTab(o.tab);
					},
					className: "stagger-in flex w-full items-start justify-between gap-3 rounded-2xl border border-border bg-surface p-4 text-left transition-transform duration-150 active:scale-[0.98]",
					style: { animationDelay: `${i * 40}ms` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: o.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: o.hint
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-[10px] tracking-wide text-accent uppercase",
						children: "Go"
					})]
				}, o.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
					className: "size-4 text-gold",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg",
					children: "Seals"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: ach.map(({ def, have }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-2xl border p-3", have ? "border-gold/40 bg-gold/10" : "border-border bg-surface"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("font-display text-sm", have ? "text-gold" : "text-muted"),
							children: def.name
						}), !have && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-3.5 text-faint",
							strokeWidth: 1.75
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] leading-relaxed text-muted",
						children: def.desc
					})]
				}, def.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg",
					children: "Shadow vault"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: "Extract bosses to fill the court."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-4 gap-2",
					children: col.shadows.map(({ def, have }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border border-border bg-inset",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: def.art,
							alt: "",
							className: cn("aspect-[3/4] w-full object-cover", !have && "opacity-30 grayscale")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate px-1.5 py-1 text-[10px]",
							children: have ? def.name : "Unknown"
						})]
					}, def.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg",
				children: "Gate stamps"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-2",
				children: col.gates.map(({ def, have, n }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-2xl border border-border bg-surface p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: def.art,
						alt: "",
						className: cn("size-12 rounded-xl object-cover", !have && "opacity-40 grayscale")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: def.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankBadge, { rank: def.rank })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted",
							children: have ? `Cleared ${n}` : "Sealed"
						})]
					})]
				}, def.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg",
					children: "Synergy rites"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/art/synergy.jpg",
					alt: "",
					className: "mt-2 h-28 w-full rounded-2xl object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-2",
					children: SYNERGIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-surface p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("font-display text-sm", synHave ? "text-shadow" : "text-fg"),
							children: s.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: s.desc
						})]
					}, s.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "mt-3 w-full",
					onClick: () => {
						sfxUi();
						setTab("army");
					},
					children: "Assign the court"
				})
			] })
		]
	});
}
var TABS = [
	{
		id: "sanctuary",
		label: "Base",
		icon: Landmark
	},
	{
		id: "gates",
		label: "Gates",
		icon: Castle
	},
	{
		id: "army",
		label: "Army",
		icon: Users
	},
	{
		id: "system",
		label: "Sys",
		icon: Hexagon
	},
	{
		id: "story",
		label: "Lore",
		icon: BookOpen
	},
	{
		id: "goals",
		label: "Goals",
		icon: Target
	}
];
function AppShell() {
	const tab = useGame((s) => s.tab);
	const setTab = useGame((s) => s.setTab);
	const player = useGame((s) => s.player);
	const resources = useGame((s) => s.resources);
	const toasts = useGame((s) => s.toasts);
	const flags = useGame((s) => s.flags);
	const derived = useGame(useShallow((s) => derivePlayer(s)));
	const objectiveTitle = useGame((s) => currentObjectives(s)[0]?.title ?? "");
	const objectiveTab = useGame((s) => currentObjectives(s)[0]?.tab ?? "gates");
	const xpNeed = expToNext(player.level);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh max-w-3xl flex-col bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-border bg-bg/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "truncate font-display text-lg leading-tight",
									children: player.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RankBadge, {
									rank: player.rank,
									className: "shrink-0"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs text-muted",
								children: [
									player.title,
									player.job !== "None" ? ` · ${player.job}` : "",
									" · Lv ",
									player.level
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-x-3 gap-y-1 text-right text-xs tabular sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Res, {
									k: "Gold",
									v: fmt(resources.gold)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Res, {
									k: "Crystal",
									v: fmt(resources.crystals)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Res, {
									k: "Essence",
									v: fmt(resources.essence)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Res, {
									k: "Keys",
									v: fmt(resources.keys)
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-10 text-[10px] tracking-wide text-muted uppercase",
								children: "XP"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 flex-1 overflow-hidden rounded-full bg-inset",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-accent transition-[width] duration-300",
									style: { width: `${Math.min(100, player.exp / xpNeed * 100)}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-muted tabular",
								children: [
									fmt(player.exp),
									"/",
									fmt(xpNeed)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicBars, { className: "hidden sm:flex" })
						]
					}),
					objectiveTitle && tab !== "goals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							sfxTab();
							setTab(objectiveTab);
						},
						className: "mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-accent/25 bg-accent/10 px-3 py-2 text-left transition-transform duration-150 active:scale-[0.98]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 truncate text-xs text-accent",
							children: objectiveTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-[10px] tracking-wide text-muted uppercase",
							children: "Go"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "relative min-h-0 flex-1 overflow-y-auto px-4 py-4 pb-36",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-pop",
					children: [
						tab === "sanctuary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SanctuaryScreen, { derived }),
						tab === "gates" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GatesScreen, {}),
						tab === "army" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArmyScreen, { derived }),
						tab === "system" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemScreen, { derived }),
						tab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryScreen, {}),
						tab === "goals" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoalsScreen, {})
					]
				}, tab)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none fixed inset-x-0 top-20 z-30 mx-auto flex max-w-3xl flex-col items-center gap-2 px-4",
				children: toasts.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "animate-ticker pointer-events-auto rounded-lg border border-accent/30 bg-surface/95 px-3 py-2 text-center text-xs tracking-wide text-accent shadow-glow",
					children: t.text
				}, t.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 mx-auto max-w-3xl border-t border-border bg-bg/95 px-1 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-6 gap-0.5",
					children: TABS.map((t) => {
						const Icon = t.icon;
						const active = tab === t.id;
						const pulse = t.id === "gates" && flags.tutorialGate;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								sfxTab();
								setTab(t.id);
							},
							className: cn("flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-[9px] font-medium tracking-normal whitespace-nowrap transition-colors duration-150", active ? "bg-raised text-fg" : "text-muted", pulse && "gate-pulse text-accent"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								strokeWidth: 1.75
							}), t.label]
						}) }, t.id);
					})
				})
			})
		]
	});
}
function Res({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-[10px] tracking-wide text-muted uppercase",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "font-medium text-fg",
		children: v
	})] });
}
function CombatView() {
	const combat = useGame((s) => s.combat);
	const combatTick = useGame((s) => s.combatTick);
	const setCombatAuto = useGame((s) => s.setCombatAuto);
	const finishCombat = useGame((s) => s.finishCombat);
	const retreatCombat = useGame((s) => s.retreatCombat);
	const settings = useGame((s) => s.settings);
	const seenHelp = useGame((s) => s.seenHelp);
	const dismissHelp = useGame((s) => s.dismissHelp);
	const inputRef = (0, import_react.useRef)({});
	const canvasRef = (0, import_react.useRef)(null);
	const lastResult = (0, import_react.useRef)("ongoing");
	const lastWave = (0, import_react.useRef)(1);
	const synOnce = (0, import_react.useRef)(false);
	const [help, setHelp] = (0, import_react.useState)(false);
	const [mapOpen, setMapOpen] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (!seenHelp && settings.combatHelp) setHelp(true);
	}, [seenHelp, settings.combatHelp]);
	(0, import_react.useEffect)(() => {
		let raf = 0;
		let last = performance.now();
		const loop = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const input = inputRef.current;
			inputRef.current = {};
			combatTick(dt, input);
			const c = useGame.getState().combat;
			if (c) {
				for (const v of c.vfx) if (v.life > v.max - dt * 1.5) {
					if (v.kind === "hit" || v.kind === "crit") sfxHit(v.kind === "crit");
					if (v.kind === "wave" && c.wave !== lastWave.current) {
						lastWave.current = c.wave;
						sfxWave();
					}
					if (v.kind === "synergy" && !synOnce.current) {
						synOnce.current = true;
						sfxSynergy();
					}
				}
				if (settings.haptics && c.shake > .4 && navigator.vibrate) navigator.vibrate(8);
				drawVfx(canvasRef.current, c.vfx, settings.shake && !settings.reducedJuice ? c.shake : 0);
				if (c.result !== lastResult.current) {
					lastResult.current = c.result;
					if (c.result === "victory") sfxWin();
					if (c.result === "defeat") sfxLose();
				}
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [
		combatTick,
		settings.haptics,
		settings.shake,
		settings.reducedJuice
	]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.repeat) return;
			const map = {
				Digit1: "slash",
				Digit2: "bind",
				Digit3: "pulse",
				Digit4: "step",
				KeyQ: "potion",
				Space: "potion"
			};
			if (map[e.code]) {
				e.preventDefault();
				sfxSkill(map[e.code] ?? "slash");
				inputRef.current = {
					...inputRef.current,
					skill: map[e.code]
				};
			}
			if (e.code === "KeyA") {
				e.preventDefault();
				const cur = useGame.getState().combat;
				if (cur) setCombatAuto(!cur.auto);
			}
			if (e.code === "Escape") {
				e.preventDefault();
				retreatCombat();
			}
			if (e.code === "Slash" || e.code === "KeyH") {
				e.preventDefault();
				setHelp((h) => !h);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [retreatCombat, setCombatAuto]);
	if (!combat) return null;
	const gate = GATES[combat.gateId];
	const player = combat.allies.find((a) => a.id === "player");
	const foe = combat.enemies.filter((e) => !e.dead)[0] ?? combat.enemies[0];
	const party = combat.allies.filter((a) => a.id !== "player");
	const over = combat.result !== "ongoing";
	const synNames = combat.synergyIds.map((id) => SYNERGIES.find((s) => s.id === id)?.name).filter(Boolean);
	const cast = (skill) => {
		if (over) return;
		sfxSkill(skill ?? "slash");
		inputRef.current = {
			...inputRef.current,
			skill
		};
	};
	const shake = settings.shake && !settings.reducedJuice ? combat.shake * combat.shake * 8 : 0;
	const ox = Math.sin(combat.t * 37) * shake;
	const oy = Math.cos(combat.t * 29) * shake;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-dvh overflow-hidden bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: gate.art,
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover opacity-70"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "pointer-events-none absolute inset-0 h-full w-full"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col",
				style: { transform: `translate(${ox}px, ${oy}px)` },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-start justify-between gap-3 px-4 pt-[max(0.8rem,env(safe-area-inset-top))]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm tracking-wide text-accent uppercase",
								children: gate.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									"Wave ",
									combat.wave,
									"/",
									combat.waveCount,
									combat.dungeon ? ` · ${combat.dungeon.algo === "cellular" ? "cavern" : "chambers"}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-xl border border-border text-muted",
								onClick: () => setHelp(true),
								"aria-label": "Controls",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleHelp, {
									className: "size-4",
									strokeWidth: 1.75
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								className: "shrink-0",
								onClick: retreatCombat,
								children: "Retreat"
							})]
						})]
					}),
					combat.dungeon && mapOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mx-4 mt-2 max-w-[11rem]",
						onClick: () => setMapOpen(false),
						"aria-label": "Hide dungeon map",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DungeonMap, {
							dungeon: combat.dungeon,
							compact: true,
							className: "shadow-void"
						})
					}),
					combat.dungeon && !mapOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mx-4 mt-2 self-start rounded-md border border-border px-2 py-1 text-[10px] tracking-wide text-muted uppercase",
						onClick: () => setMapOpen(true),
						children: "Map"
					}),
					synNames.length > 0 && combat.t < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "animate-ticker mx-4 mt-2 rounded-lg border border-shadow/40 bg-surface/80 px-3 py-1.5 text-center text-[11px] tracking-wide text-shadow",
						children: synNames.join(" · ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 items-end justify-between gap-3 px-4 pb-2 pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fighter, {
							art: player?.art ?? "/art/hero.jpg",
							name: player?.name ?? "You",
							hp: player?.hp ?? 0,
							max: player?.maxHp ?? 1,
							flash: Boolean(player?.flash),
							align: "left",
							party: party.map((p) => ({
								art: p.art,
								hp: p.hp / p.maxHp,
								dead: p.dead
							})),
							invuln: combat.invuln > 0
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fighter, {
							art: foe?.art ?? "/art/enemies/goblin.jpg",
							name: foe?.name ?? "—",
							hp: foe?.hp ?? 0,
							max: foe?.maxHp ?? 1,
							flash: Boolean(foe?.flash),
							align: "right",
							boss: foe?.isBoss,
							waiting: combat.enemies.filter((e) => !e.dead).slice(1).map((e) => e.art)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 border-t border-border bg-bg/90 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-7 text-[10px] text-mp uppercase",
									children: "MP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									value: combat.mana,
									max: combat.maxMana,
									color: "bg-mp",
									className: "h-2 flex-1"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-muted tabular",
									children: [
										Math.floor(combat.mana),
										"/",
										combat.maxMana
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: cn("min-h-11 rounded-md border px-2 py-1 text-[10px] tracking-wide uppercase", combat.auto ? "border-accent text-accent" : "border-border text-muted"),
									onClick: () => setCombatAuto(!combat.auto),
									children: "Auto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: over || combat.potions <= 0,
									onClick: () => cast("potion"),
									className: "min-h-11 rounded-md border border-border px-2 py-1 text-[10px] tracking-wide uppercase text-hp",
									children: ["Vial ×", combat.potions]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2",
							children: COMBAT_SKILLS.map((sk) => {
								const cd = combat.skillCd[sk.id] ?? 0;
								const ready = cd <= 0 && combat.mana >= sk.mana && !over;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !ready,
									onClick: () => cast(sk.id),
									className: cn("relative flex h-14 flex-col items-center justify-center rounded-xl border text-[11px] leading-tight whitespace-nowrap transition-transform duration-150 active:scale-[0.96]", ready ? "border-accent/40 bg-accent/10 text-fg" : "border-border bg-raised text-muted"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: sk.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-muted",
											children: [
												sk.mana,
												" · ",
												sk.key
											]
										}),
										cd > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute inset-0 flex items-center justify-center rounded-xl bg-bg/55 font-medium tabular",
											children: cd.toFixed(1)
										})
									]
								}, sk.id);
							})
						})]
					})
				]
			}),
			help && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 flex items-end justify-center bg-bg/70 p-4 backdrop-blur-sm sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-pop w-full max-w-md rounded-[28px] border border-border bg-surface p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-[11px] tracking-[0.3em] text-accent uppercase",
							children: "Controls"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-2xl",
							children: "How to fight"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2",
							children: CONTROL_LINES.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-3 border-b border-border py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-fg",
									children: row.k
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-right text-muted",
									children: row.v
								})]
							}, row.k))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted",
							children: [
								"Speed ",
								settings.combatSpeed.toFixed(1),
								"× · damage numbers",
								" ",
								settings.damageNumbers ? "on" : "off"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "accent",
							size: "lg",
							className: "mt-5 w-full",
							onClick: () => {
								sfxUi();
								setHelp(false);
								if (!seenHelp) dismissHelp();
							},
							children: "Understood"
						})
					]
				})
			}),
			over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 flex items-center justify-center bg-bg/70 px-6 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-pop w-full max-w-sm rounded-[28px] border border-border bg-surface p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-[11px] tracking-[0.3em] text-accent uppercase",
							children: "System"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl",
							children: combat.result === "victory" ? "Gate cleared" : "Withdrawn"
						}),
						combat.result === "victory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								"+",
								combat.rewards.gold,
								" gold · +",
								combat.rewards.exp,
								" xp · +",
								combat.rewards.essence,
								" essence"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "accent",
							size: "lg",
							className: "mt-6 w-full",
							onClick: () => {
								sfxUi();
								finishCombat();
							},
							children: combat.result === "victory" ? "Collect" : "Return"
						})
					]
				})
			})
		]
	});
}
function Fighter({ art, name, hp, max, flash, align, party, boss, waiting, invuln }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("w-[46%]", align === "right" && "text-right"),
		children: [
			party && party.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("mb-2 flex gap-1", align === "right" && "justify-end"),
				children: party.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.art,
						alt: "",
						className: cn("size-8 rounded-full object-cover ring-1 ring-shadow/50", p.dead && "opacity-30 grayscale")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute inset-x-1 bottom-0 h-0.5 overflow-hidden rounded-full bg-inset",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block h-full bg-hp",
							style: { width: `${Math.max(0, p.hp) * 100}%` }
						})
					})]
				}, i))
			}),
			waiting && waiting.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("mb-2 flex gap-1", align === "right" ? "justify-end" : ""),
				children: waiting.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt: "",
					className: "size-6 rounded-full object-cover opacity-60 ring-1 ring-border"
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("relative", boss && "boss-ring"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: art,
					alt: "",
					className: cn("fighter-bob h-44 w-full rounded-[22px] object-cover object-top ring-1 sm:h-56", boss ? "ring-danger/50" : "ring-border", flash && "hit-flash", invuln && "opacity-80 ring-2 ring-accent")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 truncate font-display text-sm",
				children: name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
				value: hp,
				max,
				color: align === "left" ? "bg-hp" : "bg-danger",
				className: "mt-1 h-2.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[10px] text-muted tabular",
				children: [
					Math.max(0, Math.ceil(hp)),
					"/",
					Math.ceil(max)
				]
			})
		]
	});
}
function drawVfx(canvas, vfx, shake) {
	if (!canvas) return;
	const parent = canvas.parentElement;
	if (!parent) return;
	const dpr = Math.min(2, window.devicePixelRatio || 1);
	const w = parent.clientWidth;
	const h = parent.clientHeight;
	if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
		canvas.width = Math.floor(w * dpr);
		canvas.height = Math.floor(h * dpr);
		canvas.style.width = `${w}px`;
		canvas.style.height = `${h}px`;
	}
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.setTransform(dpr, 0, 0, dpr, Math.sin(performance.now() / 40) * shake * 6, Math.cos(performance.now() / 53) * shake * 6);
	ctx.clearRect(-20, -20, w + 40, h + 40);
	for (const v of vfx) {
		const a = Math.max(0, v.life / v.max);
		const x = v.x * w;
		const y = v.y * h - (1 - a) * 36;
		if (v.kind === "slash") {
			ctx.strokeStyle = `rgba(62,165,255,${a})`;
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(x - 40, y - 30);
			ctx.quadraticCurveTo(x, y + 10, x + 50, y - 20);
			ctx.stroke();
		} else if (v.kind === "pulse" || v.kind === "bind" || v.kind === "synergy" || v.kind === "wave") {
			ctx.strokeStyle = `rgba(123,108,255,${a * .8})`;
			ctx.lineWidth = v.kind === "wave" ? 1.5 : 2;
			ctx.beginPath();
			ctx.arc(x, y, 20 + (1 - a) * 70, 0, Math.PI * 2);
			ctx.stroke();
		} else if (v.kind === "step") {
			ctx.fillStyle = `rgba(232,237,247,${a * .25})`;
			ctx.fillRect(0, 0, w, h);
		} else if (v.kind === "spark") {
			ctx.fillStyle = v.color;
			ctx.globalAlpha = a;
			ctx.beginPath();
			ctx.arc(x, y, 3 + (1 - a) * 6, 0, Math.PI * 2);
			ctx.fill();
			ctx.globalAlpha = 1;
		} else if (v.kind === "heal") {
			ctx.strokeStyle = `rgba(62,207,142,${a})`;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.arc(x, y, 12 + (1 - a) * 20, 0, Math.PI * 2);
			ctx.stroke();
		}
		if (v.text) {
			ctx.font = v.kind === "crit" ? "700 22px Outfit, sans-serif" : "600 16px Outfit, sans-serif";
			ctx.fillStyle = v.color;
			ctx.globalAlpha = a;
			ctx.textAlign = "center";
			ctx.fillText(v.text, x, y);
			ctx.globalAlpha = 1;
		}
	}
}
function Modals() {
	const offline = useGame((s) => s.pendingOffline);
	const extract = useGame((s) => s.pendingExtract);
	const rank = useGame((s) => s.pendingRank);
	const levelFlash = useGame((s) => s.levelFlash);
	const claimOffline = useGame((s) => s.claimOffline);
	const extractNow = useGame((s) => s.extractNow);
	const skipExtract = useGame((s) => s.skipExtract);
	const dismissRank = useGame((s) => s.dismissRank);
	(0, import_react.useEffect)(() => {
		if (extract) sfxExtract();
	}, [extract]);
	(0, import_react.useEffect)(() => {
		if (rank) sfxRank();
	}, [rank]);
	if (offline) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scrim, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-[11px] tracking-[0.32em] text-accent uppercase",
			children: "While you were away"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-3xl",
			children: "Shadows hunted"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-sm text-muted",
			children: [fmtTime(offline.seconds), offline.capped ? " · cap reached" : ""]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-5 space-y-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Gold",
					v: fmt(offline.gold)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Crystals",
					v: fmt(offline.crystals)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Essence",
					v: fmt(offline.essence)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Experience",
					v: fmt(offline.exp)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Gates cleared",
					v: fmt(offline.clears)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "accent",
			size: "lg",
			className: "mt-6 w-full",
			onClick: () => {
				sfxUi();
				claimOffline();
			},
			children: "Claim all"
		})
	] });
	if (extract) {
		const def = SHADOWS[extract.defId];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scrim, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/art/extract.jpg",
				alt: "",
				className: "mb-4 h-36 w-full rounded-2xl object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-[11px] tracking-[0.32em] text-shadow uppercase",
				children: "Shadow extraction"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl",
				children: def?.name ?? "Unknown"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: def?.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: ["Arise. The System will bind this remnant to you", extract.guaranteed ? " — extraction locked in." : "."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "shadow",
					size: "lg",
					onClick: () => {
						sfxUi();
						extractNow();
					},
					children: "Extract"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "lg",
					onClick: skipExtract,
					children: "Let it fade"
				})]
			})
		] });
	}
	if (rank || levelFlash > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scrim, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-[11px] tracking-[0.32em] text-gold uppercase",
			children: "System"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "animate-rank mt-2 font-display text-3xl",
			children: rank === "Reclaim" ? "Throne reclaimed" : rank ? `Rank ${rank}` : "Level up"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: rank ? "Your hunter tag has been rewritten. New gates will notice." : `You gained ${levelFlash} level${levelFlash > 1 ? "s" : ""}. Spend the points.`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "gold",
			size: "lg",
			className: "mt-6 w-full",
			onClick: () => {
				sfxUi();
				dismissRank();
			},
			children: "Continue"
		})
	] });
	return null;
}
function Scrim({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 flex items-end justify-center bg-bg/75 p-4 backdrop-blur-sm sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "animate-pop w-full max-w-md rounded-[28px] border border-border bg-surface p-6 shadow-glow",
			children
		})
	});
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex justify-between border-b border-border py-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular text-fg",
			children: v
		})]
	});
}
function GameRoot() {
	const screen = useGame((s) => s.screen);
	const tab = useGame((s) => s.tab);
	const gateId = useGame((s) => s.combat?.gateId);
	const hydrate = useGame((s) => s.hydrate);
	const tick = useGame((s) => s.tick);
	const persistNow = useGame((s) => s.persistNow);
	const settings = useGame(useShallow((s) => s.settings));
	const pendingExtract = useGame((s) => s.pendingExtract);
	const extractNow = useGame((s) => s.extractNow);
	const extractedOnce = useGame((s) => s.flags.extractedOnce);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		applySettingsAudio(settings);
	}, [settings]);
	(0, import_react.useEffect)(() => {
		if (screen === "combat") setMusicTheme(gateId === "abyss" ? "abyss" : "combat");
		else if (screen === "title" || screen === "create" || screen === "intro") setMusicTheme("title");
		else setMusicTheme("hub");
	}, [
		screen,
		tab,
		gateId
	]);
	(0, import_react.useEffect)(() => {
		if (pendingExtract && settings.autoExtract && extractedOnce) extractNow();
	}, [
		pendingExtract,
		settings.autoExtract,
		extractedOnce,
		extractNow
	]);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => tick(Date.now()), 500);
		return () => window.clearInterval(id);
	}, [tick]);
	(0, import_react.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative min-h-dvh bg-bg text-fg${settings.reducedJuice ? " reduce-juice" : ""}`,
		children: [
			screen === "title" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TitleScreen, {}),
			screen === "create" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateHunter, {}),
			screen === "intro" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroSequence, {}),
			screen === "main" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {}),
			screen === "combat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CombatView, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modals, {})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameRoot, {});
}
//#endregion
export { Home as component };
