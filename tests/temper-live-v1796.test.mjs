/* v1796 ash-temper edge burns down in live in-map combat.
   Disposable synthetic wear state only; panel/prices untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

let wearCalls = 0, saves = 0;
const wear = { weapon: 90, armor: 90, temper: 3 };
const ctx = { console };
ctx.window = ctx;
ctx.battle = null;
ctx.wearState = () => wear;
ctx.save = () => { saves++; };
ctx.wearTick = (a) => { wearCalls++; wear.weapon--; return 'orig:' + a; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/temper-live-v1796.js', 'utf8'), ctx);
const api = ctx.window.__temperLive1796;
ok(api && api.extraButton === false && api.newSql === false,
  'api exposed, no extra HUD button/SQL');

/* live combat: each landed hit burns exactly one temper round */
ok(ctx.wearTick('atk') === 'orig:atk', 'original return kept');
ok(wearCalls === 1 && wear.weapon === 89, 'original wearTick once');
ok(wear.temper === 2 && saves === 1, 'one temper round burned+saved');
ctx.wearTick('skill');
ok(wear.temper === 1, 'skill hit burns one more');
ctx.wearTick('atk');
ok(wear.temper === 0, 'edge expires at zero');
const savesAtZero = saves;
ctx.wearTick('atk');
ok(wear.temper === 0 && saves === savesAtZero,
  'floor 0, no save churn at zero');

/* card battle: main.js decrements itself, wrapper must not double */
wear.temper = 5;
ctx.battle = { round: 1 };
ctx.wearTick('atk');
ok(wear.temper === 5, 'card battle untouched (no double burn)');
ctx.battle = null;
ctx.wearTick('atk');
ok(wear.temper === 4, 'live burn resumes after card battle');

/* pure step guards */
ok(api.temperStep(null) === 0 && api.temperStep(undefined) === 0 &&
   api.temperStep('x') === 0, 'non-object safe');
const w2 = { temper: 9999 };
ok(api.temperStep(w2) === 1 && w2.temper === 499,
  'forged temper clamped to cap then burned');
const w3 = { temper: -4 };
ok(api.temperStep(w3) === 0 && w3.temper === 0, 'negative floored');
const w4 = { temper: 'abc' };
ok(api.temperStep(w4) === 0, 'non-numeric safe');

/* root proof: temper-- existed only in card battle, live path
   called wearTick with no decrement anywhere else */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok((main.match(/temper--/g) || []).length === 1,
  'exactly one temper-- in main (card battle)');
const danger = fs.readFileSync(
  'assets/danger-separate-v1161.js', 'utf8');
ok(danger.includes("wearTick(skill?'skill':'atk')"),
  'live combat calls wearTick per landed hit');
ok(!danger.includes('temper--') && !danger.includes('temper-='),
  'live combat never burned temper (root)');
const wearSrc = fs.readFileSync('assets/ash-wear-v211.js', 'utf8');
ok(wearSrc.includes('لبهٔ موقت حمله +۳ برای'),
  'panel promises temporary edge for N rounds');

/* version stamps + manifest integrity */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1796'), 'index meta v1796');
ok(idx.includes('assets/preload-manifest-v1796.json?v=1796'),
  'index manifest v1796');
ok(idx.includes('assets/temper-live-v1796.js?v=1796'),
  'index loads temper-live module');
ok(idx.indexOf('temper-live-v1796') >
   idx.indexOf('balance-panel-v1795'),
  'module loaded after balance-panel (final)');
ok(main.includes("BUILD='2026-12-30-etranom-v1796'"),
  'main BUILD v1796');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("CACHE='etranom-assets-v1796'"), 'sw cache v1796');
ok(!fs.existsSync('assets/preload-manifest-v1795.json'),
  'old manifest deleted');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1796.json', 'utf8'));
ok(man.version === 'v1796' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f => f.u === 'assets/temper-live-v1796.js'),
  'manifest includes new module');
let bytes = 0;
for (const f of man.files) {
  const d = fs.readFileSync(f.u);
  bytes += d.length;
  ok(d.length === f.s &&
    crypto.createHash('sha256').update(d).digest('hex')
      .slice(0, 16) === f.h, 'hash+size ' + f.u);
}
ok(bytes === man.totalBytes, 'manifest totalBytes exact');

console.log(`temper-live-v1796: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
