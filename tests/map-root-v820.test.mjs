import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8');
const j=fs.readFileSync('assets/map-root-v820.js','utf8');
new Function(j);
assert(/content="2026-12-24-[^"]+-v\d+"/.test(s));
assert(/BUILD='2026-12-24-[^']+-v\d+'/.test(s));
assert(/FPS — • v\d+/.test(s));
assert(/assets\/map-root-v820\.js\?v=(8[2-9]\d|9\d\d|\d{4,})/.test(s),'map-root script v820+');
for(const f of['ash-city-ground-empty-v820.webp',
 'grainfield-ground-empty-v820.webp','rootwood-ground-empty-v820.webp',
 'ironhollow-ground-empty-v820.webp']){
 assert(fs.statSync('assets/'+f).size>300000,f);
 assert(j.includes(f),f)}
for(const k of['emptyGround:true','actualPieces:true','templeReal:true',
 'enchanterReal:true','duplicateDraw:false',
 'invisibleEnvCollision:false','labelAntiOverlap:true',
 'nearestCatOnly:true','heroRingFrontBack:true','badgeUrlMatch:true',
 'fpsP10:true','lazySettlements:true','richCityV291Applied:false',
 'interiorV721Applied:true','newSql:false','extraButton:false'])
 assert(j.includes(k),k);
assert(j.includes('temple:[1075,500,1225,660]'),'real fire dome');
assert(j.includes('ench:[1005,325,1115,610]'),'real crystal tower');
assert(j.includes("imageSmoothingQuality='low'"));
assert(!j.includes("imageSmoothingQuality='high'"));
assert(j.includes('buildingSolid'));
assert(j.includes('nearestCat'));
assert(j.includes('pageshow'));
const outside=fs.readFileSync('assets/outside-masterpiece-v810.js','utf8');
assert(outside.includes('ghostCityTextureDeleted:true'));
console.log('map-root-v820 ok');
