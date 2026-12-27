import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),v=fs.readFileSync('assets/live-faults-v744.js','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1539'"));
assert(s.includes('mob.packMateIds||mob.packMates'),'pack by id');
assert(s.includes("f.kind==='boss'){RT.corpses.push"),'boss corpse');
assert(s.includes('sk.range||340'),'skill range');
assert(v.includes('defeated1251:true'),'no alive resurrect');
console.log('monsters-item8-v1524 PASS');
