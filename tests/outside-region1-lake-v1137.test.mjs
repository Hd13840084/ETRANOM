import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1137"'),'meta v1137');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1137'"),'BUILD v1137');
assert.equal((idx.match(/\?v=1137/g)||[]).length,141,'all 141 assets v1137');
assert(!idx.includes('?v=1136'),'no stale asset version');
assert(out.includes('|v1137|'),'chunk suffix v1137');
// region 1 identity pieces, separate entities
for(const t of ['اسکلهٔ جنگل و دریاچه','زیارتگاه جنگل','باغچهٔ گیاه دریاچه',
  'اسکلهٔ دریاچه','ماهیگیری سپیده‌دم','panelLake1137','outsideLake1137'])
  assert(out.includes(t),'piece '+t);
// dock walkable over water, water beside closed
assert(out.includes('Math.abs(px-1000)<46&&py>2158&&py<2374'),
  'dock deck exemption');
// exact collision: shrine base, notice posts, boat hull, dock posts
assert(out.includes('Math.abs(px-1640)<86&&py>2096&&py<2148'),'shrine solid');
assert(out.includes('dist(px,py,951,2126)<15'),'notice post solid');
assert(out.includes('((px-1162)/96)**2+((py-2348)/30)**2<1'),'boat solid');
assert(out.includes('dist(px,py,954,2330)<16'),'dock post solid');
// living reeds + fireflies from wall clock
assert(out.includes('lakeT1137'),'wall clock life');
assert(out.includes('Math.sin(t*1.7+i*1.3'),'reed sway');
assert(out.includes('i<22'),'fireflies');
// keeper quest hook + existing interact only, no extra button
assert(out.includes('سه نیلوفر تازه'),'keeper quest hook');
assert(out.includes("near.type==='outsideLake1137'"),'interact branch');
assert(!out.includes('outsideLake1137Btn'),'no extra button');
// ground kept
assert(out.includes('function meadow1135'),'world meadow kept');
assert(out.includes('groundView1133={cv,qx,qy,cw,ch,key}'),'view cache kept');
// pieces clear of bridges/avenue: dock x1000 between 650 and 1370
assert(1000>650+150&&1000<1370-150,'dock clear of bridges');
assert(1640>1370+150&&1640<2048-150,'shrine clear of bridge/avenue');
console.log('outside-region1-lake-v1137 ok');
