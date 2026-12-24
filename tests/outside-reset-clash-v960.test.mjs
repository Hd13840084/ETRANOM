import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v996/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=996/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
const reset=read('assets/outside-reset-clash-v959.js');
const house=read('assets/outside-house-v904.js');
/* clean set capped + camera culled, near solids kept */
assert.match(reset,/kind960/);
assert.match(reset,/quota=\{npc:4,building:10,prop:4,soft:2,label:2\}/);
assert.match(reset,/e\.d960<\(solid964\?720\*720:300\*300\)/);
assert.match(reset,/vb\.x0-260/); /* v975 bounds cull */
assert.match(reset,/identityPropsNear968/);
assert.match(reset,/cleanFrameCap960:true/);
/* placement moves drawn house + collision, not only ring */
assert.match(house,/q=\{x:q\.x\+\(S\.houseBuild\.place\|\|0\)\*28,y:q\.y\}/);
assert.match(house,/q0\.x\+\(b\.place\|\|0\)\*28/);
assert.match(reset,/hx960=pq\.x\+\(mine&&S\.houseBuild\?/);
assert.match(reset,/placementMovesHouse960:true/);
/* v959 reset contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true',
  'accountHeroResourcesUntouched:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v960 ok');
