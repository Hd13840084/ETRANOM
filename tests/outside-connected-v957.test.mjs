import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v995/);
for(const f of ['outside-quarter-halls-v917',
  'outside-city-detail-v946','outside-city-courts-v947',
  'outside-city-promenade-v948','outside-connected-v952'])
  assert.match(idx,new RegExp(f+'\\.js\\?v=(958|959|975|982|983|987|988|989)'));

/* duplicate visual piece root is gone from houses and halls */
for(const f of ['assets/outside-city-detail-v946.js',
  'assets/outside-quarter-halls-v917.js']){
  const src=read(f);
  assert.equal(src.split('[185,605,545,945]').length-1,1,
    f+' carpenter once');
  assert.match(src,/\[105,445,385,765\]/,f+' granary piece');
}

const drawn={building:0,npc:0,env:0};
const districtRect=d=>({x:((d-1)%5)*4096,
  y:Math.floor((d-1)/5)*10000,w:4096,h:10000});
const s={console,Math,Date,window:{__depthExtra852:()=>[]},
  scene:'outside',perfScale:.3,entranceAnim:null,near:null,
  hero:{x:0,y:0,actionT:0},OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  outsidePlots:[],IT:'<div>',closeBtn:'</div>',SETTLE_ROW:{},
  fa:n=>String(n),hash:(a,b)=>((a*31+b)%997)/997,
  dist:(a,b,c,d)=>Math.hypot(a-c,b-d),districtRect,
  plotPos:(d,p)=>{const r=districtRect(d);
    return{x:r.x+320+((p-1)%10)*380,
      y:r.y+700+Math.floor((p-1)/10)*880}},
  outInWater:()=>false,outOnBridge:()=>false,
  npcState:n=>({x:n.home,y:n.homeY,dir:n.dir}),
  solidAt:()=>true,findNear:()=>null,interact:()=>{},
  drawNpc:()=>{drawn.npc++},
  drawEnvSpriteAt:()=>{drawn.env++;return true},
  drawRealPiece866:()=>{drawn.building++;return true},
  plateReady:()=>true,label:()=>{},openPanel:()=>{},
  myPlot:()=>null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},fillStyle:'',strokeStyle:'',lineWidth:1},
  outGatePlate859:{},outLandmarkPlates865:{grain:{},iron:{}},
  outRealPlates866:{root:{}}};
s.window.__outsideQuarterHearts913={
  heart:(d,q)=>{const r=districtRect(d);
    return{x:r.x+(q%2?760:3336),y:r.y+1140+(q-1)*1760}}};
s.window.__outsideDistrictQuarters912={
  names:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>'Q'+(d+1)+'-'+(q+1)))};
vm.createContext(s);
vm.runInContext(read('assets/outside-city-detail-v946.js'),s);
vm.runInContext(read('assets/outside-city-courts-v947.js'),s);
vm.runInContext(read('assets/outside-city-promenade-v948.js'),s);
vm.runInContext(read('assets/outside-connected-v952.js'),s);
const api946=s.window.__outsideCityDetail946;
const api947=s.window.__outsideCityCourts947;
const api948=s.window.__outsideCityPromenade948;
const api952=s.window.__outsideConnected952;
assert.equal(api946.visuallyUniqueHouses957,true);
assert.equal(api946.districtCourtLayout957,true);
assert.equal(api947.districtCourtLayout957,true);
assert.equal(api948.districtPromenadeLayout957,true);
assert.equal(api952.firstLayerNearSolidKept957,true);
assert.equal(new Set(api946.pieces946.map(p=>
  p[0]+p[1].join(','))).size,20,'twenty visual pieces');
for(let d=1;d<=10;d++){
  const houses=api946.quarters946.filter(q=>q.district===d)
    .flatMap(q=>q.buildings);
  assert.equal(houses.length,10,'ten houses district '+d);
  assert.equal(new Set(houses.map(b=>
    b.spec[0]+b.spec[1].join(','))).size,10,
    'ten visual houses district '+d);
}
/* district layouts distinct, soft detail, gaps open */
const sig=(list,b)=>list.map(p=>
  p.type+':'+Math.round(p.x-b.x)+':'+
  Math.round(p.y-b.baseY)).join('|');
const courtSigs=new Set(),gardenSigs=new Set(),
  bigCourtSigs=new Set(),promSigs=new Set();
for(let d=1;d<=10;d++){
  const q=api946.quarters946[(d-1)*5],b=q.buildings[0];
  courtSigs.add(sig(q.courts.slice(0,4),b));
  gardenSigs.add(q.garden.map(p=>p.type+':'+
    Math.round(p.x-districtRect(d).x)+':'+
    Math.round(p.y-districtRect(d).y)).join('|'));
  const q47=api947.quarters947[(d-1)*5];
  bigCourtSigs.add(sig(q47.courts.slice(0,12),b));
  const q48=api948.quarters948[(d-1)*5],k=q48.kiosks[0];
  promSigs.add(q48.details.slice(0,6).map(p=>p.type+':'+
    Math.round(p.x-k.x)+':'+Math.round(p.y-k.baseY)).join('|'));
  assert.ok(q.courts.every(p=>p.r===0));
  assert.ok(q47.courts.every(p=>p.r===0));
  assert.ok(q48.details.every(p=>p.r===0));
}
assert.equal(courtSigs.size,10,'district court layouts');
assert.ok(gardenSigs.size>=5,'district garden layouts');
assert.equal(bigCourtSigs.size,10,'district big court layouts');
assert.equal(promSigs.size,10,'district promenade layouts');
assert.equal(s.solidAt(510,700),false,'inter-house lane open');
assert.equal(s.solidAt(4096,2020),false,'seam crossing open');
assert.equal(s.solidAt(2030,10000),false,'connector open');
/* low perf: solid house and NPC bodies still drawn near hero */
const q7=api946.quarters946[(7-1)*5],b=q7.buildings[0];
s.hero.x=b.ring.x;s.hero.y=b.ring.y;
for(const e of s.window.__depthExtra852())e.f();
assert.ok(drawn.building>=1,'near solid house drawn at low perf');
assert.ok(drawn.npc>=1,'near NPC body drawn at low perf');
assert.equal(api952.decorativeHousesPerDistrict,10);
assert.equal(api952.extraButton,false);
assert.equal(api952.newSql,false);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-connected-v957 ok');
