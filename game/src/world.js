// Ember Banner: all rules live here, rendering and input live elsewhere.
// A three-chapter turn-based tactics campaign: four heroes, terrain that
// matters, flanking, counterattacks, skills with cooldowns, an enemy AI
// that hunts, kites and finishes the wounded, reinforcements and a boss.
export const COLS = 12;
export const ROWS = 9;

export const TERRAIN = {
  '.': { name: 'Plain', cost: 1, def: 0, evade: 0, desc: 'Open ground. No bonus.' },
  F: { name: 'Forest', cost: 2, def: 2, evade: 15, desc: 'Slow going. +2 DEF, +15 evade.' },
  H: { name: 'Hill', cost: 2, def: 1, evade: 10, desc: '+1 DEF, +10 evade. Ranged units gain +1 range here.' },
  '~': { name: 'River', cost: 99, def: 0, evade: 0, desc: 'Impassable. Cross at a bridge.' },
  '=': { name: 'Bridge', cost: 1, def: 0, evade: 0, desc: 'A narrow crossing. No bonus.' },
  '#': { name: 'Ruins', cost: 99, def: 0, evade: 0, desc: 'Broken walls. Impassable, blocks ranged fire.' },
  '+': { name: 'Fort', cost: 1, def: 3, evade: 20, desc: '+3 DEF, +20 evade, heals 6 HP each round.' },
};

export const CLASSES = {
  knight: { label: 'Knight', hp: 36, atk: 11, def: 5, move: 4, rmin: 1, rmax: 1, crit: 10,
    skill: 'Shield Bash', skillDesc: 'Melee, +3 damage and stuns for a round. Cooldown 3.', color: '#d8b25c' },
  archer: { label: 'Archer', hp: 27, atk: 10, def: 2, move: 5, rmin: 2, rmax: 3, crit: 18,
    skill: 'Volley', skillDesc: 'Range 2-4. Hits the target and adjacent foes, no counter. Cooldown 3.', color: '#7fc46a' },
  mage: { label: 'Mage', hp: 25, atk: 12, def: 1, move: 4, rmin: 1, rmax: 2, crit: 12,
    skill: 'Fireball', skillDesc: 'Range 2-3. +2 damage, splash to adjacent foes, no counter. Cooldown 3.', color: '#b48ce8' },
  cleric: { label: 'Cleric', hp: 29, atk: 8, def: 3, move: 4, rmin: 1, rmax: 2, crit: 8,
    skill: 'Mend', skillDesc: 'Heal an ally (or self) for 15 HP, range 0-3. Cooldown 2.', color: '#f2e3b3' },
  raider: { label: 'Raider', hp: 25, atk: 8, def: 3, move: 4, rmin: 1, rmax: 1, crit: 10, color: '#c65b4a' },
  skirmisher: { label: 'Skirmisher', hp: 20, atk: 8, def: 2, move: 6, rmin: 1, rmax: 1, crit: 22, color: '#d98a4b' },
  hexer: { label: 'Hexer', hp: 20, atk: 9, def: 1, move: 4, rmin: 1, rmax: 2, crit: 10, color: '#9a5fb0' },
  brute: { label: 'Brute', hp: 40, atk: 12, def: 5, move: 3, rmin: 1, rmax: 1, crit: 8, color: '#a03d34' },
  warlord: { label: 'Warlord', hp: 56, atk: 14, def: 6, move: 4, rmin: 1, rmax: 1, crit: 12, color: '#7e2430' },
};

const HEROES = [
  { cls: 'knight', name: 'Bram', x: 1, y: 4 },
  { cls: 'archer', name: 'Wren', x: 1, y: 2 },
  { cls: 'mage', name: 'Sable', x: 0, y: 5 },
  { cls: 'cleric', name: 'Odile', x: 1, y: 6 },
];

