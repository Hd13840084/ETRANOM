import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1283.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1283'));
assert(!idx.includes('?v=1282'));
assert(idx.includes('assets/animation-frames-v1283.js?v=1283'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* v1282 environment/minimap/shield roots preserved */
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(danger.includes('v1282 live blue shield piece root'));
assert(!danger.includes('?v=1282'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('whole character always opaque'));
/* exact battle frame contract */
const heroStrike=api.battleFor('hero','attack',12/24);
assert.equal(heroStrike.frame,12);assert.equal(heroStrike.hitStop,true);
assert.equal(heroStrike.keyframe,true);
assert.equal(heroStrike.projectileSync,true);
assert.equal(api.battleFor('hero','attack',4/24).phase,'windup');
assert.equal(api.battleFor('hero','attack',4/24).interruptible,true);
assert.equal(api.battleFor('hero','attack',16/24).comboCancel,true);
assert.equal(api.battleFor('hero','dodge',4/24).iframes,true);
assert.equal(api.battleFor('hero','parry',10/24).parryWindow,true);
assert.equal(api.battleFor('boss','enrage',12/36).phaseTransition,true);
assert.equal(api.battleFor('boss','attack',20/36).frames,36);
assert.equal(api.battleFor('companion','attack',11/24).syncOffset,-1);
assert.equal(api.battleFor('monster','attack',13/24).hitStop,true);
assert.equal(api.battleFor('npc','idle',0).phase,'breath');
const p=api.pose13('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true},.5,.62,18);
assert.equal(p.alpha,1);assert.equal(p.opaque,true);
assert.equal(p.frameBudget,'essential');assert.equal(p.keyframesKept,true);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design13({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,
  attackProgress:.52,live:{attacking:true,combo:3,vx:-1,vy:0,moving:true},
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
console.log('v1283 animation frames PASS');
