import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-districts-identity-v911.js');
const ground=read('assets/outside-natural-v902.js');
const rich=read('assets/outside-rich-v223.js');
const env=read('assets/env-props-v235.js');
const labels=read('assets/map-root-v820.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-story-v927/);
assert.match(idx,/outside-districts-identity-v911.js\?v=912/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.doesNotMatch(idx,/<div id="fps">FPS — • v911<\/div>/);
assert.match(idx,/http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"/);
assert.match(idx,/box-sizing:border-box;width:min\(230px,calc\(100vw - 16px/);
assert.match(idx,/tracker never clipped at edge/);
/* 10 categorized districts, physical entrances, identity avenues */
for(const name of ['طبیعت و آب','باغ و شکوفه','سنگ و آهن','تاریخ و راز','کشاورزی و دشت','دریا و تجارت','رود و آسیاب','نگهبانی و چشم‌انداز','بلور و نور','اشرافی و تاج'])
  assert.ok(mod.includes(name),name);
assert.match(mod,/physicalEntrances:10/);
assert.match(mod,/identityAvenues:10/);
assert.match(mod,/contentPerDistrict:5/);
assert.match(mod,/laneCentreOpen:true/);
assert.match(mod,/outsideEntrance911/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
/* bright natural ground, square contrast deleted */
assert.match(ground,/#8fce57/);
assert.match(ground,/x\.globalAlpha=\.20/);
assert.match(ground,/squareContrastDeleted911:true/);
assert.match(ground,/districtAccent911:true/);
/* hero readable, shadows only with objects */
assert.match(rich,/x\.globalAlpha=\.18; \/\* v911 hero readable/);
assert.match(rich,/no shadow without landmark object/);
assert.match(env,/x\.globalAlpha=\.24; \/\* v911 hero readable/);
/* labels fit edge */
assert.match(labels,/long label fits screen edge/);
assert.match(labels,/edge label clamped/);
for(const src of [mod,ground,rich,env,labels])new Function(src);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-districts-identity-v911 ok: 10 categorized entrances/avenues/content, bright ground, readable hero, tracker/label/badge, no button/SQL');
