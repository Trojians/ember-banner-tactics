// Staged screenshots (?shot=play|battle|boss|help): real game state set up
// through the game's own rules and positions, then rendered as-is.
export function stageShot(game, name) {
  if (name === 'help') {
    game.screen = 'title';
    game.help = true;
  } else if (name === 'battle') {
    game.startCampaign();
    game.beginChapter();
    game.round = 3;
    const [bram, wren, sable, odile] = game.heroes();
    Object.assign(bram, { x: 5, y: 4, hp: 29 });
    Object.assign(wren, { x: 4, y: 2, hp: 27 });
    Object.assign(sable, { x: 4, y: 6, hp: 21 });
    Object.assign(odile, { x: 3, y: 5, hp: 29 });
    const foes = game.enemies();
    Object.assign(foes[0], { x: 6, y: 4, hp: 14 });
    Object.assign(foes[1], { x: 8, y: 2, hp: 20 });
    Object.assign(foes[4], { x: 9, y: 3, hp: 31 });
    game.score = 320;
    game.log = ['Wren hit Skirmisher for 7.', 'Bram crossed the bridge.', 'Odile mended Sable for 9 HP.'];
    game.message = 'Bram is selected: blue tiles are movement, red rings are in range. Hover a foe for the forecast.';
    game.select(bram);
    game.hover = { x: 6, y: 4 };
    game.cursor = { x: 6, y: 4 };
  } else if (name === 'boss') {
    game.startCampaign();
    game.loadChapter(2, false);
    game.beginChapter();
    game.round = 5;
    game.score = 2610;
    game.potions = 4;
    const [bram, wren, sable, odile] = game.heroes();
    Object.assign(bram, { x: 8, y: 4, hp: 26, level: 3, maxhp: 44, atk: 15, def: 7 });
    Object.assign(wren, { x: 5, y: 2, hp: 24, level: 2, maxhp: 31, atk: 12, def: 3 });
    Object.assign(sable, { x: 9, y: 5, hp: 19, level: 3, maxhp: 33, atk: 16, def: 3 });
    Object.assign(odile, { x: 5, y: 5, hp: 27, level: 2, maxhp: 33, atk: 10, def: 4 });
    const boss = game.units.find((u) => u.boss);
    Object.assign(boss, { hp: 24 });
    const brute = game.enemies().find((u) => u.cls === 'brute');
    Object.assign(brute, { hp: 17 });
    game.log = ['Sable hit Vesskar for 9.', 'Bram forced the gate.', 'Vesskar is enraged: +3 ATK.'];
    game.message = 'Vesskar is below half HP and enraged. Flank him, stun him, finish him.';
    game.select(bram);
    game.hover = { x: boss.x, y: boss.y };
    game.cursor = { x: boss.x, y: boss.y };
  } else {
    // play (cover): chapter II, mage about to loose a Fireball
    game.startCampaign();
    game.loadChapter(1, false);
    game.beginChapter();
    game.round = 4;
    game.score = 1240;
    game.potions = 4;
    const [bram, wren, sable, odile] = game.heroes();
    Object.assign(bram, { x: 5, y: 5, hp: 31, level: 2, maxhp: 40, atk: 13, def: 6 });
    Object.assign(wren, { x: 4, y: 2, hp: 22, level: 2, maxhp: 31, atk: 12, def: 3 });
    Object.assign(sable, { x: 5, y: 3, hp: 25, level: 2, maxhp: 29, atk: 14, def: 2 });
    Object.assign(odile, { x: 3, y: 6, hp: 27, level: 1 });
    const foes = game.enemies();
    Object.assign(foes[0], { x: 7, y: 2, hp: 16 });
    Object.assign(foes[2], { x: 8, y: 2, hp: 20 });
    Object.assign(foes[4], { x: 7, y: 5, hp: 28 });
    Object.assign(foes[1], { x: 8, y: 6, hp: 13 });
    game.log = ['Bram hit Brute for 8.', 'Reinforcements arrived from the east.', 'Wren hit Raider for 9.'];
    game.message = 'Fireball: +2 damage and splash to adjacent foes, no counterattack. Click a ringed target.';
    game.select(sable);
    game.mode = 'skill';
    game.hover = { x: 7, y: 2 };
    game.cursor = { x: 7, y: 2 };
  }
  game.banner = null;
  window.__shotReady = true;
}
