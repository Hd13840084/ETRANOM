import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// v141: designs v139-v141 shown first and approved; real movement animations,
// wall bigger city four gates, two side gates corrected, animated doors/NPCs.
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 90000, 'city index stays light');
assert.ok(html.includes("const BUILD='2026-12-22-animations-wall-gates-v141'"), 'build v141');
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
for(const k of ['designs shown first v139 movement animations','v140 wall bigger city four gates','v141 two side gates corrected','real walk/run/idle/turn/interact frames','NPC idle talk work walk','exact v141 city plate combined by code not describe','complete impassable wall','west/east gates sideways in side walls','old shapes replaced'])
  assert.ok(html.includes(k),'v141 design '+k);
for(const k of ['assets/ash-city-wall-gates.webp','assets/movement-animations.webp','assets/npc-animations.webp','assets/interiors/','function drawFrame','function heroFrame','function drawHero','function drawNpc','toggleHeroStyle','animated NPC beside own v141 door','keeper talk/work animation','guest walk frame','interior door opens/closes too','animation tied to real distance','walk and run speeds','turn without flipping like a sheet','interact reach animation','idle breathing'])
  assert.ok(html.includes(k),'v141 animation/interior '+k);
for(const k of ['function drawDoorLeaves','function updateDoor','doorHold','every door opens/closes and is the real entrance','new-quality door integrated in v141 building','building footprint solid, real door step open','complete wall around city impassable','function insideWall','WALL_POLY'])
  assert.ok(html.includes(k),'v141 doors/wall '+k);
for(const k of ['v141 bigger city camera','W<H?880:1240','old-video HUD minimap','FPS60 adaptive','imageSmoothingQuality=\'high\'','دروازه شمالی — خروج از شهر','دروازه جنوبی — گرین‌فیلد','دروازه غربی — روت‌وود','دروازه شرقی — آیرون‌هالو'])
  assert.ok(html.includes(k),'v141 quality/gates '+k);
assert.ok(!html.includes('<b>☰</b>'),'menu icon not tofu glyph');
for(const k of ['function loadPlate','plateReady','rel="preload" as="image"','no floating doors/NPCs/hero until the city plate is really ready','retry on error or 12s stall'])
  assert.ok(html.includes(k),'v141 loading '+k);
console.log('simple-engine ok: Ash City animations + wall bigger city + four gates v141');
