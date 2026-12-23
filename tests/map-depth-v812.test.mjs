import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-masterpiece-v792.js','utf8');
const settle=fs.readFileSync('assets/settlement-masterpiece-v800.js','utf8');
const region=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
new Function(city);new Function(settle);new Function(region);
assert(s.includes('content="2026-12-24-map-depth-v812"'));
assert(s.includes("BUILD='2026-12-24-map-depth-v812'"));
assert(s.includes('FPS — • v812'));
assert(s.includes('assets/city-masterpiece-v792.js?v=812'));
assert(s.includes('assets/settlement-masterpiece-v800.js?v=812'));
for(const j of [city,settle]){
 assert(j.includes('heroReadableBehind:true'));
 assert(j.includes('hero.y>dy+dh*.30&&hero.y<dy+dh-6'));
 assert(j.includes('x.globalAlpha=.42'));
 assert(j.includes('separateEntities:true')&&j.includes('flatPhoto:false'));
 assert(j.includes('darkAtlas:false')&&j.includes('greyRectangles:false'));
 assert(j.includes('richCityV291Applied:false'));
 assert(!j.includes('envDepthEntities'),'no duplicate props over masterpiece');
}
assert(region.includes('depthCutGatesTents:true'));
console.log('map-depth-v812 ok');
