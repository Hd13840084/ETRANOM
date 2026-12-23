import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),map=fs.readFileSync('assets/live-faults-v309.js','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=655'));
assert.match(idx,/v656 outside place pill/);
for(const m of [/v657 settlement gate/,/v658 hub return/,/v659 zone gates/,/v660 bossroom minimap/,/v661 outside gate/])assert.match(map,m);
assert.match(liv,/__worldComplete663/);console.log('screenshot-warm-v720 ok');
