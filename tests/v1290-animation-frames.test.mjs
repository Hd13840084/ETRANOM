import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289])globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1290.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1290'));assert(!idx.includes('?v=1289'));
assert(idx.includes('assets/animation-frames-v1290.js?v=1290'));
assert(idx.includes('v1272 black-page root guard'));
assert(idx.indexOf('۱) نژادت را انتخاب کن')<idx.indexOf('۲) کلاست را انتخاب کن'));
assert(idx.indexOf('۲) کلاست را انتخاب کن')<idx.indexOf('۳) سفارشی‌سازی شخصیت'));
assert(idx.includes('v1286 live market/danger environment disappears seconds later root'));
assert(idx.includes('v1286 fresh-start failure shows the exact error'));
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(danger.includes('offhand stripped on every path'));assert(danger.includes('whole character always opaque'));
assert(danger.includes('__animFrames1290.pose20'));
assert(danger.includes('v1288 live v1286 semi-transparent fragmented upper/legs root'));
assert(danger.includes('v1288 alpha repair'));

assert(idx.includes('v1290 live v1287 status text tiny root'));
assert(danger.includes('v1290 live v1287 fragmented legs root'));
assert(danger.includes('v1290 live v1287 blue shield-like piece root'));
assert(danger.includes('v1290 live v1287 gun-hand unclear root'));
const gait=api.gaitFor('hero','e',0,true);assert.equal(gait.contactLeft,true);assert.equal(gait.opaque,true);
const grip=api.gripFor('gunner','e',.5,'hero');assert.equal(grip.locked,true);assert.equal(grip.shield,false);assert.equal(grip.gripVisible,true);
assert(api.gaitFor('boss','w',.5).frames>api.gaitFor('hero','w',.5).frames);
const unity=api.unityFor('hero','s',.5);assert.equal(unity.legsUnified,true);assert.equal(unity.alpha,1);
const p=api.pose20('boss',{hp:20,max:100,alert:1,moving:true,running:true,cls:'gunner',dir:'se',slot:'e',combo:3,hit:true,roll:true,telegraph:true,status:['burn','heal'],from:'walk',to:'attack'},.5,.5,18);
assert.equal(p.alpha,1);assert.equal(p.frameBudget,'essential');assert(p.arc&&p.telegraph&&p.contact&&p.gait&&p.grip&&p.unity);assert.equal(p.statuses.length,2);assert(p.sync&&p.transition);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design20({race:'orc',cls,entity:'hero',dir:'w',phase:.5,fps:18,slot:'w',combo:2,attackProgress:.5,hit:true,roll:true,moving:true,running:true,alert:1,telegraph:true,status:['shield','burn'],from:'walk',to:'attack',live:{attacking:true,combo:2,moving:true,hit:true,roll:true},items:{weapon:'rifle-9',offhand:'shield-1'}});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);assert.equal(d.opaque,true);assert(d.arc&&d.telegraph&&d.sync&&d.gait&&d.grip&&d.unity);assert.equal(d.labelAnchor.dx,0)}
const audit=api.audit({itemCount:1181});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);assert.equal(audit.labelDrift,0);assert.equal(audit.gunnerShield,false);
console.log('v1290 animation frames PASS');
