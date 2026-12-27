import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const interiors=fs.readFileSync(new URL('../assets/city-interiors-v848.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1515'"),'build v1478');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
assert(index.includes('portrait-body-hud-v1440.js?v=1515'),'hud module v1478');
assert(index.includes('city-interiors-v848.js?v=1515'),'interiors v1473');
let style=(index.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'',fsCalls=0,listeners={};
const ctx={console,setInterval:()=>0,addEventListener:(t,f)=>listeners[t]=f,
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>{fsCalls++;return Promise.reject(new Error('denied'))}}},
 window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const sizes=[[915,342],[844,390],[740,360],[915,412],[412,915],[360,740],[1920,1080]];
for(const [w,h] of sizes){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h);
 assert.deepEqual(m.overlaps,[],`${w}x${h} overlaps ${m.overlaps}`);
 assert.equal(m.centreFree,true,`${w}x${h} centre free`);
 assert(m.hudPct<37 /* v1515 readable pills/badge, model counts hidden pills */,`${w}x${h} hud footprint ${m.hudPct}`);
 assert(m.mini<=148&&m.skill<=290,`${w}x${h} mini/skill bounded`);
 console.log(`${w}x${h} unit=${m.unit} mini=${m.mini} skills=${m.skill} hud=${m.hudPct}% overlaps=[] centreFree=true`);
}
for(const t of ['--hudU:clamp(42px,11.7svw,50px)','100dvh','env(safe-area-inset-top',
 'body #mini{','body #quick{','grid-template-columns:repeat(2','body #rtSkills{',
 'data-slot="manual"','data-slot="potion"','body #joy{','body .rtBar{',
 'body #skyPill1434{','body #questTrack{','body #act{'])
 assert(style.includes(t),'css '+t);
assert(main.includes('11*Math.sqrt'),'labels compact 11px v1481');
assert(interiors.includes('innerWidth<innerHeight?12:11'),'npc label compact');
assert(interiors.includes('_fs1458*1.5'),'npc plate compact height');
// fullscreen: first interaction only, denial graceful, inputs skipped
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>true}});
assert.equal(fsCalls,0,'input interaction does not fullscreen');
ctx.__entered1272=true;ctx.__modules1241done=true;
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>null}});
ctx.__portraitBodyHud1440.tryFullscreen({target:{closest:()=>null}});
assert.equal(fsCalls,1,'fullscreen requested once');
assert(listeners.pointerdown&&listeners.keydown,'fullscreen listeners');
console.log('hud-responsive-v1473 PASS');
