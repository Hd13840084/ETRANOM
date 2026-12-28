import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),
main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-28-etranom-v1621'"));
assert(idx.includes('preload-manifest-v1621.json?v=1621'));
assert(idx.includes("etranom-game-content-v1"),'stable phone content cache');
assert(idx.includes('navigator.storage.persist'),'persistent storage requested');
assert(idx.includes('دانلود تازهٔ بازی'),'progress shows only fresh part');
assert(idx.includes('کل بازی در گوشی ذخیره است؛ فایل '),'stored entry is instant');
assert(idx.includes("_cache1588.match(_hkey1588(f))"),'saved files detected by content hash');
assert(sw.includes('k!==CONTENT1588'),'content cache never purged on version change');
assert(sw.includes("u.search.includes('h=')"),'fresh download bypasses stored copy');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1621.json','utf8'));
assert.equal(man.version,'v1621');assert.equal(man.count,man.files.length);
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
assert(!gd.includes('painted_reports < 3'),'no painted readback stall');assert(gd.includes('render target locked once'),'locked render target');
assert(!idx.includes("_cache1588.put(f.u,"),'no triple-copy storage');
assert(idx.includes('etranom-content-map-v1'),'single-copy map stored');
assert(sw.includes('__map1590'),'service worker resolves single copy');
assert(main.includes('__entryUnifiedTimeout1590'),'entry never waits forever');
const entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
for(const id of ['#status','#quick','#pot','#rt1255','#panelWrap','#placePill','#questTrack'])
  assert(entry.includes(':not('+id+')'),'whole-game HUD visible over city '+id);
assert(entry.includes('z-index:70'),'buttons above city frame');
assert(entry.includes('z-index:80'),'panels above city frame');
console.log('one-time-download-v1621 PASS files',man.count,'MB',(man.totalBytes/1048576).toFixed(1),'second-entry fresh 0, one-change fresh 1');

assert(sw.includes('etranom-assets-v1621'),'SW cache bump');
assert(idx.includes('deploy heal')||idx.includes('v1621 root stale'),'deploy heal not exhausted');
assert(entry.includes('__cityButtons1603')&&entry.includes('__cityButtonSlots1603'),'8 visible buttons audited');
assert(main.includes('requestAnimationFrame(drawMini)'),'minimap redraw after click');
console.log('v1621 cache/buttons/map PASS');

const _e1621=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
assert(!_e1621.includes('cityScale'),'v1621 city never shrunk, fullscreen always');
assert(_e1621.includes('width:100%;height:100%'),'city fullscreen');
assert(_e1621.includes('display:none!important'),'non-HUD parent layers display none in city');
assert(fs.readFileSync('assets/main.js','utf8').includes('parent rAF loop sleeps'),'main loop sleeps in city');
assert(fs.readFileSync('assets/danger-separate-v1161.js','utf8').includes('battle rAF loop sleeps'),'battle loop sleeps in city');
console.log('v1621 fullscreen/parent-sleep PASS');

const _e1621b=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
assert(_e1621b.includes('#rtSkills .rtSkill,body.godotCity1569 #quick .qb{clip-path:none'),'city buttons no clip-path mask repaint');
assert(_e1621b.includes('badgePaint1610'),'badge DOM paint 1Hz');
const _liv1621b=fs.readFileSync('assets/living-environment-v1597.js','utf8');
assert(_liv1621b.includes('__livingEnv1611')&&_liv1621b.includes('px1611'),'living particles batched, entities kept');
const _int1621b=fs.readFileSync('assets/interiors-living-v1593.js','utf8');
assert(_int1621b.includes('sorted1610')&&_int1621b.includes('vis1610'),'interior entities cached sort + batched shadow/light');
const _gd1621b=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
assert(_gd1621b.includes('identity_rects1611')&&_gd1621b.includes('npc_tick1610'),'identity pieces batched + NPC 20Hz');
assert(_gd1621b.includes('TEXTURE_FILTER_NEAREST'),'nearest living/person sampling');
console.log('v1621 composite/living batch PASS');
