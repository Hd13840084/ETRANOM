import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /2026-12-24-outside-reset-clash-v1101/);
assert.match(idx, /outside-city-v996\.js\?v=1101/);
for (const k of [
  'actPointerDownDispatchesInteract1101:true',
  'potPointerDownDispatchesDrink1101:true',
  'actLabelCacheNeverDetached1101:true',
  'clickAfterPointerDownSuppressed1101:true',
  'bridges50:true', 'approvedNew20x5:true',
  'plotsPerDistrict:10', 'extraButton:false',
  'newSql:false', 'richCityV291Applied:false', 'v1101:true',
]) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
assert.ok(idx.includes('frame._act1042.isConnected'),
  'act label cache re-queries a detached clone');

/* Behavioural: shipped capture dispatch. Pointerdown on
   act/pot fires the current handler once; the trailing
   click and a fast second tap are suppressed; a deliberate
   tap after the window fires again; other targets pass. */
{
  const start = js.indexOf("  if(typeof document!=='undefined'&&\n     document.addEventListener&&!document.__v1090){");
  const end = js.indexOf('  /* v1091 exact double tap', start);
  assert.ok(start > 0 && end > start, 'dispatch segment');
  const calls = [];
  const handlers = {};
  let now = 9000000;
  const seen = new Map();
  const c = {
    console,
    document: {
      addEventListener: (ev, fn, cap) => { handlers[ev] = fn; },
    },
    doubleTap1088: key => {
      if (now - (seen.get(key) || 0) < 700) return true;
      seen.set(key, now); return false;
    },
    interact: () => calls.push('interact'),
    drink: () => calls.push('drink'),
  };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const ev = id => ({
    target: { id, closest: null },
    stopped: 0, prevented: 0,
    stopPropagation() { this.stopped++; },
    preventDefault() { this.prevented++; },
  });
  let e = ev('act'); handlers.pointerdown(e);
  assert.deepEqual(calls, ['interact']);
  assert.equal(e.stopped, 1);
  now += 120;
  e = ev('act'); handlers.click(e);
  assert.deepEqual(calls, ['interact'], 'trailing click suppressed');
  assert.equal(e.stopped, 1);
  now += 120;
  handlers.pointerdown(ev('act'));
  assert.deepEqual(calls, ['interact'], 'double tap once');
  now += 581;
  handlers.pointerdown(ev('act'));
  assert.deepEqual(calls, ['interact', 'interact'],
    'deliberate tap after window fires');
  now += 1000;
  handlers.pointerdown(ev('pot'));
  assert.deepEqual(calls, ['interact', 'interact', 'drink']);
  now += 1000;
  e = ev('cv'); handlers.pointerdown(e);
  assert.equal(e.stopped, 0, 'canvas pointerdown untouched');
  assert.equal(calls.length, 3);
}

console.log('v1101 pointerdown interact dispatch ok');
