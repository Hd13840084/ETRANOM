import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/living-places-v679/);
assert.ok(!idx.includes('?v=671'));
for(const scene of ['grainfield','rootwood','ironhollow'])
  assert.match(idx,new RegExp("scene:'"+scene+"',home:"));
assert.match(idx,/v673 region hub guard/);
assert.match(idx,/v674 outside stall keepers/);
assert.match(idx,/v675 boss-room guard/);
assert.match(idx,/b\.infoOnly/);
assert.match(living,/__worldComplete679/);
assert.match(living,/regionHubGuards:10/);
assert.match(living,/outsideStallKeepers:8/);
console.log('living-places-v679 ok');
