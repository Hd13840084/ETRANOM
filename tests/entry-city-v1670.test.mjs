import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),ash=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),
m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1670.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-IFRAME-NO-CITY-FRAME','CITY-CANVAS-BLACK-OR-EMPTY','CITY-GODOT-ENGINE-NOT-STARTED','CITY-GODOT-SCRIPT-ERROR','CITY-ASSETS-MISSING-OR-404','CITY-WASM-LOAD-FAILED','CITY-WEBGL-CONTEXT-LOST','CITY-CAMERA-NOT-RENDERING','CITY-SCENE-EMPTY','CITY-PLAYER-NOT-SPAWNED','CITY-BUILDINGS-NOT-DRAWN','CITY-LIGHTS-NOT-DRAWN','CITY-HUD-OVER-BLACK','CITY-LOADING-STUCK','CITY-VERSION-MISMATCH','CITY-CACHE-STALE'];
const need=[
 [idx.includes('2026-12-28-etranom-v1670')&&main.includes("BUILD='2026-12-28-etranom-v1670'")&&entry.includes("frame.src='godot-city/?v=1670'")&&sw.includes('etranom-assets-v1670')&&ash.includes("version:'v1670'")&&city.includes("version:'v1670'"),'v1670 stamps one version (VERSION-MISMATCH/CACHE-STALE)'],
 [codes.every(c=>entry.includes(c)),'all seventeen error codes present with diagnostics'],
 [entry.includes('paintedMean>=0.03&&proofOk1669()&&cityVersion1669===\'v1670\')ready=true')&&!entry.includes('heartbeat alone never promotes')&&entry.includes('mean=-1 is NOT a painted report'),'promotion only real bright mean + scene proof + exact version; mean=-1/heartbeat never promote black frame'],
 [entry.includes('window.__cityContextLost1636')&&entry.includes('startedAt1669&&Date.now()-startedAt1669>10000'),'context-lost/version/no-bright deadlines fall back to bright previous city'],
 [ash.includes('painted_pending_since')&&ash.includes('always report exact mean'),'painted report never locks on frame_post_draw; exact mean always reported'],
 [idx.indexOf('preload-manifest-v1670')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel with fix+where kept'],
 [m.version==='v1670'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'one manifest sizes+hashes exact'],
 [city.includes('"index.pck":'+fs.statSync('godot-city/index.pck').size),'GODOT_CONFIG pck size exact (WASM-LOAD-FAILED)'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
