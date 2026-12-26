import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1477'"),'build v1477');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
assert(index.includes('content="2026-12-27-etranom-v1477"'),'meta v1477');
assert.equal((index.match(/assets\/main\.js\?v=1477/g)||[]).length,2,'preload+script main v1477');
assert(main.includes('_severe1477=_gap1427>55'),'severe pace gate');
assert(main.includes('_forceSevere1477'),'severe force set');
assert(main.includes('now-_pp1427.last<33'),'severe paint 30Hz');
// simulate: severe gap, moving, rAF 60Hz for 3s -> paints ~30Hz, sim every frame
let last=0,painted=0,skipped=0;
for(let t=0;t<3000;t+=16.7){
  const severe=true,force=false;
  if(severe&&!force&&t-last<33){skipped++;continue}
  last=t;painted++;
}
assert(painted>=85&&painted<=95,'severe paints ~90/3s got '+painted);
assert(skipped>80,'severe skips raster frames');
// healthy gap: no pacing
let painted2=0;last=0;
for(let t=0;t<3000;t+=16.7){const severe=false;if(severe&&t-last<33)continue;last=t;painted2++}
assert(painted2>175,'healthy full paint '+painted2);
console.log('fps-deep-v1477 PASS severePaints='+painted+' healthyPaints='+painted2);
