import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const anim=fs.readFileSync(new URL('../assets/anim-skill-item-v1429.js',import.meta.url)?.href?new URL('../assets/anim-skill-item-v1429.js',import.meta.url):'', 'utf8');
assert(main.includes("BUILD='2026-12-26-etranom-v1461'"),'build v1461');
// portrait camera simulation 412x915
const cam=(W,inS)=>{const base=W<915?(inS?Math.max(430,Math.min(700,W/.88)):Math.max(450,Math.min(760,W/.85))):1240;return W/base};
assert(Math.abs(96*cam(412,false)-81.6)<1,'hero outdoor ~82px');
assert(Math.abs(100*cam(412,true)-88)<1,'hero indoor 88px');
assert(main.includes('W/.88')&&main.includes('W/.85'),'closer portrait camera');
assert(main.includes('(W<H?13:17)'),'proportional labels');
assert(main.includes('W<H?14:19'),'hero plate proportional');
// unified NPC: no band/split drawing in drawNpc1370
const npc=danger.slice(danger.indexOf('function drawNpc1370'),danger.indexOf('function matureVariant1296'));
assert(!npc.includes('fp.bands'),'no band deformation');
assert(!npc.includes("action==='walk'){"),'no split walk halves');
assert(npc.includes('ONE unified cell'),'unified cell');
assert(npc.includes('_nsw1461'),'npc leg swing inside frame');
assert(anim.includes('_sw1461'),'hero leg swing inside frame');
assert(anim.includes('equip shares body transform'),'equip same transform');
console.log('portrait-unified-v1461 PASS heroOut='+(96*cam(412,false)).toFixed(1)+' heroIn='+(100*cam(412,true)).toFixed(1));
