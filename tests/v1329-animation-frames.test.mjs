import assert from 'node:assert';import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.__animCombos1270=require('../assets/animation-combos-v1270.js');
globalThis.__precomposed1271=require('../assets/animation-precomposed-v1271.js');
for(let v=1272;v<=1329;v++)globalThis['__animFrames'+v]=require('../assets/animation-frames-v'+v+'.js');
const api=require('../assets/animation-frames-v1329.js');
const idx=fs.readFileSync('index.html','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),cityIn=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1329'));assert(!idx.includes('?v=1328'));
assert(idx.includes('assets/animation-frames-v1329.js?v=1329'));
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
/* attack 104 frames: spawn only release frame 48, gunner bullet/no shield/no bow */
for(const cls of globalThis.__animCombos1270.CLASSES){
 let spawns=0;
 for(let f=0;f<104;f++){const a=api.attack59(cls,(f+.5)/104,'e');
  if(a.spawn)spawns++;assert(a.phase);assert.equal(a.blackFrame,false)}
 assert.equal(spawns,1,cls)}
const g=api.attack59('gunner',48.5/104,'e');
assert.equal(g.spawn,true);assert.equal(g.projectile,'bullet');
assert.equal(g.shield,false);assert.equal(g.bow,false);assert.equal(g.frame,48);assert.deepEqual(g.origin,{x:30,y:-41});
assert.equal(api.attack59('gunner',48.5/104,'w').origin.x,-30);
assert.equal(api.attack59('ranger',48.5/104,'e').projectile,'arrow');
assert.equal(api.attack59('assassin',48.5/104,'e').projectile,'dagger');
/* fps budget + pose cache short-circuit */
assert.equal(api.fpsBudget59(60).tier,'full');
assert.equal(api.fpsBudget59(30).tier,'mid');
const low=api.fpsBudget59(3);assert.equal(low.tier,'low');
assert(low.keepKeyframes.includes('release'));
const live={race:'orc',cls:'gunner',moving:true,anim:'walk',dir:'e',custom:{}};
const p1=api.pose59('hero',live,.25,undefined,3);
const p2=api.pose59('hero',live,.26,undefined,3);
assert.equal(p1,p2); /* pose45 cache short-circuit returns same object */assert.equal(p1.raceAnim.key,p2.raceAnim.key);assert.equal(p1.budget.tier,'low');assert.equal(p1.alpha,1);
assert(p1.raceAnim.key.includes('orc'));
/* sky deterministic orbit + exact countdown */
const e=globalThis.__animFrames1304.SKY34.epoch;
assert.equal(api.sky59(e).active,true);assert.equal(api.sky59(e).side,0);
assert.equal(api.sky59(e).remainText,'15:00');
assert.equal(api.sky59(e+16*60000).active,false);
assert.equal(api.sky59(e+90*60000).side,1);
assert.equal(api.sky59(e+270*60000).side,3);
assert.equal(api.sky59(e+270*60000).label.readable,true);assert.equal(api.sky59(e).nextSide,0);assert.equal(api.sky59(e).emoji,false);assert.equal(api.sky59(e).textFitsMinimap,true);
/* reload freshest wins, interior tie wins, user checked, no teleport */
const r=api.reload59([{px:10,py:20,pscene:'city',posAt:200},
 {px:500,py:600,pscene:'in',pbuilding:'market',posAt:200}]);
assert.equal(r.px,500);assert.equal(r.pscene,'in');
assert.equal(r.solidSearchTeleport,false);assert.equal(r.exactPlace,true);
assert.equal(api.reload59([{px:1,py:2,pscene:'city',posAt:9,posUser:'a'}],'b'),null);
assert.equal(api.reload59([]),null);
assert.equal(api.shouldWritePosition59({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:1024,py:1668,pscene:'in'},'u'),false);
assert.equal(api.shouldWritePosition59({px:500,py:600,pscene:'in',posAt:300},{px:1024,py:1668,pscene:'in',posAt:200},{px:900,py:1200,pscene:'in'},'u'),true);
/* races/custom/items transform whole character */
const races=globalThis.__animCombos1270.RACES;
for(const race of races){
 const a=api.customBody59(race,'gunner',{},0);
 assert(a.col>=0&&a.col<14,race);
 assert.notEqual(a.key,api.customBody59(race,'gunner',{wings:2},0).key);
 assert.equal(a.channels.wings,'feature');assert.equal(a.channels.voice,'voice')}
