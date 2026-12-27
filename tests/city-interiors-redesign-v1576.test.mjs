import fs from 'node:fs';import assert from 'node:assert';
const mod=fs.readFileSync('assets/city-interiors-redesign-v1576.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
for(const id of['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market'])
  assert(mod.includes(id+':{floor:'),'missing interior '+id);
assert(mod.includes('photoDownload:false'),'no photo download');
assert(mod.includes('collisionFromGeo11:true'),'collision from GEO11');
assert(mod.includes('livingOverlay:true'),'living overlay');
assert(idx.includes('city-interiors-redesign-v1576.js?v=1577'),'module tag');
assert(idx.indexOf('city-interiors-v848')<idx.indexOf('city-interiors-redesign-v1576'),'module after v848');
assert(idx.includes('2026-12-28-etranom-v1577'),'index build');
assert(main.includes("BUILD='2026-12-28-etranom-v1577'"),'main build');
console.log('city-interiors-redesign-v1576 PASS 11 interiors identity inside, no photo download');
