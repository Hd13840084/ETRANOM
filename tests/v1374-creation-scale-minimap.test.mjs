import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
ci=fs.readFileSync('assets/city-interiors-v848.js','utf8'),a82=fs.readFileSync('assets/animation-frames-v1282.js','utf8'),
a73=fs.readFileSync('assets/animation-frames-v1373.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1374'));assert(!idx.includes('?v=1373'));
/* creation: base 30 races match danger RACES1257 ids, custom entry immediate */
const base=[...idx.matchAll(/\['([a-z]+)','[^']+'\]/g)].map(m=>m[1]);
const dangerIds=[...dan.matchAll(/\['([a-z]+)','[^']+','[^']+',\d+,\d+,/g)].map(m=>m[1]);
assert.equal(dangerIds.length,30,dangerIds.join(','));
for(const id of dangerIds)assert(base.includes(id),'base race '+id);
assert(idx.includes('pickRaceBase1374'));assert(idx.includes("openCustom1257(\\'create\\')"));
assert(dan.includes("classList.contains('show'))renderCreate()"));
assert(!dan.includes("classList.contains('on'))openCustom1257"));
/* hero projected scale: interior NPC bbox H=104, hero crop body frac .979 */
assert(dan.includes("scene==='in'?112:104"));assert(112*.979>104);assert(104*.979>96);
assert(idx.includes('ellipse(hero.x,hero.y+1,46,9'));
assert(dan.includes("rgba(0,0,0,.34)"));assert(!dan.includes("rgba(0,0,0,.62)"));
/* minimap interior plan + marker + fallback + budget */
assert(idx.includes('نگهبان'));assert(idx.includes('player marker ringed'));
assert(a82.includes("if(scene==='in'){m.fillStyle='#3a2c20'"));
assert(!a82.includes("scene!=='in'){\n      m.fillStyle='#ff5a5a'"));
assert(a73.includes("minimapMs:tier==='low'?4000"));
/* Ren/Darya label seated */
assert(ci.includes('L.keeper[1]-122'));assert(ci.includes('gp.y-122'));
console.log('v1374 creation/scale/minimap ok');
