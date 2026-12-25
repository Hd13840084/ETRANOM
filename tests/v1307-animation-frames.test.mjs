import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1307;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1307.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1307'));assert(!idx.includes('?v=1306'));
assert(idx.includes('assets/animation-frames-v1307.js?v=1307'));
for(const s of ['__animFrames1307.customBody37','__animFrames1307.itemSignature37',
 '__animFrames1307.proportion37','__animFrames1307.pose37','__animFrames1307.sky37',
 '__animFrames1307.fit37','__animFrames1307.gun37'])
 assert(danger.includes(s),s);
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.distinctBodyProfiles,30);
assert.equal(audit.raceAnimIdentities,30*74*8);
assert.equal(audit.raceAnim36Identities,30*74*8);
assert.equal(audit.raceAnim36Duplicates,0);
assert.equal(audit.fieldChecks,30*28);assert.equal(audit.fieldMisses,0);
assert.equal(audit.field36Checks,30*28);assert.equal(audit.field36Misses,0);
assert.equal(audit.catalogueStreamed,1181*30);
assert.equal(audit.catalogueDuplicates,0);assert.equal(audit.catalogueOmitted,0);
assert.equal(audit.catalogue36,1181*30);assert.equal(audit.catalogue36Duplicates,0);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.attack36Frames,10*8*16);assert.equal(audit.attack36Duplicates,0);
/* attack 16 frames: spawn only release frame 6, gunner bullet/no shield */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<16;f++){const a=api.attack37(cls,f/16,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack37('gunner',6/16,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.deepEqual(g.origin,{x:48,y:-46});
assert.equal(api.attack37('gunner',6/16,'w').origin.x,-48);
assert.equal(api.attack37('ranger',6/16,'e').projectile,'arrow');
assert.equal(api.attack37('assassin',6/16,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget37(60).tier,'full');
assert.equal(api.fpsBudget37(30).tier,'mid');
const low=api.fpsBudget37(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose37('hero',live,.25,undefined,3);
const p2=api.pose37('hero',live,.26,undefined,3);
assert.equal(p1.swingQ,p2.swingQ);assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky37(e).active,true);assert.equal(api.sky37(e).side,0);
assert.equal(api.sky37(e).remainText,'15:00');
assert.equal(api.sky37(e+16*60000).active,false);
assert.equal(api.sky37(e+90*60000).side,1);
assert.equal(api.sky37(e+270*60000).side,3);
assert.equal(api.sky37(e+270*60000).label.readable,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload37([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload37([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload37([]),null);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody37(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody37(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign37({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign37({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign37({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion37(race,'gunner',70,130,false,{});
 assert(p.H>=116&&p.H<=128,race+' H'+p.H);assert(p.W>=92&&p.W<=106,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.85,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit37(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.12);
const gun=api.gun37(100,124);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=58&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=22);
assert(danger.includes('gun37'));assert(danger.includes('labelY'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('v1307 live v1305 minimap tiny'));assert(idx.includes('now-miniT>1400'));
console.log('v1307 animation frames PASS');
