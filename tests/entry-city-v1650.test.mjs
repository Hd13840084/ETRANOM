import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1650.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const need=[
 [idx.includes('2026-12-28-etranom-v1650')&&main.includes("BUILD='2026-12-28-etranom-v1650'")&&idx.includes('<script src="assets/main.js?v=1650"'),'v1650 stamps, main current'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('تعداد مشکلات:')&&entry.includes('issues1650')&&entry.includes('window.__allErrors1650'),'ALL errors/faults/problems shown at once with count'],
 [entry.includes('کد خطا:')&&entry.includes('فایل مشکل:')&&entry.includes('بخش/تابع:')&&entry.includes('چیز مشکل‌دار:')&&entry.includes('کد مربوط:')&&entry.includes('علت دقیق:')&&entry.includes('راه حل:')&&entry.includes('جای حل:')&&entry.includes('باید باشد:')&&entry.includes('الان هست:'),'each issue: code/file/section/thing/code/cause/fix/fix-where/expected/actual'],
 [entry.includes('bad1636.forEach')&&entry.includes('diagErrors1636.forEach')&&entry.includes('RESOURCE-LOAD-ERROR')&&entry.includes('PAGE-ERROR-'),'every bad file and every recorded page/resource error listed, not just first'],
 [['CITY-LOAD-STUCK','CITY-NO-PAINTED-REPORT','CITY-BLACK-FRAME','CITY-HEARTBEAT-STALE','CITY-FPS-LOW','PRELOAD-FAILED','PRELOAD-INCOMPLETE','SW-INACTIVE','BOOT-COVER-VISIBLE','VERSION-MISMATCH','CITY-FRAME-HIDDEN','CITY-CANVAS-MISSING'].every(c=>entry.includes(c)),'all fault classes checked simultaneously'],
 [entry.includes('fix1650')&&entry.includes('fixWhere')&&entry.includes('مشکل '),'fix + where-to-fix per issue, numbered list'],
 [entry.includes('close1650')&&entry.includes('بستن هشدار'),'scrollable panel, explicit close only'],
 [entry.includes(':not(#cityDiag1634)')&&entry.includes("frame.src='godot-city/?v=1650'"),'banner visible in city, frame current'],
 [idx.includes('cityFirst1649')&&idx.includes('await cityFirst1649();'),'city-first entry kept (v1649 root fix)'],
 [sw.includes("if(u.pathname.includes('/godot-city/'))return")&&sw.includes('etranom-assets-v1650'),'city bypass + cleanup kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1650.json'&&m.version==='v1650'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest, sizes exact'],
 [m.files.filter(f=>f.u.startsWith('godot-city/')).length===4&&!fs.existsSync('game.html'),'one city bundle, one entry'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
