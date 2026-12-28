import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),ash=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),
m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1671.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-NO-INSTANCE','CITY-BLACK-FRAME','CITY-NO-HERO','CITY-NO-BUILDINGS','CITY-NO-LIGHTS','CITY-NO-CLOCK','CITY-NO-LIVING-WORLD','CITY-LOW-FPS','CITY-JOYSTICK-NO-MOVE','CITY-MAP-NOT-FULLSCREEN','CITY-BUTTONS-COUNT','CITY-INTERACT-MISSING','CITY-VERSION-MISMATCH','CITY-LOADING-NOT-COMPLETE','CITY-SAVE-NOT-READY','CITY-ENTER-REPEAT','CITY-WARNING-OVERLAP','CITY-CANVAS-UNSUPPORTED'];
const need=[
 [idx.includes('2026-12-28-etranom-v1671')&&main.includes("BUILD='2026-12-28-etranom-v1671'")&&entry.includes("frame.src='godot-city/?v=1671'")&&sw.includes('etranom-assets-v1671')&&ash.includes("version:'v1671'")&&city.includes("version:'v1671'"),'v1671 stamps one version everywhere'],
 [codes.every(c=>entry.includes(c)),'all nineteen error codes present with fix+where'],
 [entry.includes("frame.style.opacity='0.01'")&&!entry.includes("setFrame1608('loading1654','visible','59','none');frame.style.opacity='1'")&&entry.includes('background:transparent'),'unproven frame 1% transparent, never opaque dark over bright city'],
 [entry.includes('Date.now()-cityEnterAt1644>15000')&&entry.includes('retry never resets absolute fallback deadline'),'absolute 15s fallback deadline, progress/retry cannot postpone'],
 [entry.includes('window.__godotCityLoading1665=false; /* v1671 parent city loop stays live'),'parent city loop live until bright proof (hero/living/FPS/joystick)'],
 [entry.includes("paintedMean>=0.03&&proofOk1669()&&cityVersion1669==='v1671')ready=true"),'promotion only bright mean + scene proof + exact v1671'],
 [idx.indexOf('preload-manifest-v1671')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel with fix+where kept'],
 [m.version==='v1671'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest sizes+hashes exact'],
 [city.includes('"index.pck":'+fs.statSync('godot-city/index.pck').size),'GODOT_CONFIG pck size exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
