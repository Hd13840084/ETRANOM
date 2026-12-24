import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-gardens-v901.js','utf8');
const mini=fs.readFileSync('assets/outside-render-root-v900.js','utf8');
assert(html.includes('outside-gardens-v901'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(html.includes('2026-12-24-outside-hall-gathering-north-v925'));
assert(html.includes('outside garden blessing sanitized both restore paths'));
assert(html.includes('outsideGardenDerived901'));
assert((html.match(/outsideGarden901:null/g)||[]).length>=2,
  'default and fresh hero state');
assert(mini.includes('seasonal garden'),'minimap garden dot');
let panel='',toastMsg='';
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000,actionT:0},entranceAnim:false,battle:null,
 S:{lv:2,outsideGarden901:null},
 outsidePlots:[{district:3,plot:1,house_type:2},
   {district:3,plot:2,house_type:0}],
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 IT:'<div>',closeBtn:'</div>',fa:n=>String(n),
 openPanel:h=>{panel=h},tehranDay:()=>13,myPlot:()=>null,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
   w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,
     y:r.y+700+Math.floor((p-1)/10)*880}},
 drawEnvSpriteAt:()=>true,solidAt:()=>false,
 findNear:()=>sandbox._prevNear||null,
 interact:()=>{sandbox._prevInteract=(sandbox._prevInteract||0)+1},
 toast:m=>{toastMsg=m},hud:()=>{},save:()=>{},beep:()=>{}};
sandbox.window=sandbox;
sandbox.__outsideCommons898={centre:d=>{
  const r=sandbox.districtRect(d);return{x:r.x+2030,y:r.y+4660}}};
vm.createContext(sandbox);vm.runInContext(js,sandbox);
const W=sandbox.__outsideGardens901;
assert.equal(W.districts,10);assert.equal(W.physicalGardens,10);
assert.equal(W.blessings,3);assert.equal(W.dailyBlessing,true);
assert.equal(W.heroStats,true);assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);
const detail=W.detail();
assert.equal(detail.length,40,'10 gardens x4 separate entities');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
assert(W.near(10240,10000,1500).length<detail.length,
  'spatial grid culls detail');
const c3=sandbox.__outsideCommons898.centre(3);
assert.equal(sandbox.solidAt(c3.x-105,c3.y-35),true,
  'garden shrine footprint solid');
assert.equal(sandbox.solidAt(c3.x-105,c3.y-112),true,
  'garden lantern footprint solid');
assert.equal(sandbox.solidAt(c3.x-165,c3.y+35),false,
  'soft flower open');
assert.equal(sandbox.solidAt(c3.x,c3.y),false,'common centre open');
assert.equal(sandbox.solidAt(c3.x+105,c3.y-35),false,
  'errand post side not blocked by garden');
assert.equal(sandbox.solidAt(c3.x,c3.y-300),false,'lane open');
/* garden wins over common board, npc/errand/stood-at plot win */
sandbox.hero.x=c3.x-105;sandbox.hero.y=c3.y-35;
sandbox._prevNear={type:'outsideCommon898',district:3,x:c3.x,y:c3.y};
let near=sandbox.findNear();
assert.equal(near.type,'outsideGarden901');
assert(near.label.includes('باغ'));
sandbox._prevNear={type:'npc',x:c3.x,y:c3.y};
assert.equal(sandbox.findNear().type,'npc','npc wins');
sandbox._prevNear={type:'outsideErrandPost899',district:3,
  x:c3.x+105,y:c3.y-35};
assert.equal(sandbox.findNear().type,'outsideErrandPost899',
  'errand post wins');
sandbox._prevNear={type:'plot',x:c3.x-90,y:c3.y};
assert.equal(sandbox.findNear().type,'plot','stood-at plot wins');
sandbox._prevNear={type:'outsideCommon898',district:3,x:c3.x,y:c3.y};
/* panel truth, daily choice, heroStats, no double choice */
sandbox.interact();
assert(panel.includes('باغ تپه و معدن'),'district garden identity');
assert(panel.includes('فصل امروز'),'Tehran-day season');
assert(panel.includes('2 از ۱۰۰'),'occupancy truth');
assert(panel.includes('برکت ریشه باغ'),'blessing choices');
sandbox.chooseOutsideGarden901(3,'root');
assert.equal(W.state().id,'root');
let derived=sandbox.outsideGardenDerived901();
assert.equal(derived.physDef,1);assert.equal(derived.magDef,1);
assert.equal(derived.maxHp,25);
sandbox.chooseOutsideGarden901(10,'ember');
assert.equal(W.state().district,3,'one blessing per Tehran day');
assert(panel.includes('برکت امروزت'),'active blessing shown');
/* invalid and stale state sanitized */
sandbox.S.outsideGarden901={day:12,district:10,id:'ember'};
assert.equal(W.state(),null,'yesterday blessing expires');
assert.equal(sandbox.outsideGardenDerived901().physAtk,0);
sandbox.S.outsideGarden901={day:13,district:99,id:'ember'};
assert.equal(W.state(),null,'forged district sanitized');
sandbox.S.outsideGarden901={day:13,district:10,id:'ember'};
derived=sandbox.outsideGardenDerived901();
assert.equal(derived.physAtk,4);assert.equal(derived.crit,1,
  'district 10 ember strength');
/* depth entities near hero only */
sandbox.hero.x=c3.x;sandbox.hero.y=c3.y;
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<40,
  'near-only depth entities');
console.log('outside-gardens-v901 ok: 10 physical seasonal gardens, daily ember/root/echo blessing in heroStats, occupancy/directions panel, depth/footprint, spatial grid FPS, minimap garden, no extra button/SQL');
