import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-gathering-music-v926.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-story-v927/);
assert.match(idx,/outside-hall-gathering-north-v925\.js\?v=925"><\/script><script defer src="assets\/outside-hall-gathering-music-v926\.js\?v=926"><\/script>/);
assert.match(mod,/musicians:50/);
assert.match(mod,/instrumentStands:50/);
assert.match(mod,/animatedSway:true/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/pathsAroundStandOpen:true/);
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
const api=ctx.window.__outsideHallGathering926;
assert.equal(api.halls,50);
assert.equal(api.musicians,50);
assert.equal(api.instrumentStands,50);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const musician=api.musician(d,q),stand=api.stand(d,q);
  assert.equal(api.solid(musician.x,musician.y,d,q),true);
  assert.ok(musician.x-a.ring.x>=90);
  assert.ok(musician.y-a.baseY>=60&&musician.y-a.baseY<=100);
  assert.ok(musician.name.length>0);
  assert.equal(api.solid(stand.x,stand.y,d,q),true);
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x+64,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x+104,a.baseY+132,d,q),false);
  assert.equal(api.solid(a.ring.x+190,a.baseY+88,d,q),false);
}
/* musician interaction opens its own real panel */
const m=api.musician(7,5);
ctx.hero.x=m.x;ctx.hero.y=m.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallGathering926');
ctx.interact();
assert.match(panel,/حلقه گردهمایی تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/میزبان شمالی/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-gathering-music-v926 ok: 50 hall gatherings x animated musician + identity instrument stand, corridor/paths open, no button/SQL');
