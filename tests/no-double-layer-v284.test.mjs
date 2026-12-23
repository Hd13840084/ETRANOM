import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
/* v284: Eron saw every building doubled. The city root fix landed in
   v283, but settlements, regions and boss rooms still fell back to the
   flat photo (with buildings painted in it) under the separate building
   sprites while the ground atlas loaded. That fallback is gone. */
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const sg=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
assert.ok(!sg.includes("!SETTLEMENTS[scene]||!plateReady(cityGroundAtlas)"),
  'settlement still falls back to flat plate while ground loads');
assert.match(sg,/v284: no flat-plate fallback/);
assert.match(sg,/settleGroundTextured/,'procedural ground must rebuild textured');
assert.match(sg,/entity placeholder, no photo/);
const rg=fs.readFileSync('assets/region-ground-v251.js','utf8');
assert.ok(!rg.includes("if(!i||!plateReady(cityGroundAtlas))"),
  'region still falls back to flat plate while ground loads');
assert.ok(!rg.includes("!bossRoom||!plateReady(cityGroundAtlas)"),
  'boss room still falls back to flat plate while ground loads');
assert.match(rg,/regionGroundTextured/,'procedural region ground must rebuild textured');
assert.match(rg,/v284 camera region only/,'boss ground full-canvas blit remains');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.ok(!idx.includes('?v=283'),'stale script cache version');
console.log('no-double-layer-v284 ok: settlements/regions/boss never draw flat plate under entities');
