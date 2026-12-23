import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
assert(/content="2026-12-24-[^"]+-v\d+"/.test(s));
assert(/BUILD='2026-12-24-[^']+-v\d+'/.test(s));
assert(s.includes('assets/region-masterpiece-v809.js?v=809'));
for(let r=1;r<=10;r++){
 assert(fs.statSync('assets/regions/r'+r+'.webp').size>100000,'r'+r);
 for(let z=1;z<=5;z++)
  assert(fs.statSync('assets/regions/z'+r+'-'+z+'.webp').size>100000,
   'z'+r+'-'+z);}
assert(j.includes('exactPlateGround:true'));
assert(j.includes('separateLivingEntities:true'));
assert(j.includes('darkAtlas:false')&&j.includes('greyRectangles:false'));
assert(j.includes('duplicateEnvProps:false'));
assert(!j.includes('envDepthEntities'));
assert(!j.includes('drawCityEntity'));
assert(j.includes('richCityV291Applied:false'));
console.log('regions-masterpiece-v809 ok');
