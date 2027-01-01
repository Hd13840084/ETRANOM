import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1923.json','utf8'));
ok(idx.includes('content="2027-01-01-etranom-v1923"'),'meta v1919');
ok(idx.includes("fetch('assets/preload-manifest-v1923.json?v=1923"),'fetch manifest v1923');
ok(idx.includes("_j1657.version!=='v1923'"),'expected manifest version v1919 (v1809 root: expected v1808)');
ok(!idx.includes("version!=='v1808'")&&!idx.includes('preload-manifest-v1815'),'no stale manifest stamp');
ok(main.includes("BUILD='2027-01-01-etranom-v1923'"),'BUILD v1919');
ok(sw.includes("CACHE='etranom-assets-v1923'"),'sw cache v1919');
ok(man.version==='v1923','manifest version');
ok(man.count===man.files.length&&man.count===1217,'manifest count');
ok(man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest totalBytes');
let missing=0,badHash=0,badSize=0;
for(const f of man.files){if(!fs.existsSync(f.u)){missing++;continue}const d=fs.readFileSync(f.u);if(d.length!==f.s)badSize++;if(crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h)badHash++}
ok(missing===0,'manifest files exist '+missing);
ok(badSize===0,'manifest sizes '+badSize);
ok(badHash===0,'manifest hashes '+badHash);
/* v1923 Eron order: ALL content downloads at game start — every place video + NPC clip in manifest, stored-served, nothing lazy */
const _webm=man.files.filter(f=>f.u.endsWith('.webm')),_mp4=man.files.filter(f=>f.u.endsWith('.mp4'));
ok(_webm.length===77,'v1923 all 77 NPC clips in unified preload '+_webm.length);
ok(_mp4.length===4&&_mp4.every(f=>f.q==='1923'),'v1923 all 4 place videos in unified preload with exact query');
ok(_webm.filter(f=>f.u.includes('/sena-')).every(f=>f.q==='1854')&&_webm.filter(f=>f.u.includes('/nara-')).every(f=>f.q==='1899'),'v1923 versioned NPC clips map to stored copy');
ok(man.files.every(f=>f.s<25*1024*1024),'v1923 no file over 25MB server limit');
ok(!sw.includes('city-(day|night)')&&sw.includes('stored video range slice'),'v1923 city videos served from stored cache with range slice, no network bypass');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
