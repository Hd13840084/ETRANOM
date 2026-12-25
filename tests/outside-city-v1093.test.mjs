import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');
const clash = read('assets/outside-reset-clash-v959.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1093/);
assert.match(idx, /outside-city-v996\.js\?v=1093/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1093/);
for (const k of [
  'cancelBuildConfirmNeverBlownThrough1093:true',
  'cancelSecondTapDeliberateOnly1093:true',
  'cancelArmLabelReallyShows1093:true',
  'cancelRefundKept1093:true',
  'coinsOnce1093:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1093:true',
  'window.__cancelArm1093=cancelArm1045',
  'Date.now()-cancelArm1045<700'])
  assert.ok(js.includes(k), k);
/* The panel button label reads the live arm, not the
   dead v962 one. */
assert.ok(clash.includes('window.__cancelArm1093'),
  'clash label reads live arm');

/* Behavioural: shipped cancel, stub world, fake clock. */
{
  const start = js.indexOf('  let cancelArm1045=0;');
  const end = js.indexOf('  /* ---- market/echo', start);
  assert.ok(start > 0 && end > start, 'cancel segment');
  const toasts = [];
  const c = { console, now: 5000000, window: {},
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

  /* First tap only arms: warning, label arm exposed,
     construction untouched, nothing refunded. */
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(c.S.mats.wood, 1);
  assert.equal(c.window.__cancelArm1093, c.now);
  assert.equal(toasts.length, 1);

  /* The second half of one fast double tap is silent:
     it must not cancel, refund or disarm. */
  c.now += 120;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(c.S.mats.wood, 1);
  assert.equal(toasts.length, 1);
  assert.ok(c.window.__cancelArm1093 > 0);

  /* A deliberate tap after the window cancels and
     refunds the delivered materials in full. */
  c.now += 581;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, true);
  assert.equal(c.S.mats.wood, 3);
  assert.equal(c.window.__cancelArm1093, 0);

  /* An expired arm re-arms instead of cancelling. */
  c.S.houseBuild = { district: 0, plot: 49, type: 3,
    stage: 1, delivered: { wood: 1 },
    complete: false, place: 0 };
  cancel(0, 49);
  c.now += 15001;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, false);
  assert.equal(c.S.mats.wood, 3);
  c.now += 701;
  cancel(0, 49);
  assert.equal(c.S.houseBuild.complete, true);
  assert.equal(c.S.mats.wood, 4);
}

console.log('v1093 cancel confirm never blown through ok');
