import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),hd=fs.readFileSync('_headers','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1641.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1641')&&main.includes("BUILD='2026-12-28-etranom-v1641'"),'v1641 stamps'],
 [e.includes("setFrame1608('city','visible','60','auto')")&&!e.includes("setFrame1608('behind'")&&!e.includes("setFrame1608('loading'"),'city frame shown immediately, no overlay/behind black trap'],
 [e.includes('ensure(); /* v1641 preload city engine from first paint'),'city preloads from first paint'],
 [e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [!sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1641'),'city served from stored content, no 34MB re-download'],
 [hd.includes('/godot-city/*')&&!hd.split('/godot-city/*')[1].includes('no-store'),'city bundle revalidates, not no-store'],
 [e.includes("frame.src='godot-city/?v=1641'"),'current Ash City bundle'],
 [idx.includes('very-old entry restored'),'very-old game entry kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1641.json'&&m.version==='v1641'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'one manifest cleanup kept, files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
