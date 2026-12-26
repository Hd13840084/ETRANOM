import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// NPC-scale hero, clamped customization height
assert(anim.includes("scene==='in')?100:96)*Math.max(.92,Math.min(1.08,hScale))"),'NPC-scale H');
assert(anim.includes('H*.58'),'NPC width cap');
assert(!anim.includes("scene==='in')?112:104)*hScale"),'oversized H gone');
// clear head oval
assert(anim.includes('x.ellipse(hx1453,-H*.88,W*.36,H*.20'),'clear head oval');
assert(anim.includes('hx1453-W*.36,-H*1.08,W*.72,H*.40'),'head crop enlarged');
// two legs: higher/wider split + seams + boots
assert(anim.includes('legT>.05?Wd*(.020+(legT-.05)*.20)'),'leg split higher/wider');
assert(anim.includes('two readable legs + boots'),'leg seams/boots');
// compact label close above head
assert(main.includes("(scene==='in'?122:118)*(cam.z||1))"),'compact label offset');
assert(main.includes("label(hero.x,hero.y-122"),'world plate close');
assert(main.includes(",'#ffd75e',14,true) /* v1454 compact hero plate */"),'compact plate font');
assert(!main.includes("(scene==='in'?150:142)"),'detached label offset gone');
// opaque preserved
assert(anim.includes('opaqueBody1447:true')&&anim.includes('wholeCell1447:true'));
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.npcScale1454&&ctx.__anim1429.clearHead1454&&ctx.__anim1429.twoLegs1454&&ctx.__anim1429.compactLabel1454);
assert(index.includes('etranom-v1454')&&index.includes('anim-skill-item-v1429.js?v=1454'));
assert(main.includes("BUILD='2026-12-26-etranom-v1454'"));
console.log('npc-scale-head-legs-v1454 PASS');
