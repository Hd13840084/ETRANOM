import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const mapRoot=fs.readFileSync(new URL('../assets/map-root-v820.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1476'"),'build v1476');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
assert(index.includes('content="2026-12-27-etranom-v1476"'),'meta v1476');
assert.equal((index.match(/assets\/main\.js\?v=1476/g)||[]).length,2,'preload+script main v1476');
for(const m of ['danger-separate-v1161','map-root-v820','anim-skill-item-v1429'])
  assert(index.includes(`assets/${m}.js?v=1476`),m+' cache-busted v1476');
// standard GPU-composited canvas, no desynchronized CPU fallback
assert(main.includes("getContext('2d',{alpha:false})"),'canvas alpha false');
assert(!main.includes('desynchronized:true'),'no desynchronized canvas');
// living sprite resample capped medium
assert(main.includes("x.imageSmoothingQuality='medium' /* v1476 high-quality"),'drawFrame medium');
assert(danger.includes("x.imageSmoothingQuality='medium'; /* v1476 NPC"),'npc medium');
// living cull exact
assert(mapRoot.includes('cam.viewH/2-20'),'living cull north exact');
assert(mapRoot.includes('cam.viewW/2-120'),'living cull side exact');
// stage1 preserved
assert(danger.includes('__npcComp1475'),'npc composed preserved');
assert(main.includes('_fountainSprites1475'),'fountain sprite preserved');
console.log('fps-deep-v1476 PASS');
