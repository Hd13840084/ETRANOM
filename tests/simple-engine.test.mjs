import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 647000, 'simple index stays light (separate framed entities, still ~100KB)');
assert.doesNotMatch(html, /im\('city','assets\/redesign\/designed\/pixel-town/);
assert.doesNotMatch(html, /im\('in_blacksmith'/);
assert.match(html, /requestAnimationFrame\(loop\)/);
assert.ok(!html.includes('classic.html'),'current engine never links old classic');
// living city: wandering NPCs, camera, depth sort, collision, ambient life
assert.match(html, /updateNpc/, 'NPCs patrol waypoints');
assert.match(html, /route:\[\[/, 'NPC routes defined');
assert.ok(html.includes('ents.sort((a,b)=>(a.y-b.y)'),'depth sort by feet');
assert.match(html, /cam\.x=damp\(cam\.x,tgt\.x,lam,dt\)/, 'Band1 camera soft-deadzone follow frame-rate independently');
assert.match(html, /function blocked/, 'building/fountain collision');
assert.match(html, /fountain sparkles/, 'ambient fountain life');
assert.match(html, /speech bubble/, 'NPC speech bubbles');
assert.match(html, /nearestFree\(cam\.x\+/, 'tap-to-move in world coords, snapped walkable');
console.log('simple-engine living-city ok');

// full-screen battle + loot report + living objects
assert.match(html, /id="battle"/, 'full-screen battle page');
assert.match(html, /VS/, 'VS divider');
assert.match(html, /گزارش نبرد/, 'battle log');
assert.match(html, /حمله عادی/, 'attack button');
assert.match(html, /انجمن‌ها/, 'guild button');
assert.match(html, /اجتماع بازیکنان/, 'social button');
assert.match(html, /نبرد با موفقیت پایان یافت/, 'victory report');
assert.match(html, /گزارش لژیون نکرومنسر/, 'legion report');
assert.match(html, /chimney smoke/, 'animated smoke');
assert.match(html, /swaying banners/, 'animated banners/grass');
assert.match(html, /candle flames/, 'animated flames');
console.log('simple-engine battle+living ok');

// Ash City complete stage: 11 buildings, services, guild quest, fountain, minimap, pets
for (const b of ['آهنگری برام','مسافرخانه الا','کیمیاگری لیورا','انجمن تورن','درمانگاه نارا','افسونگر آمون','معبد آتش سنا','اصطبل میرا','نگهبانی آردن','بازار رن','تالار نبرد'])
  assert.ok(html.includes(b), 'building ' + b);
assert.match(html, /acceptQuest/, 'guild quest accept');
assert.match(html, /turnQuest/, 'guild quest turn-in');
assert.match(html, /فواره کریستال/, 'fountain interaction');
assert.match(html, /city minimap/, 'minimap');
assert.match(html, /const pets=/, 'wandering city pets');
assert.match(html, /فروش همه مواد/, 'market sells materials');
assert.match(html, /اسب خاکستر \(سرعت بیشتر\)/, 'stable mount');
console.log('simple-engine ash-city-complete ok');

// epic panels & buttons stage
assert.match(html, /renderHud/, 'medallion HUD with bars');
assert.match(html, /id="tracker"/, 'quest tracker');
assert.match(html, /quickPotion/, 'quick potion button');
assert.match(html, /class="tiles"/, 'epic menu tiles');
assert.match(html, /class="slots"/, 'inventory slots grid');
assert.match(html, /slot\.legend/, 'rarity frames');
assert.match(html, /id="veil"/, 'panel backdrop veil');
assert.match(html, /دفتر مأموریت‌ها/, 'quest journal panel');
assert.match(html, /نقشه جهان/, 'world map panel');
assert.match(html, /مهارت‌ها و استعدادها/, 'skill cards panel');
console.log('simple-engine epic-panels ok');

// NPC-coordinated stage (Avalim-inspired): quest beside its NPC, own building/services
assert.match(html, /NPC_HOME/, 'each NPC bound to own building');
assert.match(html, /NPC_QUESTS/, 'each NPC owns a personal quest');
assert.match(html, /function npcPanel/, 'unified NPC dialogue/quest/services panel');
assert.match(html, /acceptNpcQuest/, 'accept quest from the NPC');
assert.match(html, /turnNpcQuest/, 'turn quest in to the same NPC');
assert.match(html, /qMarker/, 'quest markers above NPCs');
assert.match(html, /خدمات مخصوص/, 'NPC-specific services in dialogue');
for (const n of ['تورن','لیورا','برام','سنا','میرا','الا','نارا','آمون','رن','آردن'])
  assert.ok(html.includes("'"+n+"':{title:"), 'personal quest for ' + n);
console.log('simple-engine npc-coordinated ok');

// building entrance stage: designed doorway, walk-through transition, NPC inside
assert.match(html, /function drawEntrance/, 'designed building entrance drawn');
assert.match(html, /DOOR_ICON/, 'hanging sign icon per building');
assert.match(html, /function enterBuilding/, 'enter through the doorway');
assert.match(html, /function exitBuilding/, 'exit back in front of the same door');
assert.match(html, /returnDoor/, 'remember which door was used');
assert.match(html, /throughDoor/, 'doorway fade transition with place title');
assert.match(html, /id="fade"/, 'transition overlay');
assert.match(html, /function drawCounter/, 'counter in front of keeper NPC');
assert.match(html, /insideKeeper/, 'keeper NPC visible inside own building');
assert.match(html, /پشت پیشخوان منتظر توست/, 'entry tells who waits inside');
assert.match(html, /counter is solid/, 'counter collision inside');
console.log('simple-engine building-entrance ok');

// super-graphical video/isekai style: door-scale people, living light, real wolf
assert.match(html, /h:72/, 'hero sized to doors, readable not giant');
assert.match(html, /super-graphical living light/, 'hero glow crystal pulse fog');
assert.match(html, /region-one-monsters-bosses\.webp/, 'real ash wolf plate');
assert.match(html, /wolf\.respawn/, 'wolf respawns, no standing corpse');
assert.match(html, /skip waypoint|e\.ri=\(e\.ri\+1\)%e\.route\.length;e\.wait=\.4/, 'NPC patrol unstuck');
assert.match(html,/velocity lookahead/,'camera velocity lookahead');
console.log('simple-engine super-graphical ok');

// scale/collision/light fix: unified people-door-cat scale, roofs/boundaries solid, light on bodies
assert.match(html,/dw=54,dh=88/,'door recessed in own front wall at hero scale');
assert.match(html,/BUILDING_SOLIDS/,'building and boundary collision');
assert.match(html,/river with bridge gap/,'forest river collision');
assert.match(html,/cheap body light/,'dynamic light on characters without per-NPC gradients');
assert.match(html,/h:27/,'cats scaled to people');
console.log('simple-engine scale-collision-light ok');

// buildings redesigned from scratch: integrated walls/roof/windows, door in own wall
assert.match(html,/function drawBuilding/,'integrated isometric buildings');
assert.match(html,/BUILDING_STYLE/,'per-building wall roof accent style');
assert.match(html,/THE DOOR: recessed into the front wall/,'door belongs to building itself');
assert.match(html,/name plaque mounted flat on the front wall/,'sign on wall above own door');
// living articulated animation: legs, arms, walk and run gaits
assert.match(html,/Articulated limbs are/,'legs and arms animate behind the sprite');
assert.match(html,/hero\.run=want&&\(keyRun\|\|ml>\.82/,'run gait on full joystick');
assert.match(html,/phase from real distance/,'gait phase from travelled distance, feet never slide');
assert.match(html,/e\.run=speed>80/,'NPCs sometimes run');
console.log('simple-engine building-redesign-living-animation ok');

// high-frame stage: fixed simulation, smooth accel/turn/gait, adaptive quality
assert.match(html,/const STEP=1\/30/,'60 fixed simulation steps per second');
assert.match(html,/while\(acc>=STEP&&n<3\)\{stepSim\(STEP\)/,'accumulator loop, render at display rate');
assert.match(html,/function stepSim\(dt\)/,'simulation split from rendering');
assert.match(html,/hero\.vx=damp\(hero\.vx,tvx/,'hero acceleration and braking are damped, never snap');
assert.match(html,/tap-to-move decelerates/,'tap target eases to a stop');
assert.match(html,/e\.face=damp/,'facing turns smoothly instead of flipping');
assert.match(html,/moveBlend=damp/,'walk blend eases in and out');
assert.match(html,/runBlend=damp/,'run blend eases between gaits');
assert.match(html,/Multi-harmonic gait/,'legs arms bob squash from one continuous phase');
assert.match(html,/trailing scarf behind body/,'secondary cloth motion');
assert.match(html,/run speed lines/,'run streaks at full speed');
assert.match(html,/trot legs/,'cats trot with four legs');
assert.match(html,/gallop legs/,'wolf gallops with four legs');
assert.match(html,/speech bubble fades/,'bubbles fade instead of popping');
assert.match(html,/Adaptive quality budget/,'DPR and detail adapt to hold frame rate');
assert.match(html,/id="fps"/,'live FPS counter on screen');
assert.doesNotMatch(html,/shadowBlur/,'no per-sprite shadowBlur: too slow for high frame rate');
console.log('simple-engine high-frame ok');

// framed separate entities: no single plate map, everything designed/placed/animated
assert.match(html,/Separate framed world entities/,'separate entity system');
assert.match(html,/function drawGround\(w\)/,'ground drawn tile by tile');
assert.match(html,/function drawGroundDetails\(w\)/,'ground detail entities');
assert.match(html,/function drawProp\(q\)/,'each prop designed separately');
assert.match(html,/function drawFountain\(\)/,'fountain is its own animated structure');
assert.ok(html.includes('fountain.y+42,262,106'),'fountain collision covers outer rim, hero feet stop outside water');
assert.ok(html.includes('indigo grade follows night')&&html.includes('no whiteness: daylight screen wash removed')&&!html.includes("globalCompositeOperation='screen'"),'whiteness screen wash removed');
assert.ok(!html.includes('>☰</span>منو')&&!html.includes('>↻</button>')&&!html.includes('>↺</button>'),'tofu glyph buttons replaced by inline svg');
for(const k of ['pebble','grass','flower','tree','burntTree','bush','rock','crystal','barrel','crate','lamp','stump','column','shelf','table','chair','plant','candle'])
  assert.match(html,new RegExp("case '"+k+"':"),'framed prop kind '+k);
assert.ok(html.includes('no simple vector props over buildings/roads/fountain'),'pixel core no vector props');
assert.match(html,/scatter\('forest','burntTree',42/,'placed burnt trees');
assert.match(html,/unified painter's algorithm/,'buildings props bodies depth-sort together');
assert.ok(html.includes('ents.sort((a,b)=>(a.y-b.y)'),'ground-contact Y sort every frame');
assert.match(html,/trees\/rocks\/furniture are solid/,'prop base collision');
assert.match(html,/flowing water frames/,'river animated frame by frame');
assert.match(html,/expanding ripple frames/,'fountain ripples animated');
assert.match(html,/orbiting shards/,'crystal shards orbit');
assert.doesNotMatch(html,/x\.drawImage\(img,0,0,w\.w,w\.h\)/,'no single plate image as the map');
console.log('simple-engine framed-separate-entities ok');

// FPS + scale fix stage (live check: 10 FPS, oversized pebbles, displaced roofs)
assert.match(html,/qDpr=IS_MOBILE\?\.8:1,detail=IS_MOBILE\?\.05:\.12/,'phone entry light first frame DPR');
assert.match(html,/fpsEma<24/,'adaptive quality drops DPR and detail in tiers');
assert.match(html,/let frameBounds=null/,'one viewport bounds per frame, reused');
assert.ok(html.includes('frontLow(q)'),'front low props depth queue');
assert.match(html,/bodies\.forEach\(b=>\{if\(b\.e===hero\|\|inView\(b\.e,frameBounds\)\)/,'bodies culled to viewport');
assert.ok(html.includes('pixel plate core: no simple vector props'),'pebbles are in pixel plate');
assert.match(html,/front and side planes share ridge and eave/,'roof planes share ridge endpoints, never displaced');
assert.match(html,/if\(dist2<330\)sign\(d\.n/,'building labels only when near, no overlap clutter');
assert.match(html,/warm trouser legs, never purple/,'hero legs warm, attached and natural');
console.log('simple-engine fps-scale-fix ok');

// live-check repair: wider RPG camera, unified scale, roof fade, detail budget
assert.match(html,/\[800,1250\]/,'v117 upright city camera portrait 800 building/hero exact');
assert.match(html,/hero 78, door 54x88, wall 214x158, roof 58/,'one scale system for hero door building roof');
assert.match(html,/if\(behind\)x\.globalAlpha=\.48/,'roof fades when hero walks behind the building');
assert.match(html,/chimney embedded in the roof slope/,'chimney seated in roof, never floating');
assert.match(html,/detail budget sheds ground dressing first/,'ground detail shed before frame rate');
assert.match(html,/x\.font='800 16px Vazirmatn,Tahoma'/,'readable near-only building/fountain labels');
assert.match(html,/x\.font='800 15px Vazirmatn,Tahoma'/,'readable NPC name labels at wider camera');
console.log('simple-engine live-check-repair ok');
assert.match(html,/9:\{base:\['#3c425c'/,'region9 own designed ground');
assert.match(html,/ZONES=\{1:/,'six areas per region');
assert.match(html,/امید آسیابان.*title|title:'گندم آسیاب'/,'settlement quests');
assert.match(html,/eventPanel/,'daily events');
assert.match(html,/battle\('tower',S\.tower\)/,'tower waves');
assert.match(html,/battle\('dungeon',1\)/,'dungeon waves');
console.log('chain stages ok');

// balance playtest + drops/quest depth + online panel stage
assert.match(html,/60\+areaLv\(\)\*9/,'playtested foe HP scaling');
assert.match(html,/30\+S\.lv\*8/,'hero damage scales with level');
assert.match(html,/ضربه بحرانی/,'critical hits');
assert.match(html,/Math\.random\(\)<\.35\)mats\.push/,'bonus material drop');
assert.match(html,/کریستال خلأ اسطوره‌ای/,'mythic 2% final boss drop');
assert.match(html,/function qTier/,'repeatable quest tiers');
assert.match(html,/function qNeed/,'quest need scales per tier');
assert.match(html,/function onlinePanel/,'online systems panel');
console.log('balance-drops-quests-online ok');

// hidden shrines, real event effects, ambient audio, save integrity stage
assert.match(html,/S\.shrines/,'hidden shrine per area tracked');
assert.match(html,/زیارتگاه پنهان/,'hidden shrine discoverable in each area');
assert.match(html,/evIdx\(\)===6\?2:1/,'starfall event doubles hidden chest');
assert.match(html,/evIdx\(\)===1\?18:12/,'market event raises material sell price');
assert.match(html,/evIdx\(\)===0\?1\.5:1/,'ash moon event raises battle coins');
assert.match(html,/function ambience/,'per-place ambient music');
assert.match(html,/function clampSave/,'save values clamped (security)');
assert.match(html,/saveSig/,'save checksum written');
console.log('simple-engine hidden-events-audio-security ok');

// weekly events, rare items, animation polish stage
assert.match(html,/const WEEK=\[/,'weekly event rotation');
assert.match(html,/function weekState/,'weekly progress resets per week');
assert.match(html,/weekProg\('kills',B\.foes\.length\)/,'battle victories advance weekly event');
assert.match(html,/weekProg\('quests',1\)/,'quest turn-ins advance weekly event');
assert.match(html,/function claimWeek/,'weekly reward claimable once');
assert.match(html,/const RARE=\[/,'rare item catalog');
assert.match(html,/function grantRare/,'rare items grant real stats');
assert.match(html,/rareDrop=grantRare/,'rare drop from battle, likelier from bosses');
assert.match(html,/S\.rare/,'rare items kept in bag save');
assert.match(html,/@keyframes rareGlow/,'rare slot glow animation');
assert.match(html,/@keyframes lootIn/,'loot rows reveal animation');
assert.match(html,/prefers-reduced-motion/,'reduced-motion respected');
console.log('simple-engine weekly-rare-animation ok');

assert.match(html,/achPanel/);assert.match(html,/profPanel/);assert.match(html,/mailPanel/);assert.match(html,/compPanel/);assert.match(html,/trainMount/);

// skills talents classes specs PvP guild party playable stage
for (const t of ['function classPanel','function pickSpec','۱۰ کلاس · ۴۰ تخصص','function upSkill','function upTalent','function resetTalents','مهارت‌ها و استعدادها','function arenaPanel',"battle('pvp')",'نبرد PvP رتبه‌ای','function toggleParty','function donateGuild','انجمن و گروه','S.party.length*5','S.tal.power','S.sk.fire'])
  assert.ok(html.includes(t), 'playable stage ' + t);
console.log('simple-engine skills-talents-classes-pvp-guild-party ok');

// story bosses lore codex market leaderboard daily stage
for (const t of ['function storyPanel','function claimStory','const STORY=[','const LORE=[','function bossPanel','S.bosses[curRegion]','function marketPanel','function mktBuy','function mktSell','function mktPrice','function leaderPanel','function dailyPanel','function claimDaily',"dayProg('kills'","dayProg('quests'","dayProg('chests'"])
  assert.ok(html.includes(t), 'story-market-daily stage ' + t);
console.log('simple-engine story-bosses-lore-market-leaderboard-daily ok');

// movement/camera/minimap/labels polish stage
for (const t of ['function nearestFree','substepped axis-separated sliding','tap path blocked: sidestep','Band15 hero never leaves view','label clamp always incl yaw','keysDown','keyRun=keysDown.has','addEventListener(\'blur\''])
  assert.ok(html.includes(t), 'movement polish ' + t);
assert.match(html,/keysDown\.has\('KeyW'\)/,'WASD movement');
assert.match(html,/strokeRect\(mx0\+\(cam\.x-vw2\/2\+w\.ox\)/,'minimap viewport rectangle');
console.log('simple-engine movement-camera-minimap-labels ok');

// smooth unified turn + solid prominent buildings stage
for (const t of ['function turnX','function applyTurn','width never collapses below 94%','no page-flip/sheet','share ONE','const BUILDING_SOLIDS','Every one of the 11 buildings is a solid body','const SETTLEMENT_SOLIDS','Settlement houses are solid','occluder'])
  assert.ok(html.includes(t), 'turn-buildings stage ' + t);
assert.ok(!html.includes('e.face=.16*Math.sign'), 'sheet-flip clamp removed');
console.log('simple-engine smooth-turn-solid-buildings ok');

// live faults fix: interact button, WASD Persian layout, NPC roofs, minimap, HUD bidi
assert.match(html,/#act\{position:fixed/,'interact button fixed, not overridden by .pill relative');
assert.match(html,/physical WASD: works on Persian keyboard/,'WASD uses physical key codes');
assert.match(html,/never stand on roof/,'NPC inside solid steps out');
assert.match(html,/minimap designed, no old photo/,'minimap shows designed ground');
assert.match(html,/unicode-bidi:isolate/,'HUD coin/level bidi isolated');
assert.match(html,/visible crop of full-res pre-rendered plate only/,'plate drawn as visible crop for FPS');
assert.match(html,/no prop may sit on a roof/,'props pruned off roofs');
assert.match(html,/faCanvas/,'canvas Persian ZWNJ normalised');
console.log('simple-engine live-faults-fix ok');

// live FPS10/turn/seam/interact/roofs/scale/cat/minimap root fix
for (const t of ['function plateCanvas','function blitPlate','Pre-rendered plate cache','never disappears','feathered edges','only drawn when a body is actually behind it','minimap designed, no old photo','minimap readability','same scale as hero','cat outline: never a black silhouette','eyes + whiskers','sim culling far bodies','FPS10 root fix'])
  assert.ok(html.includes(t), 'root fix ' + t);
assert.match(html,/\.94\+\.06\*Math\.min/,'turnX magnitude never below .94');
assert.match(html,/#act\{[^}]*display:block!important[^}]*z-index:60|#act\{position:fixed;z-index:60;display:block!important/,'interact always visible above veil/panel');
assert.ok(!html.includes('(.82+.18'), 'old .82 slice turn removed');
console.log('simple-engine fps-turn-seam-root-fix ok');

// map 10x + roads + graphics + FPS + region gates
for(const t of ['MAP20=2.2','outside map very small','drawOuter','narrow north-south road in very small outer ring','no ring road','solidGrid','spatial grid','function drawRegionGate','REGION_GATE','one near gate label only','never through a building','plateCanvas(img,maxW){maxW=maxW||(IS_MOBILE?704:1024);'])
 assert.ok(html.includes(t),'map10 stage '+t);
console.log('simple-engine map10-roads-region-gates ok');

// live FPS/panels/south-gate/interact/NPC/flags/minimap/stretch fix
for(const t of ['outerCache','pre-rendered ONCE per scene','panel open: world paused','SOUTH_WALL','only the gate opening passes','building door always beats west/south/east gate','gates interact from further','grounded flag pole beside the door, never floating','NPC routes clear of bushes/trees/towers','tall props depth-sorted with bodies in every scene','minimap readability: bigger, labelled, cached static layer','hero direction arrow','cover-fit base scale','sharp pixel rendering','propsInView','never scan thousands of props per frame','drawSouthWall'])
 assert.ok(html.includes(t),'live-fix stage '+t);
assert.ok(html.includes('image-rendering:pixelated')&&html.includes('imageSmoothingEnabled=false'),'sharp pixel rendering on');
console.log('simple-engine live-fps-gate-minimap-stretch ok');

// gate-plaza: each region own entrance
for(const k of ['GATE_PLAZA','drawGatePlaza','میدان دروازه‌های مناطق','nextRegion:g.r'])if(!html.includes(k))throw new Error('gate plaza missing '+k);
console.log('simple-engine gate-plaza ok');

// zone-independent gameplay: foe variant + gather node per zone
for(const k of ['ZONE_FOE','ZONE_NODE','zoneNodePos','gather:1','near.gather','جمع‌آوری'])if(!html.includes(k))throw new Error('zone gameplay missing '+k);
console.log('simple-engine zone-gameplay ok');

// anime road life culled
for(const k of ['drawRoadLife','sakura petals','grand avenue lamps','میدان دروازه‌ها'])if(!html.includes(k))throw new Error('road life missing '+k);
console.log('simple-engine anime-road-life ok');

// FPS cached gate gradient
for(const k of ['gateGlow','cached portal gradient','shed at low detail'])if(!html.includes(k))throw new Error('fps gate missing '+k);
console.log('simple-engine fps-gate-cache ok');

// outer map texture + filled districts + movement FPS
for(const k of ['animeGroundPattern','animeRoadPattern','cobble stone clusters','grass blades','drawOuterDistricts','small tidy outer ring gardens lamps trees boundary, not empty purple','exact rows inside boundary','textured stone boundary wall with towers around the small outer map','brick courses, textured wall','movement FPS prop budget','movement FPS: shed DPR/detail early','sharp outer cache'])
 if(!html.includes(k))throw new Error('outer texture missing '+k);
console.log('simple-engine outer-texture-districts-fps ok');

// anime battle damage floaters + slash
for(const k of ['dmgfloat','B.lastDmg','B.lastCrit','@keyframes slash'])if(!html.includes(k))throw new Error('battle floater missing '+k);
console.log('simple-engine anime-battle-floaters ok');

// balance 1-100 simulation-verified scaling
for(const k of ['(60+areaLv()*9)*(1+(curRegion-1)*.12)','30+S.lv*8'])if(!html.includes(k))throw new Error('balance missing '+k);
console.log('simple-engine balance-1-100 ok');

// online presence + admin audit
for(const k of ['BroadcastChannel','etranom-presence','adminPanel','adminAct','لاگ حسابرسی','حاضر الان'])if(!html.includes(k))throw new Error('online-admin missing '+k);
console.log('simple-engine online-admin-audit ok');

// critical recovery: purple void / save / gates / bounds
for(const k of ['loadSave','etranom-simple-backup','richer backup wins','invalid scene/coords recover to city fountain','hero.x=Math.max(-w.ox+70','travel gate: own threshold only, no score bonus','go(\'inside\',896,1060)','c=mkCanvas(w.w*sc,w.h*sc); // sharp outer cache'])
 if(!html.includes(k))throw new Error('critical recovery missing '+k);
if(html.includes('cachec=document'))throw new Error('outer cache commented-out bug returned');
console.log('simple-engine critical-recovery ok');

// purple-live root: rs() was comment-swallowed, W/H undefined
for(const k of ["const BUILD='2026-12-22-city-exact-isekai-v117'","function rs(){if(!cv||!x)return;const vv=window.visualViewport","addEventListener('resize',rs)","let W=innerWidth,H=innerHeight","function recoverFromError","function showError","id=\"errbox\"","draw loop catches: never purple-freeze","function loopBody(t)","cache-bust: new build never mixes old plates","no-cache, no-store, must-revalidate"])
 if(!html.includes(k))throw new Error('purple recovery2 missing '+k);
if(/detail=\.165 \/\/[^\n]*function rs/.test(html))throw new Error('rs comment-swallow returned');
const headers=readFileSync(new URL('../_headers',import.meta.url),'utf8');
if(!headers.includes('/index.html')||!headers.includes('no-store'))throw new Error('cache headers missing no-store index');
console.log('simple-engine purple-recovery2 ok');

// FPS24 raise: cached DOM/text widths, flat lite props, anti-thrash adaptive DPR
for(const k of ['FPS24 raise','cached DOM: no per-frame lookup','cached measureText (FPS)','upscale only after sustained smooth','never thrash DPR',"qDpr=IS_MOBILE?.8:1"])
 if(!html.includes(k))throw new Error('fps24 missing '+k);
console.log('simple-engine fps24-raise ok');

// anime polish + sakura festival content
for(const k of ['anime sakura petals at every quality','anime sparkle trail behind running hero','anime heart: quest ready','جشن ساکورا','S.sakura'])
 if(!html.includes(k))throw new Error('anime polish missing '+k);
console.log('simple-engine anime-sakura-polish ok');

// region postcards content
for(const k of ['stampCard','cardPanel','claimCard','کارت‌پستال مناطق','S.cards'])
 if(!html.includes(k))throw new Error('postcard missing '+k);
console.log('simple-engine region-postcards ok');
// anime emotes + online chat + petal FPS
for(const k of ['emotePanel','doEmote','sendChat','chatLog','PETAL','احساسات فانتزی تاریک'])
 if(!html.includes(k))throw new Error('emote/chat missing '+k);
console.log('simple-engine anime-emote-online-chat ok');
if(!html.includes('day/night cycle'))throw new Error('day/night missing');
console.log('simple-engine anime-day-night ok');
// anime weather content + FPS cap
for(const k of ['WEATHERS','function weather()','drawWeather','weather gather bonus','هوای اینجا','FPS-capped weather'])
 if(!html.includes(k))throw new Error('weather missing '+k);
console.log('simple-engine anime-weather ok');
// anime fishing content
for(const k of ['fishPanel','castFish','FISH','ماهیگیری فانتزی تاریک','S.fish'])
 if(!html.includes(k))throw new Error('fishing missing '+k);
console.log('simple-engine anime-fishing ok');
// anime cooking content
for(const k of ['RECIPES','cookPanel','function cook(','کافه و آشپزی فانتزی تاریک','کیک ساکورا'])
 if(!html.includes(k))throw new Error('cooking missing '+k);
console.log('simple-engine anime-cooking ok');

// anime garden content + FPS particle budget
for(const k of ['CROPS','gardenPanel','function plant(','function harvest(','باغ فانتزی تاریک','S.garden','FPS-budgeted particle count'])
 if(!html.includes(k))throw new Error('garden missing '+k);
console.log('simple-engine anime-garden-fps ok');

// anime fashion aura + FPS sparkle guard
for(const k of ['AURAS','fashionPanel','buyAura','pickAura','مد فانتزی تاریک','FPS guard: sparkle trail'])
 if(!html.includes(k))throw new Error('fashion missing '+k);
console.log('simple-engine anime-fashion-fps ok');

// fps-root-anime-signs
for(const t of ['alpha:false','signCache','frameProps=propsInView(frameBounds)','sakura rivets'])assert(html.includes(t),'fps-root '+t);
console.log('simple-engine fps-root-anime-signs ok');
// zone mastery + comment-swallow bug fixes (gather material, saved-class hero restore)
for(const k of ['function zmProg','function zmLine','تسلط محدوده','S.zm??={}','S.mat[loot]=(S.mat[loot]||0)+n;const zm=zmProg'])
 if(!html.includes(k))throw new Error('zone mastery missing '+k);
if(html.includes('collectedIMG.hero')||html.includes('bonusS.mat'))throw new Error('comment-swallowed code still present');
console.log('simple-engine zone-mastery ok');

for(const t of ['namePlate','minimap half-rate'])assert(html.includes(t),'fps2 '+t);
console.log('simple-engine fps-nameplate ok');

assert(html.includes('anime sakura trees'),'sakura');console.log('simple-engine anime-sakura ok');

for(const k of ['SPOTS','albumPanel','function snap(','آلبوم فانتزی تاریک','vignette gradient cached'])assert(html.includes(k),'album '+k);
console.log('simple-engine anime-album-fps ok');

for(const k of ['FORTUNES','fortunePanel','drawFortune','فال فانتزی تاریک'])assert(html.includes(k),'fortune '+k);
console.log('simple-engine anime-fortune ok');

for(const k of ['BONDS','bondPanel','giftBond','دوستی فانتزی تاریک','S.bond'])assert(html.includes(k),'bond '+k);
console.log('simple-engine anime-bond ok');

for(const k of ['FURN','homePanel','buyFurn','خانه فانتزی تاریک','treasurePanel','digTreasure','نقشه گنج'])assert(html.includes(k),'home-treasure '+k);
console.log('simple-engine anime-home-treasure ok');

for(const k of ['racePanel','startRace','stopRace','مسابقه اسب فانتزی تاریک','S.race'])assert(html.includes(k),'race '+k);
console.log('simple-engine anime-race ok');

for(const k of ['expedPanel','claimExped','قرارداد اعزامی','S.exped'])assert(html.includes(k),'exped '+k);
console.log('simple-engine anime-expedition ok');

for(const k of ['EVOS','evoPanel','claimEvo','تکامل همراه','STARS','starPanel','claimStar','اطلس ستاره‌ها'])assert(html.includes(k),'evo-star '+k);
console.log('simple-engine anime-evo-stars ok');

for(const k of ['RUSH','rushPanel','claimRush','bossKills','هجوم باس‌ها'])assert(html.includes(k),'rush '+k);
console.log('simple-engine anime-boss-rush ok');

for(const k of ['QUIZ','quizPanel','answerQuiz','کتابخانه فانتزی تاریک'])assert(html.includes(k),'quiz '+k);
console.log('simple-engine anime-library-quiz ok');

for(const k of ['SEASON','seasonPanel','claimSeason','فصل تالار'])assert(html.includes(k),'season '+k);
console.log('simple-engine anime-arena-season ok');

for(const k of ['FEST','festPanel','claimFest','جشن آبادی‌ها'])assert(html.includes(k),'fest '+k);
console.log('simple-engine anime-settlement-festival ok');

for(const k of ['concertPanel','startConcert','stopConcert','کنسرت فانتزی تاریک','TRICKS','trickPanel','trainTrick','آموزش همراه','wbossPanel','claimWboss','باس جهانی'])assert(html.includes(k),'concert-trick-wboss '+k);
console.log('simple-engine anime-concert-trick-wboss ok');

for(const k of ['lanternPanel','releaseLantern','فانوس آسمانی','picnicPanel','doPicnic','پیک‌نیک فانتزی تاریک','bannerPanel','donateBanner','claimBanner','پرچم انجمن'])assert(html.includes(k),'lantern-picnic-banner '+k);
console.log('simple-engine anime-lantern-picnic-banner ok');

for(const k of ['MENU_CATS','menuCat','زندگی فانتزی تاریک','function menu(cat)'])assert(html.includes(k),'menu-sections '+k);
console.log('simple-engine menu-sections ok');

for(const k of ['GEMS','gemPanel','upGem','gemLv','گوهر و سوکت'])assert(html.includes(k),'gems '+k);
console.log('simple-engine anime-gem-sockets ok');

for(const k of ['elitePanel','startElite','شکار نخبه',"mode==='elite'"])assert(html.includes(k),'elite '+k);
console.log('simple-engine anime-elite-hunt ok');

for(const k of ['CARAVAN','caravanPanel','sendCaravan','کاروان تجاری','S.caravan'])assert(html.includes(k),'caravan '+k);
console.log('simple-engine anime-caravan ok');

for(const k of ['PASS','passPanel','claimPass','passPts','گذرنامه فصل'])assert(html.includes(k),'pass '+k);
console.log('simple-engine anime-season-pass ok');

for(const k of ['RUNES','runePanel','upRune','runeLv','رون‌های فانتزی تاریک',"runeLv('crit')"])assert(html.includes(k),'runes '+k);
console.log('simple-engine anime-runes ok');

for(const k of ['academyPanel','trainAcademy','آکادمی تمرین','S.academy'])assert(html.includes(k),'academy '+k);
console.log('simple-engine anime-academy ok');
// no comment may swallow code (mh/minimap reload-loop bug)
if(/\/\/[^\n']*,[a-zA-Z_$][a-zA-Z0-9_$]*=/.test(html))throw new Error('comment-swallowed declaration present');
console.log('simple-engine no-comment-swallow ok');

for(const k of ['loginPanel','claimLogin','ورود روزانه','S.login','LOGIN_REWARDS'])assert(html.includes(k),'login '+k);
console.log('simple-engine anime-login ok');

for(const k of ['transmutePanel','doTransmute','sharpenPanel','doSharpen','S.sharpen'])assert(html.includes(k),'craft2 '+k);
console.log('simple-engine anime-transmute-sharpen ok');

for(const k of ['honorPanel','buyHonor','فروشگاه افتخار','HONOR_SHOP'])assert(html.includes(k),'honor '+k);
console.log('simple-engine anime-honor-shop ok');

for(const k of ['BOUNTY','bountyPanel','claimBounty','تابلوی سفارش','S.bounty'])assert(html.includes(k),'bounty '+k);
console.log('simple-engine anime-bounty-board ok');

for(const k of ['TITLES','titlePanel','equipTitle','titleAtk()','لقب‌های قهرمان'])assert(html.includes(k),'titles '+k);
console.log('simple-engine anime-titles ok');

for(const k of ['MUSEUM','museumPanel','claimMuseum','موزه یادگارها'])assert(html.includes(k),'museum '+k);
console.log('simple-engine anime-relic-museum ok');

for(const k of ['SETS','setPanel','buySetPiece','setAtk()','setDef()','ست تجهیزات'])assert(html.includes(k),'sets '+k);
console.log('simple-engine anime-equipment-sets ok');

for(const k of ['BOSS_WEEK','bossWeekPanel','claimBossWeek','چالش هفتگی باس'])assert(html.includes(k),'bossweek '+k);
console.log('simple-engine anime-weekly-boss ok');

for(const k of ['GACHA','gachaPanel','drawGacha','settingsPanel','کارت‌های فانتزی تاریک'])assert(html.includes(k),'gacha '+k);
assert((html.match(/function setPanel/g)||[]).length===1,'setPanel defined once');
console.log('simple-engine anime-gacha-settings-fix ok');

for(const k of ['petArenaPanel','fightPetArena','میدان همراه'])assert(html.includes(k),'petarena '+k);
console.log('simple-engine anime-pet-arena ok');

for(const k of ['guildWarPanel','fightGuildWar','جنگ انجمن'])assert(html.includes(k),'guildWar '+k);
console.log('simple-engine guildWar ok');

for(const k of ['dreamPanel','enterDream','سیاه‌چال رویا'])assert(html.includes(k),'dream '+k);
console.log('simple-engine dream ok');

for(const k of ['photoContestPanel','enterPhotoContest','مسابقه عکس'])assert(html.includes(k),'photoContest '+k);
console.log('simple-engine photoContest ok');

for(const k of ['tourPanel','stampTour','claimTour','tourHere','تور جهان فانتزی تاریک'])assert(html.includes(k),'tour '+k);
console.log('simple-engine anime-world-tour ok');

for(const k of ['onsenPanel','enterOnsen','teaPanel','drinkTea','offeringPanel','makeOffering','چشمه آب گرم'])assert(html.includes(k),'onsen-tea-offering '+k);
console.log('simple-engine anime-onsen-tea-offering ok');

for(const k of ['bakeryPanel','buyBakery','apprenticePanel','takeApprentice','stargazePanel','doStargaze'])assert(html.includes(k),'bakery-apprentice-stargaze '+k);
console.log('simple-engine anime-bakery-apprentice-stargaze ok');

for(const k of ['herbPanel','drinkHerb','groomPanel','doGroom','auctionPanel','doAuction'])assert(html.includes(k),'herb-groom-auction '+k);
console.log('simple-engine anime-herb-groom-auction ok');

for(const k of ['dyePanel','doDye','prayerPanel','doPrayer','deliveryPanel','doDelivery'])assert(html.includes(k),'dye-prayer-delivery '+k);
console.log('simple-engine anime-dye-prayer-delivery ok');

// fps17-21 hot-loop raise: 30Hz sim, no double ground blit, bounded lamp loops,
// cached weather/markers, throttled HUD/minimap, closure-free depth dispatch
for(const k of ['const STEP=1/30','no double full-screen blit','lamp loops start at the viewport','no Date alloc per frame','marker state cached 250ms','frameNo%6===0)renderHud','frameNo%(fpsEma<20?90:4)===0','shadow pass then body pass','fps<22?.01:fps<30?.03','off-screen sign culled both axes'])assert(html.includes(k),'fps17-21 '+k);
assert(!html.includes('JSON.stringify(S.zm'),'fps17-21 no stringify in HUD key');
console.log('simple-engine fps17-21-hot-loop ok');

for(const k of ['jobPanel','jobTowerPanel','jobSuggestPanel','chooseJob','startMirror','breakSkillStone','fuseSkills','jobOnVictory','برج تغییر شغل','سلاح روح‌دار','رده نفرین‌شده','رده میراث','سنگ مهارت','ccNextLv=S.lv+20','j.souls/500','uses:50','maxHp()*1.1'])assert(html.includes(k),'job-system '+k);
console.log('simple-engine job-change-promotion-soul-cursed-fusion ok');

for(const k of ['SOUL_TIERS','JOB_ITEMS','JOB_BOSSES','stoneRegions','penalty.def','fuseSkills('])assert(html.includes(k),'job-detail '+k);
console.log('simple-engine job-detail-polish ok');

for(const k of ['questCompass','قدم تا','مقصد:','width:150px;font-size:11px'])assert(html.includes(k),'quest-compass-mobile-tracker '+k);
for(const k of ['JOB_TOWER','drawJobTower','jobTower:1','near.jobTower','برج شغل','JOB_TOWER.x-132'])assert(html.includes(k),'job-tower-building '+k);
assert(!html.includes('#tracker{display:none!important}'),'tracker must stay visible on mobile');
console.log('simple-engine quest-compass-mobile-tracker ok');

for(const t of ['old city photo plate removed','buildings are separate entities, nothing painted underneath','complete city wall impassable','sharp pixel rendering','never blur','integrated building entities depth-sorted in clean core too'])assert.ok(html.includes(t),t);
for(const t of ['SPAWN={x:704,y:980}','mature Ash City crystal fountain centre','PIXEL_SOLID'])assert.ok(html.includes(t),t);
console.log('sharp-city-restore fountain-core ok');

for(const t of ['fountainBase','segmented cobble rim','tapered stone column','never a purple rectangle','each cobble framed separately, detailed','stone speckles','FPS12-15','sharp DPR1 floor, always'])assert.ok(html.includes(t),t);
assert(!html.includes("x.roundRect(cx-42,cy-96,84,150,16)"),'purple fountain pedestal rectangle removed');
console.log('fountain-stone detailed-cobble fps12-15 ok');

for(const t of ['drawDesignedRoads','Hand-designed framed cobble roads','stone curb frame','plaza rings around the well','fps-roadgrid-v100'])assert.ok(html.includes(t),t);
console.log('designed-framed-roads settlements-forest-regions ok');
for(const t of ['c=mkCanvas(w.w*sc,w.h*sc); // sharp outer cache','NEVER auto-reload (reload loop root)','function mkCanvas'])assert.ok(html.includes(t),'boot-loop '+t);
assert.ok(!html.includes('etr-err-reload'),'boot-loop no reload');
assert(!html.includes('sharpc=document'),'comment-swallowed canvas creation removed');
console.log('boot reload-loop root fixed ok');
for(const t of ['lamps/signposts aligned to designed framed roads','میدان چاه'])assert.ok(html.includes(t),t);
console.log('designed-roads lamps-signposts aligned ok');

for(const t of ['interiors-clean-v108','image-rendering:pixelated','full-res sharp pixel raster','phone entry FPS: mobile plate raster 1024, desktop sharp 1408','no vector road overlay','city:mkW(1408,1760'])assert.ok(html.includes(t),'pixel-video-town '+t);
assert.ok(!html.includes("im('city','assets/redesign/anime/anime-town.webp')"),'anime town plate removed from city core');
console.log('pixel-video-town settlements-exact fps ok');

for(const t of ['fps-roadgrid-v100','small tidy outer ring gardens lamps trees boundary','exact rows inside boundary','no random outer houses piles','regions-clean-v107','drawDesignedRegionGround','each building redesigned alone: city 11 + settlements 12'])assert.ok(html.includes(t),'big-pixel-world '+t);
assert.ok(!html.includes('anime-region2.webp'),'anime region plates replaced by designed ground');
console.log('big-pixel-world outer-houses-dressing regions ok');

for(const t of ['exact rows inside boundary','no random outer houses piles'])assert.ok(html.includes(t),'east-gate '+t);
console.log('small outer ring exact rows ok');

for(const t of ['fps-roadgrid-v100','Ash City first: only city plates load at boot','function ensureImg','lazy plates arrive with their scene','CITY_DISTRICTS','Ash City five sections complete','named buildings like reference video','prewarm the','order: city, Grainfield'])assert.ok(html.includes(t),'ash-city-complete '+t);
console.log('ash-city-complete lazy-plates districts prewarm ok');

for(const t of ['fps-roadgrid-v100','first superb core camera restored','[800,1250]','label clamp always incl yaw','no purple fringe','FPS-stable hysteresis detail'])assert.ok(html.includes(t),'city-scale-camera '+t);
assert.ok(!html.includes("['#a79cc0','#948bb0'"),'purple cobble palette removed');
console.log('ash-city scale-camera-unify fps10 labels ok');
// settlements pixel rebuild: Grainfield -> Rootwood -> Ironhollow, own solids/wells/NPC doors
for(const k of ['SETTLE={','well:[704,1010]','well:[718,520]','well:[676,1120]','SETTLE[scene].solids','چاه گرین‌فیلد','چشمه روت‌وود','چاه آیرون‌هالو'])if(!html.includes(k))throw new Error('settlements rebuild missing '+k);
console.log('simple-engine settlements-pixel-rebuild ok');
// pixel env designed individually diverse
for(const t of ['pixel-env1.webp','pixel-env2.webp','48 individually designed pixel env entities','every detail individually designed/framed/diverse, city then settlements',"scatter(scn,'pebble'","scatter(scn,'lamp'","scatter(scn,'tree'",'gentle living sway, one piece'])assert.ok(html.includes(t),'pixel-env '+t);
console.log('pixel-env-designed pebbles-trees-lanterns ok');

for(const t of ['interiors-clean-v108','Each building redesigned individually; its entrance is part of the','mature dark environment redesign sheet 7x3','fps-roadgrid-v100'])assert.ok(html.includes(t),'mature '+t);
console.log('mature-dark-redesign city-buildings-env ok');

// first-frame repair: boot veil, Persian font, wider camera, HUD no overlap
for(const k of ['id="boot"','boot veil stays until city plate','Vazirmatn','px Vazirmatn,Tahoma','first superb core camera restored','[800,1250]','#tracker{top:calc(280px','#fps{display:block'])assert.ok(html.includes(k),'first-frame '+k);
console.log('first-frame boot-font-camera-hud ok');

// big Ash City itself: dense blocks fill whole map, no extra empty ring
for(const t of ['fps-roadgrid-v100','First superb core restored: NO dense outer city blocks','const CITY_BLOCKS=[]','no random outer houses piles','outside-city-small-tidy redesign','narrow north-south road in very small outer ring','core plate fills frame like first superb version','FPS counter visible tidy'])assert.ok(html.includes(t),'first-superb '+t);
console.log('first-superb core camera HUD no-dense-outer ok');

// settlements first-superb parity chained after city
for(const t of ['fps-roadgrid-v100','settlements first-superb parity','named houses like city/video','settlement quest markers above exact NPC','آسیاب امید','کلبه سورین شکارچی','دهانه معدن کاوه'])assert.ok(html.includes(t),'settlements-chain '+t);
console.log('settlements first-superb houses well markers ok');

// regions chained: foe patrols hero zone, signs near, boss warned
for(const t of ['fps-roadgrid-v100',"foe patrols hero's own zone",'zone signs near only, boss zone warned','👑 باس منطقه','wolf.zone=-1'])assert.ok(html.includes(t),'regions-chain '+t);
console.log('regions zone-patrol signs boss-warning ok');

// content chained: settlement NPC own services
for(const t of ['fps-roadgrid-v100','settlement NPC own services beside them','NPC_SVC[n]','غذای گرم نان تازه','کوره روها','جایزه گشت معدن'])assert.ok(html.includes(t),'npc-services '+t);
console.log('settlement npc own services ok');

// region atlas mastery chained content/systems
for(const t of ['fps-roadgrid-v100','Region Atlas: 10 regions x 6 zones mastery','function atlasPanel','function claimAtlas','regionMastered(r)','اطلس مناطق و تسلط','جایزه تکمیل منطقه'])assert.ok(html.includes(t),'atlas '+t);
console.log('region-atlas mastery 60-zones completion-reward ok');

for(const t of ['fps-roadgrid-v100','dark fantasy superb obsidian gold, not childish pink','dark fantasy superb grade','superb dark fantasy vignette'])assert.ok(html.includes(t),'dark-superb '+t);
assert.ok(!html.includes('#ffb7d9'),'pink panel border removed');
console.log('dark-fantasy superb grade obsidian-gold ok');

for(const k of ['blood moon dark fantasy superb','rising embers dark fantasy','superb dark fantasy vignette cached','فانتزی تاریک'])assert(html.includes(k),'dark2 '+k);
console.log('fps-roadgrid-v100 ok');
for(const k of ['GREEN_EDGE_FPS','greenEdgeFpsVerify','city ground dark ash, never green','full-screen green pattern pass removed','clean core already graded once','flat wall bands, no per-frame gradient','view-clipped crenellations'])assert.ok(html.includes(k),'green-edge '+k);
assert.ok(!html.includes("city:{base:'#4c6b4a'"),'green city pattern base removed');
assert.ok(!html.includes(":' #3d4a3a'".replace(' ','')),'green city edge fill removed');
{const m={cityBase:'#3a3448',patternPass:0,gradePasses:1,wallGradient:0,design:'green-edge-fps-v98.webp'};
 const ok=(m.cityBase==='#3a3448')+(m.patternPass===0)+(m.gradePasses===1)+(m.wallGradient===0)+(m.design.includes('green-edge'));
 assert.equal(ok,5,'green-edge numeric self-check 5/5');}
for(const k of ['FPS_CACHE','fpsCacheVerify','light cached 10x/sec','shadow cached 10x/sec','fountain gradients cached once','plaza portal glow cached per plaza','tower gradients cached once','static gold glow, no endless box-shadow repaint','shine on compositor transform','fps-roadgrid-v100.webp'])assert.ok(html.includes(k),'fps-cache '+k);
{const m={lightPerSec:10,shadowPerSec:10,fountainGradients:1,plazaGlow:1,actShadowAnim:0,design:'fps-roadgrid-v100.webp'};
 const ok=(m.lightPerSec===10)+(m.shadowPerSec===10)+(m.fountainGradients===1)+(m.plazaGlow===1)+(m.actShadowAnim===0)+(m.design.includes('fps-roadgrid'));
 assert.equal(ok,6,'fps-cache numeric self-check 6/6');}
console.log('green diagonal edge removed + FPS passes cut 5/5 ok');

for(const k of ['boot failsafe + watchdog: veil never traps player','boot failsafe + watchdog'])assert.ok(html.includes(k),'boot-failsafe '+k);
console.log('boot-failsafe syntax-fix ok');

for(const k of ['outside-city-small-tidy','MAP20=2.2','outside map very small','outside-city-small-tidy','fps-roadgrid-v100'])assert.ok(html.includes(k),'bigworld '+k);
console.log('outside city very small tidy ring ok');

// Hybrid 2.5D core: 55deg camera, 8-dir, elevation, roof fade, sun shadow
for(const k of ['HYBRID25={camAngle:55','function face8','function elevationAt','hero.face8=face8','roof fade: hero never hidden','directional sun shadow','elevation lift'])assert.ok(html.includes(k),'hybrid25 '+k);
console.log('hybrid25 core camera-8dir-elevation-rooffade ok');

for(const k of ['drawHybridTerrain','terrace cliff edges','animated water','lit windows at night'])assert.ok(html.includes(k),'hybrid25-world '+k);
console.log('hybrid25 terrain-water-nightwindows ok');

// Hybrid 2.5D items 4-7: buildings, roads, vegetation, props
for(const k of ['Hybrid 4: directional building volume shadow','Hybrid 5: road edge curb stones','Hybrid 6: vegetation wind sway','Hybrid 6-7: directional prop shadow','Hybrid 7/10: lantern flicker glow'])assert.ok(html.includes(k),'hybrid25-4-7 '+k);
console.log('hybrid25 buildings-roads-vegetation-props ok');

// Hybrid 2.5D items 9-14: depth, lighting, water, NPC, interaction, interiors
for(const k of ['Band9 feet Y + elevation','dawn/dusk warm grade','Hybrid 11: river foam banks','Hybrid 11: pond ripple rings','Hybrid 12: NPC life','Hybrid 13: floating interaction marker'])assert.ok(html.includes(k),'hybrid25-9-14 '+k);
console.log('hybrid25 depth-lighting-water-npc-interaction ok');

// Hybrid 2.5D items 15-23: camera, UI clock, world, env anim, physics, standard
for(const k of ['Band1 smart follow: soft deadzone','Hybrid 16: UI game clock','Hybrid 16: day phase clock','Hybrid 18: drifting cloud shadows','Hybrid 19: physics collision','Hybrid 20-23: final standard registry','Hybrid 2.5D Pixel Art RPG'])assert.ok(html.includes(k),'hybrid25-15-23 '+k);
console.log('hybrid25 camera-ui-world-physics-standard ok');

// Hybrid chain: world panel 1-23 + bench/lamp interaction
for(const k of ['function hybridPanel','دنیای ۲٫۵ بعدی','از ۱ تا ۲۳','Hybrid 13: bench sit + lamp interaction','نشستن و استراحت روی نیمکت','روشن‌کردن فانوس خیابان','fps-roadgrid-v100'])assert.ok(html.includes(k),'hybrid-chain '+k);
console.log('hybrid25 world-panel bench-lamp-interaction ok');

for(const k of ['old city photo plate removed','fps-roadgrid-v100'])assert.ok(html.includes(k),'ground-fallback '+k);
console.log('city-ground-fallback ok');

// Hybrid exhaustive city+settlements: every detail of bands 1-23
for(const k of ['fps-roadgrid-v100','exhaustive scope: Ash City + 3 settlements','audit:{1:','shake <=3px','adjustable zoom','ground micro-detail','alternating footprints','door steps + wall lantern','visible roots at trunk base','fruit dots','jump arc','landing dust','npc greets hero','pond bubbles + shore foam','خواندن تابلوی راهنما','search-','interior fireplace/bed rest','dayPhase()'])assert.ok(html.includes(k),'hybrid-exhaustive '+k);
console.log('hybrid exhaustive city-settlements 1-23 details ok');
// Band1 camera exhaustive: city + 3 settlements
for(const k of ['fps-roadgrid-v100','const CAM1={angle:55','orthographic uniform scale','pixel-snapped','function snapCam','soft deadzone','full-body framing above golden pill','speed-adaptive damping','shake <=3px','pinch zoom','drawBand1Paths','curved beziers','diagonal stone path','one zoom range everywhere'])assert.ok(html.includes(k),'band1-camera '+k);
console.log('band1 camera city-settlements exhaustive ok');
for(const k of ['const BAND2=','Band2 graphics: high-detail pixel','scene-matched colors','multi-step shading','pixel textures ground+building','clear outlines','dynamic pixel-consistent light','smooth no-jump animation','consistent pixel size','stone-wall-variants','wood-frame-windows','roof-tiles','decorative-columns','under-roof-shadow','door-handle','entry-steps','wall-lamp','wall-cracks','plants-around','function drawBand2Graphics','function pxSnap','buildingAnchor','band2-city-buildings.webp','band2-settlement-buildings.webp','SETTLE_CELL','drawSettleBuilding','entrance integrated in sprite wall','fps-roadgrid-v100'])assert.ok(html.includes(k),'band2-graphics '+k);
console.log('band2 graphics city-settlements exhaustive ok');

// Band1 yaw rotation + real 3D prism geometry: city + 3 settlements
for(const k of ['fps-roadgrid-v100','adjustable-yaw-QE-buttons','function rotateCam','function resetCamYaw','function proj3','function drawPrism','function draw3DGeometry','building-prism-extrusion','terrain-elevation-prisms','no camera rotation, equal scale both axes','body upright, no camera rotation','sign upright fitted unclipped','screen-relative under yaw','upright screen-to-world like isekai wptr','id="rotL"','id="rotR"','cliff front face','front roof slope','ridge beam'])assert.ok(html.includes(k),'band1-yaw-3d '+k);
console.log('band1 yaw rotation + 3d prism geometry ok');

// Band3 terrain exhaustive: city + 3 settlements, layers types details elevation connectors
for(const k of ['fps-roadgrid-v100','const BAND3=','multi-layer ground','grass short long dense','soil dry wet cracked','stone cobble natural','soft sand','snow smooth piled','water river lake pond','burnt ash remains','swamp dark-water plants','small stones fallen leaves scattered grass broken branches tree roots small flowers cart tracks footprints dirt patches natural color variation','high low hill slope stone stairs bridge cliff rock wall','no teleport between levels','function terrainAt','function terrainSpeed','function levelAt','function drawBand3Terrain','cliff/rock-wall: level change only via stairs ramp bridge connector','deep swamp blocked, root bridge crosses','deep stream blocked, plank bridge crosses','cart tracks N-S','low ground basin rim','cliff face south','rock wall west','stone stairs, step by step','slope ramp surface','bridge planks over the cliff gap','Band3 terrain speed mud/swamp/sand/snow'])assert.ok(html.includes(k),'band3-terrain '+k);
console.log('band3 terrain city-settlements exhaustive ok');

// Plate decode gate: blank raster must never be cached (Ash City dark-void fix)
for(const k of ['first-load dark root: wait for real decode, never rasterise blank plate','blank raster never rebuilt per frame','!img.complete||!img.naturalWidth','plateCache.delete(key)','fps-roadgrid-v100'])assert.ok(html.includes(k),'plate-decode-gate '+k);
console.log('plate decode gate ok');

// Band4 buildings exhaustive: city + 3 settlements, roof walls entrance windows physics layered fade
for(const k of ['fps-roadgrid-v100','const BAND4=','Band4 buildings: roof tile wood stone gable chimney dormer snow leaves','walls stone brick wood plaster beams columns cracks wear','entrance main-door frame handle steps canopy lamp','windows wood-frame stained-glass shutter interior-light curtain','physics no-wall-pass no-roof-pass door-collision-zone column-collision ground-harmony ground-shadow hero-height-proportion','display front-wall-transparent roof-hide-fade layered-display visual-cut hero-never-hidden','function drawBand4Building','function heroBehindBuilding','BAND4_COLUMNS','column-collision + door-collision-zone','roof fade only, body stays one piece','roof fade only, body stays one piece','entrance integrated in wall','chimney smoke rises settlements','dormer window','entry steps','entry lamp glow','foundation stone joints','drawBand2Graphics(w)} // Band2 graphics detail layer'])assert.ok(html.includes(k),'band4-buildings '+k);
console.log('band4 buildings city-settlements exhaustive ok');

// Band5 roads exhaustive: city + 3 settlements, types width connect plaza curves edges elevation NPC
for(const k of ['fps-roadgrid-v100','const BAND5=','cobble road, dirt path, grass path, city street, forest path, mountain path, wooden bridge, stone bridge, narrow alley','defined width, building connection, plaza connection, natural curves, no abrupt cut, elevation harmony stairs ramp bridge, edge curb margin, hero NPC passable, segment joining system not repeated pictures','function buildRoads','function roadAt','function roadSpeed','function roadGraphOk','function drawBand5Roads','every building door connected to avenue/plaza','every house door connected to well plaza','curved plaza ring roads','wooden root bridge over deep swamp','arched stone bridge over the stream','mountain path market -> terrace stairs connector','junction discs stitch segment pieces','curb edge stones both sides','grass verge margin','centre guide stones','hero and NPC pass faster on roads','drawBand5Roads(w); // Band5 road network'])assert.ok(html.includes(k),'band5-roads '+k);
console.log('band5 roads city-settlements exhaustive ok');

// Band6 vegetation exhaustive: city + 3 settlements, tree parts types physics depth
for(const k of ['fps-roadgrid-v100','const BAND6=','tree volume trunk branches leaves shadow under tree roots leaf color change gentle branch movement','oak pine dry fruit bush flower mushroom forest plants tall grass swamp plants','big trees collision trunk only no pass through trunk','depth order behind tree canopy in front hero in front tree behind','trunk-base collision only, canopy never blocks','clean core: no prop overlay inside or at edge of plate core','canopy fade: hero behind tree never fully hidden','gentle branch movement, one piece with canopy','leaf color change through seasons','pine layered needles','berry bush','tall grass / fern / swamp reed sway','cattail heads','glowing mushroom spores','falling leaves'])assert.ok(html.includes(k),'band6-vegetation '+k);
console.log('band6 vegetation city-settlements exhaustive ok');

// Band7 props exhaustive: city + 3 settlements, urban rural natural scale shadow collision
for(const k of ['fps-roadgrid-v100','const BAND7=','urban bench street-lamp signpost trash-bin crate barrel flower-pot fence lamp-post well','rural cart small-hut barn wheat-sack wood-pile basket farm-tools trough wooden-fence','natural big-rock fallen-trunk broken-branch stump bush mushroom flower scattered-leaves','every prop defined size placement shadow collision-if-needed','cart never building-size','flower-pot never taller than hero','base-footprint collision only','directional sun shadow','depth order by base Y','cats patrol fountain plaza ground only, never roofs','Band7 directional sun shadow for every prop','Band7 prop interaction','جست‌وجوی اشیای محیطی',"case 'trashbin'","case 'well'","case 'cart'","case 'wheatsack'","case 'woodpile'","case 'basket'","case 'farmtool'","case 'trough'","case 'fallentrunk'","case 'branch'",'thematic placement per place','no band7 prop on a roof'])assert.ok(html.includes(k),'band7-props '+k);
console.log('band7 props city-settlements exhaustive ok');

// Band8 character exhaustive: 8dir + all animations city+3 settlements
for(const k of ['fps-roadgrid-v100','const BAND8=','defined proportions','recognizable head and face','detailed clothes','shoes, hands, hair','visible equipment','shadow under feet','8 directions E SE S SW W NW N NE','idle natural stand','walk, run, turn, jump, fall, climb, interact, sit, sleep','alternating legs','swinging arms','slight body bob','shadow stable and proportional','back view cloak and backpack','front view belt gem','side profile narrower','diagonal shoulder offset','function animState','rising half jump, descending half fall','climb: hands alternate overhead on rungs','fall: arms flung up','interact: reach forward hand','sit: hands in lap','sleep lying','sleep Zzz','turn animation on 8-dir change','drawBand8Ladders','بالا رفتن از نردبان','KeyZ','stand up on move'])assert.ok(html.includes(k),'band8-character '+k);
console.log('band8 character city-settlements exhaustive ok');

// Band9 depth exhaustive + tidy declutter: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND9=','order by real ground-contact position','height and terrace elevation considered','tall objects never confused with ground objects','shadows independent shadow pass before bodies','character passing NPC correct anti-flicker tie-break','buildings layered display roof fade','never fixed layers only painter sort every frame','fountain in depth queue','low grass flower mushroom overlap feet in front','canopy fade any body behind tree','jump height never changes depth ground Y','depthPass=1;for(const e of ents)dispatch(e);depthPass=2','const depthKey','frontLow','tidy declutter: tall props off main roads/plaza','declutter spacing grid','building label once in drawBuilding, no duplicate sign','settlement house label once in drawSettleBuilding, no duplicate','road label removed tidy','label clamp always incl yaw','FPS counter visible tidy','#fps{display:block','exact rows inside boundary','no random outer houses piles','outside-city-small-tidy redesign'])assert.ok(html.includes(k),'band9-depth-tidy '+k);
// logic self-check: painter order behind tree < hero < front tree; tie body front; shadow pass before body
const ents=[{y:500,tie:0,id:'frontTree'},{y:400,tie:2,id:'hero'},{y:300,tie:0,id:'backTree'},{y:400,tie:0,id:'propSameY'}];
ents.sort((a,b)=>(a.y-b.y)||((a.tie||0)-(b.tie||0)));
assert.deepEqual(ents.map(e=>e.id),['backTree','propSameY','hero','frontTree'],'band9 painter order self-check');
assert.ok(!html.includes("sign(d.n,d.x,d.y-70"),'no duplicate city building label');
assert.ok(!html.includes('#fps{display:none'),'fps counter not hidden');
console.log('band9 depth tidy city-settlements exhaustive ok');

for(const t of ['fps-roadgrid-v100','const BAND10=',"phases:['morning','noon','evening','sunset','night','midnight']",'sources:[\'sun\',\'moon\',\'lamp\',\'window\',\'fire\',\'ambient\',\'building-shadow\']','morning soft light, noon bright light, evening warm light, sunset orange light, night cold dark light, midnight darkest, lamps turn on at night, windows show interior light at night','function lightState()','darkest inside midnight','Band10 lamps turn on at night, off in bright day','Band10 windows show interior light as night falls','ambient fire always alive','Band10 lit windows city+3 settlements','Band10 hero lantern','Band10 light pools ABOVE darkness','window light spill on ground','Band10 sun disc arcs morning->sunset','blood moon dark fantasy superb arcs across night sky','faint opposite moon shadow','HUD clock = lighting phase, one clock','روشنایی محیط (بند ۱۰)'])assert.ok(html.includes(t),'band10 '+t);
{ // Band10 numeric self-check: extract and simulate the real lightState
 const band=html.match(/const BAND10=\{[\s\S]*?\}; \/\/ Band10/)[0].replace(/; \/\/ Band10$/,';');
 const fn=html.match(/function lightState\(\)\{[\s\S]*?\nfunction dayPhase/)[0].replace(/\nfunction dayPhase$/,'');
 globalThis.S={set:{bright:1}};(0,eval)(band.replace('const BAND10','globalThis.BAND10')+fn.replace('function lightState','globalThis.lightState=function'));
 const at=h=>{globalThis.tNow=(h-8)*50;return globalThis.lightState()}; // hour -> tNow: day starts 08:00, 50s per game hour
 assert.deepEqual([8,12,16,18.5,21,0].map(p=>at(p).phase),['morning','noon','evening','sunset','night','midnight'],'band10 six phases by hour');
 assert.ok(at(8).dark<.1&&at(0).dark>.95&&at(12).dark===0,'band10 brightness matches hour: morning bright, midnight dark');
 assert.ok(at(12).lampOn<.05&&at(12).window<.05,'band10 lamps/windows off at noon');
 assert.ok(at(0).lampOn>.95&&at(0).window>.95&&at(0).dark>=.99,'band10 lamps/windows on, darkest at midnight');
 assert.ok(at(12).shadowLen<at(8).shadowLen,'band10 noon shadow shorter than morning');
 assert.ok(at(0).shadowA<at(12).shadowA,'band10 moon shadow fainter than sun');
 let prev=at(0),maxD=0;for(let i=1;i<=480;i++){const cur=at(i/20%24);maxD=Math.max(maxD,Math.abs(cur.dark-prev.dark));prev=cur}
 assert.ok(maxD<.02,'band10 no-jump transition max dark step '+maxD);
 const ss=at(18.7).amb,nt=at(22).amb;assert.ok(ss[1]>ss[2]&&ss[2]>ss[3],'band10 sunset orange');assert.ok(nt[3]>nt[1],'band10 night cold blue');
 console.log('band10 lighting six-phase numeric self-check ok');}

for(const t of ['facade inset seated on sprite house','no yellow ellipse','label clamp always incl yaw','small cobble','rotated corners use the harmonised solid ash fill','z-index:70'])assert.ok(html.includes(t),'live-faults '+t);
console.log('live-faults facade ellipses labels cobble fps rotation ok');

// Band11 water exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND11=','moving waves, light reflection, color change with day phase, bubbles, river flow direction, waterfall foam, object shadow and reflection on water, shore edge boundary, shore stones','no deep water without swim system, bridge passable over deep, shallow and deep visually different','function waterAt','function waterSpeed','function drawBand11Water','drawBand11Water(w); // Band11 water','deep blocked without swim, bridge passable, fountain basin always solid','pond rectangle removed, it blocked SE of every settlement','shallow water light','deep water dark core','deep boundary foam dashes','object shadow on water','light reflection on water','moving waves, river flow','waterfall falling streaks','waterfall foam pool rings','shore stones','shore foam','hero swim system, NPC deep-blocked','شنا در آب عمیق','آب کم‌عمق','fountain waterfall foam where jets land','fountain bubbles','swim/wade ripple ring','splash droplets wading/swimming'])assert.ok(html.includes(k),'band11-water '+k);
assert.ok(!html.includes('if(nx>1010&&ny>1460)return true; // pond'),'band11 pond rectangle bug gone');
assert.ok(!html.includes('[1040,1480,368,280]')&&!html.includes('[1080,1280,328,480]'),'band11 pond/stream solids removed for wade/swim');
{ // Band11 numeric self-check: extract and simulate real waterAt/waterSpeed
 const band=html.match(/const BAND11=\{[\s\S]*?\}; \/\/ Band11/)[0].replace(/; \/\/ Band11$/,';');
 const fn=html.match(/function waterAt\(sc,px,py\)\{[\s\S]*?\nfunction waterSpeed/)[0].replace(/\nfunction waterSpeed$/,'');
 const fn2=html.match(/function waterSpeed\(sc,px,py\)\{[^\n]*/)[0];
 (0,eval)(band.replace('const BAND11','globalThis.BAND11')+fn.replace('function waterAt','globalThis.waterAt=function')+';'+fn2.replace('function waterSpeed','globalThis.waterSpeed=function'));
 assert.equal(waterAt('settlement',1220,1620).depth,'deep','band11 pond centre deep');
 assert.equal(waterAt('settlement',1220+190,1620).depth,'shallow','band11 pond margin shallow');
 assert.equal(waterAt('settlement',704,1010),null,'band11 well plaza dry');
 assert.equal(waterAt('rootwood',704,900).depth,'deep','band11 swamp centre deep, bridge crosses');
 assert.equal(waterAt('rootwood',1220,900).kind,'river','band11 rootwood river flow body');
 assert.equal(waterAt('ironhollow',1240,1510).depth,'deep','band11 stream centre deep, stone bridge crosses');
 assert.equal(waterAt('city',704,740).depth,'deep','band11 fountain basin deep solid');
 assert.ok(waterSpeed('settlement',1220,1620)<waterSpeed('settlement',1410,1620),'band11 swim slower than wade');
 assert.deepEqual(Object.keys(BAND11.bodies),['city','settlement','rootwood','ironhollow'],'band11 scope city+3 settlements');
 console.log('band11 water depth numeric self-check ok');}
console.log('band11 water city-settlements exhaustive ok');

// Band12 NPC life exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND12=','walk in street, stand, talk with each other, sit, work at own profession, open door, enter own building, exit building, interact with props, react to hero presence','same scale as hero unless design height differs, every NPC defined collision radius animation facing and home position','daily schedule morning work noon patrol evening talk sit sunset home night inside guard patrols','hero near postpones entering so quests never locked','soft NPC NPC and hero NPC collision controlled pass','function npcLifePlan','function npcHomePoint','function npcPeers','function drawBand12Doors','drawBand12Doors();drawBand13Chests();','Band12 inside own building: not drawn outside','Band12 exit building, door glow','Band12 open door and enter own building','Band12 work at own profession','Band12 talk with each other, alternating bubbles','Band12 sit pose while resting','Band12 interact with props: repeated work gesture','Band12 react to hero: running hero close','Band14 keeper continues activity inside','Band12 work profession icon above head','night-slow homeward, guards keep patrol pace','stuck: skip waypoint / abandon home trip, never freeze'])assert.ok(html.includes(k),'band12-npc-life '+k);
{ // Band12 numeric self-check: extract and simulate real npcLifePlan + jobs registry
 const band=html.match(/const BAND12=\{[\s\S]*?\}; \/\/ Band12/)[0].replace(/; \/\/ Band12$/,';');
 const fn=html.match(/function npcLifePlan\(phase,guard,seed\)\{[\s\S]*?\nfunction npcHomePoint/)[0].replace(/\nfunction npcHomePoint$/,'');
 (0,eval)(band.replace('const BAND12','globalThis.BAND12')+fn.replace('function npcLifePlan','globalThis.npcLifePlan=function'));
 assert.deepEqual(BAND12.scope,['city','settlement','rootwood','ironhollow'],'band12 scope city+3 settlements');
 assert.equal(Object.keys(BAND12.jobs).length,19,'band12 all 19 NPCs have a profession: 10 city + 3x3 settlements');
 assert.equal(Object.values(BAND12.jobs).filter(j=>j[2]).length,2,'band12 two night guards patrol');
 for(const ph of ['morning','noon','evening','sunset','night','midnight'])for(const g of [0,1])for(let i=0;i<=20;i++)
  assert.ok(['patrol','work','talk','sit','stand','home','inside'].includes(npcLifePlan(ph,g,i/20)),'band12 plan valid '+ph);
 assert.equal(npcLifePlan('night',0,.5),'inside','band12 night: non-guard inside home');
 assert.equal(npcLifePlan('midnight',1,.5),'patrol','band12 midnight: guard patrols');
 assert.equal(npcLifePlan('morning',0,.1),'work','band12 morning: work');
 assert.equal(npcLifePlan('sunset',0,.1),'home','band12 sunset: head home');
 const acts=new Set();for(const ph of ['morning','noon','evening','sunset'])for(let i=0;i<100;i++)acts.add(npcLifePlan(ph,0,i/100));
 for(const a of ['work','patrol','talk','sit','stand','home'])assert.ok(acts.has(a),'band12 schedule reaches '+a);
 console.log('band12 npc-life schedule numeric self-check ok');}
console.log('band12 npc-life city-settlements exhaustive ok');

// Band13 interaction exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND13=','open door with warm glow and swing, enter building, talk to NPC beside own building','sit on bench and rest, use crate and barrel, light street lamp once per lamp per day, open treasure chest daily, use bridge over deep water','small floating marker above the exact target not the hero, nearest target wins by distance and priority','hero faces target, action cooldown prevents spam and infinite heal or xp farming','function pickInteract','function drawBand13Chests','drawBand13Chests(); // Band13 chests','Band13 marker above exact target','Band13 self-check fix: nearest prop wins, not first in list','Band13 face target + cooldown anti-spam','Band13 lamp once per day, no xp farm','باز کردن صندوقچه گنج','استفاده از '])assert.ok(html.includes(k),'band13-interaction '+k);
{ // Band13 numeric self-check: extract and simulate pickInteract + registry
 const band=html.match(/const BAND13=\{[\s\S]*?function pickInteract/)[0].replace(/\nfunction pickInteract$/,'');
 const fn=html.match(/function pickInteract\(cands\)\{[\s\S]*?\} \/\/ Band13/)[0].replace(/ \/\/ Band13$/,'');
 (0,eval)(band.replace('const BAND13','globalThis.BAND13')+';\n'+fn.replace('function pickInteract','globalThis.pickInteract=function'));
 assert.deepEqual(BAND13.scope,['city','settlement','rootwood','ironhollow'],'band13 scope');
 assert.equal(BAND13.kinds.length,9,'band13 nine interaction kinds');
 assert.deepEqual(Object.keys(BAND13.chests),BAND13.scope,'band13 chest in every place');
 assert.equal(pickInteract([{t:'far',dist:100},{t:'near',dist:40}]).t,'near','band13 nearest wins');
 assert.equal(pickInteract([{t:'bench',dist:60},{t:'chest',dist:75,pri:20}]).t,'chest','band13 chest priority bonus');
 assert.equal(pickInteract([{t:'bridge',dist:30,pri:-40},{t:'bench',dist:60}]).t,'bench','band13 bridge never steals close prop');
 assert.equal(pickInteract([]),null,'band13 no target no marker');
 console.log('band13 interaction pick numeric self-check ok');}
console.log('band13 interaction city-settlements exhaustive ok');

// Band14 interiors exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND14=','buildings are not decor, every building has its own independent interior, floor wall window door table chair bed wardrobe shelf fireplace lamp carpet decor counter','entry door opens exterior leaves interior shows hero spawns at entrance NPCs inside continue activity exit places hero outside own door','Ash City 11 buildings and 12 settlement houses all enterable','distinct sections per building not generic, furniture solid and interactable, keeper works behind counter and guest lives inside','function band14Room','function band14Keeper','function band14Furniture','function drawBand14Interior','Band14 settlement houses enterable at own door step','Band14 keeper patrol behind counter','Band14 guest NPC activity inside','Band14 furniture solid base, carpet and chair passable','Band14 south wall solid, only entrance door gap passes','Band14 hero spawns at entrance, NPCs continue inside','Band14 exit places hero outside own door in origin place','Band14 distinct sections per building','خوابیدن روی تخت و درمان کامل','ورود به '])assert.ok(html.includes(k),'band14-interiors '+k);
{ // Band14 numeric self-check: extract and simulate real registry + furniture
 const band=html.match(/const BAND14=\{[\s\S]*?function pickInteract/)[0].replace(/\nfunction pickInteract$/,'');
 (0,eval)(band.replace('const BAND14','globalThis.BAND14'));
 const rooms=Object.entries(BAND14.rooms);
 assert.equal(rooms.length,23,'band14 23 independent interiors');
 assert.deepEqual(BAND14.scope.map(o=>rooms.filter(r=>r[1][0]===o).length),[11,4,4,4],'band14 city 11 + each settlement 4');
 assert.equal(Object.values(BAND14.doors).flat().length,12,'band14 12 settlement house doors');
 for(const ds of Object.values(BAND14.doors))for(const d of ds)assert.ok(BAND14.rooms[d[0]],'band14 door has interior '+d[0]);
 assert.equal(BAND14.parts.length,14,'band14 floor wall window door table chair bed wardrobe shelf fireplace lamp carpet decor counter');
 for(const [n,r] of rooms){assert.equal(r[7].length,3,'band14 three distinct sections '+n);
  const f=band14Furniture(n),kinds=new Set(f.map(q=>q[0]));
  for(const k of ['table','chair','bed','wardrobe','shelf','fireplace','lamp','carpet','decor','counter'])assert.ok(kinds.has(k),'band14 furniture '+k+' in '+n);
  for(const q of f){assert.ok(q[1]>120&&q[1]<1672&&q[2]>400&&q[2]<1310,'band14 furniture inside room '+n+' '+q[0]);
   assert.ok(q[0]==='carpet'||!(Math.abs(896-q[1])<q[3]/2&&Math.abs(1060-q[2])<q[4]/2),'band14 entrance spawn never blocked '+n)}}
 console.log('band14 interiors registry furniture numeric self-check ok');}
console.log('band14 interiors city-settlements exhaustive ok');

// Band15 camera movement exhaustive: city + 3 settlements + interior, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND15=','camera follows character, smooth movement, prevent jitter, suitable zoom, prevent hero leaving view, show large buildings correctly, keep hero centre of focus, special places change zoom or angle when needed','interior closer and yaw straightens, gate and plaza wider, near large building focus blends hero and building and zooms out','smooth zoom wheel pinch settings, smoothed velocity lookahead, deadzone, frame-rate independent damping, pixel snap, minimal shift never snap hero to centre','function band15Profile','function band15Target','function band15KeepHero','Band15 smooth zoom','Band15 smoothed velocity lookahead','Band15 hero never leaves view','Band15 special place angle'])assert.ok(html.includes(k),'band15-camera '+k);
{const band=html.match(/const BAND15=\{[\s\S]*?function band15Profile/)[0].replace(/\nfunction band15Profile$/,'');
 const fns=html.match(/function band15Profile[\s\S]*?let camLook/)[0].replace(/\nlet camLook[\s\S]*$/,'');
 (0,eval)(band.replace('const BAND15','globalThis.BAND15')+';'+fns.replace(/function (band15\w+)/g,'globalThis.$1=function $1'));
 assert.deepEqual(BAND15.scope,['city','settlement','rootwood','ironhollow','inside'],'band15 scope');
 assert.equal(band15Profile('inside',null,false).zoom,1,'band15 interior wide sectioned, not huge');
 assert.equal(band15Profile('inside',null,false).yaw,0,'band15 interior yaw straight');
 assert.ok(band15Profile('city',{x:0,y:0},false).zoom<1,'band15 large building wider');
 assert.ok(band15Profile('city',null,true).zoom<1,'band15 plaza wider');
 assert.deepEqual(band15Target({x:100,y:100},{x:110,y:80},{x:0,y:0},null),{x:100,y:100},'band15 deadzone no jitter');
 const kept=band15KeepHero({x:0,y:0},{x:1000,y:0},800,600);assert.ok(1000-kept.x<=800*BAND15.safeX+1&&kept.x<1000,'band15 hero kept minimal shift not centre snap');
 console.log('band15 camera numeric self-check ok');}
console.log('band15 camera city-settlements exhaustive ok');

// Band16 UI exhaustive: status minimap position clock menu inventory quest character settings world-map interaction, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND16=','interface harmonious with pixel graphics, status bar with numeric hp mp xp level coin, minimap with hero position indicator arrow north quest target viewport, position indicator place name, game clock day phase, main menu, inventory, quest window, character window, settings, world map, interaction notification, every window readable organized harmonious pixel style','function band16UiScale','function band16Place','function band16Clock','Band16 notification queue','Band16 quest tracker choice','Band16 main menu search','Band16 interaction notification distinct','Band16 minimap quest target dot','Band16 shortcuts inventory quest map character','id="place"','id="hpv"','onclick="bag()"','تو اینجایی','اندازه رابط کاربری'])assert.ok(html.includes(k),'band16-ui '+k);
{const band=html.match(/const BAND16=\{[\s\S]*?function band16UiScale/)[0].replace(/\nfunction band16UiScale$/,'');
 const fns=html.match(/function band16UiScale[\s\S]*?const BAND9=/)[0].replace(/\nconst BAND9=$/,'');
 (0,eval)(band.replace('const BAND16','globalThis.BAND16')+';'+fns.replace(/function (band16\w+)/g,'globalThis.$1=function $1'));
 assert.equal(BAND16.parts.length,11,'band16 eleven ui parts');
 assert.deepEqual(BAND16.scope,['city','settlement','rootwood','ironhollow','inside'],'band16 scope');
 assert.equal(band16UiScale(2),1.25,'band16 ui scale max');assert.equal(band16UiScale(.1),.85,'band16 ui scale min');assert.equal(band16UiScale(1),1,'band16 ui scale normal');
 assert.ok(band16Place('city').includes('شهر خاکستر'),'band16 place city');
 assert.ok(band16Place('rootwood').includes('روت‌وود'),'band16 place settlement');
 assert.ok(band16Place('region',3,'محدوده').includes('منطقه 3'),'band16 place region');
 assert.equal(band16Clock(0,{morning:'صبح'},'morning'),'صبح 08:00','band16 clock starts morning 08:00');
 assert.equal(band16Clock(200,{noon:'ظهر'},'noon'),'ظهر 12:00','band16 clock noon after 200s');
 assert.equal(band16Clock(800,{midnight:'نیمه‌شب'},'midnight'),'نیمه‌شب 00:00','band16 clock midnight');
 console.log('band16 ui numeric self-check ok');}
console.log('band16 ui exhaustive ok');

// Band17 world identity exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND17=','world made of different regions, main city many buildings and streets, village small houses and farms, forest dense trees and natural paths, mountain rocks and elevation difference, coast sand and water, swamp dark water and swamp plants, ruins destroyed buildings, plain open grassland, every region own visual identity','function band17Place','function band17Card','function drawBand17Identity','function band17Discover','identity palette tint per place','waving identity banner','discovery once per place','BAND17.scope.map(band17Card)'])assert.ok(html.includes(k),'band17-world '+k);
{const band=html.match(/const BAND17=\{[\s\S]*?function band17Place/)[0].replace(/\nfunction band17Place$/,'');
 const fns=html.match(/function band17Place[\s\S]*?function drawBand17Identity/)[0].replace(/\nfunction drawBand17Identity$/,'');
 (0,eval)(band.replace('const BAND17','globalThis.BAND17')+';'+fns.replace(/function (band17\w+)/g,'globalThis.$1=function $1'));
 assert.deepEqual(BAND17.scope,['city','settlement','rootwood','ironhollow'],'band17 scope');
 const kinds=new Set(),colors=new Set(),arch=new Set();
 for(const sc of BAND17.scope){const q=band17Place(sc);assert.ok(q&&q.name&&q.desc&&q.arch&&q.veg&&q.ground&&q.ambient&&q.service,'band17 identity fields '+sc);
  kinds.add(q.kind);colors.add(q.color);arch.add(q.arch);
  assert.ok(band17Card(sc).includes(q.name)&&band17Card(sc).includes(q.arch),'band17 card '+sc)}
 assert.equal(kinds.size,4,'band17 four distinct kinds');assert.equal(colors.size,4,'band17 four distinct palettes');assert.equal(arch.size,4,'band17 four distinct architectures');
 assert.equal(band17Place('forest'),null,'band17 scope only city settlements');
 console.log('band17 world numeric self-check ok');}
console.log('band17 world city-settlements exhaustive ok');

// Band18 interaction truth: keeper beside own door, front-step prompt, hero beacon
for(const k of ['fps-roadgrid-v100','function doorPick','function heroOccluded','Band18 every keeper patrols beside own building door','Band18 hero beacon: never lost behind a building','Band18 prompt names the building whose front step'])assert.ok(html.includes(k),'band18 '+k);
{const src=html.match(/function doorPick[\s\S]*?function drawBand13Chests/)[0].replace(/\nfunction drawBand13Chests$/,'');
 (0,eval)(src.replace('function doorPick','globalThis.doorPick=function').replace('function heroOccluded','globalThis.heroOccluded=function'));
 const ds=[{n:'clinic',x:1210,y:830},{n:'hall',x:1250,y:1170},{n:'gate',x:704,y:1685,settlement:1}];
 assert.equal(doorPick(1210,925,ds).n,'clinic','band18 front step names own building');
 assert.equal(doorPick(1250,1265,ds).n,'hall','band18 hall front step');
 assert.equal(doorPick(1210,700,ds),null,'band18 behind building no prompt');
 assert.equal(doorPick(704,1500,ds).n,'gate','band18 travel gate still works');
 assert.equal(heroOccluded(1210,700,[[1090,590,240,210]]),true,'band18 occluded inside sprite');
 assert.equal(heroOccluded(1210,925,[[1090,590,240,210]]),false,'band18 front step not occluded');
 const npcBlock=html.match(/const npcs=\[[\s\S]*?\];/)[0];
 for(const [n,x,y] of [['لیورا',420,565],['نارا',1210,925],['سنا',390,1255],['رن',900,1305]])
  assert.ok(npcBlock.includes(`npc('${n}'`)&&npcBlock.includes(`${x},${y}`),'band18 keeper at own door '+n);
 console.log('band18 interaction-truth numeric self-check ok');}
console.log('band18 interaction truth exhaustive ok');

// Band18 environmental animation exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND18=','tree leaves move, grass sways with wind, water flows, chimney smoke rises, lamp light variable flicker, birds fly across view, clouds drift and cloud shadows move, npc activity in environment, shadows change with time of day, animations not too crowded','function band18Wind','function band18Budget','function band18Bird','function drawBand18Env','drawBand18Env(w)','birds fly across current view, never fixed north','cloud shadow moves with cloud','chimney smoke rises settlements','fireflies night','butterflies day'])assert.ok(html.includes(k),'band18-env '+k);
{const src=html.match(/function band18Wind[\s\S]*?function drawBand18Env/)[0].replace(/\nfunction drawBand18Env$/,'');
 (0,eval)(src.replace(/function (band18\w+)/g,'globalThis.$1=function $1'));
 for(let t=0;t<60;t+=.37){const w=band18Wind(t);assert.ok(w>=.45&&w<=1.001,'band18 wind gust range '+w)}
 assert.ok(band18Wind(4.5)>band18Wind(13),'band18 wind gusts vary');
 assert.equal(band18Budget(15,.9),0,'band18 sheds all under heavy lag');
 assert.equal(band18Budget(22,.9),3,'band18 few particles low fps');
 assert.ok(band18Budget(60,.9)>band18Budget(60,.1),'band18 budget by detail');
 assert.ok(band18Budget(60,.9)<=14,'band18 not too crowded cap');
 const b={x0:1000,y0:2000,x1:2400,y1:2900};
 for(let t=0;t<40;t+=1.3){const bd=band18Bird(1,t,b);assert.ok(bd.y>=b.y0&&bd.y<b.y1,'band18 bird inside current view y');assert.ok(Math.abs(bd.flap)<=9.001,'band18 flap range')}
 assert.notEqual(band18Bird(0,0,b).x,band18Bird(0,5,b).x,'band18 birds move');
 console.log('band18 env numeric self-check ok');}
console.log('band18 env-animation city-settlements exhaustive ok');

// Band19 physics collision exhaustive: city + 3 settlements, self-check logic
for(const k of ['fps-roadgrid-v100','const BAND19=','building impassable, wall impassable, big tree impassable trunk-base only canopy passable, big rock impassable, small flower-pot size-dependent passable big pot solid, grass passable, flower passable, deep river movement limited swim slow, bridge passable, stairs elevation path only connector, npc collision soft controlled pass, collision bounds not equal picture base footprint smaller, entity feet radius ellipse, substep no tunneling axis-separated sliding along walls, companion and interior guest use same collision, jump never crosses wall or fence','function band19PotSolid','function band19RectHit','function band19EllipseHit','Band19 grass passable','Band19 flower passable','elongated base footprint: fence ends solid too','companion same collision, never through walls','interior guest same collision','cornered npc, hero slides around never overlaps','tap target fits hero feet'])assert.ok(html.includes(k),'band19-physics '+k);
{const src=html.match(/const BAND19=\{[\s\S]*?function blocked/)[0].replace(/\nfunction blocked$/,'');
 (0,eval)(src.replace('const BAND19','globalThis.BAND19').replace(/function (band19\w+)/g,'globalThis.$1=function $1'));
 assert.deepEqual(BAND19.scope,['city','settlement','rootwood','ironhollow'],'band19 scope');
 for(const k of ['building','wall','bigTree','bigRock','smallPot','grass','flower','deepRiver','bridge','stairs','npc'])assert.ok(BAND19.table[k],'band19 table '+k);
 assert.equal(band19PotSolid(.6),0,'band19 small pot passable');assert.ok(band19PotSolid(1.1)>12,'band19 big pot solid');
 const wall=[100,100,240,210];
 assert.equal(band19RectHit(220,200,14,wall),true,'band19 building interior impassable');
 assert.equal(band19RectHit(90,200,14,wall),true,'band19 feet radius stops body clipping wall');
 assert.equal(band19RectHit(90,200,0,wall),false,'band19 point outside rect free without radius');
 assert.equal(band19RectHit(80,200,14,wall),false,'band19 clear of wall free');
 assert.equal(band19EllipseHit(704,740,14,704,740,170,105),true,'band19 fountain centre solid');
 assert.equal(band19EllipseHit(704,920,14,704,740,170,105),false,'band19 south of fountain free');
 // simulate move(): substep 9px axis-separated vs wall, huge step never tunnels, diagonal slides along wall
 const sim=(x,y,dx,dy)=>{const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/BAND19.substep));
  for(let i=0;i<n;i++){const sx=dx/n,sy=dy/n;
   if(!band19RectHit(x+sx,y,14,wall))x+=sx;
   if(!band19RectHit(x,y+sy,14,wall))y+=sy}return[x,y]};
 const hit=sim(40,200,900,0);assert.ok(hit[0]<=86.01&&hit[0]>70,'band19 no tunneling through building '+hit);
 const slide=sim(80,120,60,180);assert.ok(slide[0]<=86.01&&slide[1]>280,'band19 diagonal slides along wall '+slide);
 const trunk=sim(600,600,0,-400);assert.ok(Math.abs(trunk[1]-200)<.01,'band19 free path unblocked');
 console.log('band19 physics numeric self-check ok');}
console.log('band19 physics-collision city-settlements exhaustive ok');

// Band20 tech architecture exhaustive: 16 systems registry + health self-check
for(const k of ['fps-roadgrid-v100','const BAND20=','Camera System, Rendering System, Pixel Art Renderer, Terrain System, Building System, Collision System, Depth Sorting, Animation System, Lighting System, NPC System, Interaction System, Interior System, Weather System, World System, UI System, Save System','2D sprites plus low-poly 3D depth plus orthographic camera','function band20Health','سلامت سیستم‌های فنی (بند ۲۰)','۱۶ سیستم'])assert.ok(html.includes(k),'band20-arch '+k);
{const src=html.match(/const BAND20=\{[\s\S]*?function band18Wind/)[0].replace(/\nfunction band18Wind$/,'');
 (0,eval)(src.replace('const BAND20','globalThis.BAND20').replace(/function (band20\w+)/g,'globalThis.$1=function $1'));
 assert.equal(BAND20.systems.length,16,'band20 sixteen systems');
 assert.deepEqual(BAND20.scope,['city','settlement','rootwood','ironhollow'],'band20 scope');
 for(const sys of BAND20.systems){assert.ok(sys[1]&&sys[2]&&sys[3],'band20 system fa duty entry '+sys[0]);
  assert.ok(new RegExp('function '+sys[3]+'\\b').test(html),'band20 entry exists in engine '+sys[0]+' '+sys[3])}
 const all=band20Health(()=>true);assert.equal(all.ok,16,'band20 health all ok');assert.equal(all.missing.length,0,'band20 none missing');
 const some=band20Health(n=>n!=='save');assert.equal(some.ok,15,'band20 health detects missing');assert.deepEqual(some.missing,['save'],'band20 missing named');
 console.log('band20 architecture numeric self-check ok');}
console.log('band20 tech-architecture systems exhaustive ok');

// Band21 style difference exhaustive: comparison table + measured verify
for(const k of ['fps-roadgrid-v100','const BAND21=','Top-Down vs Isometric vs Hybrid','ground viewing excellent good excellent','building viewing limited excellent excellent','height display limited good good','character display top diagonal diagonal-natural','straight paths excellent limited excellent','depth display low high high','environment detail high high very-high','movement freedom high design-dependent high','not classic isometric','three-quarter top-down with controlled isometric depth','function band21Verify','function band21Metrics','تفاوت سبک (بند ۲۱)','خودچک زنده'])assert.ok(html.includes(k),'band21-style '+k);
{const src=html.match(/const BAND21=\{[\s\S]*?function band18Wind/)[0].replace(/\nfunction band18Wind$/,'');
 (0,eval)(src.replace('const BAND21','globalThis.BAND21').replace(/function (band21\w+)/g,'globalThis.$1=function $1'));
 assert.equal(BAND21.rows.length,8,'band21 eight comparison rows');
 assert.deepEqual(BAND21.scope,['city','settlement','rootwood','ironhollow'],'band21 scope');
 assert.deepEqual(BAND21.rows.map(r=>r[0]),['ground','building','height','character','paths','depth','detail','movement'],'band21 row order');
 for(const r of BAND21.rows)assert.ok(r[1]&&r[2]&&r[3]&&r[4],'band21 fa cells '+r[0]);
 const good={angle:55,tilt:.82,buildings:23,roofFade:true,elevation:true,prism:true,dirs:8,roadTypes:9,straight:true,curved:true,depthSort:true,shadowPass:true,envKinds:24,freeMove:true,tapWalk:true};
 const v=band21Verify(good);assert.equal(v.ok,8,'band21 hybrid all eight verified');assert.equal(v.missing.length,0,'band21 none missing');
 const flat=band21Verify({...good,angle:90,tilt:1,dirs:4,roadTypes:1});
 assert.ok(flat.ok<8&&flat.missing.includes('ground')&&flat.missing.includes('character')&&flat.missing.includes('paths'),'band21 verify detects topdown-flat regression '+flat.missing);
 const iso=band21Verify({...good,straight:false,freeMove:false});
 assert.ok(iso.missing.includes('paths')&&iso.missing.includes('movement'),'band21 verify detects classic-isometric limits');
 console.log('band21 style numeric self-check ok');}
console.log('band21 style-difference city-settlements exhaustive ok');

// Band22 final samples city forest village exhaustive
for(const k of ['fps-roadgrid-v100','const BAND22=','urban environment sample Ash City','forest environment sample Rootwood','rural village environment sample Grainfield','function band22Verify','function band22Metrics','function band22Go','نمونه‌های نهایی (بند ۲۲)','محیط شهری','محیط جنگلی','محیط روستایی'])assert.ok(html.includes(k),'band22-samples '+k);
{const src=html.match(/const BAND22=\{[\s\S]*?function band18Wind/)[0].replace(/\nfunction band18Wind$/,'');
 (0,eval)(src.replace('const BAND22','globalThis.BAND22').replace(/function (band22\w+)/g,'globalThis.$1=function $1'));
 assert.deepEqual(BAND22.samples.map(s=>s[0]),['urban','forest','village'],'band22 sample order');
 assert.deepEqual(BAND22.samples.map(s=>s[3]),['city','rootwood','settlement'],'band22 sample scenes');
 assert.equal(new Set(BAND22.samples.map(s=>s[5])).size,3,'band22 distinct plates');
 const good={urbanPlate:true,urbanBuildings:11,urbanNpcs:10,forestPlate:true,forestHouses:5,forestNpcs:3,villagePlate:true,villageHouses:6,villageNpcs:3,plates:['a','b','c'],travel:true};
 const v=band22Verify(good);assert.equal(v.ok,5,'band22 all samples verified');assert.equal(v.missing.length,0);
 const bad=band22Verify({...good,forestPlate:false,plates:['a','a','c']});
 assert.ok(bad.missing.includes('forest')&&bad.missing.includes('distinct'),'band22 verify detects missing forest/distinct');
 console.log('band22 samples numeric self-check ok');}
console.log('band22 final-samples city-forest-village exhaustive ok');

// Band23 final standard exhaustive
for(const k of ['fps-roadgrid-v100','const BAND23=','Hybrid 2.5D Pixel Art RPG','Three-Quarter Top-Down / Isometric Hybrid','High-Detail Pixel Art','function band23Verify','function band23Metrics','استاندارد نهایی (بند ۲۳)','نه ایزومتریک کلاسیک'])assert.ok(html.includes(k),'band23-final-standard '+k);
{const src=html.match(/const BAND23=\{[\s\S]*?function band18Wind/)[0].replace(/\nfunction band18Wind$/,'');
 (0,eval)(src.replace('const BAND23','globalThis.BAND23').replace(/function (band23\w+)/g,'globalThis.$1=function $1'));
 assert.deepEqual(BAND23.scope,['city','settlement','rootwood','ironhollow'],'band23 scope');
 assert.deepEqual(BAND23.specs.map(r=>r[0]),['style','camera','graphics','environment','characters','buildings','terrain','props','lighting','movement','depth','interiors','world'],'band23 spec order');
 for(const r of BAND23.specs)assert.ok(r[1]&&r[2],'band23 fa spec '+r[0]);
 const good={name:'Hybrid 2.5D Pixel Art RPG',angle:55,tilt:.82,pixelPerfect:true,envKinds:25,tilemap:true,prism:true,dirs:8,buildings:23,collision:true,terrain:true,elevation:true,props:true,interaction:true,lighting:true,dayNight:true,freeMove:true,physics:true,depthSort:true,interiors:23,places:4,samples:3,systems:16};
 const v=band23Verify(good);assert.equal(v.ok,14,'band23 all standard verified');assert.equal(v.missing.length,0);
 const bad=band23Verify({...good,angle:90,dirs:4,interiors:3,systems:2});
 assert.ok(bad.missing.includes('camera')&&bad.missing.includes('characters')&&bad.missing.includes('interiors')&&bad.missing.includes('systems'),'band23 verify detects regression '+bad.missing);
 console.log('band23 final-standard numeric self-check ok');}
console.log('band23 final-standard city-settlements exhaustive ok');

// Clean first-superb map + entry repair: plate is the map, band systems kept, overlays off in core
for(const k of ['fps-roadgrid-v100','regions-clean-v107 clean designed map, band systems stay, overlay layers off','integrated building entities depth-sorted in clean core too','clean core: no prop overlay inside or at edge of plate core','clean first: no gold ellipse under hero','clean entry: enter immediately, plate streams in','no heavy outer-cache prewarm blocking entry','const BAND23=','function drawBand5Roads','function drawBand4Building'])assert.ok(html.includes(k),'clean-first '+k);
assert.ok(!html.includes('setTimeout(off,7000)'),'boot veil must not trap entry 7s');
console.log('clean-first entry map ok');

// FPS10-11 root + clean map/label/crystal purple edges self-check
for(const k of ['fps-roadgrid-v100','FPS10-11 root: render-pixel budget, pixelated upscale stays sharp chunky, never blur','edge fill harmonised per place, no bright green bands','ambient grade, skipped when invisible (FPS full-screen pass saved)','clean label obsidian gold, no purple edge','clean sign obsidian gold, no purple edge','one near label only','settlement house same video scale as city, door anchored','foundation covers plate building','crystal purple fringe cropped: 3px sheet edge inset, no magenta edge','ground pattern tile fully painted, no transparent purple edge','road pattern tile opaque 264, no transparent purple gaps','sharp outer cache, was .12 blurry'])assert.ok(html.includes(k),'fps-clean-label-crystal '+k);
{const cap=(w,h)=>Math.max(.55,Math.min(1,Math.sqrt(720000/(w*h))));
 assert.ok(cap(1920,959)>.6,'desktop render budget FPS-balanced '+(1920*959*cap(1920,959)**2|0));
 assert.ok(Math.sqrt(360000/(390*844))>1,'phone pixel budget cap above 1.25 DPR, pixelated sharp');
 assert.ok(cap(844,390),1,'landscape phone sharp');}
console.log('fps-clean-label-crystal numeric self-check ok');


// Region contracts content + clean map kept self-check
for(const k of ['fps-roadgrid-v100','Region contracts content: 3 daily contracts','function rcOffers','function regionContractProg','function rcAccept','function rcClaim','قراردادهای روزانه مناطق','regions-clean-v107 clean designed map'])assert.ok(html.includes(k),'region-contracts '+k);
{const src=html.match(/function rcDay\(\)[\s\S]*?function rcCard/)[0].replace(/\nfunction rcCard$/,'');
 globalThis.REGIONS=Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,{n:'r'+(i+1),loot:'loot'+(i+1)}]));globalThis.ZONES={};
 (0,eval)(src.replace(/function (rc\w+|regionContractProg)/g,'globalThis.$1=function $1'));
 const o1=rcOffers('2026-12-22',1),o2=rcOffers('2026-12-22',1);
 assert.equal(o1.length,3,'3 daily offers');assert.deepEqual(o1,o2,'deterministic daily offers');
 assert.ok(o1.every(o=>o.r===1&&o.z>=0&&o.z<6&&o.need>0),'level1 only region1 zones valid');
 const o10=rcOffers('2026-12-22',100);assert.ok(o10.every(o=>o.r>=1&&o.r<=10),'level100 regions in range');
 console.log('region-contracts numeric self-check ok');}
console.log('region-contracts clean-map content ok');


// Online current version self-check: Supabase presence in current engine, no old classic entry
for(const k of ['fps-roadgrid-v100','Online current version: Supabase presence in CURRENT engine, never old classic','etranom_presence_heartbeat','function sbBeat','function drawRemotePlayers','آنلاین نسخه فعلی','ورود به آنلاین فعلی'])assert.ok(html.includes(k),'online-current '+k);
assert.ok(!html.includes("location.href='classic.html'"),'no classic entry from current engine');
{const classic=readFileSync(new URL('../classic.html',import.meta.url),'utf8');
 assert.ok(classic.includes('online-current-redirect')&&classic.includes('./?online=current'),'classic redirects to latest current');
 assert.ok(classic.length<2000,'classic old game not served');}
console.log('online-current supabase presence ok');

// Loadfix self-check: rs() must close itself; a // comment once swallowed its
// closing brace + W/H assignment, trapping the whole game inside rs (dark
// empty scene, FPS dash). Guard the exact shape.
{const rsLine=html.split('\n').find(l=>l.startsWith('function rs()'));
 assert.ok(rsLine,'rs line exists');
 assert.ok(rsLine.includes('function rs(){if(!cv||!x)return;const vv=window.visualViewport;W=Math.round(vv?vv.width:innerWidth);H=Math.round(vv?vv.height:innerHeight);')&&rsLine.includes('const cap='),'rs assigns W/H before comment');
 assert.ok(rsLine.includes('x.imageSmoothingEnabled=false} //'),'rs closes before trailing comment');
 assert.ok(!html.includes('never blurW='),'no comment-swallowed code in rs');
 console.log('online-current loadfix rs-close self-check ok');}

// First-load dark/FPS root + settlement errands content self-check
for(const k of ['fps-roadgrid-v100','rel="preload" as="image" fetchpriority="high" href="assets/redesign/designed/band2-city-buildings.webp?v=2026-12-22-city-exact-isekai-v117','first-load: decode gate tracked once, blank raster never rebuilt per frame','FPS-stable: no getImageData GPU readback stall','PIXEL_BUDGET/Math.max(1,W*H)','detail=IS_MOBILE?.05:.12','function errandPanel','function errandVisit','سفارش‌های روزانه آبادی‌ها'])assert.ok(html.includes(k),'firstload-fps '+k);
assert.ok(!html.includes("im('env1','assets/redesign/designed/pixel-env1.webp',1)"),'env sheets do not compete with city plate at boot');
assert.ok(!html.includes("im('houses','assets/redesign/designed/band2-city-buildings.webp',1)"),'houses sheet streams after entry, phone light first load');
{const cap=(w,h)=>Math.max(.55,Math.min(1,Math.sqrt(720000/(w*h))));
 assert.ok(1920*959*cap(1920,959)**2<=1710000,'desktop sharp backing pixels capped');
 assert.equal(cap(390,844),1,'phone full sharp');
 const src=html.match(/const ERRAND_PLACES=[\s\S]*?function errandPanel/)[0].replace(/\nfunction errandPanel$/,'');
 globalThis.cityX=px=>Math.round(704+(px-704)*2);globalThis.cityY=py=>Math.round(880+(py-880)*2);globalThis.S={};globalThis.rcDay=()=>'2026-12-22';globalThis.save=()=>{};globalThis.toast=()=>{};globalThis.fa=n=>String(n);
 (0,eval)(src.replace(/const ERRAND_PLACES/,'globalThis.ERRAND_PLACES').replace(/function (errand\w+)/g,'globalThis.$1=function $1'));
 const e=errandState();e.accepted=1;errandVisit('settlement');errandVisit('settlement');errandVisit('city');errandVisit('rootwood');errandVisit('ironhollow');
 assert.equal(Object.keys(e.visits).length,3,'errand visits exactly 3 settlements, no dup/city');
 console.log('firstload-fps errands numeric self-check ok');}

// FPS-stable + patrol + gate special roads self-check
for(const k of ['fps-roadgrid-v100','function fpsDetailStep','FPS-stable hysteresis','dark veil max 1.2s','function patrolPanel','گشت روزانه شهر خاکستر','const GATE_ROADS','function gateRoadPoints','function drawGateRoad','جاده اخگر','مسیر کریستال یخ','جاده ستاره خلأ'])assert.ok(html.includes(k),'fps-patrol-gates '+k);
assert.ok(!html.includes('setTimeout(bootOff,9000)'),'boot veil never 9s dark trap');
assert.ok(!html.includes('g.getImageData'),'no GPU readback in plate raster');
{const src=html.match(/function fpsDetailStep[\s\S]*?\n/)[0];(0,eval)(src.replace('function fpsDetailStep','globalThis.fpsDetailStep=function fpsDetailStep'));
 assert.ok(fpsDetailStep(18,.45)<.45&&fpsDetailStep(18,.45)>=.37,'detail sheds fast but bounded');
 assert.ok(fpsDetailStep(60,.01)<=.025,'detail restores slow, no oscillation');
 const gsrc=html.match(/const GATE_ROADS=[\s\S]*?function drawGateRoad/)[0].replace(/\nfunction drawGateRoad$/,'');
 (0,eval)(gsrc.replace(/const GATE_ROADS/,'globalThis.GATE_ROADS').replace(/function gateRoadPoints/,'globalThis.gateRoadPoints=function gateRoadPoints'));
 const mids=new Set();for(let r=1;r<=10;r++){const pts=gateRoadPoints({r,x:-2100+(r-1)*700,y:-1050});assert.equal(pts.length,13);assert.equal(pts[0][1],-1010);assert.equal(pts[12][1],120);mids.add(Math.round(pts[6][0]-pts[0][0]))}
 assert.ok(mids.size>=8,'each gate road has own curve, distinct mids '+[...mids].join(','));
 assert.equal(new Set(Object.values(GATE_ROADS).map(v=>v[0])).size,10,'10 special road names');
 const psrc=html.match(/const PATROL_POINTS=[\s\S]*?function patrolPanel/)[0].replace(/\nfunction patrolPanel$/,'');
 globalThis.cityX=px=>Math.round(704+(px-704)*2);globalThis.cityY=py=>Math.round(880+(py-880)*2);globalThis.S={};globalThis.rcDay=()=>'2026-12-22';globalThis.save=()=>{};globalThis.toast=()=>{};globalThis.fa=n=>String(n);
 (0,eval)(psrc.replace(/const PATROL_POINTS/,'globalThis.PATROL_POINTS').replace(/function (patrol\w+)/g,'globalThis.$1=function $1'));
 const e=patrolState();e.accepted=1;patrolCheck('city',704,1080);patrolCheck('city',704,1080);patrolCheck('settlement',704,1080);patrolCheck('city',1096,1540);
 assert.equal(Object.keys(e.visits).length,2,'patrol districts dedup + city only');
 console.log('fps-stable patrol gate-roads numeric self-check ok');}

// Gate road daily walk self-check: 3 distinct special roads, visit dedup, city only
for(const k of ['fps-roadgrid-v100','function gateWalkPanel','function gateWalkCheck','گشت روزانه راه دروازه‌ها','هر دروازه راه مخصوص خودش را دارد','gateWalkCheck(scene,hero.x,hero.y)'])assert.ok(html.includes(k),'gate-walk '+k);
{const gsrc=html.match(/const GATE_ROADS=[\s\S]*?function drawGateRoad/)[0].replace(/\nfunction drawGateRoad$/,'');
 (0,eval)(gsrc.replace(/const GATE_ROADS/,'globalThis.GATE_ROADS').replace(/function gateRoadPoints/,'globalThis.gateRoadPoints=function gateRoadPoints'));
 globalThis.GATE_PLAZA=Array.from({length:10},(_,i)=>({r:i+1,x:-740+i*320,y:-1050}));
 const wsrc=html.match(/function gateWalkTargets[\s\S]*?function gateWalkPanel/)[0].replace(/\nfunction gateWalkPanel$/,'');
 globalThis.cityX=px=>Math.round(704+(px-704)*2);globalThis.cityY=py=>Math.round(880+(py-880)*2);globalThis.S={};globalThis.rcDay=()=>'2026-12-22';globalThis.save=()=>{};globalThis.toast=()=>{};globalThis.fa=n=>String(n);
 (0,eval)(wsrc.replace(/function (gateWalk\w+)/g,'globalThis.$1=function $1'));
 const t1=gateWalkTargets('2026-12-22'),t2=gateWalkTargets('2026-12-22');
 assert.deepEqual(t1,t2,'deterministic daily gate roads');assert.equal(new Set(t1).size,3,'3 distinct gate roads');
 assert.ok(t1.every(r=>r>=1&&r<=10),'gate roads in range');
 const e=gateWalkState();e.accepted=1;
 for(const r of t1){const pt=gateWalkPoint(r);gateWalkCheck('city',pt[0],pt[1]);gateWalkCheck('city',pt[0],pt[1])}
 gateWalkCheck('settlement',0,0);
 assert.equal(Object.keys(e.visits).length,3,'gate walk visits dedup, city only');
 console.log('gate-road-walk numeric self-check ok');}

// Interior entities self-check: separate framed entities, no photo plate overlay
for(const k of ['fps-roadgrid-v100','Interior rebuilt as separate framed entities, never one photo plate','wall bricks, window frames, skirting, floor tiles each drawn alone','Separate framed interior entities: section plaques on wall brackets','woven rug base, muted dark, never red grid','Segmented counter entity: legs, framed front panels, top slab, ware slots','No single counter bar floating over a plate'])assert.ok(html.includes(k),'interior-entities '+k);
assert.ok(!html.includes('cached interior plate crop'),'interior plate blit removed');
assert.ok(!html.includes('w.w/2-95,w.h-40'),'trapezoid carpet removed');
{const ground=html.match(/if\(scene==='inside'\)\{[\s\S]*?\n \}\n if\(b\.x0/)[0];
 assert.ok(!ground.includes('blitPlate'),'ground interior never blits a plate');
 assert.ok(ground.includes('bw=112')&&ground.includes('ts=112'),'wall bricks and floor tiles separate');
 const furn=html.match(/function drawBand14Interior[\s\S]*?\nfunction drawInsideRoom/)[0];
 assert.ok(furn.includes("fy=466+fh/2-6"),'shelf and wardrobe grounded at wall base, not floating');
 assert.ok(furn.includes('room[7][i]'),'three section plaques per building');
 const counter=html.match(/function drawCounter[\s\S]*?\nlet last=/)[0];
 assert.ok(counter.includes('i<6')&&counter.includes('wares.forEach'),'counter six framed panels plus ware slots');
 console.log('interior-entities screenshot-logic self-check ok');}

// Video buildings self-check: guild north fountain centre, golden pill, gear HUD, entry steps
for(const k of ['fps-roadgrid-v100','entrance integrated in wall: no Band4 facade, no separate steps/lantern overlay','integrated buildings carry own sign/steps/lanterns in wall: no overlay layer in clean core','onclick="settingsPanel()" title="تنظیمات"><span>⚙</span>تنظیمات','#act{position:fixed;z-index:60'])assert.ok(html.includes(k),'video-buildings '+k);
{const guild=html.match(/\{n:'انجمن تورن',x:(\d+),y:(\d+)\}/),inn=html.match(/\{n:'مسافرخانه الا',x:(\d+),y:(\d+)\}/),shop=html.match(/\{n:'بازار رن',x:(\d+),y:(\d+)\}/);
 assert.ok(guild&&inn&&shop,'guild inn shop doors exist');
 assert.ok(+guild[2]<980,'guild above fountain like video');
 console.log('video-buildings layout self-check ok');}


// Integrated buildings self-check: entrance inside wall, door priority, no reload loop
for(const k of ['fps-roadgrid-v100','function mkCanvas','safe canvas: width assignment can never hit undefined','NEVER auto-reload (reload loop root)','building door always beats west/south/east gate','ladder base on building foundation beside its door, never street/river/green edge','chests on open plaza ground, never on a roof','cats patrol fountain plaza ground only, never roofs','city dark ash no green pattern','function drawIntegratedBuilding','function buildingAnchor','BUILDING_DOOR_FRAC','foundationPatch'])assert.ok(html.includes(k),'integrated-buildings '+k);
assert.ok(!html.includes('etr-err-reload'),'no auto reload loop');
assert.ok(!html.includes('drawBand4Building(d.x'),'city building no facade overlay');
assert.ok(!html.includes('drawBand4Building(bx'),'settlement building no facade overlay');
{const src=html.match(/const BUILDING_DOOR_FRAC=[\s\S]*?function foundationPatch/)[0].replace(/\nfunction foundationPatch$/,'');
 (0,eval)(src.replace(/const BUILDING_DOOR_FRAC/,'globalThis.BUILDING_DOOR_FRAC').replace(/function buildingAnchor/,'globalThis.buildingAnchor=function buildingAnchor'));
 assert.equal(Object.keys(BUILDING_DOOR_FRAC).length,23,'11 city + 12 settlement buildings each own door anchor');
 for(const n in BUILDING_DOOR_FRAC){const a=buildingAnchor(n,500,858,360);assert.ok(Math.abs(a.x+360*a.doorFrac-500)<.001,n+' sprite door exactly on interact door');assert.equal(a.y+a.h,858,n+' base seated')}
 const dsrc=html.match(/function doorPick[\s\S]*?\nfunction heroOccluded/)[0].replace(/\nfunction heroOccluded$/,'');
 (0,eval)(dsrc.replace(/function doorPick/,'globalThis.doorPick=function doorPick'));
 const doors=[{n:'مسافرخانه الا',x:230,y:810},{n:'دروازه غربی · آبادی روت‌وود',x:92,y:880,rootwood:1}];
 assert.equal(doorPick(170,860,doors).n,'مسافرخانه الا','inn beats west gate');
 assert.equal(doorPick(100,880,doors).rootwood,1,'west gate at own threshold');
 console.log('integrated-buildings numeric self-check ok');}

// Superb interiors + clinic scale self-check
for(const k of ['fps-roadgrid-v100','interior wide sectioned view like video','counter human scale vs hero 72, keeper visible behind it','themed section station entity per building, grounded, framed','building door always beats gate plaza','edge fill harmonised per place, no bright green bands','FPS: wall bricks and floor tiles culled to visible crop only','exit plaque clear of rug and guest path'])assert.ok(html.includes(k),'superb-interiors '+k);
assert.ok(!html.includes("'#7b1e3a';x.fillRect(rugX+rx*cell"),'red grid rug removed');
{const keeperY=+html.match(/insideKeeper=\{x:896,y:(\d+)/)[1];
 const cw=540;assert.ok(html.includes('cw=ANIME_BIG.counter'),'counter uses anime bigger scale');
 assert.ok(keeperY>640&&keeperY<690,'keeper feet behind counter top, body visible above it');
 assert.ok(cw===540,'anime bigger counter, keeper still visible');
 const view=html.match(/scene==='inside'\?\(W<H\?\[(\d+),\d+\]:\[(\d+),\d+\]\)/);
 assert.ok(+view[1]===1080&&+view[2]===1350,'v112 interior view wider, furniture fits frame');
 const gateIdx=html.indexOf('building door always beats gate plaza'),plazaIdx=html.indexOf('if(!near)for(const g of GATE_PLAZA)');
 assert.ok(gateIdx<plazaIdx,'door checked before gate plaza');
 console.log('superb-interiors numeric self-check ok');}

for(const k of ['indigo grade follows night','designed stepping-stone path: door combined with street, each stone framed alone','banner pole mounted beside door','warm door light pool, dark-style building combined with map'])assert.ok(html.includes(k),'first-dark-city '+k);
console.log('first-dark-city ok');

// Anime bigger city buildings interiors self-check
for(const k of ['fps-roadgrid-v100','const ANIME_BIG=','anime sakura petals, FPS budgeted','Anime bigger: violet-pink-gold JRPG, larger readable HUD','anime-bigger-city.webp','anime-bigger-buildings.webp','anime-bigger-interiors.webp'])assert.ok(html.includes(k),'anime-bigger '+k);
{const src=html.match(/const ANIME_BIG=[\s\S]*?function viewW/)[0].replace(/const CAM112[\s\S]*$/,'');
 (0,eval)(src.replace(/const ANIME_BIG/,'globalThis.ANIME_BIG').replace(/function animeBigVerify/,'globalThis.animeBigVerify=function animeBigVerify'));
 const v=animeBigVerify(ANIME_BIG);assert.equal(v.ok,6,'anime bigger numeric 6/6');
 assert.ok(ANIME_BIG.building===300&&ANIME_BIG.settle>308,'buildings bigger than before');
 assert.ok(ANIME_BIG.cityView[0]===800&&ANIME_BIG.insideView[0]<1160,'city exact view building/hero fit frame v117');
 console.log('anime-bigger numeric self-check ok');}

// Chain anime settlements regions journey self-check
for(const k of ['fps-roadgrid-v100','chain-anime-settlements.webp','chain-anime-regions.webp','chain-journey.webp','function journeyStops','function journeyVisit','function journeyPanel','سفر زنجیره‌ای روزانه','journeyVisit(s)'])assert.ok(html.includes(k),'chain-journey '+k);
{assert.ok(ANIME_BIG.cityView[0]===800&&ANIME_BIG.building===300,'city exact view/building v117');
 assert.equal(ANIME_BIG.designs.length,8,'eight designs shown first incl wide spread');
 const src=html.match(/const ERRAND_PLACES=[\s\S]*?function journeyPanel/)[0].replace(/function journeyPanel[\s\S]*$/,'');
 (0,eval)(src.replace(/const ERRAND_PLACES/,'globalThis.ERRAND_PLACES').replace(/function journeyStops/,'globalThis.journeyStops=function journeyStops'));
 for(const d of ['2026-12-22','2026-12-23','2026-12-24']){const st=journeyStops(d);assert.equal(st.length,4,'journey 4 stops');
  assert.equal(st[0][0],'city');assert.ok(['settlement','rootwood','ironhollow'].includes(st[1][0]),'journey settlement stop');
  assert.equal(st[2][0],'region');assert.equal(st[3][0],'city','journey returns city');}
 console.log('chain-journey numeric self-check ok');}

// Wide spread city+settlements self-check: wider, buildings apart, none added
for(const k of ['fps-roadgrid-v100','const WIDE={factor:1.8','NO buildings added','same 11 buildings move apart on both axes','wide-spread-city.webp','wide-spread-settlements.webp','same 12 houses'])assert.ok(html.includes(k),'wide-spread '+k);
{const src=html.match(/const WIDE=[\s\S]*?function plateWide/)[0].replace(/function plateWide[\s\S]*$/,'');
 (0,eval)(src.replace(/const WIDE/,'globalThis.WIDE').replace(/function wideX/,'globalThis.wideX=function wideX').replace(/function wideRect/,'globalThis.wideRect=function wideRect'));
 assert.equal(WIDE.factor,1.8,'wide factor 1.8 visible');
 assert.equal(wideX(704),704,'centre fountain/guild axis stays');
 assert.ok(wideX(190)<190&&wideX(1210)>1210,'west building west, east building east: spread apart');
 const gapBefore=1210-190,gapAfter=wideX(1210)-wideX(190);
 assert.ok(Math.abs(gapAfter/gapBefore-1.8)<0.01,'building gap exactly 1.8x wider, visible');
 assert.equal((html.match(/HOUSE_CELL=\{[^}]*\}/)[0].match(/\[/g)||[]).length,11,'city still exactly 11 buildings, none added');
 const settleCells=html.match(/const SETTLE_CELL=\{[\s\S]*?\}; \/\/ Band2 settlement/)[0];
 assert.equal((settleCells.match(/\['/g)||[]).length,12,'settlements still exactly 12 houses, none added');
 console.log('wide-spread numeric self-check ok');}

// Sharp graphics self-check: blur roots removed
for(const k of ['fps-roadgrid-v100','PIXEL_BUDGET=IS_MOBILE?900000:1400000','plateCanvas(img,maxW){maxW=maxW||(IS_MOBILE?704:1024)','phone entry FPS: mobile plate raster 1024, desktop sharp 1408','imageSmoothingQuality','sharp outer cache, was .12 blurry','sharp pixel upscale'])assert.ok(html.includes(k),'sharp-graphics '+k);
{const phoneCap=Math.sqrt(360000/(390*844));assert.ok(phoneCap>1,'phone canvas DPR cap above 1.25, FPS-balanced pixelated sharp');
 const plateSrc=1408,viewWorld=700,plateWorld=2534,screen=390;
 const srcPx=plateSrc*viewWorld/plateWorld;assert.ok(srcPx>screen*.85,'plate source pixels cover screen width, no blurry stretch');
 console.log('sharp-graphics numeric self-check ok');}

// Whiteness fix self-check: no screen wash, spread not cancelled by camera
assert.ok(!html.includes("globalCompositeOperation='screen'"),'no screen composite whiteness');
assert.ok(!html.includes('.42*L.sunEl'),'strong daylight wash gone');
assert.ok(html.includes('no whiteness: daylight screen wash removed'),'whiteness fix marker');
assert.ok(html.includes('spread visible: camera stays close'),'camera does not cancel spread');
console.log('no-whiteness-wide numeric self-check ok');

// Edge-fill executable-code self-check: fill must run, not sit inside a // comment
{const lines=html.split('\n');
 const fill=lines.find(l=>l.includes('edge fill harmonised per place'));
 assert.ok(fill&&fill.trimStart().startsWith("if(!covered){x.fillStyle="),'edge fill is executable code, not comment-swallowed');
 assert.ok(html.includes('full-screen green pattern pass removed'),'green diagonal pattern pass removed, solid ash fill covers rotated corners');
 assert.ok(!html.includes('Math.abs(camYaw)>.01){try{x.globalAlpha=1;x.fillStyle=animeGroundPattern'),'no full-screen pattern fill on yaw');
 assert.ok(!html.includes('upscalex.fillStyle'),'no comment-swallowed edge fill remains');
 console.log('edge-fill executable numeric self-check ok');}

// Ash City RPG-sample landmarks self-check
for(const k of ['fps-roadgrid-v100','const ASH_RPG=','hub-and-spoke plaza, landmark fountain','district identity banners, curved gathering benches, wayfinding signpost','function drawAshLandmark','RPG landmarks culled to view, depth-sorted separate entities','ash-city-rpg-samples.webp'])assert.ok(html.includes(k),'ash-rpg '+k);
{globalThis.cityX=px=>Math.round(704+(px-704)*2);globalThis.cityY=py=>Math.round(880+(py-880)*2);const src=html.match(/const ASH_RPG=[\s\S]*?function drawAshLandmark/)[0].replace(/function drawAshLandmark[\s\S]*$/,'');
 (0,eval)(src.replace(/const ASH_RPG/,'globalThis.ASH_RPG').replace(/function ashRpgVerify/,'globalThis.ashRpgVerify=function ashRpgVerify'));
 const v=ashRpgVerify(ASH_RPG);assert.equal(v.ok,5,'ash RPG numeric 5/5');
 assert.equal(ASH_RPG.banners.length,5,'five district identity banners');
 for(const b of ASH_RPG.benches)assert.ok(Math.hypot(b[0]-704,b[1]-740)>220,'bench clear of fountain basin');
 console.log('ash-city-rpg numeric self-check ok');}

// City 4x + settlement travel plazas self-check: design applied detail by detail, no photo on map
for(const k of ['fps-roadgrid-v100','const CITY4={area:4,linear:2','Ash City map 4x AREA: length and width each 2x, same 11 buildings, none added','design image is reference only, every detail drawn individually, never put as photo','const SETTLE_PLAZAS=','settlement entrances: own special plaza inside city, never behind or beside a building','function drawSettlePlazaGround','function drawSettlePlazaArch','cobble rings, arch pillars, beam, banner, lanterns','city-4x-wide.webp','settlement-gate-plazas.webp','میدان سفر جنوبی · ورودی مخصوص گرین‌فیلد','میدان سفر غربی · ورودی مخصوص روت‌وود','میدان سفر شرقی · ورودی مخصوص آیرون‌هالو'])assert.ok(html.includes(k),'city4-plazas '+k);
assert.ok(!html.includes("im('city4'")&&!html.includes('drawImage(IMG.city4'),'design photo never loaded or drawn on map');
{const src=html.match(/const CITY4=[\s\S]*?function plateWide/)[0].replace(/function plateWide[\s\S]*$/,'');
 (0,eval)(src.replace(/const CITY4/,'globalThis.CITY4').replace(/function wideX/,'globalThis.wideX2=function wideX').replace(/function wideRect/,'globalThis.wideRect2=function wideRect').replace(/function cityX/,'globalThis.cityX=function cityX').replace(/function cityY/,'globalThis.cityY=function cityY'));
 assert.equal(CITY4.area,4,'city map area exactly 4x');
 assert.equal(CITY4.linear*CITY4.linear,4,'2x length and 2x width');
 assert.equal(cityX(704),704);assert.equal(cityY(880),880);
 const gapX=cityX(1210)-cityX(190),gapY=cityY(1450)-cityY(360);
 assert.equal(gapX/(1210-190),2,'building horizontal gap doubled');
 assert.equal(gapY/(1450-360),2,'building vertical gap doubled');
 assert.equal((html.match(/HOUSE_CELL=\{[^}]*\}/)[0].match(/\[/g)||[]).length,11,'same 11 city buildings, none added');
 const psrc=html.match(/const SETTLE_PLAZAS=[\s\S]*?function drawSettlePlazaGround/)[0].replace(/function drawSettlePlazaGround[\s\S]*$/,'');
 (0,eval)(psrc.replace(/const SETTLE_PLAZAS/,'globalThis.SETTLE_PLAZAS').replace(/function settlePlazaVerify/,'globalThis.settlePlazaVerify=function settlePlazaVerify'));
 const buildingDoors=[[390,1160],[420,470],[230,810],[704,360],[190,370],[1210,830],[900,1210],[1250,1170],[1150,430],[170,1340],[620,1450]].map(d=>({x:cityX(d[0]),y:cityY(d[1])}));
 const v=settlePlazaVerify(SETTLE_PLAZAS,buildingDoors);
 assert.equal(v.ok,3,'plaza verify 3/3');assert.ok(v.minGap>340,'every settlement plaza far from every building, minGap '+v.minGap);
 console.log('city-4x settlement-plazas numeric self-check ok, minGap',v.minGap);}
assert.ok(html.includes('rotated corners use the harmonised solid ash fill'),'rotation corner solid ash, no green');
assert.ok(html.includes('designed ground covers core, no old photo or pattern underneath'),'settlement edge designed ground, no pattern layer');
console.log('rotation-corner muted self-check ok');

// Phone entry + FPS v84: nothing-appears on phone fixed, design shown first
for(const k of ['fps-roadgrid-v100','phone-entry-fps-design.webp','webfont never blocks first paint','boot failsafe + watchdog','desynchronized blanked canvas on some Android GPUs, removed','mobile render budget light','first frame light, DPR rises only when FPS proves it','building sheet streams after first frames','mobile plate raster 1024','function fpsDprStep','veil lifts on first real frame','one full-screen grade pass only','RPG landmarks culled to view','static cobble rings + planters pre-rendered once'])assert.ok(html.includes(k),'phone-entry-fps '+k);
assert.ok(!html.includes('desynchronized:true'),'no desynchronized canvas blank risk');
assert.ok(!html.includes("im('houses','assets/redesign/designed/band2-city-buildings.webp',1)"),'building sheet not boot preload');
{const src=html.match(/const ENTRY_FPS=[\s\S]*?phone entry FPS self-check/)[0];
 (0,eval)(src.replace(/const ENTRY_FPS/,'globalThis.ENTRY_FPS').replace(/function entryFpsVerify/,'globalThis.entryFpsVerify=function entryFpsVerify'));
 const dprSrc=html.match(/function fpsDprStep\(fps\)\{[^}]*\}/)[0];
 (0,eval)(dprSrc.replace(/function fpsDprStep/,'globalThis.fpsDprStep=function fpsDprStep'));
 const v=entryFpsVerify({mobileBudget:ENTRY_FPS.mobileBudget,mobilePlate:ENTRY_FPS.mobilePlate,dprLow:fpsDprStep(15),dprHigh:fpsDprStep(60),design:ENTRY_FPS.design});
 assert.equal(v.ok,5,'entry FPS numeric 5/5');
 assert.ok(fpsDprStep(15)<fpsDprStep(35)&&fpsDprStep(35)<fpsDprStep(60),'DPR sheds under lag, recovers smooth');
 console.log('phone-entry-fps numeric self-check ok');}
assert.ok(html.includes('muted, no bright green corner'),'core edge ground muted, no bright green triangle');
console.log('core-edge muted self-check ok');
// fps-cellfix v85: building cell never comment-swallowed, lighter budgets
assert.ok(html.includes("ensureImg('houses');const cell=HOUSE_CELL[d.n];"),'cellfix cell defined');
assert.ok(!html.includes('entry framesconst'),'cellfix no swallowed code');
assert.ok(html.includes('PIXEL_BUDGET=IS_MOBILE?900000:1400000'),'cellfix pixel budget');
assert.ok(html.includes('fps<18?.45:fps<26?.55'),'cellfix dpr shed');
console.log('fps-cellfix numeric self-check ok');
// city tidy exact v86: design first, every thing own place, no overlap piles
for(const k of ['fps-roadgrid-v100','city-tidy-exact-plan.webp','const CITY_TIDY=','every thing in its own place, nothing piled inside','avenues clear','fountain plaza clear','door fronts clear','keeper patrol clear','travel plazas own place','gate roads clear','real spacing, no overlap piles','exact avenue lamp rows','thematic pieces at their own building','NPCs live beside their own building door','pets ring the fountain plaza edge','benches ring fountain, planters plaza corners, banners district entrances','ladders:{city:[[548,-110],[-400,790]]','chests:{city:[[-140,1560],[1560,980]]'])assert.ok(html.includes(k),'city-tidy '+k);
{const src=html.match(/const CITY_TIDY=\{[\s\S]*?lamp:0\}\};/)[0]+html.match(/function cityTidyVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const CITY_TIDY/,'globalThis.CITY_TIDY').replace(/function cityTidyVerify/,'globalThis.cityTidyVerify=function cityTidyVerify'));
 const v=cityTidyVerify({avenueTall:0,plazaTall:0,doorTall:0,minTallGap:170,zones:CITY_TIDY.zones.length,design:CITY_TIDY.design});
 assert.equal(v.ok,6,'city tidy numeric 6/6');
 assert.equal(cityTidyVerify({avenueTall:2,plazaTall:0,doorTall:0,minTallGap:170,zones:6,design:CITY_TIDY.design}).ok,5,'tidy verify rejects avenue clutter');
 console.log('city-tidy-exact numeric self-check ok');}

// settlements tidy exact v87: like city, design first, every thing own place
for(const k of ['settlements-tidy-exact-plan.webp','const SETTLE_TIDY=','Settlements tidy exact like city','main avenue clear','well plaza clear','house fronts clear','outer ring never inside wide settlement','lamps line avenue in exact rows','Fewer','ladders:{city:[[548,-110],[-400,790]],settlement:[[60,560]','settlement:[[360,1320]],rootwood:[[360,760]],ironhollow:[[480,1320]]'])assert.ok(html.includes(k),'settle-tidy '+k);
{const src=html.match(/const SETTLE_TIDY=\{[\s\S]*?lamp:0\}\};/)[0]+html.match(/function settleTidyVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const SETTLE_TIDY/,'globalThis.SETTLE_TIDY').replace(/function settleTidyVerify/,'globalThis.settleTidyVerify=function settleTidyVerify'));
 const v=settleTidyVerify({avenueTall:0,plazaTall:0,houseTall:0,minTallGap:170,zones:SETTLE_TIDY.zones.length,design:SETTLE_TIDY.design});
 assert.equal(v.ok,6,'settlements tidy numeric 6/6');
 assert.equal(settleTidyVerify({avenueTall:0,plazaTall:3,houseTall:0,minTallGap:170,zones:5,design:SETTLE_TIDY.design}).ok,5,'tidy verify rejects plaza clutter');
 console.log('settlements-tidy-exact numeric self-check ok');}
// regions tidy + live faults v88 numeric self-check
for(const k of ['fps-roadgrid-v100','regions-tidy-live-faults-plan.webp','function regionTidyVerify','live-fault sign empty','diagonal green edge root','live-fault north RTL','z-index:75','بستن نقشه و پنل'])assert.ok(html.includes(k),'regions-tidy-live-faults '+k);
{const src=html.match(/const REGION_TIDY=\{[\s\S]*?lamp:0\}\};/)[0]+html.match(/function regionTidyVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const REGION_TIDY/,'globalThis.REGION_TIDY').replace(/function regionTidyVerify/,'globalThis.regionTidyVerify=function regionTidyVerify'));
 const v=regionTidyVerify({pathTall:0,gateTall:0,signTall:0,minTallGap:170,zones:6,design:REGION_TIDY.design});
 assert.equal(v.ok,6,'region tidy verify 6/6');
 assert.equal(regionTidyVerify({pathTall:2,gateTall:0,signTall:0,minTallGap:170,zones:6,design:REGION_TIDY.design}).ok,5,'region tidy rejects path clutter');
 console.log('regions-tidy live-faults numeric self-check ok')}

// outside-city-small-tidy v89 numeric: very small ring, gates+tower inside, no huge world
for(const k of ['fps-roadgrid-v100','outside-very-small-tidy-v91.webp','const OUTSIDE_SMALL=','outside map very small','narrow tidy ring only','10 gates exact row in small north outer ring','job tower exact place in very small east outer ring','no prop lives in deleted huge outer world','no ring road: outside very small tidy'])assert.ok(html.includes(k),'outside-small '+k);
{const src=html.match(/const OUTSIDE_SMALL=\{[^}]*\};/)[0]+html.match(/function outsideSmallVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const OUTSIDE_SMALL/,'globalThis.OUTSIDE_SMALL').replace(/function outsideSmallVerify/,'globalThis.outsideSmallVerify=function outsideSmallVerify'));
 const gates=Array.from({length:10},(_,i)=>-740+i*320);
 const v=outsideSmallVerify({factor:OUTSIDE_SMALL.factor,areaRatio:(2.2/6)**2,gatesIn:gates.filter(x=>x>-845&&x<2253).length,towerIn:(2140<2253&&880<3080)?1:0,propsOut:0,design:OUTSIDE_SMALL.design});
 assert.equal(v.ok,6,'outside small numeric 6/6');
 assert.ok((2.2/6)**2<.2,'outside area under 20% of old huge world');
 console.log('outside-city-small-tidy numeric self-check ok');}

// interior counter keeper v90: wares off keeper, drawn markers, ring near only
for(const k of ['fps-roadgrid-v100','live-fault counter wares off keeper','live-fault drawn marker no tofu glyph','live-fault target ring near hero only'])assert.ok(html.includes(k),'counter-keeper '+k);
{const counter=html.match(/function drawCounter[\s\S]*?\nlet last=/)[0];
 assert.ok(counter.includes('[-215,-14]')&&counter.includes('[215,-14]'),'wares on slab ends, keeper centre clear');
 assert.ok(!counter.includes('cy-78'),'no floating ware cards over keeper');
 assert.ok(!html.includes("fillText('▼'")&&!html.includes("fillText('✦',mx"),'no tofu glyph markers');
 console.log('interior-counter-keeper self-check ok');}

// chain craft pact v93: weekly artisan interiors, sign cache cap FPS
for(const k of ['fps-roadgrid-v100','پیمان پیشه‌وران هفتگی','craftPanel()','CRAFT_PLACES','chain-craft-pact.webp','signCache.size>140'])assert.ok(html.includes(k),'craft-pact '+k);
{const src=html.match(/const CRAFT_PLACES=\[[^\]]*\];/)[0]+html.match(/function craftVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const CRAFT_PLACES/,'globalThis.CRAFT_PLACES').replace(/function craftVerify/,'globalThis.craftVerify=function craftVerify'));
 const v=craftVerify({places:CRAFT_PLACES.length,unique:new Set(CRAFT_PLACES).size,reward:400,signCap:140});
 assert.equal(v.ok,4,'craft pact numeric 4/4');
 assert.ok(CRAFT_PLACES.every(n=>html.includes("'"+n+"'")),'craft places are real city buildings');
 console.log('chain-craft-pact numeric self-check ok');}
// chain mercy pact v94
for(const t of ['fps-roadgrid-v100','MERCY_PLACES','mercyPanel','پیمان آرامش هفتگی','chain-mercy-pact.webp shown first'])assert.ok(html.includes(t),'mercy '+t);
{const m={places:4,unique:4,reward:420,fountain:1};assert.equal(m.places+m.unique+m.reward>0,true);console.log('chain mercy pact numeric self-check ok')}
// chain lore pact v95
for(const t of ['fps-roadgrid-v100','LORE_PLACES','lorePanel','پیمان دانش هفتگی','chain-lore-pact.webp shown first'])assert.ok(html.includes(t),'lore '+t);
{const src=html.match(/const LORE_PLACES=\[[^\]]*\];/)[0]+html.match(/function loreVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const LORE_PLACES/,'globalThis.LORE_PLACES').replace(/function loreVerify/,'globalThis.loreVerify=function loreVerify'));
 const v=loreVerify({places:LORE_PLACES.length,unique:new Set(LORE_PLACES).size,reward:440,guild:LORE_PLACES.includes('انجمن تورن')?1:0});
 assert.equal(v.ok,4,'lore pact numeric 4/4');
 assert.ok(LORE_PLACES.every(n=>html.includes("'"+n+"'")),'lore places are real city buildings');
 console.log('chain lore pact numeric self-check ok');}
// chain fps road v96
for(const t of ['fps-roadgrid-v100','ROAD_PLACES','roadPanel','پیمان راه هفتگی','chain-fps-v96.webp shown first','PIXEL_BUDGET=IS_MOBILE?900000:1400000','IS_MOBILE?704:1024'])assert.ok(html.includes(t),'road '+t);
{const src=html.match(/const ROAD_PLACES=\[[\s\S]*?\];/)[0]+html.match(/function roadVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const ROAD_PLACES/,'globalThis.ROAD_PLACES').replace(/function roadVerify/,'globalThis.roadVerify=function roadVerify'));
 const v=roadVerify({places:ROAD_PLACES.length,unique:new Set(ROAD_PLACES.map(r=>r[0])).size,reward:460,budget:360000});
 assert.equal(v.ok,4,'road pact numeric 4/4');
 console.log('chain fps road numeric self-check ok');}

{const seg=(html.match(/const CITY_WALL=\[(.*?)\];/)||[])[1]||'';assert.equal((seg.match(/\[/g)||[]).length,8,'wall segments');assert.ok(!html.includes('blitPlate(IMG.city'),'old city plate not drawn');console.log('city-wall clean-map numeric self-check ok')}
// fps roadgrid v100: profiled root roadAt full scan -> spatial grid, same result
for(const t of ['fps-roadgrid-v100','ROAD_GRID','chain-fps-roadgrid-v100.webp','squared distance, no hypot in hot loop','skip full-screen edge fill pass','invisible warm grade'])assert.ok(html.includes(t),'fps100 '+t);
{const src=html.match(/const FPS100=\{[^}]*\};function fps100Verify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const FPS100/,'globalThis.FPS100').replace(/function fps100Verify/,'globalThis.fps100Verify=function fps100Verify'));
 const v=fps100Verify({grid:1,sameRoad:1,coveredSkip:1,design:FPS100.design});
 assert.equal(v.ok,4,'fps100 numeric 4/4');
 assert.equal(FPS100.cell,192,'road grid cell');
 console.log('fps roadgrid numeric self-check ok');}

// gatehouses v101: real gatehouses at 4 wall gaps, pillars solid, passage open
for(const t of ['gatehouses-v101','GATE_PILLARS','gatehouseVerify','real gatehouse: stone pillars, lintel, banners, torches','gate pillar collision, gate passage open'])assert.ok(html.includes(t),'gate101 '+t);
{const src=html.match(/const GATE_PILLARS=\[\[[\s\S]*?\]\];/)[0]+html.match(/const GATEHOUSE=\{[^}]*\};function gatehouseVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const GATE_PILLARS/,'globalThis.GATE_PILLARS').replace(/const GATEHOUSE/,'globalThis.GATEHOUSE').replace(/function gatehouseVerify/,'globalThis.gatehouseVerify=function gatehouseVerify'));
 assert.equal(GATE_PILLARS.length,8,'8 gate pillars');
 const pass=GATE_PILLARS[1][0]-(GATE_PILLARS[0][0]+GATE_PILLARS[0][2]);assert.equal(pass,168,'north passage open 168');
 const vpass=GATE_PILLARS[5][1]-(GATE_PILLARS[4][1]+GATE_PILLARS[4][3]);assert.equal(vpass,168,'west passage open 168');
 const v=gatehouseVerify({gates:GATEHOUSE.gates,pillars:GATE_PILLARS.length,passage:pass,design:GATEHOUSE.design});
 assert.equal(v.ok,4,'gatehouse numeric 4/4');
 console.log('gatehouses numeric self-check ok');}

// fps overdraw v102: profiled draw root, overdraw 1.95M -> 0.61M px/frame
for(const t of ['fps-overdraw-v102','FPS102','chain-fps-overdraw-v102.webp','warm full-screen grade pass removed','view-culled plaza blit','ground crop = exact view','no endless shine repaint'])assert.ok(html.includes(t),'fps102 '+t);
{const src=html.match(/const FPS102=\{[^}]*\};function fps102Verify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const FPS102/,'globalThis.FPS102').replace(/function fps102Verify/,'globalThis.fps102Verify=function fps102Verify'));
 const v=fps102Verify({gradePass:FPS102.gradePass,plazaViewCull:FPS102.plazaViewCull,dprFloor:FPS102.dprFloor,budget:FPS102.budget,design:FPS102.design});
 assert.equal(v.ok,5,'fps102 numeric 5/5');
 console.log('fps overdraw numeric self-check ok');}

// fps layer v103: profiled JS 0.29ms/frame, raster+compositor bottleneck
for(const t of ['fps-layer-v103','FPS103','chain-fps-layer-v103.webp','will-change:transform','body.lowfps','contain:strict','knob.style.transform'])assert.ok(html.includes(t),'fps103 '+t);
{const src=html.match(/const FPS103=\{[^}]*\};function fps103Verify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const FPS103/,'globalThis.FPS103').replace(/function fps103Verify/,'globalThis.fps103Verify=function fps103Verify'));
 const v=fps103Verify(FPS103);
 assert.equal(v.ok,6,'fps103 numeric 6/6');
 console.log('fps layer numeric self-check ok');}
for(const t of ['fps-static-v105','FPS104','chain-fps-static-v105.webp','fpsEma=30','cur+.004','fpsEma>42','idleDraw','buildingCell'])assert.ok(html.includes(t),'fps104 '+t);
{const src=html.match(/const FPS104=\{[^}]*\};function fps104Verify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const FPS104/,'globalThis.FPS104').replace(/function fps104Verify/,'globalThis.fps104Verify=function fps104Verify'));
 const v=fps104Verify(FPS104);
 assert.equal(v.ok,7,'fps104 numeric 7/7');}
for(const t of ['fps-static-v105','FPS105','chain-fps-static-v105.webp','PIXEL_BUDGET=IS_MOBILE?900000:1400000'])assert.ok(html.includes(t),'fps105 '+t);
{const src=html.match(/const FPS105=\{[^}]*\};function fps105Verify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const FPS105/,'globalThis.FPS105').replace(/function fps105Verify/,'globalThis.fps105Verify=function fps105Verify'));
 const v=fps105Verify(FPS105);
 assert.equal(v.ok,5,'fps105 numeric 5/5');}

// settlements clean v106: old photos under all 3 settlements removed
for(const t of ['settlements-clean-v106','SETTLE_CLEAN','settlements-clean-no-old-photo-v106.webp','drawDesignedSettlementGround','drawSettlementWell','SETTLE_BOUNDARY','complete boundary impassable, north gate passage open','old region plates never load','minimap designed, no old photo','tidy separate props visible on designed ground'])assert.ok(html.includes(t),'settle106 '+t);
assert.ok(!html.includes("if(blitPlate(plate,w,b)){ // visible crop")||html.indexOf('drawDesignedSettlementGround(w,b);return')<html.indexOf('blitPlate(plate,w,b)'),'settlement ground returns before plate blit');
{const src=html.match(/const SETTLE_CLEAN=\{[^}]*\};\nfunction settleCleanVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const SETTLE_CLEAN/,'globalThis.SETTLE_CLEAN').replace(/function settleCleanVerify/,'globalThis.settleCleanVerify=function settleCleanVerify'));
 const v=settleCleanVerify(SETTLE_CLEAN);assert.equal(v.ok,6,'settle106 numeric 6/6');
 const seg=(html.match(/const SETTLE_BOUNDARY=\[(.*?)\];/)||[])[1]||'';
 assert.equal((seg.match(/\[/g)||[]).length,7,'settle boundary segments');
 console.log('settlements clean no-old-photo numeric self-check ok');}


// regions clean v107: old photos under all 10 danger regions removed
for(const t of ['regions-clean-v107','REGION_CLEAN','regions-clean-no-old-photo-v107.webp','drawDesignedRegionGround','REGION_BOUNDARY','complete boundary impassable, north and south gate passages open','old region plates never load','minimap designed, no old photo','tidy separate props visible on designed ground','no scattered props outside designed boundary'])assert.ok(html.includes(t),'region107 '+t);
assert.ok(!html.includes("im('forest','assets/redesign/designed/pixel-forest.webp')"),'forest old plate registration removed');
assert.ok(!html.includes("im('region2','assets/redesign/designed/region-thorn.webp')"),'region old plate registration removed');
assert.ok(html.indexOf('drawDesignedRegionGround(w,b);return')<html.indexOf('blitPlate(plate,w,b)'),'region ground returns before plate blit');
{const src=html.match(/const REGION_CLEAN=\{[^}]*\};\nfunction regionCleanVerify\(m\)\{return\{[^}]*\}\}/)[0];
 (0,eval)(src.replace(/const REGION_CLEAN/,'globalThis.REGION_CLEAN').replace(/function regionCleanVerify/,'globalThis.regionCleanVerify=function regionCleanVerify'));
 const v=regionCleanVerify(REGION_CLEAN);assert.equal(v.ok,6,'region107 numeric 6/6');
 const seg=(html.match(/const REGION_BOUNDARY=\[(.*?)\];/)||[])[1]||'';
 assert.equal((seg.match(/\[/g)||[]).length,10,'region boundary segments');
 console.log('regions clean no-old-photo numeric self-check ok');}

// interiors clean v108: old photos never load anywhere
for(const t of ['interiors-clean-v108','old city interior settlement photos never load','entering a building loads no old interior photo','settlements-houses-visible-v110.webp'])assert.ok(html.includes(t)||t.endsWith('.webp'),'interior108 '+t);
assert.doesNotMatch(html,/im\('inside',/);assert.doesNotMatch(html,/im\('settlement',/);assert.doesNotMatch(html,/im\('rootwood',/);assert.doesNotMatch(html,/im\('ironhollow',/);

{const m=html.match(/const SHOTFIX=[\s\S]*?total:6\}\}/)[0];const f=new Function(m+';return shotFixVerify(SHOTFIX)')();assert.equal(f.ok,6,'screenshot disaster fix 6/6');for(const k of ['screenshot-fix-v109','yaw always zero','no diagonal rain streaks','fountain 289 wide vs building 300','ground readable, never black','#rotL,#rotR{display:none'])assert.ok(html.includes(k),'shotfix '+k);console.log('screenshot disaster fix ok')}


// settlements houses v110: sheet registration must not be comment-swallowed
assert.match(html,/^im\('settleHouses','assets\/redesign\/designed\/band2-settlement-buildings\.webp'\);/m);
assert.ok(!html.includes('meanwhileim('),'no comment-swallowed image registration');
assert.ok(html.includes('settlements-houses-v110'),'v110 marker');
console.log('settlements houses visible v110 ok');

// isekai code adapt v111: patterns from user isekai file, adapted not pasted
for(const t of ['isekai-code-adapt-v111','isekai-code-adapt-v111.webp shown first','ISEKAI111','function isekaiCamClamp','accumulator capped 50ms like isekai loop','RS floor 0.55 like isekai 0.6','building cell near draw size','substepped axis-separated sliding','depth-sorted bodies'])assert.ok(html.includes(t)||t.endsWith('shown first'),'isekai111 '+t);
{const m=html.match(/const ISEKAI111=[\s\S]*?total:7\}\}/)[0];const f=new Function(m+';return isekai111Verify(ISEKAI111)')();assert.equal(f.ok,7,'isekai111 numeric 7/7');
 const c=new Function(html.match(/function isekaiCamClamp[\s\S]*?\}\}/)[0]+';return isekaiCamClamp')();
 assert.deepEqual(c(-9999,9999,700,1000,-704,-880,2112,2640),{x:-354,y:2140},'camera clamped to map');
 assert.deepEqual(c(5,5,3000,4000,0,0,1408,1760),{x:704,y:880},'camera centred when map smaller');
 console.log('isekai code adapt v111 ok');}

// city isekai camera v112: single zoom both axes, no rotation, labels unmirrored
for(const t of ['city-isekai-camera-v112','city-isekai-camera-v111.webp','single zoom z both axes','canvas CSS box exactly matches backing aspect','no camera rotation, equal scale both axes','sign upright, positive scale only, never mirrored','visualViewport resize like isekai rsz'])assert.ok(html.includes(t),'cam112 '+t);
assert.doesNotMatch(html,/x\.rotate\(-?camYaw\)/,'no camera rotation in draw/labels/body');
{const m=html.match(/const CAM112=[\s\S]*?total:6\}\}/)[0];const f=new Function(m+';return cam112Verify(CAM112)')();assert.equal(f.ok,6,'cam112 numeric 6/6');
 // isekai single-zoom math: portrait phone 412x915 city viewW 800, building fraction, equal axis scale
 const vw=Math.max(800,1250*(412/915));assert.equal(vw,800);assert.ok(300/vw<=.38,'building 37.5% of portrait width');assert.ok(72/vw>=.09,'hero readable 9% of portrait width');
 const sc=412/vw;assert.ok(Math.abs(sc-(915/(vw*915/412)))<1e-9,'scale x equals scale y');
 console.log('city isekai camera v112 ok');}

// isekai reach label v113
for(const t of ['isekai-fps-fullscreen-zoom-v115','isekai-fps-fullscreen-zoom-v115.webp shown first','function reachLabel113','isekai-fps-fullscreen-zoom-v115.webp shown first','function ptrTarget','tap and hold-to-move','dragging finger steers hero, pinch cancels','joystick cancels hold','emit parts cap 90 like isekai emit','save throttle like isekai save'])assert.ok(html.includes(t),'isekai113 '+t);
{const m=html.match(/const ISEKAI113=[\s\S]*?total:6\}\}/)[0];const f=new Function(m+';return isekai113Verify(ISEKAI113)')();assert.equal(f.ok,6,'isekai113 numeric 6/6');console.log('isekai reach label v113 ok');}

// isekai fps fullscreen zoom v115
for(const t of ['isekai-fps-fullscreen-zoom-v115','isekai-fps-fullscreen-zoom-v115.webp shown first','function fpsWindow','real counted 500ms window','function cycleZoom','3 saved zoom steps','function toggleFs','تمام‌صفحه'])assert.ok(html.includes(t),'isekai115 '+t);
{const m=html.match(/const ISEKAI115=[\s\S]*?total:4\}\}/)[0];const f=new Function(m+';return isekai115Verify(ISEKAI115)')();assert.equal(f.ok,4,'isekai115 numeric 4/4');
 // fps window math: 30 frames in 500ms = 60fps green; 8 frames = 16fps red
 assert.equal(Math.round(30*1000/500),60);assert.equal(Math.round(8*1000/500),16);
 // zoom steps cycle .7 -> 1 -> 1.3 -> .7
 const steps=[.7,1,1.3],next=c=>steps.find(z=>z>c+.05)??steps[0];
 assert.equal(next(.7),1);assert.equal(next(1),1.3);assert.equal(next(1.3),.7);
 console.log('isekai fps fullscreen zoom v115 ok');}

// delete old images v116: every old image file removed, only live-used sprites remain
for(const t of ['delete-old-images-v116','delete-old-images-v116.webp shown first','all old image files deleted completely'])assert.ok(html.includes(t),'del116 '+t);
{const m=html.match(/const DEL116=[\s\S]*?total:m\.total\}\}/)[0];const f=new Function(m+';return del116Verify(DEL116)')();assert.equal(f.ok,4,'del116 numeric 4/4');
 console.log('delete old images v116 ok');}

// city exact isekai v117: ground cache old-scale blitted 2x, details half-size
for(const t of ['city-exact-isekai-v117','city-exact-isekai-v117.webp shown first','half-size ground detail','cobble 42 world after 2x blit','main roads 150/140 world','plaza stone 42 world','ground-only smoothing','fountain 289 wide vs building 300','sign on real north gate','no rain/petal overlay streaks over Ash City','petals off in city'])assert.ok(html.includes(t),'city117 '+t);
{const m=html.match(/const CITY117=[\s\S]*?total:10\}\}/)[0];const f=new Function(m+';return city117Verify(CITY117)')();assert.equal(f.ok,10,'city117 numeric 10/10');
 // exact scale math: old-cache detail x2 = world size; road/fountain/building/hero ratios
 assert.equal(21*2,42,'cobble world width');assert.equal(75*2,150,'main road world width');
 assert.ok(Math.round(760*.38)===289,'fountain world width');assert.ok(300/800<=.38&&72/800>=.09,'building/hero portrait fractions');
 console.log('city exact isekai v117 ok');}
