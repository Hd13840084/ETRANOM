import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),
m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1667.json','utf8'));
const served=idx+entry+main+sw;
const need=[
 [idx.includes('2026-12-28-etranom-v1667')&&main.includes("BUILD='2026-12-28-etranom-v1667'")&&entry.includes("frame.src='godot-city/?v=1667'")&&sw.includes('etranom-assets-v1667'),'v1667 stamps one version'],
 [!served.includes('?v=1665')&&!served.includes('?v=1666')&&!served.includes('preload-manifest-v1665')&&!served.includes('preload-manifest-v1666'),'CITY-FILE-200 x19: no stale v1665/v1666 file requests'],
 [entry.includes("'assets/preload-manifest-v1667.json?v=1667','assets/godot-city-entry-v1569.js?v=1667','godot-city/?v=1667'"),'diagnostic requests exactly this build files'],
 [idx.indexOf('preload-manifest-v1667')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&idx.includes('همهٔ خطاها و اشکال و مشکلات')&&idx.includes('راه حل:')&&idx.includes('جای حل:'),'red all-errors panel with fix+where kept'],
 [m.version==='v1667'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [m.files.filter(f=>f.q==='1667').length===3,'changed files stamped v1667 in manifest'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
