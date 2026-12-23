import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),map=fs.readFileSync('assets/live-faults-v309.js','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=655'),'stale cache');
for(const m of [/v640 own-plot/,/v713 region identity/,/v642 living lairs/,/v645 exact current area/,/v646 current housing district/,/v718 guest dot moves/])assert.match(map,m);
assert.match(map,/جای دقیق تو/);assert.match(liv,/__worldComplete647/);
console.log('guest-errands-v7\d\d ok');
