import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert(idx.includes("BUILD='2026-12-23-city-ground-r10-v249'"));
assert(idx.includes('city-ground-r10-v249.js?v=249'));
for(const f of ['assets/monsters-r10-distinct-v249.webp','assets/city-ground-v249.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('monsterUnambiguous:460')&&js.includes('10:46'));
assert(js.includes('buildCityGround')&&js.includes('WALL_POLY'));
console.log('city-ground-r10-v249 ok');
