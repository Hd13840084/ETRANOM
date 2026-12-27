import assert from 'node:assert';import fs from 'node:fs';
const a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),d=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1538'"));
assert(d.includes('__drawEquipRaw1537'),'equip path exposed');
assert(a.includes('__drawEquipRaw1537(x,true')&&a.includes('__drawEquipRaw1537(x,false'),'pieces behind+front in final draw');
assert(a.includes('gunDesign1444()')&&a.includes('__gunDesign1537'),'gun design used');
console.log('item-worn-v1537 PASS');
