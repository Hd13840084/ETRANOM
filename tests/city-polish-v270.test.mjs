import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(idx,/city-faults-painted-r8-v279/);assert.match(idx,/\?v=279/);
assert.doesNotMatch(idx,/\?v=269/);
assert.match(city,/cityPattern\(g,1/);assert.match(city,/cityPattern\(g,0/);
assert.match(city,/cityGroundTextured/);
assert.doesNotMatch(idx,/rgba\(200,150,255/);
console.log('city-faults-painted-r8-v279 ok');
