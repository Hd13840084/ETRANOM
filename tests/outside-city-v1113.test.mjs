import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1113/);
assert.match(idx, /outside-city-v996\.js\?v=1113/);
for (const k of ['roadWashRoot1113:true', 'roadBaseWarm1113:true',
  'roadTextureAlpha1113:true', 'cobblesOpaque1113:true',
  'jointsDarkWide1113:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1113:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// root: pale texture wash removed at all four stone call sites
const a = js.indexOf('  function roadDetail1111(');
const b = js.indexOf('  const GROUND_TINT1010', a);
const seg = js.slice(a, b);
assert.equal((seg.match(/g\.fillStyle='#9c8464';/g) || []).length, 4,
  'warm mid-brown base at avenue/path/lane/plaza');
assert.equal((seg.match(/g\.globalAlpha=\.55;/g) || []).length, 4,
  'pale stone texture alpha .55, no wash');
assert.ok(!seg.includes("g.fillStyle='#b3a284'"), 'pale base gone');
assert.ok(!seg.includes('g.globalAlpha=.86'), 'wash alpha gone');
{
  const start = js.indexOf('  function roadDetail1111(');
  const end = js.indexOf('  function stone996(', start);
  const fills = [], strokes = [], pts = [];
  const g = { globalAlpha: 1, fillStyle: '', strokeStyle: '',
    lineWidth: 1, lineJoin: '',
    beginPath() {}, closePath() {},
    moveTo(x, y) { pts.push([x, y]); }, lineTo(x, y) { pts.push([x, y]); },
    fill() { fills.push([g.globalAlpha, g.fillStyle]); },
    stroke() { strokes.push([g.globalAlpha, g.strokeStyle, g.lineWidth]); } };
  const c = { console };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  c.__g = g;
  vm.runInContext('roadDetail1111(__g,0,0,170,1128)', c);
  const light = fills.filter(f => f[1] === '#e2cf9e' && f[0] === .58);
  const dark = fills.filter(f => f[1] === '#8a6f47' && f[0] === .52);
  assert.ok(light.length > 10 && dark.length > 10,
    'near-opaque two-tone cobbles ' + light.length + '/' + dark.length);
  const joints = strokes.filter(s => s[1] === '#4f3a22');
  assert.ok(joints.length > 30, 'joints ' + joints.length);
  assert.ok(joints.every(s => s[0] === .85 && s[2] === 5),
    'dark wide joints survive chunk scale');
  const pebbles = fills.filter(f => f[1] === '#6b5233');
  assert.ok(pebbles.length > 20 && pebbles.every(f => f[0] === .85),
    'dark pebbles ' + pebbles.length);
  assert.equal(g.globalAlpha, 1, 'alpha restored');
}
console.log('outside-city-v1113 ok');
