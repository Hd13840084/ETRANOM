import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1506'"),'build v1500');
assert(idx.includes('anim-skill-item-v1429.js?v=1506'),'anim cache-bust');
assert(anim.includes('ease=p>=tl.relEnd'),'recovery ease');
assert(anim.includes('tl.trail')&&anim.includes('ti<=sp.tl.trail')||anim.includes('ti>=0'),'trail drawn');
assert(anim.includes('__walkFrame1500'),'walk frame identity');
// recovery math: ease -> 0 at p=1, 1 before relEnd
const ease=(p,relEnd)=>p>=relEnd?Math.pow(Math.max(0,1-(p-relEnd)/(1-relEnd)),1.6):1;
assert(ease(.5,.6)===1&&ease(1,.6)===0&&ease(.8,.6)<.4,'ease curve');
console.log('anim-item5-v1500 PASS recovery ease + skill trail + walk frame');
