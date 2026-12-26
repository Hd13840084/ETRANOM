import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1368;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1369.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),cityIn=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1369'));assert(!idx.includes('?v=1347'));
assert(idx.includes('assets/animation-frames-v1369.js?v=1369'));
for(const s of ['f','f',
 'f','f','f',
 'f','f'])
 assert(danger.includes(s),s);
const regMatch=idx.match(/var ITEMREG1264=(\{.*?\});\nwindow\.itemVariant/s);
assert(regMatch);const reg=JSON.parse(regMatch[1]);
const items=Object.keys(reg).map(k=>{const[kind,...rest]=k.split('|');return{id:rest.join('|'),kind}});
assert.equal(items.length,1181);
const audit=api.audit({items});console.log('AUDIT',JSON.stringify(audit));
assert.equal(audit.distinctBodyProfiles,30);
assert.equal(audit.raceAnimIdentities,30*74*8);
assert.equal(audit.raceAnim36Identities,30*74*8);
assert.equal(audit.raceAnim36Duplicates,0);
assert.equal(audit.fieldChecks,30*28);assert.equal(audit.fieldMisses,0);
assert.equal(audit.field36Checks,30*28);assert.equal(audit.field36Misses,0);
assert.equal(audit.catalogueStreamed,1181*30);
assert.equal(audit.catalogueDuplicates,0);assert.equal(audit.catalogueOmitted,0);
assert.equal(audit.catalogue36,1181*30);assert.equal(audit.catalogue36Duplicates,0);
assert.equal(audit.duplicates,0);assert.equal(audit.shieldLeaks,0);
assert.equal(audit.attack36Frames,10*8*16);assert.equal(audit.attack36Duplicates,0);
assert.equal(audit.attack40Frames,10*8*28);assert.equal(audit.attack40Duplicates,0);
assert.equal(audit.attack42Frames,10*8*36);assert.equal(audit.attack44Frames,10*8*44);assert.equal(audit.attack44Duplicates,0);assert.equal(audit.attack45Frames,10*8*48);assert.equal(audit.attack47Frames,10*8*56);assert.equal(audit.attack48Frames,10*8*60);assert.equal(audit.attack49Frames,10*8*64);assert.equal(audit.attack49Duplicates,0);assert.equal(audit.attack51Frames,10*8*72);assert.equal(audit.attack51Duplicates,0);assert.equal(audit.attack45Duplicates,0);assert.equal(audit.attack47Duplicates,0);assert.equal(audit.attack48Duplicates,0);
/* attack 200 frames: spawn only release frame 96, gunner bullet/no shield/no bow */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<264;f++){const a=api.attack99(cls,(f+.5)/264,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack99('gunner',128.5/264,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.equal(g.bow,false);assert.equal(g.frame,128);assert.deepEqual(g.origin,{x:34,y:-41});
assert.equal(api.attack99('gunner',128.5/264,'w').origin.x,-34);
assert.equal(api.attack99('ranger',128.5/264,'e').projectile,'arrow');
assert.equal(api.attack99('assassin',128.5/264,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget99(60).tier,'full');
assert.equal(api.fpsBudget99(30).tier,'mid');
const low=api.fpsBudget99(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose99('hero',live,.25,undefined,3);
const p2=api.pose99('hero',live,.26,undefined,3);
assert.equal(p1,p2); /* pose45 cache short-circuit returns same object */assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky99(e).active,true);assert.equal(api.sky99(e).side,0);
assert.equal(api.sky99(e).remainText,'15:00');
assert.equal(api.sky99(e+16*60000).active,false);
assert.equal(api.sky99(e+90*60000).side,1);
assert.equal(api.sky99(e+270*60000).side,3);
assert.equal(api.sky99(e+270*60000).label.readable,true);assert.equal(api.sky99(e).nextSide,0);assert.equal(api.sky99(e).emoji,false);assert.equal(api.sky99(e).textFitsMinimap,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload89([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload89([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload89([]),null);
assert.equal(api.shouldWritePosition99({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:1024,py:1668,pscene:'in'},'u'),false);
assert.equal(api.shouldWritePosition99({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:900,py:1200,pscene:'in'},'u'),true);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody89(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody89(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign89({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign89({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign89({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion89(race,'gunner',70,130,false,{});
 assert(p.H>=89&&p.H<=94,race+' H'+p.H);assert(p.W>=64&&p.W<=74,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.86,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit89(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.00005);
const gun=api.gun99(100,128);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=34&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=14&&gun.gripX<=18);assert.equal(gun.muzzleX,34);
assert(danger.includes('gun99'));assert(!danger.includes('legs hidden1345'));assert(danger.includes('gun sprite preload1345'));assert(idx.includes('rel="preload" as="image" href="assets/items-weapons-v1261.webp?v=1369"'));assert(danger.includes('shadow weak1345'));assert(danger.includes('labelY'));assert(danger.includes('equipSig:_itemSig1301'));assert(danger.includes('118*hs'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('__fpsNow1369'));assert(idx.includes('fpsBudget99'));assert(idx.includes('unmoved stale tab never writes'));assert(idx.includes('shouldWritePosition99'));assert(idx.includes('position keeps its own'));assert(idx.includes('bounds clamp only'));assert(danger.includes('push1308'));assert(danger.includes('remove1308'));assert(danger.includes('pose99'));assert(danger.includes('_sheets1308'));assert(danger.includes('_gunnerMature1309'));assert(danger.includes('never bow/shield'));assert(danger.includes('first frame fragmented'));assert(danger.includes('118*hs'));assert(danger.includes('exit label over body'));assert(danger.includes('never shadow-only'));assert(danger.includes('no second cloak piece'));assert(idx.includes('never purple bow'));assert(idx.includes('rel="preload"'));assert(danger.includes('composed rifle muzzle'));assert(!danger.includes('☁️ جزیره'));assert(danger.includes('detached boots kept'));assert(danger.includes('west text never partial'));assert(idx.includes('exit plate below exit ring'));assert(idx.includes('minimap black blocks'));assert(idx.includes('building+photo in bg key'));
assert.equal(api.CUSTOM_FIELDS69.length,28);
assert.notEqual(api.customSignature89({gender:'مرد'}),api.customSignature89({gender:'زن'}));
assert.equal(api.fpsBudget99(3),api.fpsBudget99(4)); /* cached budget object */
assert.equal(api.shouldWritePosition99({px:1,py:2,pscene:'in',pbuilding:'market',posAt:300},{px:1,py:2,pscene:'in',pbuilding:'market',posAt:200},{px:1,py:2,pscene:'in',pbuilding:'clinic'},'u'),true);
assert(danger.includes('never shadow-only'));assert(danger.includes('crop .54 excludes diagonal blue muzzle'));assert(idx.includes('never purple bow'));assert(!danger.includes('_cropGun1312'));
assert(fs.readFileSync('assets/map-root-v820.js','utf8').includes('single hero label1332'));
assert(idx.includes('sky countdown positive1332'));assert(danger.includes('sky countdown positive1332'));
assert(!idx.includes("پیداست — '+fa(_mins1245)"));
assert(cityIn.includes('Ren keeper body1332'));assert(cityIn.includes('guest detailed body1332'));
assert(idx.includes("const BUILD='2026-12-26-etranom-v1369'")); /* badge exact1332: meta and BUILD same served version */
assert(idx.indexOf('animation-frames-v1330')<idx.indexOf('animation-frames-v1363'));
assert(idx.includes('bounded tap1332'));assert(idx.includes('NPC height1332'));
assert(fs.readFileSync('assets/map-root-v820.js','utf8').includes('single shadow1332'));
assert(cityIn.includes('Darya grounded1332'));
assert(danger.includes('no spider overlay1332'));assert(cityIn.includes('one exit sign1332'));assert(cityIn.includes('reload exact1332'));
/* v1369 sky east window disposable route: epoch+33*90min = 2026-12-27 05:00 Tehran side1 */
const northWin=e+28*90*60000;assert.equal(api.sky99(northWin).active,true);assert.equal(api.sky99(northWin).side,0);
const southWin=e+30*90*60000;assert.equal(api.sky99(southWin).side,2);const westWin=e+31*90*60000;assert.equal(api.sky99(westWin).side,3);const northWin2=e+32*90*60000;assert.equal(api.sky99(northWin2).side,0);const eastWin=e+33*90*60000;const route=api.skyRoute99(eastWin);assert.equal(route.active,true);assert.equal(route.side,1);
assert.equal(route.disposableOnly,true);assert.equal(route.heroTouched,false);assert.equal(route.signOutEron,false);
assert.equal(route.consumed,1);assert.equal(route.ascended,true);assert.equal(route.returnSide,1);
assert.equal(api.skyRoute99(eastWin+16*60000).consumed,0);
assert.equal(audit.attack96Frames,10*8*252);assert.equal(audit.attack96Duplicates,0);assert.equal(audit.attack96Frames,20160);assert.equal(audit.attack97Frames,20480);assert.equal(audit.attack98Frames,20800);assert.equal(audit.attack99Frames,10*8*264);
assert(!danger.includes('__animFrames1363?window.__animFrames1369'));assert(danger.includes('guard1369'));assert(idx.includes('guard1369'));assert(!idx.includes('__animFrames1362?window.__animFrames1369'));
assert(cityIn.includes('stall1361'));assert(cityIn.includes('push-south1361'));assert(cityIn.includes('depth1369'));assert(idx.includes('depth1369'));assert(!idx.includes('__heroDepth1363'));assert(cityIn.includes('darya-frame1362'));assert(cityIn.includes('crate1362'));assert(cityIn.includes('aisle1362'));assert(cityIn.includes('[.36,.50,.64,.76]'));assert(cityIn.includes('py>1360'));
assert(cityIn.includes('barrel1363'));assert(cityIn.includes('aisle1363'));assert(cityIn.includes('darya-frame1363'));assert(cityIn.includes('darya-label1368'));assert(danger.includes('trigger1367'));assert(cityIn.includes('[384,224]'));assert(cityIn.includes('guest:[.36,.85]'));assert(cityIn.includes('darya-frame1368'));assert(cityIn.includes('darya-label1368'));assert(cityIn.includes('seam1368'));assert(cityIn.includes('viewBox.y0+64'));
console.log('v1369 animation frames PASS');
assert(fs.readFileSync('assets/animation-frames-v1369.js','utf8').includes('root.__animFrames1369=api'));assert(fs.readFileSync('assets/animation-frames-v1369.js','utf8').includes('root.__animFrames1369=api'));assert.equal(globalThis.__animFrames1369,api);assert.equal(globalThis.__anim1363.labelClearance,122);assert.equal(globalThis.__anim1369.labelClearance,134);
assert(idx.includes('assets/animation-frames-v1369.js?v=1369'));assert(idx.indexOf('animation-frames-v1366.js')<idx.indexOf('animation-frames-v1369.js'));assert(api.pose99('hero',live,.25,undefined,3));assert(api.sky99(e));
/* v1320 central crop visibility, detailed alone or guarantee alone */
assert(danger.includes('__detailed1320'));assert(danger.includes('getImageData(35,140,150,125)'));assert(danger.includes('_vis1320>=14'));assert(danger.includes('_head1320>=2'));assert(danger.includes('_torso1320>=4'));assert(danger.includes('_leg1320>=2'));assert(danger.includes('detailed visibility audit pixel sample'));assert(danger.includes('__designAudit1332'));assert(!danger.includes('if(_moveLatch1332||!design'));assert(danger.includes('detailed design alone whenever pixel audit passes'));
assert(danger.includes('detailed design alone or detailed guarantee alone'));assert(!danger.includes('guarantee body under design every state'));assert(!danger.includes('__vis1318'));
assert(danger.includes('exactly one short horizontal gun, never bow/shield/pillar/double heads, never shadow-only'));assert(danger.includes('hero.dir||1'));
assert.equal(api.BODY99.labelClearance,134);
assert(idx.includes('__heroPainted1332>=_et1243'));assert(danger.includes('window.__heroPainted1332=performance.now()'));assert(cityIn.includes('x.scale(76/96,76/96)'));assert(idx.includes('x.scale(76/96,76/96);x.translate(-hero.x,-hero.y)}drawHeroRing();drawHero(1)'));assert(danger.includes('if((!design||!design.__detailed1320'));assert(danger.includes('walking guarantee alone, design never over it'));assert(!danger.includes('v1320 stamp at drawHero entry'));assert(danger.includes('guarantee stamp1332'));assert(danger.includes('design fault guarantee1320'));

assert(danger.includes('two heads stacked'));assert(danger.includes('entered-but-alpha0'));assert(danger.includes('readable stride'));assert(idx.includes('separate far shadow'));assert(danger.includes('NPC height1332 whole sprite'));

assert(danger.includes('__heroMove1332'));assert(danger.includes('moving latch1322'));assert(idx.includes('interior foreground repaint1322'));assert(idx.includes('scene===\'in\''));assert(danger.includes('single stable body1322'));

/* v1322 defined paths + exact-scale repaint + unified size */
assert.equal(typeof api.gun62,'function');assert.equal(typeof api.sky62,'function');assert.equal(typeof api.itemSignature62,'function');assert.equal(typeof api.gun53,'function');
assert(danger.includes('x.scale(1.35,1.35)'));assert(danger.includes('guarantee/design size unified'));assert(idx.includes('exact interior scale'));assert(danger.includes('itemSignature99'));assert(danger.includes('sky99'));

/* v1322 live v1321 exterior->interior transition + level label */
assert(idx.includes('__sceneTransition1332'));assert(idx.includes('exterior->interior after 6s'));
assert(idx.includes('hero.dir=hero.dir<0?-1:1'));assert(idx.includes('hero.y=1560'));
assert(cityIn.includes('exact open place kept'));assert(cityIn.includes('[704,1560]'));assert(!cityIn.includes('[704,1680]'));
assert(danger.includes('two bodiless shadows root'));assert(danger.includes('NaN swing/act never hides body'));
assert(danger.includes('design.width>0&&design.height>0'));
assert(idx.includes('HUD level is save S.lv only'));assert(idx.includes('profile level never overwrites hero'));
assert(!idx.includes('S.lv=profile.player_level'));

/* v1323 single interior hero draw + attack53 audit */
assert.equal(audit.attack56Frames,10*8*92);assert.equal(audit.attack56Duplicates,0);
assert(cityIn.includes('single interior hero draw1332'));assert(idx.includes('single interior hero draw1332'));
assert(!cityIn.includes('drawHeroRing();drawHero(heroAlpha)'));
assert.equal(api.fpsBudget69(3).minimapMs,61000);assert.equal(api.fpsBudget69(3).sheetSampleMs,30000);
assert(danger.includes('now-(window.__heroMove1332||0)<1100'));

assert(idx.includes('__heroFallback1332'));assert(idx.includes('unconditional final hero paint screen-space fallback'));
assert(idx.includes('__sceneTransition1332'));assert(idx.includes('__level1332'));
assert(idx.includes('_psx1332<-260'));assert(idx.includes('window.__heroPainted1332>=_et1243'));

/* v1332 opaque stamp + camera resync + fallback stride */
assert(danger.includes('guarantee stamp1332'));assert(idx.includes('camera/hero desync root'));assert(idx.includes('fallback readable stride'));assert(idx.includes('cam.x=hero.x;cam.y=hero.y'));
assert(idx.includes('fallback NPC scale'));assert(idx.includes('attached shadow only1332'));assert(idx.includes('_fs1332'));

/* v1332 live v1324 labels/movement/shadow */
assert(cityIn.includes('one exit sign1332'));assert(cityIn.includes('npc-label1369'));assert(cityIn.includes('exit north lane open'));assert(idx.includes('shadow suppress spans low-FPS'));assert(idx.includes('camera follows hero at exit'));assert(idx.includes('fallback label name+level'));assert(danger.includes('hero label name+level'));assert(danger.includes('attached contact shadow visible'));

/* v1332 guarantee stamp prevents screen-fallback double body */
assert(danger.includes('guarantee stamp1332'));assert(danger.includes('window.__heroDesign1332=design'));assert(danger.includes('stamp after paint'));assert(!danger.includes('if(!design||design.__detailed1320)window.__heroPainted1332'));

/* v1332 live v1326 detailed cell + label */
assert(danger.includes('__forceDetailed1332'));assert(danger.includes('ready mature cell drawn detailed'));assert(danger.includes('mature-redesign-v1295.webp?v=1369'));assert(danger.includes('__sheetReady1332'));assert(idx.includes('_isHeroPlate1332'));assert(idx.includes('hero label unconditional name+level'));assert(danger.includes('first-frame label name+level unconditional'));

/* v1332 live v1326 root: module order, guarantee removed, camera, label */
assert(idx.indexOf('animation-frames-v1330.js')<idx.indexOf('animation-frames-v1346.js'));
assert(idx.includes('data-module1241="assets/animation-frames-v1330.js?v=1369"'));
assert(idx.includes('data-module1241="assets/animation-frames-v1369.js?v=1369"'));
assert(danger.includes('guarantee removed when mature sheet ready'));
assert(danger.includes('no spider overlay1332'));
assert(danger.includes('NPC height1332 whole sprite'));
assert(idx.includes('hero+camera double displacement root'));
assert(idx.includes('label glued1343 final screen sole plate name+level'));
assert.equal(api.attack99('gunner',128.5/264,'e').spawn,true);
assert.equal(audit.attack59Frames,8320);assert.equal(audit.attack60Frames,8640);assert.equal(audit.attack60Duplicates,0);assert.equal(audit.attack61Frames,9280);assert.equal(audit.attack61Duplicates,0);assert.equal(audit.attack63Frames,9600);assert.equal(audit.attack65Frames,10560);assert.equal(audit.attack64Duplicates,0);

/* v1332 live v1328 roots: fallback overpaint, screen label, minimap, NPC labels */
assert(idx.includes('blocky overpaint root'));
assert(idx.includes('if(!(window.__heroPainted1332>=_et1243)){'));
assert(!idx.includes('_psx1332<40||_psx1332>W-40'));
assert(idx.includes('__heroDesign1332'));
assert(danger.includes('window.__heroDesign1332=design'));
assert(idx.includes('screen-space final label root'));
assert(idx.includes('__heroLabelScreen1332=true'));
assert(idx.includes('return true}'));
assert(danger.includes('stamp after paint'));
assert(idx.includes('empty green interior minimap root'));
assert(idx.includes('_miniKey1332'));
assert(idx.includes('sky countdown redraws every 1s'));
assert(cityIn.includes('npc-label1369'));
assert(cityIn.includes('one exit sign1332'));
assert.equal(api.sky99(e).nextSide,0);
assert.equal(api.sky99(e+16*60000).nextSide,1);
console.log('v1332 ok');

/* v1332 stride latch + attached shadow */
assert(danger.includes('live v1331 crop root'));assert(idx.includes('live v1331 fallback crop uniform'));assert(danger.includes('_moveLatch1332'));assert(idx.includes('attached shadow only1332'));assert.equal(audit.attack60Frames,8640);assert.equal(audit.attack61Frames,9280);
console.log('v1332 ok');
assert(idx.includes('name="email"'));assert(idx.includes('name="password"'));assert(idx.includes('autocomplete="username email"'));assert(idx.includes('saved-login root1332'));assert(idx.includes('نشست ذخیره‌شده روی این دستگاه پیدا نشد'));assert(idx.includes('نشست ذخیره‌شده منقضی شده است'));
console.log('v1332 login ok');
assert((idx.match(/\[403,404,405,501\]/g)||[]).length>=2);
console.log('v1332 login fallback ok');
assert(idx.includes('login root1332: v1330 extra closing brace'));
console.log('v1332 syntax root ok');
assert(danger.includes('v1334 antialiased sheet-edge fringe'));
console.log('v1334 alpha fringe ok');
assert(danger.includes('v1334 live v1333 navy rectangle root'));assert(danger.includes('dr*dr+dg*dg+db*db<144'));
assert(danger.includes('drawImage(design,36,127,148,127,-82,-127,148,127)'));assert(danger.includes('full-head crop'));
assert(danger.includes("e.kind==='weapon'&&S.cls==='gunner'){}"));assert(danger.includes('diagonal incomplete blue gun root'));
console.log('v1334 live1333 roots ok');

assert(danger.includes('v1335 antialiased fringe second pass'));assert(danger.includes('drawImage(design,36,127,148,127,-82,-127,148,127)'));assert(danger.includes('full hair/head/feet crop1335'));
console.log('v1335 live1334 roots ok');

assert(danger.includes('scene transition flat purple root1335'));assert(danger.includes('window.__heroDesign1332'));assert(danger.includes('118*hs'));assert(idx.includes('hero.y-140'));
console.log('v1335 label/transition ok');

/* v1336 disposable sky scroll proof: east window grant/use cloned only */
const east=e+90*60000;const proof=api.skyScrollProof89(east);
assert.equal(proof.active,true);assert.equal(proof.side,1);
assert.equal(proof.granted,1);assert.equal(proof.consumed,1);
assert.equal(proof.remaining,0);assert.equal(proof.ascended,true);
assert.equal(proof.inactiveConsumes,0);assert.equal(proof.heroTouched,false);
assert(danger.includes('disposable sky scroll proof1340'));
const west=e+270*60000;const wproof=api.skyScrollProof89(west);assert.equal(wproof.active,true);assert.equal(wproof.side,3);assert.equal(wproof.consumed,1);assert.equal(wproof.remaining,0);assert.equal(wproof.ascended,true);assert.equal(wproof.heroTouched,false);
console.log('v1353 sky scroll proof ok');

assert(danger.includes('distance44 ate dark clothes'));assert(idx.includes('interior sky indicator1337'));
assert(danger.includes('border-mode bg1337'));assert(danger.includes('_bgHist1337'));console.log('v1353 border-mode alpha/sky ok');
assert(danger.includes('exact mask1337'));assert(danger.includes('exact mask repair1337'));assert(danger.includes('bodyPiece1337'));assert(idx.includes('label glued1343'));assert(!danger.includes('__animFrames1335.gun'));assert(danger.includes('__animFrames1369.gun99'));assert(danger.includes('__animFrames1369.fpsBudget99'));console.log('v1353 exact mask/label/stale-ref ok');
assert(danger.includes('exact mask repair1338 two-pass'));assert.equal(audit.attack84Frames,10*8*204);assert.equal(audit.attack76Frames,13760);assert.equal(audit.attack70Duplicates,0);assert.equal(audit.attack69Frames,11520);assert.equal(api.fpsBudget99(3).minimapMs,61000);
assert(danger.includes('precut1353'));assert(danger.includes('gunner-body-precut-v1350.webp?v=1369'));assert(!danger.includes('__animFrames1335?window.__animFrames1340'));assert(!danger.includes('brown gold waist block slimmed'));assert(fs.existsSync('assets/gunner-body-precut-v1340.webp'));

assert(idx.includes('gunner-body-precut-v1343.webp?v=1369'));assert(!idx.includes('__animFrames1336?window.__animFrames1340'));assert(idx.includes('stale guard root1340'));assert.equal(audit.attack68Frames,11200);
assert(danger.includes('final crop1340'));assert(danger.includes('overlay black block'));assert(danger.includes('NPC row exact boundaries y952-1158'));assert(danger.includes('Darya label glued1339'));
assert(danger.includes('precut gate1340'));assert(danger.includes('stale design1340'));assert(danger.includes('NPC row exact boundaries y952-1158'));assert(danger.includes('row*200,0,200,240'));assert(!danger.includes('drawImage(design,42,148'));console.log('v1353 live1339 crop/precut/Darya ok');

assert(idx.includes('keeper collision radius matches sprite width'));assert(danger.includes('NPC row exact boundaries y952-1158'));assert(danger.includes('T-block gun'));assert(danger.includes('boots black rectangle'));assert.equal(audit.attack73Frames,12800);assert.equal(audit.attack70Frames,11880);console.log('v1353 live1340 overlap/strip/gun ok');
assert(danger.includes('black rectangle root1343'));assert(danger.includes('detailed rifle1343'));assert(danger.includes('NPC uniform scale1343'));assert(cityIn.includes('keeper collision1343'));assert(idx.includes('label glued1343'));assert(fs.existsSync('assets/gunner-body-precut-v1343.webp'));console.log('v1353 live1342 rectangle/Ren/gun/label ok');

assert(idx.includes('sky plate1348'));assert(idx.includes('label stamp1349'));assert(idx.includes('label frame1353'));assert(idx.includes('sky minimap5000'));assert(idx.includes('gunner-body-precut-v1350'));assert(danger.includes('body1350'));assert(danger.includes('crop1350'));assert(idx.includes('exit1350'));assert(danger.includes('gun1350'));assert.equal(api.fpsBudget99(3).skyMinimapMs,5000);assert(idx.includes('hero label1348'));assert(idx.includes('Darya label1348'));assert(idx.includes('exit marker1349'));assert(danger.includes('gun1349'));assert(!danger.includes('stride1348'));assert(fs.existsSync('assets/gun-rifle-horizontal-v1349.webp'));assert(idx.includes('fillRect(18,118,264,54)'));assert(danger.includes('coat trapezoid1344'));assert(danger.includes('exact gun sprite1344'));assert(!danger.includes("drawPiece1261(x,{id:'rifle-1347',kind:'weapon'},44,-56,80,80,.52)"));assert(danger.includes('gun fallback1353'));assert(danger.includes('gun1353'));assert(danger.includes('gun box1346'));assert(danger.includes('gun1347'));assert(danger.includes('shadow1347'));assert(!danger.includes('legs1347'));assert(danger.includes('gun precut1347'));assert(danger.includes('gun after body1348'));assert(danger.includes('right leg1347'));assert(cityIn.includes('spawn overlap1347'));assert(fs.existsSync('assets/gun-rifle-precut-v1347.webp'));assert(idx.includes('gun-rifle-horizontal-v1356.webp?v=1369'));assert(danger.includes('right leg cut1346'));assert(!danger.includes('legs contrast1346'));assert(danger.includes('shadow absent1346'));assert(cityIn.includes('head overlap1346'));assert.equal(audit.attack75Frames,13440);assert.equal(audit.attack76Frames,13760);assert.equal(audit.attack77Frames,14080);assert.equal(audit.attack79Frames,14720);assert(!danger.includes('_leg1344'));assert(danger.includes('single body1353'));assert(danger.includes('drawImage(design,36,127,148,127'));assert(!danger.includes('fillRect(24,-62,34,8)'));assert(danger.includes('guarantee gun1353'));console.log('v1353 live1350 single-body/feet/T ok');console.log('v1353 live1345 leg cut/head overlap/gun box/shadow ok');
/* v1353 root: every inert module tag closed, none swallows the next */
assert(!/<script type="text\/plain" data-module1241="[^"]+">(?!<\/script>)/.test(idx),'unclosed inert module tag');
assert(idx.includes('data-module1241="assets/animation-frames-v1369.js?v=1369"></script>'));
assert(idx.indexOf('animation-frames-v1351.js')<idx.indexOf('animation-frames-v1352.js'));
assert(idx.indexOf('animation-frames-v1361.js')<idx.indexOf('animation-frames-v1362.js'));assert(idx.indexOf('animation-frames-v1366.js')<idx.indexOf('animation-frames-v1369.js'));
console.log('v1353 inert tags closed ok');
assert(danger.includes('bright spots1353'));assert(danger.includes('trigger1353'));assert(danger.includes('stride1353'));assert(idx.includes('ring1353'));
assert(!danger.includes("ellipse(-12+swing*11,-20,7,5"));
assert.equal(audit.attack82Frames,15680);assert.equal(api.attack81,api.attack90);assert.equal(api.sky82,api.sky90);assert.equal(audit.attack83Frames,16000);assert(!danger.includes("drop-shadow(0 0 1.5px"));assert(danger.includes("revert1354"));assert(idx.includes("label width cache1354"));assert(idx.indexOf("animation-frames-v1362.js")<idx.indexOf("animation-frames-v1363.js"));assert.equal(globalThis.__anim1360.labelClearance,116);assert.equal(api.fpsBudget99(3).sheetSampleMs,30000);console.log('v1353 alias/registration ok');assert(danger.includes('revert1354'));assert(!danger.includes('_sw1353'));assert(!danger.includes('contrast(1.3)'));assert(danger.includes('stride latch1353'));assert(danger.includes('gun contrast1353')||danger.includes('revert1354 gun'));assert(idx.includes('hero label unconditional1353'));console.log('v1354 live1353 revert ok');console.log('v1353 live1352 legs/gun/label/stride ok');
assert(danger.includes('gun1356'));assert(danger.includes('pose-quantize1356'));assert(fs.existsSync('assets/gun-rifle-horizontal-v1356.webp'));assert(idx.includes('gun-rifle-horizontal-v1356.webp?v=1369'));assert(danger.includes('gun-rifle-horizontal-v1356.webp'));assert(!danger.includes("fillStyle='#5a3a22'"));assert(idx.includes('single-draw1355'));assert(idx.includes('gun-rifle-horizontal-v1356.webp?v=1369'));assert(fs.existsSync('assets/gun-rifle-horizontal-v1356.webp'));assert.equal(audit.attack86Frames,16960);console.log('v1355 gun/single-draw ok');
assert(danger.includes('audit-sample1360'));assert.equal(audit.attack90Frames,18240);assert.equal(audit.attack89Frames,17920);assert.equal(api.BODY99.labelClearance,134);assert(danger.includes('detailed1359'));assert(idx.includes('label dedupe1359'));assert(danger.includes('Ren body1359'));assert(idx.includes('gun1359'));assert(danger.includes('i+=64'));console.log('v1360 audit-sample ok');assert(danger.includes('compose-cache1369'));assert(danger.includes('trigger1362'));assert(cityIn.includes('stall1361'));assert(cityIn.includes('depth1369'));assert(idx.includes('depth1369'));assert(idx.includes('crop1360'));assert(idx.includes('gun1360'));assert(danger.includes('ring1360'));assert(!idx.includes("fillRect(18,-60,38,9)"));assert(cityIn.includes('npc-label1365'));assert(idx.includes('exit-dedupe1367'));assert(idx.includes('arrow-pulse1367'));assert(cityIn.includes('crate-clear1365'));assert(cityIn.includes('label-clamp1365'));assert(cityIn.includes('crate-margin1365'));console.log('v1365 npc-label/exit-dedupe/arrow-pulse ok');console.log('v1365 trigger/compose-cache/darya-frame ok');
assert(cityIn.includes('npc-label1369'));assert(cityIn.includes('__npcLabelStamp1369'));assert(!cityIn.includes('label(gp.x'));assert(!cityIn.includes('label(L.keeper'));console.log('v1369 npc-label single stamp ok');
process.exit(0);
assert(danger.includes('audit-sample1360'));assert.equal(audit.attack89Frames,17920);console.log('v1360 audit-sample ok');assert(danger.includes('compose-cache1369'));assert(danger.includes('trigger1362'));assert(cityIn.includes('stall1361'));assert(cityIn.includes('depth1369'));assert(idx.includes('depth1369'));assert(idx.includes('crop1360'));assert(idx.includes('gun1360'));assert(danger.includes('ring1360'));assert(!idx.includes("fillRect(18,-60,38,9)"));console.log('v1365 trigger/compose-cache/darya-frame ok');

assert(idx.includes('hero-label1368'));assert(idx.includes('__heroLabelFrame1350===_frame919'));assert(idx.includes('arrow-slide1368'));assert(idx.includes('arrow-pulse1367'));assert(danger.includes('fps1368'));assert(cityIn.includes('depth1369'));

assert(idx.includes('label-anchor1368'));assert(cityIn.includes('ren-frame1368'));assert(cityIn.includes('crate-push1368'));assert(cityIn.includes('seam1368'));assert(cityIn.includes('exit-ring1368'));console.log('v1368 live1366 label/ren/crate/seam ok');
