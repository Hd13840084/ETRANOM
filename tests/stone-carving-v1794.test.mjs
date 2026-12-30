/* v1794 stone dead-end fixed: ash stone-carving in the Ash Forge.
   Disposable synthetic state only; house building untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const panel = { innerHTML: '' };
let craftCalls = 0, saved = null, toasts = [];
const ctx = { console,
  $: (id) => id === 'panel' ? panel : null,
  fa: (n) => String(n),
  toast: (m) => toasts.push(m),
  hud: () => {}, beep: () => {}, refreshHeroStats: () => {},
  save: () => { saved = JSON.parse(JSON.stringify(ctx.S)); },
  gainXp: (n) => { /* cap-faithful stub of main gainXp headroom */
    const cap = ctx.window.__stoneCarving1794.xpCapacity(ctx.S);
    const got = Math.min(n, cap); ctx.S.xp = (ctx.S.xp || 0) + got;
    return got; },
  S: { lv: 10, xp: 0, coins: 500, defBonus: 0,
       mats: { wood: 0, stone: 0, iron: 0 } } };
ctx.window = ctx;
ctx.showCraft = () => { craftCalls++;
  panel.innerHTML = '<h2>کورهٔ خاکستر</h2>' +
    '<div class="row closeRow"><button>بستن</button></div>';
  return 'forge'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/stone-carving-v1794.js', 'utf8'), ctx);
const api = ctx.window.__stoneCarving1794;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL, no extra button');
ok(JSON.stringify(api.recipes) ===
  JSON.stringify(['foundation', 'tablet', 'statue']),
  'three carving recipes');

/* empty stock: honest hint, no carve buttons */
ctx.showCraft();
ok(panel.innerHTML.includes('سنگ‌تراشی خاکستر') &&
   panel.innerHTML.includes('هنوز سنگ نداری'),
  'empty stock shows honest hint');
ok(!panel.innerHTML.includes('carveStone1794'),
  'empty stock has no carve button');
ok((panel.innerHTML.match(/data-stone-carving1794/g) || [])
  .length === 1, 'section inserted exactly once');
ok(panel.innerHTML.indexOf('سنگ‌تراشی خاکستر') <
   panel.innerHTML.indexOf('closeRow'),
  'section before close row');

/* gain stone like battle victories do, then carve all three */
ctx.S.mats.stone += 40; /* accumulated victories */
ctx.showCraft();
for (const name of ['لوح دیرپا', 'سفرنامهٔ شبرو', 'پیکرهٔ گام‌زن'])
  ok(panel.innerHTML.includes(name), 'row shown: ' + name);
ok(panel.innerHTML.includes('(داری 40)'), 'live stone count shown');

ctx.window.carveStone1794('foundation');
ok(ctx.S.mats.stone === 28 && ctx.S.defBonus === 3,
  'foundation: 12 stone -> def +3');
ok(saved && saved.mats.stone === 28 && saved.defBonus === 3,
  'save captured after carving');
const savedEarly = saved;
ctx.window.carveStone1794('tablet');
ok(ctx.S.mats.stone === 20 && ctx.S.xp === 90,
  'tablet: 8 stone -> xp +90');
ctx.window.carveStone1794('statue');
ok(ctx.S.mats.stone === 5 && ctx.S.coins === 620,
  'statue: 15 stone -> coins +120');
ok(craftCalls >= 4, 'forge re-rendered after each carve');

/* insufficient stone: nothing deducted, exact reason */
ctx.window.carveStone1794('foundation');
ok(ctx.S.mats.stone === 5 && ctx.S.defBonus === 3,
  'insufficient stone deducts nothing');
ok(toasts.some(t => t.includes('سنگ کم است')),
  'insufficient toast names the shortage');
const rows5 = api.rows(ctx.S);
ok(rows5.every(r => !r.can && r.why.includes('سنگ دیگر لازم است')),
  'all rows disabled with exact missing amount at 5 stone');

/* full cap: nothing deducted */
ctx.S.mats.stone = 100; ctx.S.defBonus = 5000;
ctx.window.carveStone1794('foundation');
ok(ctx.S.mats.stone === 100 && ctx.S.defBonus === 5000,
  'full def cap deducts nothing');
ok(toasts.some(t => t.includes('به سقف رسیده')),
  'cap toast honest');
/* partial cap: honest remainder only */
ctx.S.defBonus = 4999;
ctx.window.carveStone1794('foundation');
ok(ctx.S.mats.stone === 88 && ctx.S.defBonus === 5000,
  'partial cap grants remainder +1, cost still exact');
/* coin cap */
ctx.S.coins = 999999999;
ctx.window.carveStone1794('statue');
ok(ctx.S.mats.stone === 88, 'full coin cap deducts nothing');
/* xp cap at level 100 */
ctx.S.lv = 100; ctx.S.xp = 1000000;
ctx.window.carveStone1794('tablet');
ok(ctx.S.mats.stone === 88, 'full xp cap deducts nothing');
ok(api.xpCapacity(ctx.S) === 0, 'xp capacity zero at cap');

/* save/restore round-trip: carved state survives serialization */
ctx.S = JSON.parse(JSON.stringify(savedEarly));
ok(ctx.S.mats.stone === 28 && ctx.S.defBonus === 3,
  'restored state keeps stone and def bonus');
ctx.window.carveStone1794('tablet');
ok(ctx.S.mats.stone === 20, 'carving works after restore');

/* unknown recipe is a no-op */
const before = ctx.S.mats.stone;
ctx.window.carveStone1794('nope');
ok(ctx.S.mats.stone === before, 'unknown recipe no-op');

/* version stamps + manifest integrity */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1794'), 'index meta v1794');
ok(idx.includes('assets/preload-manifest-v1794.json?v=1794'),
  'index manifest v1794');
ok(idx.includes('assets/stone-carving-v1794.js?v=1794'),
  'index loads stone-carving module');
ok(idx.indexOf('stone-carving-v1794') >
   idx.indexOf('tower-material-v1787'),
  'module loaded after tower-material (final)');
ok(!idx.includes('v1793'), 'no stale v1793 in index');
ok(fs.readFileSync('assets/main.js', 'utf8')
  .includes("BUILD='2026-12-30-etranom-v1794'"), 'main BUILD v1794');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("CACHE='etranom-assets-v1794'"), 'sw cache v1794');
ok(!fs.existsSync('assets/preload-manifest-v1793.json'),
  'old manifest deleted');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1794.json', 'utf8'));
ok(man.version === 'v1794' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f => f.u === 'assets/stone-carving-v1794.js'),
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

console.log(`stone-carving-v1794: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
