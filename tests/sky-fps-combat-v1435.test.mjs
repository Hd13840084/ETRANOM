import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
mod=fs.readFileSync('assets/sky-fps-combat-v1435.js','utf8');
assert(idx.includes('etranom-v1435'));assert(idx.includes('sky-fps-combat-v1435.js?v=1435'));
assert(main.includes("BUILD='2026-12-26-etranom-v1435'"));
assert(main.includes('__fpsNow1373||60)<20?80'));
assert(mod.includes('getBoundingClientRect')&&mod.includes('z-index:999'));
assert(mod.includes('setInterval(tick,1000)'));
console.log('v1435 PASS');
