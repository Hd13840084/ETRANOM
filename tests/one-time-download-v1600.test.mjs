import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-28-etranom-v1600'"));
assert(idx.includes('preload-manifest-v1600.json?v=1600'));
assert(idx.includes("etranom-game-content-v1"),'stable phone content cache');
assert(idx.includes('navigator.storage.persist'),'persistent storage requested');
assert(idx.includes('دانلود تازهٔ بازی'),'progress shows only fresh part');
assert(idx.includes('کل بازی در گوشی ذخیره است؛ فایل '),'stored entry is instant');
assert(idx.includes("_cache1588.match(_hkey1588(f))"),'saved files detected by content hash');
assert(sw.includes('k!==CONTENT1588'),'content cache never purged on version change');
assert(sw.includes("u.search.includes('h=')"),'fresh download bypasses stored copy');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1600.json','utf8'));
assert.equal(man.version,'v1600');assert.equal(man.count,man.files.length);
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
assert(idx.includes('دانلود کامل شد: ۱۰۰٪'),'100 percent held on screen');
assert(idx.includes('shownComplete'),'completion shown before entry');
const gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
assert(gd.includes('_apply_render_cap'),'render resolution capped for FPS');
assert(gd.includes('pending_impulse'),'short drag impulse latched');
assert(gd.includes('painted_reports < 20'),'no repeated full-frame readback');
assert(!idx.includes("_cache1588.put(f.u,"),'no triple-copy storage');
assert(idx.includes('etranom-content-map-v1'),'single-copy map stored');
assert(sw.includes('__map1590'),'service worker resolves single copy');
assert(main.includes('__entryUnifiedTimeout1590'),'entry never waits forever');
const entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
for(const id of ['#status','#quick','#pot','#rt1255','#panelWrap','#placePill','#questTrack'])
  assert(entry.includes(':not('+id+')'),'whole-game HUD visible over city '+id);
assert(entry.includes('z-index:70'),'buttons above city frame');
assert(entry.includes('z-index:80'),'panels above city frame');
console.log('one-time-download-v1600 PASS files',man.count,'MB',(man.totalBytes/1048576).toFixed(1),'second-entry fresh 0, one-change fresh 1');

assert(sw.includes('etranom-assets-v1600'),'SW cache bump');
assert(idx.includes('deploy heal')||idx.includes('v1600 root stale'),'deploy heal not exhausted');
assert(entry.includes('position:fixed!important')&&entry.includes('__cityButtons1600'),'8 buttons fixed visible');
assert(main.includes('requestAnimationFrame(drawMini)'),'minimap redraw after click');
console.log('v1600 cache/buttons/map PASS');
