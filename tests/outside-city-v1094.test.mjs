import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');
const clash = read('assets/outside-reset-clash-v959.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1094/);
assert.match(idx, /outside-city-v996\.js\?v=1094/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1094/);
for (const k of [
  'cancelArmBoundToExactBuild1094:true',
  'changedStageOrDeliveredRearms1094:true',
  'newBuildNeverCancelledByOldArm1094:true',
  'cancelLabelOnlyForArmedBuild1094:true',
  'cancelRefundKept1094:true',
  'coinsOnce1094:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1094:true',
  'cancelArmKey1094===armKey1094',
  'window.__cancelArmKey1094=cancelArmKey1094'])
  assert.ok(js.includes(k), k);
/* The confirm label only shows for the armed build. */
assert.ok(clash.includes('window.__cancelArmKey1094==='),
  'clash label bound to armed build');

/* Behavioural: shipped cancel, stub world, fake clock. */
{
  const start = js.indexOf('  let cancelArm1045=0');
  const end = js.indexOf('  /* ---- market/echo', start);
  assert.ok(start > 0 && end > start, 'cancel segment');
  const toasts = [];
  const c = { console, now: 6000000, window: {},
    S: { mats: { wood: 1 },
      houseBuild: { district: 0, plot: 49, type: 3,
        stage: 1, delivered: { wood: 2 },
        complete: false, place: 0 } },
    noSession1087: () => false,
    houseBuildState253: () => c.S.houseBuild,
    houseStageMats: () => [{ key: 'wood', n: 3 }],
    myPlot: () => ({ type: 0 }),
    snap1045: () => ({}),
    houseConfirm1045: () => {},
    showHouseBuild253: () => {},
    showPlot: () => {},
    hud: () => {}, save: () => {},
    fa: n => String(n),
    toast: m => { toasts.push(m); } };
  c.Date = class extends Date { static now() { return c.now; } };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const cancel = c.window.cancelHouseBuild962;
  assert.equal(typeof cancel, 'function');

  /* Arm on stage 1 with 2 wood delivered. */
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(toasts.length, 1);
  assert.ok(c.window.__cancelArmKey1094.includes(':3:1:'));

  /* More materials delivered inside the window: the
     old warning must not cancel the changed build;
     this tap re-arms with a fresh warning. */
  c.S.houseBuild.delivered.wood = 3;
  c.now += 701;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(c.S.mats.wood, 1);
  assert.equal(toasts.length, 2);

  /* Fast double tap on the same build stays silent. */
  c.now += 120;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(toasts.length, 2);

  /* Deliberate tap cancels and refunds all 3 wood. */
  c.now += 581;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, true);
  assert.equal(c.S.mats.wood, 4);
  assert.equal(c.window.__cancelArmKey1094, '');

  /* A different build started inside an old arm window
     is never cancelled by that arm. */
  c.S.houseBuild = { district: 0, plot: 49, type: 3,
    stage: 1, delivered: { wood: 1 },
    complete: false, place: 0 };
  cancel(0, 49);
  c.S.houseBuild = { district: 0, plot: 49, type: 5,
    stage: 0, delivered: { wood: 1 },
    complete: false, place: 0 };
  c.now += 701;
  const before = toasts.length;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(c.S.mats.wood, 4);
  assert.equal(toasts.length, before + 1);
  c.now += 701;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, true);
  assert.equal(c.S.mats.wood, 5);
}

console.log('v1094 cancel arm bound to exact build ok');
