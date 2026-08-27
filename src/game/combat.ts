import { COMBAT_SKILLS, ENEMIES, GATES, SHADOWS } from "./content";
import { flavorForWave, makeEncounter, pickEncounterId, pushMsg } from "./events";
import { derivePlayer, rankIndex, shadowHp, shadowPower, skillLv, uid } from "./formulas";
import { foldSynergies, partySynergies } from "./synergy";
import type { CombatState, CUnit, Dungeon, PendingExtract, SaveData, VfxEvent } from "./types";

function vfx(
  kind: VfxEvent["kind"],
  x: number,
  y: number,
  color: string,
  text?: string,
  life = 0.7,
): VfxEvent {
  return { id: uid("fx"), kind, x, y, color, text, life, max: life };
}

function living(units: CUnit[]): CUnit[] {
  return units.filter((u) => !u.dead && u.hp > 0);
}

function spawnEnemy(id: string, scale: number): CUnit {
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
    cd: 0.4 + Math.random() * 0.5,
    stun: 0,
    isBoss: Boolean(d.isBoss),
    extractId: d.extractId,
    dead: false,
    flash: 0,
  };
}

export function startCombat(data: SaveData, gateId: string, dungeon: Dungeon | null): CombatState {
  const gate = GATES[gateId];
  const der = derivePlayer(data);
  const syns = partySynergies(data);
  const fold = foldSynergies(syns);
  const scale = dungeon?.scaled ? 1 + rankIndex(data.player.rank) * 0.28 : 1;

  const player: CUnit = {
    id: "player",
    side: "ally",
    name: data.player.name,
    art: "/art/hero.jpg",
    hp: Math.round(der.hp * (1 + fold.hp)),
    maxHp: Math.round(der.hp * (1 + fold.hp)),
    atk: Math.round(der.atk * (1 + fold.atk)),
    def: Math.round(der.def * (1 + fold.def)),
    spd: der.spd * (1 + fold.spd * 0.5),
    cd: 0.2,
    stun: 0,
    isBoss: false,
    dead: false,
    flash: 0,
    role: "hunter",
  };
  if (skillLv(data, "armor") > 0) {
    player.hp = Math.min(player.maxHp, player.hp + Math.round(der.hp * 0.04 * skillLv(data, "armor")));
  }
  const party = data.shadows
    .filter((s) => s.assignment === "party")
    .slice(0, der.partyCap)
    .map((s) => {
      const def = SHADOWS[s.defId];
      const hp = Math.round(shadowHp(s, data) * (1 + fold.hp));
      const atk = shadowPower(s, data) * (1 + skillLv(data, "formation") * 0.06) * (1 + fold.atk);
      return {
        id: s.id,
        side: "ally" as const,
        name: def.name,
        art: def.art,
        hp,
        maxHp: hp,
        atk: Math.round(atk),
        def: Math.round(def.baseDef * (1 + (s.level - 1) * 0.08) * (1 + fold.def)),
        spd: def.spd * (1 + fold.spd),
        cd: 0.6 + Math.random() * 0.4,
        stun: 0,
        isBoss: false,
        dead: false,
        flash: 0,
        role: def.role,
      };
    });

  const sourceWaves = dungeon?.waves?.length ? dungeon.waves : gate.waves;
  const waves = sourceWaves.map((w) => ({ enemyIds: [...w.enemyIds] }));
  const first = waves.shift()!;
  const enemies = first.enemyIds.map((id) => spawnEnemy(id, scale));
  const map = dungeon ? { ...dungeon, current: Math.min(1, dungeon.rooms.length - 1) } : null;

  const vfx0: VfxEvent[] = [vfx("wave", 0.5, 0.18, "#3ea5ff", "Wave 1")];
  if (syns.length) {
    vfx0.push(vfx("synergy", 0.5, 0.28, "#7b6cff", syns.map((s) => s.name).join(" · "), 2.2));
  }

  let mana = 40 + data.player.stats.int * 6;
  const maxMana = mana;
  if (data.buffs?.tonic) mana = Math.min(maxMana, mana + Math.round(maxMana * 0.28));
  if (data.buffs?.ward) {
    player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * 0.12));
  }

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
    mana,
    maxMana,
    skillCd: { slash: 0, bind: 0, pulse: 0, step: 0 },
    auto: false,
    shake: 0,
    hitstop: 0,
    potions: Math.min(6, Math.max(1, data.potions)),
    invuln: 0,
    vfx: vfx0,
    rewards: { gold: 0, crystals: 0, essence: 0, exp: 0, clears: 0 },
    dungeon: map,
    synergyIds: syns.map((s) => s.id),
    openerUntil: fold.opener > 0 ? 8 : 0,
    encounter: null,
    messages: [
      {
        id: uid("msg"),
        kicker: "SYSTEM",
        text: `${gate.name}. ${flavorForWave(1, sourceWaves.length)}`,
        born: 0,
      },
    ],
    stagesCleared: 0,
    encounterDoneFor: 0,
  };
}

