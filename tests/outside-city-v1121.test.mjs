// v1121 frame pacing + sharpness recovery.
// Live v1120 two-phase: with three stale check windows still
// rendering FPS was 5-7; after closing them, same window:
// standing 91~71 dip48, walking east 15~58/49~52/42~51, west
// 71~60/57~53/47~60, final standing 43~51 -- yet image soft.
// Counted roots: (1) clarity return needed f>=52 in every
// 500ms window, walking windows 42-49 reset it forever, so
// perfScale stayed at the .45 start (864x432 upscaled 2.2x);
// (2) large-screen pixel budget 800k capped DPR ~.66 on
// 1920x959 regardless of perfScale; (3) visible half-size
// ground chunk never queued its full-size build and prefetch
// idle threshold 10ms starved while walking, so cobbles
// stayed half-size smoothing-off and neighbours were missing
// on arrival (dip to 15).
import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const js = fs.readFileSync(
  new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
const idx = fs.readFileSync(
  new URL('../index.html', import.meta.url), 'utf8');

for (const k of ['perfEmaAdapt1121:true', 'sharpBudget1121:true',
  'walkingAvgRecovers1121:true', 'dropSustainedOnly1121:true',
  'exactChunkUpgradeIdle1121:true', 'prefetchIdle5_1121:true',
  'prefetchStaleEvict1121:true', 'platesExactOrHide1118:true',
  'bridges50:true', 'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1121:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
assert.ok(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1121'"));
assert.ok(idx.includes('assets/outside-city-v996.js?v=1121'));
assert.ok(!js.includes('lowPiece1119('));

{
  // behavioural: shipped perfBudget1121 + perfAdapt1121 slice
  const a = idx.indexOf('let perfEma1121=0;');
  const b = idx.indexOf('function rs(){', a);
  assert.ok(a > 0 && b > a);
  const c = { console, W: 1920, H: 959, perfScale: 0.45,
    perfT: 0, perfGood871: 0 };
  vm.createContext(c);
  vm.runInContext(idx.slice(a, b), c);
  const run = (code) => vm.runInContext(code, c);

  // budget: light while struggling, sharp once scale proven
  assert.equal(run('perfBudget1121(1920,959,.45)'), 800000);
  assert.equal(run('perfBudget1121(1920,959,.62)'), 2100000);
  assert.equal(run('perfBudget1121(390,844,.82)'), 2400000);
  // at scale .87 the sharp budget allows the full canvas
  assert.ok(1920 * 959 * 0.87 * 0.87 < run('perfBudget1121(1920,959,.87)'));
  // old 800k budget capped DPR near .66 on this screen
  assert.ok(Math.sqrt(800000 / (1920 * 959)) < 0.67);

  // walking average 55 recovers .45 -> sharp within ~6s of
  // 500ms windows (old rule: f>=52 sustained, +.05/900ms,
  // any 42-49 window reset the streak)
  let now = 4000;
  for (let i = 0; i < 12; i++) { run(`perfAdapt1121(55,${now})`); now += 500; }
  assert.ok(c.perfScale >= 0.87,
    'walking avg recovers to sharp, got ' + c.perfScale);
  for (let i = 0; i < 6; i++) { run(`perfAdapt1121(60,${now})`); now += 500; }
  assert.ok(c.perfScale <= 0.95 && c.perfScale >= 0.94,
    'cap .95 large, got ' + c.perfScale);

  // isolated chunk-dip window (f=15) never drops scale
  const beforeDip = c.perfScale;
  run(`perfAdapt1121(15,${now})`); now += 500;
  run(`perfAdapt1121(55,${now})`); now += 500;
  assert.equal(c.perfScale, beforeDip, 'isolated dip holds scale');

  // hold band: sustained 40 neither rises nor drops
  run('perfScale=0.7;perfEma1121=40;perfGood871=0');
  for (let i = 0; i < 6; i++) { run(`perfAdapt1121(40,${now})`); now += 500; }
  assert.equal(c.perfScale, 0.7, '34-46 band holds, no oscillation');

  // sustained low average drops stepwise to floor, never below
  for (let i = 0; i < 30; i++) { run(`perfAdapt1121(28,${now})`); now += 500; }
  assert.equal(c.perfScale, 0.45, 'sustained 28 reaches floor .45');

  // severe sustained collapse drops fast but stops at floor
  run('perfScale=0.9;perfEma1121=0;perfGood871=0');
  for (let i = 0; i < 10; i++) { run(`perfAdapt1121(8,${now})`); now += 500; }
  assert.equal(c.perfScale, 0.45, 'severe collapse reaches floor');

  // entry grace: first windows never drop a sharp phone start
  run('W=390;H=844;perfScale=0.82;perfEma1121=0;perfGood871=0;perfT=0');
  run('perfAdapt1121(6,500)');
  run('perfAdapt1121(6,1000)');
  assert.equal(c.perfScale, 0.82, 'entry dip never drops scale');
}

{
  // behavioural: shipped queueChunk1114 + prefetchChunks997
  const q0 = js.indexOf('let chunkBudget1114=1;');
  const q1 = js.indexOf('function drawGround996', q0);
  assert.ok(q0 > 0 && q1 > q0);
  const built = [];
  const idleCbs = [];
  const chunkCache996 = new Map();
  const c = {
    console, perfScale: 0.87,
    document: { createElement: () => ({ width: 0, height: 0 }) },
    W: 20480, H: 8108,
    chunkCache996,
    chunkSuffix1021: () => '|sfx',
    groundScale1008: () => 1,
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
  vm.runInContext(js.slice(q0, q1), c);
  const run = (code) => vm.runInContext(code, c);
  const fireIdle = (deadline) => {
    const [fn] = idleCbs.shift() || [];
    assert.ok(fn, 'idle callback queued');
    fn(deadline);
  };

  // exact upgrade queues full-size build in idle, deduped,
  // never synchronous, timeout never forces it
  run('queueChunk1114(8192,6144,true);queueChunk1114(8192,6144,true)');
  assert.equal(built.length, 0, 'no synchronous exact build');
  fireIdle({ didTimeout: true, timeRemaining: () => 0 });
  assert.equal(built.length, 0, 'timeout never forces exact build');
  fireIdle({ didTimeout: false, timeRemaining: () => 30 });
  assert.deepEqual(built, [[8192, 6144, 1]],
    'exact upgrade builds full-size once');

  // plain queue still builds half-size first
  run('queueChunk1114(9216,6144)');
  fireIdle({ didTimeout: false, timeRemaining: () => 30 });
  assert.deepEqual(built[1], [9216, 6144, 0.5]);

  // prefetch: stale-suffix chunks no longer hold the pixel
  // budget hostage; 5ms idle slice builds (10ms starved
  // while walking), timeout still never builds
  chunkCache996.clear(); built.length = 0; idleCbs.length = 0;
  for (let i = 0; i < 14; i++)
    chunkCache996.set(i * 1024 + ',0|1|old',
      { width: 1024, height: 1024 });
  run('prefetchChunks997(10240,6500,11480,7120)');
  assert.ok(idleCbs.length > 0,
    'prefetch queued despite stale-full cache');
  assert.ok(chunkCache996.size < 14, 'stale chunks evicted');
  fireIdle({ didTimeout: true, timeRemaining: () => 0 });
  assert.equal(built.length, 0, 'prefetch timeout never builds');
  fireIdle({ didTimeout: false, timeRemaining: () => 5 });
  assert.equal(built.length, 1, '5ms idle slice builds neighbour');
  assert.equal(built[0][2], undefined, 'prefetch builds exact scale');
}
console.log('v1121 ok');
