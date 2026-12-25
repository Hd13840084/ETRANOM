import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(const v of [1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297])globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1298.js');const prev=globalThis.__animFrames1296;const prev7=globalThis.__animFrames1297;
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1298'));assert(!idx.includes('?v=1297'));
assert(idx.includes('assets/animation-frames-v1298.js?v=1298'));
assert(idx.includes('v1272 black-page root guard'));
assert(idx.indexOf('۱) نژادت را انتخاب کن')<idx.indexOf('۲) کلاست را انتخاب کن'));
assert(idx.indexOf('۲) کلاست را انتخاب کن')<idx.indexOf('۳) سفارشی‌سازی شخصیت'));
assert(idx.includes('v1286 live market/danger environment disappears seconds later root'));
assert(idx.includes('v1286 fresh-start failure shows the exact error'));
assert(idx.includes('v1282 live v1280 minimap black root'));
assert(idx.includes('v1291 live v1288 minimap black blocks root'));
assert(danger.includes('offhand stripped on every path'));assert(danger.includes('whole character always opaque'));
assert(danger.includes('__animFrames1298.pose28'));
assert(danger.includes('v1290 live v1287 fragmented legs root'));
assert(danger.includes('v1291 live v1288 tall blue shield root'));
assert(danger.includes('v1291 live v1288 legs semi-transparent root'));
const r=prev.reactFor('hero','e',.5,false);assert(r.frame>=r.knock);assert.equal(r.alpha,1);
assert(prev.reactFor('boss','w',.5,true).frames>prev.reactFor('hero','w',.5,false).frames);
const parry=prev.defenseFor('parry','gunner','e',.4,'hero');assert.equal(parry.shield,false);
const roll=prev.defenseFor('roll','gunner','e',.35,'hero');assert.equal(roll.invulnerable,true);
const fx=prev.fxStack(['burn','heal','bogus'],.3,'hero');assert.equal(fx.length,2);assert.equal(fx[0].layer,1);
const p=api.pose28('boss',{hp:20,max:100,alert:1,moving:true,running:true,cls:'gunner',dir:'se',slot:'e',combo:3,hit:true,roll:true,heavy:true,defense:'parry',telegraph:true,status:['burn','heal'],from:'walk',to:'attack',work:'chest'},.5,.5,18);
assert.equal(p.alpha,1);assert.equal(p.frameBudget,'essential');
assert(p.arc&&p.telegraph&&p.contact&&p.gait&&p.grip&&p.unity&&p.strike&&p.life&&p.reaction&&p.defense);
assert.equal(p.fx.length,2);assert.equal(p.statuses.length,2);assert(p.sync&&p.transition);
for(const cls of['gunner','wizard','ranger','assassin','monk','priest','shaman','summoner']){
 const d=api.design28({race:'orc',cls,entity:'hero',dir:'w',phase:.5,fps:18,slot:'w',combo:2,attackProgress:.5,hit:true,roll:true,heavy:true,defense:'dodge',moving:true,running:true,alert:1,telegraph:true,status:['shield','burn'],from:'walk',to:'attack',work:'loot',live:{attacking:true,combo:2,moving:true,hit:true,roll:true},items:{weapon:'rifle-9',offhand:'shield-1'}});
 assert.equal(d.shield,false,cls);assert.equal(d.offhand,null,cls);assert.equal(d.opaque,true);
 assert(d.arc&&d.telegraph&&d.sync&&d.gait&&d.grip&&d.unity&&d.strike&&d.life&&d.reaction&&d.defense&&d.fx.length===2);
 assert.equal(d.labelAnchor.dx,0)}
assert(danger.includes('v1292 attack sprite black-frame root'));assert(!danger.includes("globalCompositeOperation='lighter'"));
assert(danger.includes('launch from weapon hand'));
const combos=fs.readFileSync('assets/animation-combos-v1270.js','utf8');
assert(combos.includes('v1292 sprite-everything root'));assert(!combos.includes("globalCompositeOperation='lighter'"));

