import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r7-v246.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r7-v246'"));
for(const f of ['assets/npc-painted-v246.webp','assets/monsters-r7-distinct-v246.webp','assets/monsters-r1-distinct-v239.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:20')&&js.includes('monsterUnambiguous:322'));
console.log('painted-npc-r7-v246 ok');
