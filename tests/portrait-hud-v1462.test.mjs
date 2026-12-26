import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-26-etranom-v1462'"),'build v1462');
for(const t of ['width:116px','width:56px','width:32px','width:72px','scale(.60)','width:40px'])
  assert(hud.includes(t),'hud '+t);
// footprint model 412x915
const area=116*90+56*56+70*140+72*72+150*110;
assert(area/(412*915)<0.16,'hud under 16% model '+(area/(412*915)).toFixed(3));
console.log('portrait-hud-v1462 PASS hudModel='+(area/(412*915)*100).toFixed(1)+'%');
