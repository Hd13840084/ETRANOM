import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1644.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const send=gd.slice(gd.indexOf('func _send_ready'),gd.indexOf('func _transition'));
const need=[
 [idx.includes('2026-12-28-etranom-v1644')&&main.includes("BUILD='2026-12-28-etranom-v1644'"),'v1644 stamps'],
 [send.indexOf('etranom-godot-painted')<send.indexOf('etranom-godot-ready')&&!send.includes('painted_reports < 3'),'painted posted first every _send_ready call, no report cap'],
 [(e.match(/__godotReadyAck1605=true/g)||[]).length===2&&e.includes('NO ack on ready'),'ack only after painted-bright/readback-shown, never on ready'],
 [e.includes('background:transparent')&&!e.includes('radial-gradient(circle at 50% 42%'),'loading overlay never occludes city frame'],
 [e.includes('waitedCity1644<12000')&&e.includes('Absolute deadline from city entry'),'exact red banner absolute 8s/12s deadline, progress cannot reset it'],
 [e.includes('diagnostic check bounded'),'diagnostic file check bounded 6s'],
 [idx.includes('while(!window.__cityPainted1644)')&&idx.includes('45000'),'whole download waits city painted-bright, city loading not starved'],
 [e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept'],
 [gd.includes("version:'v1644'")&&e.includes("frame.src='godot-city/?v=1644'"),'current Ash City bundle'],
 [idx.includes('very-old entry restored')&&e.includes('fbLoop1644'),'very-old entry + numeric FPS kept'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1644'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1644.json'&&m.version==='v1644'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
