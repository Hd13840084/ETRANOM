/* v1775 gait footsteps: alternating footfalls from real distance. */
import fs from 'node:fs';
import vm from 'node:vm';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };
const ops = [];
let clock = 1000;
const stub = { fillStyle: '', globalAlpha: 1,
  save() { ops.push('save'); }, restore() { ops.push('restore'); },
  translate() { ops.push('translate'); }, rotate() { ops.push('rotate'); },
  beginPath() { ops.push('beginPath'); }, ellipse() { ops.push('ellipse'); },
  fill() { ops.push('fill'); } };
const calls = [];
const ctx = { console, x: stub, scene: 'city',
  performance: { now: () => clock },
  hero: { x: 0, y: 0, moving: true, running: false },
  compPos: { x: 500, y: 500, moving: true },
  drawHero() { calls.push('hero'); return true; },
  drawNpc(n) { calls.push('npc'); n.x += 20; return true; },
  drawCompanion() { calls.push('comp'); return true; } };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/gait-footsteps-v1775.js', 'utf8'), ctx);
const G = ctx.window.__gait1775;
ok(G && G.version === 'v1775', 'api v1775');
ok(G.underBody && !G.bodyCut && !G.extraButton && !G.newSql, 'under body, no cut/button/sql');

/* hero walks east 58px per footfall: 10 steps -> alternating sides */
ctx.drawHero(1); /* spawn: no mark */
for (let i = 1; i <= 10; i++) { ctx.hero.x = i * 58; clock += 200; ctx.drawHero(1); }
ok(G.markCount('hero') === 10, 'hero 10 footfalls, got ' + G.markCount('hero'));
ok(calls.filter(c => c === 'hero').length === 11, 'prev drawHero still runs');

/* standing still plants nothing */
for (let i = 0; i < 5; i++) ctx.drawHero(1);
ok(G.markCount('hero') === 10, 'idle plants no marks');

/* teleport plants nothing and resets */
ctx.hero.x += 1000; ctx.drawHero(1);
ok(G.markCount('hero') === 10, 'teleport plants no trail');

/* cap per entity */
for (let i = 1; i <= 30; i++) { ctx.hero.x += 58; clock += 100; ctx.drawHero(1); }
ok(G.markCount('hero') <= G.capPerEntity, 'cap respected: ' + G.markCount('hero'));

/* marks fade out after 2.6s */
clock += 3000; ctx.drawHero(1);
ok(G.markCount('hero') === 0, 'marks faded, got ' + G.markCount('hero'));

/* NPC walking (position advanced by its own draw) plants footfalls */
const npc = { x: 0, y: 100, b: { id: 'smith' } };
for (let i = 0; i < 12; i++) { clock += 150; ctx.drawNpc(npc); }
ok(G.markCount('npc:smith') >= 3, 'npc footfalls: ' + G.markCount('npc:smith'));

/* companion footfalls, running stride longer */
for (let i = 1; i <= 6; i++) { ctx.compPos.x = 500 + i * 74; clock += 120; ctx.drawCompanion(); }
ok(G.markCount('companion') >= 4, 'companion footfalls: ' + G.markCount('companion'));

/* scene change clears every trail */
ctx.scene = 'in'; ctx.drawHero(1);
ok(G.markCount('npc:smith') === 0 && G.markCount('companion') === 0,
  'scene change clears trails');

/* drawing actually paints sole+heel ellipses */
ctx.scene = 'city';
for (let i = 1; i <= 4; i++) { ctx.hero.x += 58; clock += 100; ctx.drawHero(1); }
ok(ops.filter(o => o === 'ellipse').length >= 8, 'sole+heel painted');

/* version stamps + manifest */
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('etranom-build" content="2026-12-30-etranom-v1775"'), 'index build v1775');
ok(index.includes('assets/gait-footsteps-v1775.js?v=1775'), 'module loaded');
ok(index.indexOf('gait-footsteps-v1775') > index.indexOf('monster-animation-v1774'),
  'loads after monster animation');
ok(index.includes("preload-manifest-v1775.json?v=1775"), 'manifest fetch v1775');
ok(index.includes("_j1657.version!=='v1775'"), 'manifest version check v1775');
ok(fs.readFileSync('assets/main.js', 'utf8').includes("BUILD='2026-12-30-etranom-v1775'"),
  'main BUILD v1775');
ok(fs.readFileSync('sw.js', 'utf8').includes("etranom-assets-v1775"), 'sw cache v1775');
const man = JSON.parse(fs.readFileSync('assets/preload-manifest-v1775.json', 'utf8'));
ok(man.version === 'v1775' && man.count === man.files.length, 'manifest v1775 count');
ok(man.files.some(f => f.u === 'assets/gait-footsteps-v1775.js'), 'manifest has module');
ok(!fs.existsSync('assets/preload-manifest-v1774.json'), 'old manifest deleted');
import crypto from 'node:crypto';
for (const u of ['assets/gait-footsteps-v1775.js', 'assets/main.js']) {
  const e = man.files.find(f => f.u === u);
  const data = fs.readFileSync(u);
  ok(e && e.s === data.length &&
    e.h === crypto.createHash('sha256').update(data).digest('hex').slice(0, 16),
    'manifest hash exact ' + u);
}
console.log(`gait-footsteps-v1775 ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
