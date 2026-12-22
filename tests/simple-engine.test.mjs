import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// v142/v143: designs shown first and approved; delete door shapes only,
// keep natural entrance + golden button, harmonious interiors, slower hero legs.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-22-wide-improvements-natural-anim-v148'"), 'build v148');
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
assert.equal(images.length,14,'wall city + hero anim + npc anim + 11 interiors: '+images.join(','));
for(const k of ['v143 legs slower','natural entrance in city plate + golden button only','wider interior camera so furniture is smaller and harmonious','old unnatural motion replaced'])
  assert.ok(html.includes(k),'v142/v143 design '+k);
for(const k of ['function updateEntrance','entranceAnim','type:\'entrance\'','⬆️ ورود به','⬇️ خروج از','natural entrance in city plate + golden button only','exit entrance ring only, no door shape','building footprint solid, natural entrance step open','complete wall around city impassable','function insideWall','WALL_POLY'])
  assert.ok(html.includes(k),'v142 entrance/wall '+k);
for(const k of ['drawDoorLeaves','archPath','doorW','doorH','doorAnim','updateDoor','doorHold','🚪 ورود','🚪 خروج'])
  assert.ok(!html.includes(k),'door shape deleted '+k);
for(const k of ['scene===\'in\'?(W<H?1020:1320)','wider interior camera so furniture is smaller and harmonious','scene===\'in\'?178:146','harmonious hero scale city and interiors','harmonious keeper/guest places per distinct interior','kp[0],kp[1],174','guestX,gp[1],166','indoor scale harmonized','keeper talk/work animation','guest walk frame'])
  assert.ok(html.includes(k),'v142 interior scale '+k);
for(const k of ['hero.phase+=moved/(hero.running?52:48)','walk about 6.4 frame changes/sec','run about 8.9','front/back phase doubling removed','cyc[gaitFrame(hero.phase)%4]','hero.phase*Math.PI/4','hero.phase+=dt*3.6','walk and run speeds','turn without flipping like a sheet','interact reach animation','idle breathing'])
  assert.ok(html.includes(k),'v143 legs '+k);
assert.ok(!html.includes('hero.phase*2'),'front/back legs not doubled');
assert.ok(!html.includes('moved/(hero.running?34:27)'),'old fast leg cadence deleted');
for(const k of ['assets/ash-city-wall-gates.webp','assets/movement-animations.webp','assets/npc-animations.webp','assets/interiors/','function drawFrame','function heroFrame','function drawHero','function drawNpc','toggleHeroStyle','animated NPC beside own natural entrance'])
  assert.ok(html.includes(k),'animation/interior '+k);
for(const k of ['W<H?880:1240','old-video HUD minimap','FPS60 adaptive','imageSmoothingQuality=\'medium\'','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو'])
  assert.ok(html.includes(k),'quality/gates '+k);
assert.ok(!html.includes('<b>☰</b>'),'menu icon not tofu glyph');
for(const k of ['function loadPlate','plateReady','rel="preload" as="image"','no floating entrances/NPCs/hero until the city plate is really ready','retry on error or 12s stall'])
  assert.ok(html.includes(k),'loading '+k);
for(const k of ['v144 wall collision inset','62px inset from every wall edge','never on wall crown','v144 tap-to-move','tap target kept','arrive: stop at tapped point','joystick overrides tap target','blocked: cancel tap walk','v144 one label at a time','gate label above hero','v148 NPC scale harmonized','v148 cat scale harmonized'])
  assert.ok(html.includes(k),'v144 fix '+k);
for(const k of ['designs shown first v144 natural movement animations','v145/v146/v147 wide Ash City improvements','no extra buttons','natural gait timing','heel-contact frames held longer','velocity eases in and out','no instant start/stop jerk','smaller natural bob','hip/shoulder sway','each NPC own rhythm','walk bob tied to real steps','smooth camera follow','lighter render for FPS60','harmonious hero scale','keeper harmonious with furniture','guest strolls naturally'])
  assert.ok(html.includes(k),'v148 wide/natural '+k);
assert.equal([...html.matchAll(/<button class="qb"/g)].length,4,'no extra quick buttons');
assert.ok(html.includes('id="act"')&&html.includes('id="pot"'),'existing act/potion buttons only');
console.log('simple-engine ok: wide improvements + natural animations, no extra buttons v148');
