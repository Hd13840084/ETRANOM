import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1646.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1646')&&main.includes("BUILD='2026-12-28-etranom-v1646'"),'v1646 stamps'],
 [e.includes(':not(#cityDiag1634)')&&e.includes("setProperty('display','block','important')"),'red diagnostic banner excluded from city layer-hide rule and shown important (v1645 no-banner root)'],
 [!idx.includes('setTimeout(r,45000)')&&idx.includes("scene!=='city')break"),'whole download never released onto still-loading city at 45s (v1645 87% root)'],
 [e.includes('if(readyAt||progressPct>=98)urls1636.push'),'diagnostic does not fetch 34MB bundle while city loading'],
 [!e.includes('frameReloaded1644=true')&&!e.includes("frame.src='godot-city/?v=1646&cb='"),'watchdog never reloads live city frame'],
 [e.includes('if(!ready&&readyAt){ready=true;window.__cityPainted1644=Date.now()'),'engine ready shows city, painted readback never gates'],
 [e.includes('CITY-LOAD-STUCK')&&e.includes('CITY-BLACK-FRAME')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [e.includes("frame.src='godot-city/?v=1646'")&&e.includes('background:transparent'),'current city visible, overlay never occludes'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1646'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1646.json'&&m.version==='v1646'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
