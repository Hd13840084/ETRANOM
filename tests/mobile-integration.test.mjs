import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8'); // online current version is index, classic redirects
const css = readFileSync(new URL('../systems/redesign/live-overlays.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../systems/redesign/live-overlays.js', import.meta.url), 'utf8');

// Phone viewport: device width, cover for notch safe areas.
assert.match(html, /name="viewport"[^>]*width=device-width/);
assert.match(html, /viewport-fit=cover/);
// Overlay bundle is integrated exactly once (plus its preloads), cache-busted together.
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current online engine');
assert.ok(!html.includes('classic.html'),'no old classic link');
// No focus auto-zoom: form controls are 16px on narrow phones.
assert.match(css, /@media \(max-width:640px\)\{\s*input,textarea,select\{font-size:16px!important\}/);
assert.match(css, /-webkit-text-size-adjust:100%/);
// Safe areas and dynamic viewport height are used for the game shell.
assert.match(html, /env\(safe-area-inset-bottom/);
assert.match(html, /100dvh|100vh|height:100%/);
// Canvas sizing follows the visual viewport with a phone pixel cap.
assert.match(js, /visualViewport/);
assert.match(js, /r\.width<=520\?1\.5:2/);
// Joystick stays above the full-screen map; no extra explore action buttons.
assert.match(css, /#etr-overlay-joy\{z-index:2005!important/);
assert.match(css, /\.explore-controls \.explore-actions\{display:none!important\}/);
// Page shell stays light enough for mobile first paint.
assert.ok(statSync(new URL('../classic.html', import.meta.url)).size < 2000, 'classic redirect light, latest current served');

// Short landscape phones get a compact HUD that clears map and joystick.
assert.match(css, /@media \(orientation:landscape\) and \(max-height:500px\)/);
assert.match(css, /#etr-rpg-minimap\{right:calc\(8px \+ env\(safe-area-inset-right,0px\)\);top:calc\(6px/);
assert.match(css, /#etr-move-hint\{bottom:calc\(10px \+ env\(safe-area-inset-bottom,0px\)\)!important;max-width:46vw/);
console.log('mobile integration ok');

// RPG menu zones: every feature has one fixed home; bag stays items only.
assert.match(js, /MENU_ZONES/);
assert.match(js, /ماجراجویی/);
assert.match(js, /🧙 شخصیت/);
assert.match(js, /💰 اقتصاد و حرفه‌ها/);
assert.match(js, /📅 امروز و سیستم/);
assert.match(js, /اجتماعی/);

// RPG panel stack: one panel at a time over a backdrop, Escape closes, XP bar fixed at bottom.
assert.match(js, /etr-panel-backdrop/);
assert.match(js, /etr-xp-bar/);
assert.match(js, /e\.key==='Escape'/);
assert.match(css, /#etr-xp-bar\{position:fixed/);
assert.match(css, /min-width:46px;min-height:46px/);

// RPG inventory window: tabs, rarity slots, capacity, detail card; bag items only.
assert.match(js, /etr-bag-tabs/);
assert.match(js, /etr-bag-currency/);
assert.match(js, /etr-bag-detail/);
assert.match(js, /rarity-legendary|legendary/);
assert.match(css, /\.etr-bag-slot\.rarity-epic/);
assert.match(css, /\.etr-bag-tabs button\{min-height:46px/);
assert.doesNotMatch(js, /etr-content-summary/);

// RPG character window: paper-doll portrait, fixed equipment slots, vitals and stats in the menu only.
assert.match(js, /characterWindow/);
assert.match(js, /etr-char-doll/);
assert.match(js, /کلاه‌خود/);
assert.match(js, /assets\/redesign\/sprites\//);
assert.match(css, /\.etr-char-portrait/);
assert.match(css, /\.etr-char-slot\.rarity-legendary/);
assert.doesNotMatch(js, /etr-content-summary/);

// RPG quest log: journal tabs and status rows in the menu quest section only.
assert.match(js, /questLog/);
assert.match(js, /data-quest-filter/);
assert.match(js, /دفتر ماموریت منطقه/);
assert.match(css, /\.etr-quest-row\.current/);
assert.match(css, /\.etr-quest-tabs button\{min-height:46px/);
assert.doesNotMatch(js, /etr-content-summary/);

// Skill window lives only in its game-menu section, bag stays items only.
assert.match(js, /function skillWindow\(p,d\)/);
assert.match(js, /bindSkillWindow\(detail\)/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}skillWindow/);

// Bestiary lives only in its game-menu monster section, bag stays items only.
assert.match(js, /function bestiaryWindow\(p,d\)/);
assert.match(js, /bindBestiaryWindow\(detail\)/);
assert.match(js, /data-monster-filter/);
assert.match(js, /دفترچه هیولاهای منطقه/);
assert.match(css, /\.etr-bestiary-row\.kind-final_boss/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}bestiaryWindow/);

// RPG tower window lives only in its game-menu section, bag stays items only.
assert.match(js, /function towerWindow\(p,t\)/);
assert.match(js, /bindTowerWindow\(detail\)/);
assert.match(css, /\.etr-tower-floor\.boss/);
assert.doesNotMatch(js, /etr-content-summary/);

// NPC directory lives only in its game-menu section, bag stays items only.
assert.match(js, /function npcWindow\(p,d\)/);
assert.match(js, /bindNpcWindow\(detail\)/);
assert.match(js, /data-npc-filter/);
assert.match(js, /مردم و خدمت‌های ETRANOM/);
assert.match(css, /\.etr-npc-portrait/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}npcWindow/);

// Boss codex lives only in its game-menu section, bag stays items only.
assert.match(js, /function bossWindow\(p,d\)/);
assert.match(js, /bindBossWindow\(detail\)/);
assert.match(js, /data-boss-filter/);
assert.match(js, /تالار باس‌های منطقه/);
assert.match(css, /\.etr-boss-hero/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}bossWindow/);

// World map lives only in its game-menu section, bag stays items only, no travel button.
assert.match(js, /function worldMapWindow\(p,d\)/);
assert.match(js, /bindWorldMapWindow\(detail\)/);
assert.match(js, /data-world-filter/);
assert.match(js, /نقشه جهان ETRANOM/);
assert.match(css, /\.etr-world-node/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}worldMapWindow/);

// RPG guild hall window: crest banner, treasury, activity/arena tabs in the menu social section only.
assert.match(js, /guildWindow/);
assert.match(js, /etr-guild-banner/);
assert.match(js, /etr-guild-treasury/);
assert.match(js, /data-guild-filter/);
assert.match(js, /bindGuildWindow\(detail\)/);
assert.match(css, /\.etr-guild-crest/);
assert.match(css, /\.etr-guild-row\.done/);


// RPG party window: five fixed frames, roles, companion strip, raid tabs in menu only.
assert.match(js, /partyWindow/);
assert.match(js, /etr-party-frames/);
assert.match(js, /etr-party-companion/);
assert.match(js, /data-party-filter/);
assert.match(js, /bindPartyWindow\(detail\)/);
assert.match(css, /\.etr-party-frame\.leader/);
assert.match(css, /\.etr-party-row\.done/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}partyWindow/);


// RPG equipment window: gear banner, ten fixed slots, upgrade tabs in menu only.
assert.match(js, /equipmentWindow/);
assert.match(js, /etr-equip-banner/);
assert.match(js, /etr-equip-slots/);
assert.match(js, /data-equip-filter/);
assert.match(js, /bindEquipmentWindow\(detail\)/);
assert.match(css, /\.etr-equip-slot\.filled\.rarity-legendary/);
assert.match(css, /\.etr-equip-row\.done/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}equipmentWindow/);


// RPG auction-house window: market banner, gold strip, buy/sell/auction tabs in menu only.
assert.match(js, /marketWindow/);
assert.match(js, /etr-market-banner/);
assert.match(js, /etr-market-strip/);
assert.match(js, /data-market-filter/);
assert.match(js, /bindMarketWindow\(detail\)/);
assert.match(css, /\.etr-market-row\.rarity-legendary/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}marketWindow/);

// Classic RPG HUD zones: compass/target/wallet/status, display-only.
assert.match(js, /etr-rpg-compass/);
assert.match(js, /etr-rpg-target/);
assert.match(css, /#etr-rpg-wallet/);
assert.match(css, /pointer-events:none/);

// RPG professions window: life-skill tabs and level bars in menu only.
assert.match(js, /function professionsWindow\(p\)/);
assert.match(js, /bindProfessionsWindow\(detail\)/);
assert.match(js, /data-prof-filter/);
assert.match(js, /کارگاه حرفه‌های زندگی/);
assert.match(css, /\.etr-prof-row\.selected/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}professionsWindow/);

// RPG mailbox window: inbox/gift/system tabs in menu only, bag stays items.
assert.match(js, /function mailWindow\(p\)/);
assert.match(js, /bindMailWindow\(detail\)/);
assert.match(js, /data-mail-filter/);
assert.match(js, /صندوق پست خاکستر/);
assert.match(css, /\.etr-mail-row\.selected/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}mailWindow/);

