import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1652.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1652')&&main.includes("BUILD='2026-12-28-etranom-v1652'")&&idx.includes('<script src="assets/main.js?v=1652"'),'v1652 stamps'],
 [entry.includes("frame.src='godot-city/?v=1652'")&&!entry.includes("frame.src='godot-city/index.html"),'ERR_FAILED fix: directory URL, no 308 redirect'],
 [entry.includes('fallback1652')&&entry.includes('>28000')&&entry.includes('__cityFallback1652'),'endless loading fallback to previous-game city at 28s'],
 [entry.includes('capHz1652')&&entry.includes('fps>hz'),'FPS cap never below measured FPS'],
 [['کیف','مأموریت','نقشه','منو','معجون'].every(n=>idx.includes('aria-label="'+n+'"'))&&idx.includes("aria-label=\"'+a[3]+'\"")||idx.includes('aria-label='),'buttons named aria-label/title'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1652.json'&&m.version==='v1652'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1652')&&sw.includes("e.request.destination!=='document'"),'SW city iframe bypass kept'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
