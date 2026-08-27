import { ENEMIES, GATES } from "./content";
import { dailyKey, rankIndex } from "./formulas";
import type { Dungeon, DungeonAlgo, DungeonRoom, RankId, SaveData } from "./types";

const W = 28;
const H = 16;

function xmur3(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return (h ^= h >>> 16) >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function idx(x: number, y: number): number {
  return y * W + x;
}

function inb(x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < W && y < H;
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function randInt(rng: () => number, a: number, b: number): number {
  return a + Math.floor(rng() * (b - a + 1));
}

const CAVE_GATES = new Set(["nest", "frost", "library", "abyss"]);

const POOL: Record<string, { trash: string[]; elite: string[]; boss: string[] }> = {
  E: { trash: ["rat", "goblin"], elite: ["goblin", "rat"], boss: ["warden"] },
  D: { trash: ["skeleton", "goblin"], elite: ["skeleton", "conductor"], boss: ["conductor"] },
  C: { trash: ["wraith", "skeleton"], elite: ["wraith", "magus"], boss: ["golem", "magus"] },
  B: { trash: ["acolyte", "wraith"], elite: ["acolyte", "priest"], boss: ["priest"] },
  A: { trash: ["acolyte", "wraith"], elite: ["priest", "acolyte"], boss: ["seraph"] },
  S: { trash: ["acolyte", "priest"], elite: ["magus", "priest"], boss: ["seraph"] },
  National: { trash: ["priest", "magus"], elite: ["seraph", "priest"], boss: ["seraph"] },
  Monarch: { trash: ["priest", "seraph"], elite: ["seraph", "magus"], boss: ["seraph"] },
};

interface Leaf {
  x: number;
  y: number;
  w: number;
  h: number;
  room?: { x: number; y: number; w: number; h: number };
  left?: Leaf;
  right?: Leaf;
}

function split(leaf: Leaf, rng: () => number, depth: number): void {
  if (depth <= 0 || leaf.w < 8 || leaf.h < 7) return;
  const horiz = leaf.w < leaf.h ? true : leaf.h < leaf.w ? false : rng() > 0.5;
  if (horiz && leaf.h >= 8) {
    const cut = randInt(rng, 3, leaf.h - 4);
    leaf.left = { x: leaf.x, y: leaf.y, w: leaf.w, h: cut };
    leaf.right = { x: leaf.x, y: leaf.y + cut, w: leaf.w, h: leaf.h - cut };
  } else if (leaf.w >= 8) {
    const cut = randInt(rng, 3, leaf.w - 4);
    leaf.left = { x: leaf.x, y: leaf.y, w: cut, h: leaf.h };
    leaf.right = { x: leaf.x + cut, y: leaf.y, w: leaf.w - cut, h: leaf.h };
  } else {
    return;
  }
  if (leaf.left) split(leaf.left, rng, depth - 1);
  if (leaf.right) split(leaf.right, rng, depth - 1);
}

function placeRooms(leaf: Leaf, rng: () => number, rooms: DungeonRoom[]): void {
  if (leaf.left && leaf.right) {
    placeRooms(leaf.left, rng, rooms);
    placeRooms(leaf.right, rng, rooms);
    return;
  }
  const rw = Math.max(3, randInt(rng, 3, Math.max(3, leaf.w - 2)));
  const rh = Math.max(3, randInt(rng, 3, Math.max(3, leaf.h - 2)));
  const rx = leaf.x + randInt(rng, 1, Math.max(1, leaf.w - rw - 1));
  const ry = leaf.y + randInt(rng, 1, Math.max(1, leaf.h - rh - 1));
  leaf.room = { x: rx, y: ry, w: rw, h: rh };
  rooms.push({
    i: rooms.length,
    x: rx,
    y: ry,
    w: rw,
    h: rh,
    kind: "combat",
  });
}

function carveRoom(tiles: number[], r: { x: number; y: number; w: number; h: number }, v = 2): void {
  for (let y = r.y; y < r.y + r.h; y++) {
    for (let x = r.x; x < r.x + r.w; x++) {
      if (inb(x, y)) tiles[idx(x, y)] = v;
    }
  }
}

function carveHall(tiles: number[], x0: number, y0: number, x1: number, y1: number, rng: () => number): void {
  let x = x0;
  let y = y0;
  const horizFirst = rng() > 0.5;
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

function connectLeaves(leaf: Leaf, tiles: number[], rng: () => number): void {
  if (!leaf.left || !leaf.right) return;
  connectLeaves(leaf.left, tiles, rng);
  connectLeaves(leaf.right, tiles, rng);
  const a = centroid(leaf.left);
  const b = centroid(leaf.right);
  if (a && b) carveHall(tiles, a.x, a.y, b.x, b.y, rng);
}

function centroid(leaf: Leaf): { x: number; y: number } | null {
  if (leaf.room) {
    return { x: leaf.room.x + Math.floor(leaf.room.w / 2), y: leaf.room.y + Math.floor(leaf.room.h / 2) };
  }
  if (leaf.left) return centroid(leaf.left);
  if (leaf.right) return centroid(leaf.right);
  return { x: leaf.x + Math.floor(leaf.w / 2), y: leaf.y + Math.floor(leaf.h / 2) };
}

function flood(tiles: number[], sx: number, sy: number): Set<number> {
  const seen = new Set<number>();
  const q = [idx(sx, sy)];
  if (!inb(sx, sy) || tiles[idx(sx, sy)] === 0) return seen;
  seen.add(q[0]);
  while (q.length) {
    const i = q.pop()!;
    const x = i % W;
    const y = Math.floor(i / W);
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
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

function generateBsp(rng: () => number): { tiles: number[]; rooms: DungeonRoom[] } {
  const tiles = new Array(W * H).fill(0);
  const root: Leaf = { x: 1, y: 1, w: W - 2, h: H - 2 };
  split(root, rng, 4);
  const rooms: DungeonRoom[] = [];
  placeRooms(root, rng, rooms);
  for (const r of rooms) carveRoom(tiles, r, 2);
  connectLeaves(root, tiles, rng);
  return { tiles, rooms };
}

function generateCellular(rng: () => number): { tiles: number[]; rooms: DungeonRoom[] } {
  let tiles = Array.from({ length: W * H }, (_, i) => {
    const x = i % W;
    const y = Math.floor(i / W);
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) return 0;
    return rng() < 0.45 ? 0 : 1;
  });
  for (let n = 0; n < 5; n++) {
    const next = tiles.slice();
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        let walls = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (tiles[idx(x + dx, y + dy)] === 0) walls += 1;
          }
        }
        next[idx(x, y)] = walls >= 5 ? 0 : 1;
      }
    }
    tiles = next;
  }
  let best: Set<number> = new Set();
  const seen = new Set<number>();
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] === 0 || seen.has(i)) continue;
    const region = flood(tiles, i % W, Math.floor(i / W));
    region.forEach((v) => seen.add(v));
    if (region.size > best.size) best = region;
  }
  tiles = tiles.map((t, i) => (best.has(i) ? 1 : 0));

  const rooms: DungeonRoom[] = [];
  const attempts = 18;
  for (let a = 0; a < attempts && rooms.length < 6; a++) {
    const w = randInt(rng, 3, 5);
    const h = randInt(rng, 3, 4);
    const x = randInt(rng, 1, W - w - 2);
    const y = randInt(rng, 1, H - h - 2);
    let floor = 0;
    for (let yy = y; yy < y + h; yy++) {
      for (let xx = x; xx < x + w; xx++) if (tiles[idx(xx, yy)] !== 0) floor += 1;
    }
    if (floor < w * h * 0.55) continue;
    if (rooms.some((r) => Math.abs(r.x - x) < 4 && Math.abs(r.y - y) < 3)) continue;
    rooms.push({ i: rooms.length, x, y, w, h, kind: "combat" });
    carveRoom(tiles, { x, y, w, h }, 2);
  }
  if (rooms.length < 3) {
    const floors: number[] = [];
    tiles.forEach((t, i) => {
      if (t !== 0) floors.push(i);
    });
    while (rooms.length < 3 && floors.length) {
      const i = floors[Math.floor(rng() * floors.length)];
      const x = Math.max(1, (i % W) - 1);
      const y = Math.max(1, Math.floor(i / W) - 1);
      rooms.push({ i: rooms.length, x, y, w: 3, h: 3, kind: "combat" });
    }
  }
  return { tiles, rooms };
}

