import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(idx,/city-fix-v271/);assert.match(idx,/\?v=271/);
assert.doesNotMatch(idx,/\?v=269/);
assert.match(city,/cityPattern\(g,1/);assert.match(city,/cityPattern\(g,0/);
assert.match(city,/cityGroundTextured/);
assert.doesNotMatch(idx,/rgba\(200,150,255/);
console.log('city-fix-v271 ok');
