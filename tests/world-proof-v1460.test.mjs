import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-26-etranom-v1460'"),'build v1460');
assert(idx.includes('etranom-v1460'),'meta v1460');
assert(idx.includes('assets/main.js?v=1460'),'main query v1460');
assert(idx.includes('assets/main.js?v=1459'),'fallback previous main');
// world structure the traversal measured
for(const sid of ['grainfield','rootwood','ironhollow'])
  assert(main.includes(sid+':{name:'),'settlement '+sid);
assert(main.includes('const ALL_B='),'all buildings table');
assert(main.includes("scene==='outside'"),'outside scene');
const trav=fs.readFileSync(new URL('../assets/world-traversal-v1430.js',import.meta.url),'utf8');
assert(trav.includes('settlementInteriors'),'settlement interior props module');
const sb=fs.readFileSync(new URL('../assets/world-settlement-buildings-v1445.js',import.meta.url),'utf8');
assert(sb.length>500,'settlement separate buildings module present');
console.log('world-proof-v1460 PASS');
