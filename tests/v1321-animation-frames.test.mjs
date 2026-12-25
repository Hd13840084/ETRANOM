import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1321;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1321.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),cityIn=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1321'));assert(!idx.includes('?v=1320'));
assert(idx.includes('assets/animation-frames-v1321.js?v=1321'));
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
assert.equal(audit.attack42Frames,10*8*36);assert.equal(audit.attack44Frames,10*8*44);assert.equal(audit.attack44Duplicates,0);assert.equal(audit.attack45Frames,10*8*48);assert.equal(audit.attack47Frames,10*8*56);assert.equal(audit.attack48Frames,10*8*60);assert.equal(audit.attack49Frames,10*8*64);assert.equal(audit.attack49Duplicates,0);assert.equal(audit.attack51Frames,10*8*72);assert.equal(audit.attack51Duplicates,0);assert.equal(audit.attack45Duplicates,0);assert.equal(audit.attack47Duplicates,0);assert.equal(audit.attack48Duplicates,0);
/* attack 72 frames: spawn only release frame 32, gunner bullet/no shield/no bow */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<72;f++){const a=api.attack51(cls,(f+.5)/72,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack51('gunner',32.5/72,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.equal(g.bow,false);assert.equal(g.frame,32);assert.deepEqual(g.origin,{x:35,y:-46});
assert.equal(api.attack51('gunner',32.5/72,'w').origin.x,-35);
assert.equal(api.attack51('ranger',32.5/72,'e').projectile,'arrow');
assert.equal(api.attack51('assassin',32.5/72,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget51(60).tier,'full');
assert.equal(api.fpsBudget51(30).tier,'mid');
const low=api.fpsBudget51(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose51('hero',live,.25,undefined,3);
const p2=api.pose51('hero',live,.26,undefined,3);
assert.equal(p1,p2); /* pose45 cache short-circuit returns same object */assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky51(e).active,true);assert.equal(api.sky51(e).side,0);
assert.equal(api.sky51(e).remainText,'15:00');
assert.equal(api.sky51(e+16*60000).active,false);
assert.equal(api.sky51(e+90*60000).side,1);
assert.equal(api.sky51(e+270*60000).side,3);
assert.equal(api.sky51(e+270*60000).label.readable,true);assert.equal(api.sky51(e).nextSide,1);assert.equal(api.sky51(e).emoji,false);assert.equal(api.sky51(e).textFitsMinimap,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload51([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload51([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload51([]),null);
assert.equal(api.shouldWritePosition51({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:1024,py:1668,pscene:'in'},'u'),false);
assert.equal(api.shouldWritePosition51({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:900,py:1200,pscene:'in'},'u'),true);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody51(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody51(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign51({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign51({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign51({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion51(race,'gunner',70,130,false,{});
 assert(p.H>=96&&p.H<=102,race+' H'+p.H);assert(p.W>=72&&p.W<=82,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.85,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit51(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.00005);
const gun=api.gun51(100,124);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=35&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=14&&gun.gripX<=18);assert.equal(gun.muzzleX,35);
assert(danger.includes('gun50'));assert(danger.includes('labelY'));assert(danger.includes('equipSig:_itemSig1301'));assert(danger.includes('labelY*hs+38'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('__fpsNow1321'));assert(idx.includes('fpsBudget51'));assert(idx.includes('unmoved stale tab never writes'));assert(idx.includes('shouldWritePosition51'));assert(idx.includes('position keeps its own'));assert(idx.includes('bounds clamp only'));assert(danger.includes('push1308'));assert(danger.includes('remove1308'));assert(danger.includes('pose51'));assert(danger.includes('_sheets1308'));assert(danger.includes('_gunnerMature1309'));assert(danger.includes('never bow/shield'));assert(danger.includes('first frame fragmented'));assert(danger.includes('labelY*hs+38'));assert(danger.includes('exit label over body'));assert(danger.includes('never shadow-only'));assert(danger.includes('no second cloak piece'));assert(idx.includes('never purple bow'));assert(idx.includes('rel="preload"'));assert(danger.includes('composed rifle muzzle'));assert(!danger.includes('☁️ جزیره'));assert(danger.includes('detached boots kept'));assert(danger.includes('west text never partial'));assert(idx.includes('exit plate below exit ring'));assert(idx.includes('minimap black blocks'));assert(idx.includes('building+photo in bg key'));
assert.equal(api.CUSTOM_FIELDS51.length,28);
assert.notEqual(api.customSignature51({gender:'مرد'}),api.customSignature51({gender:'زن'}));
assert.equal(api.fpsBudget51(3),api.fpsBudget51(4)); /* cached budget object */
assert.equal(api.shouldWritePosition51({px:1,py:2,pscene:'in',pbuilding:'market',posAt:300},{px:1,py:2,pscene:'in',pbuilding:'market',posAt:200},{px:1,py:2,pscene:'in',pbuilding:'clinic'},'u'),true);
assert(danger.includes('never shadow-only'));assert(danger.includes('gunner cell cropped at hand'));assert(idx.includes('never purple bow'));assert(!danger.includes('_cropGun1312'));
console.log('v1321 animation frames PASS');
assert(fs.readFileSync('assets/animation-frames-v1321.js','utf8').includes('root.__animFrames1321=api'));assert(fs.readFileSync('assets/animation-frames-v1321.js','utf8').includes('root.__animFrames1321=api'));assert.equal(globalThis.__animFrames1321,api);
assert(idx.includes('assets/animation-frames-v1321.js?v=1321'));assert(idx.includes('assets/animation-frames-v1321.js?v=1321'));assert(idx.indexOf('animation-frames-v1320')<idx.indexOf('animation-frames-v1321'));assert(api.pose51('hero',live,.25,undefined,3));assert(api.sky51(e));
/* v1320 central crop visibility, detailed alone or guarantee alone */
assert(danger.includes('__detailed1320'));assert(danger.includes('getImageData(45,115,130,145)'));assert(danger.includes('_vis1320>=90'));assert(danger.includes('_head1320>=8'));assert(danger.includes('_torso1320>=25'));assert(danger.includes('_leg1320>=18'));
assert(danger.includes('detailed design alone or detailed guarantee alone'));assert(!danger.includes('guarantee body under design every state'));assert(!danger.includes('__vis1318'));
assert(danger.includes('exactly one short horizontal gun, never bow/shield/pillar/double heads, never shadow-only'));assert(danger.includes('hero.dir||1'));
assert.equal(api.BODY51.labelClearance,38);
assert(idx.includes('__heroPainted1321>=_et1243'));assert(danger.includes('window.__heroPainted1321=performance.now()'));assert(cityIn.includes('x.scale(92/96,92/96)'));assert(idx.includes('x.setTransform(DPR,0,0,DPR,0,0);x.globalAlpha=1;x.globalCompositeOperation=\'source-over\';x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);try{drawHeroRing();drawHero(1)}'));assert(danger.includes('_moveLatch1321||!design||!design.__detailed1320'));assert(danger.includes('walking guarantee alone, design never over it'));assert(!danger.includes('v1320 stamp at drawHero entry'));assert(danger.includes('v1320 stamp only after body painted'));assert(danger.includes('design fault guarantee1320'));

assert(danger.includes('two heads stacked'));assert(danger.includes('entered-but-alpha0'));assert(danger.includes('readable stride'));assert(idx.includes('separate far shadow'));assert(danger.includes('drawImage(design,-97,-224,194,238)'));

assert(danger.includes('__heroMove1321'));assert(danger.includes('moving latch1321'));assert(idx.includes('interior foreground repaint1321'));assert(idx.includes('scene===\'in\''));assert(danger.includes('single stable body1321'));
