import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1103/);
assert.match(idx, /outside-city-v996\.js\?v=1103/);
for (const k of ['actDispatchNeverPresetsTapKey1103:true',
  'wrappedInteractOwnsTapKey1103:true',
  'pointerClickInlineExactlyOnce1103:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10','extraButton:false',
  'newSql:false','richCityV291Applied:false','v1103:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
assert.ok(js.includes("wrapLocal1089('interact',()=>'')"),
  'wrapped interact owns interact: key');
const dispatch = js.slice(js.indexOf("document.addEventListener('pointerdown'"),
  js.indexOf('  /* v1091 exact double tap'));
assert.ok(!dispatch.includes("doubleTap1088('interact:')"),
  'dispatch never presets interact key');
assert.ok(!dispatch.includes("doubleTap1088('drink:')"),
  'dispatch never presets drink key');
{
  const start = js.indexOf("  if(typeof document!=='undefined'&&\n     document.addEventListener&&!document.__v1090){");
  const end = js.indexOf('  /* v1091 exact double tap', start);
  const calls = [], handlers = {}, seen = new Map();
  let now = 11000000;
  const doubleTap1088 = key => {
    if (now - (seen.get(key) || 0) < 700) return true;
    seen.set(key, now); return false;
  };
  /* shipped wrapLocal1089 semantics for interact/drink */
  const wrap = (name, fn) => () => {
    if (doubleTap1088(name + ':')) return;
    fn();
  };
  const c = { console, doubleTap1088,
    document: { addEventListener: (ev, fn) => { handlers[ev] = fn; } },
    interact: wrap('interact', () => calls.push('interact')),
    drink: wrap('drink', () => calls.push('drink')) };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const ev = id => ({ target: { id, closest: null },
    stopPropagation() {}, preventDefault() {} });
  /* one physical tap: pointerdown + click + inline = once */
  handlers.pointerdown(ev('act'));
  now += 120; handlers.click(ev('act'));
  now += 10; c.interact(); /* inline onclick if it ran */
  assert.deepEqual(calls, ['interact']);
  /* deliberate tap after window fires again */
  now += 581; handlers.click(ev('act'));
  assert.deepEqual(calls, ['interact', 'interact']);
  /* keyboard E path (direct wrapped call) still works */
  now += 1000; c.interact();
  assert.equal(calls.length, 3);
  /* pot same rule */
  now += 1000; handlers.pointerdown(ev('pot'));
  now += 120; handlers.click(ev('pot'));
  assert.deepEqual(calls.slice(3), ['drink']);
}
console.log('v1103 tap-key ownership ok');
