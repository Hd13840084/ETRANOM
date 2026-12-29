import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const native=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
ok(native.includes("temple:{c:1383,base:396,door:[1383,372],hw:150,h:284}"),'temple exact place/door');
ok(native.includes('[12, 1227, 137, 1539, 396, 392]'),'temple depth occluder bbox/base');
ok(native.includes("temple:'معبد عناصر'"),'minimap label elements');
ok(main.includes("name:'معبد عناصر سنا'"),'building name elements');
ok(!main.includes('معبد آتش سنا'),'old fire temple name gone');
ok(index.includes('2026-12-29-etranom-v1743')&&index.includes('preload-manifest-v1743.json'),'v1743 stamps');
for(const f of ['assets/ash-city/photo-city-day.webp','assets/ash-city/photo-city-night.webp',
 'assets/ash-city/depth-band-day-12.webp','assets/ash-city/depth-band-night-12.webp'])
  ok(fs.statSync(f).size>10000,f+' exists');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1743.json','utf8'));
ok(man.version==='v1743'&&man.count===man.files.length,'manifest version/count');
let bad=0;for(const e of man.files){const d=fs.readFileSync(e.u);
  if(d.length!==e.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==e.h)bad++}
ok(bad===0,'manifest hashes all match ('+bad+' bad)');
// door corridor: FOOT temple rows exist, ground rows narrower than wing rows (visible body only)
const m=native.match(/"temple": (\[\[.*?\]\]), "clinic"/);
ok(!!m,'foot temple rows');
if(m){const foot=JSON.parse(m[1]);ok(foot.length===30,'foot 30 rows');
  const widths=foot.map(r=>r[1]-r[0]);
  ok(Math.max(...widths)>250,'wing span wide');
  ok(widths[29]===0,'south of base open (door path passable)');}
console.log(`temple-elements-v1743 ${pass}/${pass+fail} PASS`);
process.exit(fail?1:0);
