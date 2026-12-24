import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-quarter-halls-v917.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v993/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=989/);
assert.match(idx,/outside-quarter-streets-v916\.js\?v=952"><\/script><script defer src="assets\/outside-quarter-halls-v917\.js\?v=989"><\/script>/);
assert.match(mod,/serviceHalls:50/);
assert.match(mod,/hallEntities:200/);
assert.match(mod,/actualBuildingPieces:true/);
assert.match(mod,/ash-city-ground-masterpiece-v792\.webp/);
assert.match(mod,/categorizedLikeDangerRegions:true/);
assert.match(mod,/depthEntities:true/);
assert.match(mod,/footprintCollision:true/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/forecourtOpen:true/);
assert.match(mod,/avenueCentreOpen:true/);
assert.match(mod,/laneOpen:true/);
assert.match(mod,/plotGatesOpen:true/);
assert.match(mod,/behindHallOpen:true/);
assert.match(mod,/hallPanel:true/);
assert.match(mod,/nearOnlyDraw:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
/* functional geometry: 10 districts x 5 quarters, one hall on
   each quarter avenue between heart and entrance, in the open
   lane band (never through a plot), ring on the forecourt */
let panel='';
const ctx={
  window:{},console,Image:class{},loadPlate:()=>null,
  plateReady:()=>false,scene:'outside',entranceAnim:false,
  hero:{x:2030,y:700,actionT:0},OUT_W:20480,OUT_H:20000,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
    w:4096,h:10000}),
  plotPos:(d,p)=>{const r=ctx.districtRect(d);
    return{x:r.x+320+((p-1)%10)*380,
      y:r.y+700+Math.floor((p-1)/10)*880}},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  outsidePlots:[],myPlot:()=>null,IT:'<div>',closeBtn:'</div>',
  openPanel:h=>{panel=h},label:()=>{},drawEnvSpriteAt:()=>{},
  solidAt:()=>false,findNear:()=>null,interact:()=>null,
};
ctx.window.__outsideDistrictQuarters912={
  names:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>'محله '+(d+1)+'-'+(q+1))),
  entrance:(d,q)=>({x:ctx.districtRect(d).x+2030,
    y:ctx.districtRect(d).y+1140+(q-1)*1760})};
ctx.window.__outsideQuarterHearts913={
  heart:(d,q)=>({x:ctx.districtRect(d).x+(q%2?760:3336),
    y:ctx.districtRect(d).y+1140+(q-1)*1760}),
  content:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>'خدمت '+(d+1)+'-'+(q+1)))};
ctx.window.__outsideQuarterKeepers914={
  people:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>['نگهبان '+(d+1)+'-'+(q+1),
      'نقش '+(q+1)]))};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideQuarterHalls917;
assert.equal(api.halls.length,50);
assert.equal(new Set(api.halls.map(a=>a.name)).size,50);
assert.equal(new Set(api.halls.map(a=>a.service)).size,50);
for(const a of api.halls){
  const r=ctx.districtRect(a.district);
  /* between heart and quarter entrance on the avenue */
  assert.ok(Math.abs(a.x-a.heart.x)<=900); /* v988 native hall shifted only to keep avenue open */
  assert.ok(a.x>r.x+300&&a.x<r.x+3796);
  /* lane band between the quarter's two plot rows:
     fences end heart.y-290 / start heart.y+290 */
  assert.equal(a.baseY,a.heart.y+205);
  assert.ok(a.ring.y<a.heart.y+290);
  assert.ok(a.h<=760) /* v988 exact native city/settlement scale */;
  assert.equal(api.props(a.district,a.quarter).length,4);
  /* drawn body front band solid, entrance corridor open,
     behind-hall avenue path open, forecourt open */
  assert.equal(ctx.solidAt(a.x-a.w*.3,a.baseY-30),true);
  assert.equal(ctx.solidAt(a.ring.x,a.baseY-10),false);
  assert.equal(ctx.solidAt(a.x,a.heart.y),false);
  assert.equal(ctx.solidAt(a.ring.x,a.ring.y),false);
}
/* five distinct building pieces inside every district */
for(let d=1;d<=10;d++){
  const specs=api.halls.filter(a=>a.district===d)
    .map(a=>a.spec[0]+a.spec[1].join(','));
  assert.equal(new Set(specs).size,5);
}
/* entrance ring interaction opens the hall panel, no button */
const a0=api.hall(1,1);
ctx.hero.x=a0.ring.x;ctx.hero.y=a0.ring.y;
const near=ctx.findNear();
assert.equal(near.type,'outsideQuarterHall917');
ctx.interact();
assert.match(panel,/تالار محله 1-1/);
assert.match(panel,/خدمت 1-1/);
assert.match(panel,/زمین‌های فعال این محله/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-quarter-halls-v917 ok: 50 service halls, actual building pieces, forecourt/ring, 200 yard entities, body collision, corridor/avenue/gates open, panel, no button/SQL');