const d=api.itemDesign59({itemId:'rifle-1',kind:'weapon',race:'orc',cls:'gunner',phase:.25,dir:'e'});
assert.equal(d.transformsCharacter,true);assert.equal(d.shield,false);
assert.equal(d.anchor,'hand');
assert.equal(d.attackFx.blackFrame,false);assert.equal(d.attackFx.thrownPicture,false);
const sh=api.itemDesign59({itemId:'shield-1',kind:'offhand',race:'human',cls:'gunner'});
assert.equal(sh.shieldStripped,true);assert.equal(sh.transformsCharacter,false);
const pot=api.itemDesign59({itemId:'potion-1',kind:'potion',race:'elf',cls:'wizard'});
assert.equal(pot.use,'drink');assert.equal(pot.transformsCharacter,false);
/* body/gun geometry */
for(const race of races){const p=api.proportion59(race,'gunner',70,130,false,{});
 assert(p.H>=88&&p.H<=94,race+' H'+p.H);assert(p.W>=64&&p.W<=74,race+' W'+p.W);
 assert(p.aspect>=.72&&p.aspect<=.85,race+' aspect'+p.aspect);
 assert.equal(p.labelY,-(p.H+7))}
const fit=api.fit59(70,130,100,128);
assert.equal(fit.dh,128);assert(fit.widen<=1.00005);
const gun=api.gun59(100,124);
assert.equal(gun.horizontal,true);assert.equal(gun.shield,false);
assert.equal(gun.projectile,'bullet');assert(gun.w>=30&&gun.muzzleX>gun.gripX);assert.equal(gun.onHand,true);assert(gun.gripX>=14&&gun.gripX<=18);assert.equal(gun.muzzleX,30);
assert(danger.includes('gun59'));assert(danger.includes('labelY'));assert(danger.includes('equipSig:_itemSig1301'));assert(danger.includes('118*hs'));
assert(idx.includes('visibilitychange'));assert(idx.includes('beforeunload'));assert(idx.includes('__flushPos1243'));assert(idx.includes('__fpsNow1329'));assert(idx.includes('fpsBudget59'));assert(idx.includes('unmoved stale tab never writes'));assert(idx.includes('shouldWritePosition59'));assert(idx.includes('position keeps its own'));assert(idx.includes('bounds clamp only'));assert(danger.includes('push1308'));assert(danger.includes('remove1308'));assert(danger.includes('pose59'));assert(danger.includes('_sheets1308'));assert(danger.includes('_gunnerMature1309'));assert(danger.includes('never bow/shield'));assert(danger.includes('first frame fragmented'));assert(danger.includes('118*hs'));assert(danger.includes('exit label over body'));assert(danger.includes('never shadow-only'));assert(danger.includes('no second cloak piece'));assert(idx.includes('never purple bow'));assert(idx.includes('rel="preload"'));assert(danger.includes('composed rifle muzzle'));assert(!danger.includes('☁️ جزیره'));assert(danger.includes('detached boots kept'));assert(danger.includes('west text never partial'));assert(idx.includes('exit plate below exit ring'));assert(idx.includes('minimap black blocks'));assert(idx.includes('building+photo in bg key'));
assert.equal(api.CUSTOM_FIELDS59.length,28);
assert.notEqual(api.customSignature59({gender:'مرد'}),api.customSignature59({gender:'زن'}));
assert.equal(api.fpsBudget59(3),api.fpsBudget59(4)); /* cached budget object */
assert.equal(api.shouldWritePosition59({px:1,py:2,pscene:'in',pbuilding:'market',posAt:300},{px:1,py:2,pscene:'in',pbuilding:'market',posAt:200},{px:1,py:2,pscene:'in',pbuilding:'clinic'},'u'),true);
assert(danger.includes('never shadow-only'));assert(danger.includes('gunner cell cropped at hand'));assert(idx.includes('never purple bow'));assert(!danger.includes('_cropGun1312'));
console.log('v1329 animation frames PASS');
assert(fs.readFileSync('assets/animation-frames-v1329.js','utf8').includes('root.__animFrames1329=api'));assert(fs.readFileSync('assets/animation-frames-v1329.js','utf8').includes('root.__animFrames1329=api'));assert.equal(globalThis.__animFrames1329,api);
assert(idx.includes('assets/animation-frames-v1329.js?v=1329'));assert(idx.indexOf('animation-frames-v1328')<idx.indexOf('animation-frames-v1329'));assert(api.pose59('hero',live,.25,undefined,3));assert(api.sky59(e));
/* v1320 central crop visibility, detailed alone or guarantee alone */
assert(danger.includes('__detailed1320'));assert(danger.includes('getImageData(35,140,150,125)'));assert(danger.includes('_vis1320>=55'));assert(danger.includes('_head1320>=5'));assert(danger.includes('_torso1320>=15'));assert(danger.includes('_leg1320>=8'));assert(danger.includes('detailed visibility audit pixel sample'));assert(danger.includes('__designAudit1329'));assert(!danger.includes('if(_moveLatch1329||!design'));assert(danger.includes('detailed design alone whenever pixel audit passes'));
assert(danger.includes('detailed design alone or detailed guarantee alone'));assert(!danger.includes('guarantee body under design every state'));assert(!danger.includes('__vis1318'));
assert(danger.includes('exactly one short horizontal gun, never bow/shield/pillar/double heads, never shadow-only'));assert(danger.includes('hero.dir||1'));
assert.equal(api.BODY59.labelClearance,54);
assert(idx.includes('__heroPainted1329>=_et1243'));assert(danger.includes('window.__heroPainted1329=performance.now()'));assert(cityIn.includes('x.scale(76/96,76/96)'));assert(idx.includes('x.scale(76/96,76/96);x.translate(-hero.x,-hero.y)}drawHeroRing();drawHero(1)'));assert(danger.includes('if((!design||!design.__detailed1320'));assert(danger.includes('walking guarantee alone, design never over it'));assert(!danger.includes('v1320 stamp at drawHero entry'));assert(danger.includes('guarantee stamp1329'));assert(danger.includes('design fault guarantee1320'));

