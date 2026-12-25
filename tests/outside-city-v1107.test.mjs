import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1107/);
assert.match(idx, /outside-city-v996\.js\?v=1107/);
/* clash unchanged this stage, its cache version stays v1106 */
assert.match(idx, /outside-reset-clash-v959\.js\?v=1106/);
for (const k of ['thresholdRingFeetInside1107:true',
  'noDetachedGoldRing1107:true',
  'heroPlateOneAnchor1107:true',
  'bodyRingNameSameFrame1107:true',
  'interactRangeUnchanged1107:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1107:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* the old rad+58 detached-ring allowance is gone everywhere */
assert.ok(!js.includes('r1106+58'), 'no rad+58 ring');
assert.ok(!js.includes('thresholdRing1106('), 'no old helper');
const ringCalls = js.match(/ring996\(/g) || [];
assert.equal(ringCalls.length, 3,
  'ring996 def + threshold + dest only, got '+ringCalls.length);
assert.equal((js.match(/thresholdRing1107\(/g) || []).length, 9,
  'helper def + 8 entrance sites');
/* interact ranges unchanged */
assert.match(js, /dist\(hero\.x,hero\.y,qe\.x,qe\.y\+56\),190,10\)/);
assert.match(js, /if\(hd<170\)return\{type:'outsideHallEnter919'/);
/* hero plate snapped through the anchor helper in the wrapper */
assert.match(js, /\[px,py\]=heroPlateAnchor1107\(px,py\)/);

/* Behavioural: run the shipped ring996 + v1107 helpers and the
   shipped hero-plate anchor. */
{
  const start = js.indexOf('  function ring996(rx,ry,rad){');
  const end = js.indexOf('  function shadow996(', start);
  assert.ok(start > 0 && end > start, 'ring slice');
  const aStart = js.indexOf('  function heroPlateAnchor1107(px,py){');
  const aEnd = js.indexOf("  if(typeof label==='function'){", aStart);
  assert.ok(aStart > 0 && aEnd > aStart, 'anchor slice');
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
  vm.runInContext(js.slice(aStart, aEnd), c);
  const run = code => vm.runInContext(code, c);
  const reset = () => { strokes = 0; fills = 0; arcs.length = 0; };

  /* v1106 live fault geometry: centre 100px NE of the feet
     (rad54) drew a wide detached ring; now hidden */
  reset(); run('hero.x=0;hero.y=0;thresholdRing1107(71,-71,54)');
  assert.equal(strokes, 0, 'ring centre 100px NE hidden');
  /* return gate rad62: centre 110px away drew in v1106, hidden */
  reset(); run('thresholdRing1107(78,-78,62)');
  assert.equal(strokes, 0, 'gate ring centre 110px NE hidden');
  /* feet inside the ring: gold ring overlaps body/foot ring */
  reset(); run('thresholdRing1107(40,-20,54)');
  assert.equal(strokes, 2, 'ring draws with feet inside');
  reset(); run('thresholdRing1107(0,60,62)');
  assert.equal(strokes, 2, 'gate ring draws at the gate');
  /* just outside rad+14 stays hidden, boundary is tight */
  reset(); run('thresholdRing1107(70,0,54)');
  assert.equal(strokes, 0, 'ring hidden just outside feet');
  /* destination marker unchanged: small ring + centre dot */
  reset(); run('destRing1107(500,300)');
  assert.equal(strokes, 3, 'dest ring + dot outline');
  assert.equal(fills, 1, 'dest centre dot filled');
  assert.deepEqual(arcs, [[500, 300, 4.5]], 'dot at destination');

  /* hero plate anchor: a plate queued NE beside a ring snaps
     back over the head, exactly hero.x / hero.y-104 */
  run('hero.x=10160;hero.y=7830');
  assert.deepEqual(
    [...run('heroPlateAnchor1107(10240,7755)')],
    [10160, 7726], 'displaced plate snaps over head');
  assert.deepEqual(
    [...run('heroPlateAnchor1107(10160,7726)')],
    [10160, 7726], 'correct plate unchanged');
  /* a far same-name remote plate is never dragged to the hero */
  assert.deepEqual(
    [...run('heroPlateAnchor1107(12000,7000)')],
    [12000, 7000], 'far plate left alone');
}
console.log('outside-city-v1107 ok');
