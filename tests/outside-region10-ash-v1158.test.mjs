import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['تاج خاکستر','panelAsh1158','outsideAsh1158','ashT1158'])assert(out.includes(k),k);
assert(out.includes("'|v1158|'")&&(idx.match(/\?v=1158/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1158"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1158'"));
console.log('ALL PASS region10-ash-v1158');
