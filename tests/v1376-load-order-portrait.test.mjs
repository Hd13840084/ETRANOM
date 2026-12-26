import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1376'));assert(!idx.includes('?v=1375'));
assert(idx.includes("W/.62")&&idx.includes("W/.66"));
assert.equal((idx.match(/custom-approved-body-v1299\.webp/g)||[]).length,1);
assert(dan.includes('if(!cell)return false'));
assert(dan.includes("'sky-inn':['sky',8]")&&dan.includes("'region-guard':['sky',11]"));
assert(dan.includes('custom&&custom.row>=0'));
/* Real index order: animation1373 executes BEFORE deferred 1370. */
const sandbox={console};sandbox.window=sandbox;sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('assets/animation-frames-v1373.js','utf8'),sandbox);
assert.equal(sandbox.__animFrames1373.attack100('gunner',.5,'e'),null);
/* Deferred predecessor arrives later; lazy P must now resolve. */
sandbox.__animFrames1370={
 CUSTOM_FIELDS89:['gender'],customSignature92:()=>'sig',
 gun92:()=>({gripX:1,gripY:-40,angle:0,centerX:1,w:34,h:19,muzzleX:34,muzzleY:-40}),
 proportion92:()=>({H:92,W:70,key:'p'}),fit92:()=>({sx:1,sy:1,dw:70}),
 customBody92:()=>({key:'c',bow:false,shield:false,tint:{}}),
 raceAnim92:()=>({key:'r'}),attack92:()=>({key:'a',origin:{x:34,y:-41}}),
 itemDesign92:()=>({key:'i'}),fpsBudget92:()=>({}),pose92:()=>({key:'pose'}),
 design92:()=>({key:'d'}),sky92:()=>({active:false}),reload92:()=>({}),
 shouldWritePosition92:()=>true,audit:()=>({}),combinationCount:1};
const atk=sandbox.__animFrames1373.attack100('gunner',130.5/276,'e');
assert(atk&&atk.frame===130&&atk.spawn===true);
assert(sandbox.__animFrames1373.customBody100('human','gunner',{},0));
assert(sandbox.__animFrames1373.proportion100('human','gunner',100,120,false,{}));
assert(sandbox.__animFrames1373.fit100(100,120,70,92));
/* Portrait geometry: 390x844 phone, hero 104 world units. */
const base=Math.max(580,Math.min(920,390/.62)),z=390/base;
assert(Math.abs(z-.62)<.001);assert(Math.abs(104*z-64.5)<.2);
console.log('v1376 load-order/portrait ok',{base:Math.round(base),z,heroPx:+(104*z).toFixed(1)});
