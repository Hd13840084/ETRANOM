import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['آسیاب بادی دشت','مترسک گندمزار','دشت و مزرعه','panelFarm1153','outsideFarm1153','farmT1153'])assert(out.includes(k),k);
assert(out.includes("'|v1153|'")&&(idx.match(/\?v=1153/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1153"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1153'"));
console.log('ALL PASS region5-farm-v1153');
