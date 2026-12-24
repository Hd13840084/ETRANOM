import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-quarter-streets-v916.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-south-v923/);
assert.match(idx,/outside-quarter-streets-v916\.js\?v=916/);
assert.match(idx,/outside-quarter-avenues-v915\.js\?v=915"><\/script><script defer src="assets\/outside-quarter-streets-v916\.js\?v=916"><\/script>/);
assert.match(mod,/residentialStreets:100/);
assert.match(mod,/junctionPlazas:100/);
assert.match(mod,/streetSigns:100/);
assert.match(mod,/streetEntities:500/);
assert.match(mod,/actualCityStone:true/);
assert.match(mod,/ash-city-ground-masterpiece-v792\.webp/);
assert.match(mod,/categorizedLikeDangerRegions:true/);
assert.match(mod,/depthEntities:true/);
assert.match(mod,/footprintCollision:true/);
assert.match(mod,/streetCentreOpen:true/);
assert.match(mod,/crossingsOpen:true/);
assert.match(mod,/plotGatesOpen:true/);
assert.match(mod,/streetPanel:true/);
assert.match(mod,/nearOnlyDraw:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
/* functional geometry: 10 districts x 5 quarters x 2 streets,
   each serving exactly its own 10-plot row, signs on boulevard */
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
    y:ctx.districtRect(d).y+1140+(q-1)*1760})};
ctx.window.__outsideDistricts911={identity:Array.from(
  {length:10},()=>['','','','','','','',
    ['oak','flower','stone','grass']])};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideQuarterStreets916;
assert.equal(api.streets.length,100);
assert.equal(new Set(api.streets.map(s=>s.name)).size,100);
for(const s of api.streets){
  assert.equal(s.plotHi-s.plotLo,9);
  assert.equal(s.sign.x,ctx.districtRect(s.district).x+2030);
  const rowY=ctx.plotPos(s.district,s.plotLo).y;
  assert.equal(s.y,rowY+(s.north?-440:440)); /* border lane, never through plots */
  assert.equal(api.props(s.district,s.quarter,s.side).length,5);
}
/* sign interaction opens the street panel, no extra button */
const s0=api.street(1,1,-1);
ctx.hero.x=s0.sign.x;ctx.hero.y=s0.sign.y;
const near=ctx.findNear();
assert.equal(near.type,'outsideQuarterStreet916');
ctx.interact();
assert.match(panel,/خیابان شمالی/);
assert.match(panel,/قطعه‌های 1 تا 10/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-quarter-streets-v916 ok: 100 named streets, 100 junction plazas/signs, 500 entities, actual city stone, centre/gates open, panel, no button/SQL');
