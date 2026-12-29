import fs from 'fs'; import crypto from 'crypto';
let pass=0,fail=0; const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const idx=fs.readFileSync('index.html','utf8');
const nat=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1752'),'v1752 stamp');
ok(idx.includes('preload-manifest-v1752.json')&&idx.includes("version!=='v1752'"),'manifest v1752 wired');
ok(nat.includes('WORLD.w=3600;WORLD.h=2700'),'world bigger 3600x2700');
ok(nat.includes('const K=15/8'),'K 15/8');
ok(nat.includes('completely changed'),'map completely changed');
for(const id of ['guild','pvp','ench','temple','clinic','guard','market','stable','inn','alch','smith'])
  ok(new RegExp(id+':\\{c:').test(nat),'building '+id);
ok(nat.includes('Temple of Elements'),'temple elements kept');
for(const g of ['north','south','west','east']) ok(nat.includes(g+':['),'gate '+g);
for(const f of ['assets/ash-city/photo-city-day.webp','assets/ash-city/photo-city-night.webp'])
  ok(fs.statSync(f).size>500000,'plate '+f);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1752.json','utf8'));
ok(man.version==='v1752'&&man.count===man.files.length,'manifest count');
let bad=0; for(const f of man.files){const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h)bad++}
ok(bad===0,'manifest hashes '+bad);
ok(nat.includes('natural small halo'),'lamp halo small natural');
ok(nat.includes('drawImage(glow,X(l[0])-22,X(l[1])-50,44,44)'),'glow 44px not blob');
ok(!nat.includes('drawImage(glow,X(l[0])-48'),'old 96px blob gone');
console.log(`ash-city-natural-night-v1752 ${pass}/${pass+fail}`);
process.exit(fail?1:0);
