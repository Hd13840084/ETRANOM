import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
globalThis.__animFrames1272=require('../assets/animation-frames-v1272.js');
globalThis.__animFrames1273=require('../assets/animation-frames-v1273.js');
globalThis.__animFrames1274=require('../assets/animation-frames-v1274.js');
globalThis.__animFrames1275=require('../assets/animation-frames-v1275.js');
const api=require('../assets/animation-frames-v1276.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1276'));
assert(!idx.includes('?v=1275'));
assert(idx.includes('assets/animation-frames-v1276.js?v=1276'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* gunner no shield on any path, opaque whole character */
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design6({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,fps:60,hitIndex:3,
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert(!d.effectLayers.some(l=>l.id==='aegisBubble'),cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);assert.equal(d.overlay,false)}
/* combo chain + reset */
assert.equal(api.comboStep(1,0).step,'combo1');
assert.equal(api.comboStep(4,.2).step,'combo4');
assert.equal(api.comboStep(9,.2).step,'finisher');
assert.equal(api.comboStep(4,2).step,'combo1');
/* 8-direction hysteresis */
assert.equal(api.dirFromVector(1,0,'e').dir,'e');
assert.equal(api.dirFromVector(1,1,'e').dir,'se');
assert.equal(api.dirFromVector(0,0,'nw').dir,'nw');
assert.equal(api.dirFromVector(-1,0,'e').mirror,true);
/* entity poses: grounded idle, airborne run, shadow shrinks */
for(const ent of['hero','npc','monster','boss','companion']){
 const idle=api.poseForEntity(ent,'idle',0);
 const run=api.poseForEntity(ent,'chase',.25);
 assert.equal(idle.opaque,true,ent);
 assert(run.lift>idle.lift,ent+' run lifts');
 assert(run.shadowScale<idle.shadowScale,ent+' shadow tracks lift');
 assert([0,.25,.5,.75,1].includes(Math.abs(run.swingQ)),ent+' quarter step')}
/* hero pose + effect budget tiers */
const hp=api.poseForHero({moving:true,running:true,phase:.25,vx:1,vy:1,face:'e'});
assert.equal(hp.state,'run');assert.equal(hp.facing.dir,'se');
assert.equal(api.effectBudget(60).tier,'full');
assert.equal(api.effectBudget(30).tier,'balanced');
assert.equal(api.effectBudget(5).tier,'essential');
const low=api.design6({race:'human',cls:'gunner',anim:'attack',t:.4,fps:5,
 items:{weapon:'rifle-1'},status:['burn','shield']});
assert(low.effectLayers.length<=3);
assert(low.effectLayers.every(l=>api.ESSENTIAL_FX.includes(l.id)));
/* real draw-path wiring + FPS caches */
assert(danger.includes('poseForHero'),'hero draw path wired');
assert(danger.includes('_eqIds1276'),'cached equip ids');
assert(danger.includes('_itemLoaded1276'),'cached loaded count');
assert(!danger.includes("equipVisual1257().map(e=>e.kind"),'no per-frame equip map');
assert(full.includes('poseForEntity'),'monster/boss/companion draw path wired');
assert(idx.includes("poseForEntity('npc'"),'npc draw path wired');
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.subframes,8);assert.equal(audit.entityCount,5);
assert.equal(audit.gunnerShield,false);assert.equal(audit.opaque,true);
console.log('v1276 animation frames PASS');
