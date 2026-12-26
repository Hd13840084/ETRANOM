import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('2026-12-26-etranom-v1387'));
const m=idx.match(/const _walkFrames1386=\{\}[\s\S]*?window\.__walkFrames1386=_walkFrames1386;/);
assert(m,'walk helper present');
let draws=0,rots=[],scales=[],trans=[];
global.document={createElement:()=>{const c={width:0,height:0,getContext:()=>({
 save(){},restore(){},translate(a,b){trans.push([a,b])},rotate(a){rots.push(a)},scale(a,b){scales.push([a,b])},
 drawImage(...a){if(![3,5,9].includes(a.length))throw new TypeError('drawImage '+a.length);draws++}})};return c}};
global.window={};
eval(m[0].replace('const _walkFrames1386={},_walkOrder1387=[];','global._walkFrames1386={};global._walkOrder1387=[];')+';global.walkFrame1386=walkFrame1386;');
const body={},src=[0,0,468,476],qs=new Set(),sigs=new Set();
for(let q=0;q<120;q++){rots=[];trans=[];const f=walkFrame1386(body,src,0,0,'g0',q/120);
 qs.add(f.q);sigs.add(rots.map(x=>x.toFixed(5)).join(',')+'|'+trans.flat().map(x=>x.toFixed(2)).join(','));
 assert(f.c.width<=330&&f.c.height<=340,'half-scale frame canvas');}
assert(qs.size===120,'120 distinct walk phases');
assert(sigs.size>=110,'poses genuinely distinct, got '+sigs.size);
assert(Object.keys(global._walkFrames1386).length<=40,'LRU bounded');
assert(scales.every(([a,b])=>a===.5&&b===.5),'half scale render');
const before=draws;walkFrame1386(body,src,0,0,'g0',119/120);
assert(draws===before,'cached frame zero redraw');
console.log('v1387 PASS phases',qs.size,'distinct poses',sigs.size,'cache',Object.keys(global._walkFrames1386).length);
