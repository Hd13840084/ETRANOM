import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-notice-v930.js');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v929\.js\?v=933"><\/script><script defer src="assets\/outside-hall-notice-v930\.js\?v=930"><\/script>/);
assert.match(mod,/noticeBoards:50/);
assert.match(mod,/dailySchedule:true/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/pathsAroundBoardOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
let panel='';
const halls=[];
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
  halls.push({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,x:d*4000+q*100,baseY:q*1760,
    w:300,dir:q%2?1:-1,
    ring:{x:d*4000+q*100,y:q*1760+47},accent:'#ffd75e'});
const ctx={
  window:{},console,scene:'outside',entranceAnim:null,T:1,
  hero:{x:0,y:0,actionT:0},near:null,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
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
const api=ctx.window.__outsideHallNotice930;
assert.equal(api.halls,50);
assert.equal(api.noticeBoards,50);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1],s=api.board(d,q);
  assert.equal(api.solid(s.x,s.y,d,q),true);
  assert.ok(Math.abs(s.x-a.x)>=250);
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+138,d,q),false);
  assert.equal(api.solid(s.x,s.y+70,d,q),false);
  assert.equal(api.solid(s.x+90,s.y,d,q),false);
}
const s=api.board(7,5);
ctx.hero.x=s.x;ctx.hero.y=s.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallNotice930');
ctx.interact();
assert.match(panel,/تابلوی اعلان تالار 7-5/);
assert.match(panel,/برنامه امروز گردهمایی/);
assert.match(panel,/گرفته‌شده/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-notice-v930 ok: 50 hall notice boards, daily schedule, corridor/paths open, no button/SQL');
