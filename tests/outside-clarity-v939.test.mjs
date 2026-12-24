import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-clarity-v939/);
assert.match(idx,/outside-clarity-v939\.js\?v=939/);
assert.match(idx,/perfScale=\(innerWidth\*innerHeight>1200000\?\.9:1\)/);
assert.match(idx,/DPR=Math\.min\(devicePixelRatio\|\|1,2\.75\)\*perfScale/);
assert.match(idx,/budget=W\*H>1200000\?2200000:3400000/);
assert.match(idx,/_floor=W\*H>1200000\?\.65:\.85/);
assert.match(idx,/if\(f<30&&perfScale>_floor/);
assert.match(idx,/else if\(f>=42\)/);
assert.ok(!idx.includes("devicePixelRatio||1,2)"),'DPR2 blur cap deleted');
for(const f of ['assets/outside-hall-interiors-v919.js',
  'assets/outside-house-v894.js','assets/outside-natural-v903.js',
  'assets/outside-house-v904.js','assets/outside-workshop-v891.js']){
  const s=read(f);
  assert.ok(!s.includes("imageSmoothingQuality='medium'"),f+' medium deleted');
  assert.match(s,/imageSmoothingQuality='high'/,f+' high');
}
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/c\.width=c\.height=\(1024\+192\)\*1\.5/);
assert.match(nat,/g\.scale\(1\.5,1\.5\)/);
assert.match(nat,/\(ix0-dx\)\*1\.5/);
assert.match(nat,/c\.width=940;c\.height=772/);
assert.match(nat,/c\.width=136;c\.height=264/);
assert.match(nat,/drawImage\(yard,q\.x-235,q\.y-193,470,386\)/);
assert.match(nat,/drawImage\(path,q\.x-34,q\.y\+34,68,132\)/);
for(const f of ['assets/outside-quarter-avenues-v915.js',
  'assets/outside-quarter-streets-v916.js',
  'assets/outside-quarter-halls-v917.js']){
  const s=read(f);
  assert.match(s,/c\.width=180;c\.height=270/,f+' 2x tile');
  assert.match(s,/pc\.width=360;pc\.height=540/,f+' 2x pattern');
  assert.match(s,/setTransform\(new DOMMatrix\(\)\.scale\(\.5\)\)/,f+' world size');
}
/* functional: DPR3 phone near-native, large within budget */
const rs=(W,H,dprDev,perf)=>{
  let DPR=Math.min(dprDev,2.75)*perf;
  const budget=W*H>1200000?2200000:3400000,px=W*H*DPR*DPR;
  if(px>budget)DPR=Math.max(W*H>1200000?.7:.9,DPR*Math.sqrt(budget/px));
  return Math.round(W*DPR)*Math.round(H*DPR)};
assert.ok(rs(390,844,3,1)>2400000,'phone near-native >2.4M px');
assert.ok(rs(390,844,3,.85)>1700000,'phone floor still sharp');
assert.ok(rs(1920,1080,1,.9)<=2200000,'large within budget');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-clarity-v939 ok');
