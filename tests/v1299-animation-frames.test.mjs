import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1298;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1299.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1299'));assert(!idx.includes('?v=1298'));
assert(idx.includes('assets/animation-frames-v1299.js?v=1299'));
for(const f of['races-approved-a','races-approved-b','races-approved-c','custom-approved-body','custom-approved-face','custom-approved-details'])
 assert(fs.statSync('assets/'+f+'-v1299.webp').size>500000,f);
assert.equal(Object.keys(api.RACE_CELL).length,30);
for(const race of globalThis.__animCombos1270.RACES){
 for(let state=0;state<6;state++){const c=api.raceCellFor(race,state);
  assert(c.file.includes('races-approved'));assert.equal(c.spriteCut,true);assert.equal(c.blackFrame,false)}}
assert.equal(api.CUSTOM_FIELDS.length,28);
const base={gender:'مرد',height:'متوسط',build:'ورزشی'};
const d0=api.design29({race:'human',cls:'gunner',custom:base,items:{weapon:'rifle-1',offhand:'shield-1'}});
assert.equal(d0.shield,false);assert.equal(d0.offhand,null);
assert.equal(d0.proportions.H,142);assert.equal(d0.proportions.gunW,34);
for(const [k] of api.CUSTOM_FIELDS){
 const cu={...base};cu[k]=cu[k]==='زن'?'مرد':(k==='gender'?'زن':1);
 const d=api.design29({race:'orc',cls:'warrior',custom:cu,items:{weapon:'axe-1'}});
 assert.notEqual(d.key,api.design29({race:'orc',cls:'warrior',custom:base,items:{weapon:'axe-1'}}).key,k)}
assert.notEqual(api.customFor('human','gunner',{gender:'مرد'},0).col,
 api.customFor('human','gunner',{gender:'زن'},0).col);
assert(api.customFor('human','gunner',{height:'غول‌پیکر'},0).heightScale>
 api.customFor('human','gunner',{height:'کوتاه'},0).heightScale);
assert(api.previewStyle('human',{gender:'زن'},'gunner').includes('custom-approved-body-v1299'));
assert(danger.includes('approvedFrame1299'));assert(danger.includes('__animFrames1299.pose29'));
assert(danger.includes('v1299 live v1298 hero smaller than NPC fragmented legs root'));
assert(danger.includes('v1299 live v1298 long diagonal gun root'));
assert(danger.includes('lazy selected sheet only'));
assert(danger.includes('customSignature(cu)'));
const audit=api.audit({itemCount:1181});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.races,30);assert.equal(audit.raceRows,30);assert.equal(audit.classes,10);
assert.equal(audit.customFields,28);assert(audit.streamed>=50000);
assert.equal(audit.uniqueStreamed,audit.streamed);assert.equal(audit.duplicates,0);
assert.equal(audit.shieldLeaks,0);assert.equal(audit.labelDrift,0);
assert.equal(audit.raceSheetsApplied,true);assert.equal(audit.customSheetsApplied,true);
assert.equal(audit.catalogue.catalogueTotal,1181);assert.equal(audit.catalogue.omitted,0);
assert(BigInt(audit.combinations)>1000000000n);
console.log('v1299 animation frames PASS');
