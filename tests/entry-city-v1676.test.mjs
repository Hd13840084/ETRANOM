import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1676.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1676')&&main.includes("BUILD='2026-12-28-etranom-v1676'")&&entry.includes("frame.src='godot-city/?v=1676'")&&sw.includes('etranom-assets-v1676')&&city.includes("version:'v1676'")&&gd.includes('"v1676"'),'v1676 stamps incl fresh pck script'],
 [entry.includes('window.__godotCityLoading1665=!ready'),'parent loop sleeps while opaque city loads, live in fallback'],
 [main.includes('__frameFaultStack1511')&&main.includes('__frameFaultPainted1676'),'frame fault stack captured, recovery painted once'],
 [entry.includes('CITY-PARENT-FRAME-FAULT')&&entry.includes('parentFrameFault'),'red panel exact parent frame fault'],
 [gd.includes('ready_timer := 1.99'),'first painted/ready proof first frame'],
 [entry.includes('proofOk1669()')&&entry.includes('!(paintedMean>=0&&paintedMean<0.03)'),'scene proof promotes, real black blocks'],
 [idx.indexOf('preload-manifest-v1676')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content first, then entry'],
 [entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [m.version==='v1676'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
