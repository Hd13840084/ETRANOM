import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const races=fs.readFileSync('assets/races-balanced-v1412.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const fin=fs.readFileSync('assets/final-draw-v1375.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// live v1446: pale ghost + horizontal bands + stairs through legs + flat ring
assert(anim.includes('d[i*4+3]=255'),'every kept body pixel fully opaque');
assert(!anim.includes('90+a*1.5'),'no partial alpha boost');
assert(anim.includes('one whole opaque cell'),'whole-cell draw, no bands');
assert(!anim.includes('pass1446<2'),'no split-band double draw');
assert(anim.includes('alpha=1;'),'hero alpha forced opaque');
assert(races.includes('_p<4'),'fallback quad-draw opaque');
assert(main.includes('_p1447<4'),'early path quad-draw opaque');
assert(fin.includes('40,11'),'ring not flattened');
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.opaqueBody1447&&ctx.__anim1429.wholeCell1447);
assert(index.includes('etranom-v1447')&&index.includes('anim-skill-item-v1429.js?v=1447'));
console.log('body-opaque-v1447 PASS');
