import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
const reset=read('assets/outside-reset-clash-v959.js');
const house=read('assets/outside-house-v904.js');
/* structure rises over the timer, delivered stock only prepares */
assert.match(house,/v961 Clash build/);
assert.match(house,/return \.35\+\.65\*timed/);
assert.match(house,/return delivered\*\.35/);
assert.match(house,/\[60,120,180,300,420\]/);
/* living builder + progress bar + rearrange after complete */
assert.match(reset,/builderNpc961/);
assert.match(reset,/داران — سازنده خانه تو/);
assert.match(reset,/drawNpc\(bn\)/);
assert.match(reset,/Clash progress bar glued to stage body/);
assert.match(reset,/rearrange after complete too, like Clash/);
assert.match(reset,/timerRisesStructure961:true/);
assert.match(reset,/builderNpc961:true/);
/* builder stays inside fence opposite placed house */
assert.match(reset,/const side=\(b\.place\|\|0\)>0\?-1:1/);
assert.match(reset,/home=q\.x\+side\*104,homeY=q\.y\+104/);
/* v959/v960 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true','placementChoice:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'cleanFrameCap960:true','placementMovesHouse960:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v961 ok');
