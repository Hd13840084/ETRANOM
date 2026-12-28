import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1639.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1639')&&main.includes("BUILD='2026-12-28-etranom-v1639'"),'v1639 stamps'],
 [gd.includes('await RenderingServer.frame_post_draw')&&gd.includes('ALWAYS send the report')&&gd.includes("version:'v1639'"),'painted report always sent after drawn frame'],
 [gd.indexOf("etranom-godot-painted")>gd.indexOf("painted_pending = false"),'painted postMessage unconditional after readback attempt'],
 [e.includes('godotMsgAt')&&e.includes('heartbeatAt')&&e.includes('CITY-NO-PAINTED-REPORT'),'ready+heartbeat shows city, gate cannot trap black'],
 [e.includes('paintedMean>=0&&paintedMean<0.03'),'black retry only on real black report'],
 [e.includes("frame.src='godot-city/?v=1639'")&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'current Ash City + exact red diagnostic kept'],
 [idx.includes('very-old entry restored'),'very-old game entry kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1639.json'&&m.version==='v1639'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'one manifest cleanup kept, files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
