import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1389'));
assert(idx.includes('hero.blocked1389'),'treadmill guard');
assert(city.includes('py862(r[3])+64'),'crate depth');
const m=idx.match(/const _walkFrames1386=\{\}[\s\S]*?window\.__walkFrames1386=_walkFrames1386;/);assert(m);
let canvases=0,draws=0;
global.document={createElement:()=>{canvases++;const c={width:0,height:0,getContext:()=>({save(){},restore(){},translate(){},rotate(){},scale(){},drawImage(...a){if(![3,5,9].includes(a.length))throw new TypeError('drawImage '+a.length);draws++}})};return c}};
global.window={};
eval(m[0].replace('const _walkFrames1386={},_walkOrder1387=[];','global._walkFrames1386={};global._walkOrder1387=[];')+';global.walkFrame1386=walkFrame1386;');
let first;
for(let q=0;q<120;q++){const f=walkFrame1386({},[0,0,468,476],0,0,'g0',q/120);if(q===0)first=f}
assert(first.c.width<=170,'quarter scale hero frame '+first.c.width);
const c1=canvases,d1=draws;
for(let q=0;q<120;q++)walkFrame1386({},[0,0,468,476],0,0,'g0',q/120);
assert(canvases===c1&&draws===d1,'second cycle all cache hits, no rebuild thrash');
assert(Object.keys(global._walkFrames1386).length===120,'full cycle retained');
console.log('v1389 PASS cache hits, quarter width',first.c.width,'canvases',canvases);
