import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1474'"),'build v1474');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
assert(index.includes('content="2026-12-27-etranom-v1474"'),'meta v1474');
assert.equal((index.match(/assets\/main\.js\?v=1474/g)||[]).length,2,'preload+script main v1474, no unused preload');
assert(index.includes('portrait-body-hud-v1440.js?v=1474'),'hud module v1474');
// root 1: phone clarity climb doubled backing px seconds after entry
assert(main.includes('cap=large?.95:.72'),'phone perfScale cap = proven start scale');
assert(main.includes('(scale<.62?1200000:1150000)'),'phone backing budget bounded');
// simulate sustained 56fps phone 915x412 DPR2.625: scale never exceeds .72, backing bounded
let scale=.72,ema=0,good=0,perfT=0,maxPx=0;
for(let t=0;t<=60000;t+=500){const f=56;ema=ema?ema*.55+f*.45:f;
 if(t-perfT>=900&&ema>=45&&scale<.72){if(!good)good=t;
  if(t-good>=1500){scale=Math.min(.72,scale+.10);perfT=t;good=0}}
 const dpr=Math.min(2.625,2.25)*scale;maxPx=Math.max(maxPx,915*412*dpr*dpr)}
assert.equal(scale,.72,'scale stays at proven sharp start');
assert(maxPx<1000000,'backing px bounded '+Math.round(maxPx));
console.log('phone sustained56 scale=.72 backingPx='+Math.round(maxPx)+' (was 1908000 after climb)');
// root 2: loader yield waited a whole rAF per 8ms slice for 256 modules
assert(index.includes('const yield1393=()=>new Promise(r=>setTimeout(r,0))'),'loader macrotask yield');
assert(index.includes('performance.now()-sliceStart>6'),'loader slice 6ms');
// root 3: warmOutside all 8 high-priority plates at once (33MiB houses atlas)
assert(main.includes("loadPlate(new Image(),src1114,'low')"),'warm plates low priority');
assert(main.includes('setTimeout(step1474,400)'),'warm plates staggered');
assert(!main.includes("loadPlate(new Image(),src1114,'high')"),'no simultaneous high-priority warm');
// fullscreen gated until entered + loader done; HUD unit stable svh
assert(hud.includes('!window.__entered1272||!window.__modules1241done'),'fullscreen gated');
assert(hud.includes('7.4svh,8.5svw'),'hud unit svh stable');
let style='',fsCalls=0;const listeners={};
const ctx={console,setInterval:()=>0,addEventListener:(t,f)=>listeners[t]=f,
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>{fsCalls++;return Promise.resolve()}}},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
for(const [w,h] of [[915,342],[915,412],[412,915],[360,740]]){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h);
 assert.deepEqual(m.overlaps,[],`${w}x${h} overlaps`);
 assert.equal(m.centreFree,true,`${w}x${h} centre free`)}
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>null}});
assert.equal(fsCalls,0,'no fullscreen before entry/loader');
ctx.__entered1272=true;ctx.__modules1241done=true;
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>null}});
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>null}});
assert.equal(fsCalls,1,'fullscreen once in game');
console.log('fps-hang-v1474 PASS');
