// Canvas rendering for Ember Banner: painted tiles, units, panel and screens.
import { COLS, ROWS, CLASSES, MAPS } from './world.js';

export const W = 1280;
export const H = 800;
export const BOARD_X = 24;
export const BOARD_Y = 84;
export const TILE = 68;
export const PANEL_X = 856;
export const PANEL_W = 400;

const INK = '#f3ead8';
const DIM = '#b8c0cf';
const GOLD = '#ffd76a';
const PANEL = '#1d2738';
const PANEL2 = '#243248';

export function tileCenter(x, y) {
  return { x: BOARD_X + (x + 0.5) * TILE, y: BOARD_Y + (y + 0.5) * TILE };
}
export function tileAtPixel(px, py) {
  const x = Math.floor((px - BOARD_X) / TILE);
  const y = Math.floor((py - BOARD_Y) / TILE);
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return null;
  return { x, y };
}

export function getButtons(game) {
  if (game.help) return [{ id: 'close-help', x: 540, y: 652, w: 200, h: 46, label: 'Close  (H)', enabled: true }];
  if (game.screen === 'title') {
    return [
      { id: 'start', x: 490, y: 548, w: 300, h: 58, label: 'Begin the campaign', enabled: true },
      { id: 'help', x: 490, y: 618, w: 300, h: 46, label: 'How to play  (H)', enabled: true },
    ];
  }
  if (game.screen === 'intro') return [{ id: 'begin', x: 490, y: 560, w: 300, h: 56, label: 'To battle  (Enter)', enabled: true }];
  if (game.screen === 'win') return [{ id: 'next', x: 490, y: 560, w: 300, h: 56, label: 'Next chapter  (Enter)', enabled: true }];
  if (game.screen === 'lose') {
    return [
      { id: 'retry', x: 380, y: 560, w: 240, h: 56, label: 'Retry chapter', enabled: true },
      { id: 'title', x: 660, y: 560, w: 240, h: 56, label: 'Back to title', enabled: true },
    ];
  }
  if (game.screen === 'campaign') return [{ id: 'again', x: 490, y: 580, w: 300, h: 56, label: 'Play again  (Enter)', enabled: true }];
  if (game.screen !== 'play') return [];
  const unit = game.selected();
  const mine = game.phase === 'player' && !game.busy();
  const bw = 190; const bh = 42; const gx = PANEL_X + 12; const gy = 540;
  const skillLabel = unit ? `${CLASSES[unit.cls].skill} (Q)${unit.cd > 0 ? ` ${unit.cd}` : ''}` : 'Skill (Q)';
  return [
    { id: 'skill', x: gx, y: gy, w: bw, h: bh, label: skillLabel, enabled: mine && !!unit && unit.cd === 0, active: game.mode === 'skill' },
    { id: 'defend', x: gx + bw + 8, y: gy, w: bw, h: bh, label: 'Defend (D)', enabled: mine && !!unit },
    { id: 'potion', x: gx, y: gy + bh + 8, w: bw, h: bh, label: `Potion (I) x${game.potions}`, enabled: mine && !!unit && game.potions > 0 && unit.hp < unit.maxhp },
    { id: 'undo', x: gx + bw + 8, y: gy + bh + 8, w: bw, h: bh, label: 'Undo move (U)', enabled: mine && !!unit && !!game.undo && game.undo.unitId === unit.id },
    { id: 'wait', x: gx, y: gy + (bh + 8) * 2, w: bw, h: bh, label: 'Wait (Space)', enabled: mine && !!unit },
    { id: 'end', x: gx + bw + 8, y: gy + (bh + 8) * 2, w: bw, h: bh, label: 'End turn (E)', enabled: mine, primary: true },
  ];
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function panel(ctx, x, y, w, h, fill = PANEL) {
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(255,215,106,0.25)'; ctx.lineWidth = 1; ctx.stroke();
}
function text(ctx, str, x, y, size = 16, color = INK, align = 'left', weight = '600') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function wrap(ctx, str, x, y, maxWidth, lineHeight, size = 15, color = DIM, align = 'left') {
  ctx.font = `600 ${size}px Georgia, serif`;
  const words = String(str).split(' ');
  let line = ''; let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      text(ctx, line, x, yy, size, color, align);
      line = word; yy += lineHeight;
    } else line = test;
  }
  if (line) text(ctx, line, x, yy, size, color, align);
  return yy + lineHeight;
}

function hash(x, y) { return ((x * 31 + y * 17) % 7) / 7; }

