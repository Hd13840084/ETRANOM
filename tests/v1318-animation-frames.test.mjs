import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1318;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1318.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),cityIn=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1318'));assert(!idx.includes('?v=1317'));
assert(idx.includes('assets/animation-frames-v1318.js?v=1318'));
for(const s of ['f','f',
 'f','f','f',
 'f','f'])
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
assert.equal(audit.attack40Frames,10*8*28);assert.equal(audit.attack40Duplicates,0);
assert.equal(audit.attack42Frames,10*8*36);assert.equal(audit.attack44Frames,10*8*44);assert.equal(audit.attack44Duplicates,0);assert.equal(audit.attack45Frames,10*8*48);assert.equal(audit.attack47Frames,10*8*56);assert.equal(audit.attack48Frames,10*8*60);assert.equal(audit.attack45Duplicates,0);assert.equal(audit.attack47Duplicates,0);assert.equal(audit.attack48Duplicates,0);
/* attack 60 frames: spawn only release frame 26, gunner bullet/no shield/no bow */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<60;f++){const a=api.attack48(cls,(f+.5)/60,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack48('gunner',26.5/60,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.equal(g.bow,false);assert.equal(g.frame,26);assert.deepEqual(g.origin,{x:38,y:-48});
assert.equal(api.attack48('gunner',26.5/60,'w').origin.x,-38);
assert.equal(api.attack48('ranger',26.5/60,'e').projectile,'arrow');
assert.equal(api.attack48('assassin',26.5/60,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget48(60).tier,'full');
assert.equal(api.fpsBudget48(30).tier,'mid');
const low=api.fpsBudget48(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose48('hero',live,.25,undefined,3);
const p2=api.pose48('hero',live,.26,undefined,3);
assert.equal(p1,p2); /* pose45 cache short-circuit returns same object */assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky48(e).active,true);assert.equal(api.sky48(e).side,0);
assert.equal(api.sky48(e).remainText,'15:00');
assert.equal(api.sky48(e+16*60000).active,false);
assert.equal(api.sky48(e+90*60000).side,1);
assert.equal(api.sky48(e+270*60000).side,3);
assert.equal(api.sky48(e+270*60000).label.readable,true);assert.equal(api.sky48(e).nextSide,1);assert.equal(api.sky48(e).emoji,false);assert.equal(api.sky48(e).textFitsMinimap,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload48([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload48([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload48([]),null);
assert.equal(api.shouldWritePosition48({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:1024,py:1668,pscene:'in'},'u'),false);
assert.equal(api.shouldWritePosition48({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:900,py:1200,pscene:'in'},'u'),true);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody48(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody48(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign48({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign48({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign48({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion48(race,'gunner',70,130,false,{});
 assert(p.H>=103&&p.H<=109,race+' H'+p.H);assert(p.W>=79&&p.W<=89,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.85,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit48(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.00005);
const gun=api.gun48(100,124);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=38&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=14&&gun.gripX<=18);assert.equal(gun.muzzleX,38);
assert(danger.includes('gun48'));assert(danger.includes('labelY'));assert(danger.includes('equipSig:_itemSig1301'));assert(danger.includes('labelY*hs+32'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('__fpsNow1318'));assert(idx.includes('fpsBudget48'));assert(idx.includes('unmoved stale tab never writes'));assert(idx.includes('shouldWritePosition48'));assert(idx.includes('position keeps its own'));assert(idx.includes('bounds clamp only'));assert(danger.includes('push1308'));assert(danger.includes('remove1308'));assert(danger.includes('pose48'));assert(danger.includes('_sheets1308'));assert(danger.includes('_gunnerMature1309'));assert(danger.includes('never bow/shield'));assert(danger.includes('first frame fragmented'));assert(danger.includes('labelY*hs+32'));assert(danger.includes('exit label over body'));assert(danger.includes('never shadow-only'));assert(danger.includes('no second cloak piece'));assert(idx.includes('never purple bow'));assert(idx.includes('rel="preload"'));assert(danger.includes('composed rifle muzzle'));assert(!danger.includes('☁️ جزیره'));assert(danger.includes('detached boots kept'));assert(danger.includes('west text never partial'));assert(idx.includes('exit plate below exit ring'));assert(idx.includes('minimap black blocks'));assert(idx.includes('building+photo in bg key'));
assert.equal(api.CUSTOM_FIELDS48.length,28);
assert.notEqual(api.customSignature48({gender:'مرد'}),api.customSignature48({gender:'زن'}));
assert.equal(api.fpsBudget48(3),api.fpsBudget48(4)); /* cached budget object */
assert.equal(api.shouldWritePosition48({px:1,py:2,pscene:'in',pbuilding:'market',posAt:300},{px:1,py:2,pscene:'in',pbuilding:'market',posAt:200},{px:1,py:2,pscene:'in',pbuilding:'clinic'},'u'),true);
assert(danger.includes('never shadow-only'));assert(danger.includes('gunner cell cropped at hand'));assert(idx.includes('never purple bow'));assert(!danger.includes('_cropGun1312'));
console.log('v1318 animation frames PASS');
assert(fs.readFileSync('assets/animation-frames-v1317.js','utf8').includes('root.__animFrames1317=api'));assert(fs.readFileSync('assets/animation-frames-v1318.js','utf8').includes('root.__animFrames1318=api'));assert.equal(globalThis.__animFrames1318,api);
assert(idx.includes('assets/animation-frames-v1317.js?v=1318'));assert(idx.includes('assets/animation-frames-v1318.js?v=1318'));assert(idx.indexOf('animation-frames-v1317')<idx.indexOf('animation-frames-v1318'));assert(api.pose48('hero',live,.25,undefined,3));assert(api.sky48(e));
/* v1318 visibility root: reachable metrics, detailed alone or guarantee alone */
assert(danger.includes('__detailed1318'));assert(danger.includes('_vis1318>=90'));assert(danger.includes('_head1318>=8'));assert(danger.includes('_torso1318>=25'));assert(danger.includes('_leg1318>=18'));
assert(danger.includes('detailed design alone or detailed guarantee alone'));assert(!danger.includes('guarantee body under design every state'));assert(!danger.includes('__vis1317'));
assert(danger.includes('exactly one short horizontal gun, never bow/shield/pillar, never shadow-only'));assert(danger.includes('hero.dir||1'));
assert.equal(api.BODY48.labelClearance,32);
assert(idx.includes('__heroPainted1318>=_et1243'));assert(danger.includes('window.__heroPainted1318=performance.now()'));assert(cityIn.includes('x.scale(124/96,124/96)'));
