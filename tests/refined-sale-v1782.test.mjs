/* v1782 refined materials sellable: honest prices, bag sale
   section only when held, sell-one/sell-all with coin-cap and
   stale guards. Disposable data only; refining untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const S = { coins: 100, mats: { iron: 9 },
  world1257: { refined: { iron: 3, crystal: 1, salt: 0 } } };
let toasts = [], saves = 0, huds = 0, bagShows = 0, openCalls = 0;
const panel = { innerHTML: '' };
const ctx = { console, S, fa: (n) => String(n),
  $: (id) => id === 'panel' ? panel : null,
  toast: (m) => toasts.push(m),
  hud: () => huds++, save: () => saves++,
  showBag: () => bagShows++,
  coinGot: (n) => Math.min(n, Math.max(0, 999999999 - S.coins)) };
ctx.window = ctx;
ctx.openPanel = (html, kind) => { openCalls++;
  panel.innerHTML = html; return 'opened'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/refined-sale-v1782.js', 'utf8'), ctx);
const api = ctx.window.__refinedSale1782;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL');
ok(api.mats.join(',') === 'iron,wood,herb,crystal,salt',
  'five refined materials');
ok(api.prices.iron === 80 && api.prices.crystal === 130 &&
   api.prices.salt === 55, 'honest fixed prices');

/* rows: only held types, totals exact */
const rows = api.rows(S);
ok(rows.length === 2 && rows[0].key === 'iron' &&
   rows[0].total === 240 && rows[1].key === 'crystal',
  'rows only held refined, exact totals');
ok(api.rows(null).length === 0 &&
   api.sectionHtml({ world1257: { refined: {} } }) === '',
  'empty state: no section');

/* bag injection before close row, idempotent, other panels safe */
const bag = '<h2>🎒 کیف</h2><div class="item">سکه</div>' +
  '<div class="row closeRow"><button>بستن</button></div>';
const out = api.bagHtml(bag, S);
ok(out.includes('فروش مادهٔ پالوده نزد رن') &&
   out.indexOf('data-refined-sale1782') <
   out.indexOf('row closeRow'), 'sale section before close row');
ok(out.includes("sellRefined1782('iron',0)") &&
   out.includes("sellRefined1782('iron',1)") &&
   out.includes("sellRefined1782('crystal',0)") &&
   !out.includes("sellRefined1782('crystal',1)"),
  'sell-one always, sell-all only when qty>1');
ok(api.bagHtml(out, S) === out, 'injection idempotent');

/* wrapped openPanel: original once, bag only */
ok(ctx.openPanel(bag, 'bag') === 'opened' && openCalls === 1 &&
   panel.innerHTML.includes('data-refined-sale1782'),
  'bag panel gains sale section, original once');
ctx.openPanel('<h2>دیگر</h2>', 'shop');
ok(!panel.innerHTML.includes('data-refined-sale1782'),
  'non-bag panel untouched');

/* sell one iron: -1 unit, +80 coins, saved, bag refreshed */
ctx.window.sellRefined1782('iron', 0);
ok(S.world1257.refined.iron === 2 && S.coins === 180 &&
   saves === 1 && huds === 1 && bagShows === 1,
  'sell one: unit, coins, save, refresh');
ok(toasts[toasts.length - 1].includes('آهن پالوده') &&
   toasts[toasts.length - 1].includes('80'),
  'toast names material and gain');

/* sell all crystal: key removed, +130 */
ctx.window.sellRefined1782('crystal', 1);
ok(!('crystal' in S.world1257.refined) && S.coins === 310,
  'sell all removes type, exact coins');

/* stale / unknown: no grant */
ctx.window.sellRefined1782('crystal', 0);
ctx.window.sellRefined1782('gold', 1);
ok(S.coins === 310, 'stale/unknown sale grants nothing');

/* coin cap: material never wasted */
S.coins = 999999999;
ctx.window.sellRefined1782('iron', 1);
ok(S.world1257.refined.iron === 2 && S.coins === 999999999,
  'coin cap keeps refined material');

/* partial cap: only paid units leave */
S.coins = 999999999 - 100;
ctx.window.sellRefined1782('iron', 1);
ok(S.coins === 999999999 - 20 &&
   S.world1257.refined.iron === 1,
  'partial cap: one fully paid unit sold, one kept');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1782'"), 'badge v1782');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('refined-sale-v1782.js?v=1782') &&
   index.indexOf('refine-panel-v1781.js') <
   index.indexOf('refined-sale-v1782.js'),
  'module loaded after v1781');
ok(index.includes('preload-manifest-v1782.json?v=1782') &&
   index.includes("version!=='v1782'"), 'index manifest v1782');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1782'),
  'SW cache v1782');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1782.json', 'utf8'));
ok(man.version === 'v1782' && man.count === man.files.length &&
   man.count === 1168, 'manifest v1782 count 1168');
for (const u of ['assets/refined-sale-v1782.js', 'assets/main.js']) {
  const f = man.files.find(x => x.u === u);
  const d = fs.readFileSync(u);
  ok(f && f.s === d.length &&
     f.h === crypto.createHash('sha256').update(d)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
ok(!fs.existsSync('assets/preload-manifest-v1781.json'),
  'old manifest removed');

console.log(`refined-sale-v1782: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
