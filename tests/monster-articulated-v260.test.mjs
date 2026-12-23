import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/monster-articulated-v260.js','utf8');
assert(idx.includes("BUILD='2026-12-23-monster-articulated-v260'"));
assert(idx.includes('monster-articulated-v260.js?v=260'));
assert(js.includes('boss?28:24'));
for(const c of['quadruped','winged','reptile','humanoid','giant'])
 assert(js.includes(c),c);
for(const p of['head','torso','tail','legFL','legBR','armL','armR'])
 assert(js.includes(p),p);
assert(js.includes('handPaintedSheets:0'));
assert(js.includes('articulatedBodies:460'));
assert(js.includes('_drawMonsterFull252')); /* derived fallback kept */
console.log('monster-articulated-v260 ok');
