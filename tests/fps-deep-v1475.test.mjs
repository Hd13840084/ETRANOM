import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const mapRoot=fs.readFileSync(new URL('../assets/map-root-v820.js',import.meta.url),'utf8');
const anim=fs.readFileSync(new URL('../assets/anim-skill-item-v1429.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1475'"),'build v1475');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
assert(index.includes('content="2026-12-27-etranom-v1475"'),'meta v1475');
assert.equal((index.match(/assets\/main\.js\?v=1475/g)||[]).length,2,'preload+script main v1475');
for(const m of ['danger-separate-v1161','map-root-v820','anim-skill-item-v1429'])
  assert(index.includes(`assets/${m}.js?v=1475`),m+' cache-busted v1475');
// NPC body+head composed once, single drawImage per frame, no per-frame clip in drawNpc1370
assert(danger.includes('__npcComp1475'),'npc composed sprite cache');
const npcFn=danger.slice(danger.indexOf('function drawNpc1370'),danger.indexOf('function matureVariant1296'));
assert.equal((npcFn.match(/x\.drawImage/g)||[]).length,1,'npc one drawImage per frame');
assert(!npcFn.includes('x.clip()'),'npc no per-frame clip');
// fountain sprite cycle, no vector sparkle loop per frame
assert(main.includes('_fountainSprites1475'),'fountain sprite cycle');
const fFn=main.slice(main.indexOf('function drawFountain'),main.indexOf('function drawFrame('));
assert(fFn.includes('Math.floor(T*10)%12'),'fountain animated cycle');
// state-write guards
assert(main.includes('if(x.shadowBlur)x.shadowBlur=0'),'safeEnt shadow guard');
assert(anim.includes("x.filter!=='none'"),'hero filter guard');
// canvas memory bounds
assert(mapRoot.includes('drawGround._map1042.size>2'),'ground cache bounded 2');
assert(mapRoot.includes('pieceCache.size>48'),'piece cache bounded');
assert(mapRoot.includes('90000+i*30000'),'settlement warm late');
assert(main.includes("s.indexOf('houses')<0"),'houses atlas never background-warmed');
// HUD/fullscreen/item1 preserved
assert(index.includes('portrait-body-hud-v1440.js?v=1474'),'hud module preserved');
console.log('fps-deep-v1475 PASS');
