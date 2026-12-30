/* v1780 gathered materials: herb/crystal/salt were granted by
   gathering nodes and consumed by refining, yet invisible in the
   bag and silently deleted by both restore paths. Now they are
   visible with real names/counts and survive restore exactly
   (set, never added/duplicated). Disposable data only. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const S = { mats: { wood: 4, stone: 2, iron: 1, herb: 7, crystal: 3, salt: 0 },
  world1257: { refined: { iron: 2, herb: 1, salt: 5 } } };
let restoreCalls = 0, applyCalls = 0, panelCalls = 0, lastHtml = '';
const ctx = { console, S, fa: (n) => String(n) };
ctx.window = ctx;
/* originals replicate the pre-v1780 root: wood/stone/iron only */
ctx.restoreHouseState = (o) => { restoreCalls++;
  const num = (v) => Math.max(0, Math.floor(+v) || 0);
  if (o && o.mats) S.mats = { wood: num(o.mats.wood),
    stone: num(o.mats.stone), iron: num(o.mats.iron) };
  return 'restored'; };
ctx.applyCloudCityState = (city) => { applyCalls++;
  const num = (v) => Math.max(0, Math.floor(+v) || 0);
  if (city && city.mats) S.mats = { wood: num(city.mats.wood),
    stone: num(city.mats.stone), iron: num(city.mats.iron) };
  return 'applied'; };
ctx.openPanel = (html, kind) => { panelCalls++; lastHtml = html;
  return kind; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/material-visibility-v1780.js', 'utf8'), ctx);
const api = ctx.window.__materialVisibility1780;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no button, no SQL');

/* rows: real names, zero counts hidden, refined included */
const rows = api.rows(S);
ok(rows.length === 5, 'rows: herb+crystal raw, iron+herb+salt refined');
ok(rows.some(r => r.name === 'گیاه خاکستر' && r.qty === 7), 'herb visible x7');
ok(rows.some(r => r.name === 'بلور خام' && r.qty === 3), 'crystal visible x3');
ok(!rows.some(r => r.name === 'نمک طوفان'), 'zero salt raw hidden');
ok(rows.some(r => r.name === 'نمک پالوده' && r.qty === 5), 'refined salt x5');
ok(api.rows({}).length === 0 && api.rows(null).length === 0,
  'empty state -> no rows');
ok(api.sectionHtml({}) === '', 'empty state -> no section');

/* bag panel injection before close row, once only */
const bag = '<h2>🎒 کیف</h2><div class="item">چوب ساخت ×4</div>' +
  '<div class="row closeRow"><button>بستن</button></div>';
ok(ctx.openPanel(bag, 'bag') === 'bag', 'openPanel passthrough');
ok(lastHtml.includes('گیاه خاکستر') && lastHtml.includes('بلور خام') &&
   lastHtml.includes('نمک پالوده'), 'bag shows gathered + refined mats');
ok(lastHtml.indexOf('data-mats1780') <
   lastHtml.indexOf('closeRow'), 'section before close row');
ok(lastHtml.includes('آماده پالایش'), 'refine-ready hint at qty>=3');
const once = lastHtml;
ctx.openPanel(once, 'bag');
ok((lastHtml.match(/data-mats1780/g) || []).length === 1,
  're-render never duplicates section');
ctx.openPanel('<h2>دیگر</h2>', 'quests');
ok(!lastHtml.includes('data-mats1780'), 'non-bag panel untouched');
ok(panelCalls === 3, 'original openPanel exactly once per call');

/* restore path: extras survive, original once, no duplication */
const save = { mats: { wood: 9, stone: 8, iron: 6, herb: 7,
  crystal: 3, salt: 11 } };
ok(ctx.restoreHouseState(save) === 'restored', 'restore passthrough');
ok(restoreCalls === 1, 'original restore exactly once');
ok(S.mats.wood === 9 && S.mats.herb === 7 && S.mats.crystal === 3 &&
   S.mats.salt === 11, 'restore keeps herb/crystal/salt exactly');
ctx.restoreHouseState(save);
ok(S.mats.herb === 7 && S.mats.salt === 11,
  'second restore sets, never adds/duplicates');
ctx.restoreHouseState({ mats: { wood: 1, stone: 1, iron: 1,
  herb: -5, crystal: 'x', salt: 2.9 } });
ok(S.mats.herb === 0 && S.mats.crystal === 0 && S.mats.salt === 2,
  'corrupt counts sanitized');
ctx.restoreHouseState({});
ok(S.mats.salt === 2, 'save without mats leaves state untouched');

/* cloud apply path (house-integrity-v255 shape) */
ok(ctx.applyCloudCityState(save) === 'applied', 'apply passthrough');
ok(applyCalls === 1 && S.mats.herb === 7 && S.mats.salt === 11,
  'cloud apply keeps gathered mats exactly once');

/* root evidence in shipped code */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("herb:num(o.mats.herb)") &&
   main.includes("salt:num(o.mats.salt)"),
  'main boot restore keeps gathered mats');
ok(main.includes("BUILD='2026-12-30-etranom-v1780'"), 'badge v1780');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('material-visibility-v1780.js?v=1780') &&
   index.indexOf('ground-loot-v1779.js') <
   index.indexOf('material-visibility-v1780.js'),
  'module loaded after v1779');
ok(index.includes('preload-manifest-v1780.json?v=1780') &&
   index.includes("version!=='v1780'"), 'index manifest v1780');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1780'),
  'SW cache v1780');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1780.json', 'utf8'));
ok(man.version === 'v1780' && man.count === man.files.length &&
   man.count === 1166, 'manifest v1780 count 1166');
for (const u of ['assets/material-visibility-v1780.js', 'assets/main.js']) {
  const f = man.files.find(x => x.u === u);
  const d = fs.readFileSync(u);
  ok(f && f.s === d.length &&
     f.h === crypto.createHash('sha256').update(d)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
ok(!fs.existsSync('assets/preload-manifest-v1779.json'),
  'old manifest removed');

console.log(`material-visibility-v1780: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
