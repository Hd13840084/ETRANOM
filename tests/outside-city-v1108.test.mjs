import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1108/);
assert.match(idx, /outside-city-v996\.js\?v=1108/);
/* clash unchanged this stage, its cache version stays v1106 */
assert.match(idx, /outside-reset-clash-v959\.js\?v=1106/);
for (const k of ['thresholdRingEllipseFeetInside1108:true',
  'noStandaloneRingBesideBody1108:true',
  'heroPlateGluedWhileMoving1108:true',
  'heroPlateNoViewportClamp1108:true',
  'interactRangeUnchanged1108:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1108:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* the old circular rad+14 gate is gone everywhere */
assert.ok(!js.includes('r1107+14'), 'no circular rad+14 gate');
assert.ok(!js.includes('thresholdRing1107('), 'no old helper');
const ringCalls = js.match(/ring996\(/g) || [];
assert.equal(ringCalls.length, 3,
  'ring996 def + threshold + dest only, got '+ringCalls.length);
assert.equal((js.match(/thresholdRing1108\(/g) || []).length, 9,
  'helper def + 8 entrance sites');
/* interact ranges unchanged */
assert.match(js, /dist\(hero\.x,hero\.y,qe\.x,qe\.y\+56\),190,10\)/);
assert.match(js, /if\(hd<170\)return\{type:'outsideHallEnter919'/);
/* hero plate snapped through the anchor helper in the wrapper */
assert.match(js, /\[px,py\]=heroPlateAnchor1108\(px,py\)/);
/* hero plate bypasses the viewBox clamp in index label() */
assert.match(idx, /if\(viewBox&&!_heroPlate1108\)/);

/* Behavioural: shipped ring996 + v1108 ellipse gate + anchor. */
{
  const start = js.indexOf('  function ring996(rx,ry,rad){');
  const end = js.indexOf('  function shadow996(', start);
  assert.ok(start > 0 && end > start, 'ring slice');
  const aStart = js.indexOf('  function heroPlateAnchor1108(px,py){');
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
  const ring = (px, py, rad) => {
    reset(); run(`thresholdRing1108(${px},${py},${rad})`);
    return strokes;
  };

  /* v1107 live fault: centres 60px N and S of the feet (rad54)
     passed the circular rad+14 gate and drew two wide rings
     on the road with the feet inside neither; now hidden */
  run('hero.x=0;hero.y=0');
  assert.equal(ring(0, -60, 54), 0, 'ring 60px north hidden');
  assert.equal(ring(0, 60, 54), 0, 'ring 60px south hidden');
  assert.equal(ring(0, -40, 54), 0, 'ring 40px north hidden');
  assert.equal(ring(68, 0, 54), 0, 'ring 68px east hidden');
  assert.equal(ring(50, 25, 54), 0, 'diagonal beside body hidden');
  /* return gate rad62 / tower rad76: same ellipse rule */
  assert.equal(ring(0, -55, 62), 0, 'gate ring 55px north hidden');
  assert.equal(ring(0, 45, 76), 0, 'tower ring 45px south hidden');
  /* feet truly inside the ellipse: ring overlaps foot ring */
  assert.equal(ring(0, 0, 54), 2, 'ring draws feet at centre');
  assert.equal(ring(0, 28, 54), 2, 'ring draws feet inside south');
  assert.equal(ring(0, -28, 54), 2, 'ring draws feet inside north');
  assert.equal(ring(55, 0, 54), 2, 'ring draws overlapping east');
  assert.equal(ring(42, 21, 54), 2, 'ring draws diagonal inside');
  assert.equal(ring(0, 30, 62), 2, 'gate ring draws at gate');
  assert.equal(ring(0, 35, 76), 2, 'tower ring draws at tower');
  /* destination marker unchanged: small ring + centre dot */
  reset(); run('destRing1108(500,300)');
  assert.equal(strokes, 3, 'dest ring + dot outline');
  assert.equal(fills, 1, 'dest centre dot filled');
  assert.deepEqual(arcs, [[500, 300, 4.5]], 'dot at destination');

  /* hero plate anchor follows the moving hero same frame */
  for (const [hx, hy] of [[1000, 2000], [1000, 2060],
      [1030, 2130], [990, 2200]]) {
    run(`hero.x=${hx};hero.y=${hy}`);
    assert.deepEqual(
      [...run(`heroPlateAnchor1108(${hx + 30},${hy - 140})`)],
      [hx, hy - 104], 'plate glued over head while moving');
  }
  /* a far same-name remote plate is never dragged to the hero */
  assert.deepEqual(
    [...run('heroPlateAnchor1108(3000,1000)')],
    [3000, 1000], 'far plate left alone');
}

/* Behavioural: shipped index label() -- hero plate is never
   pulled north by the viewBox bottom clamp while the camera
   lags a southward move; other labels still clamp/hide. */
{
  const start = idx.indexOf('function label(px,py,text,acc,size,noStack){');
  const end = idx.indexOf('\nlet T=0,presT=0;', start);
  assert.ok(start > 0 && end > start, 'label slice');
  const drawn = [];
  const c = {
    console,
    hero: { x: 500, y: 1000 },
    profileName: 'Eron',
    S: { heroName: 'Eron' },
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    rr() {},
    /* camera lagging north: view bottom at y=1050, bot clamp
       would pull a plate at hero.y-104=896.. up as hero runs
       south past it */
    viewBox: { x0: 0, x1: 1000, y0: 400, y1: 1050, top: 118, bot: 104 },
    x: {
      font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
      textAlign: '', textBaseline: '',
      measureText: t => ({ width: t.length * 10 }),
      fill() {}, stroke() {},
      fillText(t, px, py) { drawn.push([t, px, py]); },
    },
  };
  vm.createContext(c);
  vm.runInContext(
    'const labelW={};let viewBox=null;' +
    'const _labelSeen919=new Map();let _frame919=0;', c);
  /* viewBox is a lexical let in index: set it inside the vm */
  vm.runInContext(
    'viewBox={x0:0,x1:1000,y0:400,y1:1050,top:118,bot:104}', c);
  vm.runInContext(idx.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  /* hero runs south, camera (viewBox) lags: plate anchor moves
     with hero every frame, exact head position, no clamp drift */
  for (const hy of [1000, 1040, 1080, 1120]) {
    drawn.length = 0;
    run(`_frame919++;hero.y=${hy};` +
      `label(hero.x,hero.y-104,'Eron','#ffd75e',17,true)`);
    assert.equal(drawn.length, 1, 'hero plate drawn at y='+hy);
    assert.equal(drawn[0][1], 500, 'plate x glued at y='+hy);
    assert.ok(Math.abs(drawn[0][2] - (hy - 104 - 17 * .52)) < 1e-9,
      'plate y exact head anchor at y='+hy+', got '+drawn[0][2]);
  }
  /* a non-hero label below the clamp is still hidden, not
     dragged detached into view */
  drawn.length = 0;
  run(`_frame919++;label(500,1120,'تابلو','#ffd75e',17,true)`);
  assert.equal(drawn.length, 0, 'far sign still hidden by clamp');
}
console.log('outside-city-v1108 ok');
