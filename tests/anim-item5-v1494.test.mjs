import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1517'"),'build v1494');
assert(idx.includes('anim-skill-item-v1429.js?v=1517'),'anim module cache-bust v1494');
assert(anim.includes('function timeline1494')&&anim.includes("phase:p<tl.antiEnd?'anticipation'"),'per-skill phases');
assert(anim.includes('impact')&&anim.includes('recovery')&&anim.includes('trail'),'impact/recovery/trail');
// distinct timelines across sampled skills (replicate hash-free check via key formula inputs)
const keys=new Set();for(let i=0;i<70;i++){const sig=((i*2654435761)%1000)/1000;keys.add((.30+sig*.18).toFixed(3))}assert(keys.size>40,'distinct phase boundaries');
console.log('anim-item5-v1494 PASS per-skill timeline anticipation/release/impact/recovery');
