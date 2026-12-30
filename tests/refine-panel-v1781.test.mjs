/* v1781 refine panel: raw English ids replaced by real Persian
   material names, refined result named, impossible refine
   buttons disabled with the exact missing amount. Disposable
   data only; refine1257 logic/cost untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const S = { coins: 15,
  mats: { iron: 7, wood: 2, herb: 3, crystal: 0, salt: 9 },
  world1257: { refined: { iron: 2, salt: 1 } } };
/* panel html exactly as the v1161 wrapper builds it */
const fa = (n) => String(n);
const rawPanel = '<h3>🗺️ جهان خاکستر</h3><div class="sub">جای تو</div>' +
  '<h3>⚒️ پالایش مواد</h3>' +
  ['iron', 'wood', 'herb', 'crystal', 'salt'].map(m =>
    '<div class="item">' + m + ': خام ' + fa(S.mats[m] | 0) +
    ' — پالوده ' + fa(S.world1257.refined[m] | 0) +
    ' <button class="btn" onclick="refine1257(\'' + m +
    '\')">پالایش ۳→۱ (۲۰ سکه)</button></div>').join('') +
  '<h3>🏴 قلمرو انجمن</h3><div class="sub">قلمرو</div>';

let showCalls = 0;
const panel = { innerHTML: '' };
const ctx = { console, S, fa, $: (id) => id === 'panel' ? panel : null };
ctx.window = ctx;
ctx.showWorldMap = () => { showCalls++; panel.innerHTML = rawPanel;
  return 'shown'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/refine-panel-v1781.js', 'utf8'), ctx);
const api = ctx.window.__refinePanel1781;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no button, no SQL');
ok(api.mats.join(',') === 'iron,wood,herb,crystal,salt',
  'five refine materials');

/* status logic */
ok(api.status(S, 'iron').can === false &&
   api.status(S, 'iron').why.includes('5 سکه'),
  'iron blocked by coins, exact missing 5');
ok(api.status(S, 'wood').why.includes('1 مادهٔ خام'),
  'wood blocked by raw, exact missing 1');
ok(api.status({ coins: 20, mats: { herb: 3 },
   world1257: { refined: {} } }, 'herb').can === true,
  'exactly 3 raw + 20 coins can refine');
ok(api.status(null, 'salt').raw === 0, 'null state safe');

/* wrapped showWorldMap: original once, rows rewritten */
ok(ctx.showWorldMap() === 'shown' && showCalls === 1,
  'original showWorldMap exactly once, passthrough');
const h = panel.innerHTML;
for (const name of ['سنگ آهن', 'چوب سوخته', 'گیاه خاکستر',
  'بلور خام', 'نمک طوفان', 'آهن پالوده', 'چوب پالوده',
  'گیاه پالوده', 'بلور پالوده', 'نمک پالوده'])
  ok(h.includes(name), 'Persian name shown: ' + name);
for (const id of ['iron', 'wood', 'herb', 'crystal', 'salt'])
  ok(!h.includes('>' + id + ':') &&
     h.includes("refine1257('" + id + "')"),
    'raw id label gone, refine call kept: ' + id);
ok((h.match(/data-refine1781/g) || []).length === 5,
  'exactly five rewritten rows');
ok(h.includes('خام 7') && h.includes('آهن پالوده 2'),
  'live raw/refined counts');
ok((h.match(/disabled/g) || []).length === 5,
  'all five disabled at 15 coins / low raw');
ok(h.includes('قلمرو انجمن') && h.includes('جهان خاکستر'),
  'other panel sections untouched');

/* rich state: buttons enabled, no disabled, idempotent */
const rich = { coins: 500, mats: { iron: 9, wood: 9, herb: 9,
  crystal: 9, salt: 9 }, world1257: { refined: {} } };
const h2 = api.refineHtml(rawPanel, rich);
ok(!h2.includes('disabled'), 'rich state: no disabled button');
ok(api.refineHtml(h2, rich) === h2, 'rewrite idempotent');
ok(api.refineHtml('<h2>دیگر</h2>', rich) === '<h2>دیگر</h2>',
  'panel without refine rows untouched');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1781'"), 'badge v1781');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('refine-panel-v1781.js?v=1781') &&
   index.indexOf('material-visibility-v1780.js') <
   index.indexOf('refine-panel-v1781.js'),
  'module loaded after v1780');
ok(index.includes('preload-manifest-v1781.json?v=1781') &&
   index.includes("version!=='v1781'"), 'index manifest v1781');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1781'),
  'SW cache v1781');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1781.json', 'utf8'));
ok(man.version === 'v1781' && man.count === man.files.length &&
   man.count === 1167, 'manifest v1781 count 1167');
for (const u of ['assets/refine-panel-v1781.js', 'assets/main.js']) {
  const f = man.files.find(x => x.u === u);
  const d = fs.readFileSync(u);
  ok(f && f.s === d.length &&
     f.h === crypto.createHash('sha256').update(d)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
ok(!fs.existsSync('assets/preload-manifest-v1780.json'),
  'old manifest removed');

console.log(`refine-panel-v1781: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
