import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/painted-npc-r5-v244.js','utf8');
assert(idx.includes("BUILD='2026-12-23-painted-npc-r5-v244'"));
for(const f of ['assets/hero-priest-painted-v244.webp','assets/hero-shaman-painted-v244.webp','assets/npc-painted-v244.webp','assets/monsters-r5-distinct-v244.webp'])
 assert(fs.existsSync(f)&&fs.statSync(f).size>100000,f);
assert(js.includes('npcSheets:12')&&js.includes('monsterUnambiguous:227'));
console.log('painted-npc-r5-v244 ok');
