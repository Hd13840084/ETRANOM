import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
for(const v of [1270])globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1277.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1277'));
assert(!idx.includes('?v=1276'));
assert(idx.includes('assets/animation-frames-v1277.js?v=1277'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* live v1275 roots in real draw path */
assert(danger.includes('colour-distance to sampled sheet background'));
assert(danger.includes('exact aspect preserved'));
assert(danger.includes('gun grip overlaps hand'));
assert(danger.includes('synthetic belt removed'));
assert(danger.includes('black oval softened'));
assert(danger.includes('half-steps, half the precomposed rebuilds'));
assert(!danger.includes("id:armorEq.id+'-belt'"));
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design7({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,fps:60,hitIndex:3,step:2,
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.aspectPreserved,true);assert.equal(d.extraPiece,false);
 assert.equal(d.blackOval,false);assert.equal(d.wholeCharacter,true)}
for(const ent of['hero','npc','monster','boss','companion']){
 const s=api.sequenceFor(ent,1);
 assert.equal(s.entity,ent);assert(s.anim);assert(s.next);
 assert.equal(s.exact,true)}
assert.equal(api.sequenceFor('boss',4).anim,'enrage');
assert.equal(api.sequenceFor('companion',2).anim,'companionHeal');
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.entityCount,5);assert.equal(audit.gunnerShield,false);
assert.equal(audit.opaque,true);assert.equal(audit.aspectPreserved,true);
console.log('v1277 animation frames PASS');
