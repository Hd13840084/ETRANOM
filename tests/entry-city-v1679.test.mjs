import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1679.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1679')&&main.includes("BUILD='2026-12-28-etranom-v1679'")&&entry.includes("frame.src='godot-city/?v=1679'")&&sw.includes('etranom-assets-v1679')&&city.includes("version:'v1679'"),'v1679 stamps one version'],
 [entry.includes("cityVersion1669==='v1679'||cityVersion1669==='v1678'"),'previous city doc v1678 truthfully accepted'],
 [idx.includes('new MessageChannel()')&&idx.includes('ch.port2.postMessage(0)'),'loader yield via MessageChannel not throttled timer'],
 [!idx.includes('document.hidden?250:(!window.__entered1272'),'no 250ms hidden pause during unified load'],
 [idx.includes('(!window.__entered1272?0:document.hidden?250'),'hidden pause only after entry'],
 [idx.includes('window.__completeFrame1527?3:6):48)'),'pre-entry 48ms loader slices'],
 [idx.includes('await yield1393();continue}'),'fetch backpressure via MessageChannel yield'],
 [!idx.includes('await new Promise(r=>requestAnimationFrame(r))}})); /* v1657'),'core images no rAF hang in hidden tab'],
 [idx.indexOf('preload-manifest-v1679')>=0&&main.includes('while(!window.__wholeContentReady1654)'),'whole content first, then entry'],
 [entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [m.version==='v1679'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
