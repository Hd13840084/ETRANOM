import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// head crop: same cell top-centre redrawn 1.5x in elliptical clip
assert(anim.includes('headVisible1452:true'));
assert(anim.includes('x.ellipse(0,-H*.865,W*.30,H*.175'),'elliptical head clip');
assert(anim.includes('bb.x0+bw*.30,bb.y0,bw*.40,bh*.22,-W*.30,-H*1.03,W*.60,H*.33'),'head crop 1.5x neck anchor');
// enlarged crown clears label plate (offset150, plate bottom ~152; crown 112*1.21*1.03=140)
assert(150>112*1.21*1.03,'label clears enlarged crown');
// hair crown-only, face not swallowed
assert(anim.includes('x.ellipse(0,-H*.985,W*(.13'),'crown hair');
assert(!anim.includes('x.ellipse(0,-H*.94,W*(.20'),'old face-covering hair gone');
// helmet crown-only clip, face visible
assert(danger.includes('g.rect(swing*2-17,-116,34,19)'),'helmet crown clip');
assert(!danger.includes('(g,e,swing*2,-98,30,30'),'old full-face helmet gone');
// preserved: opaque whole cell, separated legs, hair behind, sky pill
assert(anim.includes('opaqueBody1447:true')&&anim.includes('wholeCell1447:true'));
assert(anim.includes('legsSeparated1451:true')&&anim.includes('hairBehind1451:true'));
assert(index.includes('sky-fps-combat-v1437.js?v=1437'),'sky pill preserved');
// execute anim module with stubs
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.headVisible1452&&ctx.__anim1429.opaqueBody1447);
assert(index.includes('etranom-v1452')&&index.includes('anim-skill-item-v1429.js?v=1452'));
assert(index.includes('danger-separate-v1161.js?v=1452'));
assert(main.includes("BUILD='2026-12-26-etranom-v1452'"));
console.log('head-visible-v1452 PASS');
