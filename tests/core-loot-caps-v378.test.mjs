import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v3\d\d'/.test(idx));
for(const x of ['const coreCaps=','lv:[1,100]','coins:[0,999999999]','echoRating:[0,10000]',
'profVigor:[0,100]','S.heroStyle=o.heroStyle?1:0',"out['r'+r]=cap(o.loot['r'+r],999999)",
'n.length>80','Object.keys(named).length>=500'])
assert(idx.includes(x),x);
assert(!idx.includes('S.loot=o.loot')&&!idx.includes('S.loot=city.loot'),'no raw loot');
console.log('core-loot-caps-v378 ok');
