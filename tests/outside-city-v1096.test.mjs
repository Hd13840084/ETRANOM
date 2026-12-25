import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1096/);
assert.match(idx, /outside-city-v996\.js\?v=1096/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1096/);
for (const k of [
  'claimNeverBlowsThroughToCarpenterChoice1096:true',
  'chooseNeverBlowsThroughToDeliver1096:true',
  'deliverNeverBlowsThroughToBuild1096:true',
  'buildNeverArmsCancel1096:true',
  'deliberateNextStepAfterWindowStillInstant1096:true',
  'coinsOnce1096:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1096:true',
  "wrapShared1092('claimPlot','houseFlow1096:')",
  'window.__houseFlow1096=',
  'window.__houseFlow1096())'])
  assert.ok(js.includes(k), k);
/* deliver/build/cancel each check the shared key first */
assert.equal(
  js.split("if(doubleTap1088('houseFlow1096:'))").length - 1, 3);

/* Behavioural: shipped tap guards, stub claim, fake clock.
   Every house-flow step re-renders the panel instantly in
   the same place, so one fast double tap must advance
   exactly one step: claim never chooses a house, choose
   never delivers, deliver never builds, build never arms
   cancel. A deliberate next tap after the window works. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'tap guard segment');
  const claims = [];
  const c = { console, now: 8000000,
    window: { claimPlot: (...a) => claims.push(a) } };
  c.Date = class extends Date { static now() { return c.now; } };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const flow = () => c.window.__houseFlow1096();
  assert.equal(typeof flow, 'function');

  /* Claim lands; the carpenter choice under the second
     half of the same double tap is blocked. */
  c.window.claimPlot(2, 49);
  assert.deepEqual(claims, [[2, 49]]);
  c.now += 120;
  assert.equal(flow(), true, 'choose blocked after claim');
  c.now += 120;
  assert.equal(flow(), true, 'still one step per window');

  /* Deliberate choice after the window passes, and its
     own double tap cannot deliver materials. */
  c.now += 461;
  assert.equal(flow(), false, 'deliberate choose passes');
  c.now += 120;
  assert.equal(flow(), true, 'deliver blocked after choose');

  /* Deliberate deliver passes; build under its double
     tap is blocked; deliberate build passes; cancel arm
     under its double tap is blocked. */
  c.now += 581;
  assert.equal(flow(), false, 'deliberate deliver passes');
  c.now += 120;
  assert.equal(flow(), true, 'build blocked after deliver');
  c.now += 581;
  assert.equal(flow(), false, 'deliberate build passes');
  c.now += 120;
  assert.equal(flow(), true, 'cancel arm blocked after build');

  /* Deliberate cancel arm, then deliberate confirm after
     the window (v1093 arm rule kept). */
  c.now += 581;
  assert.equal(flow(), false, 'deliberate cancel arm passes');
  c.now += 120;
  assert.equal(flow(), true, 'confirm never blown through');
  c.now += 581;
  assert.equal(flow(), false, 'deliberate confirm passes');

  /* A fresh claim double tap still claims exactly once. */
  c.now += 1000;
  c.window.claimPlot(3, 7);
  c.now += 120;
  c.window.claimPlot(3, 8);
  assert.deepEqual(claims, [[2, 49], [3, 7]]);
}

console.log('v1096 house-flow blow-through once ok');
