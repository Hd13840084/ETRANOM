import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-gathering-story-v927.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-craft-v928/);
assert.match(idx,/outside-hall-gathering-music-v926\.js\?v=926"><\/script><script defer src="assets\/outside-hall-gathering-story-v927\.js\?v=927"><\/script>/);
assert.match(mod,/storytellers:50/);
assert.match(mod,/storyRugs:50/);
assert.match(mod,/animatedSway:true/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/pathsAroundRugOpen:true/);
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
const api=ctx.window.__outsideHallGathering927;
assert.equal(api.halls,50);
assert.equal(api.storytellers,50);
assert.equal(api.storyRugs,50);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const storyteller=api.storyteller(d,q),rug=api.rug(d,q);
  assert.equal(api.solid(storyteller.x,storyteller.y,d,q),true);
  assert.ok(a.ring.x-storyteller.x>=90);
  assert.ok(storyteller.y-a.baseY>=200&&storyteller.y-a.baseY<=245);
  assert.ok(storyteller.name.length>0);
  assert.equal(api.solid(rug.x,rug.y,d,q),true);
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+78,d,q),false);
  assert.equal(api.solid(a.ring.x-64,a.baseY+222,d,q),false);
  assert.equal(api.solid(a.ring.x-112,a.baseY+286,d,q),false);
  assert.equal(api.solid(a.ring.x-190,a.baseY+232,d,q),false);
}
/* storyteller interaction opens its own real panel */
const m=api.storyteller(7,5);
ctx.hero.x=m.x;ctx.hero.y=m.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallGathering927');
ctx.interact();
assert.match(panel,/حلقه گردهمایی تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/نوازنده روبه‌روی من/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-gathering-story-v927 ok: 50 hall gatherings x animated storyteller + identity story rug, corridor/paths open, no button/SQL');
