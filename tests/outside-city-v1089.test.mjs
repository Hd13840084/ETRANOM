import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1089/);
assert.match(idx, /outside-city-v996\.js\?v=1089/);
for (const k of [
  'exactDoubleTapOnceLocalPurchases1089:true',
  'npcServiceMountForgeCompanionDoubleTapOnce1089:true',
  'sellNamedOneKeyedByItemNotIndex1089:true',
  'realRepeatAfterWindowStillInstant1089:true',
  'coinsOnce1089:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1089:true',
  "wrapLocal1089('svc'", "wrapLocal1089('buyMount'",
  "wrapLocal1089('craftItem'", "wrapLocal1089('sellNamedOne'"])
  assert.ok(js.includes(k), k);

/* Behavioural: shipped local-purchase wrappers with stub
   local purchase functions and a controllable clock. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const calls = [];
  const c = { console, calls, now: 1000000, window: {} };
  c.Date = class extends Date { static now() { return c.now; } };
  for (const n of ['svc', 'buyMount', 'craftItem', 'enchantAsh',
    'enchantNamedLoot', 'repairGear', 'temperGear',
    'temperNamedGear', 'adoptCompanion', 'feedCompanion',
    'feedCompanionLoot', 'sellLoot', 'sellNamedLoot'])
    c.window[n] = (...a) => { calls.push([n, ...a]); };
  c.window.__namedKeys = ['غنیمت الف', 'غنیمت ب'];
  c.window.sellNamedOne = ki => {
    calls.push(['sellNamedOne', c.window.__namedKeys[ki]]);
    c.window.__namedKeys.splice(ki, 1); };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const later = () => { c.now += 701; };
  const count = n => calls.filter(x => x[0] === n).length;

  /* NPC service double tap once; different service still
     works; real repeat after window works. */
  c.window.svc('smith'); c.window.svc('smith');
  c.window.svc('armor');
  assert.equal(count('svc'), 2);
  later(); c.window.svc('smith');
  assert.equal(count('svc'), 3);

  /* Mount / craft / enchant / repair / temper / companion
     exact double taps once each. */
  for (const [n, a] of [['buyMount', 'horse'], ['craftItem', 2],
    ['enchantAsh'], ['enchantNamedLoot'], ['repairGear', 'weapon'],
    ['temperGear'], ['temperNamedGear'],
    ['adoptCompanion', 'ember'], ['feedCompanion'],
    ['feedCompanionLoot'], ['sellLoot'], ['sellNamedLoot']]) {
    later();
    c.window[n](a); c.window[n](a);
    assert.equal(count(n), 1, n);
    later(); c.window[n](a);
    assert.equal(count(n), 2, n + ' repeat');
  }

  /* sellNamedOne: index shifts after first sale, so the
     second tap at index 0 would sell the NEXT loot; keyed
     by item name it is the same tap and sells nothing.
     After the window the next loot sells normally. */
  later();
  c.window.sellNamedOne(0); c.window.sellNamedOne(0);
  assert.deepEqual(calls.filter(x => x[0] === 'sellNamedOne'),
    [['sellNamedOne', 'غنیمت الف']]);
  later(); c.window.sellNamedOne(0);
  assert.deepEqual(calls.filter(x => x[0] === 'sellNamedOne'),
    [['sellNamedOne', 'غنیمت الف'], ['sellNamedOne', 'غنیمت ب']]);
}

console.log('v1089 exact double tap once local purchases ok');
