import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('assets/living-monsters-v227.js','utf8'),
sql=fs.readFileSync('database/etranom-living-monsters-v227.sql','utf8');
assert(idx.includes("BUILD='2026-12-23-living-monsters-v227'"));
assert(idx.includes('assets/living-monsters-v227.js?v=227'));
for(const k of['livingTypeCount','spawnLiving','updateLiving','startLivingBattle','showBossRoomGate','enterBossRoom','exitBossRoom','drawLivingMonster','bossRoomKey'])assert(js.includes(k),k);
assert(js.includes('18+Math.floor(rnd()*7)')); /* 18-24 living */
assert(js.includes('45000+Math.random()*45000')); /* respawn 45-90s */
assert(js.includes("slice(0,2)")); /* max 3 pack in battle */
assert(sql.includes('etranom_boss_rooms_v227')&&sql.includes('etranom_boss_room_victory_v227'));
assert(sql.trimEnd().endsWith('commit;'));
/* count types by evaluating data + def logic in isolation */
const data=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const ctx={};const fn=new Function('loadPlate','Image','BUILD','fa',data+';'+js.split('const livingByScene')[0]+';return livingTypeCount()');
assert.equal(fn(()=>({}),function(){},'x',n=>String(n)),460);
console.log('living-monsters-v227 ok 460 types');
