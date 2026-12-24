import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v966/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=966/);
const reset=read('assets/outside-reset-clash-v959.js');
/* v966 Clash builder-busy integrity */
assert.match(reset,/builderBusyLock966:true/);
assert.match(reset,/placementLockedWhileBuilding966:true/);
assert.match(reset,/rechooseKeepsTimer966:true/);
assert.match(reset,/finishFailureKeepsTimer966:true/);
assert.match(reset,/سازنده مشغول است/);
assert.match(reset,/const keepReady966=active966\?before966\.readyAt\|\|0:0/);
assert.match(reset,/b\.place=keepPlace966;b\.readyAt=keepReady966/);
assert.match(reset,/else b2\.readyAt=landed966/);
assert.doesNotMatch(reset,/b\.place=place959;b\.readyAt=0;save\(\);syncBuild963\(b\);/);
/* v959-v965 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageMaterialsSeparate:true',
  'stageTimer:true','placementChoice:true','upgradeAtCarpenter:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'timerRisesStructure961:true','builderNpc961:true',
  'cancelBuild962:true','serverCancel963:true',
  'livePanelCountdown964:true','singleConstructionLabel965:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v966 ok');
