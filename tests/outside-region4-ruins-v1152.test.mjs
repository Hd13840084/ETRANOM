import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['دهانهٔ غار خرابه','طاق شکستهٔ خرابه','خرابه و غار','panelRuins1152','outsideRuins1152','ruinsT1152'])assert(out.includes(k),k);
assert(out.includes("'|v1152|'")&&(idx.match(/\?v=1152/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1152"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1152'"));
console.log('ALL PASS region4-ruins-v1152');
