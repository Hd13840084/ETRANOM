import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync('assets/monster-painted-r6-v276.js','utf8');
assert.match(js,/handPaintedSheets=276/);assert.match(js,/region!==6/);
assert.match(fs.readFileSync('index.html','utf8'),/painted-r7-battle-sprite-v278/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r6z${z}-painted-v276.webp`;
assert.ok(fs.existsSync(p),p);assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r6-v276 ok: 276/460');
