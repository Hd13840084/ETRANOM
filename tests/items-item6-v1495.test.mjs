import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1505'"),'build v1495');
assert(idx.includes('anim-skill-item-v1429.js?v=1505'),'anim cache-bust');
assert(anim.includes('function wornDesign1495')&&anim.includes('worn.map'),'per-item worn design in sig');
assert(anim.includes("cls==='gunner')items=items.filter"),'gunner offhand excluded from design');
assert(main.includes('Math.min(999,Math.round(1000/ms))'),'توان capped 999');
console.log('items-item6-v1495 PASS worn design per item, gunner no shield, توان cap');
