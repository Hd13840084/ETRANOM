import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1653.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1653')&&main.includes("BUILD='2026-12-28-etranom-v1653'")&&idx.includes('<script src="assets/main.js?v=1653"'),'v1653 stamps'],
 [entry.includes("frame.src='godot-city/?v=1653'")&&entry.includes("opacity:0.01")&&entry.includes("frame.style.opacity='0.01'"),'WORLD_BLACK unproven frame presents at 1% over bright parent city'],
 [entry.includes('loading1653')&&entry.includes("document.body.classList.remove('godotCity1569');window.__godotCityShown1569=false")&&!entry.includes('if(!ready&&readyAt){ready=true'),'HERO_INVISIBLE/BUILDINGS_MISSING parent city/hero/buildings live until bright proof'],
 [entry.includes('paintedMean>=0.03')&&entry.includes('ack only bright')&&!entry.includes('paintedMean>=0.03||paintedMean<0'),'bright-only promotion and ack'],
 [entry.includes('__cityFpsStale1653')&&entry.includes('Date.now()-window.__cityFps1598.at>3000'),'FPS_STALE demotes to parent loop after 3s'],
 [entry.includes("issue1650('WORLD_BLACK'")&&entry.includes("issue1650('HERO_INVISIBLE'")&&entry.includes("issue1650('BUILDINGS_MISSING'")&&entry.includes("issue1650('FPS_STALE'"),'all four exact errors in red diagnostic'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:')&&entry.includes('max-height:30vh'),'all-errors red diagnostic kept compact'],
 [!entry.includes("_ses1651=localStorage.getItem"),'no occluded saved-session preload'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1653.json'&&m.version==='v1653'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1653')&&sw.includes("e.request.destination!=='document'"),'SW city iframe bypass kept'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
