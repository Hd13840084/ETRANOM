import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1280.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1280'));
assert(!idx.includes('?v=1279'));
assert(idx.includes('assets/animation-frames-v1280.js?v=1280'));
assert(idx.includes('v1272 black-page root guard'));
assert(idx.includes('v1280 live green empty placeholder'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* live v1278 roots */
assert(danger.includes('v1280 live black rectangle root'));
assert(danger.includes('mx<72&&mx-mn<22'));
assert(danger.includes('v1280 live fragmented shield'));
assert(danger.includes('whole character always opaque'));
assert(danger.includes('offhand stripped on every path'));
assert(!danger.includes('?v=1279'));
/* exact state machines */
assert.equal(api.stateFor('hero',{combo:3,attacking:true}),'combo3');
assert.equal(api.stateFor('hero',{casting:true,attacking:true}),'cast');
assert.equal(api.stateFor('boss',{hp:20,max:100,alert:1}),'enrage');
assert.equal(api.stateFor('boss',{hp:50,max:100,alert:1}),'phase2');
assert.equal(api.stateFor('companion',{healing:true,attacking:true}),'heal');
assert.equal(api.stateFor('monster',{charging:true}),'charge');
assert.equal(api.stateFor('npc',{crafting:true}),'craft');
assert.equal(api.bossPhase(90,100),'phase1');
assert.equal(api.chainNext('combo4',4,100),'combo1');
assert.equal(api.chainNext('combo2',2,2000),'idle');
assert.equal(api.dirFor(1,0),'e');
assert.equal(api.dirFor(0,1),'s');
assert.equal(api.dirFor(-1,-1),'nw');
const p1=api.pose10('boss',{hp:20,max:100,alert:1,vx:1,vy:0},.5,.5,60);
const p2=api.pose10('boss',{hp:20,max:100,alert:1,vx:1,vy:0},.505,.5,60);
assert.equal(p1,p2);assert.equal(p1.alpha,1);assert.equal(p1.opaque,true);
assert.equal(p1.state,'enrage');
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design10({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,
  attackProgress:.4,live:{attacking:true,combo:3,vx:-1,vy:0},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);assert.equal(d.state,'combo3')}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.entityCount,5);assert.equal(audit.gunnerShield,false);
assert.equal(audit.opaque,true);assert(audit.poseHits>0);
assert(audit.poseCacheSize<=192);
console.log('v1280 animation frames PASS');
