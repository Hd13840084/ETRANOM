/* v1787 Ancient Tower floors 6-8 drop the real crafting
   material slagfang_tooth (روح‌شکن), not junk 'slagfang';
   existing junk stock converts honestly on restore.
   Disposable data only; no hero/resources touched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

let restoreCalls = 0;
const ctx = { console,
  SOURCE_MAT_NAMES828: { slagfang_tooth: 'روح‌شکن',
    ashstone_shard: 'عسل‌خزنده', cinder_beetle_shell: 'مرغزار‌گرز',
    burnt_wolf_pelt: 'انتقام‌تابان' },
  SOURCE_TOWER_MATS1249: [
    ['emberwound_stinger'], ['bramble_heart'],
    ['ashstone_shard'], ['slagfang', 'cinder_beetle_shell'],
    ['slagfang', 'cinder_beetle_shell'],
    ['slagfang', 'cinder_beetle_shell', 'ashstone_shard']],
  S: { sourcePack: { mats: { slagfang: 3, slagfang_tooth: 2 } } } };
ctx.window = ctx;
/* stand-in for sp0 restore: 42-slot cap, junk can evict a
   real material; here it keeps only the first two entries */
ctx.restoreExtraState = (o) => { restoreCalls++;
  if (!o || o.sourcePack === undefined) return 'restored';
  const m = (o.sourcePack && o.sourcePack.mats) || {};
  const kept = {};
  for (const [k, q] of Object.entries(m)) {
    if (Object.keys(kept).length >= 2) break;
    if (q > 0) kept[k] = q;
  }
  ctx.S.sourcePack = { mats: kept };
  return 'restored'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/tower-material-v1787.js', 'utf8'), ctx);
const api = ctx.window.__towerMaterial1787;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL');
ok(api.junk === 'slagfang' && api.real === 'slagfang_tooth' &&
   api.cap === 999999, 'junk/real/cap identity');

/* live table corrected in place at load, other rows intact */
ok(api.tableFixed === 3, 'three tower rows fixed at load');
ok(JSON.stringify(ctx.SOURCE_TOWER_MATS1249[3]) ===
   JSON.stringify(['slagfang_tooth', 'cinder_beetle_shell']) &&
   JSON.stringify(ctx.SOURCE_TOWER_MATS1249[5]) ===
   JSON.stringify(['slagfang_tooth', 'cinder_beetle_shell',
     'ashstone_shard']),
  'floors 6-8 rows now drop slagfang_tooth');
ok(!JSON.stringify(ctx.SOURCE_TOWER_MATS1249)
     .includes('"slagfang"'),
  'no junk id left in tower table');
ok(JSON.stringify(api.fixRow(['slagfang', 'x'])) ===
   JSON.stringify(['slagfang_tooth', 'x']) &&
   api.fixRow('junk') === 'junk',
  'fixRow pure, non-array untouched');
ok(api.fixTable([['slagfang'], 'junk', null]) === 1,
  'fixTable counts and survives junk rows');

/* immediate conversion for a hero already in game */
ok(ctx.S.sourcePack.mats.slagfang === undefined &&
   ctx.S.sourcePack.mats.slagfang_tooth === 5,
  'existing junk stock converted at load 3+2=5');

/* convert pure: cap honesty, remainder stays, idempotent */
const m1 = { slagfang: 10, slagfang_tooth: 999995 };
const r1 = api.convert(m1);
ok(r1.converted === 4 && r1.left === 6 &&
   m1.slagfang_tooth === 999999 && m1.slagfang === 6,
  'partial cap converts only what fits, remainder kept');
const r2 = api.convert(m1);
ok(r2.converted === 0 && r2.left === 6 && m1.slagfang === 6,
  'full cap converts nothing, junk not destroyed');
const m2 = { slagfang_tooth: 7 };
ok(api.convert(m2).converted === 0 &&
   m2.slagfang_tooth === 7 && !('slagfang' in m2),
  'no junk: unchanged');
ok(api.convert(null).converted === 0 &&
   api.convert({ slagfang: -5 }).left === 0,
  'junk input safe');

/* restore wrap: original exactly once, junk converted,
   real material evicted by the slot cap set back */
restoreCalls = 0;
const save1 = { sourcePack: { mats: {
  slagfang: 4, ashstone_shard: 9, burnt_wolf_pelt: 6 } } };
ok(ctx.restoreExtraState(save1) === 'restored' &&
   restoreCalls === 1, 'restore original exactly once');
ok(ctx.S.sourcePack.mats.slagfang === undefined &&
   ctx.S.sourcePack.mats.slagfang_tooth === 4,
  'restored junk converted to real material');
ok(ctx.S.sourcePack.mats.ashstone_shard === 9 &&
   ctx.S.sourcePack.mats.burnt_wolf_pelt === 6,
  'evicted real material set back from same save');

/* junk dropped by the cap itself still converts */
const save2 = { sourcePack: { mats: {
  ashstone_shard: 1, burnt_wolf_pelt: 2, slagfang: 5,
  slagfang_tooth: 3 } } };
ctx.restoreExtraState(save2);
ok(ctx.S.sourcePack.mats.slagfang === undefined &&
   ctx.S.sourcePack.mats.slagfang_tooth === 8,
  'cap-dropped junk + tooth both restored 5+3=8');

/* partial restore without sourcePack: untouched */
ctx.S.sourcePack = { mats: { slagfang_tooth: 8 } };
ctx.restoreExtraState({ loot: { r1: 2 } });
ok(ctx.S.sourcePack.mats.slagfang_tooth === 8,
  'partial restore leaves mats untouched');
ok(api.capture({}) === null && api.capture(null) === null,
  'capture empty-safe');

/* root evidence in shipped code: junk id in tower table,
   real id in names/recipes, grant site uses the table */
const chain = fs.readFileSync('assets/source-chain-v830.js', 'utf8');
ok(chain.includes("['slagfang','cinder_beetle_shell']"),
  'root: shipped tower table has junk id');
ok(chain.includes('SOURCE_TOWER_MATS1249[f-1]') &&
   chain.includes('p.mats[id]=Math.min(999999'),
  'tower grant site reads the table');
const pack = fs.readFileSync('assets/source-pack-v828.js', 'utf8');
ok(pack.includes('"slagfang_tooth": "روح‌شکن"') &&
   !pack.includes('"slagfang":'),
  'real material named, junk id has no name');
const recipes = JSON.parse(fs.readFileSync(
  'content/packs/region_one_master_v2/recipes/recipes.json',
  'utf8'));
ok(recipes.some(r => r.ingredients.some(
     i => i.material_id === 'slagfang_tooth')) &&
   !recipes.some(r => r.ingredients.some(
     i => i.material_id === 'slagfang')),
  'recipes spend slagfang_tooth, never slagfang');
const mats = JSON.parse(fs.readFileSync(
  'content/packs/region_one_master_v2/materials/materials.json',
  'utf8'));
ok(mats.length === 42 &&
   mats.some(m => m.id === 'slagfang_tooth') &&
   !mats.some(m => m.id === 'slagfang'),
  '42 source materials, junk id not among them');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1787'"), 'badge v1787');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('tower-material-v1787.js?v=1787') &&
   index.indexOf('source-side-quests-v1786.js') <
   index.indexOf('tower-material-v1787.js'),
  'module loaded last after v1786');
ok(index.includes('preload-manifest-v1787.json?v=1787') &&
   index.includes("version!=='v1787'"), 'index manifest v1787');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1787'),
  'SW cache v1787');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1787.json', 'utf8'));
ok(man.version === 'v1787' && man.count === man.files.length &&
   man.count === 1116, 'manifest v1787 count 1116');
ok(man.totalBytes ===
   man.files.reduce((a, f) => a + f.s, 0), 'manifest totalBytes');
for (const u of ['assets/tower-material-v1787.js',
                 'assets/main.js']) {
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
ok(!fs.existsSync('assets/preload-manifest-v1786.json'),
  'old manifest removed');

console.log(`tower-material-v1787: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
