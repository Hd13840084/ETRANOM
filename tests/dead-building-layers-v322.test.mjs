import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const read=f=>fs.readFileSync(f,'utf8');
/* Dead layers: overwritten before first frame, never called back. */
assert.ok(!/drawBuilding=|drawBuildingFront=|drawCity=/.test(
  read('assets/painted-buildings-monsters-v239.js')),'v239 dead layers remain');
assert.ok(!/drawBuilding=|drawBuildingFront=|drawSettlement=/.test(
  read('assets/painted-settlements-r2-v241.js')),'v241 dead layers remain');
assert.ok(!/drawBuildingFallback|drawBuildingFront=/.test(
  read('assets/fps-fountain-fix-v264.js')),'v264 dead fallback remains');
assert.ok(!/drawBuildingFront=/.test(read('assets/single-building-v286.js')),
  'v286 front superseded by v309 remains');
assert.ok(!read('assets/city-ground-r10-v249.js').includes('_drawCity249'),
  'v249 dead capture remains');
/* Live pieces kept: atlases, cells, box, label entity, final v309 body. */
assert.match(read('assets/painted-buildings-monsters-v239.js'),/cityBuildingsAtlas/);
assert.match(read('assets/painted-settlements-r2-v241.js'),/SETTLE_BUILDING_CELL/);
assert.match(read('assets/single-building-v286.js'),/drawBuilding=function/);
const v309=read('assets/live-faults-v309.js');
assert.equal((v309.match(/drawBuildingFront=function/g)||[]).length,1,
  'exactly one final building-front renderer');
assert.equal((v309.match(/drawBuildingFallback=function/g)||[]).length,1,
  'exactly one loading fallback body');
assert.equal((v309.match(/x\.drawImage\(atlas/g)||[]).length,1,
  'exactly one painted building draw');
const idx=read('index.html');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(!/\?v=32[01]["']/.test(idx),'stale script cache version');
console.log('dead-building-layers-v322 ok: one building renderer, dead layers gone');
