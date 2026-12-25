import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1303;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1303.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1303'));assert(!idx.includes('?v=1301'));
assert(idx.includes('assets/animation-frames-v1303.js?v=1303'));
for(const s of ['__animFrames1303.customBody33','__animFrames1303.itemSignature33',
 '__animFrames1303.proportion33','__animFrames1303.pose33',
 'mx<62&&mx-mn<14','unified cell','hero.dir*hs,hs','S.cls===\'gunner\'?.52'])
 assert(danger.includes(s),s);
assert(idx.includes('freshest tiny key wins'));
assert(idx.includes('solid-searched up to 360px'));
assert(idx.includes('posAt:Date.now()'));
assert(danger.includes('state!==5'));assert(danger.includes('hero.dir*34'));
assert(!danger.includes("hero.dir*48,y:hero.y-54,kind:'muzzle'"));
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.distinctBodyProfiles,30);
assert.equal(audit.raceAnimIdentities,30*74*8);
assert.equal(audit.raceAnimDuplicates,0);
assert.equal(audit.fieldChecks,30*28);assert.equal(audit.fieldMisses,0);
assert.equal(audit.catalogueStreamed,1181*30);
assert.equal(audit.catalogueDuplicates,0);assert.equal(audit.catalogueOmitted,0);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert(BigInt(audit.combinations)>1000000000000n);
const races=globalThis.__animCombos1270.RACES;
assert.equal(new Set(races.map(r=>api.raceAnim32(r,'walk','e',0).key)).size,30);
for(const race of races){
 const a=api.customBody33(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 const f=api.customBody33(race,'gunner',{gender:'زن'},0);
 assert(f.col>=7&&f.col<14,race+' female group');
 assert.notEqual(a.key,api.customBody33(race,'gunner',{wings:2},0).key);
 assert.notEqual(a.key,api.customBody33(race,'gunner',{eyeColor:3},0).key)}
/* customization survives equip on variant sheets, weapon col fixed */
const t={transformsCharacter:true,sheet:'armor',cols:8,col:1,key:'t'};
const t2=api.transformCell32(t,{hair:3});assert(t2.col>=0&&t2.col<8);
assert.notEqual(t2.key,api.transformCell32(t,{hair:4}).key);
const w=api.transformCell32({transformsCharacter:true,sheet:'weapons',cols:9,col:0,key:'w'},{hair:3});
assert.equal(w.col,0);
const g=api.itemDesign33({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',custom:{gender:'زن'},anim:'attack',dir:'se'});
assert.equal(g.transformsCharacter,true);assert.equal(g.shield,false);
assert.equal(g.projectile,'bullet');assert.equal(g.attackFx.blackFrame,false);
assert.equal(g.attackFx.thrownPicture,false);
assert.deepEqual(g.attackFx.origin,{x:39,y:-46});
assert.equal(g.attackFx.tracer.w,72);
const sh=api.itemDesign33({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
for(const [kind,use] of [['consumable','drink'],['scroll','scrollCast'],['mount','mountRide'],['house','houseStage'],['quest','questGlow']]){
 const d=api.itemDesign33({itemId:'x-1',kind,race:'fairy',cls:'wizard',phase:.5});
 assert.equal(d.useAnim,use,kind);assert(d.useEffect);assert(d.usePhase)}
const p=api.proportion33('human','gunner',180,224,false,{});
assert(p.H>=142&&p.W>=84&&p.W/p.H<=0.80&&p.gunW===34&&p.gunH===15&&p.gunAngle===0);
assert.deepEqual(p.muzzle,{x:31,y:-54});assert.equal(p.uniformScale,true);
const pose=api.pose33('hero',{race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}},.25,undefined,60);
assert(pose.lean>=-.06&&pose.lean<=.06&&pose.squash>=.94&&pose.squash<=1.04);
assert.equal(pose.labelAnchor.dx,0);assert(pose.raceAnim.key.includes('orc'));
assert(api.UNIFIED_CELL33.removeNeighbourFragments===true&&api.GUN33.pieceRotation===.52&&api.POSITION33.solidSearchTeleport===false);
console.log('v1303 animation frames PASS');
