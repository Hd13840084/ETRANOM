import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1506'"),'build v1498');
const fin=idx.slice(idx.indexOf('id="hudFinal1482"'));
assert(fin.includes('#onlineBadge{display:block!important'),'online badge visible in final layer');
assert(main.includes('function setOnlineBadge'),'setOnlineBadge exists');
console.log('online-item9-v1498 PASS online badge visible compact');
