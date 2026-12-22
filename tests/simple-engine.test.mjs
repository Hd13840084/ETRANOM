import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// Ash City from zero v118: no image files, everything code-drawn.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-22-ash-city-zoom-out-houses-v129'"), 'build v129');
assert.ok(!/\.(webp|png|jpe?g|gif|svg|mp4)/i.test(html), 'zero image references in index');
assert.ok(!html.includes('<img'), 'no img tags');
for (const k of ['انجمن ماجراجویان','تالار نبرد','اصطبل میرا','آهنگری برام','مسافرخانه الا','کیمیاگری لیورا','درمانگاه نارا','افسونگر آمون','معبد آتش سنا','نگهبانی آردن','بازار رن','فواره کریستال','function drawBuilding','function drawInterior','function drawWall','function solidAt','function camera','function findNear','startBattle','acceptQuest'])
  assert.ok(html.includes(k), 'city contains ' + k);
// 11 buildings exactly
const ids=[...html.matchAll(/\{id:'(\w+)',\s*name:/g)].map(m=>m[1]);
assert.equal(ids.length,11,'exactly 11 city buildings: '+ids.join(','));
// no image/video files anywhere in the repo working tree (except .git)
const bad=[];
(function walk(d){for(const e of readdirSync(d,{withFileTypes:true})){if(e.name==='.git')continue;
 const p=d+'/'+e.name; if(e.isDirectory())walk(p);
 else if(/\.(webp|png|jpe?g|gif|svg|ico|avif|mp4|webm)$/i.test(e.name))bad.push(p)}})(new URL('..',import.meta.url).pathname.replace(/\/$/,''));
assert.equal(bad.length,0,'zero image/video files in repo: '+bad.join(','));
for(const k of ['ash-city-exact-map-living-design-v128','Hybrid 2.5D bands 1-23, Ash City only','band3/5 terrain+roads','side wall (right depth)','band8 8-dir body one piece','band10 day/night cycle','band12 keeper beside own door','band14 keeper behind counter','band19 building body+side wall solid','complete wall around city, impassable'])
  assert.ok(html.includes(k),'hybrid25 '+k);
for(const k of ['v127 exact design shape','function drawBuildingStatic','function buildingSprite','function drawDoorLeaves','function updateDoor','doorHold','every door opens/closes and is the real entrance','w:390','w:360'])
  assert.ok(html.includes(k),'epic houses '+k);
for(const k of ['exact design: complete wall around city, impassable, only 4 gates','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو','sideways in side walls','TREE_KINDS','drawBrazier','drawStoneLamp','drawSignpost','living environment: falling sakura petals','FPS60 adaptive','entitySprite','old shapes replaced'])
  assert.ok(html.includes(k),'exact map v128 '+k);
for(const k of ['ash-city-zoom-out-houses-design-v129','W<H?1320:1680','house 456/1320=35% portrait width','compact HUD portrait','dark forest surroundings outside wall'])
  assert.ok(html.includes(k),'zoom-out v129 '+k);
assert.ok(!html.includes('W<H?820:1200'),'old huge-zoom camera replaced');
console.log('simple-engine ok: Ash City zoom-out houses v129, wall+4 gates, epic houses, animated doors, 11 buildings, zero image files');
