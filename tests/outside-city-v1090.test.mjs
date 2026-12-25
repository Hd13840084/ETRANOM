import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1090/);
assert.match(idx, /outside-city-v996\.js\?v=1090/);
for (const k of [
  'exactDoubleTapOnceBattleConsumableCraft1090:true',
  'battleTurnPotionManaOnce1090:true',
  'hudPotionInteractCaptureGuard1090:true',
  'friendToggleNotUndone1090:true',
  'realRepeatAfterWindowStillInstant1090:true',
  'coinsOnce1090:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1090:true',
  "wrapLocal1089('battleAct'", "wrapLocal1089('drink'",
  "wrapLocal1089('craftSourceItem828'",
  "wrapLocal1089('toggleFriend'",
  "doubleTap1088('drink:')", "doubleTap1088('interact:')"])
  assert.ok(js.includes(k), k);

/* Behavioural: shipped wrappers + HUD capture guard with
   stub local taps and a controllable clock. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const calls = [];
  let capture = null;
  const c = { console, calls, now: 2000000, window: {},
    document: { addEventListener: (type, fn, cap) => {
      assert.equal(type, 'click'); assert.equal(cap, true);
      capture = fn; } } };
  c.Date = class extends Date { static now() { return c.now; } };
  for (const n of ['battleAct', 'drink', 'drinkRegionElixir870',
    'craftSourceItem828', 'craftRegionGear868',
    'craftRegionElixir870', 'craftRegionBanner871',
    'raiseRegionBanner871', 'equipRegionGear868',
    'doProfession', 'breakStone', 'fuseSkills',
    'toggleFriend'])
    c.window[n] = (...a) => { calls.push([n, ...a]); };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const later = () => { c.now += 701; };
  const count = n => calls.filter(x => x[0] === n).length;

  /* Battle: exact double attack/potion is one turn;
     a different action still works; repeat after the
     window works. */
  c.window.battleAct('atk'); c.window.battleAct('atk');
  c.window.battleAct('pot'); c.window.battleAct('pot');
  assert.deepEqual(calls.filter(x => x[0] === 'battleAct'),
    [['battleAct', 'atk'], ['battleAct', 'pot']]);
  later(); c.window.battleAct('atk');
  assert.equal(count('battleAct'), 3);

  /* Consumable / craft / profession / stone / toggle /
     friend exact double taps once each, repeat works. */
  for (const [n, ...a] of [['drink'], ['drinkRegionElixir870', 3],
    ['craftSourceItem828', 'r1'], ['craftRegionGear868', 2, 'weapon'],
    ['craftRegionElixir870', 4], ['craftRegionBanner871', 5],
    ['raiseRegionBanner871', 5], ['equipRegionGear868', 'g1'],
    ['doProfession', 'mine'], ['breakStone'], ['fuseSkills'],
    ['toggleFriend', 'friend-1234']]) {
    later();
    c.window[n](...a); c.window[n](...a);
    assert.equal(count(n), 1, n);
    later(); c.window[n](...a);
    assert.equal(count(n), 2, n + ' repeat');
  }

  /* HUD potion/interact buttons captured the original
     listeners: the document capture guard stops the
     second fast tap before it reaches them, and a tap
     after the window passes. */
  assert.equal(typeof capture, 'function');
  const click = id => {
    let stopped = 0;
    capture({ target: { id },
      stopPropagation: () => stopped++,
      preventDefault: () => {} });
    return stopped; };
  later();
  assert.equal(click('pot'), 0);
  assert.equal(click('pot'), 1);
  /* bag drink shares the same key inside the window */
  const drinkBefore = count('drink');
  c.window.drink();
  assert.equal(count('drink'), drinkBefore);
  later();
  assert.equal(click('pot'), 0);
  later();
  assert.equal(click('act'), 0);
  assert.equal(click('act'), 1);
  later();
  assert.equal(click('act'), 0);
  /* unrelated clicks never stopped */
  assert.equal(click('bag'), 0);
  assert.equal(click('bag'), 0);
}

console.log('v1090 exact double tap once battle consumable craft ok');
