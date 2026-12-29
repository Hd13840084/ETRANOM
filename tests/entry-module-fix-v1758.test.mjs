import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,n)=>{if(c){pass++;console.log('ok',n)}else{fail++;console.log('FAIL',n)}};
const idx=fs.readFileSync('index.html','utf8');
const mods=[...idx.matchAll(/data-module1241="([^"?]+)/g)].map(m=>m[1]);
ok(mods.length>200,'modules listed '+mods.length);
ok(mods.every(m=>fs.existsSync(m)),'every module file exists');
ok(!idx.includes('settlements-half-city-v1756'),'broken v1756 module ref gone');
ok(idx.includes('assets/settlements-half-city-v1755.js?v=1758'),'settlements module ref exact');
ok(idx.includes('etranom-build" content="2026-12-29-etranom-v1758"'),'index build v1758');
ok(idx.includes('assets/preload-manifest-v1758.json?v=1758'),'manifest fetch v1758');
ok(!idx.includes('v1757'),'no stale v1757 stamp in index');
ok(fs.readFileSync('assets/main.js','utf8').includes("BUILD='2026-12-29-etranom-v1758'"),'main BUILD v1758');
ok(fs.readFileSync('sw.js','utf8').includes('etranom-assets-v1758'),'sw cache v1758');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1758.json','utf8'));
ok(man.version==='v1758'&&man.count===man.files.length,'manifest version/count');
const mu=new Set(man.files.map(f=>f.u));
ok(mods.every(m=>mu.has(m)),'every module in manifest');
ok(man.files.every(f=>fs.existsSync(f.u)),'every manifest file exists');
for(const p of ['assets/main.js','assets/settlements-half-city-v1755.js']){
 const f=man.files.find(x=>x.u===p),d=fs.readFileSync(p);
 ok(f&&f.s===d.length&&f.h===crypto.createHash('sha256').update(d).digest('hex').slice(0,16),'manifest hash '+p);
}
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