export const MAPS = [
  {
    title: 'Chapter I — Verdant Crossing',
    objective: 'Rout the raiding party holding the bridge.',
    objectiveType: 'rout',
    rows: [
      '..F...~..F..',
      '.F....~...#.',
      '..HH..~.F...',
      '.F....~.....',
      '....F=..+F..',
      '..F...~..H..',
      '....H.~.....',
      '.#....~.F...',
      '..F...~...F.',
    ],
    heroes: HEROES,
    enemies: [
      { cls: 'raider', name: 'Raider', x: 8, y: 4 },
      { cls: 'skirmisher', name: 'Skirmisher', x: 9, y: 2 },
      { cls: 'hexer', name: 'Hexer', x: 10, y: 5 },
      { cls: 'raider', name: 'Raider', x: 9, y: 7 },
      { cls: 'brute', name: 'Brute', x: 10, y: 3 },
    ],
    reinforcements: null,
  },
  {
    title: 'Chapter II — Ashen Ford',
    objective: 'Rout the ash-company. Watch the east road — more are coming.',
    objectiveType: 'rout',
    rows: [
      '..F..H..##..',
      '.F...H....F.',
      '....F...F...',
      '.##....#....',
      '...F..~~=~~.',
      '..H....F....',
      '.F..##....H.',
      '....F...+...',
      '..H....F..F.',
    ],
    heroes: [
      { cls: 'knight', name: 'Bram', x: 1, y: 4 },
      { cls: 'archer', name: 'Wren', x: 1, y: 1 },
      { cls: 'mage', name: 'Sable', x: 0, y: 6 },
      { cls: 'cleric', name: 'Odile', x: 1, y: 7 },
    ],
    enemies: [
      { cls: 'raider', name: 'Raider', x: 7, y: 2 },
      { cls: 'skirmisher', name: 'Skirmisher', x: 8, y: 5 },
      { cls: 'hexer', name: 'Hexer', x: 9, y: 3 },
      { cls: 'raider', name: 'Raider', x: 8, y: 7 },
      { cls: 'brute', name: 'Brute', x: 9, y: 5 },
      { cls: 'skirmisher', name: 'Skirmisher', x: 10, y: 1 },
      { cls: 'hexer', name: 'Hexer', x: 10, y: 7 },
    ],
    reinforcements: {
      round: 3,
      units: [
        { cls: 'raider', name: 'Raider', x: 11, y: 4 },
        { cls: 'skirmisher', name: 'Skirmisher', x: 11, y: 6 },
      ],
    },
  },
  {
    title: 'Chapter III — The Ember Keep',
    objective: 'Defeat Warlord Vesskar. His guard need not fall with him.',
    objectiveType: 'boss',
    rows: [
      '..F...##..F.',
      '.F....#.....',
      '...HH.#.+...',
      '......#.....',
      '..F...=..+..',
      '......#.....',
      '...HH.#.+...',
      '.F....#.....',
      '..F...##..F.',
    ],
    heroes: [
      { cls: 'knight', name: 'Bram', x: 2, y: 4 },
      { cls: 'archer', name: 'Wren', x: 1, y: 2 },
      { cls: 'mage', name: 'Sable', x: 1, y: 6 },
      { cls: 'cleric', name: 'Odile', x: 2, y: 5 },
    ],
    enemies: [
      { cls: 'warlord', name: 'Vesskar', x: 9, y: 4, boss: true },
      { cls: 'brute', name: 'Brute', x: 8, y: 3 },
      { cls: 'raider', name: 'Raider', x: 8, y: 5 },
      { cls: 'hexer', name: 'Hexer', x: 10, y: 2 },
      { cls: 'hexer', name: 'Hexer', x: 10, y: 6 },
      { cls: 'skirmisher', name: 'Skirmisher', x: 7, y: 1 },
      { cls: 'skirmisher', name: 'Skirmisher', x: 7, y: 7 },
      { cls: 'raider', name: 'Raider', x: 9, y: 7 },
    ],
    reinforcements: {
      round: 4,
      units: [
        { cls: 'raider', name: 'Raider', x: 11, y: 0 },
        { cls: 'raider', name: 'Raider', x: 11, y: 8 },
      ],
    },
  },
];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const key = (x, y) => `${x},${y}`;
export const manhattan = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

let nextId = 1;
function makeUnit(spec, side) {
  const c = CLASSES[spec.cls];
  return {
    id: nextId++, side, cls: spec.cls, name: spec.name, boss: !!spec.boss,
    x: spec.x, y: spec.y, px: 0, py: 0, lungeX: 0, lungeY: 0,
    hp: c.hp, maxhp: c.hp, atk: c.atk, def: c.def, move: c.move,
    rmin: c.rmin, rmax: c.rmax, crit: c.crit,
    level: 1, xp: 0, acted: false, moved: false, defending: false,
    stunned: false, cd: 0, alive: true, flash: 0, seed: (spec.x * 7 + spec.y * 13) % 10,
  };
}

export class Game {
  constructor(seed = 1, audio = null) {
    this.seed = seed;
    this.rng = mulberry32(seed);
    this.audio = audio;
    this.screen = 'title'; // title | intro | play | win | lose | campaign
    this.chapter = 0;
    this.round = 1;
    this.phase = 'player'; // player | enemy
    this.units = [];
    this.selectedId = null;
    this.mode = 'move'; // move | skill
    this.cursor = { x: 1, y: 4 };
    this.hover = null;
    this.reachable = new Map();
    this.log = [];
    this.score = 0;
    this.potions = 3;
    this.kills = 0;
    this.totalRounds = 0;
    this.anims = [];
    this.floaters = [];
    this.particles = [];
    this.projectiles = [];
    this.banner = null;
    this.shake = 0;
    this.time = 0;
    this.help = false;
    this.paused = false;
    this.enemyQueue = [];
    this.enemyTimer = 0;
    this.undo = null;
    this.message = '';
    this.heroCarry = null;
    this.reinforced = false;
    this.pendingCheck = false;
    this.lastChapterScore = 0;
    this.loadChapter(0, true);
    this.screen = 'title';
  }

