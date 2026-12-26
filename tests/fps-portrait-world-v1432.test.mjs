import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/fps-portrait-world-v1432.js','utf8');
const tg=fs.readFileSync('functions/telegram.js','utf8');
assert(idx.includes('etranom-v1432')&&idx.includes('assets/main.js?v=1432'));
assert(idx.includes("main.js?v=1431'")); /* fallback previous main */
assert(idx.includes('fps-portrait-world-v1432.js?v=1432'));
assert(idx.includes('portrait1432')&&idx.includes('hud-contain1432'));
assert(main.includes("BUILD='2026-12-26-etranom-v1432'"));
assert(main.includes('_pl1432')&&main.includes('_f1432>28')); /* hysteresis */
assert(main.includes('e.textContent!==_badge1432')); /* write-on-change */
assert(main.includes('__diagDom1432')); /* diag count cache */
assert(tg.includes('etranom-v1432&tg=1'));
assert(!/TELEGRAM_BOT_TOKEN\s*=\s*['"][^'"]+['"]/.test(tg));
/* execute module with stubs */
globalThis.window=globalThis;
globalThis.innerWidth=412;globalThis.innerHeight=915;
const classes=new Set();
globalThis.document={body:{classList:{toggle:(c,on)=>{on?classes.add(c):classes.delete(c)},contains:c=>classes.has(c)}}};
globalThis.addEventListener=()=>{};
globalThis.scene='city';globalThis.T=1.5;globalThis.__fpsNow1373=60;
let draws=0;
globalThis.x={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},
 quadraticCurveTo(){},stroke(){draws++},fill(){draws++},arc(){},
 ellipse(){},translate(){},rotate(){}};
globalThis.camera=()=>({x:1000,y:1000,viewW:665,viewH:1477});
globalThis.drawCity=()=>{draws++};
globalThis.drawSettlement=()=>{};
globalThis.drawRegionScene=()=>{};
globalThis.drawOutside=()=>{};
globalThis.drawInterior=()=>{};
eval(mod);
const info=globalThis.__fpsPortraitWorld1432;
assert(info&&info.fpsHysteresis&&info.badgeWriteOnChange);
const model=info.portraitModel(412,915);
assert.equal(model.portrait,true);
assert.deepEqual(model.overlaps,[]);
assert(model.hudPct<25,'HUD '+model.hudPct+'% of portrait screen');
assert(classes.has('portrait1432')&&classes.has('hud-contain1432'));
drawCity(camera());
assert(info.drawn===7,'city birds drawn '+info.drawn);
globalThis.__fpsNow1373=10;drawCity(camera());
assert(info.drawn===3,'ambience capped at low FPS '+info.drawn);
globalThis.scene='z1_1';globalThis.__fpsNow1373=60;
drawRegionScene(camera());
assert(info.drawn===12,'region fireflies '+info.drawn);
assert(info.separateEntities&&!info.wholeImageOverMap&&!info.newSql);
console.log('fps-portrait-world-v1432 PASS hudPct='+model.hudPct);
