import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-district-quarters-v912.js');
const identity=read('assets/outside-districts-identity-v911.js');
const render=read('assets/outside-render-root-v900.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1001/);
assert.match(idx,/outside-district-quarters-v912\.js\?v=996/);
assert.match(idx,/outside-districts-identity-v911\.js\?v=996/);
assert.ok(!idx.includes('outside-render-root-v900.js'),'deleted in v996');
/* 10 districts x 5 quarters = 50, like danger regions x areas */
for(const name of ['ساحل بید','دریاچه شمالی','گلبرگ صبح','آبشار باغ','واگن آهن','قله چراغ','ستون شکسته','راز خرابه','گندم طلایی','خرمن‌گاه','اسکله نمک','موج آرام','بید رود','دهانه رود','دیوار نگهبان','دیده‌بان تاج','گل شب‌تاب','تالار بلور','میدان تاج','قصر خاکستر'])
  assert.ok(mod.includes(name),name);
assert.match(mod,/quartersPerDistrict:5/);
assert.match(mod,/quarters:50/);
assert.match(mod,/plotsPerQuarter:20/);
assert.match(mod,/physicalEntrances:50/);
assert.match(mod,/categorizedLikeDangerRegions:true/);
assert.match(mod,/outsideQuarter912/);
assert.match(mod,/laneCentreOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
/* quarter identity reaches entrance panel, pill and minimap */
assert.match(identity,/۵ محله مثل ۵ محدوده/);
assert.match(render,/five quarters like five danger areas/);
assert.match(render,/__outsideQuarterAt912/);
assert.match(render,/محله '\+fa\(q912\.quarter\)/);
for(const src of [mod,identity,render])new Function(src);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-district-quarters-v912 ok: 10 districts x 5 named quarters, 50 entrances/panels, pill/minimap quarter, no button/SQL');
