import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1674.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-NO-LIGHT-REPORT','CITY-PREVIOUS-VIEW','CITY-NO-CANVAS','CITY-BLACK-CANVAS','CITY-NO-FRAME','CITY-LOW-FPS','CITY-NO-HERO','CITY-NO-BUILDINGS','CITY-NO-CLOCK','CITY-NO-LIVING-WORLD','CITY-RECOVERY-STUCK','CITY-LOAD-NOT-COMPLETE'];
const need=[
 [idx.includes('2026-12-28-etranom-v1674')&&main.includes("BUILD='2026-12-28-etranom-v1674'")&&entry.includes("frame.src='godot-city/?v=1674'")&&sw.includes('etranom-assets-v1674')&&city.includes("version:'v1674'")&&gd.includes('"version": "v1674"'),'v1674 stamps incl fresh pck source'],
 [codes.every(c=>entry.includes(c)),'all thirteen codes with fix+where'],
 [entry.includes("setFrame1608('loading1674','visible','59','none');frame.style.opacity='1'"),'loading frame opaque visible, never 1% throttled'],
 [entry.includes("setFrame1608('fallback1674','visible','-1','none');frame.style.opacity='1'"),'fallback frame opaque behind previous city, recovery can paint'],
 [entry.includes('Date.now()-cityEnterAt1644>40000'),'40s compile deadline, no 15s recovery trap'],
 [entry.includes('proof1669.entities>0&&proof1669.hour>=0')&&entry.includes('paintedMean>=0.03'),'hero/buildings/lights/clock/living proof + bright mean'],
 [idx.indexOf('preload-manifest-v1674')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [city.includes('id="canvas"')&&city.includes('engine.startGame'),'city canvas + engine present'],
 [m.version==='v1674'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
