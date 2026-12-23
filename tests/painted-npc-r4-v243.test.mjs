import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r4-v243.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r4-v243'"));
for(const f of ['assets/hero-monk-painted-v243.webp','assets/hero-paladin-painted-v243.webp','assets/npc-painted-v243.webp','assets/monsters-r4-distinct-v243.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:8')&&js.includes('monsterUnambiguous:181'));
console.log('painted-npc-r4-v243 ok');
