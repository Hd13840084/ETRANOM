import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),shell=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1649.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1649')&&main.includes("BUILD='2026-12-28-etranom-v1649'"),'v1649 stamps'],
 [!idx.includes('assets/main.js?v=1645')&&idx.includes('<script src="assets/main.js?v=1649"'),'main script current version, never stale immutable v1645'],
 [idx.includes('cityFirst1649')&&idx.includes('await cityFirst1649();')&&idx.includes('__cityPainted1644'),'module loader yields network/CPU to city until painted (CITY-LOAD-STUCK 0% root)'],
 [e.includes('__cityLoadStart1649')&&e.includes("frame.fetchPriority='high'")&&e.includes("frame.src='godot-city/?v=1649'"),'city frame eager high priority'],
 [shell.includes('visibility: visible;')&&shell.includes('<progress id="status-progress" value="0" max="100">')&&!shell.includes('background-color: black;'),'city loading shell visible from first paint, never black 0%'],
 [e.includes(':not(#cityDiag1634)')&&e.includes('CITY-LOAD-STUCK')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept and visible'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1649'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1649.json'&&m.version==='v1649'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
