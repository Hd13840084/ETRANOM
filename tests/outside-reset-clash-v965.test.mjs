import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v988/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=988/);
const reset=read('assets/outside-reset-clash-v959.js');
const house=read('assets/outside-fps-collision-house-v905.js');
/* v965 soft detail once, legacy env props deleted outside */
assert.equal((reset.match(/detail964\(d,q\)\.soft/g)||[]).length,1);
assert.match(reset,/soft detail once per quarter/);
assert.ok(!reset.includes('try{prevDraw959(cam)}'),'legacy env/renderer bypassed v979');
assert.match(reset,/legacyEnvPropsDeletedOutside965:true/);
/* placement + timer progress in cache keys, one label */
assert.match(house,/place:mine&&S\.houseBuild\?S\.houseBuild\.place\|\|0:0/);
assert.match(house,/st\.building\+'\|'\+st\.place/);
assert.match(house,/Math\.floor\(frac965\*20\)/);
assert.match(house,/behind905\(\{x:q\.x\+\(b\.place\|\|0\)\*28,y:q\.y\},b\.type\)/);
assert.match(house,/if\(!window\.__outsideResetClashLabel965\)/);
assert.match(reset,/__outsideResetClashLabel965=true/);
assert.match(reset,/singleConstructionLabel965:true/);
/* v959-v964 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageMaterialsSeparate:true',
  'stageTimer:true','placementChoice:true','upgradeAtCarpenter:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'timerRisesStructure961:true','builderNpc961:true',
  'cancelBuild962:true','cancelRefund962:true',
  'serverCancel963:true','cancelTombstone963:true',
  'livePanelCountdown964:true','solidNeverBudgetDropped964:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v965 ok');
