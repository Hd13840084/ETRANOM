import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v975/);
assert.match(idx,/outside-districts-identity-v911\.js\?v=959/);
assert.match(idx,/outside-city-detail-v946\.js\?v=975/);
assert.match(idx,/outside-connected-v952\.js\?v=958/);

const districtRect=d=>({x:((d-1)%5)*4096,
  y:Math.floor((d-1)/5)*10000,w:4096,h:10000});
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const fa=n=>String(n);

/* v954 root: identity layer actually loads (v953 threw
   ReferenceError: top is not defined while building props) */
const identSrc=read('assets/outside-districts-identity-v911.js');
const s911={console,Math,window:{},scene:'outside',
  hero:{x:2030,y:10000,actionT:0},
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  districtRect,dist,fa,OUT_W:20480,OUT_H:20000,
  solidAt:()=>false,findNear:()=>null,interact:()=>{},
  drawEnvSpriteAt:()=>{},label:()=>{},outsidePlots:[],
  plotPos:()=>({x:0,y:0}),myPlot:()=>null,IT:'',
  openPanel:()=>{},closeBtn:''};
vm.createContext(s911);
vm.runInContext(identSrc,s911); /* must not throw */
const id911=s911.window.__outsideDistricts911;
assert.ok(id911,'identity API installed');
assert.equal(id911.identityLayerLoads,true);
assert.equal(id911.borderCrossingIdentity,true);
assert.equal(id911.districtsConnected,true);
assert.equal(id911.extraButton,false);
assert.equal(id911.newSql,false);
for(let d=1;d<=10;d++){
  const props=id911.props(d);
  assert.equal(props.length,20,'entrance+avenue+border props d'+d);
  const r=districtRect(d),top=d<=5;
  const borderY=top?r.y+r.h:r.y,dirIn=top?-1:1;
  const border=props.filter(p=>
    Math.abs(p.y-(borderY+dirIn*190))<1||
    Math.abs(p.y-(borderY+dirIn*120))<1);
  assert.equal(border.length,4,'border identity pair d'+d);
  for(const p of border)
    assert.ok(Math.abs(p.x-(r.x+2030))>=104,
      'border centre open d'+d);
}
/* centre of connector crossing open, lantern footprint exact */
assert.equal(s911.solidAt(2030,10000),false,'crossing centre open');
assert.equal(s911.solidAt(2030-104,10000-120),true,
  'border lantern footprint solid');
assert.equal(s911.solidAt(2030,9740),false,'connector lane open');

/* v954 root: detail candidates meet across horizontal border */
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
assert.equal(api946.borderCandidatesBothRows,true);
assert.equal(api946.decorativeHousesPerDistrict,10);
assert.equal(api946.decorativeBuildings,100);
for(let d=1;d<=10;d++){
  const houses=api946.quarters946
    .filter(q=>q.district===d)
    .reduce((a,q)=>a+q.buildings.length,0);
  assert.equal(houses,10,'exactly ten houses district '+d);
}
for(const py of [9900,10000,10100]){
  const cand=api946.candidates(2030,py);
  const keys=new Set(cand.map(q=>q.district+'/'+q.quarter));
  assert.ok(keys.has('1/5'),'north district quarter at border '+py);
  assert.ok(keys.has('6/1'),'south district quarter at border '+py);
}
/* away from border, no facing-row cost */
const far=api946.candidates(2030,3000);
assert.ok(far.every(q=>q.district<=5),'no south row far from border');

/* connected lane rules kept from v952/v953 */
const connSrc=read('assets/outside-connected-v952.js');
const s952={console,Math,window:{},scene:'outside',
  OUT_W:20480,OUT_H:20000,solidAt:()=>true,
  outInWater:()=>false,outOnBridge:()=>false};
vm.createContext(s952);
vm.runInContext(connSrc,s952);
const api952=s952.window.__outsideConnected952;
assert.equal(api952.identityLayerLoads,true);
assert.equal(api952.borderCandidatesBothRows,true);
assert.equal(api952.decorativeHousesPerDistrict,10);
assert.equal(s952.solidAt(510,700),false,'inter-house lane open');
assert.equal(s952.solidAt(462,700),true,'fence line exact solid');
assert.equal(s952.solidAt(1650,410),true,
  'decorative house base solid, no walk-through');
assert.equal(s952.solidAt(2030,10000),false,
  'connector crosses horizontal border');
assert.equal(api952.extraButton,false);
assert.equal(api952.newSql,false);
assert.equal(api952.richCityV291Applied,false);

for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(identSrc);
new Function(detailSrc);
new Function(connSrc);
console.log('outside-connected-v954 ok');
