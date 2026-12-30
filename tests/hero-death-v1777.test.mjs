/* v1777 hero death fall + wake rise: stagger/fall/lie, death once,
   pinned spot, no damage/cast while down, original respawn unchanged. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };
const ops = [];
const x = { strokeStyle: '', fillStyle: '', globalAlpha: 1, lineWidth: 1, lineCap: '',
  save() { ops.push(['save']); }, restore() { ops.push(['restore']); },
  translate(a, b) { ops.push(['translate', a, b]); },
  rotate(a) { ops.push(['rotate', a]); },
  scale(a, b) { ops.push(['scale', a, b]); },
  beginPath() { ops.push(['beginPath']); },
  ellipse() { ops.push(['ellipse']); }, arc() { ops.push(['arc']); },
  stroke() { ops.push(['stroke']); }, fill() { ops.push(['fill']); } };
let clock = 100000;
const timers = [];
const hero = { x: 500, y: 600, dir: 1, moving: true, vx: 9, vy: 9, actionT: .3 };
let deaths = 0, damages = 0, casts = 0, draws = 0, deathFoe = null;
const ctx = { console, hero, x,
  performance: { now: () => clock },
  setTimeout: (fn, ms) => { timers.push([fn, ms]); return timers.length; } };
ctx.window = ctx;
ctx.heroDeath1255 = (f) => { deaths++; deathFoe = f; hero.x = 1024; hero.y = 1270; };
ctx.damageHero1255 = () => { damages++; };
ctx.window.rtCast1255 = () => { casts++; };
ctx.drawHero = () => { draws++; return 'body'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/hero-death-v1777.js', 'utf8'), ctx);
const D = ctx.window.__heroDeath1777;
ok(D && D.version === 'v1777', 'api v1777');
ok(D.staggerFallLie && D.wakeRise && D.deathOnce && D.noDamageWhileDown &&
   D.noCastWhileDown && D.respawnUnchanged && !D.extraButton && !D.newSql, 'flags');

/* pose timeline: stagger -> fall -> lie, angle grows to lying ~80deg */
ok(D.pose(100, 1).phase === 'stagger', 'stagger phase');
ok(D.pose(600, 1).phase === 'fall', 'fall phase');
ok(D.pose(1300, 1).phase === 'lie', 'lie phase');
ok(Math.abs(D.pose(130, 1).angle) < .13, 'stagger small lean');
ok(D.pose(600, 1).angle > D.pose(300, 1).angle, 'fall angle grows');
ok(Math.abs(D.pose(1400, 1).angle) > 1.3, 'lying flat angle');
ok(D.pose(1400, -1).angle < -1.3, 'falls the other way by dir');
ok(D.pose(1400, 1).wisp > 0 && D.pose(600, 1).wisp === 0, 'wisps only while lying');
ok(D.pose(1000, 1).dust > D.pose(1500, 1).dust, 'dust ring fades');

/* wake pose: squashed at start, upright at end, small overshoot */
ok(D.wakePose(0).squashY === .5 && D.wakePose(0).lift === 10, 'wake start squashed');
ok(Math.abs(D.wakePose(900).squashY - 1) < 1e-9, 'wake end upright');
ok(D.wakePose(900).phase === 'awake', 'awake phase');

/* death begins the fall instead of instant teleport */
const foe = { ent: { x: 430, y: 600 } }; /* killer west of hero */
ctx.heroDeath1255(foe);
ok(deaths === 0, 'no instant respawn');
ok(D.state() && D.state().dir === 1, 'falls away from killer (east)');
ok(hero.moving === false && hero.actionT === 0, 'movement/attack stopped');
ok(timers.length === 1 && timers[0][1] === D.fallMs + 30, 'one finish timer');
ctx.heroDeath1255(foe);
ok(timers.length === 1, 'second death call ignored while down');

/* while down: pinned spot, rotated body, no damage, no cast */
hero.x = 999; hero.y = 111; /* input tries to walk away */
clock += 600; ops.length = 0;
ok(ctx.drawHero(1) === 'body', 'body still drawn while falling');
ok(hero.x === 500 && hero.y === 600, 'pinned at death spot');
const rot = ops.find(o => o[0] === 'rotate');
ok(rot && rot[1] > .3, 'body rotated by fall angle: ' + (rot && rot[1]));
ctx.damageHero1255(foe, 1);
ctx.window.rtCast1255('skill1');
ok(damages === 0 && casts === 0, 'no damage/cast while down');

/* finish: original death runs exactly once, wake rise then plays */
clock += 1000;
ok(ctx.drawHero(1) === 'body', 'draw after fall completes');
ok(deaths === 1 && deathFoe === foe, 'original respawn once, same foe');
ok(hero.x === 1024 && hero.y === 1270, 'wake point unchanged (Ash City)');
ok(D.state() === null, 'no longer dying');
ok(D.finish() === false && deaths === 1, 'finish idempotent');
ctx.damageHero1255(foe, 1); ctx.window.rtCast1255('skill1');
ok(damages === 1 && casts === 1, 'damage/cast work again after wake');
ops.length = 0; clock += 200;
ctx.drawHero(1);
const sc = ops.find(o => o[0] === 'scale');
ok(sc && sc[2] > .5 && sc[2] < 1, 'wake rise squash applied: ' + (sc && sc[2]));
clock += 2000; ops.length = 0;
ctx.drawHero(1);
ok(!ops.some(o => o[0] === 'scale'), 'normal draw after wake ends');

/* version stamps + manifest */
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('etranom-build" content="2026-12-30-etranom-v1777"'), 'index build v1777');
ok(index.includes('assets/hero-death-v1777.js?v=1777'), 'module loaded');
ok(index.indexOf('hero-death-v1777') > index.indexOf('projectile-flight-v1776'),
  'loads after projectile');
ok(index.includes('preload-manifest-v1777.json?v=1777'), 'manifest fetch v1777');
ok(index.includes("_j1657.version!=='v1777'"), 'manifest version check v1777');
ok(fs.readFileSync('assets/main.js', 'utf8').includes("BUILD='2026-12-30-etranom-v1777'"),
  'main BUILD v1777');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1777'), 'sw cache v1777');
const man = JSON.parse(fs.readFileSync('assets/preload-manifest-v1777.json', 'utf8'));
ok(man.version === 'v1777' && man.count === man.files.length, 'manifest v1777 count');
ok(man.files.some(f => f.u === 'assets/hero-death-v1777.js'), 'manifest has module');
ok(!fs.existsSync('assets/preload-manifest-v1776.json'), 'old manifest deleted');
for (const u of ['assets/hero-death-v1777.js', 'assets/main.js']) {
  const e = man.files.find(f => f.u === u);
  const data = fs.readFileSync(u);
  ok(e && e.s === data.length &&
    e.h === crypto.createHash('sha256').update(data).digest('hex').slice(0, 16),
    'manifest hash exact ' + u);
}
console.log(`hero-death-v1777 ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
