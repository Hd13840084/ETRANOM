import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
const api=require('../assets/animation-frames-v1272.js');
const idx=fs.readFileSync('index.html','utf8');
const dg=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1272'));
assert.equal((idx.match(/\?v=1272/g)||[]).length,177);
assert(!idx.includes('?v=1271'));
assert.equal((idx.match(/data-module1241=/g)||[]).length,145);
assert(idx.includes('assets/animation-frames-v1272.js?v=1272'));
assert(idx.includes('assets/animation-precomposed-v1271.js?v=1272'));
/* creation order race -> class -> customization */
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt,'race class customization order');
assert.deepEqual(api.FLOW,['race','class','customization','item']);
/* gunner no shield at all */
assert.equal(api.shape('gunner').offhand,null);
assert.equal(api.shape('gunner').weapon,'gun');
assert(!api.allowedSlots('gunner').includes('offhand'));
assert.deepEqual(api.SHIELD_CLASSES.sort(),['paladin','warrior']);
const g=api.design2({race:'orc',cls:'gunner',anim:'attack',dir:'e',
 items:{weapon:'rifle-9',offhand:'shield-1',armor:'plate-3'}});
assert.equal(g.shield,false);assert.equal(g.offhand,null);
assert.equal(g.items.offhand,undefined);assert.equal(g.projectile,'bullet');
assert(dg.includes("if(!['warrior','paladin'].includes(S.cls))out=out.filter(e=>e.kind!=='offhand')"),'equip filter');
assert(dg.includes("e.kind==='offhand'&&S.cls!=='gunner'"),'draw guard');
assert(!dg.includes("starter-shield-'+S.cls,variant:1,color:'#cfd8dc',glow:false});if"),'no unconditional starter shield');
/* class reshapes design */
const w=api.design2({race:'orc',cls:'warrior',items:{weapon:'sword-1',offhand:'shield-1'}});
assert.notEqual(g.key,w.key);assert.equal(w.shield,true);
assert.notEqual(api.shape('gunner').w,api.shape('warrior').w);
/* black page root guard + stable first frame */
assert(idx.includes('v1272 black-page root guard'),'boot guard');
assert(idx.includes('__entered1272'),'entered flag');
assert(idx.includes('races-animation-v1266.webp?v=1272'),'race sheet preload');
assert(dg.includes('first frame never a different dark figure'),'no dark fallback');
assert(idx.includes('isFinite(cam.x)'),'camera guard');
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.gunnerShield,false);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.duplicates,0);assert(audit.animations>=72);
assert(BigInt(audit.designs)>10000000n,'thousands upon thousands');
assert.equal(api.frameAt('combo3',0.2).phase,'strike');
console.log('v1272 animation frames + black page PASS');
