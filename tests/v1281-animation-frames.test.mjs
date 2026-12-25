import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1281.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const city=fs.readFileSync('assets/city-masterpiece-v792.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1281'));
assert(!idx.includes('?v=1280'));
assert(idx.includes('assets/animation-frames-v1281.js?v=1281'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* live v1279 roots */
assert(city.includes('v1281 live green empty root'));
assert(!city.includes("x.fillStyle='#79b84a'"));
assert(danger.includes('v1281 live black rectangle root'));
assert(danger.includes('mx<86&&mx-mn<18'));
assert(danger.includes('v1281 live fragmented shield root'));
assert(danger.includes("!String(e.id).startsWith('starter-')"));
assert(danger.includes('v1281 live floating label root'));
assert(danger.includes('v1281 live FPS1-3 root'));
assert(danger.includes('__animFrames1281.pose11'));
assert(danger.includes('whole character always opaque'));
assert(danger.includes('offhand stripped on every path'));
assert(!danger.includes('?v=1280'));
/* exact frame events */
assert.equal(api.eventsFor('hero','combo1',.1).phase,'windup');
assert.equal(api.eventsFor('hero','combo1',.45).phase,'strike');
assert.equal(api.eventsFor('hero','combo1',.52).hitStop,true);
assert.equal(api.eventsFor('hero','combo1',.6).impact,true);
assert.equal(api.eventsFor('hero','combo1',.9).phase,'recovery');
assert.equal(api.eventsFor('boss','attack',.5).phase,'strike');
assert.equal(api.eventsFor('companion','heal',.6).statusSync,true);
assert.equal(api.eventsFor('npc','idle',.5).breath,true);
assert.equal(api.eventsFor('monster','chase',.5).footfall,true);
const p1=api.pose11('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true},.5,.62,60);
const p2=api.pose11('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true},.505,.62,60);
assert.equal(p1,p2);assert.equal(p1.alpha,1);assert.equal(p1.opaque,true);
assert.equal(p1.state,'enrage');assert.equal(p1.events.phase,'impact');
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design11({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,
  attackProgress:.52,live:{attacking:true,combo:3,vx:-1,vy:0,moving:true},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);assert.equal(d.state,'combo3');
 assert.equal(d.events.hitStop,true)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.entityCount,5);assert.equal(audit.gunnerShield,false);
assert.equal(audit.opaque,true);assert(audit.poseHits>0);
assert(audit.poseCacheSize<=192);
console.log('v1281 animation frames PASS');
