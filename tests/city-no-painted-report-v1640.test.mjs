import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1640.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1640')&&main.includes("BUILD='2026-12-28-etranom-v1640'"),'v1640 stamps'],
 [e.includes('godotFirstMsgAt')&&e.includes('Date.now()-godotFirstMsgAt>3000'),'gate keys on FIRST ready time latched once'],
 [!e.includes('Date.now()-godotMsgAt>3000'),'v1639 never-opening gate removed (ready repeats every 2s)'],
 [e.includes('paintedAt&&paintedMean<0'),'painted mean<0 (drawn, readback unavailable) + heartbeat shows city'],
 [e.includes('paintedMean>=0&&paintedMean<0.03'),'real black frame still blocks/reloads'],
 [e.includes('CITY-PAINTED-READBACK-UNAVAILABLE')&&e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [e.includes("frame.src='godot-city/?v=1640'"),'current Ash City bundle'],
 [idx.includes('very-old entry restored'),'very-old game entry kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1640.json'&&m.version==='v1640'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'one manifest cleanup kept, files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
 [gd.includes('await RenderingServer.frame_post_draw')&&gd.includes('etranom-godot-painted'),'godot painted report kept'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
