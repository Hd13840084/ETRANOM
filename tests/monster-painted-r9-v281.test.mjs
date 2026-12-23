import fs from 'node:fs';import assert from 'node:assert';
const js=fs.readFileSync('assets/monster-painted-r9-v281.js','utf8');
assert.match(js,/handPaintedSheets=414/);assert.match(js,/region!==9/);
const idx=fs.readFileSync('index.html','utf8');assert.match(idx,/painted-r10-v282/);
assert.match(idx,/monster-painted-r9-v281\.js\?v=28[2-9]/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r9z${z}-painted-v281.webp`;assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r9-v281 ok: 414/460');
