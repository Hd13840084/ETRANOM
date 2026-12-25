import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
globalThis.__animFrames1272=require('../assets/animation-frames-v1272.js');
globalThis.__animFrames1273=require('../assets/animation-frames-v1273.js');
globalThis.__animFrames1274=require('../assets/animation-frames-v1274.js');
const api=require('../assets/animation-frames-v1275.js');
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1275'));
assert(!idx.includes('?v=1274'));
assert(idx.includes('assets/animation-frames-v1275.js?v=1275'));
assert(idx.includes('v1272 black-page root guard'));
const raceAt=idx.indexOf('۱) نژادت را انتخاب کن');
const classAt=idx.indexOf('۲) کلاست را انتخاب کن');
const customAt=idx.indexOf('۳) سفارشی‌سازی شخصیت');
assert(raceAt>0&&classAt>raceAt&&customAt>classAt);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design5({race:'orc',cls,anim:'attack',dir:'w',t:.2,
  items:{weapon:'rifle-9',offhand:'shield-1',badge:'badge-1'},
  status:['shield','burn']});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);
 assert(!d.effectLayers.some(l=>l.id==='aegisBubble'),cls);
 assert.equal(d.opaque,true);assert.equal(d.alpha,1)}
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert(danger.includes('v1275 stale equipment cache'),'cache root fixed');
assert(danger.includes("e.kind==='offhand'&&['warrior','paladin'].includes(S.cls)"),
 'offhand only shield classes');
assert(danger.includes('equipVisual1257().map(e=>e.kind'),'precomposed key carries equip ids');
assert(danger.includes('x.globalAlpha=1;'),'stable opaque design');
console.log('v1275 animation frames PASS');