  get map() { return MAPS[this.chapter]; }
  heroes() { return this.units.filter((u) => u.side === 'hero' && u.alive); }
  enemies() { return this.units.filter((u) => u.side === 'enemy' && u.alive); }
  unitById(id) { return this.units.find((u) => u.id === id) || null; }
  selected() { return this.selectedId ? this.unitById(this.selectedId) : null; }
  unitAt(x, y) { return this.units.find((u) => u.alive && u.x === x && u.y === y) || null; }
  terrainAt(x, y) {
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return '#';
    return this.map.rows[y][x];
  }
  terrainInfo(x, y) { return TERRAIN[this.terrainAt(x, y)]; }
  busy() { return this.anims.length > 0; }

  logMsg(text) {
    this.log.unshift(text);
    if (this.log.length > 30) this.log.length = 30;
    this.message = text;
  }
  floater(x, y, text, color = '#fff') {
    this.floaters.push({ x, y, text, color, t: 0, dur: 1.25 });
  }
  burst(x, y, color, n = 14) {
    for (let i = 0; i < n; i += 1) {
      const a = this.rng() * Math.PI * 2;
      const sp = 0.6 + this.rng() * 1.8;
      this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.8, t: 0, dur: 0.5 + this.rng() * 0.5, color });
    }
  }
  showBanner(text, sub = '') { this.banner = { text, sub, t: 0, dur: 1.6 }; }

  startCampaign() {
    this.rng = mulberry32(this.seed);
    this.score = 0; this.potions = 3; this.kills = 0; this.totalRounds = 0;
    this.heroCarry = null;
    this.loadChapter(0, true);
    this.screen = 'intro';
  }

  loadChapter(index, fresh = false) {
    this.chapter = index;
    this.round = 1;
    this.phase = 'player';
    this.selectedId = null;
    this.mode = 'move';
    this.anims = []; this.floaters = []; this.particles = []; this.projectiles = [];
    this.enemyQueue = []; this.undo = null; this.reinforced = false;
    this.log = [];
    const map = this.map;
    const heroes = map.heroes.map((s) => makeUnit(s, 'hero'));
    if (!fresh && this.heroCarry) {
      heroes.forEach((h, i) => {
        const c = this.heroCarry[i];
        if (!c) return;
        h.level = c.level; h.xp = c.xp; h.maxhp = c.maxhp; h.atk = c.atk; h.def = c.def;
        h.hp = c.alive ? Math.min(c.maxhp, c.hp + Math.ceil(c.maxhp * 0.5)) : Math.ceil(c.maxhp * 0.6);
      });
    }
    this.units = [...heroes, ...map.enemies.map((s) => makeUnit(s, 'enemy'))];
    this.cursor = { x: heroes[0].x, y: heroes[0].y };
    this.logMsg(map.objective);
    this.message = 'Click a hero to move and attack. E ends the turn.';
  }

  beginChapter() {
    this.screen = 'play';
    this.showBanner(this.map.title, this.map.objective);
    if (this.audio) this.audio.horn();
  }

  // Dijkstra over terrain costs. Enemies block passage; allies may be
  // passed through but not stopped on.
  reachableFor(unit) {
    const dist = new Map();
    const prev = new Map();
    const start = key(unit.x, unit.y);
    dist.set(start, 0);
    const queue = [{ x: unit.x, y: unit.y, c: 0 }];
    while (queue.length) {
      queue.sort((a, b) => a.c - b.c);
      const cur = queue.shift();
      if (cur.c > dist.get(key(cur.x, cur.y))) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cur.x + dx; const ny = cur.y + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
        const terr = this.terrainInfo(nx, ny);
        if (terr.cost >= 99) continue;
        const occ = this.unitAt(nx, ny);
        if (occ && occ.side !== unit.side) continue;
        const nc = cur.c + terr.cost;
        if (nc > unit.move) continue;
        const k = key(nx, ny);
        if (dist.has(k) && dist.get(k) <= nc) continue;
        dist.set(k, nc);
        prev.set(k, key(cur.x, cur.y));
        queue.push({ x: nx, y: ny, c: nc });
      }
    }
    const out = new Map();
    for (const [k, c] of dist) {
      const [x, y] = k.split(',').map(Number);
      const occ = this.unitAt(x, y);
      if (occ && occ.id !== unit.id) continue;
      const path = [];
      let cur = k;
      while (cur && cur !== start) {
        const [px, py] = cur.split(',').map(Number);
        path.unshift({ x: px, y: py });
        cur = prev.get(cur);
      }
      out.set(k, { x, y, cost: c, path });
    }
    return out;
  }

  effectiveRange(unit) {
    let rmax = unit.rmax;
    if (unit.rmax > 1 && this.terrainAt(unit.x, unit.y) === 'H') rmax += 1;
    return { rmin: unit.rmin, rmax };
  }

  hasLineOfSight(a, b) {
    if (manhattan(a, b) <= 1) return true;
    const steps = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) * 2;
    for (let i = 1; i < steps; i += 1) {
      const x = Math.round(a.x + ((b.x - a.x) * i) / steps);
      const y = Math.round(a.y + ((b.y - a.y) * i) / steps);
      if ((x !== a.x || y !== a.y) && (x !== b.x || y !== b.y) && this.terrainAt(x, y) === '#') return false;
    }
    return true;
  }

  inRange(attacker, target, rmin, rmax) {
    const d = manhattan(attacker, target);
    return d >= rmin && d <= rmax && this.hasLineOfSight(attacker, target);
  }

  attackTargets(unit) {
    const { rmin, rmax } = this.effectiveRange(unit);
    const foes = unit.side === 'hero' ? this.enemies() : this.heroes();
    return foes.filter((f) => this.inRange(unit, f, rmin, rmax));
  }

  skillRange(unit) {
    if (unit.cls === 'knight') return { rmin: 1, rmax: 1 };
    if (unit.cls === 'archer') return { rmin: 2, rmax: 4 };
    if (unit.cls === 'mage') return { rmin: 2, rmax: 3 };
    return { rmin: 0, rmax: 3 }; // cleric Mend
  }

  skillTargets(unit) {
    if (unit.cd > 0) return [];
    const { rmin, rmax } = this.skillRange(unit);
    if (unit.cls === 'cleric') {
      return this.heroes().filter((h) => manhattan(unit, h) >= rmin && manhattan(unit, h) <= rmax && h.hp < h.maxhp);
    }
    return this.enemies().filter((f) => this.inRange(unit, f, rmin, rmax));
  }

  isFlanked(attacker, defender) {
    return this.units.some((u) => u.alive && u.side === attacker.side && u.id !== attacker.id
      && manhattan(u, defender) === 1);
  }

  // The exact numbers the panel shows before you commit.
  forecast(attacker, defender, skill = false) {
    const terr = this.terrainInfo(defender.x, defender.y);
    const flank = this.isFlanked(attacker, defender);
    let bonus = 0;
    if (skill && attacker.cls === 'knight') bonus = 3;
    if (skill && attacker.cls === 'mage') bonus = 2;
    if (skill && attacker.cls === 'archer') bonus = -2;
    const enrage = defender.boss && defender.hp <= defender.maxhp / 2 ? 0 : 0;
    const atkVal = attacker.atk + (attacker.boss && attacker.hp <= attacker.maxhp / 2 ? 3 : 0);
    const dmg = Math.max(1, atkVal + bonus + (flank ? 2 : 0) - defender.def - terr.def - (defender.defending ? 4 : 0) + enrage);
    const hit = Math.max(50, Math.min(98, 90 - terr.evade + (flank ? 10 : 0)));
    let counter = null;
    const noCounter = skill && (attacker.cls === 'mage' || attacker.cls === 'archer');
    if (!noCounter && !defender.stunned) {
      const { rmin, rmax } = this.effectiveRange(defender);
      if (this.inRange(defender, attacker, rmin, rmax)) {
        const aTerr = this.terrainInfo(attacker.x, attacker.y);
        const dAtk = defender.atk + (defender.boss && defender.hp <= defender.maxhp / 2 ? 3 : 0);
        counter = {
          dmg: Math.max(1, Math.round((dAtk - attacker.def - aTerr.def - (attacker.defending ? 4 : 0)) * 0.7)),
          hit: Math.max(50, Math.min(98, 90 - aTerr.evade)),
        };
      }
    }
    return { dmg, hit, crit: attacker.crit, flank, counter, terrain: terr.name };
  }

  select(unit) {
    this.selectedId = unit ? unit.id : null;
    this.mode = 'move';
    this.reachable = unit && !unit.moved ? this.reachableFor(unit) : new Map();
    if (unit) this.cursor = { x: unit.x, y: unit.y };
    if (unit && this.audio) this.audio.select();
  }

  gainXp(unit, amount) {
    if (unit.side !== 'hero' || !unit.alive) return;
    unit.xp += amount;
    while (unit.xp >= 100) {
      unit.xp -= 100;
      unit.level += 1;
      unit.maxhp += 4; unit.atk += 2; unit.def += 1;
      unit.hp = Math.min(unit.maxhp, unit.hp + 10);
      this.floater(unit.x, unit.y - 0.6, `LEVEL ${unit.level}!`, '#ffd76a');
      this.burst(unit.x, unit.y, '#ffd76a', 18);
      this.logMsg(`${unit.name} reached level ${unit.level}!`);
      if (this.audio) this.audio.level();
    }
  }

  applyDamage(attacker, defender, skill = false, splash = false) {
    const f = this.forecast(attacker, defender, skill);
    const dmg = splash ? Math.max(1, Math.ceil(f.dmg / 2)) : f.dmg;
    const roll = this.rng() * 100;
    if (roll > f.hit) {
      this.floater(defender.x, defender.y - 0.5, 'MISS', '#cfd8e3');
      this.logMsg(`${attacker.name} missed ${defender.name}.`);
      if (this.audio) this.audio.miss();
      return { hit: false, killed: false };
    }
    const crit = this.rng() * 100 < f.crit;
    const dealt = crit ? Math.ceil(dmg * 1.5) : dmg;
    defender.hp -= dealt;
    defender.flash = 0.25;
    this.floater(defender.x, defender.y - 0.5, crit ? `${dealt} CRIT!` : `${dealt}`, crit ? '#ffb347' : '#ffffff');
    this.burst(defender.x, defender.y, defender.side === 'hero' ? '#7fd4ff' : '#ff9a7a', crit ? 20 : 12);
    this.logMsg(`${attacker.name} hit ${defender.name} for ${dealt}${crit ? ' (critical)' : ''}.`);
    if (this.audio) this.audio.hurt();
    if (skill && attacker.cls === 'knight' && defender.hp > 0) {
      defender.stunned = true;
      this.floater(defender.x, defender.y - 1.1, 'STUNNED', '#ffe28a');
      this.logMsg(`${defender.name} is stunned and will lose a turn.`);
    }
    let killed = false;
    if (defender.hp <= 0) {
      defender.hp = 0;
      defender.alive = false;
      killed = true;
      this.burst(defender.x, defender.y, '#e8e2d0', 26);
      this.logMsg(`${defender.name} has fallen.`);
      if (this.audio) this.audio.death();
      if (defender.side === 'enemy') {
        this.kills += 1;
        this.score += defender.boss ? 500 : 100;
      }
    }
    return { hit: true, killed, dealt };
  }

  // Queue a strike animation; damage lands at the impact moment.
  queueStrike(attacker, defender, skill = false, splashTargets = []) {
    const ranged = manhattan(attacker, defender) > 1;
    this.anims.push({
      type: 'strike', t: 0, dur: ranged ? 0.55 : 0.45, attacker, defender, skill, splashTargets, impacted: false,
    });
    if (this.audio) {
      if (skill && attacker.cls === 'mage') this.audio.magic();
      else if (attacker.cls === 'archer') this.audio.bow();
      else if (attacker.cls === 'mage' || attacker.cls === 'hexer') this.audio.magic();
      else this.audio.sword();
    }
  }

  resolveStrike(anim) {
    const { attacker, defender, skill } = anim;
    if (!defender.alive) return;
    const result = this.applyDamage(attacker, defender, skill);
    if (attacker.side === 'hero') this.gainXp(attacker, result.killed ? 34 : 14);
    for (const extra of anim.splashTargets) {
      if (extra.alive && extra.id !== defender.id) {
        const r = this.applyDamage(attacker, extra, skill, true);
        if (attacker.side === 'hero' && r.killed) this.gainXp(attacker, 20);
      }
    }
    // Counterattack, if the defender stands and can reach back.
    const f = this.forecast(attacker, defender, skill);
    if (defender.alive && f.counter && attacker.alive) {
      this.queueCounter(defender, attacker, f.counter);
    }
    this.pendingCheck = true;
  }

  queueCounter(defender, attacker, counter) {
    this.anims.push({ type: 'counter', t: 0, dur: 0.45, attacker: defender, defender: attacker, counter, impacted: false });
  }

  resolveCounter(anim) {
    const { attacker, defender, counter } = anim;
    if (!attacker.alive || !defender.alive) return;
    if (this.rng() * 100 > counter.hit) {
      this.floater(defender.x, defender.y - 0.5, 'MISS', '#cfd8e3');
      this.logMsg(`${attacker.name} countered and missed.`);
      return;
    }
    defender.hp -= counter.dmg;
    defender.flash = 0.25;
    this.floater(defender.x, defender.y - 0.5, `${counter.dmg}`, '#ffd0c2');
    this.logMsg(`${attacker.name} countered ${defender.name} for ${counter.dmg}.`);
    if (this.audio) this.audio.hurt();
    if (defender.hp <= 0) {
      defender.hp = 0; defender.alive = false;
      this.burst(defender.x, defender.y, '#e8e2d0', 26);
      this.logMsg(`${defender.name} has fallen.`);
      if (this.audio) this.audio.death();
      if (defender.side === 'enemy') { this.kills += 1; this.score += defender.boss ? 500 : 100; }
    }
    this.pendingCheck = true;
  }

  finishUnit(unit) {
    unit.acted = true;
    if (this.selectedId === unit.id) this.select(null);
    this.undo = null;
    if (this.phase === 'player' && this.heroes().every((h) => h.acted)) {
      this.logMsg('All heroes have acted. Press E to end the turn.');
    }
  }

  doMove(unit, dest) {
    const info = this.reachable.get(key(dest.x, dest.y));
    if (!info || (dest.x === unit.x && dest.y === unit.y)) return false;
    this.undo = { unitId: unit.id, x: unit.x, y: unit.y };
    unit.moved = true;
    this.reachable = new Map();
    this.anims.push({ type: 'move', t: 0, dur: Math.max(0.22, info.path.length * 0.13), unit, path: info.path, from: { x: unit.x, y: unit.y } });
    unit.x = dest.x; unit.y = dest.y;
    this.cursor = { x: dest.x, y: dest.y };
    if (this.audio) this.audio.move();
    return true;
  }

  undoMove() {
    const unit = this.selected();
    if (!unit || !this.undo || this.undo.unitId !== unit.id || unit.acted || this.busy()) return false;
    unit.x = this.undo.x; unit.y = this.undo.y;
    unit.moved = false;
    this.undo = null;
    this.reachable = this.reachableFor(unit);
    this.cursor = { x: unit.x, y: unit.y };
    this.logMsg(`${unit.name} stepped back.`);
    return true;
  }

  doAttack(unit, target, skill = false) {
    let splash = [];
    if (skill && (unit.cls === 'mage' || unit.cls === 'archer')) {
      splash = this.enemies().filter((e) => e.id !== target.id && manhattan(e, target) === 1);
    }
    if (skill) unit.cd = unit.cls === 'cleric' ? 2 : 3;
    this.queueStrike(unit, target, skill, splash);
    this.finishUnit(unit);
  }

  doHeal(unit, target) {
    const amount = Math.min(15, target.maxhp - target.hp);
    target.hp += amount;
    unit.cd = 2;
    this.floater(target.x, target.y - 0.5, `+${amount}`, '#9fe8a8');
    this.burst(target.x, target.y, '#9fe8a8', 16);
    this.logMsg(`${unit.name} mended ${target.name} for ${amount} HP.`);
    if (this.audio) this.audio.heal();
    this.gainXp(unit, 16);
    this.finishUnit(unit);
  }

  doDefend(unit) {
    unit.defending = true;
    this.floater(unit.x, unit.y - 0.5, 'DEFENDING', '#a8c8ff');
    this.logMsg(`${unit.name} braces behind a guard (+4 DEF).`);
    if (this.audio) this.audio.click();
    this.finishUnit(unit);
  }

  doWait(unit) {
    this.logMsg(`${unit.name} waits.`);
    this.finishUnit(unit);
  }

  doPotion(unit) {
    if (this.potions <= 0 || unit.hp >= unit.maxhp) return false;
    this.potions -= 1;
    const amount = Math.min(16, unit.maxhp - unit.hp);
    unit.hp += amount;
    this.floater(unit.x, unit.y - 0.5, `+${amount}`, '#9fe8a8');
    this.burst(unit.x, unit.y, '#ffd76a', 12);
    this.logMsg(`${unit.name} drank a potion (+${amount} HP). ${this.potions} left.`);
    if (this.audio) this.audio.heal();
    this.finishUnit(unit);
    return true;
  }

  toggleSkill() {
    const unit = this.selected();
    if (!unit || unit.acted || this.busy()) return;
    if (unit.cd > 0) { this.logMsg(`${CLASSES[unit.cls].skill} is ready in ${unit.cd} round${unit.cd > 1 ? 's' : ''}.`); return; }
    this.mode = this.mode === 'skill' ? 'move' : 'skill';
    if (this.audio) this.audio.click();
    this.message = this.mode === 'skill'
      ? `${CLASSES[unit.cls].skill}: ${CLASSES[unit.cls].skillDesc}`
      : 'Click a blue tile to move, a red-ringed enemy to attack.';
  }

  // One click on a board tile during the player phase.
  clickTile(x, y) {
    if (this.screen !== 'play' || this.phase !== 'player' || this.busy() || this.help || this.paused) return;
    this.cursor = { x, y };
    const clicked = this.unitAt(x, y);
    const unit = this.selected();
    if (unit && !unit.acted) {
      if (this.mode === 'skill') {
        const targets = this.skillTargets(unit);
        const target = targets.find((t) => t.x === x && t.y === y);
        if (target) {
          if (unit.cls === 'cleric') this.doHeal(unit, target);
          else this.doAttack(unit, target, true);
          return;
        }
        this.mode = 'move';
        this.logMsg('Skill cancelled.');
        return;
      }
      if (clicked && clicked.side === 'enemy' && this.attackTargets(unit).includes(clicked)) {
        this.doAttack(unit, clicked, false);
        return;
      }
      if (!unit.moved && this.reachable.has(key(x, y)) && !(x === unit.x && y === unit.y)) {
        this.doMove(unit, { x, y });
        return;
      }
    }
    if (clicked && clicked.side === 'hero' && !clicked.acted) {
      this.select(clicked);
      this.message = `${clicked.name} the ${CLASSES[clicked.cls].label}: blue tiles are movement, red rings are in range. Q skill, D defend, E end turn.`;
      return;
    }
    if (clicked) {
      const terr = this.terrainInfo(x, y);
      this.message = `${clicked.name} (${CLASSES[clicked.cls].label}) on ${terr.name}: ${terr.desc}`;
      if (unit && clicked.side === 'enemy') this.message += ' Out of range — move closer first.';
      return;
    }
    this.select(null);
  }

  cycleHero() {
    const ready = this.heroes().filter((h) => !h.acted);
    if (!ready.length) return;
    const cur = this.selected();
    const idx = cur ? ready.findIndex((h) => h.id === cur.id) : -1;
    this.select(ready[(idx + 1) % ready.length]);
  }

  endPlayerTurn() {
    if (this.screen !== 'play' || this.phase !== 'player' || this.busy()) return;
    this.select(null);
    this.phase = 'enemy';
    this.showBanner('Enemy phase', `Round ${this.round}`);
    if (this.audio) this.audio.horn();
    this.enemyQueue = this.enemies().slice();
    this.enemyTimer = 0.55;
  }

  // Enemy AI: score every reachable tile against every hero it could hit
  // from there (expected damage, kill bonus, counter risk, terrain), and
  // otherwise advance toward the nearest hero. Ranged units prefer tiles
  // at their maximum range; the wounded are finished first.
  enemyAct(unit) {
    if (!unit.alive) return;
    if (unit.stunned) {
      unit.stunned = false;
      this.floater(unit.x, unit.y - 0.5, 'STUNNED', '#ffe28a');
      this.logMsg(`${unit.name} is stunned and loses the turn.`);
      unit.acted = true;
      return;
    }
    const reach = this.reachableFor(unit);
    const heroes = this.heroes();
    if (!heroes.length) return;
    let best = null;
    for (const dest of reach.values()) {
      const probe = { ...unit, x: dest.x, y: dest.y };
      const terr = this.terrainInfo(dest.x, dest.y);
      for (const hero of heroes) {
        const { rmin, rmax } = this.effectiveRange(probe);
        if (!this.inRange(probe, hero, rmin, rmax)) continue;
        const f = this.forecast(probe, hero, false);
        let score = (f.dmg * f.hit) / 100;
        if (f.dmg >= hero.hp) score += 40 + (100 - hero.hp);
        score += (1 - hero.hp / hero.maxhp) * 8;
        if (f.counter) score -= (f.counter.dmg * f.counter.hit) / 160;
        score += terr.def * 1.6 + terr.evade * 0.05;
        if (unit.rmax > 1) score += manhattan(probe, hero) * 1.2;
        score -= dest.cost * 0.15;
        score += this.rng() * 1.5;
        if (!best || score > best.score) best = { score, dest, target: hero };
      }
    }
    if (!best) {
      // No shot: advance on the nearest hero, favouring cover.
      let bestDest = null;
      for (const dest of reach.values()) {
        const nearest = Math.min(...heroes.map((h) => Math.abs(h.x - dest.x) + Math.abs(h.y - dest.y)));
        const terr = this.terrainInfo(dest.x, dest.y);
        const score = -nearest * 10 + terr.def * 2 + terr.evade * 0.08 - dest.cost * 0.2 + this.rng();
        if (!bestDest || score > bestDest.score) bestDest = { score, dest };
      }
      if (bestDest && (bestDest.dest.x !== unit.x || bestDest.dest.y !== unit.y)) {
        this.anims.push({ type: 'move', t: 0, dur: Math.max(0.22, bestDest.dest.path.length * 0.13), unit, path: bestDest.dest.path, from: { x: unit.x, y: unit.y } });
        unit.x = bestDest.dest.x; unit.y = bestDest.dest.y;
        if (this.audio) this.audio.move();
      }
      unit.acted = true;
      return;
    }
    if (best.dest.x !== unit.x || best.dest.y !== unit.y) {
      this.anims.push({ type: 'move', t: 0, dur: Math.max(0.22, best.dest.path.length * 0.13), unit, path: best.dest.path, from: { x: unit.x, y: unit.y } });
      unit.x = best.dest.x; unit.y = best.dest.y;
      if (this.audio) this.audio.move();
    }
    this.queueStrike(unit, best.target, false);
    unit.acted = true;
  }

  finishEnemyPhase() {
    this.totalRounds += 1;
    // Forts heal, cooldowns tick, guards drop.
    for (const u of this.units) {
      if (!u.alive) continue;
      u.acted = false; u.moved = false; u.defending = false;
      if (u.cd > 0) u.cd -= 1;
      if (this.terrainAt(u.x, u.y) === '+' && u.hp < u.maxhp) {
        const amount = Math.min(6, u.maxhp - u.hp);
        u.hp += amount;
        this.floater(u.x, u.y - 0.5, `+${amount}`, '#9fe8a8');
      }
    }
    this.round += 1;
    this.phase = 'player';
    const reinf = this.map.reinforcements;
    if (reinf && !this.reinforced && this.round >= reinf.round) {
      this.reinforced = true;
      for (const spec of reinf.units) {
        if (!this.unitAt(spec.x, spec.y)) {
          const u = makeUnit(spec, 'enemy');
          this.units.push(u);
          this.burst(u.x, u.y, '#ff9a7a', 16);
        }
      }
      this.showBanner('Reinforcements!', 'More enemies arrive from the east.');
      this.logMsg('Enemy reinforcements have arrived!');
      if (this.audio) this.audio.horn();
    } else {
      this.showBanner('Your phase', `Round ${this.round} — ${this.map.objective}`);
    }
    this.message = 'Your move. Tab cycles heroes, E ends the turn.';
    this.pendingCheck = true;
  }

  checkEnd() {
    if (this.screen !== 'play') return;
    const heroesAlive = this.heroes().length;
    const boss = this.units.find((u) => u.boss);
    const won = this.map.objectiveType === 'boss'
      ? boss && !boss.alive
      : this.enemies().length === 0;
    if (heroesAlive === 0) {
      this.screen = 'lose';
      if (this.audio) this.audio.lose();
      return;
    }
    if (!won) return;
    const hpLeft = this.heroes().reduce((s, h) => s + h.hp, 0);
    this.lastChapterScore = 300 + hpLeft * 2 + Math.max(0, 12 - this.round) * 25;
    this.score += this.lastChapterScore;
    this.heroCarry = this.units.filter((u) => u.side === 'hero')
      .map((h) => ({ level: h.level, xp: h.xp, maxhp: h.maxhp, atk: h.atk, def: h.def, hp: h.hp, alive: h.alive }));
    if (this.audio) this.audio.win();
    if (this.chapter >= MAPS.length - 1) this.screen = 'campaign';
    else {
      this.screen = 'win';
      this.potions = Math.min(5, this.potions + 1);
    }
  }

  nextChapter() {
    this.loadChapter(this.chapter + 1, false);
    this.screen = 'intro';
  }

  retryChapter() {
    // Retry keeps the heroes as they entered the chapter.
    this.loadChapter(this.chapter, !this.heroCarry);
    this.screen = 'intro';
  }

  update(dt) {
    this.time += dt;
    if (this.banner) {
      this.banner.t += dt;
      if (this.banner.t > this.banner.dur) this.banner = null;
    }
    for (const f of this.floaters) f.t += dt;
    this.floaters = this.floaters.filter((f) => f.t < f.dur);
    for (const p of this.particles) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 2.2 * dt; }
    this.particles = this.particles.filter((p) => p.t < p.dur);
    for (const u of this.units) if (u.flash > 0) u.flash -= dt;
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 3);

    if (this.anims.length) {
      const anim = this.anims[0];
      anim.t += dt;
      const k = Math.min(1, anim.t / anim.dur);
      if (anim.type === 'move') {
        const total = anim.path.length;
        const pos = k * total;
        const i = Math.min(total - 1, Math.floor(pos));
        const frac = pos - i;
        const from = i === 0 ? anim.from : anim.path[i - 1];
        const to = anim.path[i];
        anim.unit.px = (from.x + (to.x - from.x) * frac) - anim.unit.x;
        anim.unit.py = (from.y + (to.y - from.y) * frac) - anim.unit.y;
        if (k >= 1) { anim.unit.px = 0; anim.unit.py = 0; }
      } else if (anim.type === 'strike' || anim.type === 'counter') {
        const a = anim.attacker; const d = anim.defender;
        const ranged = manhattan(a, d) > 1;
        if (!ranged) {
          const lunge = Math.sin(k * Math.PI) * 0.38;
          a.lungeX = Math.sign(d.x - a.x) * lunge;
          a.lungeY = Math.sign(d.y - a.y) * lunge;
        } else if (!anim.projectileSpawned) {
          anim.projectileSpawned = true;
          this.projectiles.push({ x: a.x, y: a.y - 0.3, tx: d.x, ty: d.y - 0.3, t: 0, dur: anim.dur * 0.8, kind: a.cls });
        }
        if (!anim.impacted && k >= 0.62) {
          anim.impacted = true;
          this.shake = Math.min(0.35, this.shake + 0.18);
          if (anim.type === 'strike') this.resolveStrike(anim);
          else this.resolveCounter(anim);
        }
        if (k >= 1) { a.lungeX = 0; a.lungeY = 0; }
      }
      if (k >= 1) this.anims.shift();
    }
    for (const p of this.projectiles) p.t += dt;
    this.projectiles = this.projectiles.filter((p) => p.t < p.dur);

    if (this.screen === 'play' && this.phase === 'enemy' && !this.busy()) {
      this.enemyTimer -= dt;
      if (this.enemyTimer <= 0) {
        const next = this.enemyQueue.find((u) => u.alive && !u.acted);
        if (next) {
          this.enemyAct(next);
          this.enemyTimer = 0.32;
        } else {
          this.finishEnemyPhase();
        }
      }
    }
    if (this.pendingCheck && !this.busy()) {
      this.pendingCheck = false;
      this.checkEnd();
    }
  }
}
