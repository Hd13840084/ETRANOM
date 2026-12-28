import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1647.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1647')&&main.includes("BUILD='2026-12-28-etranom-v1647'"),'v1647 stamps'],
 [gd.includes('painted_sent1647 > 0')&&gd.includes('painted_sent1647 += 1'),'ack before first painted report never stops _send_ready (CITY-NO-PAINTED-REPORT root)'],
 [!e.includes("ready=true;window.__cityPainted1644=Date.now();try{if(frame&&frame.contentWindow)frame.contentWindow.__godotReadyAck1605")&&e.includes('ack only after a painted report actually arrived'),'parent acks only on painted report, never on inferred ready'],
 [!e.includes('if(window.__authReady1098||window.__entered1272)ensure();'),'no occluded preload: city frame created only visible in city'],
 [e.includes('cityKick1647')&&e.includes("frame.style.height='calc(100% - 1px)'"),'one resize kick re-presents city canvas on promote'],
 [e.includes(':not(#cityDiag1634)')&&e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept and visible'],
 [e.includes("frame.src='godot-city/?v=1647'")&&e.includes('background:transparent'),'current city visible, overlay never occludes'],
 [!e.includes("frame.src='godot-city/?v=1647&cb='"),'watchdog never reloads live city frame'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1647'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1647.json'&&m.version==='v1647'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
