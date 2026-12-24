import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-workshop-v891.js','utf8');
const house=fs.readFileSync('assets/house-build-v253.js','utf8');
const rich=fs.readFileSync('assets/outside-rich-v223.js','utf8');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert(html.includes('outside-workshop-v891'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(house.includes('[1,2,3,4,5].map(stage=>'));
assert(house.includes('function drawConstruction253()'));
assert(!house.includes('const _drawHero253=drawHero'));
assert(rich.includes('construction depth entity'));
assert(rich.includes('building891'));
assert(env.includes('carpenter/architect workshop clear'));
let panel='',plans=0;
const sandbox={console,Image:class{},OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:19400,actionT:0},npcs:[],near:null,
 S:{plot:{district:8,plot:99,type:0},
   houseBuild:{district:8,plot:99,type:0,stage:5,delivered:{},complete:true}},
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
 IT:'<div class="item">',closeBtn:'<button>بستن</button>',
 fa:n=>String(n),hash:(a,b)=>((a*31+b)%100)/100,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 loadPlate:()=>({}),plateReady:()=>false,
 myPlot:()=>sandbox.S.plot,
 houseBuildState253:()=>sandbox.S.houseBuild,
 houseStageName253:s=>'مرحله نام '+s,
 houseMatsText253:(t,s)=>'مواد خانه '+t+' مرحله '+s,
 openPanel:h=>{panel=h},label:()=>{},
 placeNpcs:()=>sandbox.npcs,
 npcPanel:()=>{panel='generic'},
 showCarpenter:()=>{plans++;panel='plans'},
 drawOutside:()=>{},findNear:()=>null,interact:()=>{},
 solidAt:()=>false};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__outsideWorkshop891.physical,true);
assert.equal(sandbox.npcs.length,2);
assert.equal(sandbox.npcs[0].b.id,'outside-carpenter');
assert.equal(sandbox.npcs[1].b.id,'outside-architect');
sandbox.showCarpenter(8,99);
assert.equal(plans,0,'plan list not at plot');
assert(panel.includes('شرق دروازه برگشت'));
sandbox.hero.x=11060;sandbox.hero.y=19025;
sandbox.npcPanel(sandbox.npcs[0].b);
assert.equal(plans,1,'plan list at physical carpenter');
sandbox.S.houseBuild={district:8,plot:99,type:4,stage:2,
 delivered:{},complete:false};
sandbox.npcPanel(sandbox.npcs[1].b);
for(let stage=1;stage<=5;stage++)
  assert(panel.includes('مواد خانه 4 مرحله '+stage));
assert(panel.includes('تحویل مواد و ساخت مرحله فقط روی قطعه'));
sandbox.hero.x=sandbox.npcs[0].x;sandbox.hero.y=sandbox.npcs[0].y;
assert.equal(sandbox.findNear().b.id,'outside-carpenter');
assert.equal(sandbox.solidAt(11060-180,18920-50),true,'workshop front solid');
assert.equal(sandbox.solidAt(11060,18920-50),false,'workshop entrance open');
assert.equal(sandbox.solidAt(11060,18920-300),false,'behind workshop open');
console.log('outside-workshop-v891 ok: physical carpenter/architect, plan only at workshop, five stage materials, depth/collision, no extra button');
