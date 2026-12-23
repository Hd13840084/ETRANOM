import fs from 'node:fs';import assert from 'node:assert';
const js=fs.readFileSync('assets/city-faults-r8-v279.js','utf8');
assert.match(fs.readFileSync('assets/monster-painted-unified-v306.js','utf8'),/8:279/);
assert.match(js,/wholeFade:true/);assert.match(js,/gateOpeningOnly:true/);
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/monster-painted-unified-v306/);assert.match(idx,/8:279/);
assert.match(idx,/scene==='in'\?136:124/);
const b=fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8');
assert.ok(!b.includes('split=box.y'),'horizontal cut fade remains');
assert.match(b,/globalAlpha=\.30/);
for(let z=1;z<=5;z++){const p=`assets/monsters-r8z${z}-painted-v279.webp`;
 assert.ok(fs.statSync(p).size>500000,p)}
console.log('city-faults-r8-v279 ok: 368/460, whole fade, body collision');
