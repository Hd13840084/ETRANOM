/* v1786 six Burnt Forest source side quests reach their NPC
   panels. Disposable data only; keeper quests/services and
   every other panel untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const panel = { innerHTML: '' };
let npcCalls = [];
const ctx = { console,
  $: (id) => id === 'panel' ? panel : null,
  SOURCE_SIDE1249: [
    { id: 'mira_burnt_forest_report', name: 'ردّ پنجه در خاکستر',
      b: 'stable', npc: 'میرا' },
    { id: 'amon_rootbound_relics', name: 'یادگارهای خاموش',
      b: 'ench', npc: 'آمون' }],
  ALL_B: [{ id: 'stable', icon: '🐴', name: 'اصطبل', npc: 'میرا' },
          { id: 'ench', icon: '🔮', name: 'افسونگر', npc: 'آمون' },
          { id: 'market', icon: '🛒', name: 'بازار', npc: 'رن' }] };
ctx.window = ctx;
ctx.sourceSideHtml1249 = (def) =>
  def.id === 'amon_rootbound_relics' ? '' : /* done quest */
  '<div class="item">📜 <b>مأموریت ' + def.npc + ': ' + def.name +
  '</b><div class="row"><button class="btn gold" ' +
  'onclick="acceptSourceSide1249(\'' + def.id +
  '\')">قبول مأموریت</button></div></div>';
ctx.npcPanel = (b) => { npcCalls.push(b);
  panel.innerHTML = '<h2>' + b.icon + ' ' + b.name + '</h2>' +
    '<div class="row closeRow"><button>بستن</button></div>';
  return 'npc'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/source-side-quests-v1786.js', 'utf8'), ctx);
const api = ctx.window.__sourceSideQuests1786;
ok(api && api.extraButton === false && api.newSql === false,
  'module marker, no SQL');

/* def lookup: object, string, unknown, junk */
ok(api.defFor({ id: 'stable' }).npc === 'میرا',
  'defFor building object');
ok(api.defFor('stable').id === 'mira_burnt_forest_report',
  'defFor id string');
ok(api.defFor({ id: 'market' }) === null &&
   api.defFor(null) === null && api.defFor(42) === null,
  'no quest for market/junk');

/* string resolve: accept/turn refresh renders real panel */
ok(api.resolve('stable') === ctx.ALL_B[0],
  'string id resolves to ALL_B object');
ok(api.resolve(ctx.ALL_B[2]) === ctx.ALL_B[2],
  'object passes through');
ok(api.resolve('nope') === 'nope', 'unknown string unchanged');

/* wrapped npcPanel: object call (live interact path) */
npcCalls = [];
ok(ctx.npcPanel(ctx.ALL_B[0]) === 'npc' && npcCalls.length === 1 &&
   npcCalls[0] === ctx.ALL_B[0] &&
   panel.innerHTML.includes('ردّ پنجه در خاکستر') &&
   panel.innerHTML.includes(
     "acceptSourceSide1249('mira_burnt_forest_report')") &&
   panel.innerHTML.indexOf('ردّ پنجه') <
     panel.innerHTML.indexOf('row closeRow'),
  'stable panel gains Mira quest before close, original once');

/* string call (accept/turn refresh): resolved, row once */
npcCalls = [];
ctx.npcPanel('stable');
ok(npcCalls.length === 1 && npcCalls[0] === ctx.ALL_B[0] &&
   panel.innerHTML.includes('🐴 اصطبل') &&
   (panel.innerHTML.match(/acceptSourceSide1249/g) || [])
     .length === 1,
  'string refresh resolves building, quest row exactly once');

/* other buildings + done quest: untouched */
ctx.npcPanel(ctx.ALL_B[2]);
ok(!panel.innerHTML.includes('مأموریت') &&
   panel.innerHTML.includes('🛒 بازار'),
  'market panel untouched');
ctx.npcPanel(ctx.ALL_B[1]);
ok(!panel.innerHTML.includes('یادگارهای خاموش'),
  'done quest shows no row');

/* panelHtml pure: idempotent, duplicate guard, no close row */
const base = '<h2>x</h2><div class="row closeRow"></div>';
const once = api.panelHtml(base, { id: 'stable' });
ok(once.includes('ردّ پنجه') &&
   api.panelHtml(once, { id: 'stable' }) === once,
  'injection idempotent');
ok(api.panelHtml('<h2>x</h2>', { id: 'stable' })
     .includes('ردّ پنجه'),
  'no close row: row appended, never lost');
ok(api.panelHtml(base, { id: 'market' }) === base,
  'market html unchanged');

/* root evidence in shipped source-chain: six quests, old
   string-only wrapper still there, accept/turn handlers */
const chain = fs.readFileSync('assets/source-chain-v830.js', 'utf8');
for (const id of ['mira_burnt_forest_report',
  'liora_thorn_grove_samples', 'bram_ash_hills_ore',
  'nara_vardash_samples', 'ella_southern_plains_supply',
  'amon_rootbound_relics'])
  ok(chain.includes(id), 'shipped quest def ' + id);
ok(chain.includes('SOURCE_SIDE1249.find(x=>x.b===id)'),
  'root: old wrapper compared object to string id');
ok(chain.includes('function acceptSourceSide1249') &&
   chain.includes('function turnSourceSide1249') &&
   chain.includes('battleVictoryHooks'),
  'accept/turn/kill-count chain already shipped');

/* shipped-code stamps */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("BUILD='2026-12-30-etranom-v1786'"), 'badge v1786');
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('source-side-quests-v1786.js?v=1786') &&
   index.indexOf('ren-loot-sale-v1784.js') <
   index.indexOf('source-side-quests-v1786.js'),
  'module loaded after v1784');
ok(index.includes('preload-manifest-v1786.json?v=1786') &&
   index.includes("version!=='v1786'"), 'index manifest v1786');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1786'),
  'SW cache v1786');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1786.json', 'utf8'));
ok(man.version === 'v1786' && man.count === man.files.length &&
   man.count === 1115, 'manifest v1786 count 1115');
ok(man.totalBytes ===
   man.files.reduce((a, f) => a + f.s, 0), 'manifest totalBytes');
for (const u of ['assets/source-side-quests-v1786.js',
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
ok(!fs.existsSync('assets/preload-manifest-v1785.json'),
  'old manifest removed');

console.log(`source-side-quests-v1786: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
