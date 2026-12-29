/* v1776 projectile flight: per-kind arc/speed, live retarget, pitch, trail. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };
const ops = [];
const g = { strokeStyle: '', fillStyle: '', globalAlpha: 1, lineWidth: 1, lineCap: '',
  save() { ops.push(['save']); }, restore() { ops.push(['restore']); },
  translate(x, y) { ops.push(['translate', x, y]); },
  rotate(a) { ops.push(['rotate', a]); },
  beginPath() { ops.push(['beginPath']); },
  moveTo(x, y) { ops.push(['moveTo', x, y]); },
  lineTo(x, y) { ops.push(['lineTo', x, y]); },
  arc(x, y, r, a0, a1) { ops.push(['arc', x, y, r, a0, a1]); },
  stroke() { ops.push(['stroke']); }, fill() { ops.push(['fill']); } };
const drawn = [];
const ctx = { console, hero: { x: 0, y: 100, dir: 1 } };
ctx.window = ctx;
ctx.window.__drawProj1257 = (gg, c, pr) => { drawn.push(pr.shape); return true; };
ctx.window.__drawFx1267 = (gg, c, e, k) => e.kind === 'muzzle';
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/projectile-flight-v1776.js', 'utf8'), ctx);
const P = ctx.window.__projFlight1776;
ok(P && P.version === 'v1776', 'api v1776');
ok(P.retargetsLiveFoe && P.perKindArcSpeed && P.pitchFollowsVelocity &&
   P.trail && P.meleeCrescent && !P.extraButton && !P.newSql, 'flags');

/* kind classification: bullet never spear, staff magic never spear */
ok(P.kindOf('bullet') === 'bullet' && P.kindOf('dragonCannon') === 'bullet', 'bullet kind');
ok(P.kindOf('sunArrow') === 'arrow' && P.kindOf('hawkStrike') === 'arrow', 'arrow kind');
ok(P.kindOf('daggerThrow') === 'dagger' && P.kindOf('voidSpear') === 'spear', 'dagger/spear');
ok(P.kindOf('lightBolt') === 'magicHoly' && P.kindOf('fireOrb') === 'magicFire', 'magic kinds');

/* per-kind arc: bullet flat, arrow arced, magic lobbed */
const mk = (shape) => ({ x: 0, y: 0, tx: 300, ty: 0, cx: 150, cy: -46,
  t: .17, life: .34, shape, color: '#ffe9a8', foe: null });
ok(Math.abs(P.arcLift(mk('bullet')) - 44) < .01, 'bullet arc lift 44 (arc 2)');
ok(Math.abs(P.arcLift(mk('arrow')) - 20) < .01, 'arrow arc lift 20 (arc 26)');
ok(Math.abs(P.arcLift(mk('fireOrb')) - 0) < .01, 'magic arc lift 0 (arc 46)');
ok(P.arcLift(mk('daggerThrow')) > P.arcLift(mk('arrow')), 'dagger lower than arrow');

/* per-kind speed: tuning scales life+elapsed, progress preserved */
const b = mk('bullet'); const k0 = P.progress(b);
ctx.window.__drawProj1257(g, { x: 150, y: 100, z: 1 }, b);
ok(Math.abs(b.life - .34 * .55) < 1e-9, 'bullet life faster: ' + b.life);
ok(Math.abs(P.progress(b) - k0) < 1e-9, 'progress preserved after tune');
const m = mk('fireOrb');
ctx.window.__drawProj1257(g, { x: 150, y: 100, z: 1 }, m);
ok(m.life > b.life, 'magic slower than bullet');

/* retarget: projectile follows the foe's live body, not launch point */
const foe = { dead: false, ent: { x: 500, y: 200 }, x: 300, y: 50 };
const pr = mk('arrow'); pr.foe = foe;
ctx.window.__drawProj1257(g, { x: 150, y: 100, z: 1 }, pr);
ok(pr.tx === 500 && pr.ty === 150, 'retarget to live foe body');
foe.ent.x = 560; foe.ent.y = 260;
ctx.window.__drawProj1257(g, { x: 200, y: 100, z: 1 }, pr);
ok(pr.tx === 560 && pr.ty === 210, 'retarget tracks moving foe');
foe.dead = true;
ctx.window.__drawProj1257(g, { x: 220, y: 100, z: 1 }, pr);
ok(pr.tx === 560, 'dead foe: last point kept, no jump');

/* pitch: nose up on the rise, nose down on the fall (east shot) */
const up = mk('arrow'); up.t = .02;
const down = mk('arrow'); down.t = .32;
ok(P.pitch(up) < 0, 'pitch up early: ' + P.pitch(up));
ok(P.pitch(down) > 0, 'pitch down late: ' + P.pitch(down));
ok(Math.abs(P.pitch(mk('bullet'))) < Math.abs(P.pitch(up)), 'bullet flatter pitch');

/* trail grows and caps */
const tr = mk('fireOrb');
for (let i = 0; i < 30; i++) {
  tr.cx = i * 12; tr.cy = -20;
  ctx.window.__drawProj1257(g, { x: i * 12, y: 100, z: 1 }, tr);
}
ok(P.trailOf(tr) === P.profiles.magicFire.trail, 'trail capped: ' + P.trailOf(tr));
ok(ops.some(o => o[0] === 'lineTo'), 'trail segments painted');
ok(drawn.length >= 30, 'previous projectile drawer still runs');

/* melee slash crescent replaces generic ellipse; other fx delegate */
ops.length = 0;
ok(ctx.window.__drawFx1267(g, { x: 80, y: 60, z: 1 },
  { kind: 'slash', x: 90, y: 60, color: '#fff', r: 110 }, .4) === true, 'slash handled');
ok(ops.filter(o => o[0] === 'arc').length === 2, 'slash crescent two arcs');
ok(ctx.window.__drawFx1267(g, { x: 0, y: 0, z: 1 }, { kind: 'muzzle' }, .2) === true,
  'muzzle delegates to previous fx');
ok(ctx.window.__drawFx1267(g, { x: 0, y: 0, z: 1 }, { kind: 'blast' }, .2) === false,
  'unknown fx falls through');

/* version stamps + manifest */
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('etranom-build" content="2026-12-30-etranom-v1776"'), 'index build v1776');
ok(index.includes('assets/projectile-flight-v1776.js?v=1776'), 'module loaded');
ok(index.indexOf('projectile-flight-v1776') > index.indexOf('gait-footsteps-v1775'),
  'loads after gait');
ok(index.includes('preload-manifest-v1776.json?v=1776'), 'manifest fetch v1776');
ok(index.includes("_j1657.version!=='v1776'"), 'manifest version check v1776');
ok(fs.readFileSync('assets/main.js', 'utf8').includes("BUILD='2026-12-30-etranom-v1776'"),
  'main BUILD v1776');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1776'), 'sw cache v1776');
const man = JSON.parse(fs.readFileSync('assets/preload-manifest-v1776.json', 'utf8'));
ok(man.version === 'v1776' && man.count === man.files.length, 'manifest v1776 count');
ok(man.files.some(f => f.u === 'assets/projectile-flight-v1776.js'), 'manifest has module');
ok(!fs.existsSync('assets/preload-manifest-v1775.json'), 'old manifest deleted');
for (const u of ['assets/projectile-flight-v1776.js', 'assets/main.js']) {
  const e = man.files.find(f => f.u === u);
  const data = fs.readFileSync(u);
  ok(e && e.s === data.length &&
    e.h === crypto.createHash('sha256').update(data).digest('hex').slice(0, 16),
    'manifest hash exact ' + u);
}
console.log(`projectile-flight-v1776 ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
