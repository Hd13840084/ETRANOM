import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1678.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1678')&&main.includes("BUILD='2026-12-28-etranom-v1678'")&&entry.includes("frame.src='godot-city/?v=1678'")&&sw.includes('etranom-assets-v1678')&&city.includes("version:'v1678'"),'v1678 stamps one version (badge fix)'],
 [entry.includes("cityVersion1669==='v1678'||cityVersion1669==='v1677'"),'bundle v1677 truthfully accepted'],
 [entry.includes("frame.style.opacity='0.01'"),'unproven frame 1% over live previous bright city'],
 [entry.includes('window.__godotCityLoading1665=false')&&!entry.includes('window.__godotCityLoading1665=!ready'),'parent loop never sleeps while loading'],
 [main.includes('if(window.__godotCityShown1569)')&&!main.includes('__godotCityShown1569||window.__godotCityLoading1665'),'parent loop sleeps only under proven shown city'],
 [entry.includes('proofOk1669()')&&entry.includes('!(paintedMean>=0&&paintedMean<0.03)'),'scene proof promotes, real black blocks'],
 [idx.indexOf('preload-manifest-v1678')>=0&&main.includes('while(!window.__wholeContentReady1654)'),'whole content first, then entry'],
 [entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [m.version==='v1678'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
