import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1116/);
assert.match(idx, /outside-city-v996\.js\?v=1116/);
for (const k of ['npcPlateOnMeasuredHead1116:true',
  'bodyPlateGluedOrHidden1116:true',
  'bodyPlateStackCap1116:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1116:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// NPC plate seated on the pixel-measured head centre, mirrored
// by facing, plate bottom just above the measured head top
assert.ok(idx.includes(
  'label(n.x-(settle?7:11)*n.dir+(f.sway||0),n.y-(settle?128:118)'));
assert.ok(!idx.includes('label(n.x,n.y-124'));
// outside stack: body plates exact anchor or one row up only
assert.ok(js.includes('noStack?[0,-44]:[0,-44,44,-88,88]'));
{
  // behavioural: shipped index label() -- a body plate near the
  // viewport edge hides instead of being clamp-dragged off the
  // head; a sign plate still clamps; a centred body plate draws
  // exactly at its anchor
  const a = idx.indexOf('const labelW={}');
  const b = idx.indexOf('let T=0', a);
  assert.ok(a > 0 && b > a);
  const drawn = [];
  const c = {
    console,
    clamp: (v, lo, hi) => Math.max(lo, Math.min(hi, v)),
    rr() {},
    hero: { x: 500, y: 500 },
    S: { heroName: 'قهرمان' },
    x: {
      measureText(t) { return { width: t.length * 10 }; },
      fill() {}, stroke() {},
      fillText(t, px, py) { drawn.push([t, px, py]); },
    },
  };
  vm.createContext(c);
  vm.runInContext(idx.slice(a, b), c);
  vm.runInContext(
    'viewBox={x0:0,x1:1000,y0:0,y1:1000,top:0,bot:0}', c);
  // NPC plate 30px from the left edge: clamp would drag it
  // ~40px right off the head -> hidden, never detached
  vm.runInContext("label(30,400,'نیلوفر','#fff',19,true)", c);
  assert.equal(drawn.length, 0, 'edge body plate hides, not dragged');
  // same spot as a sign (no noStack): still clamps and draws
  vm.runInContext("label(30,400,'تابلوی شهر','#fff',19)", c);
  assert.equal(drawn.length, 1, 'sign plate still clamps');
  assert.ok(drawn[0][1] > 30, 'sign moved inside the viewport');
  // centred NPC plate draws exactly at the head anchor x
  vm.runInContext("label(489,372,'نیلوفر','#fff',19,true)", c);
  assert.equal(drawn.length, 2, 'centred body plate draws');
  assert.equal(drawn[1][1], 489, 'plate x is the exact anchor');
  // body plate above the safe top hides instead of dropping down
  vm.runInContext("label(600,10,'نگهبان','#fff',19,true)", c);
  assert.equal(drawn.length, 2, 'top body plate hides, not dropped');
}
console.log('outside-city-v1116 ok');
