import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-quarter-hearts-v913.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-craft-v928/);
assert.match(idx,/outside-quarter-hearts-v913\.js\?v=914/);
assert.match(idx,/outside-district-quarters-v912\.js\?v=914/);
/* 50 quarter hearts with own content, like danger areas */
for(const name of ['نیمکت ساحل و چراغ قایق','دریاچه شمالی و فانوس ساحل','گلبرگ صبح و نیمکت باغ','آبشار باغ و نیمکت خنک','واگن آهن و چراغ معدن','قله چراغ و نیمکت دیده‌بان','ستون شکسته و مشعل کهن','راز خرابه و بوته کهن','گندم طلایی و نیمکت دشت','خرمن‌گاه و میز کشاورز','اسکله نمک و بشکه بار','موج آرام و گل ساحلی','بید رود و نیمکت ساحل','دهانه رود و سنگ آب','دیوار نگهبان و چراغ راه','دیده‌بان تاج و فانوس بلند','گل شب‌تاب و چراغ نور','تالار بلور و فانوس آسمانی','میدان تاج و نیمکت اشراف','قصر خاکستر و باغ تاج'])
  assert.ok(mod.includes(name),name);
assert.match(mod,/physicalHearts:50/);
assert.match(mod,/quarters:50/);
assert.match(mod,/categorizedLikeDangerRegions:true/);
assert.match(mod,/outsideQuarterHeart913/);
assert.match(mod,/depthEntities:true/);
assert.match(mod,/footprintCollision:true/);
assert.match(mod,/laneOpen:true/);
assert.match(mod,/plotGatesOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-quarter-hearts-v913 ok: 50 quarter hearts/content/panels, depth+footprint, lane open, no button/SQL');
