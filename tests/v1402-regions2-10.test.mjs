import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const idx = readFileSync('index.html', 'utf8');
const mod = readFileSync('assets/world-regions2-10-v1402.js', 'utf8');
assert(idx.includes("BUILD='2026-12-26-etranom-v1402'"));
assert(idx.includes('world-regions2-10-v1402.js?v=1402'));
assert(mod.includes('world-kit-v1401.webp?v=1401'));
assert(!mod.includes('[940,812'));
assert(mod.includes('areas:45') && mod.includes('props:675'));
assert(mod.includes('exactCollision:true'));
// every region 2-10 themed, spots avoid centre corridor x1024+-70
for (let r = 2; r <= 10; r++) assert(mod.includes(r + ':['), 'theme ' + r);
const spots = [...mod.matchAll(/\[(\d+),(\d+)\]/g)]
  .map(m => [+m[1], +m[2]]).filter(([x, y]) => y >= 500);
for (const [x] of spots) assert(Math.abs(x - 1024) > 110, 'corridor ' + x);
console.log('v1402 regions2-10 test passed');
