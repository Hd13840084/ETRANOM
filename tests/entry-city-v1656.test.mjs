import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1656.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1656')&&main.includes("BUILD='2026-12-28-etranom-v1656'")&&idx.includes('src="assets/main.js?v=1656"')&&entry.includes("frame.src='godot-city/?v=1656'"),'v1656 stamps one version'],
 [sw.includes("u.pathname.includes('preload-manifest'))return")&&idx.includes('manifest-html-1656')&&idx.includes('JSON.parse(_t1656)')&&idx.includes('_a1656<8'),'manifest HTML never JSON, direct + retry'],
 [idx.includes('_coreFailed1656')&&idx.includes('_a1656<3')&&entry.includes('CORE-IMAGE-MISSING')&&entry.includes('MANIFEST-HTML'),'core images retry + exact red errors'],
 [idx.indexOf('preload-manifest-v1656')<idx.indexOf('const texts=new Array')&&idx.includes('z-index:300')&&main.includes('while(!window.__wholeContentReady1654)'),'whole download/load/store first, then entry'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic kept'],
 [m.version==='v1656'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1656'),'SW v1656'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
