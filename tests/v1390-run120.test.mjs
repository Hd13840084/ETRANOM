import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('2026-12-26-etranom-v1390'));
assert(idx.includes("hero.running&&!hero.blocked1389"),'run state reaches draw, blocked never runs in place');
const m=idx.match(/const _walkFrames1386=\{\}[\s\S]*?window\.__walkFrames1386=_walkFrames1386;/);assert(m);
let canvases=0;const rots=[];
global.document={createElement:()=>{canvases++;return{width:0,height:0,getContext:()=>({save(){},restore(){},translate(){},rotate(a){rots.push(a)},scale(){},drawImage(...a){if(![3,5,9].includes(a.length))throw new TypeError('drawImage '+a.length)}})}}};
global.window={};
eval(m[0].replace('const _walkFrames1386={},_walkOrder1387=[];','global._walkFrames1386={};global._walkOrder1387=[];')+';global.walkFrame1386=walkFrame1386;');
for(let q=0;q<120;q++)walkFrame1386({},[0,0,468,476],0,0,'g0W',q/120,false);
const walkMax=Math.max(...rots.map(Math.abs));rots.length=0;
for(let q=0;q<120;q++)walkFrame1386({},[0,0,468,476],0,0,'g0R',q/120,true);
const runMax=Math.max(...rots.map(Math.abs));
assert(Object.keys(global._walkFrames1386).length===240,'walk+run 120+120 distinct cached frames');
assert(runMax>walkMax*1.4,`run stride deeper than walk ${runMax} vs ${walkMax}`);
const c1=canvases;
for(let q=0;q<120;q++){walkFrame1386({},[0,0,468,476],0,0,'g0W',q/120,false);walkFrame1386({},[0,0,468,476],0,0,'g0R',q/120,true)}
assert(canvases===c1,'second walk+run cycles all cache hits');
console.log('v1390 PASS run120 distinct, stride',walkMax.toFixed(3),'->',runMax.toFixed(3));
