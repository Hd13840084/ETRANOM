/* v1784 Ren buys region loot + named loot from his market
   panel again. Disposable data only; potion/skin/player
   market, quests, refining untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const S = { coins: 100,
  loot: { r1: 5, r3: 2, shard: 7,
    named: { 'شاخ گرگ‌دژ': 3, 'پر بنفشه‌بان': 1 } } };
let toasts = [], saves = 0, npcCalls = [];
const panel = { innerHTML: '' };
const ctx = { console, S, fa: (n) => String(n),
  $: (id) => id === 'panel' ? panel : null,
  toast: (m) => toasts.push(m),
  hud: () => {}, save: () => saves++, beep: () => {},
  escHtml: (s) => String(s).replace(/</g, '&lt;'),
  coinGot: (n) => Math.min(Math.max(0, Math.floor(n) || 0),
    Math.max(0, 999999999 - (S.coins || 0))),
  REGION_LOOT: [['رعد‌موبد', '🔥', 8], ['کوره‌سوز', '🌫️', 14],
    ['گرگ‌دژ', '⛏️', 22]],
  namedLootValue: (n) => n === 'شاخ گرگ‌دژ' ? 44 : 16 };
ctx.window = ctx;
ctx.npcPanel = (b) => { npcCalls.push(b.id);
  panel.innerHTML = '<h2>' + b.icon + ' ' + b.name + '</h2>' +
    '<div class="row closeRow"><button>بستن</button></div>';
  return 'npc'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/ren-loot-sale-v1784.js', 'utf8'), ctx);
const api = ctx.window.__renLootSale1784;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL');

/* rows: exact prices/totals from REGION_LOOT + namedLootValue */
const rows = api.rows(S);
ok(rows.region.length === 2 && rows.region[0].name === 'رعد‌موبد' &&
   rows.region[0].price === 8 && rows.region[0].total === 40 &&
   rows.region[1].total === 44, 'region rows exact price/total');
ok(rows.named.length === 2 && rows.namedTotal === 3 * 44 + 16 &&
   rows.regionTotal === 84, 'named rows exact value/total');
ok(api.rows({ loot: {} }).region.length === 0,
  'empty loot: no rows');

/* section: buttons, totals, empty hint, cap honesty */
const sec = api.sectionHtml(S);
ok(sec.includes('فروش مواد و غنیمت نزد رن') &&
   sec.includes('sellRegionLoot1784(1,0)') &&
   sec.includes('sellRegionLoot1784(1,1)') &&
   sec.includes('sellNamedLoot1784(0,1)') &&
   sec.includes('232'), 'section rows, buttons, grand total');
ok(api.sectionHtml({ coins: 0, loot: {} })
     .includes('هنوز مادهٔ منطقه'),
  'empty stock: honest hint, no dead buttons');
const capSec = api.sectionHtml({ coins: 999999999, loot: S.loot });
ok(capSec.includes('disabled') &&
   capSec.includes('سکه‌ات به سقف رسیده'),
  'full coin cap disables buttons with exact reason');
ok(api.sectionHtml({ coins: 999999950, loot: S.loot })
     .includes('نزدیک سقف'),
  'near cap warns only fitting units sell');

/* wrapped npcPanel: original once, market only, idempotent */
ok(ctx.npcPanel({ id: 'market', icon: '🛒', name: 'بازار رن' }) ===
     'npc' && npcCalls.length === 1 &&
   panel.innerHTML.includes('data-ren-loot-sale1784') &&
   panel.innerHTML.indexOf('data-ren-loot-sale1784') <
     panel.innerHTML.indexOf('row closeRow'),
  'market panel gains section before close, original once');
ctx.npcPanel({ id: 'smith', icon: '🔨', name: 'آهنگری' });
ok(!panel.innerHTML.includes('data-ren-loot-sale1784'),
  'other NPC panels untouched');
const once = api.panelHtml(panel.innerHTML, S);
ok(api.panelHtml(once, S) === once, 'injection idempotent');

/* sell one region, then sell all named: exact coins, saved */
ctx.npcPanel({ id: 'market', icon: '🛒', name: 'بازار رن' });
ctx.window.sellRegionLoot1784(1, 0);
ok(S.loot.r1 === 4 && S.coins === 108 && saves >= 1,
  'sell one region loot: -1 item, +8 coins');
ok(toasts[toasts.length - 1].includes('رعد‌موبد') &&
   toasts[toasts.length - 1].includes('+8'),
  'toast names item and actual gain');
ctx.window.sellNamedLoot1784(0, 1);
ok(!('شاخ گرگ‌دژ' in S.loot.named) && S.coins === 108 + 132,
  'sell all named loot: exact value, key removed');

/* partial coin cap: only fully paid units leave, rest kept */
S.coins = 999999999 - 20; /* room for 2 x r1 (8) or 0 x r3 (22) */
ctx.window.sellRegionLoot1784(1, 1);
ok(S.loot.r1 === 2 && S.coins === 999999999 - 4 &&
   toasts[toasts.length - 1].includes('در کیفت ماند'),
  'partial cap sells fitting units only, remainder kept');
ctx.window.sellRegionLoot1784(3, 1);
ok(S.loot.r3 === 2 && S.coins === 999999999 - 4,
  'unit pricier than headroom never wasted');
S.coins = 999999999;
ctx.window.sellNamedLoot1784(0, 0);
ok(S.loot.named['پر بنفشه‌بان'] === 1 &&
   S.coins === 999999999, 'full cap keeps named loot');

/* stale/unknown rows: no grant, no crash */
S.coins = 0;
ctx.window.sellRegionLoot1784(2, 1);
ok(S.coins === 0, 'stale region row is a no-op');
ctx.window.sellRegionLoot1784(99, 1);
ok(S.coins === 0, 'unknown region index is a no-op');
ctx.window.sellNamedLoot1784(99, 1);
ok(S.coins === 0, 'unknown named index is a no-op');
ok(S.loot.shard === 7, 'soul shards never sold');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1784'"), 'badge v1784');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('ren-loot-sale-v1784.js?v=1784') &&
   index.indexOf('refined-craft-v1783.js') <
   index.indexOf('ren-loot-sale-v1784.js'),
  'module loaded after v1783');
ok(index.includes('preload-manifest-v1784.json?v=1784') &&
   index.includes("version!=='v1784'"), 'index manifest v1784');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1784'),
  'SW cache v1784');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1784.json', 'utf8'));
ok(man.version === 'v1784' && man.count === man.files.length &&
   man.count === 1170, 'manifest v1784 count 1170');
ok(man.totalBytes ===
   man.files.reduce((a, f) => a + f.s, 0), 'manifest totalBytes');
for (const u of ['assets/ren-loot-sale-v1784.js', 'assets/main.js']) {
  const f = man.files.find(x => x.u === u);
  const d = fs.readFileSync(u);
  ok(f && f.s === d.length &&
     f.h === crypto.createHash('sha256').update(d)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
let allHash = true;
for (const f of man.files) {
  const d = fs.readFileSync(f.u);
  if (f.s !== d.length ||
      f.h !== crypto.createHash('sha256').update(d)
        .digest('hex').slice(0, 16)) allHash = false;
}
ok(allHash, 'all manifest hashes verified');
ok(!fs.existsSync('assets/preload-manifest-v1783.json'),
  'old manifest removed');

console.log(`ren-loot-sale-v1784: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
