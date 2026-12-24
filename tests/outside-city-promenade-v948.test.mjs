import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v984/);
assert.match(idx,/outside-city-courts-v947\.js\?v=959"><\/script><script defer src="assets\/outside-city-promenade-v948\.js\?v=959/);
const src=read('assets/outside-city-promenade-v948.js');
assert.match(src,/kiosks:0/); /* v952 low volume, ten houses per district */
assert.match(src,/hosts:100/);
assert.match(src,/nearPriorityCap:24/);
assert.match(src,/extraButton:false/);
assert.match(src,/newSql:false/);
assert.match(src,/richCityV291Applied:false/);

const drawn={npc:0,env:0};
let panel='';
const sandbox={
  console,Math,Date,window:{__depthExtra852:()=>[]},
  scene:'outside',perfScale:1,entranceAnim:null,near:null,
  hero:{x:0,y:0,actionT:0},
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
  openPanel:h=>{panel=h},
  myPlot:()=>null,
};
const quarters946=[];
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const r=sandbox.districtRect(d),hy=r.y+1140+(q-1)*1760;
  quarters946.push({district:d,quarter:q,buildings:[
    {district:d,quarter:q,north:true,side:-1,
      spec:['city',[205,500,405,695],.80],
      x:r.x+1670,baseY:hy-730,w:220,h:220,
      name:'خانه‌باغ محله '+q,ring:{x:r.x+1670,y:hy-688}},
    {district:d,quarter:q,north:false,side:1,
      spec:['root',[145,195,545,565],.80],
      x:r.x+2390,baseY:hy+1030,w:220,h:220,
      name:'آلاچیق محله '+q,ring:{x:r.x+2390,y:hy+1072}}]});
}
sandbox.window.__outsideCityDetail946={
  quarters946,
  candidates:(px,py)=>{
    const col=Math.min(4,Math.max(0,Math.floor(px/4096)));
    const d=(py<10000?0:5)+col+1,r=sandbox.districtRect(d);
    const q=Math.min(5,Math.max(1,
      Math.floor((py-r.y-260)/1760)+1));
    return[quarters946[(d-1)*5+q-1]];
  }};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);
const api=sandbox.window.__outsideCityPromenade948;
assert.equal(api.quarters,50);
assert.equal(api.kiosks,0);
assert.equal(api.decorativeHousesPerDistrict,10);
assert.equal(api.hosts,100);
assert.ok(api.details<=600&&api.details>=580);
assert.equal(api.quarters948.length,50);
for(const q of api.quarters948){
  assert.equal(q.kiosks.length,2);
  assert.equal(q.hosts.length,2);
  assert.ok(q.details.length<=12);
  assert.notEqual(q.kiosks[0].side,q.kiosks[1].side,
    'opposite avenue verges');
  for(const p of q.details)
    assert.ok(!sandbox.outInWater(p.x,p.y),
      'promenade detail never in water');
  for(const n of q.hosts)
    assert.ok(!sandbox.outInWater(n.home,n.homeY),
      'host never in water');
}
/* near set priority-capped, kiosk/host/detail survive */
const q7=api.quarters948[(7-1)*5+0];
const k=q7.kiosks[0],n=q7.hosts[0];
sandbox.hero.x=k.x;sandbox.hero.y=k.baseY-76;
const ents=sandbox.window.__depthExtra852();
assert.ok(ents.length<=36,'near promenade cap, rich not crowded');
for(const e of ents)e.f();
assert.ok(drawn.npc>=1,'living host drawn');
assert.ok(drawn.env>=6,'ordered promenade detail drawn');
/* v952 detail soft: no invisible wall, avenue open */
assert.ok(q7.details.every(p=>p.r===0));
assert.equal(sandbox.solidAt(q7.details[0].x,q7.details[0].y),false);
assert.equal(sandbox.solidAt(k.ring.x,k.ring.y),false,
  'entrance notch open');
const r7=sandbox.districtRect(7);
assert.equal(sandbox.solidAt(k.x,r7.y+1140),false,
  'avenue centre open');
assert.equal(sandbox.solidAt(n.home,n.homeY),true,
  'host body solid');
/* existing interact talks to the host */
sandbox.hero.x=n.home;sandbox.hero.y=n.homeY;
const near=sandbox.findNear();
assert.equal(near.type,'outsideCityPromenadeHost948');
sandbox.interact();
assert.match(panel,new RegExp(n.person));
assert.match(panel,/گذرگاه/);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-city-promenade-v948 ok');
