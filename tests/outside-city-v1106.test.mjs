import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
const clash = fs.readFileSync(
  'assets/outside-reset-clash-v959.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1106/);
assert.match(idx, /outside-city-v996\.js\?v=1106/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1106/);
for (const k of ['thresholdRingOnlyAtEntrance1106:true',
  'noDetachedRoadRing1106:true',
  'destinationMarkerDot1106:true',
  'interactRangeUnchanged1106:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1106:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* no entrance ring drawn straight from 190px any more: the
   only ring996 calls left are the two helpers themselves */
const ringCalls = js.match(/ring996\(/g) || [];
assert.equal(ringCalls.length, 3,
  'ring996 def + threshold + dest only, got '+ringCalls.length);
assert.ok(!/<190\)\s*\n?\s*ring996/.test(js),
  'no 190px entrance ring');
assert.equal((js.match(/thresholdRing1106\(/g) || []).length, 9,
  'helper def + 8 entrance sites');
/* interact ranges unchanged */
assert.match(js, /dist\(hero\.x,hero\.y,qe\.x,qe\.y\+56\),190,10\)/);
assert.match(js, /if\(hd<170\)return\{type:'outsideHallEnter919'/);
/* city/settlement destination marker shares the rule */
assert.match(clash,
  /dist\(hero\.x,hero\.y,dest994\.x,dest994\.y\)>96/);
assert.match(clash, /ring959\(dest994\.x,dest994\.y,22\)/);

/* Behavioural: run the shipped ring996 + v1106 helpers. */
{
  const start = js.indexOf('  function ring996(rx,ry,rad){');
  const end = js.indexOf('  function shadow996(', start);
  assert.ok(start > 0 && end > start, 'ring slice');
  let strokes = 0, fills = 0; const arcs = [];
  const c = {
    console,
    hero: { x: 0, y: 0 },
    dist: (x0, y0, x1, y1) => Math.hypot(x1 - x0, y1 - y0),
    x: {
      save() {}, restore() {}, beginPath() {}, closePath() {},
      moveTo() {}, lineTo() {},
      stroke() { strokes++; }, fill() { fills++; },
      arc(px, py, r) { arcs.push([px, py, r]); },
    },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  const reset = () => { strokes = 0; fills = 0; arcs.length = 0; };

  /* hero 190px off: no detached ring on the road */
  reset(); run('hero.x=0;hero.y=0;thresholdRing1106(190,0,54)');
  assert.equal(strokes, 0, 'far entrance ring hidden');
  /* hero 130px off (outside rad+58=112): still hidden */
  reset(); run('thresholdRing1106(130,0,54)');
  assert.equal(strokes, 0, 'near-but-not-at ring hidden');
  /* hero essentially at the entrance: ring under him */
  reset(); run('thresholdRing1106(100,0,54)');
  assert.equal(strokes, 2, 'threshold ring draws at entrance');
  /* big gate ring scales with its radius (62+58=120) */
  reset(); run('thresholdRing1106(150,0,62)');
  assert.equal(strokes, 0, 'gate ring hidden at 150');
  reset(); run('thresholdRing1106(110,0,62)');
  assert.equal(strokes, 2, 'gate ring draws at 110');
  /* destination marker: small ring + centre dot */
  reset(); run('destRing1106(500,300)');
  assert.equal(strokes, 3, 'dest ring + dot outline');
  assert.equal(fills, 1, 'dest centre dot filled');
  assert.deepEqual(arcs, [[500, 300, 4.5]], 'dot at destination');
}
console.log('outside-city-v1106 ok');
