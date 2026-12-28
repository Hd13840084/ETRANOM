import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1637.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('manifest-timeout-1637')&&idx.includes('preload-manifest-v1637.json?v=1637'),'manifest fetch bounded v1637'],
 [idx.includes('body-stall-1637')&&idx.includes('if(got>=f.s)'),'download body cannot hang after all bytes'],
 [idx.includes('storageDelayedFiles')&&idx.includes('new Promise(r=>setTimeout(()=>r(false),15000))'),'cache.put bounded 15s, storage continues behind'],
 [!idx.includes('await _cache1588.put(_hkey1588(f),_copy1588) /* v1634'),'old unbounded cache.put gone'],
 [idx.includes('completeAt=Date.now()')&&idx.includes('__unifiedLoadAt1637'),'download-complete + unified timestamps'],
 [idx.includes('Date.now()-window.__preload1578.completeAt>15000'),'bootRelease escapes 15s after download complete'],
 [main.includes("BUILD='2026-12-28-etranom-v1637'")&&main.includes('Date.now()-window.__preload1578.completeAt>15000'),'enterGame wait bounded after download complete'],
 [e.includes('ENTRY-AFTER-DOWNLOAD-STUCK')&&e.includes('کد خطا:')&&e.includes('فایل مشکل:')&&e.includes('بخش/تابع:')&&e.includes('کد مربوط:')&&e.includes('علت:'),'red diagnostic names exact file/code/section/cause pre-entry'],
 [e.includes("frame.src='godot-city/?v=1637'")&&!e.includes("'/godot-city/"),'one relative city bundle path'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1637.json','one preload manifest only'],
 [!fs.existsSync('game.html'),'one game entry only'],
 [m.version==='v1637'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)),'manifest v1637 files exist'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4,'one city bundle (html/js/pck/wasm)'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
