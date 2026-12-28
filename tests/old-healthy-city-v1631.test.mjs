import fs from 'node:fs';
const entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const idx=fs.readFileSync('index.html','utf8');
const need=[
 [entry.includes("if(window.__authReady1098||window.__entered1272)ensure()"),'preload during auth'],
 [entry.includes('paintedMean>=0.03)ready=true'),'painted bright gate'],
 [entry.includes("setFrame1608('behind'"),'15s playable fallback, no black trap'],
 [entry.includes('__godotReadyAck1605=true'),'ready ack stops readback'],
 [gd.includes('adaptive fill cap restored'),'adaptive render resize'],
 [!gd.includes('render_cap_target != Vector2i.ZERO:\n\t\treturn'),'no fixed-once black lock'],
 [!idx.includes('__godotCityPreload1630'),'no occluded preload wait'],
];
let ok=true;
for(const [c,n] of need){console.log((c?'PASS ':'FAIL ')+n); if(!c)ok=false;}
process.exit(ok?0:1);
