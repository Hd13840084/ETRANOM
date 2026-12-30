/* v1783 refined materials usable in Ash Forge crafting +
   world1257 restored on load. Disposable data only; refining,
   selling, house delivery untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const S = { coins: 100, lv: 5, xp: 0, atkBonus: 10, defBonus: 0,
  pot: 3, skin: 1,
  world1257: { gathered: {}, chests: {}, territories: {},
    refined: { iron: 5, wood: 1, herb: 2, crystal: 1, salt: 2 } } };
let toasts = [], saves = 0, huds = 0, craftShows = 0,
  restoreCalls = 0, applyCalls = 0, xpGot = [];
const panel = { innerHTML: '' };
const ctx = { console, S, fa: (n) => String(n),
  $: (id) => id === 'panel' ? panel : null,
  toast: (m) => toasts.push(m),
  hud: () => huds++, save: () => saves++, beep: () => {},
  refreshHeroStats: () => {},
  gainXp: (n) => { xpGot.push(n); S.xp += n; return n; } };
ctx.window = ctx;
ctx.showCraft = () => { craftShows++;
  panel.innerHTML = '<h2>🔥 کورهٔ خاکستر</h2>' +
    '<div class="row closeRow"><button>بستن</button></div>';
  return 'forge'; };
ctx.restoreHouseState = () => { restoreCalls++; return undefined; };
ctx.applyCloudCityState = (city) => { applyCalls++;
  return city && city.stale ? false : true; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/refined-craft-v1783.js', 'utf8'), ctx);
const api = ctx.window.__refinedCraft1783;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL');
ok(api.recipes.join(',') === 'iron,wood,herb,crystal,salt',
  'five refined recipes');

/* rows: exact costs, affordability, honest why */
const rows = api.rows(S);
ok(rows.length === 5 && rows[0].can && rows[0].cost === 2 &&
   rows[0].gain === 3, 'iron recipe affordable, exact cost/gain');
ok(!rows[1].can && rows[1].why.includes('1') &&
   rows[1].why.includes('چوب پالوده'),
  'wood short by exact amount, named in Persian');
ok(api.xpCapacity({ lv: 100, xp: 1000000 }) === 0 &&
   api.xpCapacity({ lv: 99, xp: 0 }) === 1000000 + 9900,
  'xp capacity matches gainXp formula');

/* section + forge injection, idempotent */
const sec = api.sectionHtml(S);
ok(sec.includes('ساخت با مادهٔ پالوده') &&
   sec.includes('تیغهٔ آهن پالوده') &&
   sec.includes("craftRefined1783('iron')") &&
   sec.includes('disabled'), 'section rows with disabled short row');
ok(api.sectionHtml({ world1257: { refined: {} } })
     .includes('هنوز مادهٔ پالوده نداری'),
  'empty stock: honest hint, no dead buttons');
const forge = '<h2>🔥 کوره</h2>' +
  '<div class="row closeRow"><button>بستن</button></div>';
const out = api.forgeHtml(forge, S);
ok(out.indexOf('data-refined-craft1783') <
   out.indexOf('row closeRow'), 'section before close row');
ok(api.forgeHtml(out, S) === out, 'injection idempotent');

/* wrapped showCraft: original exactly once, section present */
ok(ctx.showCraft() === 'forge' && craftShows === 1 &&
   panel.innerHTML.includes('data-refined-craft1783'),
  'forge gains section, original once');

/* craft iron: -2 refined, +3 atkBonus, saved, forge refreshed */
ctx.window.craftRefined1783('iron');
ok(S.world1257.refined.iron === 3 && S.atkBonus === 13 &&
   saves >= 1 && craftShows === 2,
  'craft iron deducts exact cost, grants exact bonus');
ok(toasts[toasts.length - 1].includes('تیغهٔ آهن پالوده') &&
   toasts[toasts.length - 1].includes('+3'),
  'toast names recipe and actual gain');

/* unaffordable: no deduction, no grant */
ctx.window.craftRefined1783('wood');
ok(S.world1257.refined.wood === 1 && S.defBonus === 0,
  'unaffordable craft is a no-op');

