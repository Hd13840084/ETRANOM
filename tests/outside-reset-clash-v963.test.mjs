import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v988/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=988/);
assert.match(idx,/cancelled963:b\.cancelled963/);
const reset=read('assets/outside-reset-clash-v959.js');
/* v963 server cancel + tombstone + timer/placement sync */
assert.match(reset,/etranom_house_build_cancel_v963/);
assert.match(reset,/etranom_house_build_sync_v963/);
assert.match(reset,/cancelled963:tomb963/);
assert.match(reset,/server963=true/);
assert.match(reset,/syncBuild963\(b\)/);
assert.match(reset,/serverCancel963:true,cancelTombstone963:true/);
assert.match(reset,/sqlFile963:'database\/etranom-outside-clash-cancel-v963\.sql'/);
const audit=read('assets/audit-fixes-v784.js');
assert.match(audit,/etranom_house_state_v963/);
assert.match(audit,/cancelled build never resurrects/);
assert.match(audit,/same963\?\+local963\.readyAt/);
const sql=read('database/etranom-outside-clash-cancel-v963.sql');
assert.match(sql,/etranom_house_build_cancel_v963\(\)/);
assert.match(sql,/stage = b\.stage \+ 1 and amount > 0/);
assert.match(sql,/delete from public\.etranom_house_builds_v253/);
assert.match(sql,/etranom_house_build_sync_v963/);
assert.match(sql,/add column if not exists ready_at/);
assert.match(sql,/stage = b\.stage \+ 1;/);
assert.match(sql,/grant execute on function public\.etranom_house_build_cancel_v963\(\) to authenticated/);
/* v959-v962 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true','placementChoice:true',
  'accountHeroResourcesUntouched:true','extraButton:false',
  'cleanFrameCap960:true','placementMovesHouse960:true',
  'timerRisesStructure961:true','builderNpc961:true',
  'cancelBuild962:true','cancelRefund962:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v963 ok');
