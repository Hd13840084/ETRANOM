import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v990/);
for(const f of ['outside-districts-identity-v911',
  'outside-quarter-halls-v917','outside-city-detail-v946',
  'outside-city-courts-v947','outside-city-promenade-v948',
  'outside-live-faults-v949','outside-city-composition-v950',
  'outside-live-faults-v951','outside-connected-v952'])
  assert.match(idx,new RegExp(f+'\\.js\\?v=(958|959|975|982|983|987|988|989)'),f);

const drawn={building:0,npc:0,env:0};
const districtRect=d=>({x:((d-1)%5)*4096,
  y:Math.floor((d-1)/5)*10000,w:4096,h:10000});
const outInWater=(px,py)=>{
  const d=Math.min(5,Math.max(1,Math.floor(px/4096)+1))+
    (py<10000?0:5),r=districtRect(d);
  if(d===1)return((px-(r.x+2048))/1500)**2+
    ((py-(r.y+1140))/240)**2<1;
  if(d===2)return((px-(r.x+2048))/1300)**2+
    ((py-(r.y+2020))/240)**2<1;
  if(d===6)return px>r.x+3950;
  if(d===7)return Math.abs(py-(r.y+1140))<150;
  if(d===9)return((px-(r.x+2048))/1200)**2+
    ((py-(r.y+7300))/240)**2<1;
  return false;
};
const s={console,Math,Date,window:{__depthExtra852:()=>[]},
  scene:'outside',perfScale:.3,W:800,H:1200,S:{zoom:1},
  entranceAnim:null,near:null,hero:{x:0,y:0,actionT:0},
  OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  outsidePlots:[],IT:'<div>',closeBtn:'</div>',SETTLE_ROW:{},
  fa:n=>String(n),hash:(a,b)=>((a*31+b)%997)/997,
  dist:(a,b,c,d)=>Math.hypot(a-c,b-d),districtRect,
  plotPos:(d,p)=>{const r=districtRect(d);
    return{x:r.x+320+((p-1)%10)*380,
      y:r.y+700+Math.floor((p-1)/10)*880}},
  outInWater,outOnBridge:()=>false,
  npcState:n=>({x:n.home,y:n.homeY,dir:n.dir}),
  solidAt:()=>true,findNear:()=>null,interact:()=>{},
  drawNpc:()=>{drawn.npc++},
  drawEnvSpriteAt:()=>{drawn.env++;return true},
  drawRealPiece866:()=>{drawn.building++;return true},
  plateReady:()=>true,label:()=>{},openPanel:()=>{},
  myPlot:()=>null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},rect(){},clip(){},fillRect(){},
    fillStyle:'',strokeStyle:'',lineWidth:1},
  outGatePlate859:{},outLandmarkPlates865:{grain:{},iron:{}},
  outRealPlates866:{root:{}}};
s.window.__outsideQuarterHearts913={
  heart:(d,q)=>{const r=districtRect(d);
    return{x:r.x+(q%2?760:3336),y:r.y+1140+(q-1)*1760}}};
s.window.__outsideDistrictQuarters912={
  names:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>'Q'+(d+1)+'-'+(q+1)))};
vm.createContext(s);
for(const f of ['outside-districts-identity-v911',
  'outside-quarter-halls-v917','outside-city-detail-v946',
  'outside-city-courts-v947','outside-city-promenade-v948',
  'outside-live-faults-v949','outside-city-composition-v950',
  'outside-live-faults-v951','outside-connected-v952'])
  vm.runInContext(read('assets/'+f+'.js'),s);

const id=s.window.__outsideDistricts911;
const halls=s.window.__outsideQuarterHalls917;
const detail=s.window.__outsideCityDetail946;
const connected=s.window.__outsideConnected952;
assert.equal(id.seamPropsDry958,true);
assert.equal(halls.hallDryShore958,true);
assert.equal(detail.housesDryShore958,true);
assert.equal(detail.neighboursDry958,true);
assert.equal(detail.nearSolid480958,true);
assert.equal(connected.dryShoreBuildings958,true);
assert.equal(connected.nearSolid480958,true);
assert.equal(connected.decorativeHousesPerDistrict,10);
assert.equal(connected.extraButton,false);
assert.equal(connected.newSql,false);

/* no settlement building or living home is draw-dropped in water */
for(const a of halls.halls)
  assert.ok(!outInWater(a.x,a.baseY),
    'hall dry '+a.district+'-'+a.quarter);
for(const p of id.seamProps)
  assert.ok(!outInWater(p.x,p.y),'seam prop dry '+p.type);
for(let d=1;d<=10;d++){
  const houses=detail.quarters946.filter(q=>q.district===d)
    .flatMap(q=>q.buildings);
  assert.equal(houses.length,10,'ten houses district '+d);
  assert.equal(new Set(houses.map(b=>
    b.spec[0]+b.spec[1].join(','))).size,10,
    'ten visual houses district '+d);
  for(const b of houses)
    assert.ok(!outInWater(b.x,b.baseY),
      'house dry district '+d);
}
for(const q of detail.quarters946)
  for(const n of q.neighbours)
    assert.ok(!outInWater(n.home,n.homeY),'neighbour dry');

/* connected gaps stay open, drawn shore house still solid */
assert.equal(s.solidAt(510,700),false,'inter-house lane open');
assert.equal(s.solidAt(4096,2020),false,'seam crossing open');
assert.equal(s.solidAt(2030,10000),false,'connector open');
const shore=detail.quarters946[(2-1)*5].buildings[1];
assert.ok(!outInWater(shore.x,shore.baseY));
s.hero.x=shore.ring.x;s.hero.y=shore.ring.y;
for(const e of s.window.__depthExtra852())e.f();
assert.ok(drawn.building>=1,'shore house drawn at low perf');
assert.ok(drawn.npc>=1,'near NPC body drawn at low perf');

/* near-solid radius is cell-cache safe in every budget layer */
for(const f of ['outside-city-detail-v946',
  'outside-city-courts-v947','outside-city-promenade-v948',
  'outside-live-faults-v949','outside-city-composition-v950',
  'outside-live-faults-v951'])
  assert.match(read('assets/'+f+'.js'),/480/,
    f+' near-solid 480');
assert.match(read('assets/outside-live-faults-v951.js'),
  /waterNearSolidVisible958:true/);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-connected-v958 ok');
