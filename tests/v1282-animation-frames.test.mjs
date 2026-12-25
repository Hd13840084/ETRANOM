import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281])
 globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1282.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const map=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1282'));
assert(!idx.includes('?v=1281'));
assert(idx.includes('assets/animation-frames-v1282.js?v=1282'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
/* live v1280 roots */
assert(map.includes('v1282 live v1280 environment disappears brown empty root'));
assert(map.includes('plateReady(plate)&&plateReady(empty)'));
assert(map.includes('never cache a partial-ready static layer'));
assert(map.includes('cityPhoto'));
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(idx.includes('v1282 live minimap black/FPS0-3 root'));
assert(danger.includes('v1282 live blue shield piece root'));
assert(danger.includes('g.ellipse(0,-54,13,21,0,0,7);g.clip()'));
assert(danger.includes('region armour is armour, never a shield'));
assert(danger.includes('v1282 live blue shield/fragmented equipment root'));
assert(danger.includes('v1282 FPS root'));
assert(!danger.includes('?v=1281'));
assert(danger.includes('offhand stripped on every path'));
assert(danger.includes('whole character always opaque'));
/* duplicate transform wrappers removed */
for(const f of ['animation-combos-v1270','animation-frames-v1272',
 'animation-frames-v1278','animation-frames-v1279',
 'animation-frames-v1280','animation-frames-v1281']){
 const s=fs.readFileSync('assets/'+f+'.js','utf8');
 assert(s.includes('v1282'),f);
 assert(!/return applyPose\(|return applyEntityPose\(/.test(s),f);
}
/* exact contact frames + label anchor */
assert.equal(api.contactFor('hero',0,true).footfall,true);
assert.equal(api.contactFor('hero',.5,true).footfall,true);
assert.equal(api.contactFor('hero',.25,true).passing,true);
assert.equal(api.contactFor('boss',0,true).frames,12);
assert.equal(api.contactFor('hero',.25,true).labelAnchor.dx,0);
assert(api.contactFor('hero',.25,true).labelAnchor.dy<-118);
const p=api.pose12('boss',{hp:20,max:100,alert:1,vx:1,vy:0,moving:true},.5,.62,18);
assert.equal(p.alpha,1);assert.equal(p.opaque,true);
assert.equal(p.state,'enrage');assert.equal(p.frameBudget,'essential');
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design12({race:'orc',cls,entity:'hero',anim:'combo3',dir:'w',
  vx:-1,vy:0,t:.2,phase:.5,fps:18,hitIndex:3,step:2,
  attackProgress:.52,live:{attacking:true,combo:3,vx:-1,vy:0,moving:true},
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn','heal']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1);
 assert.equal(d.wholeCharacter,true);assert.equal(d.state,'combo3');
 assert.equal(d.labelAnchor.dx,0)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.labelDrift,0);assert.equal(audit.entityCount,5);
assert.equal(audit.gunnerShield,false);assert.equal(audit.opaque,true);
assert.equal(audit.singleTransformPath,true);
console.log('v1282 animation frames PASS');
