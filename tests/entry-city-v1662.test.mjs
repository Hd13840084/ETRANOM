import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1662.json','utf8'));
const codes=['CITY-LOAD-STUCK','CITY-PROGRESS-STALE','WORLD_BLACK','HERO_INVISIBLE','BUILDINGS_MISSING','FPS_STALE','CITY-ENTRY-NOT-PAINTED','CITY-ENGINE-NOT-READY','CITY-FRAME-BLACK','BOOT-CITY-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1662')&&main.includes("BUILD='2026-12-28-etranom-v1662'")&&entry.includes("frame.src='godot-city/?v=1662'")&&sw.includes('etranom-assets-v1662'),'v1662 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all ten v1661 errors diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [!city.includes('caches.open')&&!city.includes('new Response(blob'),'city bundle never served as Cache Storage blob (wasm code cache kept)'],
 [sw.includes("endsWith('/godot-city/index.wasm')")&&sw.includes("endsWith('/godot-city/index.pck')"),'SW bypasses wasm/pck to HTTP cache + code cache'],
 [idx.includes("_plain1662?'reload':'no-store'")&&idx.includes("f.u==='godot-city/index.wasm'"),'whole-content download fetches bundle plain URL into HTTP cache, stores exact bytes'],
 [entry.includes('heartbeatAt&&Date.now()-heartbeatAt<5000')&&entry.includes('diagHide1634();return'),'live city hides stale diagnostic'],
 [idx.indexOf('preload-manifest-v1662')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [m.version==='v1662'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
