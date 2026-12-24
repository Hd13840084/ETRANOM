import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v990/);
assert.match(idx,/outside-districts-identity-v911\.js\?v=959/);
assert.match(idx,/outside-city-detail-v946\.js\?v=989/);
assert.match(idx,/outside-connected-v952\.js\?v=958/);

const districtRect=d=>({x:((d-1)%5)*4096,
  y:Math.floor((d-1)/5)*10000,w:4096,h:10000});
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const fa=n=>String(n);

/* v955: facing identity pairs at every vertical seam street
   crossing, districts distinct like the settlements */
const identSrc=read('assets/outside-districts-identity-v911.js');
const s911={console,Math,window:{},scene:'outside',
  hero:{x:4096,y:2020,actionT:0},
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  districtRect,dist,fa,OUT_W:20480,OUT_H:20000,
  solidAt:()=>false,findNear:()=>null,interact:()=>{},
  drawEnvSpriteAt:()=>{},label:()=>{},outsidePlots:[],
  plotPos:()=>({x:0,y:0}),myPlot:()=>null,IT:'',
  openPanel:()=>{},closeBtn:''};
vm.createContext(s911);
vm.runInContext(identSrc,s911);
const id911=s911.window.__outsideDistricts911;
assert.equal(id911.verticalBorderIdentity,true);
assert.equal(id911.seamCrossings,48);
assert.equal(id911.seamIdentityProps,192);
assert.equal(id911.groupedNear,true);
assert.equal(id911.extraButton,false);
assert.equal(id911.newSql,false);
const seam=id911.seamProps;
assert.equal(seam.length,192);
/* every internal seam, both rows, both facing districts */
for(let row=0;row<2;row++)for(let col=0;col<4;col++){
  const dl=row*5+col+1,dr=dl+1,seamX=(col+1)*4096;
  const here=seam.filter(p=>Math.abs(p.x-seamX)<220&&
    p.y>=row*10000&&p.y<(row+1)*10000);
  assert.equal(here.length,24,'seam props row'+row+' col'+col);
  assert.ok(here.some(p=>p.d===dl&&p.x<seamX),'left identity');
  assert.ok(here.some(p=>p.d===dr&&p.x>seamX),'right identity');
  for(const p of here)
    assert.ok(Math.abs(p.x-seamX)>=104,'street centre open');
}
/* centre open, drawn lantern/identity footprints exact */
assert.equal(s911.solidAt(4096,2020),false,'seam centre open');
assert.equal(s911.solidAt(4096-104,2020+108),true,
  'left seam lantern footprint solid');
assert.equal(s911.solidAt(4096+104,2020+108),true,
  'right seam lantern footprint solid');
/* grouped near still finds entrance + border props */
assert.equal(s911.solidAt(2030,10000),false,'crossing centre');
assert.equal(s911.solidAt(2030-104,10000-120),true,
  'border lantern still solid after grouping');
for(let d=1;d<=10;d++)
  assert.equal(id911.props(d).length,20,'entrance props d'+d);

/* v955: connector guarantee scoped to border band, drawn
   avenue footprints exact, lanes/gaps still open */
const connSrc=read('assets/outside-connected-v952.js');
const s952={console,Math,window:{},scene:'outside',
  OUT_W:20480,OUT_H:20000,solidAt:()=>true,
  outInWater:()=>false,outOnBridge:()=>false};
vm.createContext(s952);
vm.runInContext(connSrc,s952);
const api952=s952.window.__outsideConnected952;
assert.equal(api952.connectorScopedExactCollision,true);
assert.equal(api952.verticalBorderIdentity,true);
assert.equal(api952.seamCrossings,48);
assert.equal(api952.decorativeHousesPerDistrict,10);
assert.equal(s952.solidAt(2030,10000),false,
  'connector crosses horizontal border');
assert.equal(s952.solidAt(2030,9760),false,
  'connector border band open');
assert.equal(s952.solidAt(2030,1912),true,
  'drawn street-crossing stone on avenue solid, no walk-through');
assert.equal(s952.solidAt(510,700),false,'inter-house lane open');
assert.equal(s952.solidAt(462,700),true,'fence line exact solid');
assert.equal(s952.solidAt(1650,410),true,
  'decorative house base solid');
assert.equal(s952.solidAt(4096,2020),false,
  'east-west street seam centre open');
assert.equal(api952.extraButton,false);
assert.equal(api952.newSql,false);
assert.equal(api952.richCityV291Applied,false);

/* ten decorative houses per district kept */
const detailSrc=read('assets/outside-city-detail-v946.js');
const s946={console,Math,window:{},scene:'outside',
  hero:{x:2030,y:9900,actionT:0},
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  districtRect,dist,fa,OUT_W:20480,OUT_H:20000,
  hash:(a,b)=>((a*31+b)%997)/997,
  solidAt:()=>false,findNear:()=>null,interact:()=>{},
  drawEnvSpriteAt:()=>{},label:()=>{},outsidePlots:[],
  plotPos:()=>({x:0,y:0}),myPlot:()=>null,IT:'',
  openPanel:()=>{},closeBtn:'',outInWater:()=>false,
  npcState:n=>({x:n.home,y:n.homeY,dir:1})};
s946.window.__outsideQuarterHearts913={
  heart:(d,q)=>{const r=districtRect(d);
    return{x:r.x+(q%2?760:3336),y:r.y+1140+(q-1)*1760}}};
s946.window.__outsideDistrictQuarters912={
  names:Array.from({length:10},(_,d)=>
    Array.from({length:5},(_,q)=>'Q'+(d+1)+'-'+(q+1)))};
vm.createContext(s946);
vm.runInContext(detailSrc,s946);
const api946=s946.window.__outsideCityDetail946;
assert.equal(api946.decorativeHousesPerDistrict,10);
for(let d=1;d<=10;d++){
  const houses=api946.quarters946
    .filter(q=>q.district===d)
    .reduce((a,q)=>a+q.buildings.length,0);
  assert.equal(houses,10,'exactly ten houses district '+d);
}

for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(identSrc);
new Function(connSrc);
new Function(detailSrc);
console.log('outside-connected-v955 ok');
