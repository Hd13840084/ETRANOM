import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// execute real anim module with stubs
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},
 window:{},hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'orc',race:'orc',cls:'gunner',custom1257:{skin:'آبی',hairColor:'بنفش',outfit:'آبی',eyeColor:'بنفش',highlights:'بنفش'},
   sourcePack:{equipped:{'سلاح اصلی':'gun-a','زره':'armor-a','دستکش':'gloves-a','چکمه':'boots-a','گردنبند':'amulet-a'}},
   regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
const api=ctx.__anim1429;assert(api&&api.opaqueBody1444);
// ghost root: extreme customization hue clamped, brightness near 1
const d=api.design1442(ctx.S.custom1257,'gunner','orc');
const hue=+(/hue-rotate\((-?[\d.]+)deg\)/.exec(d.filter)[1]);
const bright=+(/brightness\(([\d.]+)\)/.exec(d.filter)[1]);
assert(Math.abs(hue)<=10,'hue clamp '+d.filter);
assert(bright>=0.98&&bright<=1.03,'brightness '+d.filter);
assert(anim.includes("d[i*4+3]<128)?0:255"),'opaque body pixels, halo cleared');
// item design identity changes with race/class/custom/items/dir/frame
const base=api.itemDesign1444('orc','gunner',d.sig,1,0).sig;
assert.notEqual(base,api.itemDesign1444('ice','gunner',d.sig,1,0).sig);
assert.notEqual(base,api.itemDesign1444('orc','wizard',d.sig,1,0).sig);
assert.notEqual(base,api.itemDesign1444('orc','gunner',d.sig+'x',1,0).sig);
assert.notEqual(base,api.itemDesign1444('orc','gunner',d.sig,-1,0).sig);
assert.notEqual(base,api.itemDesign1444('orc','gunner',d.sig,1,7).sig);
ctx.S.sourcePack.equipped['سلاح اصلی']='gun-b';
assert.notEqual(base,api.itemDesign1444('orc','gunner',d.sig,1,0).sig);
// gunner equipped weapon changes rifle design, stays rifle
const g1=api.gunDesign1444();ctx.S.sourcePack.equipped['سلاح اصلی']='gun-zzz-9';
const g2=api.gunDesign1444();
assert(g1.len>=54&&g1.len<=64&&g2.len>=54&&g2.len<=64);
assert(JSON.stringify(g1)!==JSON.stringify(g2),'gun design differs per item');
// danger: gloves/boots/armor-gunner/amulet/badge/ring/offhand branches live, gunner shield stripped
assert(!danger.includes("if(['gloves','bracer','boots','greaves'].includes(e.kind))continue"));
assert(danger.includes("e.kind==='armor'&&!String(e.id).startsWith('starter-')"));
assert(danger.includes("e.kind==='amulet'")&&danger.includes("e.kind==='badge'")&&danger.includes("e.kind==='ring1'"));
assert(danger.includes("if(S.cls==='gunner')out=out.filter(e=>e.kind!=='offhand')"));
assert(!danger.includes("now1270-_eqAt1270<1000"),'no stale equip design');
assert(danger.includes('S.race1257||S.race,S.custom1257'), 'combination cache key');
// potion/scroll use design hooks
assert(anim.includes('useAnim1444')&&anim.includes("kind:'potion'")&&anim.includes("kind:'scroll'"));
assert(index.includes('etranom-v1444')&&index.includes('anim-skill-item-v1429.js?v=1444')&&index.includes('danger-separate-v1161.js?v=1444'));
console.log('items-body-v1444 PASS hue',hue,'bright',bright,'gun',g1.len,g2.len);
