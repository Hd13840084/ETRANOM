import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1651.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1651')&&main.includes("BUILD='2026-12-28-etranom-v1651'")&&idx.includes('<script src="assets/main.js?v=1651"'),'v1651 stamps, main current'],
 [sw.includes("e.request.destination!=='document'")&&sw.includes('etranom-assets-v1651'),'SW: city iframe navigation bypasses SW, only top document fresh'],
 [sw.includes("e.request.cache==='force-cache'")&&sw.includes("godot-city-entry-v1569.js'))return"),'SW: module force-cache + city entry bypass Cache Storage queue'],
 [entry.includes("frame.src='godot-city/index.html?v=1651'"),'direct city document, relative path kept'],
 [entry.includes('_ses1651')&&entry.includes('ensure();}catch(e){}'),'saved-session city frame starts at entry-script load'],
 [entry.includes('frameRetries1651<2')&&entry.includes('!readyAt&&!heartbeatAt&&!paintedAt')&&entry.includes('cb='+''),'safe retry only for frame that never produced anything'],
 [idx.includes("phase='waiting-city'")&&idx.includes('>25000')&&idx.includes('_total<=8388608'),'preload circle broken: small fresh now, 25s cap'],
 [idx.includes('window.__cityPainted1644?12:2'),'preload 12 workers painted / 2 gentle while city loads'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:')&&entry.includes('window.__allErrors1650'),'all-errors red diagnostic with fix + fix-where kept'],
 [['CITY-LOAD-STUCK','CITY-CANVAS-MISSING','CITY-PROGRESS-STALE','PRELOAD-INCOMPLETE'].every(c=>entry.includes(c)),'four v1650 errors still diagnosed'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1651.json'&&m.version==='v1651'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
