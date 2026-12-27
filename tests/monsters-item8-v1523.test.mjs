import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/living-monsters-v227.js','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1536'"),'build');
assert(s.includes('defeated1523=!!bossRoom.defeated1251;bossRoom=null'),'capture before null');
assert(s.includes('if(emergency&&!defeated1523)'),'fee only when boss alive');
assert(!s.includes('!(bossRoom&&bossRoom.defeated1251)'),'dead check gone');
console.log('monsters-item8-v1523 PASS');
