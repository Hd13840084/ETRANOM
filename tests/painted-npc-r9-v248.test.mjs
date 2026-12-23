import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r9-v248.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r9-v248'"));
for(const f of ['assets/npc-painted-v248.webp','assets/monsters-r9-distinct-v248.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:26')&&js.includes('monsterUnambiguous:414'));
console.log('painted-npc-r9-v248 ok');
