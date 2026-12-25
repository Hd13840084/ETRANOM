import fs from 'node:fs';import assert from 'node:assert';
const src=fs.readFileSync(new URL('../assets/outside-city-v996.js',import.meta.url),'utf8');
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const i=src.indexOf('let restoredCache1149=null;');
const j=src.indexOf("if(typeof drawOutside==='function')",i);
assert(i>0&&j>i);
let builds=0,blits=0;
const fakeCtx=()=>({setTransform(){},clearRect(){},save(){},restore(){},
 drawImage(){blits++}});
const document={createElement:()=>({width:0,height:0,getContext:fakeCtx})};
let x=fakeCtx();
const fn=new Function('document','texture996','pieceSmoothing1120',
 'drawRestored1144','x',src.slice(i,j)+
 ';return drawRestoredCached1149;');
const draw=fn(document,()=>({}),()=>'high',()=>{builds++},x);
// 60 movement frames inside margin: one build only
for(let f=0;f<60;f++)draw(f*4,0,1600+f*4,1200);
assert.equal(builds,1,'one build for 60 frames, got '+builds);
assert.equal(blits,60,'blit every frame');
// move far: rebuild once, then steady again
for(let f=0;f<60;f++)draw(2000+f*4,900,3600+f*4,2100);
assert.equal(builds,2,'rebuild only after leaving cache bounds');
// view size change rebuilds
draw(2000,900,2900,1600);assert.equal(builds,3);
for(const s of ['drawRestoredCached1149(vx0,vy0,vx1,vy1)',
 '448','|v1149|'])assert(src.includes(s),'missing '+s);
assert(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1149"'));
assert((idx.match(/\?v=1149/g)||[]).length===141);
console.log('ALL PASS v1149 restored-layer cache');