function drawTile(ctx, game, x, y) {
  const px = BOARD_X + x * TILE; const py = BOARD_Y + y * TILE;
  const terr = game.terrainAt(x, y);
  const h = hash(x, y);
  let base = (x + y) % 2 ? '#5d7a45' : '#648550';
  if (game.chapter === 1) base = (x + y) % 2 ? '#6b6a4e' : '#757354';
  if (game.chapter === 2) base = (x + y) % 2 ? '#4e5d4a' : '#55654f';
  if (terr === '~') base = '#2e5f7a';
  if (terr === '=') base = '#8a6b42';
  if (terr === '#') base = '#5a5a63';
  if (terr === '+') base = '#7a6a4a';
  ctx.fillStyle = base;
  ctx.fillRect(px, py, TILE, TILE);
  // ground speckle
  ctx.fillStyle = `rgba(0,0,0,${0.05 + h * 0.06})`;
  ctx.beginPath(); ctx.ellipse(px + 14 + h * 40, py + 16 + ((h * 53) % 36), 9, 4, 0, 0, Math.PI * 2); ctx.fill();
  if (terr === 'F') {
    for (const [ox, oy, s] of [[20, 44, 1], [44, 38, 1.25], [33, 52, 0.85]]) {
      ctx.fillStyle = '#4a3826';
      ctx.fillRect(px + ox - 2, py + oy - 6, 4, 10);
      ctx.fillStyle = '#2e5d33';
      ctx.beginPath();
      ctx.moveTo(px + ox, py + oy - 34 * s);
      ctx.lineTo(px + ox - 14 * s, py + oy - 4);
      ctx.lineTo(px + ox + 14 * s, py + oy - 4);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3a7340';
      ctx.beginPath();
      ctx.moveTo(px + ox, py + oy - 34 * s);
      ctx.lineTo(px + ox - 9 * s, py + oy - 14 * s);
      ctx.lineTo(px + ox + 9 * s, py + oy - 14 * s);
      ctx.closePath(); ctx.fill();
    }
  } else if (terr === 'H') {
    ctx.fillStyle = 'rgba(120,100,70,0.85)';
    ctx.beginPath(); ctx.ellipse(px + 34, py + 46, 26, 15, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = 'rgba(160,138,96,0.9)';
    ctx.beginPath(); ctx.ellipse(px + 34, py + 40, 17, 10, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(90,72,48,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px + 18, py + 48); ctx.lineTo(px + 30, py + 34); ctx.lineTo(px + 40, py + 44); ctx.stroke();
  } else if (terr === '~') {
    ctx.strokeStyle = 'rgba(190,230,255,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i += 1) {
      const wy = py + 16 + i * 18;
      const off = Math.sin(game.time * 1.6 + x + i * 2) * 4;
      ctx.beginPath();
      ctx.moveTo(px + 8 + off, wy);
      ctx.quadraticCurveTo(px + 24 + off, wy - 5, px + 40 + off, wy);
      ctx.quadraticCurveTo(px + 52 + off, wy + 4, px + 62 + off, wy);
      ctx.stroke();
    }
  } else if (terr === '=') {
    ctx.fillStyle = '#a07c4e';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(px + 3, py + 6 + i * 16, TILE - 6, 11);
    ctx.fillStyle = 'rgba(70,48,26,0.8)';
    ctx.fillRect(px + 8, py + 2, 5, TILE - 4);
    ctx.fillRect(px + TILE - 13, py + 2, 5, TILE - 4);
  } else if (terr === '#') {
    ctx.fillStyle = '#6e6e78';
    ctx.fillRect(px + 8, py + 26, 24, 34);
    ctx.fillRect(px + 34, py + 14, 26, 46);
    ctx.fillStyle = '#83838e';
    ctx.fillRect(px + 34, py + 14, 26, 8);
    ctx.fillRect(px + 8, py + 26, 24, 7);
    ctx.fillStyle = '#3c3c44';
    ctx.fillRect(px + 42, py + 34, 10, 16);
    ctx.strokeStyle = 'rgba(30,30,36,0.7)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px + 12, py + 40); ctx.lineTo(px + 28, py + 48); ctx.stroke();
  } else if (terr === '+') {
    ctx.fillStyle = '#9a8a68';
    ctx.fillRect(px + 16, py + 22, 36, 38);
    ctx.fillStyle = '#7c6c50';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(px + 16 + i * 10, py + 14, 7, 10);
    ctx.fillStyle = '#5d4a30';
    ctx.fillRect(px + 29, py + 40, 11, 20);
    ctx.fillStyle = '#b03a30';
    ctx.beginPath();
    ctx.moveTo(px + 34, py + 14); ctx.lineTo(px + 34, py + 2); ctx.lineTo(px + 48, py + 7); ctx.lineTo(px + 34, py + 12);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(20,26,20,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
}

function drawUnit(ctx, game, u) {
  const c = tileCenter(u.x + u.px + u.lungeX, u.y + u.py + u.lungeY);
  const bob = Math.sin(game.time * 2.4 + u.seed) * 1.6;
  const cx = c.x; const cy = c.y + 8 + bob;
  const big = u.cls === 'brute' || u.cls === 'warlord';
  const s = big ? 1.18 : 1;
  const hero = u.side === 'hero';
  const col = CLASSES[u.cls].color;
  // shadow + side ring
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(cx, c.y + 24, 20 * s, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = hero ? 'rgba(255,215,106,0.9)' : 'rgba(255,110,90,0.9)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(cx, c.y + 23, 21 * s, 8, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.save();
  if (u.acted && game.phase === 'player' && hero) ctx.globalAlpha = 0.55;
  if (u.flash > 0) ctx.globalAlpha = 0.45;
  // cloak / body
  ctx.fillStyle = hero ? '#2e4a6b' : '#4a2c2c';
  ctx.beginPath();
  ctx.moveTo(cx - 15 * s, cy + 16 * s);
  ctx.quadraticCurveTo(cx - 13 * s, cy - 12 * s, cx, cy - 14 * s);
  ctx.quadraticCurveTo(cx + 13 * s, cy - 12 * s, cx + 15 * s, cy + 16 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(cx - 10 * s, cy + 15 * s);
  ctx.quadraticCurveTo(cx - 8 * s, cy - 8 * s, cx, cy - 10 * s);
  ctx.quadraticCurveTo(cx + 8 * s, cy - 8 * s, cx + 10 * s, cy + 15 * s);
  ctx.closePath(); ctx.fill();
  // head
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(cx, cy - 17 * s, 8.5 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath(); ctx.arc(cx - 3 * s, cy - 17 * s, 1.4, 0, Math.PI * 2); ctx.arc(cx + 3 * s, cy - 17 * s, 1.4, 0, Math.PI * 2); ctx.fill();

  const dir = hero ? 1 : -1;
  ctx.lineWidth = 3; ctx.lineCap = 'round';
  if (u.cls === 'knight') {
    ctx.fillStyle = '#c9cfd8';
    ctx.beginPath(); ctx.arc(cx, cy - 19 * s, 9.5 * s, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - 9.5 * s, cy - 20 * s, 19 * s, 4);
    ctx.strokeStyle = '#b03a30'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy - 29 * s); ctx.quadraticCurveTo(cx - 8, cy - 34 * s, cx - 13, cy - 27 * s); ctx.stroke();
    // shield + sword
    ctx.fillStyle = '#7a94b8';
    ctx.beginPath();
    ctx.moveTo(cx - 17, cy - 8); ctx.lineTo(cx - 6, cy - 8); ctx.lineTo(cx - 6, cy + 8);
    ctx.quadraticCurveTo(cx - 11, cy + 15, cx - 17, cy + 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = '#e8edf4'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 11, cy + 4); ctx.lineTo(cx + 24, cy - 14); ctx.stroke();
    ctx.strokeStyle = '#8a6b42';
    ctx.beginPath(); ctx.moveTo(cx + 8, cy + 1); ctx.lineTo(cx + 14, cy + 7); ctx.stroke();
  } else if (u.cls === 'archer') {
    ctx.fillStyle = '#3a6b3a';
    ctx.beginPath(); ctx.arc(cx, cy - 18 * s, 10 * s, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    ctx.strokeStyle = '#8a6b42'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 15, cy - 2, 15, -1.25, 1.25); ctx.stroke();
    ctx.strokeStyle = 'rgba(240,240,230,0.85)'; ctx.lineWidth = 1.2;
    const bx = cx + 15 + Math.cos(1.25) * 15; const by = cy - 2 + Math.sin(1.25) * 15;
    const tx = cx + 15 + Math.cos(-1.25) * 15; const ty = cy - 2 + Math.sin(-1.25) * 15;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
    ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 6, cy - 2); ctx.lineTo(cx + 26, cy - 2); ctx.stroke();
  } else if (u.cls === 'mage' || u.cls === 'hexer') {
    ctx.fillStyle = u.cls === 'mage' ? '#4a3a7a' : '#3a2438';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 40 * s); ctx.lineTo(cx - 12 * s, cy - 18 * s); ctx.lineTo(cx + 12 * s, cy - 18 * s);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(cx - 13 * s, cy - 20 * s, 26 * s, 4);
    if (u.cls === 'hexer') {
      ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 9, cy - 24); ctx.quadraticCurveTo(cx - 16, cy - 32, cx - 13, cy - 38); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 9, cy - 24); ctx.quadraticCurveTo(cx + 16, cy - 32, cx + 13, cy - 38); ctx.stroke();
    }
    ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 14 * dir, cy + 14); ctx.lineTo(cx + 17 * dir, cy - 22); ctx.stroke();
    const glow = 0.7 + Math.sin(game.time * 4 + u.seed) * 0.3;
    ctx.fillStyle = u.cls === 'mage' ? `rgba(190,150,255,${glow})` : `rgba(255,120,200,${glow})`;
    ctx.beginPath(); ctx.arc(cx + 17 * dir, cy - 26, 5.5, 0, Math.PI * 2); ctx.fill();
  } else if (u.cls === 'cleric') {
    ctx.fillStyle = '#f2e3b3';
    ctx.beginPath(); ctx.arc(cx, cy - 18 * s, 10 * s, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#8a6b42'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 14, cy + 14); ctx.lineTo(cx + 14, cy - 20); ctx.stroke();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 14, cy - 28); ctx.lineTo(cx + 14, cy - 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 23); ctx.lineTo(cx + 20, cy - 23); ctx.stroke();
  } else if (u.cls === 'raider' || u.cls === 'brute' || u.cls === 'warlord') {
    if (u.cls === 'warlord') {
      ctx.fillStyle = '#7e2430';
      ctx.beginPath();
      ctx.moveTo(cx - 16 * s, cy - 12 * s); ctx.lineTo(cx - 22 * s, cy + 18 * s); ctx.lineTo(cx + 4, cy + 14 * s);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = GOLD;
      for (let i = -1; i <= 1; i += 1) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 7 - 3, cy - 24 * s); ctx.lineTo(cx + i * 7, cy - 34 * s); ctx.lineTo(cx + i * 7 + 3, cy - 24 * s);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillRect(cx - 10 * s, cy - 25 * s, 20 * s, 4);
    } else {
      ctx.fillStyle = '#3c3c44';
      ctx.beginPath(); ctx.arc(cx, cy - 19 * s, 9.5 * s, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#d8c9a3'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 9, cy - 22); ctx.quadraticCurveTo(cx - 16, cy - 26, cx - 15, cy - 32); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 9, cy - 22); ctx.quadraticCurveTo(cx + 16, cy - 26, cx + 15, cy - 32); ctx.stroke();
    }
    // axe
    ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 10); ctx.lineTo(cx - 20, cy - 16); ctx.stroke();
    ctx.fillStyle = '#c9cfd8';
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy - 18); ctx.quadraticCurveTo(cx - 32, cy - 12, cx - 29, cy + 1);
    ctx.quadraticCurveTo(cx - 22, cy - 4, cx - 18, cy - 6); ctx.closePath(); ctx.fill();
  } else if (u.cls === 'skirmisher') {
    ctx.fillStyle = '#5d4a30';
    ctx.beginPath(); ctx.arc(cx, cy - 18 * s, 10 * s, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
    ctx.fillStyle = 'rgba(40,32,24,0.85)';
    ctx.fillRect(cx - 8, cy - 20, 16, 6);
    ctx.strokeStyle = '#e8edf4'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 11, cy + 6); ctx.lineTo(cx - 22, cy - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 11, cy + 6); ctx.lineTo(cx + 20, cy - 2); ctx.stroke();
  }
  ctx.restore();
  // HP bar + number
  const bw = 46; const bx = cx - bw / 2; const by = c.y - 34;
  ctx.fillStyle = 'rgba(10,14,20,0.75)';
  roundRect(ctx, bx - 1, by - 1, bw + 2, 9, 3); ctx.fill();
  const frac = Math.max(0, u.hp / u.maxhp);
  ctx.fillStyle = frac > 0.5 ? '#6fce62' : frac > 0.28 ? '#e8b84b' : '#e05252';
  if (frac > 0) { roundRect(ctx, bx, by, bw * frac, 7, 3); ctx.fill(); }
  text(ctx, `${u.hp}`, cx, by - 9, 12, '#ffffff', 'center', '800');
  if (u.defending) text(ctx, 'GUARD', cx, c.y + 40, 10, '#a8c8ff', 'center', '800');
  if (u.stunned) {
    ctx.fillStyle = GOLD;
    for (let i = 0; i < 3; i += 1) {
      const a = game.time * 3 + (i * Math.PI * 2) / 3;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 13, cy - 30 + Math.sin(a) * 4, 2.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (u.boss) text(ctx, 'BOSS', cx, by - 22, 11, '#ff8a7a', 'center', '800');
}

function drawHighlights(ctx, game) {
  const unit = game.selected();
  if (game.screen !== 'play') return;
  if (unit && game.phase === 'player' && !unit.acted) {
    if (game.mode === 'move') {
      for (const dest of game.reachable.values()) {
        const px = BOARD_X + dest.x * TILE; const py = BOARD_Y + dest.y * TILE;
        ctx.fillStyle = 'rgba(90,170,255,0.34)';
        ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
        ctx.fillStyle = 'rgba(220,240,255,0.8)';
        ctx.beginPath(); ctx.arc(px + TILE / 2, py + TILE / 2, 4, 0, Math.PI * 2); ctx.fill();
      }
      // path preview to hovered reachable tile
      if (game.hover) {
        const info = game.reachable.get(`${game.hover.x},${game.hover.y}`);
        if (info && info.path.length) {
          ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
          ctx.beginPath();
          const start = tileCenter(unit.x, unit.y);
          ctx.moveTo(start.x, start.y);
          for (const step of info.path) { const p = tileCenter(step.x, step.y); ctx.lineTo(p.x, p.y); }
          ctx.stroke(); ctx.setLineDash([]);
        }
      }
      for (const foe of game.attackTargets(unit)) {
        const p = tileCenter(foe.x, foe.y);
        ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(p.x, p.y, 29 + Math.sin(game.time * 5) * 2, 0, Math.PI * 2); ctx.stroke();
        text(ctx, 'ATK', p.x, p.y + 40, 11, '#ff9a8a', 'center', '800');
      }
    } else {
      for (const target of game.skillTargets(unit)) {
        const p = tileCenter(target.x, target.y);
        ctx.strokeStyle = unit.cls === 'cleric' ? '#6fce62' : '#c99aff'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(p.x, p.y, 29 + Math.sin(game.time * 5) * 2, 0, Math.PI * 2); ctx.stroke();
        text(ctx, unit.cls === 'cleric' ? 'MEND' : 'SKILL', p.x, p.y + 40, 11, '#e3ccff', 'center', '800');
      }
    }
    const p = tileCenter(unit.x, unit.y);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3.5;
    roundRect(ctx, p.x - TILE / 2 + 3, p.y - TILE / 2 + 3, TILE - 6, TILE - 6, 8); ctx.stroke();
  }
  if (game.hover && game.phase === 'player') {
    const px = BOARD_X + game.hover.x * TILE; const py = BOARD_Y + game.hover.y * TILE;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2;
    ctx.strokeRect(px + 1.5, py + 1.5, TILE - 3, TILE - 3);
  }
  const cp = tileCenter(game.cursor.x, game.cursor.y);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
  ctx.strokeRect(cp.x - TILE / 2 + 6, cp.y - TILE / 2 + 6, TILE - 12, TILE - 12);
  ctx.setLineDash([]);
}

function drawButtons(ctx, game) {
  for (const b of getButtons(game)) {
    roundRect(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.fillStyle = !b.enabled ? '#2a3446' : b.primary ? '#8a5a24' : b.active ? '#5a4a8a' : PANEL2;
    ctx.fill();
    ctx.strokeStyle = b.enabled ? 'rgba(255,215,106,0.55)' : 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h > 50 ? 20 : 16, b.enabled ? INK : '#7c8798', 'center', '700');
  }
}

function unitCard(ctx, game, u, x, y, w) {
  const c = CLASSES[u.cls];
  text(ctx, `${u.name}`, x, y, 21, u.side === 'hero' ? GOLD : '#ff9a8a', 'left', '800');
  text(ctx, `${c.label}${u.side === 'hero' ? `  Lv ${u.level}  XP ${u.xp}/100` : ''}${u.boss ? '  BOSS' : ''}`, x + w, y, 14, DIM, 'right');
  const bw = w; const frac = Math.max(0, u.hp / u.maxhp);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; roundRect(ctx, x, y + 14, bw, 13, 5); ctx.fill();
  ctx.fillStyle = frac > 0.5 ? '#6fce62' : frac > 0.28 ? '#e8b84b' : '#e05252';
  if (frac > 0) { roundRect(ctx, x, y + 14, bw * frac, 13, 5); ctx.fill(); }
  text(ctx, `HP ${u.hp} / ${u.maxhp}`, x + bw / 2, y + 21, 12, '#ffffff', 'center', '800');
  const terr = game.terrainInfo(u.x, u.y);
  const range = u.rmin === u.rmax ? `${u.rmin}` : `${u.rmin}-${u.rmax}`;
  text(ctx, `ATK ${u.atk}   DEF ${u.def}   MOVE ${u.move}   RANGE ${range}   CRIT ${u.crit}%`, x, y + 42, 14.5, INK);
  text(ctx, `On ${terr.name}: ${terr.desc}`, x, y + 62, 13.5, DIM);
  if (u.side === 'hero') {
    text(ctx, `${c.skill}${u.cd > 0 ? ` (ready in ${u.cd})` : ' (Q)'}: ${c.skillDesc}`, x, y + 82, 13, '#cdb8ff');
  } else if (u.boss) {
    text(ctx, 'Enrages below half HP: +3 ATK. Defeat him to win.', x, y + 82, 13, '#ff9a8a');
  }
  if (u.stunned) text(ctx, 'Stunned: loses the next turn.', x, y + 100, 13, GOLD);
  else if (u.defending) text(ctx, 'Defending: +4 DEF until next round.', x, y + 100, 13, '#a8c8ff');
  else if (u.side === 'hero') text(ctx, u.acted ? 'Has acted this round.' : u.moved ? 'Moved — now attack, skill, defend or wait.' : 'Ready. Blue tiles are movement.', x, y + 100, 13, DIM);
}

function drawPanel(ctx, game) {
  panel(ctx, PANEL_X, BOARD_Y, PANEL_W, 612);
  const x = PANEL_X + 16; const w = PANEL_W - 32;
  text(ctx, game.map.title, x, BOARD_Y + 24, 19, GOLD, 'left', '800');
  wrap(ctx, game.map.objective, x, BOARD_Y + 48, w, 19, 14.5, DIM);
  const phaseText = game.phase === 'player' ? 'YOUR PHASE' : 'ENEMY PHASE';
  text(ctx, `Round ${game.round}`, x, BOARD_Y + 92, 17, INK, 'left', '800');
  text(ctx, phaseText, x + 110, BOARD_Y + 92, 15, game.phase === 'player' ? '#6fce62' : '#ff8a7a', 'left', '800');
  text(ctx, `Score ${game.score}   Potions ${game.potions}`, x + w, BOARD_Y + 92, 14.5, DIM, 'right');
  // turn order strip: heroes then enemies, dimmed when acted/dead
  let tx = x;
  text(ctx, 'Turn order', x, BOARD_Y + 118, 12.5, DIM);
  tx = x + 86;
  for (const u of game.units) {
    if (tx > x + w - 24) break;
    ctx.globalAlpha = !u.alive ? 0.18 : u.acted ? 0.4 : 1;
    ctx.fillStyle = CLASSES[u.cls].color;
    ctx.beginPath(); ctx.arc(tx + 10, BOARD_Y + 118, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = u.side === 'hero' ? GOLD : '#ff8a7a'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, u.name[0], tx + 10, BOARD_Y + 119, 11, '#1a2230', 'center', '800');
    ctx.globalAlpha = 1;
    tx += 25;
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath(); ctx.moveTo(x, BOARD_Y + 138); ctx.lineTo(x + w, BOARD_Y + 138); ctx.stroke();

  const selected = game.selected();
  const hoverUnit = game.hover ? game.unitAt(game.hover.x, game.hover.y) : null;
  const focus = hoverUnit || selected;
  if (focus) unitCard(ctx, game, focus, x, BOARD_Y + 160, w);
  else {
    text(ctx, 'No unit selected', x, BOARD_Y + 160, 19, DIM, 'left', '700');
    wrap(ctx, 'Click a hero (gold ring) to see movement in blue and attack targets in red. Hover any unit or tile to inspect it.', x, BOARD_Y + 188, w, 20, 14.5, DIM);
  }
  // forecast
  let fy = BOARD_Y + 282;
  if (selected && hoverUnit && hoverUnit.side === 'enemy' && game.phase === 'player') {
    const skill = game.mode === 'skill';
    const canHit = skill ? game.skillTargets(selected).includes(hoverUnit) : game.attackTargets(selected).includes(hoverUnit);
    panel(ctx, x, fy, w, 86, '#2a2438');
    text(ctx, canHit ? `Forecast${skill ? ' — ' + CLASSES[selected.cls].skill : ''}` : 'Forecast — out of range', x + 12, fy + 18, 15, GOLD, 'left', '800');
    if (canHit) {
      const f = game.forecast(selected, hoverUnit, skill);
      text(ctx, `${selected.name} deals ${f.dmg}   hit ${f.hit}%   crit ${f.crit}%${f.flank ? '   FLANKED' : ''}`, x + 12, fy + 42, 15, INK);
      text(ctx, f.counter ? `Counter: ${f.counter.dmg} damage at ${f.counter.hit}%` : 'No counterattack.', x + 12, fy + 64, 14, f.counter ? '#ffb3a3' : '#9fe8a8');
    } else {
      wrap(ctx, 'Move into range first. Blue tiles are movement; red rings mark targets you can hit now.', x + 12, fy + 44, w - 24, 19, 13.5, DIM);
    }
    fy += 96;
  } else if (selected && game.mode === 'skill') {
    panel(ctx, x, fy, w, 62, '#2a2438');
    text(ctx, CLASSES[selected.cls].skill, x + 12, fy + 18, 15, '#cdb8ff', 'left', '800');
    wrap(ctx, CLASSES[selected.cls].skillDesc + ' Click a ringed target, or Q again to cancel.', x + 12, fy + 40, w - 24, 18, 13.5, DIM);
    fy += 72;
  }
  // battle log
  const logY = 464;
  text(ctx, 'Battle log', x, logY, 13, DIM, 'left', '800');
  game.log.slice(0, 3).forEach((line, i) => {
    const shown = line.length > 52 ? `${line.slice(0, 51)}…` : line;
    text(ctx, shown, x, logY + 20 + i * 19, 13, i === 0 ? INK : DIM);
  });
  drawButtons(ctx, game);
}

function drawHeader(ctx, game) {
  ctx.fillStyle = '#182233';
  ctx.fillRect(0, 0, W, 72);
  ctx.fillStyle = '#b03a30';
  ctx.fillRect(0, 70, W, 3);
  // banner flag
  ctx.fillStyle = '#8a6b42'; ctx.fillRect(28, 12, 4, 50);
  ctx.fillStyle = '#b03a30';
  ctx.beginPath();
  ctx.moveTo(32, 14); ctx.lineTo(72, 20); ctx.lineTo(32, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD;
  ctx.beginPath(); ctx.arc(44, 21, 4, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'EMBER BANNER', 86, 30, 27, INK, 'left', '800');
  text(ctx, 'a turn-based tactics campaign in three chapters', 88, 54, 13.5, DIM);
  const heroes = game.heroes().length;
  const foes = game.enemies().length;
  text(ctx, `Heroes ${heroes}/4    Foes ${foes}    Kills ${game.kills}`, W - 24, 30, 16, INK, 'right', '700');
  text(ctx, 'H help   M sound   Tab next hero   E end turn', W - 24, 54, 13, DIM, 'right');
}

function drawBottom(ctx, game) {
  panel(ctx, BOARD_X, 708, 816, 80, '#182233');
  wrap(ctx, game.message || '', BOARD_X + 16, 728, 784, 20, 15, INK);
  text(ctx, 'Click hero, blue tile to move, red ring to attack.  Q skill  D defend  I potion  U undo  Space wait  Arrows + Enter also work.', BOARD_X + 16, 770, 13, DIM);
  panel(ctx, PANEL_X, 708, PANEL_W, 80, '#182233');
  if (game.hover) {
    const terr = game.terrainInfo(game.hover.x, game.hover.y);
    text(ctx, terr.name, PANEL_X + 16, 728, 16, GOLD, 'left', '800');
    wrap(ctx, terr.desc, PANEL_X + 16, 750, PANEL_W - 32, 18, 13.5, DIM);
  } else {
    text(ctx, 'Terrain', PANEL_X + 16, 728, 16, GOLD, 'left', '800');
    text(ctx, 'Hover a tile: forest, hill and fort grant defence.', PANEL_X + 16, 752, 13.5, DIM);
  }
}

function overlayCard(ctx, title, lines, titleColor = GOLD) {
  ctx.fillStyle = 'rgba(10,14,22,0.72)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 340, 150, 600, 380, '#1d2738');
  text(ctx, title, W / 2, 205, 34, titleColor, 'center', '800');
  let y = 252;
  for (const line of lines) {
    if (line === '') { y += 14; continue; }
    y = wrap(ctx, line, W / 2, y, 520, 24, 16.5, INK, 'center');
  }
}

function drawHelp(ctx) {
  ctx.fillStyle = 'rgba(10,14,22,0.82)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 190, 48, 900, 588, '#1d2738');
  text(ctx, 'How to play', W / 2, 88, 32, GOLD, 'center', '800');
  const cols = [
    ['Your turn', [
      'Click a hero: blue tiles are where they can move, red rings are enemies they can hit now.',
      'Move first, then act: attack, skill (Q), defend (D, +4 DEF), potion (I) or wait (Space).',
      'U undoes a move before acting. Tab cycles ready heroes. E ends the turn.',
      'Arrow keys move the cursor, Enter clicks the cursor tile.',
    ]],
    ['Combat', [
      'Damage is ATK minus DEF and terrain. Hover a foe for the exact forecast before committing.',
      'Forests (+2 DEF, +15 evade), hills (+1, +10, +1 ranged range) and forts (+3, +20, heals) protect defenders.',
      'Flanking: an ally beside your target adds +2 damage and +10 hit. Defenders counter at 70% if they can reach you.',
      'Ruins block movement and ranged fire. Rivers need a bridge.',
    ]],
    ['The company', [
      'Bram, Knight: Shield Bash stuns. Wren, Archer: Volley splashes. Sable, Mage: Fireball splashes.',
      'Odile, Cleric: Mend heals 15. Skills have cooldowns shown on the button.',
      'Heroes gain XP, level up, and carry wounds and levels between chapters (half healed).',
      'Three chapters: rout, rout with reinforcements, then defeat Warlord Vesskar.',
    ]],
  ];
  cols.forEach(([head, lines], i) => {
    const x = 226 + i * 292;
    text(ctx, head, x, 132, 19, GOLD, 'left', '800');
    let y = 164;
    for (const line of lines) y = wrap(ctx, line, x, y, 262, 20, 14, INK) + 10;
  });
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath(); ctx.moveTo(226, 512); ctx.lineTo(1054, 512); ctx.stroke();
  text(ctx, 'The enemy', 226, 540, 17, '#ff9a8a', 'left', '800');
  wrap(ctx, 'Raiders hold the line, Skirmishers run far and crit often, Hexers strike from range 2, Brutes soak damage, and Vesskar enrages below half HP. They score every tile they can reach, finish your wounded, and keep their distance when they can shoot.', 226, 566, 828, 20, 14, INK);
  text(ctx, 'M toggles sound. P pauses. Everything is drawn and synthesised in code — no files, no network.', W / 2, 618, 14, DIM, 'center');
}

export function draw(ctx, game) {
  ctx.save();
  ctx.fillStyle = '#141a24';
  ctx.fillRect(0, 0, W, H);
  if (game.shake > 0) {
    const s = game.shake * 10;
    ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
  }
  drawHeader(ctx, game);
  // board frame
  ctx.fillStyle = '#0f1622';
  roundRect(ctx, BOARD_X - 6, BOARD_Y - 6, COLS * TILE + 12, ROWS * TILE + 12, 12); ctx.fill();
  for (let y = 0; y < ROWS; y += 1) for (let x = 0; x < COLS; x += 1) drawTile(ctx, game, x, y);
  drawHighlights(ctx, game);
  const sorted = [...game.units].filter((u) => u.alive).sort((a, b) => a.y - b.y);
  for (const u of sorted) drawUnit(ctx, game, u);
  // projectiles
  for (const p of game.projectiles) {
    const k = Math.min(1, p.t / p.dur);
    const gx = p.x + (p.tx - p.x) * k;
    const gy = p.y + (p.ty - p.y) * k - Math.sin(k * Math.PI) * 0.7;
    const c = tileCenter(gx, gy);
    ctx.fillStyle = p.kind === 'archer' ? '#f2e3b3' : '#c99aff';
    ctx.beginPath(); ctx.arc(c.x, c.y, p.kind === 'archer' ? 3.5 : 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(c.x - (p.tx - p.x) * 8, c.y + 4); ctx.lineTo(c.x, c.y); ctx.stroke();
  }
  for (const p of game.particles) {
    const c = tileCenter(p.x, p.y);
    ctx.globalAlpha = Math.max(0, 1 - p.t / p.dur);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(c.x, c.y, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  for (const f of game.floaters) {
    const c = tileCenter(f.x, f.y - f.t * 0.55);
    ctx.globalAlpha = Math.max(0, 1 - f.t / f.dur);
    text(ctx, f.text, c.x, c.y, f.text.length > 6 ? 16 : 20, f.color, 'center', '800');
    ctx.globalAlpha = 1;
  }
  drawPanel(ctx, game);
  drawBottom(ctx, game);

  if (game.banner && game.screen === 'play') {
    const a = game.banner.t < 0.2 ? game.banner.t / 0.2 : game.banner.t > game.banner.dur - 0.35 ? Math.max(0, (game.banner.dur - game.banner.t) / 0.35) : 1;
    ctx.globalAlpha = a;
    panel(ctx, 250, 330, 620, 92, 'rgba(20,28,42,0.92)');
    text(ctx, game.banner.text, 560, 362, 30, GOLD, 'center', '800');
    if (game.banner.sub) text(ctx, game.banner.sub, 560, 396, 15, DIM, 'center');
    ctx.globalAlpha = 1;
  }

  if (game.screen === 'title') {
    ctx.fillStyle = 'rgba(10,14,22,0.62)';
    ctx.fillRect(0, 0, W, H);
    text(ctx, 'EMBER BANNER', W / 2, 168, 76, GOLD, 'center', '800');
    text(ctx, 'Four heroes. Three chapters. One warlord.', W / 2, 224, 22, INK, 'center');
    wrap(ctx, 'A turn-based tactics campaign on a living grid: move through forest and over bridges, flank for the killing blow, stun, volley, burn and mend — then hold your nerve while the enemy hunts your wounded.', W / 2, 268, 760, 26, 17, DIM, 'center');
    const cards = [
      ['Bram', 'Knight — Shield Bash stuns'],
      ['Wren', 'Archer — Volley, range 2-3'],
      ['Sable', 'Mage — Fireball splash'],
      ['Odile', 'Cleric — Mend heals 15'],
    ];
    cards.forEach(([name, desc], i) => {
      const x = 250 + i * 200;
      panel(ctx, x, 350, 184, 118, 'rgba(29,39,56,0.95)');
      text(ctx, name, x + 92, 382, 22, GOLD, 'center', '800');
      wrap(ctx, desc, x + 92, 414, 160, 20, 14, DIM, 'center');
    });
    text(ctx, MAPS.map((m) => m.title.split(' — ')[1]).join('   ·   '), W / 2, 512, 16, DIM, 'center');
    drawButtons(ctx, game);
  } else if (game.screen === 'intro') {
    overlayCard(ctx, game.map.title, [
      game.map.objective,
      '',
      game.chapter === 0 ? 'Bram, Wren, Sable and Odile hold the west bank. Cross the bridge, use the forest and the fort, and rout the raiders.' : '',
      game.chapter === 1 ? 'The ash-company holds the ford. Reinforcements will arrive on round 3 — finish fast or hold the fort.' : '',
      game.chapter === 2 ? 'Vesskar waits behind his wall with one gate. Force the gate, flank the guard, and bring the warlord down.' : '',
      '',
      `Heroes carry their levels and wounds between chapters. Potions: ${game.potions}. Score: ${game.score}.`,
    ]);
    drawButtons(ctx, game);
  } else if (game.screen === 'win') {
    overlayCard(ctx, 'Chapter won!', [
      `${game.map.title} is yours.`,
      '',
      `Chapter score +${game.lastChapterScore} (speed and surviving HP count).`,
      `Total score ${game.score}. Kills ${game.kills}. A potion is added to the pack (${game.potions}).`,
      'The company rests: wounds half-healed, levels kept.',
    ]);
    drawButtons(ctx, game);
  } else if (game.screen === 'lose') {
    overlayCard(ctx, 'The banner falls', [
      'Every hero is down. The ford, the bridge and the keep belong to the enemy — this time.',
      '',
      `Score ${game.score}. Kills ${game.kills}. Rounds fought ${game.totalRounds}.`,
      'Retry keeps the company as it entered this chapter.',
    ], '#ff8a7a');
    drawButtons(ctx, game);
  } else if (game.screen === 'campaign') {
    const rank = game.score >= 3400 ? 'S — Legend of the Ember Banner' : game.score >= 2900 ? 'A — Banner-captain' : game.score >= 2400 ? 'B — Seasoned tactician' : 'C — The banner still flies';
    overlayCard(ctx, 'Vesskar has fallen!', [
      'The Ember Keep is quiet. Four heroes walk out under a mended banner.',
      '',
      `Final score ${game.score}. Kills ${game.kills}. Rounds ${game.totalRounds}. Potions left ${game.potions}.`,
      `Rank: ${rank}`,
      game.heroes().map((h) => `${h.name} Lv ${h.level}`).join('   ·   '),
    ]);
    drawButtons(ctx, game);
  }
  if (game.paused && game.screen === 'play') {
    ctx.fillStyle = 'rgba(10,14,22,0.6)'; ctx.fillRect(0, 0, W, H);
    text(ctx, 'Paused', W / 2, 380, 44, GOLD, 'center', '800');
    text(ctx, 'Press P to resume.', W / 2, 428, 17, DIM, 'center');
  }
  if (game.help) { drawHelp(ctx); drawButtons(ctx, game); }
  ctx.restore();
}
