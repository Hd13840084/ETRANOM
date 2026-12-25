import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1305;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1305.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1305'));assert(!idx.includes('?v=1304'));
assert(idx.includes('assets/animation-frames-v1305.js?v=1305'));
for(const s of ['__animFrames1305.customBody35','__animFrames1305.itemSignature35',
 '__animFrames1305.proportion35','__animFrames1305.pose35','__animFrames1305.sky35',
 '__animFrames1305.fit35'])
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
for(const cls of globalThis.__animFrames1304.CLASSES34){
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
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky35(e).active,true);assert.equal(api.sky35(e).side,0);
assert.equal(api.sky35(e+16*60000).active,false);
assert.equal(api.sky35(e+90*60000).side,1);
assert.equal(api.sky35(e+180*60000).side,2);
assert.equal(api.sky35(e+270*60000).side,3);
assert.notEqual(api.sky35(e).scrollKey,api.sky35(e+90*60000).scrollKey);
/* reload freshest wins exact, never teleport */
const r=api.reload34([{px:10,py:20,pscene:'city',posAt:100},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload34([]),null);
/* races/custom/items still transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody35(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody35(race,'gunner',{wings:2},0).key)}
const d=api.itemDesign35({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign35({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);
const pose=api.pose35('hero',{race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}},.25,undefined,3);
assert.equal(pose.budget.tier,'low');assert.equal(pose.alpha,1);
assert(pose.raceAnim.key.includes('orc'));
/* v1305 unified body: height capped, width ratio, bounded widen */
for(const race of races){const p=api.proportion35(race,'gunner',70,130,false,{});
 assert(p.H>=112&&p.H<=128,race+' H'+p.H);assert(p.W>=92&&p.W<=106,race+' W'+p.W);
 assert(p.aspect>=.70&&p.aspect<=.85,race+' aspect'+p.aspect)}
const fit=api.fit35(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.dw>=76&&fit.dw<=100);assert(fit.widen<=1.15);
assert.equal(api.cloak35('starter-cloak',92).draw,false);
assert.equal(api.cloak35('cloak-1',92).draw,true);
assert(api.cloak35('cloak-1',92).rx<=15);assert.equal(api.cloak35('cloak-1',92).shieldLike,false);
const lab=api.skyLabel35(api.sky35(globalThis.__animFrames1304.SKY34.epoch+270*60000),300,232);
assert.equal(lab.side,3);assert(lab.titlePx>=22&&lab.routePx>=18&&lab.arrowR>=17);
assert(danger.includes('starter-'));assert(danger.includes('ellipse(-swing*2,-52,15,27'));
assert(!danger.includes('ellipse(-swing*3,-50,19,34'));
assert(danger.includes("58:mature1296?40:50"));assert(danger.includes('one boot huge'));
assert(danger.includes('label centred on head'));assert(danger.includes('body never twisted'));
assert(idx.includes('interior exact place kept'));assert(idx.includes('depth tie-break'));
console.log('v1305 animation frames PASS');
