import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r3-v242.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r3-v242'"));
for(const f of ['assets/hero-assassin-painted-v242.webp','assets/hero-gunner-painted-v242.webp','assets/npc-painted-v242.webp','assets/monsters-r3-distinct-v242.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:4'));
assert(js.includes('monsterRegions:{1:46,2:46,3:46}'));
assert(js.includes('monsterUnambiguous:135'));
console.log('painted-npc-r3-v242 ok');
