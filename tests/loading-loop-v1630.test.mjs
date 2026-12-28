import assert from 'node:assert';import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),idx=fs.readFileSync('index.html','utf8'),man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1630.json','utf8'));
assert(e.includes('if(readyAt||progressPct>=100)ready=true'),'100% does not latch ready');
assert(!e.includes('blackRetries<3')&&!e.includes('&cb='),'loading reload cycle remains');
assert(e.includes("frame.src='/godot-city/?v=1630'"),'city not v1630');
assert(idx.includes('etranom-v1630')&&man.version==='v1630'&&man.count===460,'version/manifest mismatch');
assert(man.files.every(f=>fs.existsSync(f.u)),'manifest missing file');
console.log('loading-loop-v1630 PASS');
