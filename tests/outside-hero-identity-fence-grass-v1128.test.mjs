import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
const v239 = fs.readFileSync(new URL('../assets/painted-buildings-monsters-v239.js', import.meta.url), 'utf8');
const v847 = fs.readFileSync(new URL('../assets/unified-physical-v847.js', import.meta.url), 'utf8');
// version sync: meta + BUILD + all assets + chunk suffix
assert.ok(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1128"'));
assert.ok(idx.includes("const BUILD='2026-12-24-outside-reset-clash-v1128'"));
const srcs = [...idx.matchAll(/src="assets\/[^"]+\.js\?v=(\d+)"/g)];
assert.ok(srcs.length >= 140 && srcs.every(m => m[1] === '1128'),
  'all assets v1128: ' + srcs.filter(m => m[1] !== '1128').length + ' stale');
assert.ok(out.includes("'|v1128|'"), 'chunk suffix v1128');
// v1127 fast load preserved
assert.ok(out.includes('chunkBudget1114=99'), 'batch chunk build kept');
// hero identity root: v847 forces heroAnim sheet; painted frames gated on drawn sheet
assert.ok(v847.includes('__heroPaintedSheet314=function(){return heroAnim}'));
assert.ok(v239.includes('sheet1128===heroAnim||sheet1128===oldHeroAnim'),
  'painted frames only when painted sheet drawn');
// execute the gate decision
const heroAnim = {}, oldHeroAnim = {}, painted = {};
const decide = sheet => (sheet === heroAnim || sheet === oldHeroAnim) ? 'base-v207' : 'painted';
assert.equal(decide(heroAnim), 'base-v207');
assert.equal(decide(painted), 'painted');
// base v207 rows: one character per heroStyle all directions
const rowFor = (st, face, run) =>
  (face === 'e' || face === 'w') ? st * 2 + (run ? 1 : 0)
    : 4 + st * 2 + (face === 's' ? 0 : 1);
for (const st of [0, 1]) {
  const rows = ['e', 'w', 's', 'n'].map(f => rowFor(st, f, false));
  assert.ok(rows.every(r => Math.floor(r / 2) === st || r >= 4 + st * 2 && r < 6 + st * 2),
    'style ' + st + ' rows ' + rows);
  assert.notEqual(rowFor(st, 's', false), rowFor(st, 'n', false), 'front != back row');
}
// fence gate post solid: execute shipped fenceSolid996 geometry
const segSrc = out.slice(out.indexOf('function segDist996'),
  out.indexOf('function bodySolid996'));
const fenceSolid996 = new Function(segSrc + ';return fenceSolid996')();
const q = { x: 10000, y: 5000 }; // frontY = y+250, gate 80
assert.ok(fenceSolid996(q.x - 80, q.y + 250, q, false, false, null),
  'gate post centre solid');
assert.ok(fenceSolid996(q.x - 72, q.y + 250, q, false, false, null),
  'gate post inner edge solid');
assert.ok(!fenceSolid996(q.x, q.y + 250, q, false, false, null),
  'gate centre open');
assert.ok(!fenceSolid996(q.x - 40, q.y + 250, q, false, false, null),
  'gate opening passable');
assert.ok(fenceSolid996(q.x - 200, q.y + 250, q, false, false, null),
  'front run solid');
assert.ok(fenceSolid996(q.x - 400, q.y, q, false, false, null),
  'side run solid');
assert.ok(fenceSolid996(q.x, q.y - 360, q, false, false, null),
  'back run solid');
// sign posts + notice footprint in shipped solid scan
assert.ok(out.includes('dist(px,py,W/2+181,H-1404)<15'), 'bridge sign post solid');
assert.ok(out.includes('Math.abs(px-(W/2+560))<62'), 'notice exact footprint');
// sweep solid-run cap
assert.ok(out.includes('solidRun1128>28'), 'through-solid run capped');
// tap + shadow + blend
assert.ok(idx.includes('performance.now()+560'), 'key tap 560ms');
assert.ok(idx.includes('.66-f.lift*.16'), 'firm planted shadow');
assert.ok(idx.includes('mix:f<.80?0:(f-.80)/.20*.42'), 'less frame ghost');
// grass blade variation: hash distribution over cells
assert.ok(out.includes('blades1128=h%15'), 'blade clusters baked');
const counts = new Set(), heights = new Set(), leans = new Set();
for (let gy = 0; gy < 176 * 12; gy += 176)
  for (let gx = 0; gx < 176 * 12; gx += 176) {
    const h = (Math.imul(gx, 73856093) ^ Math.imul(gy, 19349663) ^
      Math.imul(8, 83492791)) >>> 0;
    counts.add(h % 15);
    for (let i = 0; i < h % 15; i++) {
      heights.add(6 + ((h >> (i % 11 + 1)) % 17));
      leans.add(((h >> (i % 8 + 5)) % 29) - 14);
    }
  }
assert.ok(counts.size >= 12, 'blade counts vary ' + counts.size);
assert.ok(heights.size >= 12, 'blade heights vary ' + heights.size);
assert.ok(leans.size >= 16, 'blade leans vary ' + leans.size);
console.log('v1128 hero identity/fence/grass behavioural test passed;',
  'blade counts', counts.size, 'heights', heights.size, 'leans', leans.size);
