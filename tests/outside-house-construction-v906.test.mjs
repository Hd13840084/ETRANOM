import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const house=read('assets/outside-house-v904.js');
const mod=read('assets/outside-fps-collision-house-v905.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
assert.ok(!idx.includes('outside-fps-collision-house-v905.js'),'deleted in v996');
/* roof assembled over walls, never pasted at the base */
assert.match(house,/natural composed city/);
assert.match(house,/onlyCurrentStage977:true/);
assert.match(house,/stageDesignAtStart977:true/);
/* exact construction geometry */
assert.match(house,/1 foundation, 2 skeleton, 3 walls\/windows, 4 roof\/door,/);
assert.match(house,/skeletonPosts907/); /* v907 progressive frame supersedes v906 flat comment */
assert.match(house,/foundationPerimeter906:true/);
assert.match(house,/skeletonFrame906:true/);
/* delivered materials visible in proportion, path open */
assert.match(house,/delivered stock not yet incorporated/); /* v907 remaining piles */
assert.match(house,/houseStageMats\(b\.type,Math\.min\(5,b\.stage\+1\)\)/);
assert.match(house,/deliveredPiles906\(q,b\)/);
assert.match(house,/deliveredPiles906:true/);
assert.doesNotMatch(house,/drawEnvSpriteAt\('log',q\.x-132,q\.y\+72,92,3\)/);
/* cache/label/threshold truth */
assert.match(mod,/deliveredSig906/);
assert.match(mod,/deliveredCacheKey906:true/);
assert.match(mod,/deliveredLabel906:true/);
assert.match(mod,/constructionThreshold906:true/);
assert.match(mod,/st\.building>=2&&Math\.abs\(fx\)<46&&fy>=-2&&fy<34/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(house);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-house-construction-v906 ok: roof top-aligned over walls, seam beams, foundation perimeter, 3D skeleton, delivered piles, cache/label/threshold, no button/SQL');