export type CombatInput = {
  skill?: "slash" | "bind" | "pulse" | "step" | "potion";
  auto?: boolean;
};

function deal(
  c: CombatState,
  target: CUnit,
  raw: number,
  critChance: number,
  color: string,
  x: number,
  data: SaveData,
  opener = false,
): void {
  if (target.dead) return;
  const juice = !data.settings.reducedJuice;
  const variance = 0.9 + Math.random() * 0.2;
  const crit = Math.random() * 100 < critChance;
  let dmg = Math.max(1, Math.round((raw - target.def * 0.35) * variance * (crit ? 1.75 : 1)));
  if (opener) dmg = Math.round(dmg * 1.32);
  target.hp -= dmg;
  target.flash = 0.12;
  const text = data.settings.damageNumbers ? `${crit ? "CRIT " : ""}${dmg}` : undefined;
  c.vfx.push(vfx(crit ? "crit" : "hit", x, 0.42 + Math.random() * 0.1, color, text));
  if (juice) {
    c.vfx.push(
      vfx("spark", x + (Math.random() - 0.5) * 0.08, 0.46 + Math.random() * 0.08, color, undefined, 0.35),
    );
  }
  const shakeAmt = juice ? (crit ? 0.45 : 0.22) : crit ? 0.12 : 0.05;
  c.shake = Math.min(1, c.shake + shakeAmt);
  c.hitstop = Math.max(c.hitstop, juice ? (crit ? 0.07 : 0.035) : 0.01);
  if (target.hp <= 0) {
    target.hp = 0;
    target.dead = true;
    c.vfx.push(vfx("death", x, 0.48, color, target.name));
  }
}

function firstFoe(c: CombatState): CUnit | undefined {
  return living(c.enemies)[0];
}

function tryExtract(c: CombatState, data: SaveData, unit: CUnit): void {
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
      guaranteed: guaranteed || unit.isBoss,
    };
  }
}