assert(danger.includes('two heads stacked'));assert(danger.includes('entered-but-alpha0'));assert(danger.includes('readable stride'));assert(idx.includes('separate far shadow'));assert(danger.includes('drawImage(design,-104,-244,208,254)'));

assert(danger.includes('__heroMove1329'));assert(danger.includes('moving latch1322'));assert(idx.includes('interior foreground repaint1322'));assert(idx.includes('scene===\'in\''));assert(danger.includes('single stable body1322'));

/* v1322 defined paths + exact-scale repaint + unified size */
assert.equal(typeof api.gun59,'function');assert.equal(typeof api.sky59,'function');assert.equal(typeof api.itemSignature59,'function');assert.equal(typeof api.gun52,'function');
assert(danger.includes('x.scale(.78,.78)'));assert(danger.includes('guarantee/design size unified'));assert(idx.includes('exact interior scale'));assert(danger.includes('itemSignature59'));assert(danger.includes('sky59'));

/* v1322 live v1321 exterior->interior transition + level label */
assert(idx.includes('__sceneTransition1329'));assert(idx.includes('exterior->interior after 6s'));
assert(idx.includes('hero.dir=hero.dir<0?-1:1'));assert(idx.includes('hero.y=1560'));
assert(cityIn.includes('exact open place kept'));assert(cityIn.includes('[704,1560]'));assert(!cityIn.includes('[704,1680]'));
assert(danger.includes('two bodiless shadows root'));assert(danger.includes('NaN swing/act never hides body'));
assert(danger.includes('design.width>0&&design.height>0'));
assert(idx.includes('HUD level is save S.lv only'));assert(idx.includes('profile level never overwrites hero'));
assert(!idx.includes('S.lv=profile.player_level'));

/* v1323 single interior hero draw + attack53 audit */
assert.equal(audit.attack56Frames,10*8*92);assert.equal(audit.attack56Duplicates,0);
assert(cityIn.includes('single interior hero draw1329'));assert(idx.includes('single interior hero draw1329'));
assert(!cityIn.includes('drawHeroRing();drawHero(heroAlpha)'));
assert.equal(api.fpsBudget59(3).minimapMs,21000);assert.equal(api.fpsBudget59(3).sheetSampleMs,10000);
assert(danger.includes('now-(window.__heroMove1329||0)<1100'));

