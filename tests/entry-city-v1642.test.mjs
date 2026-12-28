import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1642.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1642')&&main.includes("BUILD='2026-12-28-etranom-v1642'"),'v1642 stamps'],
 [e.includes("setFrame1608('city','visible','60','auto')"),'city frame shown immediately'],
 [idx.includes('__cityAlive1642')&&idx.includes("startsWith('godot-city/')"),'city first: fresh download waits for city alive, city files last'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1642'),'city bundle bypasses stored map'],
 [e.includes('fbLoop1642')&&e.includes('FPS numeric always'),'FPS numeric fallback in city'],
 [e.includes('fpsFresh1642')&&e.includes('diagSince1634<8000'),'exact red banner at 8s, heartbeat alone cannot hide'],
 [e.includes('__cityFrameReload1642')&&e.includes('18000'),'stalled city frame reloads once fresh'],
 [e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [e.includes("frame.src='godot-city/?v=1642'"),'current Ash City bundle'],
 [idx.includes('very-old entry restored'),'very-old game entry kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1642.json'&&m.version==='v1642'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'one manifest cleanup kept, files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
