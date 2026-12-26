import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
 anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),
 interior=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
 map=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(idx.includes('etranom-v1441')&&main.includes("BUILD='2026-12-26-etranom-v1441'"));
// one exact race body from first frame (main), same atlas late module uses
assert(main.includes("heroRaceAtlas1441.src='assets/races-balanced-v1412.webp?v=1412'"));
assert(main.includes('raceIdx1441>=0')&&main.includes('alpha1441:1'));
assert(main.includes('heroRaceAtlas1441,heroRifle1373')||main.includes('heroRifle1373,heroRaceAtlas1441'));
assert(idx.includes('rel="preload" as="image" href="assets/races-balanced-v1412.webp?v=1412"'));
// opaque indefinitely: only entrance fade may lower alpha
assert(anim.includes("entranceAnim)?(alpha==null?1:alpha):1"));
assert(!interior.includes('x.globalAlpha=.55;try{drawHeroRing()'),'interior ghost deleted');
assert(!map.includes('x.globalAlpha=.55;'),'city ghost deleted');
// changed modules must not be served from immutable old cache
for(const u of ['assets/anim-skill-item-v1429.js?v=1441','assets/races-balanced-v1412.js?v=1441',
 'assets/city-interiors-v848.js?v=1441','assets/map-root-v820.js?v=1441','assets/main.js?v=1441'])
 assert(idx.includes(u),u);
console.log('v1441 PASS exact race body first frame, opaque alpha, ghost paths deleted, cache queries bumped');
