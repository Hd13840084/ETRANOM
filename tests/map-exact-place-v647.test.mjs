import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),map=fs.readFileSync('assets/live-faults-v309.js','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/live-root-bright-v655/);assert.ok(!idx.includes('?v=647'),'stale cache');
for(const m of [/v640 own-plot/,/v641 every hub gate/,/v642 living lairs/,/v645 exact current area/,/v646 current housing district/,/v647 interior keeper/])assert.match(map,m);
assert.match(map,/جای دقیق تو/);assert.match(liv,/__worldComplete647/);
console.log('live-root-bright-v655 ok');
