import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1112/);
assert.match(idx, /outside-city-v996\.js\?v=1112/);
for (const k of ['roadCobbleContrast1112:true',
  'roadJointStrong1112:true','roadPebblesBig1112:true',
  'roadDetailBaked1111:true','bridges50:true',
  'approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1112:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
{
  const start = js.indexOf('  function roadDetail1111(');
  const end = js.indexOf('  function stone996(', start);
  assert.ok(start > 0 && end > start, 'road slice');
  const fills = [], strokes = [], pts = [];
  const g = { globalAlpha: 1, fillStyle: '', strokeStyle: '',
    lineWidth: 1, lineJoin: '',
    beginPath() {}, closePath() {},
    moveTo(x,y) { pts.push([x,y]); }, lineTo(x,y) { pts.push([x,y]); },
    fill() { fills.push([g.globalAlpha, g.fillStyle]); },
    stroke() { strokes.push([g.globalAlpha, g.strokeStyle, g.lineWidth]); } };
  const c = { console };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  c.__g = g;
  vm.runInContext('roadDetail1111(__g,0,0,170,1128)', c);
  const stones = fills.filter(f =>
    f[1] === '#e8d8ae' && (f[0] === .24) || f[1] === '#9a8460');
  assert.ok(stones.length > 30, 'cobbles '+stones.length);
  assert.ok(stones.every(f => f[0] === .24 || f[0] === .19),
    'stone alpha raised for contrast, still warm not pit');
  const joints = strokes.filter(s => s[1] === '#5f4a2e');
  assert.ok(joints.length > 30, 'joints '+joints.length);
  assert.ok(joints.every(s => s[0] === .50 && s[2] === 3.6),
    'joint stronger/wider');
  const pebbles = fills.filter(f => f[1] === '#7a6440');
  assert.ok(pebbles.length > 20, 'big pebbles '+pebbles.length);
  assert.ok(pebbles.every(f => f[0] === .72), 'pebble alpha');
  assert.equal(g.globalAlpha, 1, 'alpha restored');
}
console.log('outside-city-v1112 ok');
