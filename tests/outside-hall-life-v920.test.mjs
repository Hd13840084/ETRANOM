import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-life-v920.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-music-v926/);
assert.match(idx,/outside-hall-interiors-v919\.js\?v=921"><\/script><script defer src="assets\/outside-hall-life-v920\.js\?v=921"><\/script>/);
assert.match(mod,/stations:150/);
assert.match(mod,/secondResident:true/);
assert.match(mod,/depthEntities:true/);
assert.match(mod,/footprintCollision:true/);
assert.match(mod,/exitCorridorOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
let panel='';
const ctx={
  window:{},console,scene:'in',entranceAnim:null,T:1,
  curB:{outsideHall919:true,district:7,quarter:5,name:'تالار 7-5'},
  hero:{x:704,y:1668,actionT:0},near:null,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),ease:t=>t,
  IT:'<div>',closeBtn:'</div>',
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  outsidePlots:[{district:7,plot:81,house_type:3},
    {district:7,plot:82,house_type:0}],
  myPlot:()=>({district:8,plot:95}),
  openPanel:h=>{panel=h},label:()=>{},
  drawInterior:()=>{},drawMini:()=>{},
  solidAt:()=>false,
  findNear:()=>({type:'exit',tx:704,ty:1628,label:'exit'}),
  interact:()=>null,
};
ctx.window.__outsideQuarterHalls917={
  hall:(d,q)=>({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,ring:{x:1000,y:2000}})};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideHallLife920;
assert.equal(api.halls,50);
assert.equal(api.stations,150);
/* every hall: 3 stations, exit corridor open, station solid */
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const ss=api.stationsFor(d,q);
  assert.equal(ss.length,3);
  assert.equal(new Set(ss.map(s=>s.id)).size,3);
  for(const s of ss)assert.equal(api.solid(s.x,s.y,d,q),true);
  assert.equal(api.solid(704,1668,d,q),false);
  assert.ok(api.resident(d,q).name.length>0);
}
/* station interaction opens its own real panel */
ctx.hero.x=245;ctx.hero.y=1400;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallStation920');
assert.equal(near.station,'registry');
ctx.interact();
assert.match(panel,/ثبت قطعه‌های محله/);
assert.match(panel,/گرفته‌شده/);
/* resident interaction talks */
const rp=api.residentPos(7,5);
ctx.hero.x=rp.x;ctx.hero.y=rp.y+70;
const rn=ctx.findNear();
assert.equal(rn.type,'outsideHallResident920');
ctx.interact();
assert.match(panel,/همسایه تازه/);
/* exit still wins at the door */
ctx.hero.x=704;ctx.hero.y=1660;
assert.equal(ctx.findNear().type,'exit');
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-life-v920 ok: 50 halls x 3 physical service stations + second resident, depth/footprint, real panels, exit open, no button/SQL');
