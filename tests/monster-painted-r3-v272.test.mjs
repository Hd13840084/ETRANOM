import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync('assets/monster-painted-r3-v272.js','utf8');
assert.match(js,/handPaintedSheets=138/);assert.match(js,/region!==3/);
assert.match(fs.readFileSync('index.html','utf8'),/painted-r3-v272/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r3z${z}-painted-v272.webp`;
assert.ok(fs.existsSync(p),p);assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r3-v272 ok: 138/460');
