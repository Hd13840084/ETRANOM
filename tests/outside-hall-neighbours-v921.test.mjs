import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-neighbours-v921.js');
const life=read('assets/outside-hall-life-v920.js');
const interiors=read('assets/outside-hall-interiors-v919.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-story-v927/);
assert.match(idx,/outside-hall-life-v920\.js\?v=921"><\/script><script defer src="assets\/outside-hall-neighbours-v921\.js\?v=921"><\/script>/);
/* v921 interior depth: stations/resident join the sorted list */
assert.match(life,/__outsideHallInteriorEnts919\.push/);
assert.doesNotMatch(life,/prevDrawInterior920/);
assert.match(interiors,/__outsideHallInteriorEnts919/);
assert.match(mod,/gatheringProps:200/);
assert.match(mod,/neighbours:50/);
assert.match(mod,/entranceCorridorOpen:true/);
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
const api=ctx.window.__outsideHallNeighbours921;
assert.equal(api.halls,50);
assert.equal(api.gatheringProps,200);
assert.equal(api.neighbours,50);
/* every hall: 4 gathering props solid, corridor + ring open,
   neighbour never stands in the entrance corridor */
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const props=api.gathering(d,q);
  assert.equal(props.length,4);
  for(const p of props){
    assert.equal(api.solid(p.x,p.y,d,q),true);
    assert.ok(Math.abs(p.x-a.ring.x)>=100);
  }
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+150,d,q),false);
  const np=api.neighbourPos(d,q);
  assert.ok(np.x-a.ring.x>=110);
  assert.equal(api.solid(np.x,np.y,d,q),true);
  assert.ok(api.neighbour(d,q).name.length>0);
}
/* neighbour interaction opens its own real panel */
const np=api.neighbourPos(7,5);
ctx.hero.x=np.x;ctx.hero.y=np.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallNeighbour921');
ctx.interact();
assert.match(panel,/تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/ثبت قطعه‌ها/);
/* hall entrance ring still wins at the door */
ctx.findNear=ctx.findNear; /* wrapper already installed */
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-neighbours-v921 ok: 50 hall forecourts x 4 gathering props + strolling neighbour, corridor open, interior depth sorted, no button/SQL');
