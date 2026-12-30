/* v1779 ground loot drops: rollLoot used to grant invisibly into
   the bag with only a feed text line; now every gained kind bursts
   from the corpse as a visible ground drop, rests sparkling with
   its real name+qty, then magnet-flies to the hero. Grant itself
   is the original, exactly once, never duplicated or deferred. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };
const ops = [];
const x = { strokeStyle: '', fillStyle: '', globalAlpha: 1, lineWidth: 1,
  lineCap: '', font: '', textAlign: '',
  save() { ops.push(['save']); }, restore() { ops.push(['restore']); },
  beginPath() {}, ellipse() { ops.push(['ellipse']); },
  arc(a, b, r) { ops.push(['arc', a, b, r]); },
  moveTo() {}, lineTo() {}, fillRect() { ops.push(['fillRect']); },
  stroke() {}, fill() { ops.push(['fill']); },
  measureText(t) { return { width: t.length * 8 }; },
  fillText(t, a, b) { ops.push(['fillText', t, a, b]); } };
let clock = 300000;
const hero = { x: 1000, y: 1000, dir: 1 };
const S = { pot: 2, loot: { r1: 5, named: { 'غنیمت کهنه': 1 }, shard: 0 },
  sourcePack: { mats: { burnt_wolf_pelt: 3 } } };
let grants = 0, monDraws = 0, heroDraws = 0;
const ctx = { console, hero, x, S, scene: 'z1_1',
  REGION_LOOT: [['خاکستر سوخته', '🔥', 12]],
  SOURCE_MAT_NAMES828: { burnt_wolf_pelt: 'انتقام‌تابان' },
  fa: (n) => String(n),
  performance: { now: () => clock } };
ctx.window = ctx;
ctx.drawMonsterFull = () => { monDraws++; return 'mon'; };
ctx.drawHero = () => { heroDraws++; return 'hero'; };
ctx.rollLoot = (mob) => { /* original grant, disposable data only */
  grants++;
  S.loot.r1 += 3; S.loot.named['دندان گرگ سوخته'] = 1;
  S.loot.shard += 1; S.pot += 1;
  S.sourcePack.mats.burnt_wolf_pelt += 2;
  return ['line1', 'line2'];
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/ground-loot-v1779.js', 'utf8'), ctx);
const G = ctx.window.__groundLoot1779;
ok(G && G.version === 'v1779', 'api v1779');
ok(G.groundDropsVisible && G.grantUnchangedNoDuplicate &&
   G.noLossOnLeave && !G.extraButton && !G.newSql, 'flags');

/* pure pose phases */
ok(G.dropPose(0).phase === 'burst' && G.dropPose(225).hop > 30,
  'burst hop peaks');
ok(G.dropPose(450).phase === 'rest' && G.dropPose(1399).phase === 'rest',
  'rest on ground');
ok(G.dropPose(1400).phase === 'magnet' &&
   G.dropPose(1950).phase === 'done', 'magnet then done');
ok(G.dropPose(1675).magnet > 0 && G.dropPose(1675).magnet < 1,
  'magnet eases in');

/* foe position: combat states only, companion idle ignored */
ctx.drawMonsterFull({}, 700, 800, 90, 1, 0, 'idle', 0);
ok(G.foePos(null).x === 1056, 'idle monster not tracked as foe');
ctx.drawMonsterFull({}, 700, 800, 90, 1, 0, 'hurt', 0);
ok(G.foePos(null).x === 700 && G.foePos(null).y === 800,
  'hurt foe position remembered');
ok(monDraws === 2, 'monster draw delegated');

/* rollLoot: original grant once, return unchanged, drops spawned */
const out = ctx.rollLoot({ region: 1 }, { rank: 'normal' }, {});
ok(grants === 1, 'original rollLoot called exactly once');
ok(out.length === 2 && out[0] === 'line1', 'return lines unchanged');
ok(S.loot.r1 === 8 && S.pot === 3 && S.loot.shard === 1,
  'grant landed once, not duplicated by drops');
ok(G.drops() === 5, 'one ground drop per gained kind: ' + G.drops());
const list = G.list();
const byKind = Object.fromEntries(list.map(d => [d.kind, d]));
ok(byKind.material.label === 'خاکستر سوخته' && byKind.material.qty === 3,
  'material drop real name+qty');
