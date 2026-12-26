import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const races=fs.readFileSync('assets/races-balanced-v1412.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// live v1444 root: largest-component-only kept 17-50% of many bodies; alpha<128 ate sheer limbs
assert(!anim.includes('for(const i of best.comp)keep[i]=1'),'no largest-component-only body deletion');
assert(!anim.includes('d[i*4+3]<128'),'no alpha<128 limb clearing');
assert(anim.includes('c.edge&&c.comp.length<vis*.02'),'only small edge bleed fragments deleted');
assert(anim.includes('90+a*1.5'),'sheer painted alpha boosted opaque');
assert(anim.includes('pass1446<2'),'body strips double-drawn to opaque');
assert(anim.includes('alpha=1;'),'hero alpha forced opaque');
assert(anim.includes("x.filter='none'"),'no colour wash turning body turquoise');
assert(races.includes('x.globalAlpha=1;'),'fallback race body opaque');
// execute module, opaque flag live
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'orc',race:'orc',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.opaqueBody1446);
assert(index.includes('etranom-v1446')&&index.includes('anim-skill-item-v1429.js?v=1446')&&index.includes('races-balanced-v1412.js?v=1446'));
console.log('body-opaque-v1446 PASS');