function ensureConnected(tiles: number[], rooms: DungeonRoom[], rng: () => number): void {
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

function paintSpecials(tiles: number[], rooms: DungeonRoom[]): void {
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
    } else if (r.kind === "shop") {
      tiles[idx(cx, cy)] = 6;
    } else if (r.kind === "event") {
      tiles[idx(cx, cy)] = 7;
    } else if (r.kind === "elite") {
      tiles[idx(cx, cy)] = 5;
    }
  });
}

function enemyWaves(
  rng: () => number,
  rooms: DungeonRoom[],
  rank: RankId,
  gateId: string,
  scaled: boolean,
): { enemyIds: string[] }[] {
  const pool = POOL[rank] ?? POOL.E;
  const gate = GATES[gateId];
  const waves: { enemyIds: string[] }[] = [];
  const combatRooms = rooms.filter((r) => r.kind !== "entrance" && r.kind !== "shop" && r.kind !== "event");
  if (combatRooms.length === 0) {
    return gate.waves.map((w) => ({ enemyIds: [...w.enemyIds] }));
  }
  combatRooms.forEach((r, i) => {
    const last = i === combatRooms.length - 1;
    if (last) {
      r.kind = "boss";
      const boss = scaled ? pick(rng, pool.boss) : (gate.waves.at(-1)?.enemyIds[0] ?? pick(rng, pool.boss));
      waves.push({ enemyIds: [boss] });
      return;
    }
    if (i === combatRooms.length - 2 && combatRooms.length >= 3) {
      r.kind = "elite";
      waves.push({
        enemyIds: [pick(rng, pool.elite), pick(rng, pool.trash)],
      });
      return;
    }
    const n = 1 + (rng() > 0.45 ? 1 : 0) + (rng() > 0.75 ? 1 : 0);
    const ids: string[] = [];
    for (let k = 0; k < n; k++) ids.push(pick(rng, pool.trash));
    waves.push({ enemyIds: ids });
  });
  return waves;
}

