import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// hero front face + deep solid armour, label/legs preserved
assert(anim.includes('v1456 live v1455 face unreadable'),'face root');
assert(anim.includes('_skin1456'),'front face plate');
assert(anim.includes("let k=(lum>135&&b0>r0+10)?.58"),'deep armour bake');
assert(anim.includes('const sat=1.48,con=1.24'),'armour contrast');
assert(anim.includes('legT>.02?Wd*(.026+(legT-.02)*.24)'),'legs split preserved');
assert(anim.includes("ellipse(sd*W*.20,-H*.028,W*.17,H*.042"),'boots preserved');
// helmet crown only above eyes on actual equip path
assert(danger.includes('g.rect(swing*2-17,-126,34,15)'),'helmet crown clip');
assert(!danger.includes('g.rect(swing*2-17,-116,34,19)'),'old face-covering clip gone');
// actual NPC danger path: robe split, head redraw, boots, labels
assert(danger.includes('actual NPC'),'npc path root noted');
assert(danger.includes('if(t<.56)continue'),'robe shorter split');
assert(danger.includes('v1456 NPC readable face + boots'),'npc face/boots');
assert(danger.includes("ellipse(sd*W*.18,-H*.024,W*.16,H*.040"),'npc boots');
assert(danger.includes('n.b.acc,28,true)'),'npc label 28');
assert(danger.includes("'#ffe9a8',27,true) /* v1456 sky"),'sky label 27');
assert(danger.includes("'#ffe9a8',27,true); /* v1456 interior"),'interior label 27');
assert(!danger.includes('n.b.acc,19,true)'),'tiny npc label gone');
const ctx={console,performance,Image:class{constructor(){this.complete=false}},
 document:{createElement:()=>({getContext:()=>({})})},window:{},
 hero:{x:0,y:0,dir:1,phase:0,actionT:0,moving:false},
 S:{race1257:'ice',race:'ice',cls:'gunner',custom1257:{},sourcePack:{equipped:{}},regionGear:{equipped:{}}},
 scene:'in',drawHero:()=>true,x:{save(){},restore(){}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(anim,ctx);
assert(ctx.__anim1429.frontFace1456&&ctx.__anim1429.deepArmour1456);
assert(index.includes('etranom-v1456')&&index.includes('anim-skill-item-v1429.js?v=1456')&&index.includes('danger-separate-v1161.js?v=1456'));
assert(main.includes("BUILD='2026-12-26-etranom-v1456'"));
console.log('front-face-solid-npc-v1456 PASS');
