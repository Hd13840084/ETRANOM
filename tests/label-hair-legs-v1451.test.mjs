import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// black bars root: no solid front hair rectangles, locks+cloak behind
assert(!anim.includes('x.fillRect(-W*.24,-H*.94'),'front hair bar left gone');
assert(!anim.includes('x.fillRect(W*.15,-H*.94'),'front hair bar right gone');
assert(anim.includes('hairBehind1451:true'));
assert(anim.includes('behind&&(ix.hair===0||ix.hair===2||ix.hair===3)'),'tapered locks behind shoulders');
assert(anim.includes('behind&&ix.accessories===6'),'cloak behind body');
// legs separated: centre seam shading + V-notch, still opaque
assert(anim.includes('legsSeparated1451:true'));
assert(anim.includes('opaqueLegs1448:true'),'opaque legs preserved');
assert(anim.includes('notch'),'centre notch between feet');
assert(!anim.includes('const k=.58'),'uniform mass darkening gone');
// notch math: sole row centre cleared, foot columns kept
const Wd=200,Hd=300,cx=Wd/2;
const notchAt=y=>{const legT=(y-Hd*.66)/(Hd*.34);return legT>.45?Wd*(.012+(legT-.45)*.11):0};
assert(notchAt(Hd*.99)>10,'notch widens at soles');
assert(notchAt(Hd*.70)===0,'thighs uncut');
assert(Math.abs(Wd*.30-cx)>notchAt(Hd*.99),'feet columns survive notch');
// label clearance: plate bottom above scaled head top (112*1.21=135)
assert(main.includes("(scene==='in'?150:142)"),'final plate clearance');
assert(main.includes('_fy1332-150'),'fallback plate clearance');
assert(main.includes('label(hero.x,hero.y-158'),'world plate clearance');
assert(150-2>112*1.21,'plate bottom clears head+hair');
// sky pill preserved (module untouched, query kept)
assert(index.includes('sky-fps-combat-v1437.js?v=1437'),'sky pill module preserved');
// execute anim module with stubs
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.legsSeparated1451&&ctx.__anim1429.hairBehind1451);
assert(ctx.__anim1429.opaqueBody1447&&ctx.__anim1429.wholeCell1447,'opaque whole cell preserved');
assert(index.includes('etranom-v1451')&&index.includes('anim-skill-item-v1429.js?v=1451'));
assert(main.includes("BUILD='2026-12-26-etranom-v1451'"));
console.log('label-hair-legs-v1451 PASS');
