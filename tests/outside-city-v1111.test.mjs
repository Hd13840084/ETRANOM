import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1111/);
assert.match(idx, /outside-city-v996\.js\?v=1111/);
for (const k of ['roadCobbleDetail1111:true',
  'roadTwoToneWorn1111:true','roadPebbles1111:true',
  'roadDetailBaked1111:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1111:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
/* every road surface carries the baked detail: avenue/street
   rect, tapered bridge path, horizontal lane, plaza */
assert.equal((js.match(/roadDetail1111\(g,/g) || []).length, 5,
  'definition + 4 road call sites');
{
  /* behavioural: run shipped roadDetail1111 on a stub */
  const start = js.indexOf('  function roadDetail1111(');
  const end = js.indexOf('  function stone996(', start);
  assert.ok(start > 0 && end > start, 'road slice');
  const fills = [], strokes = [];
  const g = { globalAlpha: 1, fillStyle: '', strokeStyle: '',
    lineWidth: 1, lineJoin: '',
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {},
    fill() { fills.push([g.globalAlpha, g.fillStyle]); },
    stroke() { strokes.push([g.globalAlpha, g.strokeStyle]); } };
  const c = { console };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  c.__g = g;
  /* one avenue-width strip, 170 wide, 1128 long */
  vm.runInContext('roadDetail1111(__g,0,0,170,1128)', c);
  const stones = fills.filter(f =>
    f[1] === '#e8d8ae' || f[1] === '#9a8460');
  assert.ok(stones.length > 30, 'cobbles drawn '+stones.length);
  assert.ok(stones.some(f => f[1] === '#e8d8ae'), 'light tone');
  assert.ok(stones.some(f => f[1] === '#9a8460'), 'worn tone');
  assert.ok(stones.every(f => f[0] === .11 || f[0] === .07),
    'stone alpha readable, never a dark pit');
  const joints = strokes.filter(s => s[1] === '#6e5838');
  assert.equal(joints.length, stones.length, 'joint per stone');
  assert.ok(joints.every(s => s[0] === .30), 'joint alpha');
  const pebbles = fills.filter(f => f[1] === '#8a7452');
  assert.ok(pebbles.length > 10, 'pebbles drawn '+pebbles.length);
  assert.equal(g.globalAlpha, 1, 'alpha restored');
}
console.log('outside-city-v1111 ok');
