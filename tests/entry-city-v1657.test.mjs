import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1657.json','utf8'));
const core=idx.slice(idx.indexOf('const _core1530='),idx.indexOf('window.__coreLoad1530='));
const need=[
 [idx.includes('2026-12-28-etranom-v1657')&&main.includes("BUILD='2026-12-28-etranom-v1657'")&&idx.includes('src="assets/main.js?v=1657"')&&entry.includes("frame.src='godot-city/?v=1657'"),'v1657 stamps one version'],
 [!core.includes('data:image')&&core.includes("!u.startsWith('data:')")&&core.includes("im.decoding='async'")&&core.includes('length:2'),'placeholder never core, async decode 2 workers'],
 [idx.includes('_pre1657.phase')&&idx.includes('_loaderActive1533=!window.__wholeContentReady1654'),'watchdog counts whole download active, no 36s release'],
 [main.includes('while(!window.__wholeContentReady1654)await wait1028(250);await wait1028(12000)'),'entry cap starts after whole ready'],
 [idx.includes('_showAt1657<250')&&idx.includes("window.__entered1272?(window.__completeFrame1527?3:6):8)"),'FPS loading: progress throttled, 8ms slices'],
 [idx.indexOf('preload-manifest-v1657')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole download/load/store first, then entry'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:')&&entry.includes('CORE-IMAGE-MISSING'),'all-errors red diagnostic kept'],
 [m.version==='v1657'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1657'),'SW v1657'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
