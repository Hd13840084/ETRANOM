import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1675.json','utf8'));
const need=[
 [idx.includes('2026-12-28-etranom-v1675')&&main.includes("BUILD='2026-12-28-etranom-v1675'")&&entry.includes("frame.src='godot-city/?v=1675'")&&sw.includes('etranom-assets-v1675')&&city.includes("version:'v1675'"),'v1675 stamps'],
 [entry.includes('function cityProof1675()')&&entry.includes('!(paintedMean>=0&&paintedMean<0.03)'),'readback mean=-1 no longer traps city; real black blocks'],
 [entry.includes('proofOk1669()')&&entry.includes('startedAt1669')&&entry.includes('Date.now()-heartbeatAt<6000'),'full scene proof + started + fresh heartbeat'],
 [(entry.match(/cityProof1675\(\)/g)||[]).length>=4,'promotion+fallback+painted listener use proof'],
 [idx.indexOf('preload-manifest-v1675')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content first, then entry'],
 [entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel fix+where kept'],
 [m.version==='v1675'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
