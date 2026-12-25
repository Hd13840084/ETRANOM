import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /2026-12-24-outside-reset-clash-v1100/);
assert.match(idx, /outside-city-v996\.js\?v=1100/);
for (const k of [
  'actButtonDispatchesCurrentInteract1100:true',
  'potButtonDispatchesCurrentDrink1100:true',
  'joystickKnobStaysInsideRing1100:true',
  'plotInteractRangeCoversYard1100:true',
  'heroNameOnceBehindBuilding1100:true',
  'bridges50:true', 'approvedNew20x5:true',
  'plotsPerDistrict:10', 'extraButton:false',
  'newSql:false', 'richCityV291Applied:false', 'v1100:true',
]) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
assert.ok(!idx.includes("addEventListener('click',interact)"),
  'act button no captured original');
assert.ok(!idx.includes("addEventListener('click',drink)"),
  'pot button no captured original');
assert.ok(js.includes('nearRange976:inYard1039?920:216'));
assert.ok(!js.includes('label999(hero.x,hero.y-104'),
  'no second hero plate behind building');

/* Behavioural: shipped button bindings dispatch to the
   CURRENT wrapped handler, not the captured original. */
{
  const calls = [];
  const handlers = {};
  const c = {
    console,
    interact: () => calls.push('original-interact'),
    drink: () => calls.push('original-drink'),
    $: id => ({ addEventListener: (ev, fn) => { handlers[id] = fn; } }),
  };
  vm.createContext(c);
  for (const id of ['act', 'pot']) {
    const line = idx.split('\n').find(l =>
      l.includes(`$('${id}').addEventListener('click',()=>`));
    assert.ok(line, id + ' dispatch binding shipped');
    vm.runInContext(line, c);
  }
  c.interact = () => calls.push('wrapped-interact');
  c.drink = () => calls.push('wrapped-drink');
  handlers.act(); handlers.pot();
  assert.deepEqual(calls, ['wrapped-interact', 'wrapped-drink']);
}

/* Behavioural: shipped joyMove keeps the knob inside its
   ring at full push in every direction, all ring sizes. */
{
  const start = idx.indexOf('function joyVector303');
  const end = idx.indexOf('cv.addEventListener', start);
  assert.ok(start > 0 && end > start, 'joy segment');
  for (const [ring, knobW] of [[72, 34], [88, 42], [112, 52], [80, 38]]) {
    const knob = { offsetWidth: knobW, style: {} };
    const c = {
      console, joyVec: null, knob,
      joy: { getBoundingClientRect: () =>
        ({ left: 0, top: 0, width: ring, height: ring }) },
    };
    vm.createContext(c);
    vm.runInContext(idx.slice(start, end), c);
    for (const [px, py] of [[999, ring / 2], [-999, ring / 2],
      [ring / 2, 999], [999, 999], [-999, -999]]) {
      c.joyMove({ clientX: px, clientY: py });
      const ox = parseFloat(knob.style.left.match(/\+ (-?[\d.]+)px/)[1]);
      const oy = parseFloat(knob.style.top.match(/\+ (-?[\d.]+)px/)[1]);
      assert.ok(Math.hypot(ox, oy) + knobW / 2 <= ring / 2,
        `knob inside ring ${ring}/${knobW}: ${ox},${oy}`);
      assert.ok(Math.hypot(c.joyVec.x, c.joyVec.y) > .9,
        'full push still full vector');
    }
  }
}

/* Plot yard range: deepest in-yard point stays inside the
   frame-loop expiry (nearRange976+24 from the gate point). */
{
  const gateDy = 292; /* centre -> gate+42, non-canal quarter */
  const deepest = Math.hypot(400, 360 + gateDy);
  assert.ok(deepest < 920 + 24, 'yard plot label never expires in yard');
  assert.ok(216 + 24 < deepest, 'old range really did expire');
}

console.log('v1100 interact dispatch + joystick ring + plot yard ok');
