import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
assert.ok(!idx.includes('outside-fps-collision-house-v905.js'),'deleted in v996');
const reset=read('assets/outside-reset-clash-v959.js');
const house=read('assets/outside-house-v904.js');
/* v967 placement inside fence + exact drawn construction collision */
for(const k of ['placementInsideFence967:true','yardPlotRelative967:true',
  'timerFootprints967:true','constructionFootprintsSolid967:true',
  'gateLaneOpen967:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.doesNotMatch(reset,/\(b\.place\|\|0\)\*70/);
assert.doesNotMatch(house,/place\|\|0\)\*70/);
assert.match(reset,/constructionFootprints968\(pq\)/);
/* functional: load the real footprint table */
const ctx={window:{},console,
  houseStageMats:()=>[{key:'wood',n:10},{key:'stone',n:10}],
  drawConstruction253:null};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(house,ctx);
const fp=ctx.window.__constructionFootprints907;
assert.equal(typeof fp,'function');
const q={x:1000,y:1000};
for(const place of[-1,0,1]){
  const early=fp(q,1,1,{wood:10,stone:10},
    {place,readyAt:Date.now()+120000});
  const late=fp(q,1,1,{wood:10,stone:10},
    {place,readyAt:Date.now()-1000});
  assert.ok(late.filter(p=>p.y===q.y-28).length>
    early.filter(p=>p.y===q.y-28).length,'timer reveals posts');
  for(const p of late){
    assert.ok(Math.abs(p.x-q.x)<=146,'inside fence/lane '+p.x);
    assert.ok(!(Math.abs(p.x-q.x)<40&&p.y>q.y),
      'entrance path open');
  }
  /* piles stay plot-relative whatever the placement */
  const piles=late.filter(p=>p.y===q.y+72||p.y===q.y+58);
  for(const p of piles)assert.ok(Math.abs(p.x-q.x)<=146);
}
const facade=fp(q,1,4,{wood:10,stone:10},
  {place:1,readyAt:Date.now()-1000});
assert.ok(facade.some(p=>p.x===q.x-132&&p.y===q.y+72),
  'drawn lantern footprint');
assert.ok(facade.some(p=>p.x===q.x-118&&p.y===q.y+96),
  'drawn bench footprint');
/* v959-v966 contract intact */
for(const k of ['plotsPerDistrict:10','totalActivePlots:100',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageMaterialsSeparate:true',
  'stageTimer:true','placementChoice:true','upgradeAtCarpenter:true',
  'accountHeroResourcesUntouched:true',
  'timerRisesStructure961:true','builderNpc961:true',
  'cancelBuild962:true','serverCancel963:true',
  'livePanelCountdown964:true','singleConstructionLabel965:true',
  'builderBusyLock966:true'])
  assert.ok(reset.includes(k),k);
console.log('outside reset clash v967 ok');
