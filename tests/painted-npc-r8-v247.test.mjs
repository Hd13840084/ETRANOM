import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r8-v247.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r8-v247'"));
for(const f of ['assets/npc-painted-v247.webp','assets/monsters-r8-distinct-v247.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:24')&&js.includes('monsterUnambiguous:368'));
console.log('painted-npc-r8-v247 ok');
