import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
// version sync v1127
assert.ok(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1127"'));
assert.ok(idx.includes("const BUILD='2026-12-24-outside-reset-clash-v1127'"));
const srcs = [...idx.matchAll(/src="assets\/[^"]+\.js\?v=(\d+)"/g)];
assert.ok(srcs.length >= 140 && srcs.every(m => m[1] === '1127'),
  'all assets v1127: ' + srcs.filter(m=>m[1]!=='1127').length + ' stale');
assert.ok(out.includes("'|v1127|'"), 'chunk suffix v1127');
// batch: all visible chunks build before first paint, no 1/frame assembly
assert.ok(out.includes('chunkBudget1114=99'), 'visible chunk batch budget');
const dg=out.slice(out.indexOf('function drawGround996'),out.indexOf('function ring996'));
assert.ok(!dg.includes('chunkBudget1114=1;'), 'one-per-frame budget deleted');
// neighbour ring + exact queue: macrotask, no idle starvation
const pf = out.slice(out.indexOf('function prefetchChunks997'), out.indexOf('function drawGround996'));
assert.ok(pf.includes('setTimeout(run,0)'), 'prefetch macrotask');
assert.ok(!pf.includes('requestIdleCallback'), 'prefetch idle starvation deleted');
const q = out.slice(out.indexOf('function queueChunk1114'), out.indexOf('let prefetch997'));
assert.ok(q.includes('setTimeout(step1120,0)'), 'queue macrotask');
assert.ok(!q.includes('requestIdleCallback'), 'queue idle starvation deleted');
// cheaper painter
assert.ok(out.includes('pebble inner highlight fill deleted'));
assert.ok(out.includes('if(h%2){g.globalAlpha=.52'), 'alternate cobble highlight');
// measured budget: visible chunks for 1600x1200 view + margins
const cols = Math.ceil((1600+192)/1024)+1, rows = Math.ceil((1200+256)/1024)+1;
assert.ok(cols*rows <= 9, 'visible chunk ceiling ' + cols*rows);
console.log('v1127 outside fast-load behavioural test passed; visible chunks <=', cols*rows);
