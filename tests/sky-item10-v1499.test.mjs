import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1509'"),'build v1500');
assert(idx.includes('danger-separate-v1161.js?v=1509'),'cache-bust');
for(const n of ['آهنگری ستاره','کیمیاگری ابر','مهمانخانهٔ باد','بازار شناور','معبد ستاره','کتابخانهٔ ستاره‌ها','درمانگاه ابر','اصطبل پرندگان آسمان','تالار صنف آسمان‌روان'])
 assert(dan.includes(n),'sky building '+n);
console.log('sky-item10-v1500 PASS Sky City 9 buildings/NPCs');
