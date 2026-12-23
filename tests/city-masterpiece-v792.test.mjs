import assert from 'node:assert';import fs from 'node:fs';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/city-masterpiece-v792.js','utf8');
const a=s.indexOf("<script>\n'use strict'")+8,b=s.indexOf('</script><script defer');
new Function(s.slice(a,b));new Function(j);
assert(s.includes('content="2026-12-24-city-masterpiece-v792"'));
assert(s.includes("BUILD='2026-12-24-city-masterpiece-v792'"));
assert(s.includes('FPS — • v792'));
assert(s.includes('assets/city-masterpiece-v792.js?v=792'));
assert(s.includes('1200000?.45:.8'),'clarity perf start');
assert(s.includes('1200000?380000:650000'),'no 4x blur budget');
assert(s.includes('compact HUD/buttons at every width'));
for(const id of ['guild','pvp','smith','inn','alch','ench','temple',
  'clinic','stable','guard','market','fountain'])
  assert(j.includes(id+':{box:'),'piece '+id);
assert(j.includes('ash-city-ground-masterpiece-v792.webp'));
assert(j.includes('ash-city-pieces-masterpiece-v792.webp'));
assert(j.includes('separateEntities:true'));
assert(j.includes('flatPhoto:false'));
assert(j.includes('darkAtlas:false'));
assert(j.includes('greyRectangles:false'));
assert(j.includes('richCityV291Applied:false'));
assert(!j.includes('city-ground-v249'),'dark atlas not used in city');
assert(!j.includes('envDepthEntities'),'no duplicate props over masterpiece');
for(const f of ['assets/ash-city-ground-masterpiece-v792.webp',
  'assets/ash-city-pieces-masterpiece-v792.webp']){
  const buf=fs.readFileSync(f);assert(buf.length>100000,f+' real art');
  assert(buf.toString('ascii',0,4)==='RIFF'&&
    buf.toString('ascii',8,12)==='WEBP',f+' webp')}
console.log('city-masterpiece-v792 ok');
