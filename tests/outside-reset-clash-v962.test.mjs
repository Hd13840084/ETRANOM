import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v965/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=965/);
const reset=read('assets/outside-reset-clash-v959.js');
/* v962 Clash cancel: existing panel only, two-step, full refund */
assert.match(reset,/v962 Clash cancel/);
assert.match(reset,/window\.cancelHouseBuild962=async function/);
assert.match(reset,/cancelArm962=Date\.now\(\)/);
assert.match(reset,/Date\.now\(\)-cancelArm962>15000/);
assert.match(reset,/matGive962\(m\.key,got\)/);
assert.match(reset,/Math\.min\(m\.n,\(b\.delivered\|\|\{\}\)\[m\.key\]\|\|0\)/);
assert.match(reset,/const keep=myPlot\(\)\?myPlot\(\)\.type\|\|0:0/);
assert.match(reset,/complete:true,place:b\.place\|\|0/);
assert.match(reset,/cancelBuild962:true,cancelRefund962:true/);
/* refund inverse of matTake keys */
assert.match(reset,/key==='skin'\)S\.skin=\(S\.skin\|\|0\)\+n/);
assert.match(reset,/S\.loot\.shard=\(S\.loot\.shard\|\|0\)\+n/);
assert.match(reset,/S\.mats\[key\]=\(S\.mats\[key\]\|\|0\)\+n/);
/* v959-v961 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true','placementChoice:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'cleanFrameCap960:true','placementMovesHouse960:true',
  'timerRisesStructure961:true','builderNpc961:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v962 ok');
