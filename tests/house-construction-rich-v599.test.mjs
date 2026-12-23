import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),h=fs.readFileSync('assets/house-build-v253.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(h,/v596-v599 construction screenshot standard/);
assert.ok(!h.includes("x.fillRect(-165,-18,330,18)"));assert.ok(!h.includes("x.fillRect(-150,-150,300,150)"));
assert.ok(!h.includes("x.fillRect(cx-38,-218,76,17)"));
console.log('screenshot-warm-v720 ok');
