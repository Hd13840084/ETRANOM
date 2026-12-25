import fs from 'node:fs';
import assert from 'node:assert';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const v217=read('assets/outside-city-v217.js');
const v996=read('assets/outside-city-v996.js');
const index=read('index.html');
// shipped canonical + display numbering, executed
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const src=v217.match(/function canonicalPlots959[\s\S]*?function quarterPlots959/)[0]
  .replace(/function quarterPlots959$/,'');
const {canonicalPlots959,plotNo959,plotFa959}=new Function('fa',
  src+';return{canonicalPlots959,plotNo959,plotFa959}')(fa);
let total=0;
for(let d=1;d<=10;d++){
  const plots=canonicalPlots959(d);
  assert.equal(plots.length,10,'district '+d+' exactly 10');
  assert.equal(new Set(plots).size,10,'district '+d+' unique ids');
  const shown=plots.map(p=>plotNo959(d,p));
  assert.deepEqual([...shown].sort((a,b)=>a-b),
    [1,2,3,4,5,6,7,8,9,10],'district '+d+' display 1..10');
  total+=plots.length;
}
assert.equal(total,100,'100 total');
// disposable proof plot: district8 canonical id20 shows as 2
assert.equal(plotNo959(8,20),2);
assert.equal(plotFa959(8,20),'۲');
// every live surface uses display numbering, not sparse id
for(const [name,srcText] of [['v217',v217],['v996',v996],
  ['world-atlas',read('assets/world-atlas-v876.js')],
  ['bag-atlas',read('assets/bag-atlas-v874.js')],
  ['social-atlas',read('assets/social-atlas-v882.js')],
  ['house-build',read('assets/house-build-v253.js')],
  ['env-props',read('assets/env-props-v235.js')]])
  assert.ok(srcText.includes('plotFa959'),name+' display numbering');
assert.ok(!/قطعه '\+fa\((p|nearest|m\.plot|pq\.plot)\)/.test(v996),
  'v996 no sparse plot number shown');
// sign board carries the number; keeper names nearest empty+direction
assert.ok(v996.includes("x.fillText('قطعه '+plotFa959(d,p)+' خالی'"),
  'sign board number');
const keeper=v996.match(/function panelKeeper996[\s\S]*?function panelLake1137/)[0];
assert.ok(keeper.includes('نزدیک‌ترین قطعه خالی')&&
  keeper.includes('compass996(plotPos996(d,nearest)'),
  'keeper nearest empty with direction');
// minimap: status colours + number per plot
assert.ok(v996.includes('mine1178')&&v996.includes('occ1178')&&
  v996.includes('plotFa959(dd,p)'),'minimap status+number');
// version bump meta+BUILD+all142
assert.ok(index.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1178"'));
assert.ok(index.includes("BUILD='2026-12-24-outside-reset-clash-v1178'"));
assert.equal((index.match(/\?v=1178/g)||[]).length,142,'142 assets v1178');
console.log('plot-numbering-map-v1178 ALL PASS');
