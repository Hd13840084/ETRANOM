import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8'),set=fs.readFileSync('assets/settlement-ground-v250.js','utf8'),reg=fs.readFileSync('assets/region-ground-v251.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(city,/v592 loading entity tapered/);assert.ok(!city.includes("x.fillRect(-w/2,-h,w,h*.92)"));
assert.match(set,/v593 settlement loading entity tapered/);assert.ok(!set.includes('x.roundRect(-w/2,-h,w,h,18)'));
assert.match(reg,/v594 monster lair drawn/);assert.ok(!reg.includes("fillText('🪺'"));
assert.match(reg,/v595 boss-room sparse depth/);
console.log('screenshot-warm-v720 ok');
