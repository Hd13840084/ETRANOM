import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1654.json','utf8'));
const manifests=fs.readdirSync('assets').filter(f=>/^preload-manifest-v\d+\.json$/.test(f));
const hero=['assets/hero-gunner-brute-v1471.webp','assets/hero-gunner-unified-v1373.webp','assets/hero-mature-v1373.webp','assets/hero-ranger-painted-v241.webp','assets/hero-warrior-painted-v239.webp','assets/hero-wizard-painted-v241.webp'];
const need=[
 [idx.includes('2026-12-28-etranom-v1654')&&main.includes("BUILD='2026-12-28-etranom-v1654'")&&entry.includes("frame.src='godot-city/?v=1654'"),'v1654 stamps'],
 [idx.indexOf('preload-manifest-v1654')<idx.indexOf('const texts=new Array')&&idx.includes('__wholeContentReady1654')&&main.includes('while(!window.__wholeContentReady1654)'),'whole download/load/store first, then entry'],
 [hero.every(h=>idx.includes(h)&&m.files.some(f=>f.u===h))&&idx.includes('__bootAssetCheck1654')&&entry.includes("issue1650('BOOT-ASSET-CHECK'"),'six BOOT-ASSET-CHECK hero files verified'],
 [sw.includes('BOOT-ASSET-CHECK')&&sw.includes("self.__map1590[u.pathname]"),'SW hero stored-copy fallback'],
 [entry.includes("issue1650('BOOT-CITY-READY'")&&entry.includes('__bootCityReady1654')&&entry.includes('opacity:1;pointer-events:none')&&!entry.includes("frame.style.opacity='0.01'"),'BOOT-CITY-READY opaque real city'],
 [gd.includes('await RenderingServer.frame_post_draw')&&gd.includes("version:'v1654'"),'painted readback after draw'],
 [entry.includes('همهٔ خطاها و اشکال و مشکلات')&&entry.includes('راه حل:')&&entry.includes('جای حل:'),'all-errors red diagnostic kept'],
 [manifests.length===1&&manifests[0]==='preload-manifest-v1654.json'&&m.version==='v1654'&&m.count===460&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'one manifest sizes exact'],
 [sw.includes('etranom-assets-v1654'),'SW v1654'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
