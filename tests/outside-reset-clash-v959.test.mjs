import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
const core=read('assets/outside-city-v217.js');
const reset=read('assets/outside-reset-clash-v959.js');
const sql=read('database/etranom-outside-reset-v959.sql');
/* canonical formula: 10/district, 2/quarter, district layout */
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const layouts=new Set();
for(let d=1;d<=10;d++){
  const c=canonical(d);
  assert.equal(c.length,10);
  assert.equal(new Set(c).size,10);
  for(let q=0;q<5;q++)
    assert.equal(c.filter(p=>p>q*20&&p<=(q+1)*20).length,2);
  layouts.add(c.join(','));
}
assert.equal(layouts.size,10,'district layouts distinct');
assert.match(core,/function canonicalPlots959/);
assert.match(core,/activePlots959\(d\)\{return canonicalPlots959\(d\)\}/);
assert.match(core,/outsideConstructionReset:true/);
/* reset layer: clean entities, exact collision, clash build */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','invisibleWallsDeleted:true',
  'cleanEntitySet:true','clashInspired:true',
  'fiveStageVisualBuild:true','stageTimer:true',
  'placementChoice:true','upgradeAtCarpenter:true',
  'accountHeroResourcesUntouched:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.match(reset,/directCleanRenderer979:true/); assert.match(reset,/window\.__depthExtra852=cleanExtra959/);
assert.match(reset,/setHousePlace959/);
assert.match(reset,/STAGE_SEC959=\[60,120,180,300,420\]/);
/* SQL deletes only outside construction, guards canonical */
assert.match(sql,/delete from public\.etranom_outside_plots_v217/);
assert.match(sql,/delete from public\.etranom_house_builds_v253/);
assert.match(sql,/delete from public\.etranom_house_deliveries_v253/);
assert.match(sql,/etranom_outside_canonical_v959/);
assert.match(sql,/plot not active/);
assert.doesNotMatch(sql,/delete from public\.game_saves/);
assert.doesNotMatch(sql,/delete from auth\./);
/* no panel still promises 100 plots per district */
for(const f of ['outside-districts-v892','outside-districts-identity-v911',
  'outside-commons-v898','outside-landmark-guides-v897',
  'outside-workshop-v891','world-atlas-v876','social-atlas-v882'])
  assert.doesNotMatch(read('assets/'+f+'.js'),/۱۰۰ قطعه|۱۰۰۰ قطعه/,f);
console.log('outside reset clash v959 ok');
