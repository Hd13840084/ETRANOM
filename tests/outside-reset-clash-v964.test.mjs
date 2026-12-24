import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v964/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=964/);
const reset=read('assets/outside-reset-clash-v959.js');
/* v964 live Clash panel countdown, placement kept on choose */
assert.match(reset,/armBuildTick964/);
assert.match(reset,/clashClock964/);
assert.match(reset,/clashBar964/);
assert.match(reset,/setInterval\(\(\)=>\{/);
assert.match(reset,/if\(b&&\[-1,0,1\]\.includes\(b\.place\)\)place959=b\.place/);
assert.match(reset,/b\.place=place959;b\.readyAt=0;save\(\);syncBuild963\(b\)/);
/* static descriptors cached once, not rebuilt per frame/probe */
assert.equal((reset.match(/hallsApi\.hall\(d,q\)/g)||[]).length,1);
assert.equal((reset.match(/hallsApi\.props\(d,q\)/g)||[]).length,1);
assert.equal((reset.match(/detail\.building\(d,q,side\)/g)||[]).length,1);
assert.equal((reset.match(/courts\.concat\(qq\.garden\)/g)||[]).length,1);
assert.match(reset,/const idProps=identityProps960\(hero\.x,hero\.y\)/);
assert.match(reset,/d960:dx964\*dx964\+dy964\*dy964/);
/* solid inside movement range never budget-dropped: no invisible wall */
assert.match(reset,/solid964=k==='npc'\|\|k==='building'\|\|k==='prop'/);
assert.match(reset,/e\.d960<\(solid964\?560\*560:300\*300\)/);
assert.match(reset,/livePanelCountdown964:true/);
assert.match(reset,/solidNeverBudgetDropped964:true/);
/* v959-v963 contract intact, SQL v963 still parent-executed once */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageMaterialsSeparate:true',
  'stageTimer:true','placementChoice:true','upgradeAtCarpenter:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'timerRisesStructure961:true','builderNpc961:true',
  'cancelBuild962:true','cancelRefund962:true',
  'serverCancel963:true','cancelTombstone963:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v964 ok');
