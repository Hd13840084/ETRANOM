import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v1000/);
assert.match(idx,/outside-city-detail-v946\.js\?v=996/);
const src=read('assets/outside-city-detail-v946.js');
assert.match(src,/decorativeBuildings:100/);
assert.match(src,/neighbours:100/);
assert.match(src,/nearPriorityCap:28/);
assert.match(src,/extraButton:false/);
assert.match(src,/newSql:false/);
assert.match(src,/richCityV291Applied:false/);

/* functional load with the same globals the game provides */
const drawn={building:0,npc:0,env:0,label:0};
let panel='';
const sandbox={
  console,Math,Date,window:{__depthExtra852:()=>[]},
  scene:'outside',T:12,perfScale:1,entranceAnim:null,near:null,
  hero:{x:0,y:0,actionT:0},
  OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  outsidePlots:[],IT:'<div>',closeBtn:'<button>بستن</button>',
  SETTLE_ROW:{},
  fa:n=>String(n),
  hash:(a,b)=>((Math.sin(a*127.1+b*311.7)*43758.5453)%1+1)%1,
  dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
  districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
    w:4096,h:10000}),
  plotPos:(d,p)=>{const r=sandbox.districtRect(d);
    return{x:r.x+320+((p-1)%10)*380,
      y:r.y+700+Math.floor((p-1)/10)*880}},
  outInWater:(px,py)=>{
    const d=Math.min(5,Math.max(1,Math.floor(px/4096)+1))+
      (py<10000?0:5),r=sandbox.districtRect(d);
    if(d===1)return((px-(r.x+2048))/1500)**2+
      ((py-(r.y+1140))/240)**2<1;
    if(d===7)return Math.abs(py-(r.y+1140))<150;
    return false;
  },
  npcState:n=>({x:n.home,y:n.homeY,dir:n.dir,mode:'idle'}),
  solidAt:()=>false,
  findNear:()=>null,
  interact:()=>'prev',
  drawNpc:()=>{drawn.npc++},
  drawEnvSpriteAt:()=>{drawn.env++;return true},
  drawRealPiece866:()=>{drawn.building++;return true},
  plateReady:()=>true,
  label:()=>{drawn.label++},
  openPanel:h=>{panel=h},
  myPlot:()=>null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},fillStyle:'',strokeStyle:'',lineWidth:1},
  outGatePlate859:{},outLandmarkPlates865:{grain:{},iron:{}},
  outRealPlates866:{root:{}},
};
sandbox.window.__outsideQuarterHearts913={
  heart:(d,q)=>{const r=sandbox.districtRect(d);
    return{x:r.x+(q%2?760:3336),y:r.y+1140+(q-1)*1760}}};
sandbox.window.__outsideDistrictQuarters912={
  names:Array.from({length:10},()=>Array.from({length:5},
    (_,q)=>'محله '+(q+1)))};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);
const api=sandbox.window.__outsideCityDetail946;
assert.equal(api.quarters,50);
assert.equal(api.decorativeBuildings,100);
assert.equal(api.neighbours,100);
assert.equal(api.courtProps,400);
assert.ok(api.gardenProps>900,'many ordered garden details');
assert.equal(api.quarters946.length,50);
for(const q of api.quarters946){
  assert.equal(q.buildings.length,2);
  assert.equal(q.neighbours.length,2);
  assert.equal(q.courts.length,8);
  for(const b of q.buildings){
    assert.ok(b.w>=200&&b.w<=800&&b.h>=200&&b.h<=760,'exact native city/settlement scale v988');
    assert.ok(!sandbox.outInWater(b.x,b.baseY),
      'decorative building never in water');
  }
  for(const p of q.garden)
    assert.ok(!sandbox.outInWater(p.x,p.y),
      'garden detail never in water');
}
/* near set is priority-capped, buildings and NPCs survive */
const q7=api.quarters946[(7-1)*5+0];
sandbox.hero.x=q7.buildings[0].x;
sandbox.hero.y=q7.buildings[0].baseY+120;
const ents=sandbox.window.__depthExtra852();
assert.ok(ents.length<=44,'near detail cap, rich not crowded');
for(const e of ents)e.f();
assert.ok(drawn.building>=1,'real decorative building drawn');
assert.ok(drawn.npc>=1,'living neighbour drawn');
assert.ok(drawn.env>=4,'court/garden detail drawn');
/* collision: front band solid, entrance notch and road open */
const b=q7.buildings[0];
assert.equal(sandbox.solidAt(b.x-b.w*.35,b.baseY-24),true);
assert.equal(sandbox.solidAt(b.ring.x,b.baseY-8),false,
  'entrance notch open');
assert.equal(sandbox.solidAt(b.x,b.baseY-150),false,
  'street centre open');
/* existing interact: building panel, then neighbour talk */
sandbox.hero.x=b.ring.x;sandbox.hero.y=b.ring.y;
let near=sandbox.findNear();
assert.equal(near.type,'outsideCityDetailBuilding946');
sandbox.interact();
assert.match(panel,/ساختمان تزئینی/);
const n=q7.neighbours[0];
sandbox.hero.x=n.home;sandbox.hero.y=n.homeY;
near=sandbox.findNear();
assert.equal(near.type,'outsideCityDetailNpc946');
sandbox.interact();
assert.match(panel,new RegExp(n.person));
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-city-detail-v946 ok');
