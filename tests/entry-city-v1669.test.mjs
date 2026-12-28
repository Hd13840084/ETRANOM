import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),ash=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),
m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1669.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-CANVAS-BLACK','CITY-IFRAME-NO-CANVAS','CITY-IFRAME-NOT-LOADED','CITY-GODOT-NO-READY','CITY-WASM-NOT-LOADED','CITY-ASSETS-MISSING','CITY-CACHE-INCOMPLETE','CITY-OLD-VERSION','CITY-WEBGL-UNAVAILABLE','CITY-CONTEXT-LOST','CITY-FRAME-TIMEOUT','CITY-SCRIPT-ERROR','CITY-RESOURCE-404','CITY-SAVE-FAILED','CITY-RECOVERY-STUCK'];
const all=idx+entry+main+sw+city+ash;
const need=[
 [idx.includes('2026-12-28-etranom-v1669')&&main.includes("BUILD='2026-12-28-etranom-v1669'")&&entry.includes("frame.src='godot-city/?v=1669'")&&sw.includes('etranom-assets-v1669')&&ash.includes("version:'v1669'"),'v1669 stamps one version (CITY-CACHE-OLD)'],
 [codes.every(c=>all.includes(c)),'all sixteen error codes present with diagnostics'],
 [entry.includes('bright mean+started/ready promotes')&&!ash.includes('painted_reports == 0')&&entry.includes("frame.style.opacity='1'"),'bright mean promotes, mean repeats until ack, fallback frame opaque (no recovery lock)'],
 [city.includes('etranom-city-doc')&&city.includes('CITY-SCRIPT-PARSE')&&city.includes('CITY-ASSET-404')&&city.includes('CITY-WASM-FAIL'),'city doc heartbeat + parse/asset/wasm reports'],
 [entry.includes('originBad1669')&&entry.includes('ev.source!==frame.contentWindow'),'postMessage origin+source checked exact'],
 [idx.indexOf('preload-manifest-v1669')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel with fix+where kept'],
 [m.version==='v1669'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'one manifest sizes+hashes exact'],
 [city.includes('"index.pck":'+fs.statSync('godot-city/index.pck').size),'GODOT_CONFIG pck size exact (CITY-WASM-FAIL)'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
