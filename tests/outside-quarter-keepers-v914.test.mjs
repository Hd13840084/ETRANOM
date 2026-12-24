import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-quarter-keepers-v914.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-craft-v928/);
assert.match(idx,/outside-quarter-keepers-v914\.js\?v=914/);
/* v912 quarter script must really load: v911 tag closed, order kept */
assert.match(idx,/outside-districts-identity-v911\.js\?v=912"><\/script><script defer src="assets\/outside-district-quarters-v912\.js\?v=914"><\/script><script defer src="assets\/outside-quarter-hearts-v913\.js\?v=914"><\/script><script defer src="assets\/outside-quarter-keepers-v914\.js\?v=914"><\/script>/);
/* 50 named living keepers, one per quarter heart */
for(const name of ['قایق‌بان ساحل بید','فانوس‌بان دریاچه شمالی','زنبوردار باغ زنبور','باغبان آبشار باغ','واگن‌بان واگن آهن','دیده‌بان قله چراغ','نگهبان ستون شکسته','رازبان خرابه','کشاورز گندم طلایی','خرمن‌بان خرمن‌گاه','اسکله‌بان اسکله نمک','ساحل‌بان موج آرام','بیدبان بید رود','رودبان دهانه رود','دیواربان دیوار نگهبان','دیده‌بان تاج','گل‌بان گل شب‌تاب','خادم تالار بلور','میدان‌دار میدان تاج','دربان قصر خاکستر'])
  assert.ok(mod.includes(name),name);
assert.match(mod,/livingKeepers:50/);
assert.match(mod,/quarters:50/);
assert.match(mod,/categorizedLikeDangerRegions:true/);
assert.match(mod,/outsideQuarterKeeper914/);
assert.match(mod,/depthEntities:true/);
assert.match(mod,/bodyCollision:true/);
assert.match(mod,/nearOnlyDraw:true/);
assert.match(mod,/identityTotems:300/);
assert.match(mod,/heroBehindFade:true/);
assert.match(idx,/v914 minimap below status/);
assert.match(mod,/laneOpen:true/);
assert.match(mod,/plotGatesOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-quarter-keepers-v914 ok: v912 script loads, 50 living quarter keepers, depth+body collision, lane open, no button/SQL');
