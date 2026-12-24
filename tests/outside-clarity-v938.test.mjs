import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-clarity-v938\.js\?v=938/);
assert.match(idx,/perfScale=\(innerWidth\*innerHeight>1200000\?\.58:\.82\)/);
assert.match(idx,/DPR=Math\.min\(devicePixelRatio\|\|1,2\.25\)\*perfScale/);
assert.match(idx,/budget=W\*H>1200000\?1150000:2400000/);
assert.match(idx,/_floor=W\*H>1200000\?\.34:\.55/);
assert.ok(!idx.includes("devicePixelRatio||1,1.25"),'retina blur cap deleted');
assert.ok(!idx.includes("imageSmoothingQuality='low'"),'no low smoothing in index');
for(const f of ['assets/env-props-v235.js','assets/map-root-v820.js',
  'assets/fullframe-animation-v229.js','assets/outside-rich-v223.js']){
  const s=read(f);
  assert.ok(!s.includes("imageSmoothingQuality='low'"),f+' low deleted');
  if(f==='assets/env-props-v235.js')
    assert.match(s,/perfScale<\.82\)\?'medium':'high'/,
      f+' v942 governor: medium only while struggling');
  else{
    assert.ok(!s.includes("imageSmoothingQuality='medium'"),f+' medium deleted');
    assert.match(s,/imageSmoothingQuality='high'/,f+' high');
  }
}
const v937=read('assets/outside-live-faults-v937.js');
assert.match(v937,/el\.width=600;el\.height=464/);
assert.match(v937,/miniStatic937\.width=600;miniStatic937\.height=464/);
assert.match(v937,/setTransform\(2,0,0,2,0,0\)/);
/* functional: retina phone canvas near device pixels */
const rs=(W,H,dprDev,perf)=>{
  let DPR=Math.min(dprDev,2.25)*perf;
  const budget=W*H>1200000?1150000:2400000,px=W*H*DPR*DPR;
  if(px>budget)DPR=Math.max(W*H>1200000?.7:.9,DPR*Math.sqrt(budget/px));
  return Math.round(W*DPR)*Math.round(H*DPR)};
assert.ok(rs(390,844,3,1)>1200000,'phone retina canvas >1.2M px');
assert.ok(rs(1920,1080,1,.58)<=1150000,'large within budget');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-clarity-v938 ok');
