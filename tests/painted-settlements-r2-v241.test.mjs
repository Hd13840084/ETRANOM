import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-settlements-r2-v241.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-settlements-r2-v241'"));
assert(idx.includes('painted-settlements-r2-v241.js?v=241'));
for(const f of ['assets/hero-wizard-painted-v241.webp','assets/hero-ranger-painted-v241.webp','assets/settlement-buildings-v241.webp','assets/monsters-r2-distinct-v241.webp']){
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f)}
assert(js.includes("heroClasses:['warrior','wizard','ranger']"));
assert(js.includes('monsterRegions:{1:46,2:46}'));
assert(js.includes('buildings:{city:11,settlements:16}'));
assert.equal((js.match(/'(grain|root|iron)-/g)||[]).length,16);
console.log('painted-settlements-r2-v241 ok');
