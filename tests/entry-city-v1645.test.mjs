import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1645.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1645')&&main.includes("BUILD='2026-12-28-etranom-v1645'"),'v1645 stamps'],
 [!e.includes('frameReloaded1644=true')&&!e.includes("frame.src='godot-city/?v=1645&cb='"),'watchdog never reloads live city frame (v1644 bright-then-88% root)'],
 [e.includes('if(!ready&&readyAt){ready=true;window.__cityPainted1644=Date.now()'),'engine ready shows city, painted readback never gates'],
 [e.includes('diagShown1634=false;diagChecking1634=false} /* v1645'),'banner re-arms after bright/recovery'],
 [e.includes('fresh1645')&&e.includes('CITY-HEARTBEAT-STALE'),'stale heartbeat banners with exact code'],
 [e.includes('__cityDiagClosed1645')&&e.includes('<30000'),'banner close cooldown, never permanent suppression'],
 [e.includes('CITY-LOAD-STUCK')&&e.includes('CITY-BLACK-FRAME')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [e.includes("frame.src='godot-city/?v=1645'")&&e.includes('background:transparent'),'current city visible, overlay never occludes'],
 [idx.includes('while(!window.__cityPainted1644)')&&idx.includes('45000'),'whole download waits city shown, not starving load'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1645'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1645.json'&&m.version==='v1645'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
