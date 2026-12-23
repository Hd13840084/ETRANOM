import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const region=fs.readFileSync('assets/region-ground-v251.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const collision=fs.readFileSync('assets/collision-precise-v274.js','utf8');
const outside=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);
assert.ok(!idx.includes('?v=663'));
const outdoor=idx.match(/const OUTDOOR_NPCS=\[([^\]]+)\]/)[1]
  .match(/'[^']+'/g);
assert.equal(outdoor.length,16,'every settlement building keeper outdoors');
for(const id of ['grain-granary','grain-barn','root-sawmill',
  'root-herbalist','iron-hall','iron-cartwright'])
  assert.ok(outdoor.includes("'"+id+"'"),id);
assert.match(region,/v665 visible centre landmark/);
assert.match(collision,/v665 centre landmark base only/);
assert.match(living,/v666 lair homes never sit/);
assert.match(outside,/v667 central fountain basin ellipse only/);
assert.match(outside,/v668 plot fence segments block/);
assert.match(outside,/house front-wall band only/);
assert.match(outside,/outLandmarkSolid669/);
assert.match(living,/__worldComplete671/);
assert.match(living,/regionCentreLandmarks:60/);
assert.match(living,/richCityDesignApplied:false/);
console.log('screenshot-warm-v720 ok');
