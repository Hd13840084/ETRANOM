import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1287.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1287'));
assert(!idx.includes('?v=1286'));
assert(idx.includes('assets/animation-frames-v1287.js?v=1287'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* v1286 roots preserved: environment, fresh start, safe damage */
assert(idx.includes('v1286 live market/danger environment disappears seconds later root'));
assert(idx.includes('v1286 fresh-start failure shows the exact error'));
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('whole character always opaque'));
assert(danger.includes('__animFrames1287.pose17'));
/* exact gait cycles per entity/speed/direction */
const contact=api.gaitFor('hero','walk',0,'e');
assert.equal(contact.footContact,true);assert.equal(contact.keyframe,true);
assert.equal(contact.contactFoot,'left');
assert.equal(api.gaitFor('hero','walk',.5,'e').contactFoot,'right');
assert.equal(api.gaitFor('hero','walk',.25,'e').passing,true);
const run=api.gaitFor('monster','run',.25,'se');
assert(run.travelX>0&&run.travelY>0);assert.equal(run.travelX,run.travelY);
assert(api.gaitFor('hero','sprint',.25,'w').stridePx>
 api.gaitFor('hero','walk',.25,'w').stridePx);
assert(api.gaitFor('boss','walk',.25,'e').frames>
 api.gaitFor('companion','walk',.25,'e').frames);
const swing=api.gaitFor('hero','run',.25,'e');
assert(swing.legSwing>0&&swing.armSwing<0); /* counter-swing */
/* exact life loops */
assert.equal(api.loopFor('jump',12/24).keyframe,true);
assert(api.loopFor('jump',.5).lift>api.loopFor('jump',0).lift);
assert.equal(api.loopFor('mine',10/20).strike,true);
assert.equal(api.loopFor('chop',10/20).strike,true);
assert.equal(api.loopFor('fish',24/26).keyframe,true);
assert.equal(api.loopFor('dance',16/32).keyframe,true);
assert.equal(api.loopFor('swim',5/20).keyframe,true);
assert.equal(api.loopFor('climb',9/18).keyframe,true);
const p=api.pose17('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true,
 running:true,cls:'gunner',dir:'se',slot:'e',combo:3,status:['burn'],
 hit:true,hits:9,roll:true,knockDir:'se',work:'mine'},.5,.62,18);
assert.equal(p.alpha,1);assert.equal(p.opaque,true);
assert.equal(p.frameBudget,'essential');assert.equal(p.keyframesKept,true);
assert.equal(p.bossPhase.phase,3);
assert(p.gait&&p.loop&&p.reaction&&p.roll);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design17({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,slot:'w',combo:2,
  attackProgress:.52,hit:true,hits:2,roll:true,knockDir:'w',moving:true,
  running:true,work:'gather',
  live:{attacking:true,combo:2,vx:-1,vy:0,moving:true,hit:true,roll:true},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);assert(d.gait&&d.loop);
 assert.equal(d.labelAnchor.dx,0)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.labelDrift,0);assert.equal(audit.entityCount,5);
assert.equal(audit.gunnerShield,false);assert.equal(audit.opaque,true);
assert.equal(audit.keyframesKept,true);
console.log('v1287 animation frames PASS');
