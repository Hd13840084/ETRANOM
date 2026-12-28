import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1643.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1643')&&main.includes("BUILD='2026-12-28-etranom-v1643'"),'v1643 stamps'],
 [!e.includes("ensure(); /* v1641 preload")&&e.includes('do NOT create/start city at first paint'),'city not started occluded behind boot/auth'],
 [e.includes('if(window.__authReady1098||window.__entered1272)ensure()'),'city preloads only auth-ready/entered like bright v1611'],
 [e.includes("setFrame1608('loading','visible','59','none')")&&e.includes("setFrame1608('city','visible','60','auto')"),'visible loading frame, painted-bright promotes city'],
 [e.includes('engine-alive-no-painted-bright-8s')&&e.includes('paintedMean<0.03'),'alive-but-black frame reloads once visible'],
 [!e.includes('fpsFresh1643')&&e.includes('only painted-bright proves display'),'fresh FPS cannot hide exact red banner'],
 [e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [!gd.includes('await RenderingServer.frame_post_draw')&&gd.includes('synchronous painted-frame proof'),'no stuck frame_post_draw await'],
 [gd.includes("version:'v1643'")&&e.includes("frame.src='godot-city/?v=1643'"),'current Ash City bundle'],
 [idx.includes('very-old entry restored')&&e.includes('fbLoop1643'),'very-old entry + numeric FPS kept'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1643'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1643.json'&&m.version==='v1643'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
