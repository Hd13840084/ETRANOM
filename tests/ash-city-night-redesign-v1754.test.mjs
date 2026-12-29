import fs from 'fs'; import crypto from 'crypto';
let pass=0,fail=0; const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const idx=fs.readFileSync('index.html','utf8');
const nat=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1754'),'v1754 stamp');
ok(idx.includes('preload-manifest-v1754.json')&&idx.includes("version!=='v1754'"),'manifest v1754 wired');
ok(!fs.existsSync('assets/preload-manifest-v1753.json'),'old manifest gone');
ok(nat.includes('WORLD.w=3600;WORLD.h=2700'),'world 3600x2700');
ok(nat.includes('night redesigned from scratch like Eron reference'),'night redesign note');
for(const id of ['guild','pvp','ench','temple','clinic','guard','market','stable','inn','alch','smith'])
  ok(new RegExp(id+':\\{c:').test(nat),'building '+id);
ok(nat.includes('Temple of Elements'),'temple elements kept');
for(const g of ['north','south','west','east']) ok(nat.includes(g+':['),'gate '+g);
for(const f of ['assets/ash-city/photo-city-day.webp','assets/ash-city/photo-city-night.webp'])
  ok(fs.statSync(f).size>500000,'plate '+f);
for(let i=0;i<5;i++) ok(fs.statSync('assets/ash-city/photo-depth-night-'+i+'.webp').size>50000,'night depth '+i);
for(const i of[8,9,11,13,15,18,22,23,27,28,31,38,43])
  ok(fs.statSync('assets/ash-city/depth-band-night-'+i+'.webp').size>5000,'night band '+i);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1754.json','utf8'));
ok(man.version==='v1754'&&man.count===man.files.length,'manifest count');
let bad=0; for(const f of man.files){const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h)bad++}
ok(bad===0,'manifest hashes '+bad);
ok(nat.includes('small natural halo, no blob'),'halo small natural');
ok(nat.includes('drawImage(glow,X(l[0])-26,X(l[1])-54,52,52)'),'glow 52px');
ok(!nat.includes('66,66'),'old 66px halo gone');
ok(nat.includes('Math.min(.42,night*(.38'),'lamp flicker natural alpha');
ok(nat.includes('200,200'),'crystal contained');
console.log(`ash-city-night-redesign-v1754 ${pass}/${pass+fail}`);
process.exit(fail?1:0);