function nextWaveOrWin(c: CombatState, data: SaveData): void {
  if (living(c.enemies).length > 0) return;
  if (c.encounter) return;
  if (c.pendingWaves.length > 0) {
    if (c.encounterDoneFor !== c.wave) {
      const encId = pickEncounterId(c.gateId, c.wave, c.waveCount, data);
      if (encId) {
        const enc = makeEncounter(encId, data, c.gateId);
        if (enc) {
          c.encounter = enc;
          c.stagesCleared += 1;
          const shopRoom = c.dungeon?.rooms.findIndex((r) => r.kind === "shop") ?? -1;
          if (enc.kind === "shop" && c.dungeon && shopRoom >= 0) {
            c.dungeon.current = shopRoom;
          }
          pushMsg(
            c,
            enc.kind === "shop" ? "ENCOUNTER" : "SYSTEM",
            enc.kind === "shop" ? "A stall that should not exist." : flavorForWave(c.wave, c.waveCount),
          );
          return;
        }
      }
    }
    const w = c.pendingWaves.shift()!;
    c.wave += 1;
    const scale = c.dungeon?.scaled ? 1 + rankIndex(data.player.rank) * 0.28 : 1;
    c.enemies = w.enemyIds.map((id) => spawnEnemy(id, scale));
    if (c.dungeon) {
      const combatRooms = c.dungeon.rooms.filter(
        (r) => r.kind !== "entrance" && r.kind !== "shop" && r.kind !== "event",
      );
      const idx = Math.min(c.wave - 1, combatRooms.length - 1);
      const room = combatRooms[idx];
      if (room) c.dungeon.current = room.i;
    }
    c.vfx.push(vfx("wave", 0.5, 0.2, "#3ea5ff", `Wave ${c.wave}`, 1.1));
    pushMsg(c, "SYSTEM", flavorForWave(c.wave, c.waveCount));
    return;
  }
  c.result = "victory";
  c.stagesCleared += 1;
  const gate = GATES[c.gateId];
  const ri = c.dungeon?.scaled ? rankIndex(data.player.rank) : 0;
  const m = 1 + ri * 0.35;
  c.rewards = {
    gold: Math.round(gate.rewards.gold * m),
    crystals: Math.round(gate.rewards.crystals * m),
    essence: Math.round(gate.rewards.essence * m),
    exp: Math.round(gate.rewards.exp * m),
    clears: 1,
  };
  pushMsg(c, "SYSTEM", "Gate neutralized. Collect spoils.");
}

function pulseBonus(c: CombatState): number {
  if (c.synergyIds.includes("coven")) return 0.22;
  return 0;
}

function manaBonus(c: CombatState): number {
  if (c.synergyIds.includes("coven")) return 0.28;
  return 0;
}

function openerOn(c: CombatState): boolean {
  return c.openerUntil > 0 && c.t < c.openerUntil;
}

function cast(c: CombatState, data: SaveData, skill: CombatInput["skill"]): void {
  if (!skill || c.result !== "ongoing") return;
  const der = derivePlayer(data);
  const player = c.allies.find((a) => a.id === "player");
  if (!player || player.dead) return;

  if (skill === "potion") {
    if (c.potions <= 0) return;
    c.potions -= 1;
    const heal = Math.round(player.maxHp * 0.32);
    player.hp = Math.min(player.maxHp, player.hp + heal);
    c.vfx.push(vfx("heal", 0.22, 0.4, "#3ecf8e", `+${heal}`));
    return;
  }

  const spec = COMBAT_SKILLS.find((s) => s.id === skill);
  if (!spec) return;
  if (c.skillCd[skill] > 0) return;
  if (c.mana < spec.mana) return;
  c.mana -= spec.mana;
  c.skillCd[skill] = spec.cd * (1 - skillLv(data, "overclock") * 0.04);
  const open = openerOn(c);

  if (skill === "slash") {
    const t = firstFoe(c);
    if (!t) return;
    c.vfx.push(vfx("slash", 0.72, 0.5, "#3ea5ff"));
    let raw = player.atk * (1.35 + skillLv(data, "fatal") * 0.12);
    if (skillLv(data, "limit") > 0 && t.hp / t.maxHp < 0.18) raw *= 1.8 + skillLv(data, "limit") * 0.4;
    deal(c, t, raw, der.crit + 8 + (c.synergyIds.includes("ambush") ? 10 : 0), "#3ea5ff", 0.74, data, open);
    if (t.dead) tryExtract(c, data, t);
  } else if (skill === "bind") {
    const t = firstFoe(c);
    if (!t) return;
    c.vfx.push(vfx("bind", 0.74, 0.48, "#7b6cff"));
    t.stun = 1.8 + skillLv(data, "exchange") * 0.15;
    deal(c, t, player.atk * 0.55, der.crit * 0.5, "#7b6cff", 0.74, data, open);
    if (t.dead) tryExtract(c, data, t);
  } else if (skill === "pulse") {
    c.vfx.push(vfx("pulse", 0.5, 0.5, "#7b6cff"));
    const bonus = 1 + skillLv(data, "domain") * 0.2 + skillLv(data, "dominion") * 0.05 + pulseBonus(c);
    const army = c.allies.filter((a) => a.id !== "player" && !a.dead).length;
    const raw = (player.atk * 0.7 + army * 8) * bonus;
    for (const t of living(c.enemies)) {
      deal(c, t, raw, der.crit * 0.7, "#7b6cff", 0.7 + Math.random() * 0.15, data, open);
      if (t.dead) tryExtract(c, data, t);
    }
  } else if (skill === "step") {
    c.vfx.push(vfx("step", 0.22, 0.5, "#e8edf7"));
    c.invuln = 0.45 + skillLv(data, "exchange") * 0.12;
    player.cd = Math.max(0, player.cd - 0.4);
  }
}

