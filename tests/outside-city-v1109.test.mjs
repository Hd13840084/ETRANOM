import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
const root = fs.readFileSync('assets/map-root-v820.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1109/);
assert.match(idx, /outside-city-v996\.js\?v=1109/);
assert.match(idx, /map-root-v820\.js\?v=1109/);
for (const k of ['thresholdRingStrictEllipse1109:true',
  'noRingSouthOfFeet1109:true','heroPlateNoFlushClamp1109:true',
  'interactRangeUnchanged1109:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1109:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* widened ellipse gone; strict drawn ellipse only */
assert.ok(!js.includes('r1108+6') && !js.includes('.34+12'),
  'no widened gate');
assert.equal((js.match(/thresholdRing1109\(/g) || []).length, 9,
  'helper def + 8 entrance sites');
/* hero plate never clamped in the label flush either */
assert.match(root, /const cx945=isHero\?sx:/);
assert.match(root, /const cy945=isHero\?sy:/);
/* interact ranges unchanged */
assert.match(js, /dist\(hero\.x,hero\.y,qe\.x,qe\.y\+56\),190,10\)/);

{
  const start = js.indexOf('  function ring996(rx,ry,rad){');
  const end = js.indexOf('  function shadow996(', start);
  assert.ok(start > 0 && end > start, 'ring slice');
  let strokes = 0, fills = 0; const arcs = [];
  const c = { console, hero: { x: 0, y: 0 },
    x: { save() {}, restore() {}, beginPath() {}, closePath() {},
      moveTo() {}, lineTo() {}, stroke() { strokes++; },
      fill() { fills++; }, arc(px, py, r) { arcs.push([px, py, r]); } } };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  const ring = (px, py, rad) => { strokes = 0;
    run(`thresholdRing1109(${px},${py},${rad})`); return strokes; };
  /* v1108 live fault: centre 28px south of feet passed the
     widened gate, wide ring wholly south of the body */
  assert.equal(ring(0, 28, 54), 0, 'ring 28px south hidden');
  assert.equal(ring(0, -28, 54), 0, 'ring 28px north hidden');
  assert.equal(ring(55, 0, 54), 0, 'ring 55px east hidden');
  assert.equal(ring(42, 14, 54), 0, 'diagonal outside hidden');
  assert.equal(ring(0, 30, 62), 0, 'gate ring 30px south hidden');
  /* feet inside the drawn ellipse: ring overlaps foot ring */
  assert.equal(ring(0, 0, 54), 2, 'centre draws');
  assert.equal(ring(0, 17, 54), 2, 'feet inside south draws');
  assert.equal(ring(0, -17, 54), 2, 'feet inside north draws');
  assert.equal(ring(50, 0, 54), 2, 'feet inside east draws');
  assert.equal(ring(0, 20, 62), 2, 'gate feet inside draws');
  assert.equal(ring(0, 24, 76), 2, 'tower feet inside draws');
  strokes = 0; fills = 0;
  run('destRing1109(500,300)');
  assert.equal(strokes, 3, 'dest ring + dot outline');
  assert.deepEqual(arcs, [[500, 300, 4.5]], 'dot at destination');
}
console.log('outside-city-v1109 ok');