// RPG dungeon window: six-wave ladder, party/nightmare/reward tabs in menu only.
assert.match(js, /function dungeonWindow\(p\)/);
assert.match(js, /bindDungeonWindow\(detail\)/);
assert.match(js, /data-dungeon-filter/);
assert.match(js, /سیاه‌چال منطقه/);
assert.match(js, /'dungeon'/);
assert.match(css, /\.etr-dungeon-row\.current/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}dungeonWindow/);

// RPG companion/stable window: tabs in menu only, bag stays items.
assert.match(js, /function companionWindow\(p\)/);
assert.match(js, /bindCompanionWindow\(detail\)/);
assert.match(js, /data-companion-filter/);
assert.match(js, /همراه و اصطبل/);
assert.match(js, /'companion'/);
assert.match(css, /\.etr-companion-row\.selected/);
assert.doesNotMatch(js, /etr-bag-grid[\s\S]{0,200}companionWindow/);

// Main map + avatar never shadow-only / black void (Eron screenshot fix).
assert.match(js, /NEVER shadow-only/);
assert.match(js, /person\(A\.avatar,ax,ay\+bob,ah/);
assert.match(js, /whole detailed isometric Ash City/);
assert.match(js, /five-districts-overview\.webp','high'/);
assert.doesNotMatch(js, /drop-shadow\(0 10px/);

// Main map: ONE coherent isometric Ash City map, camera pulled back so it is
// actually visible; avatar large, bright-rimmed full body, never shadow-only.
assert.match(js, /mainMap:img\('\.\/assets\/redesign\/designed\/ash-city-designed\.webp','high'\)/);
assert.doesNotMatch(js, /mainPlates=/);
assert.match(js, /r\.width\/\(inRoom\?1900:2350\)/);
assert.match(js, /function spriteRim\(im\)/);
assert.match(js, /bright body-shaped rim behind the real sprite/);
assert.match(js, /person\(A\.avatar,ax,ay\+bob,ah/);

// Close isometric camera + pre-brightened full-body sprite (not shadow).
assert.match(js, /function spriteBright\(im\)/);
assert.match(js, /drawImage\(spriteBright\(im\),-pw\/2,-ph,pw,ph\)/);
assert.match(js, /Readability first/);
assert.match(js, /imageSmoothingQuality='high'/);

assert.match(js,/whole detailed isometric Ash City/);

assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

// Eron 00:08: main map visible (not simple crop), avatar never shadow-only.
assert.match(js,/brightness\(1\.95\)/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
assert.match(js,/true isometric main-map camera/);
assert.match(js,/canvas draws real iso ground every frame/);


// Eron 00:18: bag/menu/interact/joystick always visible above the map.
assert.match(css,/body\.etr-in-world #etr-move-bag,body\.etr-in-world #etr-game-menu-btn\{display:flex!important/);
assert.match(css,/body\.etr-in-world \.explore-controls\{display:none!important/);
assert.match(css,/body\.etr-in-world #etr-joy-bar\{display:flex!important/);
assert.match(css,/z-index:3010!important/);
assert.match(js,/etr-in-world/);
assert.match(js,/🎒 کیف/);
assert.match(html,/منوی اصلی/);assert.ok(!html.includes('>☰</span>'),'menu tofu glyph gone');
assert.match(js,/interactBtn\.textContent=ctx\.interact\|\|'✋ تعامل'/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

assert.match(css,/body\.etr-video-guide #etr-rpg-minimap\{top:calc\(128px/);
assert.match(js,/duplicate stick\/buttons/);

// Eron 00:20: TRUE isometric tile map, not a flat overview photo.
assert.match(js,/function isoGround\(kind,t\)/);
assert.match(js,/TRUE ISOMETRIC TILE MAP \(2:1 dimetric/);
assert.match(js,/isoGround\('city',t\)/);
assert.match(js,/mainMap:img\('\.\/assets\/redesign\/designed\/ash-city-designed\.webp','high'\)/);
assert.match(js,/MAIN MAP \(Eron\): whole detailed isometric Ash City/);
assert.match(js,/avatar drawn once on top after scene/);
assert.doesNotMatch(js,/drawAvatar\(\); \/\* avatar last/);
assert.match(js,/isoGround\('region',t\)/);
assert.match(js,/TRUE isometric building/);
assert.match(js,/hip roof/);

// Eron complete-it stage: whole isometric Ash City main map mirrored to
// walk-in layout (smithy NE, inn NW, gate/fountain centre), wider camera,
// larger full-body avatar/NPC, door rings for all buildings, HUD guard fix.
assert.match(js,/plate-true: doors\/NPC\/physics/);
assert.doesNotMatch(js,/ctx\.translate\(WW,0\);ctx\.scale\(-1,1\)/);
assert.match(js,/r\.width\/3300/);
assert.match(js,/atlasPerson\(i,nx,ny-bob,350/);
assert.match(js,/🚪 درمانگاه/);
assert.match(js,/🚪 معبد آتش/);
assert.match(js,/bar\.id='etr-joy-bar';/);
assert.doesNotMatch(js,/bar\.id='etr-joy-bar','etr-overlay-joy'/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

// Eron reference-video guide: gear top-right, named building plates,
// golden bottom action pill, bag/menu/joystick still visible.
assert.match(js,/etr-video-gear/);
assert.match(js,/etr-video-plate/);
assert.match(js,/etr-golden-action/);
assert.match(js,/⛲ فواره شهر خاکستر/);
assert.match(css,/body\.etr-video-guide #etr-move-interact\.etr-golden-action/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

// Eron reference-video timeline (15-37s interior, 92-104s guild): wooden
// interior sign, named sections, golden counter pill, graphical service
// panel with priced rows and real progress effects, walk-only exit.
assert.match(js,/etr-video-sign/);
assert.match(js,/etr-video-counter/);
assert.match(js,/etr-video-panel/);
assert.match(js,/پیشخوان/);
assert.match(js,/تالار انجمن تورن/);
assert.match(js,/ماموریت روزانه انجمن/);
assert.match(js,/__etrVideoInterior/);
assert.match(css,/#etr-video-panel\{/);
assert.match(css,/\.etr-video-row-price\{/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

// Eron reference-video timeline (76-86s dungeon gate, 111-114s open
// field): golden gate pill + graphical dungeon panel with six-wave
// ladder/modes/real rewards, circular skill cluster only in the open
// field with cooldowns, and solid interior furniture collision.
assert.match(js,/etr-dungeon-gate-pill/);
assert.match(js,/etr-dungeon-panel/);
assert.match(js,/دروازه سیاه‌چال بیشه خارزار/);
assert.match(js,/فرمانروای ریشه‌های تباه/);
assert.match(js,/etr-skill-cluster/);
assert.match(js,/etr-skill-btn/);
assert.match(js,/pos\.inside==='region'/);
assert.match(js,/var furniture=\[\[\.34,\.30,\.66,\.44\]/);
assert.match(js,/__etrVideoField/);
assert.match(css,/#etr-dungeon-panel\{/);
assert.match(css,/#etr-skill-cluster\{/);
assert.match(css,/\.etr-skill-btn\.attack\{/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');

// Live inspection fix: real iso ground+fountain+buildings always, avatar visible.
assert.match(js,/var mainMapReady=ok\(A\.mainMap\)/);
assert.match(js,/isoGround\('city',t\)/);
assert.match(js,/فواره مرکزی/);
assert.match(js,/var ah=inRoom\?400:430/);
assert.match(js,/doorCtx/);
assert.doesNotMatch(js,/c\.style\.background=.*ash-city-overview/);

// Live-audit fix: fountain/buildings/doors share normalized coords, golden pill, minimap clear.
assert.match(js, /ent\(wy\(\.55\),function\(\)\{var x=WW\/2,y=wy\(\.55\)/);
assert.match(js, /تالار انجمن تورن/);
assert.match(js, /etr-golden-action/);
assert.match(css, /#etr-rpg-minimap\{top:calc\(128px/);
console.log('live audit fix ok');

// Live-audit render fix: canvas above shell, HUD guard keeps RPG layers,
// direct tap action (no synthetic double-touchend toggle-back), golden pill.
assert.match(js,/__etrTapAction=doTapAction/);
assert.doesNotMatch(js,/dispatchEvent\(new Event\('touchend'\)\)/);
assert.match(js,/z-index','2500'/);
assert.match(css,/#etr-rpg-canvas\{z-index:2500!important\}/);
assert.match(css,/#etr-move-interact\{background:linear-gradient\(180deg,#ffe9a8/);
assert.match(js,/etr-rpg-vitals','etr-rpg-minimap','etr-rpg-banner'/);
assert.match(js,/inRoom\?1900:2350/);
console.log('live-audit render fix ok');

// All 10 regions x 6 zones: real plate per region, guide NPC, east/west gates.
assert.match(js, /REGION_WORLD/);
assert.equal((js.match(/zones:\[/g) || []).length >= 10, true);
for (const name of ['جنگل سوخته','کوهستان برفی','بیابان شن‌خفته','باتلاق تاریک','سرزمین نفرین‌شده','سرزمین باستانی','جنگل ژرف','آتشفشان','سرزمین یخی','قلعه تاریک نهایی'])
  assert.ok(js.includes(name), name);
assert.match(js, /regions-two-three-four\.webp/);
assert.match(js, /regions-five-six-seven\.webp/);
assert.match(js, /regions-eight-nine-ten\.webp/);
assert.match(js, /currentRegion/);
assert.match(js, /__etrTeleport/);
assert.match(js, /دروازه منطقه/);
assert.match(js, /_settleReady/);
console.log('all-regions real-image ok');

assert.match(js,/environment-atlas\.webp/);assert.match(js,/characters-atlas\.webp/);assert.match(js,/terrain-atlas\.webp/);assert.match(js,/landmarks-atlas\.webp/);assert.match(js,/designedScatter/);assert.match(js,/Physics: solid ellipses/);

// Plate-true city: unmirrored designed map, doors/NPC/physics on the
// buildings as drawn, golden pill context matches, fresh mobile cache.
assert.doesNotMatch(js, /mirror: smithy NE/);
assert.match(js, /\['برام','gunner_1',\.32,\.70\]/);
assert.match(js, /\['تورن','paladin_2',\.85,\.52\]/);
assert.match(js, /_doors=\[\['smith',\.32,\.70\]/);
assert.match(js, /\['pvp','تالار نبرد',\.33,\.85\]/);
assert.match(js, /plate-true: doors\/NPC\/physics/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
console.log('plate-true city ok');

// One press = one transition; slide physics; per-region zone content.
assert.match(js, /one press, one transition/);
assert.match(js, /slide: keep tangential/);
assert.match(js, /REGION_ZONES/);
assert.match(js, /ah=inRoom\?400:430/);

// Eron video-simple: clear centre, one golden pill, no extra HUD layers.
assert.match(css,/#etr-rpg-fx,#etr-rpg-minimap/);
assert.match(js,/video-readable: closer camera, small readable player/);
assert.match(js,/video-simple interior: one furnished room image/);
assert.match(js,/sign only near its building/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
console.log('video-simple ok');

// IsoCore: original isometric projection/depth/picking wired into renderer.
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
assert.ok(!html.includes('classic.html'),'no old classic');
assert.match(js, /IsoCore\.depthSort/);
assert.match(js, /IsoCore\.screenToWorld/);
assert.match(js, /__etrWalkTo/);
console.log('iso core integration ok');

// Video-readable town: closer camera, bigger avatar/NPC, wooden roof sign
// plates for every named building, cover-cropped furnished interior with
// no duplicate NPC sprite over the painted counter NPC.
assert.match(js,/video-readable: closer camera/);
assert.match(js,/video-readable named buildings/);
assert.match(js,/تالار انجمن تورن/);
assert.match(js,/video-readable interior: cover-crop/);
assert.match(js,/no duplicate sprite/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
console.log('video-readable town ok');

// Eron approved concept video: DOM body sprites above map canvas.
assert.match(js,/etr-body-layer/);
assert.match(js,/__etrBodyLayer/);
assert.ok(html.includes('city-4x-settlement-plazas-v82'),'current engine mobile');
console.log('concept-video bodies ok');

// Mobile crashfix: browser kicked out from decoded-plate memory.
assert.match(html,/PIXEL_BUDGET=IS_MOBILE\?950000:1700000/,'mobile canvas pixel budget');
assert.match(html,/never preload env sheets\/settlement\/forest plates/,'no heavy warm preload');
assert.ok(!html.includes("if(s==='inside')for(const k in IMG)"),'no all-interior plate load');
assert.match(html,/trimSceneCaches\(s\)/,'previous scene caches freed');
assert.match(html,/plateCache\.size>\(IS_MOBILE\?3:6\)/,'plate raster LRU cap');
assert.match(html,/if\(document\.hidden\)\{last=t;return\}/,'hidden tab zero draw');
console.log('mobile crashfix ok');
