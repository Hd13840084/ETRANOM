import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1673.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-FPS-STALE','WORLD_BLACK','HERO_INVISIBLE','BUILDINGS_MISSING','FPS_STALE','CITY-SCREEN-DARK','CITY-ENTRY-NOT-PAINTED','CITY-READY-TIMEOUT','CITY-NOT-PAINTED','CITY-NOT-READY','CITY-FPS-DEMOTION','CITY-BOOT-NOT-READY','BOOT-CITY-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1673')&&main.includes("BUILD='2026-12-28-etranom-v1673'")&&entry.includes("frame.src='godot-city/?v=1673'")&&sw.includes('etranom-assets-v1673')&&city.includes("version:'v1673'"),'v1673 stamps'],
 [codes.every(c=>entry.includes(c)),'all fourteen codes with fix+where'],
 [entry.includes("setFrame1608('loading1654','visible','59','none');frame.style.opacity='0.01'"),'unproven frame 1% over bright previous city, never opaque black'],
 [entry.includes('Date.now()-cityEnterAt1644>15000'),'absolute 15s stable fallback, no recovery cycle'],
 [entry.includes('paintedMean>=0.03)ready=true')&&!entry.includes('paintedMean<0&&paintedAt&&startedAt1669'),'only real bright painted mean promotes'],
 [!entry.includes('ready=false;cityKick1647=false;window.__cityFpsStale1654'),'stale FPS never demotes latched bright city'],
 [entry.includes('var k=code;'),'red panel dedupes each fault once'],
 [idx.indexOf('preload-manifest-v1673')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [m.version==='v1673'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
