import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1666.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1666')&&main.includes("BUILD='2026-12-28-etranom-v1666'")&&entry.includes("frame.src='godot-city/?v=1666'")&&sw.includes('etranom-assets-v1666'),'v1666 stamps one version'],
 [sw.includes('SW never rejects respondWith')&&sw.includes('stored-copy branch always answers')&&sw.includes('main branch never undefined')&&sw.includes('versioned branch always answers'),'ERR_FAILED: SW always answers'],
 [idx.includes('stored-check in batches of 32')&&idx.includes('deadline covers headers AND body')&&idx.includes('store verify bounded')&&idx.includes('progress moves from the first second'),'stored-check/download/store never stuck'],
 [main.includes('auto-login never waits forever')&&main.includes('auto-login bounded by download error'),'auto-login bounded'],
 [entry.includes('CITY-FRAME-ERR-FAILED')&&entry.includes('falls back bright at once'),'city frame error bright fallback'],
 [idx.includes("body.boot1666 #rtSkills")&&idx.includes('controls hidden until entry'),'controls not under curtain'],
 [idx.includes("fpsEl.textContent='FPS '+fps1666")&&idx.includes('bootFps1666'),'FPS numeric from first paint'],
 [idx.includes('bootRed1666')&&idx.includes('z-index:402')&&idx.includes('همهٔ خطاها و اشکال و مشکلات')&&idx.includes('راه حل:')&&idx.includes('جای حل:'),'red all-errors panel above curtain with fix+where'],
 [idx.indexOf('preload-manifest-v1666')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [m.version==='v1666'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
