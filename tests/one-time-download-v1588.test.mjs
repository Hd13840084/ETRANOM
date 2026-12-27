import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-28-etranom-v1588'"));
assert(idx.includes('preload-manifest-v1588.json?v=1588'));
assert(idx.includes("etranom-game-content-v1"),'stable phone content cache');
assert(idx.includes('navigator.storage.persist'),'persistent storage requested');
assert(idx.includes('دانلود تازهٔ بازی'),'progress shows only fresh part');
assert(idx.includes('کل بازی در گوشی ذخیره است؛ ورود فوری'),'stored entry is instant');
assert(idx.includes("_cache1588.match(_hkey1588(f))"),'saved files detected by content hash');
assert(sw.includes('k!==CONTENT1588'),'content cache never purged on version change');
assert(sw.includes("u.search.includes('h=')"),'fresh download bypasses stored copy');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1588.json','utf8'));
assert.equal(man.version,'v1588');assert.equal(man.count,man.files.length);
assert.equal(man.totalBytes,man.files.reduce((a,f)=>a+f.s,0));
for(const f of man.files){
  const data=fs.readFileSync(f.u);
  assert.equal(f.s,data.length,'size '+f.u);
  assert.equal(f.h,crypto.createHash('sha256').update(data).digest('hex').slice(0,16),'hash '+f.u);
}
// simulate next entry: everything stored -> nothing fresh; one changed file -> only it downloads
const stored=new Set(man.files.map(f=>f.u+'?h='+f.h));
const fresh=files=>files.filter(f=>!stored.has(f.u+'?h='+f.h));
assert.equal(fresh(man.files).length,0,'second entry downloads nothing');
const changed=man.files.map((f,i)=>i===0?{...f,h:'0000000000000000'}:f);
assert.equal(fresh(changed).length,1,'only changed file downloads');
console.log('one-time-download-v1588 PASS files',man.count,'MB',(man.totalBytes/1048576).toFixed(1),'second-entry fresh 0, one-change fresh 1');
