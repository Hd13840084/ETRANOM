import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-city-v996.js','utf8');
for(const k of ['دهانهٔ معدن تپه','واگن سنگ معدن','کورهٔ ذوب معدن','panelMine1151','outsideMine1151'])assert(out.includes(k),k);
assert(out.includes("'|v1151|'")&&(idx.match(/\?v=1151/g)||[]).length===141);
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1151"')&&idx.includes("BUILD='2026-12-24-outside-reset-clash-v1151'"));
console.log('ALL PASS region3-mine-v1151');
