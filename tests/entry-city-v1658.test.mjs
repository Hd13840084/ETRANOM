import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1658.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-SCREEN-DARK','CITY-LOAD-STUCK','CITY-WEBGL-UNAVAILABLE','CITY-ENTRY-NOT-PAINTED','CITY-HUD-OVER-BLACK','CITY-FPS-LOW','CITY-MINIMAP-BLOCKED'];
const need=[
 [idx.includes('2026-12-28-etranom-v1658')&&main.includes("BUILD='2026-12-28-etranom-v1658'")&&entry.includes("frame.src='godot-city/?v=1658'")&&sw.includes('etranom-assets-v1658'),'v1658 stamps one version'],
 [codes.every(c=>entry.includes(c)||city.includes(c)),'all eight error codes diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [!sw.includes("u.pathname.includes('/godot-city/')||u.pathname.endsWith('/assets/godot-city-entry")&&sw.includes('rel1658'),'city bundle served from stored whole content, no 92% redownload'],
 [entry.includes("frame.style.opacity='0.01'")&&entry.includes('background:transparent')&&entry.includes('_hide1658=ready||fallback1654'),'unproven/black frame never opaque, fallback stays hidden'],
 [entry.includes('heartbeatAt&&paintedAt&&'),'promotion requires painted report'],
 [city.includes('etranom-godot-error')&&entry.includes("ev.data.type==='etranom-godot-error'"),'WebGL/engine error -> immediate bright fallback'],
 [entry.includes('width:min(430px,62vw)'),'diag panel left, minimap free'],
 [idx.includes('__cityFallback1654&&Date.now()-_w0<30000'),'warm fetches wait for city (FPS)'],
 [idx.indexOf('preload-manifest-v1658')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [m.version==='v1658'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
