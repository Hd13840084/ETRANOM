import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const dg=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1386'));
assert(!ci.includes('createLinearGradient(vb.x0'),'per-frame gradient gone');
assert(ci.includes('__ext1386'),'mirrored extended backdrop cached once');
assert(ci.includes('__npcHeadShift1386'),'Darya label follows head shift');
assert(dg.includes('__npcHeadShift1386'),'head shift published');
// execute real walkFrame1386 with browser-faithful stub
const m=idx.match(/const _walkFrames1386=\{\};[\s\S]*?window\.__walkFrames1386=_walkFrames1386;/);
assert(m,'walk frame helper present');
let draws=0,rots=[];
global.document={createElement:()=>{const c={width:0,height:0,getContext:()=>({
 save(){},restore(){},translate(){},rotate(a){rots.push(a)},
 drawImage(...a){if(![3,5,9].includes(a.length))throw new TypeError('drawImage '+a.length);draws++}})};return c}};
global.window={};
eval(m[0].replace('const _walkFrames1386','global._walkFrames1386')+';global.walkFrame1386=walkFrame1386;');
const body={},src=[0,0,468,476];
const f0=walkFrame1386(body,src,0,0,'g0',0);
const d0=draws,r0=[...rots];
const f1=walkFrame1386(body,src,0,0,'g0',0.25);
assert(f0.c!==f1.c,'distinct walk frames');
assert(Math.max(...rots.map(Math.abs))>0.15,'leg rotation readable');
const before=draws;
walkFrame1386(body,src,0,0,'g0',0.25);
assert(draws===before,'cached frame: zero redraw cost');
for(let q=0;q<24;q++)walkFrame1386(body,src,0,0,'g0',q/24);
assert(Object.keys(global._walkFrames1386).length===24,'24 frames');
console.log('v1386 PASS draws/frame-gen',d0,'rot',r0.map(x=>x.toFixed(2)).join(','));
