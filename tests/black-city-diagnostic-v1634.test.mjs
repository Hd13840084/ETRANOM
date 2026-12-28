import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const g=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const h=fs.readFileSync('godot-city/index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1634.json','utf8'));
const need=[
 [e.includes("frame.src='/godot-city/?v=1634'"),'healthy city frame v1634'],
 [e.includes('if(window.__authReady1098||window.__entered1272)ensure()'),'healthy preload during auth'],
 [e.includes('paintedMean>=0.03')&&g.includes('get_texture().get_image'),'healthy painted-bright gate'],
 [e.includes('cityDiag1634')&&e.includes('ETRANOM CITY DIAGNOSTIC v1634'),'exact city diagnostic banner/log'],
 [e.includes('فایل شهر روی سرور کامل نیست')&&e.includes('موتور شهر قاب سیاه می‌فرستد'),'diagnostic names deploy vs black canvas'],
 [h.includes('src="index.js"')&&h.includes('"executable":"index"')&&h.includes('index.pck')&&h.includes('index.wasm'),'stable city bundle names'],
 [!h.includes('index-v163'), 'no per-version large bundle rename'],
 [fs.existsSync('godot-city/index.js')&&fs.existsSync('godot-city/index.pck')&&fs.existsSync('godot-city/index.wasm'),'stable bundle files exist'],
 [m.files.every(f=>fs.existsSync(f.u)),'manifest files all exist'],
 [m.files.some(f=>f.u==='godot-city/index.pck')&&!m.files.some(f=>f.u.includes('index-v163')),'manifest stable city bundle'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
