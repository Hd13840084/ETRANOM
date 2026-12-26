import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// hero label readable + close (was 14 screen px at offset 122/118)
assert(main.includes("(scene==='in'?112:108)*(cam.z||1))"),'hero label close above crown');
assert(main.includes("'#ffd75e',21,true) /* v1455 hero plate readable"),'hero plate 21px');
assert(main.includes("'#ffd75e',21,true))window.__heroLabel1332"),'fallback plate 21px');
assert(!main.includes("'#ffd75e',14,true)"),'tiny hero plate gone');
assert(main.includes("label(hero.x,hero.y-112"),'world plate close');
assert(main.includes("x.font='900 20px Vazirmatn,Tahoma'; /* v1455 direct plate readable */"));
// label sprite contrast: opaque plate + outlined bright 900 text
assert(main.includes("fillStyle='#120c24f5'"),'opaque label plate');
assert(main.includes("strokeText(text,3+w/2,3+fs*.72)"),'outlined label text');
assert(main.includes("fillStyle='#fff3c4'"),'bright label text');
// NPC label readable + close
assert(main.includes("n.y-(settle?118:112),"),'NPC label close');
assert(main.includes("n.b.acc,23,true)"),'NPC label 23');
assert(main.includes("b.acc,21,true) /* v1455 keeper label"),'keeper label 21');
// NPC robe split/lighten + measured head + boots
assert(main.includes('v1455 live v1454 NPC legs/boots hidden'),'npc robe root noted');
assert(main.includes('__headCx1400'),'npc head centroid measured');
assert(main.includes('readable NPC face'),'npc head redraw');
assert(main.includes("ellipse(sd*W*.17,-H*.022"),'npc boots');
// hero solid armour bake + wider split + bigger face/boots
assert(anim.includes('v1455 live v1454 hero light-blue armour washed'),'armour root noted');
assert(anim.includes("let k=(lum>150&&b0>r0+18)?.80:1"),'pale blue deepened');
assert(anim.includes('legT>.02?Wd*(.026+(legT-.02)*.24)'),'hero split higher/wider');
assert(anim.includes('3.4+ix.eyes*.7,2.6+ix.eyes*.5'),'bigger eyes');
assert(anim.includes("ellipse(sd*W*.20,-H*.028,W*.17,H*.042"),'hero boots solid');
assert(anim.includes('opaqueBody1447:true')&&anim.includes('wholeCell1447:true'),'opaque preserved');
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.readable1455&&ctx.__anim1429.solidArmour1455&&ctx.__anim1429.boots1455);
assert(index.includes('etranom-v1455')&&index.includes('anim-skill-item-v1429.js?v=1455'));
assert(main.includes("BUILD='2026-12-26-etranom-v1455'"));
console.log('readable-face-label-legs-v1455 PASS');
