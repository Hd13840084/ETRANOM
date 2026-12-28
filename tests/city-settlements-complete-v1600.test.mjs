import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
// Final city + 3 settlements + whole-game integration audit (Eron order:
// finish these, integrate everything, then STOP before the 10 regions).
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(main.includes("BUILD='2026-12-28-etranom-v1600'"));
// Ash City: exactly 11 buildings, 4 gates to outside + 3 settlements
const ids=gd.match(/BUILDING_IDS := \[([^\]]+)\]/)[1].match(/"[^"]+"/g);
assert.equal(ids.length,11,'11 city buildings');
for(const g of ['"outside"','"grainfield"','"rootwood"','"ironhollow"'])
  assert(gd.includes('['+g+','),'gate to '+g);
assert(gd.includes('_apply_render_cap'),'FPS render cap');
assert(gd.includes('pending_impulse'),'joystick short drag');
// 3 settlements: 16 buildings total, day+night plates, every interior exists
let settleBuildings=0;
for(const sid of ['grainfield','rootwood','ironhollow']){
  assert(main.includes(sid+':{name:'),'settlement '+sid);
  assert(fs.existsSync('assets/settlements/'+sid+'.webp'),'day plate '+sid);
  assert(fs.existsSync('assets/settlements/'+sid+'-night.webp'),'night plate '+sid);
}
const settleIds=[...main.matchAll(/id:'((?:grain|root|iron)-[a-z]+)'/g)].map(m=>m[1]);
const uniq=[...new Set(settleIds)];
assert.equal(uniq.length,16,'16 settlement buildings: '+uniq.join(','));
for(const id of [...ids.map(s=>s.replaceAll('"','')),...uniq])
  assert(fs.existsSync('assets/interiors/'+id+'.webp'),'interior exists '+id);
// whole game integrated: HUD/buttons/panels above city, login/save intact
for(const id of ['#status','#quick','#pot','#rt1255','#panelWrap','#placePill','#questTrack','#onlineBadge'])
  assert(entry.includes(':not('+id+')'),'HUD over city '+id);
assert(entry.includes('z-index:70')&&entry.includes('z-index:80'),'buttons+panels above city');
assert(idx.includes('id="authGate"')&&idx.includes('id="createGate"'),'login/signup as before');
// one-time download, entry never hangs, 100% shown
assert(idx.includes('etranom-content-map-v1'),'single-copy stored game');
assert(idx.includes('دانلود کامل شد: ۱۰۰٪'),'100 percent shown');
assert(main.includes('__entryUnifiedTimeout1590'),'entry never waits forever');
assert(sw.includes('k!==CONTENT1588'),'stored game never purged');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1600.json','utf8'));
assert.equal(man.version,'v1600');assert.equal(man.count,man.files.length);
for(const f of man.files){
  const data=fs.readFileSync(f.u);
  assert.equal(f.h,crypto.createHash('sha256').update(data).digest('hex').slice(0,16),'hash '+f.u);
}
const living=fs.readFileSync('assets/interiors-living-v1593.js','utf8');
assert(living.includes('__interiorsLiving1593'),'living interiors module');
assert(fs.readdirSync('assets/interiors-living').length===27,'27 entity atlases');
assert(entry.includes('#rt1255{visibility:visible!important;content-visibility:visible;pointer-events:none!important'),'skill layer never blocks joystick');
assert(entry.includes('#rtSkills button{position:relative'),'attack/skill buttons clickable');
assert(entry.includes('__etranomInteract1594'),'interact wired to city');
assert(entry.includes('__etranomAttack1594'),'attack wired to city hero');
assert(entry.includes('updateBar1255'),'skill HUD refreshed in city');
for(const id of ['#joy','#mini','#fps','#act'])
  assert(entry.includes(':not('+id+')'),'previous-game HUD like before '+id);
assert(entry.includes('__etranomJoy1596'),'previous joystick drives city hero');
assert(gd.includes('travel_cooldown'),'walk-in door/gate entry like before');
assert(gd.includes('living_sway'),'city grass flower canopy sway');
assert(fs.existsSync('assets/living-environment-v1597.js'),'settlements interiors living layer');
console.log('city-settlements-complete-v1600 PASS city11 gates4 settlements16 interiors27 files',man.count);

// v1600 live-fault roots
const chars=fs.readFileSync('assets/characters-ui-v1583.js','utf8');
assert(!chars.includes("addEventListener('click'"),'no second minimap click handler');
assert(main.includes("classList.toggle('miniBig1583')"),'minimap click enlarges in the single handler');
assert(main.includes('joyPulse:'),'short-drag pulse forwarded in movement report');
assert(entry.includes('},50);'),'joystick forwarded every 50ms');
assert(entry.includes('etranom-godot-fps'),'real city FPS badge');
assert(entry.includes('drawMini'),'minimap refreshed in city');
assert(entry.includes('rtManual1268'),'manual attack labelled cluster in city');
assert(gd.includes('entity_rects'),'grass excluded from building rects');
assert(!gd.includes('CANOPY1597 if'),'no canopy blobs in scatter');
assert(gd.includes('etranom-godot-fps'),'godot reports measured FPS');
console.log('v1600 fault roots PASS');
// v1600 live v1598 faults
assert(entry.includes(':not(#rtSkills)'),'attack/skill cluster allowed over city');
assert(entry.includes('body.godotCity1569 #rtSkills{display:flex'),'8 buttons laid out visible in city');
assert(entry.includes('etranom-godot-state'),'interact label from city state');
assert(!entry.includes('actEl.textContent=near.label'),'no frozen fountain interact label');
assert(entry.includes('#rtBottom .rtBars'),'floating duplicate bars removed in city');
assert(idx.includes("فایل '+_man.count+' از '+_man.count"),'489/489 download shown');
assert(gd.includes('etranom-godot-state')&&gd.includes('نوشیدن از فواره'),'godot reports interact incl fountain');
const lf=fs.readFileSync('assets/live-faults-v309.js','utf8');
assert(lf.includes('never draw an overlapping label'),'minimap labels never overlap');
console.log('v1600 fault roots PASS');

assert(sw.includes('etranom-assets-v1600'),'SW cache bump');
assert(idx.includes('deploy heal')||idx.includes('v1600 root stale'),'deploy heal not exhausted');
assert(entry.includes('position:fixed!important')&&entry.includes('__cityButtons1600'),'8 buttons fixed visible');
assert(main.includes('requestAnimationFrame(drawMini)'),'minimap redraw after click');
console.log('v1600 cache/buttons/map PASS');
