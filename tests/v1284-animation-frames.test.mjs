import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1284.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1284'));
assert(!idx.includes('?v=1283'));
assert(idx.includes('assets/animation-frames-v1284.js?v=1284'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* v1282 environment/minimap/shield roots preserved */
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(danger.includes('v1282 live blue shield piece root'));
assert(!danger.includes('?v=1283'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('whole character always opaque'));
/* v1284 live v1282/v1283 roots: environment/labels/shield/minimap/FPS */
assert(idx.includes('v1284 live v1282 environment disappears seconds later root'));
assert(idx.includes('v1284 live v1282 floating labels root'));
assert(idx.includes('v1284 live v1282 minimap black blocks root'));
const mapRoot=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(mapRoot.includes('v1284 live v1282 environment disappears root'));
assert(mapRoot.includes('staticLayer1245.size>2'));
assert(danger.includes('v1284 live v1282 blue shield root'));
/* exact status tick frames */
assert.equal(api.statusFor('burn',6/24).tick,true);
assert.equal(api.statusFor('burn',7/24).tick,false);
assert.equal(api.statusFor('burn',7/24).nextTick,12);
assert.equal(api.statusFor('freeze',12/36).lock,true);
assert.equal(api.statusFor('stun',8/24).react,'sway');
assert.equal(api.statusFor('heal',8/24).tick,true);
assert.equal(api.statusFor('nope',0),null);
/* projectile flight synced to strike frame, class-locked piece */
const shot=api.projectileFor('gunner','hero',12/24);
assert.equal(shot.piece,'bullet');assert.equal(shot.phase,'launch');
assert.equal(shot.keyframe,true);assert.equal(shot.casing,true);
assert.equal(api.projectileFor('gunner','hero',13/24).phase,'impact');
assert.equal(api.projectileFor('archer','hero',0).piece,'arrow');
assert.equal(api.projectileFor('wizard','hero',0).piece,'staffMagic');
assert.equal(api.projectileFor('gunner','hero',0,'spear throw').piece,'spear');
assert.equal(api.projectileFor('warrior','hero',0).piece,'none');
/* 8-direction strike arc */
assert.equal(api.arcFor('se',.5).angle,45);
assert.equal(api.arcFor('w',.5).mirror,true);
assert.equal(api.arcFor('n',1).sweep,55);
/* death/revive frame sequences */
assert.equal(api.deathFor('boss','death',20/48).phase,'settle');
assert.equal(api.deathFor('boss','death',20/48).keyframe,true);
assert.equal(api.deathFor('hero','revive',0).phase,'rise');
assert.equal(api.deathFor('monster','death',23/24).phase,'soul');
const p=api.pose14('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true,
 cls:'gunner',dir:'se',status:['burn','freeze']},.5,.62,18);
assert.equal(p.alpha,1);assert.equal(p.opaque,true);
assert.equal(p.frameBudget,'essential');assert.equal(p.keyframesKept,true);
assert.equal(p.locked,true);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design14({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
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
console.log('v1284 animation frames PASS');
