import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1515'"),'build v1488');
for(const sc of ['city','outside','sky','grainfield','rootwood','ironhollow'])
 assert(main.includes(sc),'scene '+sc);
console.log('world-item7-v1488 PASS scenes present');
