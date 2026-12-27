import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1535'"));
assert(idx.includes('font-size:11px!important;font-weight:1000!important;line-height:15px!important'),'state label readable');
assert(idx.includes('.rtSkill[data-slot="auto"] .btnState1527{font-size:10.5px'),'auto state readable');
assert(!idx.includes('font-size:8.5px!important;padding:0 4px'),'no tiny auto label');
console.log('button-readability-v1535 PASS');
