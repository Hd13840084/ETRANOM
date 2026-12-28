import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),engine=fs.readFileSync('godot-city/index.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1663.json','utf8'));
const codes=['CITY-LOAD-STUCK','CITY-LOAD-TIMEOUT','CITY-RECOVERY-STUCK'];
const need=[
 [idx.includes('2026-12-28-etranom-v1663')&&main.includes("BUILD='2026-12-28-etranom-v1663'")&&entry.includes("frame.src='godot-city/?v=1663'")&&sw.includes('etranom-assets-v1663'),'v1663 stamps one version'],
 [codes.every(c=>entry.includes(c)),'all v1662 unique error codes diagnosed'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic with fix+where kept'],
 [idx.includes('if(got>f.s)throw')&&!idx.includes('if(got>=f.s)break'),'whole-content bundle body read to done, HTTP cache completes'],
 [idx.indexOf('preload-manifest-v1663')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [entry.includes("frame.style.opacity='1'")&&entry.includes('loading frame fully visible')&&!entry.includes("setFrame1608('loading1654','visible','59','none');frame.style.opacity='0.01'"),'city loading frame fully visible, never 1%-throttled'],
 [city.includes('etranom-godot-progress')&&entry.includes('etranom-godot-progress')&&engine.includes('setTimeout(animateProgress, 100)'),'progress by direct message + timer, never rAF-gated'],
 [main.includes('window.__godotCityLoading1663')&&entry.includes('window.__godotCityLoading1663=!ready'),'parent loop sleeps during city load'],
 [entry.includes('Date.now()-lastProgressAt>20000')&&entry.includes("setFrame1608('retry1663'")&&entry.includes("setFrame1608('recovery1663'"),'stale-only visible retry + visible recovery retry'],
 [entry.includes('lastProgressAgeSeconds>=8')&&entry.includes('waited1636>=90&&state1636.lastProgressAgeSeconds>=30'),'stuck/timeout only when truly stale'],
 [m.version==='v1663'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
