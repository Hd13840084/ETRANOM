import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-buildings-r1-v239'"));
assert(idx.includes('painted-buildings-monsters-v239.js?v=239'));
for(const f of ['assets/hero-warrior-painted-v239.webp',
  'assets/city-buildings-v239.webp',
  'assets/monsters-r1-distinct-v239.webp']){
  assert(fs.existsSync(f),f);
  assert(fs.statSync(f).size>100000,f+' too small');
}
/* honest counts: warrior only, 11 city buildings, R1 46 bodies / 43 clear */
assert(js.includes("heroClasses:['warrior']"));
assert(js.includes('monsterRegions:{1:46}'));
assert(js.includes('monsterUnambiguous:43'));
assert(js.includes('monsterTarget:460'));
assert(js.includes('buildings:{city:11,settlements:0}'));
assert(js.includes('def.variant=0'));
/* distinct-cell mapping covers exactly 46 unique cells */
const cells=new Set();
function r1DistinctCell(zi,slot){
  if(slot<4)return zi<5?(zi-1)*5+slot:20+slot;
  if(slot<8)return 26+(zi-1)*4+(slot-4);
  if(slot===8)return zi<5?(zi-1)*5+4:24;
  return 25}
for(let zi=1;zi<=5;zi++)for(let s=0;s<(zi===5?10:9);s++)
  cells.add(r1DistinctCell(zi,s));
assert.equal(cells.size,46);
assert.equal(Math.min(...cells),0);
assert.equal(Math.max(...cells),45);
/* 11 city building cells in B order */
for(const id of ['guild','pvp','stable','smith','inn','alch','clinic',
  'ench','temple','guard','market'])
  assert(js.includes(id+':'),id);
console.log('painted-buildings-monsters-v239 ok cells',cells.size);
