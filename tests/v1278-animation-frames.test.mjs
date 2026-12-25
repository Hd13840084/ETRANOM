import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1278.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1278'));
assert(!idx.includes('?v=1277'));
assert(idx.includes('assets/animation-frames-v1278.js?v=1278'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
assert(danger.includes('whole character always opaque'));
assert(danger.includes('one walk body while moving'));
assert(danger.includes('grip overlaps hand/torso'));
assert(danger.includes('flat torso vest'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('soft small contact shadow'));
assert(!danger.includes('?v=1277'));
/* exact entity states */
assert.equal(api.stateFor('boss',{state:'attack',hp:90,max:100}),'strike');
assert.equal(api.stateFor('boss',{state:'attack',hp:50,max:100}),'phase2');
assert.equal(api.stateFor('boss',{state:'attack',hp:20,max:100}),'enrage');
assert.equal(api.bossPhase(20,100),3);
assert.equal(api.stateFor('monster',{state:'chase'}),'run');
assert.equal(api.stateFor('monster',{state:'hurt'}),'hit');
assert.equal(api.stateFor('companion',{healing:true,attacking:true}),'cast');
assert.equal(api.stateFor('companion',{attacking:true}),'strike');
assert.equal(api.stateFor('npc',{near:true}),'interact');
assert.equal(api.stateFor('npc',{working:true}),'work');
/* quantized pose cache reuses, opaque */
const p1=api.pose8('boss',{state:'attack',hp:20,max:100},.5);
const p2=api.pose8('boss',{state:'attack',hp:20,max:100},.51);
assert.equal(p1,p2);assert.equal(p1.alpha,1);assert.equal(p1.opaque,true);
assert.equal(p1.phase,3);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design8({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:60,hitIndex:3,step:2,
  live:{state:'attack',alert:1},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.entityCount,5);assert.equal(audit.gunnerShield,false);
assert.equal(audit.opaque,true);assert(audit.poseHits>0);
assert(audit.poseCacheSize<=192);
console.log('v1278 animation frames PASS');
