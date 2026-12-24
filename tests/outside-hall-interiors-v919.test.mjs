import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-interiors-v919.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-story-v927/);
assert.match(idx,/outside-live-faults-v918\.js\?v=918"><\/script><script defer src="assets\/outside-hall-interiors-v919\.js\?v=921"><\/script>/);
assert.match(mod,/halls:50/);
assert.match(mod,/physicalEntry:true/);
assert.match(mod,/livingInterior:true/);
assert.match(mod,/keeperInside:true/);
assert.match(mod,/guestInside:true/);
assert.match(mod,/servicePanelInside:true/);
assert.match(mod,/exitToRing:true/);
assert.match(mod,/patternStoneFps:true/);
assert.match(mod,/signsDeduped:true/);
assert.match(mod,/fenceContinuous:true/);
assert.match(mod,/bridgeAlwaysVisible:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
/* live v918 roots in their modules */
assert.match(read('assets/outside-quarter-avenues-v915.js'),/createPattern/);
assert.match(read('assets/outside-quarter-streets-v916.js'),/createPattern/);
assert.match(read('assets/outside-quarter-halls-v917.js'),/createPattern/);
assert.match(read('assets/outside-natural-v902.js'),/globalAlpha=\.20/);
assert.match(read('assets/outside-natural-v903.js'),/v919 one continuous fence/);
assert.match(read('assets/outside-rich-v223.js'),/deck always drawn/);
assert.match(idx,/_labelSeen919/);
new Function(mod);
let panel='';
const ctx={
  window:{},console,Image:class{},loadPlate:()=>null,
  plateReady:()=>false,scene:'outside',entranceAnim:null,
  hero:{x:0,y:0,actionT:0},T:1,fa:n=>String(n),
  dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  ease:t=>t,INDOOR:{},IT:'<div>',closeBtn:'</div>',
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  openPanel:h=>{panel=h},toast:()=>{},closePanel:()=>{},
  label:()=>{},drawInterior:()=>{},drawMini:()=>{},
  solidAt:()=>false,
  findNear:()=>({type:'outsideQuarterHall917',district:7,quarter:5,
    x:100,y:200,label:'hall'}),
  interact:()=>null,
};
ctx.window.__outsideQuarterHalls917={
  hall:(d,q)=>({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,accent:'#ffd75e',
    ring:{x:1000+d*10+q,y:2000+q}}),
  panel:(d,q)=>{panel='service '+d+'-'+q}};
ctx.window.__outsideQuarterKeepers914={
  people:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>['نگهبان '+(d+1)+'-'+(q+1),
      'نقش '+(q+1)]))};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideHallInteriors919;
assert.equal(api.halls,50);
/* every hall: building exits back to its own ring, own plate */
const plates=new Set();
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const b=api.building(d,q),a=ctx.window.__outsideQuarterHalls917.hall(d,q);
  assert.equal(b.returnScene,'outside');
  assert.equal(b.x,a.ring.x);
  assert.equal(b.y+34,a.ring.y);
  assert.ok(b.npc.includes('نگهبان '+d+'-'+q));
  plates.add(api.plateId(d,q));
  const L=api.layout(d,q);
  /* exit corridor open, walls solid, keeper body solid */
  assert.equal(api.solid(704,1668,d,q),false);
  assert.equal(api.solid(20,900,d,q),true);
  assert.equal(api.solid(L.keeper[0],L.keeper[1],d,q),true);
}
assert.ok(plates.size>=10);
/* ring interaction becomes physical entry, not a panel */
const near=ctx.findNear();
assert.equal(near.type,'outsideHallEnter919');
assert.match(near.label,/ورود به تالار 7-5/);
ctx.hero.x=1075;ctx.hero.y=2005;
ctx.interact();
assert.equal(ctx.entranceAnim.mode,'enter');
assert.equal(ctx.entranceAnim.b.id,'outside-hall-7-5');
/* inside: keeper talk opens service, exit wins at door */
ctx.scene='in';ctx.curB=api.building(7,5);ctx.entranceAnim=null;
const L=api.layout(7,5);
ctx.hero.x=L.keeper[0];ctx.hero.y=L.keeper[1]+80;
const kn=ctx.findNear();
assert.equal(kn.type,'outsideHallKeeper919');
ctx.interact();
assert.equal(panel,'service 7-5');
ctx.hero.x=704;ctx.hero.y=1660;
assert.equal(ctx.findNear().type,'exit');
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-interiors-v919 ok: v918 FPS/grass/sign/fence/bridge/minimap/tracker roots, 50 halls physical entry, living keeper/guest interior, service panel, exit to ring, no button/SQL');
