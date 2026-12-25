import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
const mr = fs.readFileSync('assets/map-root-v820.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1118/);
assert.match(idx, /outside-city-v996\.js\?v=1118/);
assert.match(idx, /map-root-v820\.js\?v=1118/);
for (const k of ['bodyPlateExactOrHide1118:true',
  'bodyPlateNearestFirst1118:true',
  'labelBoxZoomScaled1118:true',
  'flushNeverClampShiftsBody1118:true',
  'npcHeadAnchorPerRow1118:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1118:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// per-row measured settlement head anchor: Niloofar row7 head
// sits right of cell centre, old single -7 was wrong-signed
assert.ok(idx.includes(
  'label(n.x+(settle?[-5,5,-10,-8,-11,-6,-2,6,-9,-8][row]:-11)*n.dir+(f.sway||0),n.y-(settle?128:118)'));
assert.ok(!idx.includes('label(n.x-(settle?7:11)*n.dir'));
// body plates never stack-shift in the outside wrapper
assert.ok(js.includes('noStack?[0]:[0,-44,44,-88,88]'));
assert.ok(!js.includes('noStack?[0,-44]'));
// flush: body plates hide on clamp instead of shifting
assert.ok(mr.includes('l.noStack=!!noStack'));
assert.ok(mr.includes('(b.noStack?1:0)-(a.noStack?1:0)'));

{
  // behavioural: shipped label999 + label wrapper + flushBody.
  // Live v1117 geometry: neighbour (Niloofar) and keeper
  // (Kourosh) anchors 38 world px apart vertically, long
  // plates; at desktop zoom 1.55 their screen plates are 59px
  // apart and 26px tall -- no overlap. The old unscaled box
  // collided them and stair-stepped one plate -44 world px.
  const a = js.indexOf('const labelSeen999');
  const b = js.indexOf('const hallsApi', a);
  assert.ok(a > 0 && b > a);
  const drawn = [];   // banner sprite blits [dx, dy]
  const plates = [];  // plates reaching prevLabel [text, px, py]
  const g = () => ({
    font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
    textAlign: '', textBaseline: '',
    measureText(t) { return { width: t.length * 9 }; },
    beginPath() {}, roundRect() {}, rect() {},
    fill() {}, stroke() {}, fillText() {},
  });
  const c = {
    console,
    scene: 'outside',
    hero: { x: 900, y: 900 },
    profileName: 'ارون',
    S: { heroName: 'ارون' },
    bridgeLift1025: () => 0,
    document: {
      createElement: () => ({ width: 0, height: 0, getContext: g }),
    },
    x: {
      globalAlpha: 1, font: '',
      measureText(t) { return { width: t.length * 9 }; },
      drawImage(spr, dx, dy) { drawn.push([dx, dy]); },
    },
    label(px, py, text) { plates.push([text, px, py]); return true; },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  const run = (code) => vm.runInContext(code, c);
  const reset = (zoom) => {
    drawn.length = 0; plates.length = 0;
    run('labelSeen999.clear();labelBoxes1018.length=0;' +
      'bannerQueue1117.length=0;bodyQueue1118.length=0;' +
      'signQueue1118.length=0;deferBanners1117=false;' +
      'deferBody1118=false;labelZoom1118=' + zoom);
  };
  const NIL = '🧑 نیلوفر دیده‌بان — نگهبان باغچه‌ها';
  const KOU = '🧑 کوروش دیده‌بان — سنگربان سنگر شمالی';
  // entity pass in depth order (north neighbour first), hero
  // reserve box first, plot sign + quarter banner deferred
  reset(1.55);
  run('pushLabelBox1041(900,800,190/labelZoom1118)');
  run('deferBanners1117=true;deferBody1118=true');
  run(`label999(560,760,'🏡 قطعه ۴۹ — خالی','#fff2c4',18,true)`);
  run(`label999(500,430,'🏡 محلهٔ ۴ — دیده‌بان','#d4af37',22,true)`);
  run(`label(500,600,'${NIL}','#ffe9a8',19,true)`);
  run(`label(620,638,'${KOU}','#ffe9a8',19,true)`);
  assert.equal(plates.length, 0, 'body plates deferred');
  run('deferBody1118=false;flushBody1118()');
  // both exact anchors: no -44 stair-step, no sideways shift
  assert.deepEqual(plates, [[KOU, 620, 638], [NIL, 500, 600]],
    'both body plates exact at zoom 1.55, got ' +
    JSON.stringify(plates));
  run('deferBanners1117=false;' +
    'for(const q of bannerQueue1117)label999(...q);' +
    'bannerQueue1117.length=0');
  assert.equal(drawn.length, 2, 'plot sign and banner draw');
  // true overlap, same row: nearest (to hero) exact, farther
  // hides that frame instead of floating/shifting
  reset(1.55);
  run('deferBody1118=true');
  run(`label(500,600,'${NIL}','#ffe9a8',19,true)`); // farther
  run(`label(560,600,'${KOU}','#ffe9a8',19,true)`); // nearer hero x900
  run('deferBody1118=false;flushBody1118()');
  assert.deepEqual(plates, [[KOU, 560, 600]],
    'nearest exact, farther overlapping plate hides, got ' +
    JSON.stringify(plates));
  // hero reserve collision: NPC plate hides, never shifts
  reset(1.55);
  run('pushLabelBox1041(900,800,190/labelZoom1118)');
  run('deferBody1118=true');
  run(`label(880,800,'${NIL}','#ffe9a8',19,true)`);
  run('deferBody1118=false;flushBody1118()');
  assert.equal(plates.length, 0,
    'plate colliding hero reserve hides exact-or-hide');
  // sign queued via label() shifts around a body plate
  reset(1.55);
  run('deferBody1118=true');
  run(`label(500,600,'تابلوی قطعه','#fff',22)`);
  run(`label(500,600,'${NIL}','#ffe9a8',19,true)`);
  run('deferBody1118=false;flushBody1118()');
  assert.equal(plates.length, 2, 'body + shifted sign draw');
  assert.deepEqual(plates[0], [NIL, 500, 600],
    'body exact before sign');
  assert.notEqual(plates[1][2], 600, 'sign shifted off body row');
  // phone zoom 0.9: 38 world px = 34 screen px, plates 26 tall
  // still clear vertically with the zoom-scaled threshold
  reset(0.9);
  run('deferBody1118=true');
  run(`label(500,600,'${NIL}','#ffe9a8',19,true)`);
  run(`label(620,638,'${KOU}','#ffe9a8',19,true)`);
  run('deferBody1118=false;flushBody1118()');
  assert.deepEqual(plates, [[KOU, 620, 638], [NIL, 500, 600]],
    'both exact at phone zoom too');
}

{
  // behavioural: shipped map-root label queue + flushLabels.
  // A body plate needing a 30px screen clamp hides instead of
  // shifting right of its body; a sign still clamp-shifts; a
  // body plate beats a nearer sign for the same row.
  const a = mr.indexOf('const labelQueue');
  const b = mr.indexOf('const prevFrame', a);
  assert.ok(a > 0 && b > a);
  const blits = [];
  const g = () => ({
    font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
    textAlign: '', textBaseline: '', direction: '',
    measureText(t) { return { width: t.length * 9 }; },
    beginPath() {}, roundRect() {}, rect() {},
    fill() {}, stroke() {}, fillText() {}, scale() {},
  });
  const c = {
    console,
    W: 1920, H: 959, DPR: 1,
    hero: { x: 1000, y: 1000 },
    profileName: 'ارون',
    S: { heroName: 'ارون' },
    dist: (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2),
    camera: () => ({ x: 1000, y: 1000, z: 1.55 }),
    document: {
      createElement: () => ({ width: 0, height: 0, getContext: g }),
    },
    x: {
      font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
      textAlign: '', textBaseline: '', direction: '',
      imageSmoothingEnabled: false, imageSmoothingQuality: '',
      measureText(t) { return { width: t.length * 9 }; },
      save() {}, restore() {}, setTransform() {},
      beginPath() {}, roundRect() {}, fill() {}, stroke() {},
      fillText() {},
      drawImage(spr, dx, dy, w, h) { blits.push([dx, dy, w, h]); },
    },
    label() { throw new Error('raw label replaced by queue'); },
  };
  vm.createContext(c);
  vm.runInContext(mr.slice(a, b), c);
  const run = (code) => vm.runInContext(code, c);
  // body plate centre 30px from left edge, plate ~180 wide:
  // clamp would shift it ~64px right of the head -> hide
  blits.length = 0;
  run(`label(1000+(60-960)/1.55,900,'🧑 نیلوفر دیده‌بان — نگهبان باغچه‌ها','#ffe9a8',19,true)`);
  run('flushLabels()');
  assert.equal(blits.length, 0,
    'edge body plate hides, never clamp-shifted');
  // same spot as a sign: clamp-shifts and draws
  blits.length = 0; run('labelQueue.length=0');
  run(`label(1000+(60-960)/1.55,900,'تابلوی قطعه خالی','#fff',22)`);
  run('flushLabels()');
  assert.equal(blits.length, 1, 'sign clamp-shifts and draws');
  // body vs nearer sign same row: body exact wins, sign hides
  blits.length = 0; run('labelQueue.length=0');
  run(`label(1010,900,'تابلوی نزدیک','#fff',24)`);
  run(`label(1000,900,'🧑 نیلوفر','#ffe9a8',19,true)`);
  run('flushLabels()');
  assert.equal(blits.length, 1, 'one plate on the shared row');
  // body plate centred on hero x: dx = 960 - w/2
  assert.ok(Math.abs(blits[0][0] + blits[0][2] / 2 - 960) < 1,
    'body plate exact centre, sign hidden, got ' +
    JSON.stringify(blits));
}
console.log('outside-city-v1118 ok');
