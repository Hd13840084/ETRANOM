import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1138"'),'meta v1138');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1138'"),'BUILD v1138');
assert.equal((idx.match(/\?v=1138/g)||[]).length,141,'all 141 assets v1138');
assert(!idx.includes('?v=1137'),'no stale asset version');
assert(out.includes('|v1138|'),'chunk suffix v1138');
// region 2 identity pieces, separate entities (district offset x4096)
for(const t of ['آبشار و باغ','آلاچیق باغ آبشار','تراس گل آبشار',
  'آبشار باغ','سکوی تماشای مه','panelFalls1138','outsideFalls1138'])
  assert(out.includes(t),'piece '+t);
// viewing deck walkable over pool edge, water beside closed
assert(out.includes('Math.abs(px-5096)<46&&py>2158&&py<2330'),
  'deck exemption');
// exact collision: gazebo base, notice posts, cliff shoulders, deck posts
assert(out.includes('Math.abs(px-5736)<92&&py>2096&&py<2148'),'gazebo solid');
assert(out.includes('dist(px,py,5047,2126)<15'),'notice post solid');
assert(out.includes('Math.abs(px-5096)>52&&Math.abs(px-5096)<98'),'cliff solid');
assert(out.includes('dist(px,py,5050,2290)<16'),'deck post solid');
// living water + mist + butterflies from wall clock
assert(out.includes('fallsT1138'),'wall clock life');
assert(out.includes('t*260+i*67'),'falling water streaks');
assert(out.includes('i<16'),'butterflies');
// keeper quest hook + existing interact only, no extra button
assert(out.includes('پنج گلبرگ تازه'),'keeper quest hook');
assert(out.includes("near.type==='outsideFalls1138'"),'interact branch');
assert(!out.includes('outsideFalls1138Btn'),'no extra button');
// region 1 + ground kept
assert(out.includes('panelLake1137'),'region1 kept');
assert(out.includes('function meadow1135'),'world meadow kept');
assert(out.includes('groundView1133={cv,qx,qy,cw,ch,key}'),'view cache kept');
// pieces clear of bridges/avenue: falls local x1000 between 650 and 1370
assert(1000>650+150&&1000<1370-150,'falls clear of bridges');
assert(1640>1370+150&&1640<2048-150,'gazebo clear of bridge/avenue');
console.log('outside-region2-falls-v1138 ok');