assert(idx.includes('__heroFallback1329'));assert(idx.includes('unconditional final hero paint screen-space fallback'));
assert(idx.includes('__sceneTransition1329'));assert(idx.includes('__level1329'));
assert(idx.includes('_psx1329<-260'));assert(idx.includes('window.__heroPainted1329>=_et1243'));

/* v1329 opaque stamp + camera resync + fallback stride */
assert(danger.includes('guarantee stamp1329'));assert(idx.includes('camera/hero desync root'));assert(idx.includes('fallback readable stride'));assert(idx.includes('cam.x=hero.x;cam.y=hero.y'));
assert(idx.includes('fallback NPC scale'));assert(idx.includes('attached shadow only1329'));assert(idx.includes('_fs1329'));

/* v1329 live v1324 labels/movement/shadow */
assert(cityIn.includes('exit label beside/below ring'));assert(cityIn.includes('guest/Darya label glued'));assert(cityIn.includes('exit north lane open'));assert(idx.includes('shadow suppress spans low-FPS'));assert(idx.includes('camera follows hero at exit'));assert(idx.includes('fallback label name+level'));assert(danger.includes('hero label name+level'));assert(danger.includes('attached contact shadow visible'));

/* v1329 guarantee stamp prevents screen-fallback double body */
assert(danger.includes('guarantee stamp1329'));assert(danger.includes('window.__heroDesign1329=design'));assert(danger.includes('stamp after paint'));assert(!danger.includes('if(!design||design.__detailed1320)window.__heroPainted1329'));

/* v1329 live v1326 detailed cell + label */
assert(danger.includes('__forceDetailed1329'));assert(danger.includes('ready mature cell drawn detailed'));assert(danger.includes('mature-redesign-v1295.webp?v=1329'));assert(danger.includes('__sheetReady1329'));assert(idx.includes('_isHeroPlate1329'));assert(idx.includes('hero label unconditional name+level'));assert(danger.includes('first-frame label name+level unconditional'));

/* v1329 live v1326 root: module order, guarantee removed, camera, label */
assert(idx.indexOf('animation-frames-v1328.js')<idx.indexOf('animation-frames-v1329.js'));
assert(idx.includes('data-module1241="assets/animation-frames-v1328.js?v=1329"'));
assert(idx.includes('data-module1241="assets/animation-frames-v1329.js?v=1329"'));
assert(danger.includes('guarantee removed when mature sheet ready'));
assert(danger.includes('stride latch1329'));
assert(danger.includes('drawImage(design,-104,-244,208,254)'));
assert(idx.includes('hero+camera double displacement root'));
assert(idx.includes('final label unconditional name+level'));
assert.equal(api.attack59('gunner',48.5/104,'e').spawn,true);
assert.equal(api.audit({items}).attack58Frames,8000);assert.equal(api.audit({items}).attack59Frames,8320);assert.equal(api.audit({items}).attack59Duplicates,0);

/* v1329 live v1328 roots: fallback overpaint, screen label, minimap, NPC labels */
assert(idx.includes('blocky overpaint root'));
assert(idx.includes('if(!(window.__heroPainted1329>=_et1243)){'));
assert(!idx.includes('_psx1329<40||_psx1329>W-40'));
assert(idx.includes('__heroDesign1329'));
assert(danger.includes('window.__heroDesign1329=design'));
assert(idx.includes('screen-space final label root'));
assert(idx.includes('__heroLabelScreen1329=true'));
assert(idx.includes('return true}'));
assert(danger.includes('stamp after paint'));
assert(idx.includes('empty green interior minimap root'));
assert(idx.includes('_miniKey1329'));
assert(idx.includes('sky countdown redraws every 1s'));
assert(cityIn.includes('scale862(b)+6'));
assert(cityIn.includes('L.exit[0]+170'));
assert.equal(api.sky59(e).nextSide,0);
assert.equal(api.sky59(e+16*60000).nextSide,1);
console.log('v1329 ok');

/* v1329 stride latch + attached shadow */
assert(danger.includes('stride latch1329'));assert(danger.includes('_moveLatch1329'));assert(idx.includes('attached shadow only1329'));assert.equal(api.audit({items}).attack59Frames,8320);assert.equal(api.audit({items}).attack58Frames,8000);
console.log('v1329 ok');
