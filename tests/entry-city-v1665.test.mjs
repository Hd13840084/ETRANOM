import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1665.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-FPS-STALE','CITY-READY-TIMEOUT','CITY-NOT-PAINTED','CITY-NOT-READY','CITY-FPS-DEMOTION','CITY-SCREEN-DARK','CITY-HUD-OVER-BLACK','CITY-ENTRY-NOT-PAINTED','CITY-FRAME-BLACK','CITY-BOOT-NOT-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1665')&&main.includes("BUILD='2026-12-28-etranom-v1665'")&&entry.includes("frame.src='godot-city/?v=1665'")&&sw.includes('etranom-assets-v1665'),'v1665 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all eleven v1664 error codes diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [!entry.includes('recovery1665')&&!entry.includes('blackfull1665')&&entry.includes('NO recovery reload cycle'),'no loading/recovery cycle'],
 [entry.includes('one fast stable fallback'),'fast stable bright fallback'],
 [idx.indexOf('preload-manifest-v1665')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [m.version==='v1665'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
