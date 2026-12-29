import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const index=fs.readFileSync('index.html','utf8');
const native=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
ok(index.includes('2026-12-29-etranom-v1744')&&index.includes('preload-manifest-v1744.json'),'v1744 stamps');
ok(native.includes("temple:'معبد عناصر'"),'temple elements kept');
for(const f of ['assets/ash-city/photo-city-day.webp','assets/ash-city/photo-city-night.webp'])
  ok(fs.statSync(f).size>1000000,f+' plate');
for(const b of [12,13,16,17,18,19,20,22,23,25,26,27,28,29,30,31,33,34,37,39,43])
  for(const dn of ['day','night'])
    ok(fs.existsSync(`assets/ash-city/depth-band-${dn}-${b}.webp`),`band ${dn} ${b}`);
for(let i=0;i<5;i++)for(const dn of ['day','night'])
  ok(fs.existsSync(`assets/ash-city/photo-depth-${dn}-${i}.webp`),`depth layer ${dn} ${i}`);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1744.json','utf8'));
ok(man.version==='v1744'&&man.count===man.files.length,'manifest version/count');
let bad=0;for(const e of man.files){const d=fs.readFileSync(e.u);
  if(d.length!==e.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==e.h)bad++}
ok(bad===0,'manifest hashes all match ('+bad+' bad)');
console.log(`ash-city-redesign-v1744 ${pass}/${pass+fail} PASS`);
process.exit(fail?1:0);
