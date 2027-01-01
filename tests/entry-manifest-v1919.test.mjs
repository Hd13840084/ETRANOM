import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1919.json','utf8'));
ok(idx.includes('content="2027-01-01-etranom-v1919"'),'meta v1919');
ok(idx.includes("fetch('assets/preload-manifest-v1919.json?v=1919"),'fetch manifest v1919');
ok(idx.includes("_j1657.version!=='v1919'"),'expected manifest version v1919 (v1809 root: expected v1808)');
ok(!idx.includes("version!=='v1808'")&&!idx.includes('preload-manifest-v1815'),'no stale manifest stamp');
ok(main.includes("BUILD='2027-01-01-etranom-v1919'"),'BUILD v1919');
ok(sw.includes("CACHE='etranom-assets-v1919'"),'sw cache v1919');
ok(man.version==='v1919','manifest version');
ok(man.count===man.files.length&&man.count===1136,'manifest count');
ok(man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest totalBytes');
let missing=0,badHash=0,badSize=0;
for(const f of man.files){if(!fs.existsSync(f.u)){missing++;continue}const d=fs.readFileSync(f.u);if(d.length!==f.s)badSize++;if(crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h)badHash++}
ok(missing===0,'manifest files exist '+missing);
ok(badSize===0,'manifest sizes '+badSize);
ok(badHash===0,'manifest hashes '+badHash);
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
