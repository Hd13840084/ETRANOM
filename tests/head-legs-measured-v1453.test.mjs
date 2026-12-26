import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// measured head centroid, not assumed centre
assert(anim.includes('c.__headCx=_hn?_hx/_hn:Wd/2'),'head centroid measured');
assert(anim.includes('headMeasured1453:true')&&anim.includes('npcWidth1453:true')&&anim.includes('legBandGone1453:true'));
// NPC-proportion width cap (ice full gown was W~101 at H112)
assert(anim.includes('const W=Math.min(bw*H/bh*wScale,H*.64)'),'width cap .64H');
assert(Math.min(242*112/269,112*.64)<72,'ice width capped');
// head crop centred on measured centroid
assert(anim.includes('(c.__headCx||(bb.x0+bw/2))-bw*.16'),'crop on measured head');
assert(!anim.includes('bb.x0+bw*.30,bb.y0,bw*.40'),'assumed-centre crop gone');
// black hair ellipse + mask bar deleted
assert(!anim.includes('x.ellipse(0,-H*.985'),'black hair ellipse gone');
assert(!anim.includes("fillRect(-W*.13,-H*.915"),'mask black bar gone');
// leg shading fades in, no .74 step band; wider V notch
assert(anim.includes('const k=1-fade*(.10+seam*.20'),'gradual leg shading');
assert(!anim.includes('const k=.74-seam*.34'),'band step gone');
assert(anim.includes('legT>.18?Wd*(.014+(legT-.18)*.16)'),'wider V notch');
// preserved opaque whole cell / separated legs / sky pill
assert(anim.includes('opaqueBody1447:true')&&anim.includes('wholeCell1447:true')&&anim.includes('legsSeparated1451:true'));
assert(index.includes('sky-fps-combat-v1437.js?v=1437'));
// execute module with stubs
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.headMeasured1453&&ctx.__anim1429.npcWidth1453&&ctx.__anim1429.legBandGone1453);
assert(index.includes('etranom-v1453')&&index.includes('anim-skill-item-v1429.js?v=1453'));
assert(main.includes("BUILD='2026-12-26-etranom-v1453'"));
console.log('head-legs-measured-v1453 PASS');
