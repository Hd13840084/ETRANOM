import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
assert.match(js,/handPaintedSheets=460/);
assert.match(fs.readFileSync('index.html','utf8'),/monster-painted-unified-v306/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r2z${z}-painted-v264.webp`;
assert.ok(fs.existsSync(p),p);assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r2-v267 ok: 92/460');
