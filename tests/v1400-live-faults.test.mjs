import {readFileSync} from 'node:fs';import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
const city=readFileSync('assets/city-interiors-v848.js','utf8');
const areas=readFileSync('assets/world-region1-areas-v1400.js','utf8');
const sw=readFileSync('sw.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1400'"));
assert.ok(idx.includes('world-region1-areas-v1400.js?v=1400'));
assert.ok(idx.includes('danger-separate-v1161.js?v=1400'));
assert.ok(idx.includes('city-interiors-v848.js?v=1400'));
new Function(danger);new Function(city);new Function(areas);new Function(sw);
// NPC root: no sister substitution, bounds guard, early correct cells
assert.ok(!idx.includes('img=settlementNpcAnim;'),'sister substitution deleted');
assert.ok(idx.includes('source rect outside sheet = no body, no shadow, no label'));
assert.ok(idx.includes('__drawInteriorNpcEarly1400'));
assert.ok(idx.includes('market:8')&&idx.includes('guest:4'));
assert.ok(city.includes('__drawInteriorNpcEarly1400'));
// brown strip + collision + FPS roots
assert.ok(idx.includes("pad=scene==='in'?0:36"));
assert.ok(idx.includes('r<=256'));
assert.ok(city.includes('Math.abs(px-L.exit[0])<46'));
assert.ok(idx.includes('for(let k=0;k<8;k++)pool.push(fetchOne())'));
assert.ok(sw.includes('etranom-assets-v1400')&&sw.includes('data-module1241'));
assert.ok(!idx.includes("addEventListener('load',()=>navigator.serviceWorker"));
// cage centre strip hero+NPC
assert.ok(idx.includes('centre coat strip unrotated behind legs'));
assert.ok(danger.includes('centre coat strip closes leg-half V gap'));
// region1 areas 2-5 wired
for(const a of ['z1_2','z1_3','z1_4','z1_5']){
  assert.ok(danger.includes(`__region1AreaSolid1400('${a}'`),a+' solid');
  assert.ok(danger.includes(`__region1AreaProps1400('${a}')`),a+' props');
  assert.ok(areas.includes(a+':['),a+' prop list');}
assert.ok(areas.includes('exact ellipse = visible prop body'));
console.log('v1400 live faults + region1 areas PASS');
