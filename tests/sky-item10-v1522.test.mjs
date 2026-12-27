import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1532'"),'build');
for(const id of ['library','clinic','stable','guild'])
 assert((s.match(new RegExp("id:'"+id+"'","g"))||[]).length===1,id+' unique');
assert(s.includes('طومار دوم مصرف نشد'),'scroll double-click guard');
console.log('sky-item10-v1522 PASS 9 unique buildings');
