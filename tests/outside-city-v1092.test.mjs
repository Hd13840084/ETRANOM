import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1092/);
assert.match(idx, /outside-city-v996\.js\?v=1092/);
for (const k of [
  'confirmFlowNeverBlownThrough1092:true',
  'freshStartEachStepDeliberateTap1092:true',
  'adminGrantBanConfirmDeliberate1092:true',
  'chatSecondTapSilent1092:true',
  'echoLogShiftedIndexOnePerWindow1092:true',
  'diagOneServerRead1092:true',
  'realRepeatAfterWindowStillInstant1092:true',
  'coinsOnce1092:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1092:true',
  "wrapShared1092('resetSave','freshStartConfirm1092:')",
  "wrapShared1092('resetSaveStep2','freshStartConfirm1092:')",
  "wrapShared1092('doResetSave','freshStartConfirm1092:')",
  "wrapShared1092('adminGrantPending','adminGrantConfirm1092:')",
  "wrapShared1092('adminBanPending','adminBanConfirm1092:')",
  "wrapLocal1089('sendChat'",
  "wrapLocal1089('echoLogIdx'",
  "wrapLocal1089('mktDiag'",
  "wrapLocal1089('pickClass'"])
  assert.ok(js.includes(k), k);

/* Behavioural: shipped wrappers, stub taps, fake clock. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const calls = [];
  const names = [
    'resetSave', 'resetSaveStep2', 'doResetSave',
    'adminConfirmGrant', 'adminGrantPending',
    'adminConfirmBan', 'adminBanPending',
    'sendChat', 'echoLogIdx', 'mktDiag', 'pickClass'];
  const c = { console, calls, now: 4000000, window: {},
    document: { addEventListener: () => {} } };
  c.Date = class extends Date { static now() { return c.now; } };
  for (const n of names)
    c.window[n] = (...a) => { calls.push([n, ...a]); };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const later = () => { c.now += 701; };
  const count = n => calls.filter(x => x[0] === n).length;

  /* One double tap can never blow through fresh start:
     step 2 and the delete itself stay shut inside the
     window, each deliberate tap after it works. */
  c.window.resetSave();
  c.window.resetSaveStep2();
  c.window.doResetSave();
  assert.equal(count('resetSave'), 1);
  assert.equal(count('resetSaveStep2'), 0);
  assert.equal(count('doResetSave'), 0);
  later();
  c.window.resetSaveStep2();
  c.window.doResetSave();
  assert.equal(count('resetSaveStep2'), 1);
  assert.equal(count('doResetSave'), 0);
  later();
  c.window.doResetSave();
  assert.equal(count('doResetSave'), 1);

  /* Admin grant/ban confirm: the confirming tap must be
     deliberate, never the second half of a double tap. */
  later();
  c.window.adminConfirmGrant();
  c.window.adminGrantPending();
  assert.equal(count('adminGrantPending'), 0);
  later();
  c.window.adminGrantPending();
  assert.equal(count('adminGrantPending'), 1);
  later();
  c.window.adminConfirmBan(true);
  c.window.adminBanPending();
  assert.equal(count('adminBanPending'), 0);
  later();
  c.window.adminBanPending();
  assert.equal(count('adminBanPending'), 1);

  /* Chat / diag exact double tap is one silent tap, a
     real repeat after the window still works. */
  for (const n of ['sendChat', 'mktDiag']) {
    later();
    c.window[n](); c.window[n]();
    assert.equal(count(n), 1, n);
    later(); c.window[n]();
    assert.equal(count(n), 2, n + ' repeat');
  }

  /* Echo log index shifts: one log per window. */
  later();
  c.window.echoLogIdx(0); c.window.echoLogIdx(0);
  assert.equal(count('echoLogIdx'), 1);
  later(); c.window.echoLogIdx(0);
  assert.equal(count('echoLogIdx'), 2);

  /* Class pick: exact re-pick once, different class at
     once. */
  later();
  c.window.pickClass('mage'); c.window.pickClass('mage');
  c.window.pickClass('archer');
  assert.deepEqual(calls.filter(x => x[0] === 'pickClass'),
    [['pickClass', 'mage'], ['pickClass', 'archer']]);
}

console.log('v1092 confirm flow never blown through ok');
