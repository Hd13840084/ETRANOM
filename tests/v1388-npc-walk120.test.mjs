import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('2026-12-26-etranom-v1388'));
assert(idx.includes("walk120:st.mode==='walk'?('npc'+(settle?'s':'c')+row)"),'npc walk120 key wired');
assert(idx.includes('o.walk120&&o.moving'),'drawFrame walk120 branch');
const m=idx.match(/const _walkFrames1386=\{\}[\s\S]*?window\.__walkFrames1386=_walkFrames1386;/);
assert(m);
let draws=0,rots=[],trans=[];
global.document={createElement:()=>{const c={width:0,height:0,getContext:()=>({
 save(){},restore(){},translate(a,b){trans.push([a,b])},rotate(a){rots.push(a)},scale(){},
 drawImage(...a){if(![3,5,9].includes(a.length))throw new TypeError('drawImage '+a.length);draws++}})};return c}};
global.window={};
eval(m[0].replace('const _walkFrames1386={},_walkOrder1387=[];','global._walkFrames1386={};global._walkOrder1387=[];')+';global.walkFrame1386=walkFrame1386;');
const qs=new Set(),sigs=new Set();
for(let q=0;q<120;q++){rots=[];trans=[];const f=walkFrame1386({},[0,0,156,154],2,3,'npcc0',q/120);
 qs.add(f.q);sigs.add(rots.map(x=>x.toFixed(5)).join(',')+'|'+trans.flat().map(x=>x.toFixed(2)).join(','));}
assert(qs.size===120&&sigs.size>=100,'npc 120 distinct walk poses '+sigs.size);
assert(Object.keys(global._walkFrames1386).length<=40,'shared LRU bounded');
console.log('v1388 PASS npc walk phases',qs.size,'distinct',sigs.size);
