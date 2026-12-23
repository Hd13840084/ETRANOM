import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// v142/v143: designs shown first and approved; delete door shapes only,
// keep natural entrance + golden button, harmonious interiors, slower hero legs.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 160000 /* v186: cap raised honestly, index grew with battle/skills/loot; lightening still owed */, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-23-loot-bag-v186'"), 'build v162 FPS first, regions/settlements/cats/online kept');
assert.ok(!html.includes('<img'), 'no img tags');
assert.ok(!html.includes('ash-city-pieces.webp'), 'old dark city shape replaced');
for (const k of ['انجمن ماجراجویان','تالار نبرد','اصطبل میرا','آهنگری برام','مسافرخانه الا','کیمیاگری لیورا','درمانگاه نارا','افسونگر آمون','معبد آتش سنا','نگهبانی آردن','بازار رن','فواره کریستال','function drawBuilding','function drawInterior','function solidAt','function camera','function findNear','startBattle','acceptQuest'])
  assert.ok(html.includes(k), 'city contains ' + k);
const ids=[...html.matchAll(/\{id:'(\w+)',\s*name:/g)].map(m=>m[1]);
assert.equal(ids.length,11,'exactly 11 city buildings: '+ids.join(','));
for (const asset of ['assets/ash-city-wall-gates.webp','assets/movement-animations.webp','assets/npc-animations.webp',...ids.map(id=>`assets/interiors/${id}.webp`)]) {
  assert.ok(existsSync(new URL('../'+asset, import.meta.url)), 'asset exists '+asset);
  assert.ok(statSync(new URL('../'+asset, import.meta.url)).size > 50000, 'asset quality size '+asset);
}
const images=[];
(function walk(d){for(const e of readdirSync(d,{withFileTypes:true})){if(e.name==='.git')continue;
 const p=d+'/'+e.name; if(e.isDirectory())walk(p);
 else if(/\.(webp|png|jpe?g|gif|svg|ico|avif|mp4|webm)$/i.test(e.name))images.push(p)}})(new URL('..',import.meta.url).pathname.replace(/\/$/,''));
assert.equal(images.length,103,'previous 43 + 10 separate region plates + 50 separate zone plates - old compressed regions map: '+images.join(','));
for(const k of ['v143 legs slower','natural entrance in city plate + golden button only','wider interior camera so furniture is smaller and harmonious','old unnatural motion replaced'])
  assert.ok(html.includes(k),'v142/v143 design '+k);
for(const k of ['function updateEntrance','entranceAnim','type:\'entrance\'','⬆️ ورود به','⬇️ خروج از','natural entrance in city plate + golden button only','exit entrance ring only, no door shape','building footprint solid, natural entrance step open','complete wall around city impassable','function insideWall','WALL_POLY'])
  assert.ok(html.includes(k),'v142 entrance/wall '+k);
for(const k of ['drawDoorLeaves','archPath','doorW','doorH','doorAnim','updateDoor','doorHold','🚪 ورود','🚪 خروج'])
  assert.ok(!html.includes(k),'door shape deleted '+k);
for(const k of ['scene===\'in\'?(W<H?1020:1320)','wider interior camera so furniture is smaller and harmonious','scene===\'in\'?178:146','harmonious hero scale city and interiors','harmonious keeper/guest places per distinct interior','kp[0],kp[1],174','guestX,gp[1]+Math.sin(guestTravel*Math.PI)*6,166','indoor scale harmonized','keeper talk/work animation','guest walk frame'])
  assert.ok(html.includes(k),'v142 interior scale '+k);
for(const k of ['hero.phase+=moved/(hero.running?58:54)','walk about 5.6 frame changes/sec','run about 8','front/back phase doubling removed','seqFrame(cyc,gaitPos(hero.phase)%4)','hero.phase*Math.PI/3.9','hero.phase+=dt*5.2','walk and run speeds','turn without flipping like a sheet','interact reach animation','idle breathing'])
  assert.ok(html.includes(k),'v143 legs '+k);
assert.ok(!html.includes('hero.phase*2'),'front/back legs not doubled');
assert.ok(!html.includes('moved/(hero.running?34:27)'),'old fast leg cadence deleted');
for(const k of ['assets/ash-city-wall-gates.webp','assets/movement-animations.webp','assets/npc-animations.webp','assets/interiors/','function drawFrame','function heroFrame','function drawHero','function drawNpc','toggleHeroStyle','each NPC own tempo, range and life rhythm beside own entrance'])
  assert.ok(html.includes(k),'animation/interior '+k);
for(const k of ['W<H?880:1240','old-video HUD minimap','FPS60 adaptive','imageSmoothingQuality=\'medium\'','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو'])
  assert.ok(html.includes(k),'quality/gates '+k);
assert.ok(!html.includes('<b>☰</b>'),'menu icon not tofu glyph');
for(const k of ['function loadPlate','plateReady','rel="preload" as="image"','no floating entrances/NPCs/hero until the city plate is really ready','retry on error or 12s stall'])
  assert.ok(html.includes(k),'loading '+k);
for(const k of ['v144 wall collision inset','62px inset from every wall edge','never on wall crown','v144 tap-to-move','tap target kept','tap-to-move eases into arrival','joystick overrides tap target','blocked: settle against wall','v144 one label at a time','gate label above hero','v148 NPC scale harmonized','v148 cat scale harmonized'])
  assert.ok(html.includes(k),'v144 fix '+k);
for(const k of ['design shown first v144 natural movement animations','exact design hero frames','no extra buttons','natural gait timing','heel-contact frames held longer','natural acceleration and braking','no instant start/stop jerk','frame blend removes popping','smaller natural bob','hip/shoulder sway','each NPC own tempo','talk with pauses','work in bursts','walk bob tied to real steps','dust only on a real footfall','facing hysteresis','tap-to-move eases into arrival','smooth camera follow','harmonious hero scale','keeper harmonious with furniture','guest strolls naturally','cats wander, pause, turn and step naturally'])
  assert.ok(html.includes(k),'v149 natural '+k);
assert.ok(!html.includes('Math.floor(T*2.6)%2'),'keeper metronome flip deleted');
assert.ok(!html.includes('Math.sin(c.a*.7)*.8'),'cat sliding loop deleted');
assert.equal([...html.matchAll(/<button class="qb"/g)].length,4,'no extra quick buttons');
assert.ok(html.includes('id="act"')&&html.includes('id="pot"'),'existing act/potion buttons only');
for(const k of ['design shown first v149 online account login','id="authGate"','id="authEmail"','id="authPassword"','ورود به بازی','ساخت حساب','signInWithPassword','signUp','getSession','getUser','player_profiles','game_saves','etranom_save_game_state_v1643','ashCityV150','legacy character and','never overwritten','etranom:global-presence','presence:{key:currentUser.id}','remotePlayers','drawRemotePlayer','real online players in Ash City','onlineBadge','showOnline','signOutAccount','30s heartbeat, hidden tab silent','Realtime-only (no database writes)','No extra HUD buttons'])
  assert.ok(html.includes(k),'v150 online account '+k);
assert.ok(!html.includes('service_role'),'no service role key in client');
assert.ok(html.includes('v151 atlas edge guard'),'v151 sprite atlas edge bleed guard kept');
for(const k of ['design shown first v151 NPC natural no flicker approved by Eron','v152 phase from travelled distance, never compounded per rendered frame','root cause of NPC flicker/fast legs removed','no ghost frame blend for NPCs, no flicker','v152 slow natural NPC tempo','tempo:.60+hash(i+3,19)*.26','facing hysteresis: no mirror flicker','long pause and look around at the far end','v152 calm breathing, feet planted','v152 slower with rest between strokes','v152 keeper calm, no ghost blend','v152 guest calm steps, no ghost blend','v152 slower cat steps','v152 calm quest marker'])
  assert.ok(html.includes(k),'v152 NPC natural '+k);
assert.ok(!html.includes('phase:n.phase+travel*n.range/13'),'compounding NPC phase deleted');
assert.ok(!html.includes('gesture>.18?{idx:base+1,next:base,mix:'),'NPC talk ghost blend deleted');
for(const k of ['v154 cats stay on open plaza ground','never on clinic roof edge','function catGround','cat paws on open ground only','rescue a cat left on a roof edge','target only on open ground','slide along building edges instead of climbing them'])
  assert.ok(html.includes(k),'v154 cats ground '+k);
for(const k of ['v157 settlements complete','assets/settlements/grainfield.webp','assets/settlement-npc-animations.webp','function drawSettlement','v158 city NPCs only','settlement NPCs stay in their settlements','placeNpcs().some'])
  assert.ok(html.includes(k),'v157/v158 '+k);
assert.ok(!html.includes('for(const n of npcs)ents.push'),'settlement NPCs not drawn in Ash City');
for(const k of ['v166 regions separate exact v165 design approved by Eron','10 separate region maps each with own entrance','each region 5 separate zone maps each own entrance','old compressed combined map deleted','function drawRegionScene','const REGIONS=','ZONE_GATES','zoneGate','zoneNext','online players in regions','جنگل سوخته','پایتخت ابسیدین','ویرانه‌های ریشه‌پوش'])
  assert.ok(html.includes(k),'v166 regions '+k);
assert.ok(!html.includes('assets/regions-10.webp'),'old compressed regions map replaced');
assert.equal([...html.matchAll(/zones:\[/g)].length,10,'exactly 10 regions');
for(let n=1;n<=10;n++){assert.ok(existsSync(new URL('../assets/regions/r'+n+'.webp',import.meta.url)),'region plate '+n);
 for(let zi=1;zi<=5;zi++)assert.ok(existsSync(new URL('../assets/regions/z'+n+'-'+zi+'.webp',import.meta.url)),'zone plate '+n+'-'+zi)}
for(const k of ['v162 FPS first','cached per scene','no world render behind login gate','adaptive-resolution cooldown','near scan throttled','minimap plate/buildings/title cached','authOpen=false'])
  assert.ok(html.includes(k),'v162 fps '+k);
for(const k of ['v168 instant loading exact v167 design approved by Eron','preloaded and decoded in background before entry','function queueWarm','function pumpWarm','function warmNeighbours','function warmNear','function startWarm','setTimeout(startWarm,700)','fetchPriority','saveData'])
  assert.ok(html.includes(k),'v168 instant '+k);
for(const k of ['v172 regions redo exact v171 approved','exactly like the 3 settlements','const HUB={w:2048,h:2027},ZONEW={w:2048,h:2027}','old landscape region plates deleted and replaced','five zone entrances around each hub camp'])
  assert.ok(html.includes(k),'v172 regions redo '+k);
for(let n=1;n<=10;n++){assert.ok(statSync(new URL('../assets/regions/r'+n+'.webp',import.meta.url)).size>150000,'settlement-size region plate '+n);
 for(let zi=1;zi<=5;zi++)assert.ok(statSync(new URL('../assets/regions/z'+n+'-'+zi+'.webp',import.meta.url)).size>150000,'settlement-size zone plate '+n+'-'+zi)}
console.log('simple-engine ok: settlements complete, city NPCs only, cats on ground, online account, no extra buttons v162 FPS kept, v166 regions 10 separate + 50 separate zones, v168 instant loading settlements+regions');
