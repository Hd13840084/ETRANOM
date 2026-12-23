import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r6-v245.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r6-v245'"));
for(const f of ['assets/hero-summoner-painted-v245.webp','assets/npc-painted-v245.webp','assets/monsters-r6-distinct-v245.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:16')&&js.includes('monsterUnambiguous:273'));
assert(js.includes("'summoner'"));
console.log('painted-npc-r6-v245 ok');
