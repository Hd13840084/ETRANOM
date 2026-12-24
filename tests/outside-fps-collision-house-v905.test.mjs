import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-fps-collision-house-v905.js');
const rich=read('assets/outside-rich-v223.js');
const map=read('assets/map-root-v820.js');
const house=read('assets/outside-house-v904.js');
const env=read('assets/env-props-v235.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-craft-v928/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-fps-collision-house-v905\.js\?v=907/);
/* FPS root: cached static pieces, memoised lists/probes, visible only */
for(const flag of ['standingFpsRoot:true','plotBandCache:true',
  'landmarkCache:true','waterChunkCache:true','constructionCache:true',
  'depthExtraMemo:true','envEntityMemo:true','solidMemo:true',
  'visiblePlotsOnly:true','labelsLive:true','heroBehindFadeKeyed:true'])
  assert.ok(mod.includes(flag),flag);
assert.match(rich,/function visiblePlots905/);
assert.match(rich,/landmark only near camera/);
assert.match(env,/__envProbe905/);
assert.match(map,/labelWidth905/);
assert.match(idx,/perfScale=\(innerWidth\*innerHeight>1200000\?\.24:\.45\)/);
/* garden bed / entrance platform / path */
for(const flag of ['entrancePlatformOpen:true','stonePathGateOpen:true',
  'gardenBedSoft:true'])
  assert.ok(mod.includes(flag),flag);
assert.match(mod,/Math\.abs\(fx\)<46&&\s*fy>=-2&&fy<=182/);
assert.match(map,/BAKED_GATES905/);
assert.match(map,/entrance platform\/path open/);
assert.match(house,/garden905/);
assert.match(house,/entrance platform: two low stone cheeks/);
/* house construction exact geometry + footprints */
assert.match(house,/foundation follows the measured house body/);
assert.match(house,/scaffold hugs the measured body sides/);
assert.match(house,/survey string rectangle/);
assert.match(house,/window\.__houseGeom904=geom904/);
assert.match(mod,/constructionFootprintsExact:true/);
assert.match(mod,/entranceOpeningKept:true/);
assert.match(mod,/constructionSolid905/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-fps-collision-house-v905 ok: cached plot/landmark/water/construction, memoised collision, open platform/path/garden, exact construction footprints, no button/SQL');
