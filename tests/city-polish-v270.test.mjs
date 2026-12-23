import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(idx,/precise-collision-v274/);assert.match(idx,/\?v=274/);
assert.doesNotMatch(idx,/\?v=269/);
assert.match(city,/cityPattern\(g,1/);assert.match(city,/cityPattern\(g,0/);
assert.match(city,/cityGroundTextured/);
assert.doesNotMatch(idx,/rgba\(200,150,255/);
console.log('precise-collision-v274 ok');
