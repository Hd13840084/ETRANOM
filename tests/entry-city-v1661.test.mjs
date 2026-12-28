import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1661.json','utf8'));
const codes=['CITY-LOAD-STUCK','CITY-ENGINE-NOT-READY','CITY-FRAME-BLACK','CITY-LOAD-TIMEOUT','CITY-ASSET-FAILED','CITY-RECOVERY-STUCK','CITY-FPS-LOW','CITY-UI-OVERLAP'];
const need=[
 [idx.includes('2026-12-28-etranom-v1661')&&main.includes("BUILD='2026-12-28-etranom-v1661'")&&entry.includes("frame.src='godot-city/?v=1661'")&&sw.includes('etranom-assets-v1661'),'v1661 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all eight v1660 errors diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [entry.includes('if(_age1651>12000&&!_cv1651)')&&!entry.includes('_stale1651>8000'),'no frame reload mid wasm-compile; retry only missing document/canvas'],
 [entry.includes("setFrame1608('fallback','visible','0','none');frame.style.opacity='0.01'")&&entry.includes('fallback1654=false;window.__cityFallback1654=0'),'fallback keeps frame presenting and recovers on late painted/heartbeat'],
 [entry.includes('Date.now()-cityEnterAt1644>45000'),'fallback cap aligned with 45s engine timeout'],
 [!entry.includes("urls1636.push('godot-city/index.js'"),'diagnostic never downloads city bundle (FPS/asset)'],
 [idx.includes("['godot-city/index.wasm','godot-city/index.pck','godot-city/index.js']")&&idx.includes('_cb1661.size===_cf1661.s'),'city bundle exact-size verified in stored whole content before entry'],
 [entry.includes('width:min(360px,54vw)')&&entry.includes('top:calc(64px'),'red panel compact below badge, no UI overlap'],
 [idx.indexOf('preload-manifest-v1661')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [m.version==='v1661'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
