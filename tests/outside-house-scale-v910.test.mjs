import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const rich=read('assets/outside-rich-v223.js');
const natural=read('assets/outside-natural-v903.js');
const house=read('assets/outside-house-v904.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1000/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-rich-v223\.js\?v=997/);
assert.ok(!idx.includes('outside-natural-v903.js'),'deleted in v996');
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
/* fence visible timber cropped, continuous and grounded */
assert.match(natural,/drawImage\(envAtlas,802,299,34,199/);
assert.match(natural,/fenceRun903\(q\.x-118,q\.y-158/); /* v952 fence inside plot */
assert.match(natural,/fenceRun903\(q\.x-118,q\.y-158,q\.x-142,q\.y\+172\)/);
assert.doesNotMatch(natural,/drawImage\(envAtlas,768,256,256,256,px-w\/2,py-h,w,h\)/);
/* house heights coordinated, collision follows drawn geometry */
assert.match(house,/maxH910=t===13\?430/);
assert.match(house,/Math\.min\(spec\[3\],252,maxH910\/aspect\)/);
assert.match(house,/houseScaleCoordinated910:true/);
assert.match(rich,/window\.__houseGeom904\(ht910\)/);
assert.match(rich,/houseCollisionMatchesDrawn:true/);
/* landmarks/gate/fountain no longer huge slabs; collision shrunk */
assert.match(rich,/\[1005,325,1115,610\],px,py\+150,1\.28/);
assert.match(rich,/\[245,25,595,505\],px,py\+150,\.82/);
assert.match(rich,/gx-180,gy-314,360,327/);
assert.match(rich,/cx-190,cy-178,380,356/);
assert.match(rich,/Math\.abs\(dx\)<68&&dy>72&&dy<162/);
assert.match(rich,/for\(const s of\[-99,99\]\)/);
assert.doesNotMatch(rich,/py\+150,1\.7\)/);
assert.doesNotMatch(rich,/gx-210,gy-366,420,381/);
/* readable hero, lantern scale, no empty shadow */
assert.match(rich,/x\.globalAlpha=\.48; \/\* v978 live incomplete fence/);
assert.match(rich,/drawEnvSpriteAt\('lantern',q\.x-88,q\.y\+158,84/);
assert.match(rich,/emptyShadowDeleted:true/);
assert.doesNotMatch(rich,/outEllipse\(q\.x,q\.y\+34,72,24/);
assert.match(rich,/extraButton:false/);
assert.match(rich,/newSql:false/);
assert.match(rich,/richCityV291Applied:false/);
for(const src of [rich,natural,house])new Function(src);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-house-scale-v910 ok: fence timber, house/landmark/gate/fountain scale, drawn collision, readable hero, no button/SQL');
