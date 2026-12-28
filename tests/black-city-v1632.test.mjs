import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const need=[
 [!e.includes("window.__godotReady1569=function(){ if(!readyAt)readyAt=Date.now(); try"),'no immediate ack'],
 [e.includes('ack only after painted-bright'),'ack after bright only'],
 [e.includes('readyAt||progressPct>=98)ready=true'),'visible latch on engine ready'],
 [!e.includes("setFrame1608('behind'"),'no deleted-black-city fallback'],
 [!e.includes('__authReady1098||window.__entered1272)ensure()'),'no occluded preload during auth'],
 [e.includes('v=1632'),'v1632 stamp'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
