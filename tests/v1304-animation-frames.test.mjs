import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1304;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1304.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1304'));assert(!idx.includes('?v=1303'));
assert(idx.includes('assets/animation-frames-v1304.js?v=1304'));
for(const s of ['__animFrames1304.customBody34','__animFrames1304.itemSignature34',
 '__animFrames1304.proportion34','__animFrames1304.pose34','__animFrames1304.sky34'])
 assert(danger.includes(s),s);
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.distinctBodyProfiles,30);
assert.equal(audit.raceAnimIdentities,30*74*8);
assert.equal(audit.fieldChecks,30*28);assert.equal(audit.fieldMisses,0);
assert.equal(audit.catalogueStreamed,1181*30);
assert.equal(audit.catalogueDuplicates,0);assert.equal(audit.catalogueOmitted,0);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.attackFrames,10*8*12);assert.equal(audit.attackDuplicates,0);
/* attack timeline: spawn only at release, gunner bullet no shield */
for(const cls of api.CLASSES34){
 let spawns=0;
 for(let f=0;f<12;f++){const a=api.attackTimeline34(cls,f/12,'e');
  if(a.spawn)spawns++;assert(a.phase)}
 assert.equal(spawns,1,cls)}
const g=api.attackTimeline34('gunner',3/12,'se');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.deepEqual(g.origin,{x:39,y:-46});
assert.equal(api.attackTimeline34('ranger',3/12,'e').projectile,'arrow');
/* fps budget tiers keep keyframes at low fps */
assert.equal(api.fpsBudget34(60).tier,'full');
assert.equal(api.fpsBudget34(30).tier,'mid');
const low=api.fpsBudget34(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('impact'));
/* sky deterministic orbit: epoch north active, +90min east, window 15min */
const e=api.SKY34.epoch;
assert.equal(api.sky34(e).active,true);assert.equal(api.sky34(e).side,0);
assert.equal(api.sky34(e+16*60000).active,false);
assert.equal(api.sky34(e+90*60000).side,1);
assert.equal(api.sky34(e+180*60000).side,2);
assert.equal(api.sky34(e+270*60000).side,3);
assert.notEqual(api.sky34(e).scrollKey,api.sky34(e+90*60000).scrollKey);
/* reload freshest wins exact, never teleport */
const r=api.reload34([{px:10,py:20,pscene:'city',posAt:100},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload34([]),null);
/* races/custom/items still transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody34(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody34(race,'gunner',{wings:2},0).key)}
const d=api.itemDesign34({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign34({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);
const pose=api.pose34('hero',{race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}},.25,undefined,3);
assert.equal(pose.budget.tier,'low');assert.equal(pose.alpha,1);
assert(pose.raceAnim.key.includes('orc'));
console.log('v1304 animation frames PASS');
