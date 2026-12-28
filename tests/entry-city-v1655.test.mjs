import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1655.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-ASSET-UNREACHABLE','CITY-CANVAS-ZERO-SIZE','CITY-SCENE-NOT-PAINTING','CITY-WEBGL-UNAVAILABLE','CITY-FRAME-TOO-DARK','CITY-ENGINE-TIMEOUT','CITY-UNKNOWN-FAILURE'];
const need=[
 [idx.includes('2026-12-28-etranom-v1655')&&main.includes("BUILD='2026-12-28-etranom-v1655'")&&entry.includes("frame.src='godot-city/?v=1655'"),'v1655 stamps'],
 [idx.indexOf('preload-manifest-v1655')<idx.indexOf('const texts=new Array')&&!idx.includes('<link rel="preload" as="script" href="assets/main.js')&&idx.includes('z-index:300')&&idx.includes('store-verify-1655')&&main.includes('while(!window.__wholeContentReady1654)'),'whole download/load/store first, then entry'],
 [codes.every(c=>entry.includes(c)||city.includes(c)),'eight exact error codes'],
 [entry.includes('ack ONLY in painted listener')&&entry.includes('mean=-1 never overwrites bright'),'no-painted ack root fixed'],
 [['godot-city/index.png','godot-city/index.icon.png','godot-city/index.apple-touch-icon.png','godot-city/index.audio.worklet.js','godot-city/index.audio.position.worklet.js'].every(u=>m.files.some(f=>f.u===u)),'city assets in whole download'],
 [city.includes('width: 100vw')&&city.includes('CITY-WEBGL-UNAVAILABLE')&&city.includes('CITY-ENGINE-TIMEOUT'),'canvas/webgl/timeout'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic kept'],
 [m.version==='v1655'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1655'),'SW v1655'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
