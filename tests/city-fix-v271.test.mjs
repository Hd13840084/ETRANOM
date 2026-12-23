import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/painted-r7-battle-sprite-v278/);assert.match(idx,/BUILD\.match/);
assert.match(idx,/scene==='in'\?148:136/);
assert.match(fs.readFileSync('assets/city-ground-r10-v249.js','utf8'),/segs=Math\.max/);
assert.match(fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8'),/h=w;/);
console.log('painted-r7-battle-sprite-v278 ok');
