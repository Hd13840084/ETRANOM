import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
const env = fs.readFileSync('assets/env-props-v235.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1114/);
assert.match(idx, /outside-city-v996\.js\?v=1114/);
for (const k of ['entryPrewarm1114:true',
  'outsidePlatesWarmAtBoot1114:true', 'chunkBuildStagger1114:true',
  'oneChunkBuildPerFrame1114:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1114:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// warmed images are reused, decode never repeated
assert.ok(js.includes('window.__outsideWarmImgs1114[TEX[k]]'));
assert.ok(js.includes('window.__outsideWarmImgs1114[newMeta1000.src]'));
assert.ok(env.includes(
  "window.__outsideWarmImgs1114['assets/env-props-detailed-v235.webp']"));
assert.ok(idx.includes("S.pscene==='outside')warmOutside1114()"));
assert.ok(idx.includes("nextScene==='outside'&&window.__warmOutside1114"));
{
  // behavioural: boot prewarm starts every outside plate once
  const a = idx.indexOf('const OUTSIDE_WARM1114=');
  const b = idx.indexOf("if(typeof S!=='undefined'&&S.pscene==='outside')warmOutside1114();", a);
  assert.ok(a > 0 && b > a);
  const started = [], loaded = [];
  const c = { console, window: {}, S: { pscene: 'outside' },
    Image: class {},
    loadPlate(im, src) { loaded.push(src); return { src }; },
    plateReady(im) { started.push(im.src); return false; } };
  vm.createContext(c);
  vm.runInContext(idx.slice(a, b) +
    "if(typeof S!=='undefined'&&S.pscene==='outside')warmOutside1114();", c);
  assert.equal(loaded.length, 8, 'all 8 outside plates created at boot');
  assert.deepEqual(started, loaded, 'every plate started, none lazy');
  vm.runInContext('warmOutside1114()', c);
  assert.equal(loaded.length, 8, 'second warm is a no-op');
  assert.equal(Object.keys(c.window.__outsideWarmImgs1114).length, 8);
}
{
  // behavioural: one in-frame chunk build, rest queued between frames
  const a = js.indexOf('  function groundChunkDraw1010(');
  const b = js.indexOf('  let prefetch997=false;', a);
  assert.ok(a > 0 && b > a);
  const builds = [], timers = [];
  const c = { console,
    chunkCache996: new Map(),
    groundScale1008: () => 1,
    chunkSuffix1021: () => '|s',
    groundChunk996(cx, cy, s) {
      builds.push([cx, cy, s]);
      const cvs = { cx, cy };
      c.chunkCache996.set(cx + ',' + cy + '|' + (s || 1) + '|s', cvs);
      return cvs;
    },
    setTimeout(fn) { timers.push(fn); return timers.length; } };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  const r = vm.runInContext(
    '[groundChunkDraw1010(0,0),groundChunkDraw1010(1024,0),' +
    'groundChunkDraw1010(2048,0),groundChunkDraw1010(3072,0)]', c);
  assert.ok(r[0] && r[0].scale === .5, 'first chunk builds half-size');
  assert.ok(r.slice(1).every(v => v === null),
    'later chunks never build inside the same frame');
  assert.equal(builds.length, 1, 'exactly one in-frame build');
  assert.equal(timers.length, 3, 'three chunks queued between frames');
  // duplicate queue for same chunk is deduped
  vm.runInContext('groundChunkDraw1010(1024,0)', c);
  assert.equal(timers.length, 3, 'queued chunk not queued twice');
  for (const fn of timers) fn();
  assert.equal(builds.length, 4, 'queued chunks build between frames');
  // next frame budget reset: a fresh missing chunk builds again
  const r2 = vm.runInContext(
    'chunkBudget1114=1;groundChunkDraw1010(4096,0)', c);
  assert.ok(r2 && r2.scale === .5, 'budget resets each frame');
  // cached chunk still blits with budget spent
  const r3 = vm.runInContext('groundChunkDraw1010(0,0)', c);
  assert.ok(r3 && r3.c, 'stale/half chunk blits, never null when cached');
}
console.log('outside-city-v1114 ok');