/* herb -> potions, salt -> skin, crystal -> xp via gainXp */
ctx.window.craftRefined1783('herb');
ok(!('herb' in S.world1257.refined) === false &&
   S.world1257.refined.herb === 1 && S.pot === 6,
  'herb craft: -1 refined, +3 potions');
ctx.window.craftRefined1783('salt');
ok(!('salt' in S.world1257.refined) && S.skin === 4,
  'salt craft: -2 refined, +3 skin, key removed at zero');
ctx.window.craftRefined1783('crystal');
ok(xpGot.join(',') === '130' &&
   !('crystal' in S.world1257.refined),
  'crystal craft grants 130 xp through gainXp');

/* cap: nothing wasted; partial cap grants honest remainder */
S.atkBonus = 5000;
ctx.window.craftRefined1783('iron');
ok(S.world1257.refined.iron === 3 && S.atkBonus === 5000,
  'full cap keeps refined material');
S.atkBonus = 4999;
ctx.window.craftRefined1783('iron');
ok(S.world1257.refined.iron === 1 && S.atkBonus === 5000 &&
   toasts[toasts.length - 1].includes('+1'),
  'partial cap grants only remainder, toast honest');
ctx.window.craftRefined1783('gold');
ok(S.world1257.refined.iron === 1, 'unknown recipe no-op');

/* restore: world1257 set back sanitized, never duplicated */
const saved = { world1257: { refined: { iron: 7, herb: -2,
    gold: 99 }, gathered: { 'z1_1-0': '2026-12-30',
    bad: 'x' }, territories: { z1_1: { guild: 'انجمن آزمون',
    at: 123 }, 'bad key!': { guild: 'x' } } } };
ctx.restoreHouseState(saved);
ok(restoreCalls === 1 && S.world1257.refined.iron === 7 &&
   !('herb' in S.world1257.refined) &&
   !('gold' in S.world1257.refined),
  'restore sets sanitized refined counts, drops junk');
ok(S.world1257.gathered['z1_1-0'] === '2026-12-30' &&
   !('bad' in S.world1257.gathered) &&
   S.world1257.territories.z1_1.guild === 'انجمن آزمون',
  'gathered days + territories restored sanitized');
ctx.restoreHouseState(saved);
ok(S.world1257.refined.iron === 7,
  'second restore sets again, never adds/duplicates');
ctx.restoreHouseState({});
ok(S.world1257.refined.iron === 7,
  'save without world1257 leaves stock untouched');
ctx.applyCloudCityState({ stale: true,
  world1257: { refined: { iron: 1 } } });
ok(applyCalls === 1 && S.world1257.refined.iron === 7,
  'stale cloud rejected by original never overwrites stock');
ctx.applyCloudCityState({ world1257: { refined: { salt: 4 } } });
ok(S.world1257.refined.salt === 4 &&
   !('iron' in S.world1257.refined),
  'cloud apply sets refined stock exactly');
ok(api.captureWorld(null) === null &&
   api.captureWorld({ world1257: [] }) === null,
  'capture rejects malformed saves');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1783'"), 'badge v1783');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('refined-craft-v1783.js?v=1783') &&
   index.indexOf('refined-sale-v1782.js') <
   index.indexOf('refined-craft-v1783.js'),
  'module loaded after v1782');
ok(index.includes('preload-manifest-v1783.json?v=1783') &&
   index.includes("version!=='v1783'"), 'index manifest v1783');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1783'),
  'SW cache v1783');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1783.json', 'utf8'));
ok(man.version === 'v1783' && man.count === man.files.length &&
   man.count === 1169, 'manifest v1783 count 1169');
ok(man.totalBytes ===
   man.files.reduce((a, f) => a + f.s, 0), 'manifest totalBytes');
for (const u of ['assets/refined-craft-v1783.js', 'assets/main.js']) {
  const f = man.files.find(x => x.u === u);
  const d = fs.readFileSync(u);
  ok(f && f.s === d.length &&
     f.h === crypto.createHash('sha256').update(d)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
ok(!fs.existsSync('assets/preload-manifest-v1782.json'),
  'old manifest removed');

console.log(`refined-craft-v1783: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
