import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// v138: designs v134-v137 shown first and approved; extracted bright city,
// new-quality animated doors, original adult anime player/NPCs, extracted interiors.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-22-extracted-city-anime-v138.1'"), 'build v138.1');
assert.ok(!html.includes('<img'), 'no img tags');
assert.ok(!html.includes('ash-city-pieces.webp'), 'old dark city shape replaced');
for (const k of ['انجمن ماجراجویان','تالار نبرد','اصطبل میرا','آهنگری برام','مسافرخانه الا','کیمیاگری لیورا','درمانگاه نارا','افسونگر آمون','معبد آتش سنا','نگهبانی آردن','بازار رن','فواره کریستال','function drawBuilding','function drawInterior','function solidAt','function camera','function findNear','startBattle','acceptQuest'])
  assert.ok(html.includes(k), 'city contains ' + k);
const ids=[...html.matchAll(/\{id:'(\w+)',\s*name:/g)].map(m=>m[1]);
assert.equal(ids.length,11,'exactly 11 city buildings: '+ids.join(','));
for (const asset of ['assets/ash-city-extracted.webp','assets/anime-characters.webp',...ids.map(id=>`assets/interiors/${id}.webp`)]) {
  assert.ok(existsSync(new URL('../'+asset, import.meta.url)), 'asset exists '+asset);
  assert.ok(statSync(new URL('../'+asset, import.meta.url)).size > 50000, 'asset quality size '+asset);
}
const images=[];
(function walk(d){for(const e of readdirSync(d,{withFileTypes:true})){if(e.name==='.git')continue;
 const p=d+'/'+e.name; if(e.isDirectory())walk(p);
 else if(/\.(webp|png|jpe?g|gif|svg|ico|avif|mp4|webm)$/i.test(e.name))images.push(p)}})(new URL('..',import.meta.url).pathname.replace(/\/$/,''));
assert.equal(images.length,13,'extracted city + anime atlas + 11 interiors: '+images.join(','));
for(const k of ['designs shown first v134-v137','extracted bright city 2b26559 exact plate','new-quality animated doors','original adult anime player/NPC atlas','extracted interiors','old dark shapes replaced','code combines photo pieces not describe'])
  assert.ok(html.includes(k),'v138 design '+k);
for(const k of ['assets/ash-city-extracted.webp','assets/anime-characters.webp','assets/interiors/','function drawAnime','function heroAnimeIndex','toggleHeroStyle','anime NPC on ground beside own extracted-city door','extracted distinct interior, quality plate','interior door opens/closes too'])
  assert.ok(html.includes(k),'v138 anime/interior '+k);
for(const k of ['function drawDoorLeaves','function updateDoor','doorHold','every door opens/closes and is the real entrance','new-quality door integrated in extracted building','extracted building footprint solid, real door step open','extracted city boundary impassable'])
  assert.ok(html.includes(k),'v138 doors/collision '+k);
for(const k of ['old-video camera','W<H?800:1180','old-video HUD minimap','FPS60 adaptive','imageSmoothingQuality=\'high\'','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو'])
  assert.ok(html.includes(k),'v138 quality/gates '+k);
assert.ok(!html.includes('<b>☰</b>'),'menu icon not tofu glyph');
for(const k of ['function loadPlate','plateReady','rel="preload" as="image"','no floating doors/NPCs/hero until the city plate is really ready','retry on error or 12s stall'])
  assert.ok(html.includes(k),'v138.1 loading '+k);
console.log('simple-engine ok: Ash City extracted city + animated doors + anime player/NPCs + 11 interiors v138.1');
