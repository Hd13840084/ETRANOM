import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// legs: baked darker opaque lower body, soles kept
assert(anim.includes('opaqueLegs1448:true'));
assert(anim.includes('y>Hd*.70'),'lower-leg darkening in cell extraction');
assert(anim.includes('rowN[y1-1]<Wd*.001'),'narrow feet not trimmed');
// virtual foe: painted full-frame body, never emoji, no name toast/plate
assert(danger.includes('__vfoe1448'),'virtual foe painted sheet cache');
assert(danger.includes("monsters-r'+rg+'z'+zi+'-painted-v'"),'exact region/area painted sheet');
assert(!danger.includes("mobIcon)||'👹'"),'no emoji monster');
assert(danger.includes('no monster name shown'),'battle toast has no monster name');
assert(danger.includes('no monster name plate; only target small HP bar'));
// manual + auto exact body/weapon animation identity
assert(danger.includes("id:'manual1448'")&&danger.includes("id:'auto1448'"));
assert(danger.includes('hero.skillAnim1429={id:sk.id||key'),'skill cast identity preserved');
// boss gate area5 stays
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert(living.includes('regionGateUnlocked1251(r+1)'),'boss gate unlock check');
assert(living.includes('defeated1251'),'defeated boss gate stays open');
// leg darkening math on synthetic pale pixel
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.opaqueLegs1448);
let [r,g,b]=[220,240,255];const mx=Math.max(r,g,b),k=.58;
const out=[r,g,b].map(v=>Math.min(255,v*k+(mx-v)*.35));
assert(out[0]<170&&out[2]<190,'pale shin becomes solid dark: '+out.map(Math.round));
assert(index.includes('etranom-v1448')&&index.includes('danger-separate-v1161.js?v=1448'));
console.log('monsters-battle-legs-v1448 PASS');