export function generateDungeon(gateId: string, data: SaveData): Dungeon {
  const gate = GATES[gateId];
  const procedural = Boolean(gate.procedural);
  const algo: DungeonAlgo = gate.algo ?? (CAVE_GATES.has(gateId) ? "cellular" : "bsp");
  const day = dailyKey();
  const seedStr = procedural
    ? `abyss-${day}-${data.player.name}-${data.lifetime.abyss}`
    : `${gateId}-${data.gatesCleared[gateId] ?? 0}-${data.player.name}`;
  const seed = xmur3(seedStr) || 1;
  const rng = mulberry32(seed);

  let gen = algo === "cellular" ? generateCellular(rng) : generateBsp(rng);
  if (gen.rooms.length < 3) {
    gen = generateBsp(mulberry32(seed ^ 0x9e3779b9));
  }
  // Keep room count close to wave count for authored gates
  if (!procedural && gate.waves.length > 0) {
    const need = Math.max(3, gate.waves.length + 1);
    if (gen.rooms.length > need) gen.rooms = gen.rooms.slice(0, need);
  }
  ensureConnected(gen.tiles, gen.rooms, rng);

  const rank: RankId = procedural
    ? data.player.rank
    : gate.rank;
  const waves = procedural
    ? enemyWaves(rng, gen.rooms, rank, gateId, true)
    : gate.waves.map((w) => ({ enemyIds: [...w.enemyIds] }));

  if (!procedural) {
    const combat = gen.rooms.filter((_, i) => i > 0);
    combat.forEach((r, i) => {
      r.kind = i === combat.length - 1 ? "boss" : i === combat.length - 2 && combat.length > 2 ? "elite" : "combat";
    });
  }
  if (gen.rooms.length >= 4) {
    const mid = Math.max(1, Math.min(gen.rooms.length - 2, Math.floor(gen.rooms.length / 2)));
    if (gen.rooms[mid].kind !== "boss" && gen.rooms[mid].kind !== "entrance") {
      gen.rooms[mid].kind = "shop";
    }
  }
  paintSpecials(gen.tiles, gen.rooms);

  const flavor =
    algo === "cellular"
      ? "Cellular caverns. Largest chamber kept. Corridors carved to the boss."
      : "Binary space partition. Rooms in leaves, L-corridors, flood-checked.";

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
    scaled: procedural,
  };
}

export function scaleStat(base: number, rank: RankId): number {
  return Math.round(base * (1 + rankIndex(rank) * 0.28));
}

export function enemyExists(id: string): boolean {
  return Boolean(ENEMIES[id]);
}

export function algoLabel(algo: DungeonAlgo): string {
  return algo === "cellular" ? "Cellular automata" : "BSP chambers";
}
