import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-24-city-interiors-v848'));
assert(idx.includes('city-interiors-v848.js?v=848'));
assert(idx.indexOf('city-interiors-v848.js')>
  idx.indexOf('unified-physical-v847.js'),'loads last, overrides city only');
for(const id of ['guild','pvp','stable','smith','inn','alch','clinic',
  'ench','temple','guard','market'])
  assert(city.includes(id+':{floor:'),'room identity '+id);
assert.equal([...city.matchAll(/counterX:/g)].length,11);
assert(city.includes('separateEntities:true'));
assert(city.includes('actualPieces:true'));
assert(city.includes('flatPhotoOnly:false'));
assert(city.includes('exactCoordinates:true'));
assert(city.includes('genericProps:false'));
assert(!city.includes('drawInteriorProp603'),'generic props gone');
assert(!city.includes('b.sec.forEach'),'section labels gone');
assert(city.includes('oneLayoutTable:true'));
assert(city.includes('animeV207Scale148:true'));
assert(city.includes('richCityV291Applied:false'));
assert(city.includes('extraButton:false'));
assert(city.includes('newSql:false'));
console.log('city-interiors-v848 ok');
