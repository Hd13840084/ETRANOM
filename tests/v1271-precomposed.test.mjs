import assert from 'node:assert';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
const api=require('../assets/animation-precomposed-v1271.js');
const idx=fs.readFileSync('index.html','utf8');
const dg=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1271'));
assert.equal((idx.match(/\?v=1271/g)||[]).length,173);
assert(!idx.includes('?v=1270'));
assert.equal((idx.match(/data-module1241=/g)||[]).length,144);
assert(idx.includes('assets/animation-precomposed-v1271.js?v=1271'));
const audit=api.audit({itemCount:1181});
console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.races,30);assert.equal(audit.classes,10);
assert.equal(audit.directions,8);assert(audit.animations>=72);
assert(audit.battleAnimations>=30,'battle frames: '+audit.battleAnimations);
assert.equal(audit.customFields,28);
assert.equal(audit.gridStreamed,1181*30);
assert.equal(audit.uniqueGridKeys,1181*30);
assert.equal(audit.duplicates,0);assert.equal(audit.missing,0);
assert.equal(audit.itemRaceDesigns,String(1181*30));
assert(BigInt(audit.totalDesigns)>10n**20n,'thousands upon thousands');
assert.equal(audit.wholeCharacter,true);assert.equal(audit.overlay,false);
/* item+orc example: equipping changes the whole design key */
const bare=api.design({race:'orc',cls:'gunner',anim:'attack',dir:'e',items:{}});
const equipped=api.design({race:'orc',cls:'gunner',anim:'attack',dir:'e',items:{weapon:'rifle-9',armor:'plate-3',helmet:'helm-2'}});
assert.notEqual(bare.key,equipped.key);
assert.equal(equipped.wholeCharacter,true);assert.equal(equipped.overlay,false);
assert.equal(equipped.weapon,'gun');assert.equal(equipped.projectile,'bullet');
const bowTry=api.design({race:'orc',cls:'gunner',weapon:'bow',projectile:'spear'});
assert.equal(bowTry.weapon,'gun','gunner design never bow');
assert.equal(bowTry.projectile,'bullet','gunner design bullet not spear');
for(const race of api.RACES){
 const d=api.design({race,cls:'warrior',anim:'combo3',dir:'se',items:{weapon:'sword-1'}});
 assert(d.key.includes(race)&&d.layers.includes('body')&&d.layers[0]==='aura',race);
}
/* runtime composition: one canvas, one drawImage, cache keyed by design */
assert(dg.includes('function precomposedHero1271'),'precomposed composer');
assert(dg.includes('x.drawImage(design,-170,-330)'),'whole character one image');
assert(dg.includes('_preCache1271'),'design cache');
assert(dg.includes("e.kind==='offhand')drawPiece1261(g,e,-19"),'shield on arm not floating');
assert(dg.includes("S.cls==='gunner'?80:50"),'gun large in hand');
assert(!dg.includes('drawEquip1257(x,hero.x'),'no separate equipment overlay draw');
console.log('v1271 precomposed equipped character PASS');
