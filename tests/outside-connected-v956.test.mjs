import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v995/);
for(const f of ['outside-districts-identity-v911',
  'outside-live-faults-v949','outside-city-composition-v950',
  'outside-live-faults-v951'])
  assert.match(idx,new RegExp(f+'\\.js\\?v=(958|959|975|982|983|987|988|989)'));
for(const f of ['outside-city-detail-v946',
  'outside-connected-v952'])
  assert.match(idx,new RegExp(f+'\\.js\\?v=(958|959|975|982|983|987|988|989)'));
const districtRect=d=>({x:((d-1)%5)*4096,
  y:Math.floor((d-1)/5)*10000,w:4096,h:10000});
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const fa=n=>String(n);

/* crossing labels name both connected districts */
const labels=[];
const s911={console,Math,window:{},scene:'outside',
  hero:{x:4096,y:2020,actionT:0},
  DISTRICTS:Array.from({length:10},(_,i)=>['D'+(i+1)]),
  districtRect,dist,fa,OUT_W:20480,OUT_H:20000,
  solidAt:()=>false,findNear:()=>null,interact:()=>{},
  drawEnvSpriteAt:()=>{},label:(x,y,t)=>labels.push(t),
  outsidePlots:[],plotPos:()=>({x:0,y:0}),myPlot:()=>null,
  IT:'',openPanel:()=>{},closeBtn:''};
vm.createContext(s911);
vm.runInContext(read('assets/outside-districts-identity-v911.js'),s911);
const id911=s911.window.__outsideDistricts911;
assert.equal(id911.crossingLabels956,true);
assert.equal(id911.crossings956.length,53);
assert.equal(id911.crossings956.filter(c=>c.vertical).length,48);
assert.equal(id911.crossings956.filter(c=>!c.vertical).length,5);
for(const e of s911.window.__depthExtra852())e.f();
assert.ok(labels.some(t=>t.includes('D1')&&t.includes('D2')),
  'seam label names both districts');
assert.equal(s911.solidAt(4096,2020),false,'seam centre open');

/* ten unique houses per district, distinct sequences */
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
vm.runInContext(read('assets/outside-city-detail-v946.js'),s946);
const api946=s946.window.__outsideCityDetail946;
assert.equal(api946.uniqueHousesPerDistrict,true);
const seqs=[];
for(let d=1;d<=10;d++){
  const houses=api946.quarters946.filter(q=>q.district===d)
    .flatMap(q=>q.buildings);
  assert.equal(houses.length,10,'ten houses district '+d);
  const seq=houses.map(b=>b.specIndex956);
  assert.equal(new Set(seq).size,10,'unique houses district '+d);
  seqs.push(seq.join(','));
}
assert.equal(new Set(seqs).size,10,'district sequences distinct');

/* frame budgets never drop solid entities near hero */
function budgetCtx(file,entities,extra={}){
  const s={console,Math,window:{__depthExtra852:()=>entities},
    scene:'outside',hero:{x:1000,y:1000},W:800,H:600,
    S:{zoom:1},dist,perfScale:1,outsidePlots:[],
    outInWater:()=>false,findNear:()=>null,...extra};
  vm.createContext(s);
  vm.runInContext(read(file),s);
  return s;
}
const far=(i,prio)=>({x:1000+500+i,y:1000,prio949:prio,
  piece:true,f:()=>{}});
const nearEnt=(i,prio)=>({x:1000+i,y:1000,prio949:prio,
  piece:true,f:()=>{}});
let ents=[...Array.from({length:200},(_,i)=>far(i,2)),nearEnt(0,2)];
let s=budgetCtx('assets/outside-live-faults-v949.js',ents);
assert.ok(s.window.__depthExtra852().includes(ents.at(-1)),
  'v949 near solid kept');
assert.equal(s.window.__outsideLiveFaults949
  .nearSolidNeverDropped956,true);
ents=[...Array.from({length:100},(_,i)=>far(i,0)),
  ...Array.from({length:20},(_,i)=>nearEnt(i,0))];
s=budgetCtx('assets/outside-city-composition-v950.js',ents);
let out=s.window.__depthExtra852();
assert.equal(out.filter(e=>Math.abs(e.x-1000)<240).length,20,
  'v950 quota keeps every near solid');
ents=[...Array.from({length:200},(_,i)=>({x:1500+i,y:1000,
    piece:true,f:()=>{}})),
  ...Array.from({length:20},(_,i)=>({x:1000+i,y:1000,
    piece:true,f:()=>{}}))];
s=budgetCtx('assets/outside-live-faults-v951.js',ents);
out=s.window.__depthExtra852();
assert.equal(out.filter(e=>Math.abs(e.x-1000)<240).length,20,
  'v951 base cap keeps every near solid');

/* gaps open, drawn footprints exact */
const s952={console,Math,window:{},scene:'outside',
  OUT_W:20480,OUT_H:20000,solidAt:()=>true,
  outInWater:()=>false,outOnBridge:()=>false};
vm.createContext(s952);
vm.runInContext(read('assets/outside-connected-v952.js'),s952);
const api952=s952.window.__outsideConnected952;
assert.equal(api952.uniqueHousesPerDistrict,true);
assert.equal(api952.crossingLabels956,true);
assert.equal(api952.nearSolidNeverDropped956,true);
assert.equal(api952.decorativeHousesPerDistrict,10);
assert.equal(s952.solidAt(510,700),false,'inter-house lane open');
assert.equal(s952.solidAt(462,700),true,'fence exact');
assert.equal(s952.solidAt(4096,2020),false,'seam open');
assert.equal(s952.solidAt(2030,10000),false,'connector open');
assert.equal(api952.extraButton,false);
assert.equal(api952.newSql,false);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-connected-v956 ok');
