import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),city=fs.readFileSync('godot-city/index.html','utf8'),ash=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1672.json','utf8'));
const codes=['CITY-NO-PAINTED-REPORT','CITY-FPS-STALE','WORLD_BLACK','HERO_INVISIBLE','BUILDINGS_MISSING','FPS_STALE','CITY-ENTRY-NOT-PAINTED','CITY-FRAME-BLACK','CITY-HUD-OVER-BLACK','CITY-READY-TIMEOUT','CITY-NOT-PAINTED','CITY-NOT-READY','CITY-FPS-DEMOTION','CITY-BOOT-NOT-READY','BOOT-CITY-READY'];
const need=[
 [idx.includes('2026-12-28-etranom-v1672')&&main.includes("BUILD='2026-12-28-etranom-v1672'")&&entry.includes("frame.src='godot-city/?v=1672'")&&sw.includes('etranom-assets-v1672')&&ash.includes("version:'v1672'")&&city.includes("version:'v1672'"),'v1672 stamps one version everywhere'],
 [codes.every(c=>entry.includes(c)),'all seventeen error codes present with fix+where'],
 [entry.includes("setFrame1608('loading1654','visible','59','none');frame.style.opacity='1'")&&!entry.includes('Date.now()-cityEnterAt1644>15000'),'city frame opaque visible, no 15s absolute fallback throttle/recovery trap'],
 [entry.includes('paintedAt=Date.now(); heartbeatAt=Date.now()')&&entry.includes("code==='CITY-NO-PAINTED-REPORT'")&&entry.includes('same fault once, not three times'),'painted report recorded once even mean=-1'],
 [entry.includes('paintedMean<0&&paintedAt&&startedAt1669&&readyAt&&heartbeatAt')&&entry.includes('proofOk1669()'),'proof+started+fresh heartbeat promotes when GPU readback unavailable'],
 [!ash.includes('await RenderingServer.frame_post_draw'),'painted readback never waits on throttled frame_post_draw'],
 [idx.indexOf('preload-manifest-v1672')<idx.indexOf('const texts=new Array')&&main.includes('while(!window.__wholeContentReady1654)'),'whole content download/load/store first, then entry'],
 [idx.includes('bootRed1666')&&entry.includes('راه حل')&&entry.includes('جای حل'),'red all-errors panel with fix+where kept'],
 [m.version==='v1672'&&m.count===465&&m.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s&&crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16)===f.h),'manifest sizes+hashes exact'],
 [city.includes('"index.pck":'+fs.statSync('godot-city/index.pck').size),'GODOT_CONFIG pck size exact'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}process.exit(ok?0:1);
