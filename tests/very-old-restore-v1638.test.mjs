import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1638.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1638')&&main.includes("BUILD='2026-12-28-etranom-v1638'"),'v1638 stamps'],
 [idx.includes('very-old entry restored')&&!idx.includes('whole download first'),'old immediate login, download never gates entry'],
 [main.includes('no unified-download wait before entry')&&!main.includes('while(!window.__unifiedLoad1530'),'old immediate entry in main'],
 [!main.includes('_gateWait1527'),'complete-frame entry gate removed'],
 [e.includes('ack only after painted-bright')&&e.includes('__godotReadyAck1605=true'),'city ack only after bright frame'],
 [e.includes("frame.src='godot-city/?v=1638'")&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'current Ash City + exact red diagnostic kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'current city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1638.json'&&m.version==='v1638'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'one manifest, files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
