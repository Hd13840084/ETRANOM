import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(idx,/painted-r4-v273/);assert.match(idx,/\?v=273/);
assert.doesNotMatch(idx,/\?v=269/);
assert.match(city,/cityPattern\(g,1/);assert.match(city,/cityPattern\(g,0/);
assert.match(city,/cityGroundTextured/);
assert.doesNotMatch(idx,/rgba\(200,150,255/);
console.log('painted-r4-v273 ok');
