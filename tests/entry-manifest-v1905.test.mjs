import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1905.json','utf8'));
ok(idx.includes('content="2027-01-01-etranom-v1905"'),'meta v1905');
ok(idx.includes("fetch('assets/preload-manifest-v1905.json?v=1905"),'fetch manifest v1905');
ok(idx.includes("_j1657.version!=='v1905'"),'expected manifest version v1905 (v1809 root: expected v1808)');
ok(!idx.includes("version!=='v1808'")&&!idx.includes('preload-manifest-v1815'),'no stale manifest stamp');
ok(main.includes("BUILD='2027-01-01-etranom-v1905'"),'BUILD v1905');
ok(sw.includes("CACHE='etranom-assets-v1905'"),'sw cache v1905');
ok(man.version==='v1905','manifest version');
ok(man.count===man.files.length&&man.count===1135,'manifest count');
ok(man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest totalBytes');
let missing=0,badHash=0,badSize=0;
for(const f of man.files){if(!fs.existsSync(f.u)){missing++;continue}const d=fs.readFileSync(f.u);if(d.length!==f.s)badSize++;if(crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h)badHash++}
ok(missing===0,'manifest files exist '+missing);
ok(badSize===0,'manifest sizes '+badSize);
ok(badHash===0,'manifest hashes '+badHash);
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
