import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const s=fs.readFileSync(new URL('../assets/fps-portrait-world-v1432.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1518'"),'build v1518');
assert(s.includes('REGIONAMB1518'),'per-region ambience');
assert.equal((s.match(/kind:'(mote|firefly)',n:1[0-3]/g)||[]).length,10,'10 region ambiences');
assert(s.includes("sky:wrap('drawSky1233')"),'sky ambience wrapped');
console.log('world-item7-v1518 PASS');
