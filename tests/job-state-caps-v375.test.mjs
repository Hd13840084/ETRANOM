import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),job=fs.readFileSync('assets/job-tower-v219.js','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));
assert(!idx.includes('S.souls=o.souls')&&!idx.includes('S.souls=city.souls'),'no raw job restore');
assert(!idx.includes('S.tower=o.tower')&&!idx.includes('S.tower=city.tower'),'no raw tower restore');
for(const x of ['cap(o.souls,1000000)','cap(o.skillStones,10000)','Math.min(50,Math.floor(o.cursed.left))',
'floor:cap(t.floor,10)','lockUntil:cap(t.lockUntil,120)','choices=out.slice(0,4)'])
assert(idx.includes(x),x);
for(const x of ['__jobStateCaps375','souls:1000000','cursedLeft:50','towerFloor:10'])
assert(job.includes(x),x);
console.log('job-state-caps-v375 ok');
