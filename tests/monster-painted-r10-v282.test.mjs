import fs from 'node:fs';import assert from 'node:assert';
const js=fs.readFileSync('assets/monster-painted-r10-v282.js','utf8');
assert.match(js,/handPaintedSheets=460/);assert.match(js,/region!==10/);
const idx=fs.readFileSync('index.html','utf8');assert.match(idx,/painted-r10-v282/);
assert.match(idx,/9:281,10:282/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r10z${z}-painted-v282.webp`;assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r10-v282 ok: 460/460');
