import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1635.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [!e.includes("'/godot-city/"),'no absolute city path (404 under /ETRANOM/)'],
 [(e.match(/frame\.src='godot-city\/\?v=1635'/g)||[]).length===2,'relative city frame both paths'],
 [e.includes('cityDiag1634')&&e.includes('ETRANOM CITY DIAGNOSTIC v1634'),'red exact-error diagnostic kept'],
 [idx.includes('etranom-v1635')&&idx.includes('preload-manifest-v1635.json?v=1635'),'v1635 entry+manifest'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1635.json','one preload manifest only'],
 [!fs.existsSync('game.html'),'one game entry only'],
 [!fs.existsSync('assets/hero-gunner-brute-v1470.webp'),'duplicate hero sprite removed'],
 [m.version==='v1635'&&m.files.every(f=>fs.existsSync(f.u)),'manifest v1635 files exist'],
 [m.files.some(f=>f.u==='godot-city/index.pck')&&m.files.some(f=>f.u==='godot-city/index.wasm'),'one stable city bundle'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
