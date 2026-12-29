import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const index=fs.readFileSync('index.html','utf8');
ok(index.includes('2026-12-29-etranom-v1747')&&index.includes('نسخه v1747'),'v1747 stamps');
ok(index.includes('preload-manifest-v1747.json')&&index.includes("version!=='v1747'"),'manifest v1747 wired');
ok(!index.includes('etranom-v1744')&&!index.includes('etranom-v1745')&&!index.includes('etranom-v1746'),'map redesign + interior depth versions gone');
ok(index.includes('assets/interiors-redesign-v1741.js?v=1747'),'real interiors module referenced');
ok(fs.existsSync('assets/interiors-redesign-v1741.js'),'interiors module exists');
// interiors: photo only, no depth
const plates=fs.readdirSync('assets/interiors').filter(f=>f.endsWith('.webp'));
ok(plates.length===27,'27 interior photos ('+plates.length+')');
ok(!plates.some(f=>f.includes('-depth-')),'no interior depth files');
const mod=fs.readFileSync('assets/interiors-redesign-v1741.js','utf8');
ok(!mod.includes('cover1741')&&!mod.includes('-depth-'),'no interior depth occluder draw/load');
ok(mod.includes('photoOnly:true')&&mod.includes('depthTaken:false'),'photoOnly flag');
const settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
ok(!settle.includes('depthPiece861'),'settlement depth pieces gone');
const hall=fs.readFileSync('assets/outside-hall-interiors-v919.js','utf8');
ok(hall.includes('no depth front strips')&&!hall.includes('ents.push({y:py919(r[3])'),'outside hall depth strips gone');
// city photo back to pre-redesign (temple elements baked, v1743 plate)
for(const f of ['assets/ash-city/photo-city-day.webp','assets/ash-city/photo-city-night.webp'])
  ok(fs.statSync(f).size>10000,f+' exists');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1747.json','utf8'));
ok(man.version==='v1747'&&man.count===man.files.length,'manifest version/count');
ok(!man.files.some(e=>e.u.includes('assets/interiors/')&&e.u.includes('-depth-')),'manifest no interior depth');
ok(man.files.filter(e=>e.u.startsWith('assets/interiors/')).length===27,'manifest 27 interior photos');
let bad=0;for(const e of man.files){const d=fs.readFileSync(e.u);
  if(d.length!==e.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==e.h)bad++}
ok(bad===0,'manifest hashes all match ('+bad+' bad)');
ok(man.totalBytes===man.files.reduce((a,e)=>a+e.s,0),'manifest totalBytes');
console.log(`revert-photo-only-v1747 ${pass}/${pass+fail} PASS`);
process.exit(fail?1:0);
