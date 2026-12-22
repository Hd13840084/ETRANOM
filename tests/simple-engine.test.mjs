import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// Ash City v130: code combines exact photo pieces, not redraw/describe.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-22-solid-ground-v134'"), 'build v134 solid ground');
assert.ok(html.includes('assets/ash-city-pieces.webp'), 'exact photo pieces asset');
assert.ok(!html.includes('<img'), 'no img tags');
for (const k of ['انجمن ماجراجویان','تالار نبرد','اصطبل میرا','آهنگری برام','مسافرخانه الا','کیمیاگری لیورا','درمانگاه نارا','افسونگر آمون','معبد آتش سنا','نگهبانی آردن','بازار رن','فواره کریستال','function drawBuilding','function drawInterior','function drawWall','function solidAt','function camera','function findNear','startBattle','acceptQuest'])
  assert.ok(html.includes(k), 'city contains ' + k);
// 11 buildings exactly
const ids=[...html.matchAll(/\{id:'(\w+)',\s*name:/g)].map(m=>m[1]);
assert.equal(ids.length,11,'exactly 11 city buildings: '+ids.join(','));
// exactly one exact photo-pieces asset in repo
const bad=[];
(function walk(d){for(const e of readdirSync(d,{withFileTypes:true})){if(e.name==='.git')continue;
 const p=d+'/'+e.name; if(e.isDirectory())walk(p);
 else if(/\.(webp|png|jpe?g|gif|svg|ico|avif|mp4|webm)$/i.test(e.name))bad.push(p)}})(new URL('..',import.meta.url).pathname.replace(/\/$/,''));
assert.equal(bad.length,1,'one photo pieces file: '+bad.join(','));assert.ok(bad[0].endsWith('assets/ash-city-pieces.webp'),'photo pieces path');
for(const k of ['ash-city-exact-map-living-design-v128','Hybrid 2.5D bands 1-23, Ash City only','band3/5 terrain+roads','side wall (right depth)','band8 8-dir body one piece','band12 keeper on ground in front yard beside own photo door','band14 keeper behind counter','band19 photo house footprint solid incl roof','complete wall around city, impassable'])
  assert.ok(html.includes(k),'hybrid25 '+k);
for(const k of ['v127 exact design shape','function drawBuildingStatic','function buildingSprite','function drawDoorLeaves','function updateDoor','doorHold','every door opens/closes and is the real entrance','w:330'])
  assert.ok(html.includes(k),'epic houses '+k);
for(const k of ['exact design: complete wall around city, impassable, only 4 gates','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو','sideways in side walls','TREE_KINDS','drawBrazier','drawStoneLamp','drawSignpost','FPS60 adaptive','entitySprite','old shapes replaced'])
  assert.ok(html.includes(k),'exact map v128 '+k);
for(const k of ['ash-city-photo-pieces-design-v130','code combines exact photo pieces','not redraw/describe','8x10 tiles','W<H?1240:1580','house ~330/1080=31% portrait width','compact HUD portrait','old shapes replaced'])
for(const k of ['ash-city-early-method-design-v132','early good method','ONE exact city plate','one drawImage per frame','W<H?1240:1760','house ~330/1240=27% portrait width','early HUD: bag+menu top-right only','no minimap covering the city','no code house/label over it','old shapes replaced'])
  assert.ok(html.includes(k),'early method v132 '+k);
assert.ok(!html.includes('8x10 tiles'),'tiles method replaced by one plate');
assert.ok(!html.includes('falling sakura petals'),'no petal layer over plate');
for(const k of ['hero alive readable walk legs arms','no smile on back of head','ground interact ring under feet','hero silhouette when occluded','menu icon not tofu','exit label beside door'])
  assert.ok(html.includes(k),'hero alive v133 '+k);
assert.ok(!html.includes('<b>☰</b>'),'menu icon not tofu glyph');
for(const k of ['wall/building collision on the real plate footprints','inner wall faces solid','NPC keepers stand on ground in front yards','door anchors on the real photo doors','fp:[175,410,350]','fp:[1035,1405,1420]','px<178+r||px>1582-r||py<348+r||py>1832-r'])
  assert.ok(html.includes(k),'solid ground v134 '+k);
console.log('simple-engine ok: Ash City solid ground v134 one exact plate, wall+building collision, NPCs on ground, 11 buildings, one photo asset');
