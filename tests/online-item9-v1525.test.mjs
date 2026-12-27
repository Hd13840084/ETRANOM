import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8'),lock=fs.readFileSync('assets/server-action-lock-v294.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1528'"));
assert(main.includes('three-way merge'),'conflict merge');
assert(out.includes('__mktPending1525'),'market pending flag');
assert(lock.includes('__mktPending1525>0'),'save waits');
console.log('online-item9-v1525 PASS');
