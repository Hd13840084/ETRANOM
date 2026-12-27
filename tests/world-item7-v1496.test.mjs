import fs from 'node:fs';import assert from 'node:assert';
const out=fs.readFileSync('assets/outside-city-v996.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1510'"),'build v1496');
assert(idx.includes('outside-city-v996.js?v=1510'),'outside cache-bust');
assert(out.includes("scene!=='outside'){pillKey1008='';return}"),'pill scene guard + key reset');
console.log('world-item7-v1496 PASS place pill scene guard');
