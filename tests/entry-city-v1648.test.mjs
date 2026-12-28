import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1648.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const sr=gd.slice(gd.indexOf('func _send_ready()'),gd.indexOf('func _send_painted_mean1648()'));
const need=[
 [idx.includes('2026-12-28-etranom-v1648')&&main.includes("BUILD='2026-12-28-etranom-v1648'"),'v1648 stamps'],
 [sr.indexOf('etranom-godot-painted')>=0&&sr.indexOf('etranom-godot-painted')<sr.indexOf('_send_painted_mean1648()')&&!sr.includes('var img := get_viewport'),'painted+ready posted BEFORE GPU readback (CITY-NO-PAINTED-REPORT root)'],
 [gd.includes('func _send_painted_mean1648()')&&gd.includes('if painted_reports == 0:'),'brightness readback separate, stops once bright proven'],
 [e.includes("frame.src='godot-city/?v=1648'")&&e.includes(':not(#cityDiag1634)')&&e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:'),'exact red diagnostic kept and visible'],
 [!e.includes("frame.src='godot-city/?v=1648&cb='")&&e.includes('background:transparent'),'watchdog never reloads live city, overlay never occludes'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1648'),'city bypasses stored map, cleanup kept'],
 [fs.existsSync('godot-city/index.pck')&&fs.existsSync('assets/interiors-new-v1622.js')&&fs.existsSync('assets/living-environment-v1597.js'),'city/settlements/interiors kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1648.json'&&m.version==='v1648'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest cleanup kept, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
