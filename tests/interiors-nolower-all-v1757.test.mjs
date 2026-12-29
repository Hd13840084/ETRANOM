import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'ok ':'FAIL ')+m)};
const ids=['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market','grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
ok(main.includes("BUILD='2026-12-29-etranom-v1757'"),'badge v1757');
ok(idx.includes('2026-12-29-etranom-v1757')&&idx.includes('preload-manifest-v1757.json'),'index v1757');
ok(sw.includes("CACHE='etranom-assets-v1757'"),'sw v1757');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1757.json','utf8'));
ok(man.version==='v1757'&&man.count===man.files.length,'manifest v1757 '+man.count);
for(const id of ids){
 const p='assets/interiors/'+id+'.webp',b=fs.readFileSync(p);
 // webp VP8X/VP8L/VP8 dimensions: parse via RIFF chunk minimal for VP8X, else use size+hash checks
 const entry=man.files.find(f=>f.u===p);
 ok(!!entry&&entry.s===b.length&&entry.h===crypto.createHash('sha256').update(b).digest('hex').slice(0,16),id+' plate in manifest exact');
 ok(b.length>200000&&b.length<1200000,id+' plate size sane '+b.length);
}
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8'),settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
ok(!city.includes('if(py>1640)return true;'),'city bottom invisible wall removed');
ok(!settle.includes('if(py>1640)return true;'),'settlement bottom invisible wall removed');
ok(city.includes('v1757 lower side removed')&&settle.includes('v1757 lower side removed'),'open bottom marked');
console.log(`${pass}/${pass+fail}`);process.exit(fail?1:0);
