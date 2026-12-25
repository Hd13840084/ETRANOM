import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1299;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1300.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1300'));assert(!idx.includes('?v=1299'));
assert(idx.includes('assets/animation-frames-v1300.js?v=1300'));
assert(danger.includes('__animFrames1300.itemSignature'));
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.itemCount,1181);assert.equal(audit.races,30);
assert.equal(audit.streamed,1181*30);assert.equal(audit.uniqueStreamed,audit.streamed);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);assert.equal(audit.omitted,0);
assert(BigInt(audit.combinations)>1000000000000n);
const g=api.itemDesign30({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',custom:{gender:'زن'},anim:'attack',dir:'se'});
assert.equal(g.transformsCharacter,true);assert.equal(g.shield,false);assert.equal(g.projectile,'bullet');
const sh=api.itemDesign30({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
for(const [kind,use] of [['consumable','drink'],['scroll','scrollCast'],['mount','mountRide']]){
 const d=api.itemDesign30({itemId:'x-1',kind,race:'fairy',cls:'wizard'});
 assert.equal(d.useAnim,use,kind);assert(d.useEffect)}
assert.notEqual(api.itemDesign30({itemId:'a',kind:'weapon',race:'orc',cls:'warrior'}).key,
 api.itemDesign30({itemId:'a',kind:'weapon',race:'elf',cls:'warrior'}).key);
assert.notEqual(api.itemDesign30({itemId:'a',kind:'weapon',race:'orc',cls:'warrior',custom:{hair:1}}).key,
 api.itemDesign30({itemId:'a',kind:'weapon',race:'orc',cls:'warrior',custom:{hair:2}}).key);
console.log('v1300 animation frames PASS');
