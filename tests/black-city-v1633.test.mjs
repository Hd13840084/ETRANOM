import fs from 'node:fs';
const e=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
const g=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const h=fs.readFileSync('godot-city/index.html','utf8');
const send=g.slice(g.indexOf('func _send_ready'),g.indexOf('func _transition'));
const need=[
 [!e.includes("getContext('webgl"),'no parent WebGL probe context'],
 [e.includes("frame.src='/godot-city/?v=1633';"),'city frame v1633 no soft probe param'],
 [!send.includes('get_texture().get_image'),'no painted readback in _send_ready'],
 [send.includes("version:'v1633'"),'ready v1633'],
 [h.includes('width: 100vw')&&h.includes('height: 100vh'),'city canvas fullscreen CSS'],
 [h.includes('webglcontextlost'),'context-lost guarded reload'],
 [h.includes('index-v1633.pck')&&h.includes('index-v1633.wasm'),'bundle v1633'],
 [fs.existsSync('assets/preload-manifest-v1633.json'),'manifest v1633'],
];
let ok=true;for(const[c,n]of need){console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false}
process.exit(ok?0:1);
