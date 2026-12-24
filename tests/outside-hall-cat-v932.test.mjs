import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-cat-v932.js');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-hall-well-v931\.js\?v=933"><\/script><script defer src="assets\/outside-hall-cat-v932\.js\?v=933"><\/script>/);
assert.match(mod,/cats:50/);
assert.match(mod,/livingCat:true/);
assert.match(mod,/exitCorridorOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
let panel='';
const halls=[];
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
  halls.push({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,accent:'#ffd75e'});
const ctx={
  window:{},console,scene:'in',entranceAnim:null,T:2,
  curB:{outsideHall919:true,district:7,quarter:5},
  hero:{x:0,y:0,actionT:0},near:null,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  ease:t=>t*t*(3-2*t),IT:'<div>',closeBtn:'</div>',
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  outsidePlots:[{district:7,plot:81,house_type:3},
    {district:7,plot:82,house_type:0}],
  myPlot:()=>({district:8,plot:95}),
  openPanel:h=>{panel=h},label:()=>{},
  solidAt:()=>false,findNear:()=>null,interact:()=>null,
  drawMini:()=>{},document:{getElementById:()=>null},
};
ctx.window.__outsideQuarterHalls917={
  halls,hall:(d,q)=>halls[(d-1)*5+q-1]};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideHallCat932;
assert.equal(api.halls,50);
assert.equal(api.cats,50);
assert.equal(api.cushions,50);
assert.equal(api.bowls,50);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const c=api.cat(d,q),p=api.catPos(d,q);
  assert.ok(c.name.length>1);
  assert.ok(p.x>=500&&p.x<=800&&p.y>1035&&p.y<1065);
  assert.equal(api.solid(p.x,p.y,d,q),true);
  assert.equal(api.solid(c.cushion.x,c.cushion.y,d,q),true);
  assert.equal(api.solid(c.bowl.x,c.bowl.y,d,q),true);
  assert.equal(api.solid(704,1668,d,q),false);
  assert.equal(api.solid(704,1455,d,q),false);
}
const p=api.catPos(7,5);
ctx.hero.x=p.x;ctx.hero.y=p.y+60;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallCat932');
ctx.interact();
assert.match(panel,/گربهٔ تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/جای خواب و ظرف غذا/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-cat-v932 ok: 50 living hall cats, cushion/bowl, corridor open, no button/SQL');
