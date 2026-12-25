import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['آسیاب آبی رود','رود و آسیاب','panelMill1155','outsideMill1155','millT1155'])assert(out.includes(k),k);
assert(out.includes("'|v1155|'")&&(idx.match(/\?v=1155/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1155"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1155'"));
console.log('ALL PASS region7-mill-v1155');
