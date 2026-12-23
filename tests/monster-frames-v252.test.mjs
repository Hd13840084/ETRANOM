import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/monster-frames-v252.js','utf8');
assert(idx.includes("BUILD='2026-12-23-monster-frames-r10-v252'"));
assert(idx.includes('monster-frames-v252.js?v=252'));
assert(js.includes('boss?22:18'));
for(const c of['quadruped','winged','reptile','humanoid','giant'])
 assert(js.includes(c),c);
assert(js.includes('distinctCell')&&js.includes('monsterSheets252'));
assert(fs.statSync('assets/monsters-r10-distinct-v249.webp').size>500000);
console.log('monster-frames-v252 ok');
