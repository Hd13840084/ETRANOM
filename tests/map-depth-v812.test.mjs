import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-masterpiece-v792.js','utf8');
const settle=fs.readFileSync('assets/settlement-masterpiece-v800.js','utf8');
const region=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
new Function(city);new Function(settle);new Function(region);
assert(/content="2026-12-24-[^"]+-v\d+"/.test(s));
assert(/BUILD='2026-12-24-[^']+-v\d+'/.test(s));
assert(/FPS — • v\d+/.test(s));
assert(/city-masterpiece-v792\.js\?v=\d+/.test(s));
assert(/settlement-masterpiece-v800\.js\?v=\d+/.test(s));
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
