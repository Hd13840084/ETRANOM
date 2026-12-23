import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(idx,/v600 rich interior while photo loads/);assert.match(idx,/v601 interior depth entities/);
assert.ok(!idx.includes("b.name+' در حال بارگذاری…'"),'blank interior loading page remains');
assert.match(liv,/v602 dead v228 emoji lair layer deleted/);assert.ok(!liv.includes("fillText('🪺'"),'emoji lair remains');
console.log('screenshot-warm-v720 ok');
