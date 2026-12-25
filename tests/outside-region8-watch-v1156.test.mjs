import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['برج دیده‌بانی نگهبانان','panelWatch1156','outsideWatch1156','watchT1156'])assert(out.includes(k),k);
assert(out.includes("'|v1156|'")&&(idx.match(/\?v=1156/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1156"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1156'"));
console.log('ALL PASS region8-watch-v1156');
