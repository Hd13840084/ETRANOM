import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1279.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1279'));
assert(!idx.includes('?v=1278'));
assert(idx.includes('assets/animation-frames-v1279.js?v=1279'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* live v1277 roots */
assert(danger.includes('denseBBox1279'));
assert(danger.includes('stray background pixels stretched bbox'));
assert(danger.includes('enclosed near-background pockets cleared'));
assert(danger.includes('narrow tall vest inside torso'));
assert(danger.includes('helmet sits on head'));
assert(danger.includes('gun on ground: grip at hand height'));
assert(danger.includes('equipment scaled to real body height'));
assert(danger.includes('detached label: sits on the head'));
assert(danger.includes('whole character always opaque'));
assert(danger.includes('offhand stripped on every path'));
assert(!danger.includes('?v=1278'));
/* exact battle timeline */
assert.equal(api.timelineFor('hero','strike',.1).phase,'windup');
assert.equal(api.timelineFor('hero','strike',.4).phase,'strike');
assert.equal(api.timelineFor('hero','strike',.9).phase,'recovery');
assert(api.timelineFor('boss','strike',.55).hitStop>0);
assert.equal(api.timelineFor('boss','strike',.1).hitStop,0);
assert(api.timelineFor('monster','hit',.2).recoil!==0);
for(const e of api.ENTITIES){
 const t=api.timelineFor(e,'strike',.5);
 assert(Math.abs(t.windup+t.strike+t.recovery-1)<1e-9,e)}
/* status layers + FPS budget */
assert.equal(api.statusLayers(['burn','heal','rage'],.5,60).length,3);
assert.deepEqual(api.statusLayers(['burn','heal','rage'],.5,18)
 .map(l=>l.id),['burn']);
assert.equal(api.bucketTier(60),48);
assert.equal(api.bucketTier(40),24);
assert.equal(api.bucketTier(18),12);
/* adaptive pose cache reuses, opaque */
const p1=api.pose9('boss',{state:'attack',hp:20,max:100},.5,.5,60);
const p2=api.pose9('boss',{state:'attack',hp:20,max:100},.505,.5,60);
assert.equal(p1,p2);assert.equal(p1.alpha,1);assert.equal(p1.opaque,true);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design9({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,
  attackProgress:.4,live:{state:'attack',alert:1},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);
 assert(!d.statusLayers.some(l=>l.id==='heal'))}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.entityCount,5);assert.equal(audit.gunnerShield,false);
assert.equal(audit.opaque,true);assert(audit.poseHits>0);
assert(audit.poseCacheSize<=224);
console.log('v1279 animation frames PASS');
