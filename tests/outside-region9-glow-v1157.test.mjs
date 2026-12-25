import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['دروازهٔ ماه باغ نورانی','panelGlow1157','outsideGlow1157','glowT1157'])assert(out.includes(k),k);
assert(out.includes("'|v1157|'")&&(idx.match(/\?v=1157/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1157"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1157'"));
console.log('ALL PASS region9-glow-v1157');
