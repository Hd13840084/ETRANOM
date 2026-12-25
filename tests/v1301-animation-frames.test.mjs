import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1300;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1301.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1301'));assert(!idx.includes('?v=1300'));
assert(idx.includes('assets/animation-frames-v1301.js?v=1301'));
assert(danger.includes('__animFrames1301.customBodyFor'));
assert(danger.includes('__animFrames1301.itemSignature31'));
assert(danger.includes('__animFrames1301.pose31'));
assert(danger.includes('_sigCache1301'));
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.distinctBodyProfiles,30);
assert.equal(audit.fieldChecks,30*28);assert.equal(audit.fieldMisses,0);
assert.equal(audit.catalogueStreamed,1181*30);
assert.equal(audit.catalogueDuplicates,0);assert.equal(audit.catalogueOmitted,0);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert(BigInt(audit.combinations)>1000000000000n);
/* every race distinct body, every field changes design */
const races=globalThis.__animCombos1270.RACES;
assert.equal(new Set(races.map(r=>api.bodyProfile(r,'gunner').key)).size,30);
for(const race of races){
 const a=api.customBodyFor(race,'gunner',{},0);
 assert(a.row>=0&&a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBodyFor(race,'gunner',{gender:'زن'},0).key);
 assert.notEqual(a.key,api.customBodyFor(race,'gunner',{height:3},0).key);
 assert.notEqual(api.proportion31(race,'gunner',180,224,false,{height:0}).H,
  api.proportion31(race,'gunner',180,224,false,{height:3}).H)}
const g=api.itemDesign31({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',custom:{gender:'زن'},anim:'attack',dir:'se'});
assert.equal(g.transformsCharacter,true);assert.equal(g.shield,false);
assert.equal(g.projectile,'bullet');assert.equal(g.attackFx.blackFrame,false);
assert.equal(g.attackFx.thrownPicture,false);assert.deepEqual(g.attackFx.origin,{x:31,y:-54});
const sh=api.itemDesign31({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
for(const [kind,use] of [['consumable','drink'],['scroll','scrollCast'],['mount','mountRide'],['house','houseStage'],['quest','questGlow']]){
 const d=api.itemDesign31({itemId:'x-1',kind,race:'fairy',cls:'wizard',phase:.5});
 assert.equal(d.useAnim,use,kind);assert(d.useEffect);assert(d.usePhase)}
const p=api.proportion31('human','gunner',180,224,false,{});
assert(p.H>=142&&p.W>=84&&p.W/p.H<=0.80&&p.gunW===34&&p.gunH===15&&p.gunAngle===0);
assert(api.previewStyle31('orc',{gender:'زن'},'gunner').includes('custom-approved-body-v1299.webp?v=1301'));
console.log('v1301 animation frames PASS');
