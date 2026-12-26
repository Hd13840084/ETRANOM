import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/fps-portrait-world-v1432.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const tg=fs.readFileSync('functions/telegram.js','utf8');
assert(idx.includes('etranom-v1433')&&idx.includes('assets/main.js?v=1433'));
assert(idx.includes("main.js?v=1432'"));assert(idx.includes('fps-portrait-world-v1432.js?v=1433'));
assert(main.includes("BUILD='2026-12-26-etranom-v1433'"));
assert(mod.includes('ambSprite1433')&&mod.includes('drawImage(spr'));
assert(mod.includes('fps<45')&&mod.includes('containPerfLowOnly1433'));
assert(!mod.includes('x.quadraticCurveTo(px,py-4')); /* no per-frame path */
assert(danger.includes('useSkyScroll1237')&&danger.includes('skyReturn1233'));
assert(tg.includes('etranom-v1433&tg=1'));
globalThis.window=globalThis;globalThis.innerWidth=412;globalThis.innerHeight=915;
const classes=new Set();
globalThis.document={body:{classList:{toggle:(c,on)=>{on?classes.add(c):classes.delete(c)},contains:c=>classes.has(c)}},
 createElement:()=>({width:0,height:0,getContext:()=>({beginPath(){},moveTo(){},quadraticCurveTo(){},stroke(){},fill(){},arc(){},ellipse(){}})})};
globalThis.addEventListener=()=>{};globalThis.scene='in';globalThis.T=1.5;globalThis.__fpsNow1373=33;
let blits=0;globalThis.x={drawImage(){blits++}};
globalThis.camera=()=>({x:1000,y:1000,viewW:665,viewH:1477});
globalThis.drawCity=()=>{};globalThis.drawSettlement=()=>{};globalThis.drawRegionScene=()=>{};
globalThis.drawOutside=()=>{};globalThis.drawInterior=()=>{};
eval(mod);const info=globalThis.__fpsPortraitWorld1432;
assert(info.ambienceSprite1433&&info.containPerfLowOnly1433);
assert(!classes.has('hud-contain1432'),'containment off at FPS33');
drawInterior();assert(info.drawn===5&&blits===5,'interior motes halved at FPS33: '+info.drawn);
globalThis.__fpsNow1373=10;drawInterior();assert(info.drawn===4,'third below25: '+info.drawn);
console.log('sky-fps-v1433 PASS');
