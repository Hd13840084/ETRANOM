import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(!idx.includes('?v=287'),'stale script cache version');
assert.match(idx,/scene-atlas-cache-v287\.js\?v=3\d\d/);
const settle=fs.readFileSync('assets/painted-settlements-r2-v241.js','utf8');
assert.ok(!settle.includes('plateReady(settlementBuildingsAtlas); /* v268 start now */'),
  'settlement atlas still starts in city');
for(const f of ['painted-npc-r3-v242.js','painted-npc-r4-v243.js',
  'painted-npc-r5-v244.js','painted-npc-r6-v245.js',
  'painted-npc-r7-v246.js','painted-npc-r8-v247.js',
  'painted-npc-r9-v248.js']){
  const s=fs.readFileSync('assets/'+f,'utf8');
  assert.ok(!s.includes('drawNpc=function'),f+' NPC wrapper returned');
}
const npc=fs.readFileSync('assets/npc-painted-unified-v312.js','utf8');
assert.ok(npc.indexOf('entry.scenes.includes(scene)')<
  npc.indexOf('const img=atlas(entry.version)'),
  'unified NPC starts atlas before scene check');
const region=fs.readFileSync('assets/region-ground-v251.js','utf8');
assert.match(region,/keys\.length>1/,'region ground cache not bounded to two');
const sg=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
assert.match(sg,/skeys\.length>2/,'settlement ground cache not bounded to two');
const sandbox={console,window:{},scene:'city',
  settlementBuildingsAtlas:{_started:false},cityBuildingsAtlas:{_started:true},
  regionGroundCache:{a:{},b:{}},settleGroundCache:{grainfield:{}}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('assets/scene-atlas-cache-v287.js','utf8'),sandbox);
const r=sandbox.window.__sceneAtlasReport();
assert.equal(r.settlementAtlasStarted,false);
assert.equal(r.regionGroundCacheMax,undefined);
assert.equal(sandbox.window.__sceneAtlasCache287.regionGroundCacheMax,2);
assert.equal(sandbox.window.__sceneAtlasCache287.fallbackDeleted,false);
console.log('scene-atlas-cache-v287 ok: scene-only starts + bounded grounds');
