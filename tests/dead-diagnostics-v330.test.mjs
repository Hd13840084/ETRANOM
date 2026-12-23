import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/etranom-build" content="2026-12-23-[a-z-]+-v3\d\d"/);
assert.ok(!idx.includes('?v=329'),'stale cache query');
assert.ok(idx.includes('__deadDiag330'));
for(const f of ['city-ground-r10-v249','monster-frames-v252','painted-buildings-monsters-v239','painted-settlements-r2-v241','region-ground-v251','settlement-ground-v250']){
 const s=fs.readFileSync('assets/'+f+'.js','utf8');
 assert.ok(!s.includes('__distinctBodies={'),'stale distinctBodies write in '+f);
}
const prof=fs.readFileSync('assets/ach-prof-v221.js','utf8');
assert.ok(prof.includes("hunt:['🏹','شکاربان خاکستر'"),'profession name distinct');
assert.ok(prof.includes("'شکارچی خاکستر','۱۰۰ پیروزی در هر جای اترانوم'"),'achievement name kept');
console.log('dead-diagnostics-v330 ok: no never-read distinctBodies writes, profession/achievement names distinct');
