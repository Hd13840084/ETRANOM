import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/outside-masterpiece-v810.js','utf8');
assert(/content="2026-12-24-[^"]+-v\d+"/.test(s));
assert(s.includes('assets/outside-masterpiece-v810.js?v=810'));
assert(j.includes('ash-city-ground-masterpiece-v792.webp'));
assert(j.includes('actualPieceTexture:true'));
assert(j.includes('lightStoneRoads:true'));
assert(j.includes('richCityV291Applied:false'));
console.log('outside-masterpiece-v810 ok');
