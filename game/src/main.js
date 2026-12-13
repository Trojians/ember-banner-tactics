// Ember Banner entry point: canvas, input, main loop.
import { Game, COLS, ROWS } from './world.js';
import { AudioEngine } from './audio.js';
import { draw, getButtons, tileAtPixel, W, H } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || 7;

const audio = new AudioEngine();
const game = new Game(seed, audio);
window.__ember = { game, audio };

let scale = 1;
let offsetX = 0;
let offsetY = 0;
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  scale = Math.min(canvas.width / W, canvas.height / H);
  offsetX = (canvas.width - W * scale) / 2;
  offsetY = (canvas.height - H * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toGame(event) {
  const rect = canvas.getBoundingClientRect();
  const dpr = canvas.width / rect.width;
  const px = (event.clientX - rect.left) * dpr;
  const py = (event.clientY - rect.top) * dpr;
  return { x: (px - offsetX) / scale, y: (py - offsetY) / scale };
}

function pressButton(id) {
  audio.ensure();
  audio.click();
  const unit = game.selected();
  if (id === 'start') game.startCampaign();
  else if (id === 'help') game.help = true;
  else if (id === 'close-help') game.help = false;
  else if (id === 'begin') game.beginChapter();
  else if (id === 'next') game.nextChapter();
  else if (id === 'retry') game.retryChapter();
  else if (id === 'title') { game.screen = 'title'; game.loadChapter(0, true); game.screen = 'title'; }
  else if (id === 'again') game.startCampaign();
  else if (id === 'skill') game.toggleSkill();
  else if (id === 'defend' && unit) game.doDefend(unit);
  else if (id === 'potion' && unit) game.doPotion(unit);
  else if (id === 'undo') game.undoMove();
  else if (id === 'wait' && unit) game.doWait(unit);
  else if (id === 'end') game.endPlayerTurn();
}

canvas.addEventListener('pointermove', (event) => {
  const p = toGame(event);
  game.hover = tileAtPixel(p.x, p.y);
});
canvas.addEventListener('pointerdown', (event) => {
  audio.ensure();
  const p = toGame(event);
  const button = getButtons(game).find((b) => b.enabled && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (button) { pressButton(button.id); return; }
  const tile = tileAtPixel(p.x, p.y);
  if (tile) game.clickTile(tile.x, tile.y);
});

window.addEventListener('keydown', (event) => {
  const k = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) || event.key === 'Tab') event.preventDefault();
  audio.ensure();
  if (k === 'h') { game.help = !game.help; return; }
  if (k === 'm') { const muted = audio.toggleMute(); game.message = muted ? 'Sound off.' : 'Sound on.'; return; }
  if (game.help) { if (k === 'escape') game.help = false; return; }
  if (k === 'p' && game.screen === 'play') { game.paused = !game.paused; return; }
  if (game.paused) return;
  if (game.screen === 'title') {
    if (k === 'enter' || k === ' ') game.startCampaign();
    return;
  }
  if (game.screen === 'intro') {
    if (k === 'enter' || k === ' ') game.beginChapter();
    return;
  }
  if (game.screen === 'win') { if (k === 'enter' || k === ' ') game.nextChapter(); return; }
  if (game.screen === 'campaign') { if (k === 'enter' || k === ' ') game.startCampaign(); return; }
  if (game.screen === 'lose') { if (k === 'enter' || k === ' ') game.retryChapter(); return; }
  if (game.screen !== 'play') return;
  const unit = game.selected();
  if (k === 'arrowleft' || k === 'a') game.cursor.x = Math.max(0, game.cursor.x - 1);
  else if (k === 'arrowright' || k === 'd' && event.shiftKey) game.cursor.x = Math.min(COLS - 1, game.cursor.x + 1);
  else if (k === 'arrowup' || k === 'w') game.cursor.y = Math.max(0, game.cursor.y - 1);
  else if (k === 'arrowdown' || k === 's') game.cursor.y = Math.min(ROWS - 1, game.cursor.y + 1);
  else if (k === 'enter') game.clickTile(game.cursor.x, game.cursor.y);
  else if (event.key === 'Tab') game.cycleHero();
  else if (k === 'e') game.endPlayerTurn();
  else if (k === 'q') game.toggleSkill();
  else if (k === 'd' && unit && game.phase === 'player' && !game.busy()) game.doDefend(unit);
  else if (k === 'i' && unit && game.phase === 'player' && !game.busy()) game.doPotion(unit);
  else if (k === 'u') game.undoMove();
  else if (k === ' ' && unit && game.phase === 'player' && !game.busy()) game.doWait(unit);
  else if (k === 'escape') { game.mode = 'move'; game.select(null); }
  game.hover = { ...game.cursor };
});

const shot = params.get('shot');
if (shot) stageShot(game, shot);

let last = performance.now();
let lastStatus = '';
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.paused) game.update(dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0d121c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  draw(ctx, game);
  const statusText = `${game.screen} ${game.map.title} round ${game.round} ${game.phase} phase. ${game.message}`;
  if (statusText !== lastStatus) { status.textContent = statusText; lastStatus = statusText; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
