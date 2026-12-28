import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1636.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [!e.includes("getContext('webgl"),'no parent WebGL probe/context'],
 [(e.match(/frame\.src='godot-city\/\?v=1636/g)||[]).length>=2,'relative city frame both paths'],
 [!e.includes("'/godot-city/"),'no absolute city path'],
 [e.includes('__cityDiag1636')&&e.includes('ETRANOM CITY DIAGNOSTIC v1636'),'detailed diagnostic present'],
 [e.includes('کد خطا:')&&e.includes('فایل مشکل:')&&e.includes('بخش/تابع:')&&e.includes('چیز مشکل‌دار:')&&e.includes('کد مربوط:')&&e.includes('علت:')&&e.includes('باید باشد:')&&e.includes('الان هست:'),'banner names code/file/section/thing/code/cause/expected/actual'],
 [e.includes('CITY-FILE-')&&e.includes('CITY-LOAD-STUCK')&&e.includes('CITY-BLACK-FRAME')&&e.includes('CITY-NO-PAINTED-REPORT')&&e.includes('CITY-ENGINE-ERROR')&&e.includes('CITY-CONTEXT-LOST'),'exact error codes'],
 [e.includes('godot/scripts/ash_city.gd')&&e.includes('_send_ready()')&&e.includes('godot-city/index.html')&&e.includes('engine.startGame'),'file+section mapping'],
 [e.includes('rd.cancel()')&&!e.includes('return r.text()'),'diagnostic reads first bytes only, never downloads wasm'],
 [idx.includes('etranom-v1636')&&idx.includes('preload-manifest-v1636.json?v=1636'),'v1636 entry+manifest'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1636.json','one preload manifest only'],
 [!fs.existsSync('game.html'),'one game entry only'],
 [m.version==='v1636'&&m.files.every(f=>fs.existsSync(f.u)),'manifest v1636 files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4,'one city bundle (html/js/pck/wasm)'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
