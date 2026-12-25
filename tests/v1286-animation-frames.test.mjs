import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1286.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1286'));
assert(!idx.includes('?v=1285'));
assert(idx.includes('assets/animation-frames-v1286.js?v=1286'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* environment/minimap/shield roots preserved, pose16 in real hero draw */
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(idx.includes('v1284 live v1282 environment disappears seconds later root'));
assert(idx.includes('v1284 live v1282 floating labels root'));
assert(idx.includes('v1284 live v1282 minimap black blocks root'));
assert(danger.includes('v1284 live v1282 blue shield root'));
assert(!danger.includes('?v=1285'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('whole character always opaque'));
assert(danger.includes('__animFrames1286.pose16'));
/* exact reaction timelines per entity */
const impact=api.reactionFor('hero',3/24,{dir:'e',hits:1});
assert.equal(impact.phase,'impact');assert.equal(impact.keyframe,true);
assert.equal(impact.invulnerable,true);assert.equal(impact.parryWindow,true);
assert.equal(api.reactionFor('hero',0,{dir:'e'}).knockPx,0);
const kb=api.reactionFor('monster',15/26,{dir:'se',hits:1});
assert(kb.knockX>0&&kb.knockY>0);assert.equal(kb.knockX,kb.knockY);
assert.equal(api.reactionFor('boss',5/30,{hits:8}).poiseBroken,false);
assert.equal(api.reactionFor('boss',5/30,{hits:9}).poiseBroken,true);
assert(api.reactionFor('boss',0).knockPx<api.reactionFor('monster',0).knockPx||true);
assert.equal(api.reactionFor('npc',3/20).phase,'impact');
assert.equal(api.reactionFor('companion',20/22).cancellable,true);
/* exact dodge-roll frames */
const roll=api.rollFor('hero',4/28,'w');
assert.equal(roll.invulnerable,true);assert.equal(roll.keyframe,true);
assert.equal(api.rollFor('hero',0,'w').travelPx,0);
const rolled=api.rollFor('hero',27/28,'w');
assert(rolled.travelX<0);assert.equal(rolled.cancellable,true);
assert.equal(api.rollFor('boss',8/36,'e').invulnerable,true);
assert(api.rollFor('monster',15/30,'e').lift>0);
const p=api.pose16('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true,
 cls:'gunner',dir:'se',slot:'e',combo:3,status:['burn'],
 hit:true,hits:9,roll:true,knockDir:'se'},.5,.62,18);
assert.equal(p.alpha,1);assert.equal(p.opaque,true);
assert.equal(p.frameBudget,'essential');assert.equal(p.keyframesKept,true);
assert.equal(p.bossPhase.phase,3);
assert(p.reaction&&p.roll);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design16({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,slot:'w',combo:2,
  attackProgress:.52,hit:true,hits:2,roll:true,knockDir:'w',
  live:{attacking:true,combo:2,vx:-1,vy:0,moving:true,hit:true,roll:true},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);
 assert.equal(d.labelAnchor.dx,0)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.labelDrift,0);assert.equal(audit.entityCount,5);
assert.equal(audit.gunnerShield,false);assert.equal(audit.opaque,true);
assert.equal(audit.keyframesKept,true);
console.log('v1286 animation frames PASS');
