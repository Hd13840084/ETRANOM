import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['فانوس دریایی ساحل','قایق اسکله','ساحل و اسکله','panelShore1154','outsideShore1154','shoreT1154'])assert(out.includes(k),k);
assert(out.includes("'|v1154|'")&&(idx.match(/\?v=1154/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1154"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1154'"));
console.log('ALL PASS region6-shore-v1154');