ok(byKind.named.label === 'دندان گرگ سوخته' && byKind.named.qty === 1,
  'named drop real name');
ok(byKind.shard.qty === 1 && byKind.potion.qty === 1,
  'shard+potion drops');
ok(byKind.source.label === 'انتقام‌تابان' && byKind.source.qty === 2,
  'source material drop real name+qty');
ok(list.every(d => d.x === 700 && d.y === 800),
  'drops burst from corpse position');
ok(list.every(d => Math.hypot(d.rx - d.x, d.ry - d.y) > 20),
  'drops scatter onto ground around corpse');

/* draw under hero: orb, shadow, label; then magnet, then gone */
ops.length = 0;
clock += 900; /* rest phase */
ok(ctx.drawHero() === 'hero' && heroDraws === 1, 'hero draw delegated');
ok(ops.some(o => o[0] === 'arc') && ops.some(o => o[0] === 'ellipse'),
  'orb body + ground shadow drawn');
ok(ops.some(o => o[0] === 'fillText' &&
  String(o[1]).includes('خاکستر سوخته')), 'real name label drawn');
clock += 900; /* magnet phase */
G.drawDrops();
ok(G.drops() === 5, 'drops still flying during magnet');
clock += 600; /* past magnet end */
G.drawDrops();
ok(G.drops() === 0, 'drops pop and clear after magnet');

/* scene change clears leftovers, cap enforced */
G.spawn([{ kind: 'material', label: 'x', qty: 1 }], { x: 10, y: 10 });
ok(G.drops() === 1, 'spawn for scene test');
ctx.scene = 'city';
G.drawDrops();
ok(G.drops() === 0, 'scene change clears drops');
ctx.scene = 'z1_1';
for (let i = 0; i < 40; i++)
  G.spawn([{ kind: 'named', label: 'y', qty: 1 }], { x: 10, y: 10 });
ok(G.drops() === G.cap, 'cap enforced at ' + G.cap);
G.clear();

/* no gain -> no drop; diff ignores losses */
const a = G.snapshot();
ok(G.diffItems(a, a).length === 0, 'empty diff');
const b = G.snapshot(); b.r[1] -= 2;
ok(G.diffItems(a, b).length === 0, 'loss never spawns a drop');

/* version wiring + manifest */
const index = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/main.js', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
ok(index.includes('etranom-build" content="2026-12-30-etranom-v1779'),
  'index meta v1779');
ok(index.includes('assets/ground-loot-v1779.js?v=1779'), 'module in index');
ok(index.indexOf('npc-companion-reactions-v1778.js') <
   index.indexOf('ground-loot-v1779.js'), 'loaded after v1778');
ok(index.includes('preload-manifest-v1779.json?v=1779') &&
   index.includes("version!=='v1779'"), 'manifest fetch v1779');
ok(main.includes("BUILD='2026-12-30-etranom-v1779'"), 'main BUILD v1779');
ok(sw.includes("CACHE='etranom-assets-v1779'"), 'sw cache v1779');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1779.json', 'utf8'));
ok(man.version === 'v1779' && man.count === man.files.length &&
   man.count === 1165, 'manifest v1779 count 1165');
ok(man.totalBytes === man.files.reduce((s, f) => s + f.s, 0),
  'manifest totalBytes');
for (const u of ['assets/ground-loot-v1779.js', 'assets/main.js']) {
  const e = man.files.find(f => f.u === u);
  const data = fs.readFileSync(u);
  ok(e && e.s === data.length &&
     e.h === crypto.createHash('sha256').update(data)
       .digest('hex').slice(0, 16), 'manifest hash ' + u);
}
ok(!fs.existsSync('assets/preload-manifest-v1778.json'),
  'old manifest removed');
const mod = fs.readFileSync('assets/ground-loot-v1779.js', 'utf8');
ok(!/createLinearGradient|shadowBlur|setInterval|requestAnimationFrame/
  .test(mod), 'no gradient/shadowBlur/new loop');

console.log(`ground-loot-v1779: ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
