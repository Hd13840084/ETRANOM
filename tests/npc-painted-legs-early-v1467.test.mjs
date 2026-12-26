import fs from 'node:fs';import assert from 'node:assert';
const m=fs.readFileSync('assets/main.js','utf8');
const a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
// live v1466 still navy shins/paddle boots: early interior NPC path in
// main (the path on screen before danger module) kept v1455 layers.
assert(!m.includes("x.fillStyle='#141c28'"),'no early boot ellipses');
assert(!m.includes('centre V split carved'),'no early V split');
assert(m.includes('v1467 one unified painted cell walking too'),'unified early NPC');
assert((m.match(/scene==='in'\?108:104/g)||[]).length>=2,'main hero 104/108');
assert(a.includes("scene==='in')?108:104"),'anim hero 104/108');
assert(idx.includes('etranom-v1467')&&idx.includes('main.js?v=1467'),'version');
console.log('npc-painted-legs-early-v1467 PASS');
