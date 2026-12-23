import fs from 'node:fs';import assert from 'node:assert';
const js=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
assert.match(js,/handPaintedSheets=460/);assert.match(js,/versions\[def\.region\]/);
const idx=fs.readFileSync('index.html','utf8');assert.match(idx,/monster-painted-unified-v306/);
assert.match(idx,/battleSpriteHtml/);assert.ok(!idx.includes('-v214.webp'),'deleted battle atlas referenced');
assert.match(fs.readFileSync('assets/deep-content-v220.js','utf8'),/def:livingMonsterDef/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r7z${z}-painted-v278.webp`;assert.ok(fs.statSync(p).size>500000,p)}
console.log('monster-painted-r7-v278 ok: 322/460, battle sprite real atlas');
