import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1504'"),'build v1504');
assert(idx.includes('assets/outside-city-v996.js?v=1504'),'outside module cache-busted v1504');
// market panel 15s cache exists in main showMarket
assert(main.includes('__mktCache1250'),'market panel cache present');
// v1504: direct RPC refresh and instant tap both invalidate it
const refresh=out.indexOf('v1504 item9');
assert(refresh>0,'v1504 refresh invalidation present');
assert(out.slice(refresh,refresh+700).includes('window.__mktCache1250=null'),'cache dropped before showMarket refresh');
assert(out.includes('window.__mktCache1250=null; /* v1504 tap itself'),'cache dropped on tap');
console.log('online-item9-v1504 PASS market panel cache invalidated on tap and refresh');
