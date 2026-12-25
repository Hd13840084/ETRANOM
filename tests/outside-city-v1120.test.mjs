// v1120 FPS regression: live v1119 region8 q4 FPS stable 6-7
// standing/walking, blurry buildings/cobbles/props/fence.
// Counted shipped work: steady frame JS ~0.5-1.4ms, 50-67
// drawImage, zero canvas creations / chunk / variant rebuilds
// standing or walking. The 40% low variant + 'low' smoothing
// bought only blur (dest px unchanged); chunk builds
// (~3,800 fills + ~1,800 strokes each) were deadline-forced
// into busy frames; uncapped prefetch could evict/rebuild
// full-size chunks in a loop; perfScale floor .28 upscaled a
// 538x269 canvas 3.6x with no FPS gain.
import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const js = fs.readFileSync(
  new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
const idx = fs.readFileSync(
  new URL('../index.html', import.meta.url), 'utf8');

for (const k of ['blurVariantReverted1120:true',
  'fullPieces1120:true', 'houseVariant70_1120:true',
  'chunkIdleOnly1120:true', 'prefetchBudgetCap1120:true',
  'groundFullSize1120:true', 'perfFloor45_1120:true',
  'platesExactOrHide1118:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1120:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
assert.ok(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1120'"));
assert.ok(idx.includes('const _floor=W*H>1200000?.45:.55'));
// blurry 40% variant and 'low' piece smoothing are gone
assert.ok(!js.includes('lowPiece1119('));
assert.ok(!js.includes('pieceSmoothing1119'));
assert.ok(!js.includes("?'low':'medium'"));
// house low variant is 70%, not 35%
assert.ok(js.includes('low1047?.7:1'));
assert.ok(!js.includes('low1047?.35:1'));
// ground full-size unless collapse
assert.ok(js.includes('perfScale<.38?.5:1'));
// no deadline-forced chunk build remains
assert.ok(!js.includes('requestIdleCallback(step1119,{timeout:300})'));

{
  // behavioural: shipped queueChunk1114 + prefetchChunks997 +
  // pieceSmoothing1120 + groundScale1008 slices
  const a = js.indexOf('function pieceSmoothing1120');
  const b = js.indexOf('let viewBox1028', a);
  assert.ok(a > 0 && b > a);
  const g0 = js.indexOf('function groundScale1008');
  const g1 = js.indexOf('let chunkSuffixCache1034', g0);
  assert.ok(g0 > 0 && g1 > g0);
  const q0 = js.indexOf('let chunkBudget1114=1;');
  const q1 = js.indexOf('function drawGround996', q0);
  assert.ok(q0 > 0 && q1 > q0);

  const built = [];
  const idleCbs = [];
  const chunkCache996 = new Map();
  const c = {
    console, perfScale: 0.45,
    document: { createElement: () => ({ width: 0, height: 0 }) },
    W: 20480, H: 8108,
    chunkCache996,
    chunkSuffix1021: () => '|sfx',
    groundChunk996: (cx, cy, s) => {
      built.push([cx, cy, s]);
      chunkCache996.set(cx + ',' + cy + '|' + (s || 1) + '|sfx',
        { width: 1024 * (s || 1), height: 1024 * (s || 1) });
    },
    requestIdleCallback: (fn, opts) => {
      idleCbs.push([fn, opts]); return idleCbs.length;
    },
    setTimeout: (fn, ms) => { idleCbs.push([fn, { ms }]); },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  vm.runInContext(js.slice(g0, g1), c);
  vm.runInContext(js.slice(q0, q1), c);
  const run = (code) => vm.runInContext(code, c);
  const fireIdle = (deadline) => {
    const [fn] = idleCbs.shift() || [];
    assert.ok(fn, 'idle callback queued');
    fn(deadline);
  };

  // smoothing never 'low'; ground full-size at struggling .45
  assert.equal(run('pieceSmoothing1120()'), 'medium');
  run('perfScale=0.9');
  assert.equal(run('pieceSmoothing1120()'), 'high');
  run('perfScale=0.45');
  assert.equal(run('groundScale1008()'), 1);
  run('perfScale=0.3');
  assert.equal(run('groundScale1008()'), 0.5);
  run('perfScale=0.45');

  // queue: dedupe, no synchronous build, deadline timeout and
  // thin idle slices never build, real idle builds one per slice
  run('queueChunk1114(8192,6144);queueChunk1114(8192,6144);' +
      'queueChunk1114(9216,6144)');
  assert.equal(built.length, 0, 'no synchronous chunk build');
  fireIdle({ didTimeout: true, timeRemaining: () => 0 });
  assert.equal(built.length, 0, 'timeout never forces a build');
  fireIdle({ didTimeout: false, timeRemaining: () => 3 });
  assert.equal(built.length, 0, 'thin idle slice never builds');
  fireIdle({ didTimeout: false, timeRemaining: () => 30 });
  assert.equal(built.length, 1, 'one build per real idle slice');
  fireIdle({ didTimeout: true, timeRemaining: () => 0 });
  assert.equal(built.length, 1, 'second chunk waits for idle');
  fireIdle({ didTimeout: false, timeRemaining: () => 30 });
  assert.equal(built.length, 2, 'queue drains in idle slices');

  // prefetch: capped by pixel-budget headroom (cache already
  // holds 13 full chunks = 13.6M px, room for 0 more at 1M px)
  chunkCache996.clear();
  for (let i = 0; i < 13; i++)
    chunkCache996.set(i + ',0|1|sfx', { width: 1024, height: 1024 });
  const before = idleCbs.length;
  run('prefetchChunks997(10240,6500,11480,7120)');
  assert.equal(idleCbs.length, before,
    'prefetch never starts an evict/rebuild loop at budget');

  // prefetch with headroom: nearest first, idle-only builds
  chunkCache996.clear();
  run('prefetchChunks997(10240,6500,11480,7120)');
  const buildsBefore = built.length;
  fireIdle({ didTimeout: true, timeRemaining: () => 0 });
  assert.equal(built.length, buildsBefore,
    'prefetch timeout never forces a build');
  fireIdle({ didTimeout: false, timeRemaining: () => 30 });
  assert.equal(built.length, buildsBefore + 1,
    'prefetch builds one neighbour per idle slice');
  const first = built[built.length - 1];
  assert.ok(Math.abs(first[0] + 512 - 10860) <= 1024 &&
            Math.abs(first[1] + 512 - 6810) <= 1024,
    'nearest neighbour prefetched first');
}
console.log('outside-city v1120 ok');
