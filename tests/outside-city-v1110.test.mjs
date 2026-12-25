import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1110/);
assert.match(idx, /outside-city-v996\.js\?v=1110/);
for (const k of ['groundDetailVisible1110:true',
  'groundPatchesTwoTone1110:true','groundTuftsSpeckles1110:true',
  'heroPlateSeatedOnHead1110:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1110:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* invisible anti-pit alpha gone; readable two-tone patches */
assert.ok(!js.includes('g.globalAlpha=.006'), 'no invisible patch');
assert.match(js, /g\.globalAlpha=sunlit1110\?\.13:\.10/);
assert.match(js, /'#cfe89a':GROUND_TINT1010\[d-1\]/);
/* plate anchor seated on the head everywhere */
assert.match(idx, /label\(hero\.x,hero\.y-100,/);
assert.ok(!js.includes('hero.y-104'), 'no stale -104 anchor');
assert.match(js, /return\[hero\.x,hero\.y-100\]/);

{
  /* behavioural: run the shipped groundDetail1010 on a stub */
  const start = js.indexOf('  function groundDetail1010(');
  const end = js.indexOf('  function bedPath1020(', start);
  assert.ok(start > 0 && end > start, 'ground slice');
  const fills = [], strokes = [];
  const g = { globalAlpha: 1, fillStyle: '', strokeStyle: '',
    lineWidth: 1, lineCap: '',
    save() {}, restore() {}, beginPath() {}, closePath() {},
    rect() {}, clip() {}, moveTo() {}, lineTo() {},
    fill() { fills.push([g.globalAlpha, g.fillStyle]); },
    stroke() { strokes.push(g.globalAlpha); } };
  const c = { console,
    GROUND_TINT1010: Array(10).fill('#2f6b2e'),
    GROUND_SPECK1010: Array(10).fill('#ffd75e') };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  c.__g = g;
  vm.runInContext('groundDetail1010(__g,8,0,0,1408,1408)', c);
  const patches = fills.filter(f => f[1] === '#cfe89a' || f[1] === '#2f6b2e');
  assert.ok(patches.length > 10, 'patches drawn '+patches.length);
  assert.ok(patches.every(f => f[0] >= .10),
    'every patch readable alpha, none invisible');
  assert.ok(patches.some(f => f[1] === '#cfe89a'), 'sunlit tone');
  assert.ok(patches.some(f => f[1] === '#2f6b2e'), 'district tone');
  const specks = fills.filter(f => f[1] === '#ffd75e');
  assert.ok(specks.length > 5, 'speckles drawn '+specks.length);
  assert.ok(strokes.length > 20, 'grass tufts '+strokes.length);
  assert.ok(strokes.every(a => a === .38), 'tuft alpha');
}
{
  /* behavioural: plate anchor snaps to hero.y-100 */
  const start = js.indexOf('  function heroPlateAnchor1108(');
  const end = js.indexOf("  if(typeof label==='function'){", start);
  assert.ok(start > 0 && end > start, 'anchor slice');
  const c = { console, hero: { x: 500, y: 900 } };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  assert.deepEqual([...run('heroPlateAnchor1108(520,780)')],
    [500, 800], 'near plate seated at y-100');
  assert.deepEqual([...run('heroPlateAnchor1108(900,780)')],
    [900, 780], 'far same-name plate untouched');
}
console.log('outside-city-v1110 ok');
