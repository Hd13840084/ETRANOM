import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-gathering-north-v925.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-craft-v928/);
assert.match(idx,/outside-hall-gathering-east-v924\.js\?v=924"><\/script><script defer src="assets\/outside-hall-gathering-north-v925\.js\?v=925"><\/script>/);
assert.match(mod,/northHosts:50/);
assert.match(mod,/gatheringLanterns:100/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/pathsAroundLanternsOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
let panel='';
const halls=[];
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
  halls.push({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,x:d*4000+q*100,baseY:q*1760,
    ring:{x:d*4000+q*100,y:q*1760+47},accent:'#ffd75e'});
const ctx={
  window:{},console,scene:'outside',entranceAnim:null,T:1,
  hero:{x:0,y:0,actionT:0},near:null,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),ease:t=>t,
  IT:'<div>',closeBtn:'</div>',OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  districtRect:d=>({x:((d-1)%5)*4096,y:d<=5?0:10000}),
  outsidePlots:[{district:7,plot:81,house_type:3},
    {district:7,plot:82,house_type:0}],
  myPlot:()=>({district:8,plot:95}),
  openPanel:h=>{panel=h},label:()=>{},
  solidAt:()=>false,findNear:()=>null,interact:()=>null,
};
ctx.window.__outsideQuarterHalls917={
  halls,hall:(d,q)=>halls[(d-1)*5+q-1]};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideHallGathering925;
assert.equal(api.halls,50);
assert.equal(api.northHosts,50);
assert.equal(api.gatheringLanterns,100);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const host=api.host(d,q),lanterns=api.lanterns(d,q);
  assert.equal(api.solid(host.x,host.y,d,q),true);
  assert.ok(Math.abs(host.x-a.ring.x)>=100);
  assert.ok(host.y-a.baseY>=60&&host.y-a.baseY<=100);
  assert.ok(host.name.length>0);
  assert.equal(lanterns.length,2);
  for(const l of lanterns)assert.equal(api.solid(l.x,l.y,d,q),true);
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x-146,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x+116,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x+220,a.baseY+78,d,q),false);
}
/* north host interaction opens its own real panel */
const h=api.host(7,5);
ctx.hero.x=h.x;ctx.hero.y=h.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallGathering925');
ctx.interact();
assert.match(panel,/حلقه گردهمایی تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/ثبت قطعه‌ها/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-gathering-north-v925 ok: 50 hall gatherings x north host + identity lanterns, corridor/paths open, no button/SQL');