function autoCast(c: CombatState, data: SaveData): void {
  if (!c.auto) return;
  const player = c.allies.find((a) => a.id === "player");
  if (player && !player.dead && c.potions > 0 && player.hp / player.maxHp < 0.38) {
    cast(c, data, "potion");
    return;
  }
  const foes = living(c.enemies).length;
  if (c.skillCd.pulse <= 0 && c.mana >= 36 && foes >= 2) {
    cast(c, data, "pulse");
    return;
  }
  const boss = living(c.enemies).find((e) => e.isBoss);
  if (boss && c.skillCd.bind <= 0 && c.mana >= 28) {
    cast(c, data, "bind");
    return;
  }
  if (c.skillCd.slash <= 0 && c.mana >= 18) {
    cast(c, data, "slash");
  }
}

export function stepCombat(c: CombatState, data: SaveData, dtRaw: number, input: CombatInput): CombatState {
  if (c.result !== "ongoing") {
    c.vfx = c.vfx.filter((v) => v.life > 0);
    return c;
  }
  const dt0 = Math.min(0.05, dtRaw);
  if (input.auto !== undefined) c.auto = input.auto;

  if (c.encounter) {
    c.t += dt0 * 0.35;
    c.shake = Math.max(0, c.shake - dt0 * 2.2);
    c.vfx.forEach((v) => {
      v.life -= dt0;
    });
    c.vfx = c.vfx.filter((v) => v.life > 0);
    return c;
  }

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
  const regen = (6 + data.player.stats.int * 0.4 + skillLv(data, "overclock") * 1.2) * (1 + manaBonus(c)) * dt;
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
        const crit = u.id === "player" ? der.crit + ambushCrit : 8 + ambushCrit * 0.5;
        deal(c, t, u.atk, crit, u.id === "player" ? "#3ea5ff" : "#7b6cff", 0.74, data, open);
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
        c.vfx.push(vfx("step", 0.22, 0.42, "#e8edf7", "MISS"));
        continue;
      }
      const target = living(c.allies).sort((a, b) => {
        const ta = a.role === "tank" || a.role === "knight" ? -1 : 0;
        const tb = b.role === "tank" || b.role === "knight" ? -1 : 0;
        return ta - tb;
      })[0];
      if (target) {
        deal(c, target, u.atk, 4, "#e85d5d", target.id === "player" ? 0.24 : 0.32, data);
        if (target.dead && target.id === "player") {
          c.result = "defeat";
        }
      }
    }
  }

  for (const a of c.allies) {
    if (a.role === "support" && !a.dead && player && !player.dead) {
      if (Math.floor(c.t * 2) !== Math.floor((c.t - dt) * 2)) {
        const extra = c.synergyIds.includes("bastion") ? 0.28 : 0.15;
        player.hp = Math.min(player.maxHp, player.hp + Math.round(a.atk * extra));
      }
    }
  }

  nextWaveOrWin(c, data);
  c.vfx.forEach((v) => {
    v.life -= dt;
  });
  c.vfx = c.vfx.filter((v) => v.life > 0).slice(-48);
  return c;
}

export function pendingExtractFromCombat(c: CombatState): PendingExtract | null {
  return c.extractOffer;
}
