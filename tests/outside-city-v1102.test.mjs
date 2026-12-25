import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1102/);
assert.match(idx, /outside-city-v996\.js\?v=1102/);
assert.ok(idx.includes('<button id="act" onclick="interact()">'));
for (const k of ['actClickCaptureDispatchesInteract1102:true',
  'potClickCaptureDispatchesDrink1102:true','actInlineOnclick1102:true',
  'pointerAndClickShareOneTap1102:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10','extraButton:false',
  'newSql:false','richCityV291Applied:false','v1102:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
{
  const start = js.indexOf("  if(typeof document!=='undefined'&&\n     document.addEventListener&&!document.__v1090){");
  const end = js.indexOf('  /* v1091 exact double tap', start);
  assert.ok(start > 0 && end > start);
  const calls = [], handlers = {}, seen = new Map();
  let now = 10000000;
  const c = { console,
    document: { addEventListener: (ev, fn) => { handlers[ev] = fn; } },
    doubleTap1088: key => {
      if (now - (seen.get(key) || 0) < 700) return true;
      seen.set(key, now); return false;
    },
    interact: () => calls.push('interact'),
    drink: () => calls.push('drink') };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const ev = id => ({ target: { id, closest: null }, stopped: 0,
    stopPropagation() { this.stopped++; }, preventDefault() {} });
  /* synthetic click alone (no pointerdown) dispatches */
  let e = ev('act'); handlers.click(e);
  assert.deepEqual(calls, ['interact']);
  assert.equal(e.stopped, 1, 'inline onclick not double-fired');
  /* pointerdown + trailing click fire exactly once */
  now += 1000;
  handlers.pointerdown(ev('act'));
  now += 120;
  handlers.click(ev('act'));
  assert.deepEqual(calls, ['interact', 'interact']);
  /* pot click alone dispatches; other targets untouched */
  now += 1000;
  handlers.click(ev('pot'));
  assert.deepEqual(calls, ['interact', 'interact', 'drink']);
  e = ev('cv'); handlers.click(e);
  assert.equal(e.stopped, 0);
}
console.log('v1102 click-capture interact dispatch ok');
