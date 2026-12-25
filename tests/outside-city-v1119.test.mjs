import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1119/);
assert.match(idx, /outside-city-v996\.js\?v=1119/);
for (const k of ['lowPieceVariant1119:true',
  'fenceBridgeJoinPropLow1119:true', 'chunkQueueIdle1119:true',
  'chunkCachePixelBudget1119:true',
  'prefetchNoBusyFrame1119:true', 'platesExactOrHide1118:true',
  'bridges50:true', 'approvedNew20x5:true',
  'plotsPerDistrict:10', 'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1119:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// every full-size cached piece blit goes through the low variant
for (const site of ['lowPiece1119(c),cx-c.width/2',
  'lowPiece1119(spr),bx+', 'lowPiece1119(back),q.x-420',
  'lowPiece1119(spr),pr.x-spr.width/2']) {
  assert.ok(js.includes(site), site);
}
assert.equal((js.match(/lowPiece1119\(c\),q\.x/g) || []).length, 3);
// no setTimeout(0) chunk burst remains; idle deadline bounded
assert.ok(!js.includes('setTimeout(()=>{chunkQueued1114.delete'));
assert.ok(js.includes('requestIdleCallback(step1119,{timeout:300})'));
assert.ok(js.includes('px1119>14000000'));

{
  // behavioural: shipped lowPiece1119 + queueChunk1114 slices
  const a = js.indexOf('const lowPieceCache1119');
  const b = js.indexOf('let viewBox1028', a);
  assert.ok(a > 0 && b > a);
  const q0 = js.indexOf('let chunkBudget1114=1;');
  const q1 = js.indexOf('let prefetch997=false;', q0);
  assert.ok(q0 > 0 && q1 > q0);
  const built = [];
  const idleCbs = [];
  const mkCanvas = () => ({
    width: 0, height: 0,
    getContext: () => ({
      imageSmoothingEnabled: false, imageSmoothingQuality: '',
      drawImage() {},
    }),
  });
  const c = {
    console, perfScale: 0.45,
    document: { createElement: mkCanvas },
    groundChunk996: (cx, cy, s) => built.push([cx, cy, s]),
    requestIdleCallback: (fn, opts) => {
      idleCbs.push([fn, opts]); return idleCbs.length;
    },
    setTimeout: (fn, ms) => { idleCbs.push([fn, { ms }]); },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  vm.runInContext(js.slice(q0, q1), c);
  const run = (code) => vm.runInContext(code, c);

  // fence-size source: 40% variant, cached, dest unchanged by caller
  const fence = { width: 840, height: 140 };
  c.__fence = fence;
  const low1 = run('lowPiece1119(__fence)');
  assert.equal(low1.width, 336);
  assert.equal(low1.height, 56);
  assert.ok(low1.width * low1.height <
    fence.width * fence.height * 0.17);
  assert.equal(run('lowPiece1119(__fence)'), low1); // cached
  // small source untouched; full piece returns when perf recovers
  const small = { width: 44, height: 100 };
  c.__small = small;
  assert.equal(run('lowPiece1119(__small)'), small);
  run('perfScale=0.9');
  assert.equal(run('lowPiece1119(__fence)'), fence);
  assert.equal(run('pieceSmoothing1119()'), 'medium');
  run('perfScale=0.45');
  assert.equal(run('pieceSmoothing1119()'), 'low');

  // chunk queue: nothing builds synchronously or on a 0ms timer;
  // one build per idle slice, dedupe, deadline 300ms
  run('queueChunk1114(0,0);queueChunk1114(1024,0);' +
      'queueChunk1114(0,0);queueChunk1114(2048,0)');
  assert.equal(built.length, 0);
  assert.equal(idleCbs.length, 1);
  assert.equal(idleCbs[0][1].timeout, 300);
  // busy idle slice (timeRemaining<8, not timed out): requeue, no build
  idleCbs.shift()[0]({ didTimeout: false, timeRemaining: () => 2 });
  assert.equal(built.length, 0);
  assert.equal(idleCbs.length, 1);
  // real idle: exactly one chunk per slice, in order
  idleCbs.shift()[0]({ didTimeout: false, timeRemaining: () => 40 });
  assert.deepEqual(built, [[0, 0, 0.5]]);
  idleCbs.shift()[0]({ didTimeout: true, timeRemaining: () => 0 });
  assert.deepEqual(built, [[0, 0, 0.5], [1024, 0, 0.5]]);
  idleCbs.shift()[0]({ didTimeout: false, timeRemaining: () => 40 });
  assert.deepEqual(built,
    [[0, 0, 0.5], [1024, 0, 0.5], [2048, 0, 0.5]]);
  assert.equal(idleCbs.length, 0); // runner stopped, queue empty
  // runner restarts for a later chunk
  run('queueChunk1114(3072,0)');
  assert.equal(idleCbs.length, 1);
}
console.log('outside-city-v1119 ok');
