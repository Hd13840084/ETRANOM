import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
mod=fs.readFileSync('assets/sky-fps-combat-v1434.js','utf8');
assert(idx.includes('etranom-v1434'));assert(idx.includes('sky-fps-combat-v1434.js?v=1434'));
assert(main.includes("BUILD='2026-12-26-etranom-v1434'"));
assert(main.includes('now-_pp1427.last<50'));
assert(mod.includes('skyPill1434')&&mod.includes('setInterval(tick,5000)'));
const t=Date.UTC(2026,11,26,16,35,0)-Date.UTC(2026,11,25,0,0,0);
const cy=Math.floor(t/5400000),ph=t-cy*5400000;
assert(ph<900000&&((cy%4)+4)%4===3,'west window');
console.log('v1434 PASS');
