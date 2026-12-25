import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1317;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1317.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1317'));assert(!idx.includes('?v=1316'));
assert(idx.includes('assets/animation-frames-v1317.js?v=1317'));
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
assert.equal(audit.attack42Frames,10*8*36);assert.equal(audit.attack44Frames,10*8*44);assert.equal(audit.attack44Duplicates,0);assert.equal(audit.attack45Frames,10*8*48);assert.equal(audit.attack47Frames,10*8*56);assert.equal(audit.attack45Duplicates,0);assert.equal(audit.attack47Duplicates,0);
/* attack 56 frames: spawn only release frame 24, gunner bullet/no shield/no bow */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<56;f++){const a=api.attack47(cls,(f+.5)/56,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack47('gunner',24.5/56,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.equal(g.bow,false);assert.equal(g.frame,24);assert.deepEqual(g.origin,{x:40,y:-48});
assert.equal(api.attack47('gunner',24.5/56,'w').origin.x,-40);
assert.equal(api.attack47('ranger',24.5/56,'e').projectile,'arrow');
assert.equal(api.attack47('assassin',24.5/56,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget47(60).tier,'full');
assert.equal(api.fpsBudget47(30).tier,'mid');
const low=api.fpsBudget47(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose47('hero',live,.25,undefined,3);
const p2=api.pose47('hero',live,.26,undefined,3);
assert.equal(p1,p2); /* pose45 cache short-circuit returns same object */assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky47(e).active,true);assert.equal(api.sky47(e).side,0);
assert.equal(api.sky47(e).remainText,'15:00');
assert.equal(api.sky47(e+16*60000).active,false);
assert.equal(api.sky47(e+90*60000).side,1);
assert.equal(api.sky47(e+270*60000).side,3);
assert.equal(api.sky47(e+270*60000).label.readable,true);assert.equal(api.sky47(e).nextSide,1);assert.equal(api.sky47(e).emoji,false);assert.equal(api.sky47(e).textFitsMinimap,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload47([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload47([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload47([]),null);
assert.equal(api.shouldWritePosition47({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:1024,py:1668,pscene:'in'},'u'),false);
assert.equal(api.shouldWritePosition47({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:900,py:1200,pscene:'in'},'u'),true);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody47(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody47(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign47({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign47({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign47({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion47(race,'gunner',70,130,false,{});
 assert(p.H>=105&&p.H<=111,race+' H'+p.H);assert(p.W>=81&&p.W<=91,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.85,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit47(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.0001);
const gun=api.gun47(100,124);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=40&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=14&&gun.gripX<=18);assert.equal(gun.muzzleX,40);
assert(danger.includes('gun47'));assert(danger.includes('labelY'));assert(danger.includes('equipSig:_itemSig1301'));assert(danger.includes('labelY*hs+28'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('__fpsNow1317'));assert(idx.includes('fpsBudget47'));assert(idx.includes('unmoved stale tab never writes'));assert(idx.includes('shouldWritePosition47'));assert(idx.includes('position keeps its own'));assert(idx.includes('bounds clamp only'));assert(danger.includes('push1308'));assert(danger.includes('remove1308'));assert(danger.includes('pose47'));assert(danger.includes('_sheets1308'));assert(danger.includes('_gunnerMature1309'));assert(danger.includes('never bow/shield'));assert(danger.includes('first frame fragmented'));assert(danger.includes('labelY*hs+28'));assert(danger.includes('exit label over body'));assert(danger.includes('never shadow-only'));assert(danger.includes('no second cloak piece'));assert(idx.includes('never purple bow'));assert(idx.includes('rel="preload"'));assert(danger.includes('composed rifle muzzle'));assert(!danger.includes('☁️ جزیره'));assert(danger.includes('detached boots kept'));assert(danger.includes('west text never partial'));assert(idx.includes('exit plate below exit ring'));assert(idx.includes('minimap black blocks'));assert(idx.includes('building+photo in bg key'));
assert.equal(api.CUSTOM_FIELDS47.length,28);
assert.notEqual(api.customSignature47({gender:'مرد'}),api.customSignature47({gender:'زن'}));
assert.equal(api.fpsBudget47(3),api.fpsBudget47(4)); /* cached budget object */
assert.equal(api.shouldWritePosition47({px:1,py:2,pscene:'in',pbuilding:'market',posAt:300},{px:1,py:2,pscene:'in',pbuilding:'market',posAt:200},{px:1,py:2,pscene:'in',pbuilding:'clinic'},'u'),true);
assert(danger.includes('never shadow-only'));assert(danger.includes('gunner cell cropped at hand'));assert(idx.includes('never purple bow'));assert(!danger.includes('_cropGun1312'));
console.log('v1317 animation frames PASS');
assert(fs.readFileSync('assets/animation-frames-v1316.js','utf8').includes('root.__animFrames1316=api'));assert(fs.readFileSync('assets/animation-frames-v1317.js','utf8').includes('root.__animFrames1317=api'));assert.equal(globalThis.__animFrames1317,api);assert(danger.includes('guarantee body under design every state'));assert(danger.includes('__vis1317'));
assert(danger.includes('exactly one gun total'));assert(danger.includes('never empty design'));assert(danger.includes('_leg1313<22'));assert(danger.includes('label(1540,1748'));assert(idx.includes('+430,1748'));

assert(idx.includes('props only while photo loads'));assert(idx.includes('single arc only'));assert.equal(api.BODY47.propsOnlyWhenNoPhoto,true);assert.equal(api.BODY47.singleExitArc,true);
assert(danger.includes('HUGE long diagonal inherent gun'));assert(danger.includes('moving flag/vis/design can all lie'));assert(danger.includes('central body/leg zone'));assert(idx.includes('x.scale(.38,.38)'));assert.equal(api.BODY47.propScale,.38);

assert(idx.includes('assets/animation-frames-v1315.js?v=1317'));assert(idx.includes('assets/animation-frames-v1316.js?v=1317'));assert(idx.indexOf('animation-frames-v1315')<idx.indexOf('animation-frames-v1316'));assert(idx.indexOf('animation-frames-v1316')<idx.indexOf('animation-frames-v1317'));assert(idx.includes('load-chain root'));assert(api.pose47('hero',live,.25,undefined,3));assert(api.sky47(e));
assert(danger.includes('guarantee body under design every state'));assert(danger.includes('hero.dir||1'));