assert(danger.includes('v1296 mature NPC row connected'));
assert(danger.includes('matureNpcCell1296'));
assert(danger.includes('itemSheetsApplied:true'));assert(danger.includes('transformFrame1296'));
assert.equal(prev.variantFor('orc','gunner').shield,false);
assert.equal(prev.variantFor('orc','warrior').shield,true);
assert.notEqual(prev.variantFor('dwarf','monk').key,prev.variantFor('fairy','monk').key);
assert.notEqual(prev.variantFor('human','monk').key,prev.variantFor('human','priest').key);
assert.equal(prev.npcVariantFor('smith').col,0);
assert.equal(prev.npcVariantFor('market').col,4);
assert.equal(globalThis.__animFrames1298,api);

for(const race of['human','orc','highelf','archdemon','dwarf','shadow']){
 const t=prev.itemTransformFor('rifle-9','weapon',race,'gunner');
 assert.equal(t.transformsCharacter,true);assert.equal(t.sheet,'weapons');assert.equal(t.col,0)}
assert.notEqual(prev.itemTransformFor('sword-a','weapon','orc','warrior').key,
 prev.itemTransformFor('sword-b','weapon','orc','warrior').key);
assert.equal(prev.itemTransformFor('shield-1','offhand','human','gunner').shieldStripped,true);
assert.equal(prev.itemTransformFor('potion-1','consumable','human','gunner').useEffect,'drinkHealFx');
assert.equal(prev.itemTransformFor('scroll-1','scroll','human','gunner').useEffect,'scrollCastFx');
assert.equal(prev.itemTransformFor('mount-1','mount','human','gunner').useEffect,'mountRideDesign');
for(const f of['weapons','armor','rare','accessories','class-weapons','region-sets'])
 assert(fs.statSync('assets/transform-'+f+'-v1296.webp').size>100000,f);

const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);const regKeys=Object.keys(reg);
assert.equal(regKeys.length,1181);
let regResolved=0;for(const k of regKeys){const [kind,...rest]=k.split('|');
 const t=prev7.itemUseFor(rest.join('|'),kind,'orc','warrior',.5);
 if(t.key)regResolved++}
assert.equal(regResolved,1181);
for(const race of globalThis.__animCombos1270.RACES)for(const cls of globalThis.__animCombos1270.CLASSES){
 const ra=prev7.raceAnimFor(race,cls,'attack','se',.5,'hero');assert.equal(ra.blackFrame,false);assert.equal(ra.spriteCut,true)}
assert.notEqual(prev7.raceAnimFor('orc','gunner','walk','e',.5,'hero').key,prev7.raceAnimFor('fairy','gunner','walk','e',.5,'hero').key);
assert.equal(prev7.attackFxFor('gunner','q',.4,'e',false).projectile,'bullet');
assert.equal(prev7.attackFxFor('gunner','q',.4,'e',false).origin,'weaponHand');
assert.equal(prev7.attackFxFor('warrior','e',.4,'e',true).projectile,'spear');
assert.equal(prev7.itemUseFor('p1','consumable','orc','gunner',.5).useAnim,'drink');
assert.equal(prev7.itemUseFor('s1','scroll','orc','gunner',.5).useAnim,'scrollCast');
assert.equal(prev7.itemUseFor('m1','mount','orc','gunner',.5).useAnim,'mountRide');
assert.equal(prev7.interiorNpcFor('smith','Bram',.5).work,'forgeWork');
assert.notEqual(prev7.interiorNpcFor('smith','Bram',.5).key,prev7.interiorNpcFor('inn','Ella',.5).key);
const audit=api.audit({itemCount:1181});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);assert.equal(audit.labelDrift,0);assert.equal(audit.gunnerShield,false);assert.equal(audit.races,30);assert.equal(audit.classes,10);assert.equal(audit.raceSheetsPendingApproval,true);assert.equal(audit.raceSheetsApplied,false);assert.equal(audit.proportions.gunW,38);assert.equal(audit.proportions.bodyHeight,122);assert(danger.includes('v1298 live v1296 gun extremely long'));assert(danger.includes('v1298 live v1296 narrow skeletal'));assert(danger.includes('v1298 live v1296 dark aura'));assert.equal(api.proportionFor('orc','gunner',300,224).shield,false);assert(api.proportionFor('fairy','gunner',80,224).W>=64);assert.equal(audit.catalogue.catalogueTotal,1181);assert.equal(audit.catalogue.omitted,0);assert.equal(audit.catalogue.categories.length,11);
console.log('v1298 animation frames PASS');
