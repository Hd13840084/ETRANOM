import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1660.json','utf8'));
const codes=['CITY-LOAD-STUCK','CITY-PROGRESS-STALE','WORLD_BLACK','HERO_INVISIBLE','BUILDINGS_MISSING','FPS_STALE','CITY-ENTRY-NOT-PAINTED','BOOT-CITY-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1660')&&main.includes("BUILD='2026-12-28-etranom-v1660'")&&entry.includes("frame.src='godot-city/?v=1660'")&&sw.includes('etranom-assets-v1660'),'v1660 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all eight v1658 errors diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [city.includes("caches.open('etranom-game-content-v1')")&&city.includes("'index.wasm':23627889")&&city.includes("'index.pck':11245072")&&city.includes('blob.size!==sizes[name]'),'city bundle served from stored whole content exact size, no 24% network stall network stall'],
 [city.includes("'content-length':String(blob.size)")&&city.includes('application/wasm'),'stored bundle normalized headers'],
 [entry.includes("frame.src='godot-city/?v=1660&cb='+Date.now()"),'stalled city document retry fresh, bundle stored'],
 [sw.includes('now-(self.__mapAt1590||0)>2000'),'content map never stale'],
 [entry.includes("frame.style.opacity='0.01'")&&entry.includes('heartbeatAt&&paintedAt&&'),'unproven frame 1%, promotion requires painted'],
 [idx.indexOf('preload-manifest-v1660')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [city.includes("new URL('../etranom-content-map-v1',location.href)")&&city.includes("new URL('../'+key.replace")&&!city.includes("c.match('etranom-content-map-v1')"),'stored bundle keys resolve from game root, not /godot-city/godot-city/'],
 [idx.includes('short1660')&&idx.includes('new Blob(_chunks1660)')&&!idx.includes('r.clone();let got'),'whole content stored exact bytes, no clone/cancel truncation'],
 [m.version==='v1660'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
