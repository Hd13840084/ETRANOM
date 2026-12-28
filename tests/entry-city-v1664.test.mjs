import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1664.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-FPS-STALE','WORLD_BLACK','HERO_INVISIBLE','BUILDINGS_MISSING','FPS_STALE','CITY-SCREEN-DARK','CITY-HUD-OVER-BLACK','CITY-ENTRY-NOT-PAINTED','CITY-FRAME-BLACK','BOOT-CITY-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1664')&&main.includes("BUILD='2026-12-28-etranom-v1664'")&&entry.includes("frame.src='godot-city/?v=1664'")&&sw.includes('etranom-assets-v1664'),'v1664 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all eleven v1663 error codes diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [entry.includes('blackFullRetries1664')&&entry.includes('Date.now()-fullAt>10000'),'black-at-100 visible retry + fast fallback, no 120s black trap'],
 [entry.includes("setFrame1608('fallback','visible','0','none');frame.style.opacity='0.01'"),'fallback previous bright city visible, black frame demoted'],
 [city.includes('etranom-godot-started')&&entry.includes('etranom-godot-started')&&city.includes('engine did not start in 30s'),'engine-started signal + 30s engine timeout'],
 [idx.indexOf('preload-manifest-v1664')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [entry.includes('loading frame fully visible'),'city loading frame fully visible'],
 [m.version==='v1664'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
