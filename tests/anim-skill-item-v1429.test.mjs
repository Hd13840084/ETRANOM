import fs from 'node:fs';import assert from 'node:assert';
const m=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),d=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(m.includes('walkFrames:120')&&m.includes('frame=Math.floor(phase*120)/120'));
assert(m.includes('drawEquip1257')&&m.includes('__gunPrecut1359')&&!m.includes('fillRect'),'items composed, precut rifle, no rectangle gun');
assert(d.includes('hero.skillAnim1429={id:sk.id'),'cast stores exact skill identity');
assert(d.includes("if(fp&&action!=='walk')"),'NPC idle/work/talk bands');
assert(idx.includes('anim-skill-item-v1429.js?v=1429')&&idx.includes('etranom-v1429'));
console.log('v1429 anim/skill/item/npc roots ok');
