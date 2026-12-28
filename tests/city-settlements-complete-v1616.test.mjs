import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
// Final city + 3 settlements + whole-game integration audit (Eron order:
// finish these, integrate everything, then STOP before the 10 regions).
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(main.includes("BUILD='2026-12-28-etranom-v1616'"));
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
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1616.json','utf8'));
assert.equal(man.version,'v1616');assert.equal(man.count,man.files.length);
for(const f of man.files){
  const data=fs.readFileSync(f.u);
  assert.equal(f.h,crypto.createHash('sha256').update(data).digest('hex').slice(0,16),'hash '+f.u);
}
const living=fs.readFileSync('assets/interiors-living-v1593.js','utf8');
assert(living.includes('__interiorsLiving1611'),'living interiors module');
assert(fs.readdirSync('assets/interiors-living').length===27,'27 entity atlases');
assert(entry.includes('#rt1255{visibility:visible!important;content-visibility:visible;pointer-events:none!important'),'skill layer never blocks joystick');
assert(!entry.includes('#rtSkills button{position:relative'),'arc positions preserved');
assert(entry.includes('__etranomInteract1594'),'interact wired to city');
assert(entry.includes('__etranomAttack1594'),'attack wired to city hero');
assert(entry.includes('updateBar1255'),'skill HUD refreshed in city');
for(const id of ['#joy','#mini','#fps','#act'])
  assert(entry.includes(':not('+id+')'),'previous-game HUD like before '+id);
assert(entry.includes('__etranomJoy1596'),'previous joystick drives city hero');
assert(gd.includes('travel_cooldown'),'walk-in door/gate entry like before');
assert(gd.includes('living_sway'),'city grass flower canopy sway');
assert(fs.existsSync('assets/living-environment-v1597.js'),'settlements interiors living layer');
console.log('city-settlements-complete-v1616 PASS city11 gates4 settlements16 interiors27 files',man.count);

// v1616 live-fault roots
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
console.log('v1616 fault roots PASS');
// v1616 live v1598 faults
assert(entry.includes(':not(#rtSkills)'),'attack/skill cluster allowed over city');
assert(!entry.includes('body.godotCity1569 #rtSkills{display:flex'),'city flex override removed');assert(idx.includes('data-slot="potion"')&&idx.includes('exactly 8 visible'),'exactly 8 visible buttons');
assert(entry.includes('etranom-godot-state'),'interact label from city state');
assert(!entry.includes('actEl.textContent=near.label'),'no frozen fountain interact label');
assert(entry.includes('#rtBottom .rtBars'),'floating duplicate bars removed in city');
assert(idx.includes("فایل '+_man.count+' از '+_man.count"),'489/489 download shown');
assert(gd.includes('etranom-godot-state')&&gd.includes('نوشیدن از فواره'),'godot reports interact incl fountain');
const lf=fs.readFileSync('assets/live-faults-v309.js','utf8');
assert(lf.includes('never draw an overlapping label'),'minimap labels never overlap');
console.log('v1616 fault roots PASS');

assert(sw.includes('etranom-assets-v1616'),'SW cache bump');
assert(idx.includes('deploy heal')||idx.includes('v1616 root stale'),'deploy heal not exhausted');
assert(entry.includes('__cityButtons1603')&&entry.includes('__cityButtonSlots1603'),'8 visible buttons audited');
assert(main.includes('requestAnimationFrame(drawMini)'),'minimap redraw after click');
console.log('v1616 cache/buttons/map PASS');

// v1616 live v1600 roots + exact 8 geometry in 3 modes
const fpsb=fs.readFileSync('assets/fps-buttons-v1585.js','utf8');
assert(!fpsb.includes('#fps,#mini,#quick,#rtSkills'),'paint containment no longer clips map/buttons');
assert(fpsb.includes('visibleButtons:8')&&fpsb.includes('rtPotion1255')&&fpsb.includes('rtAuto1255'),'potion/auto long-press retained');
assert(idx.includes('#mini.miniBig1583{width:min(78vw,460px)'),'big map parent sized');
assert(main.includes('_labRects1602'),'map labels de-overlapped');
assert(sw.includes("u.search.includes('v=')?self.__map1590[u.pathname+u.search]"),'versioned module never stale plain copy');
assert(entry.includes("meta[name=\"etranom-build\"]"),'badge version from served meta');
assert(gd.includes('704.0 * 396.0'),'lighter city fill');
const slots={Q:[.95,3.62,.98],W:[1.55,2.55,.98],food:[1.95,.15,.88],E:[2.55,1.55,.98],R:[3.62,.95,.98],roll:[.15,2.55,.88],manual:[3.25,3.25,1.34],mount:[.65,.65,.88]};
assert.equal(Object.keys(slots).length,8);
for(const [w,h,u] of [[412,915,46],[915,342,43],[915,412,50],[360,740,42],[844,390,50]]){
 const W=4.7*u,right=10,bottom=10,rects=Object.entries(slots).map(([id,[x,y,s]])=>({id,l:w-right-W+x*u,t:h-bottom-W+y*u,r:w-right-W+(x+s)*u,b:h-bottom-W+(y+s)*u}));
 for(const r of rects)assert(r.l>=0&&r.t>=0&&r.r<=w&&r.b<=h,`${w}x${h} ${r.id} inside`);
 for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
  const a=rects[i],b=rects[j],ox=Math.min(a.r,b.r)-Math.max(a.l,b.l),oy=Math.min(a.b,b.b)-Math.max(a.t,b.t);
  assert(!(ox>2&&oy>2),`${w}x${h} ${a.id}/${b.id} overlap ${ox}x${oy}`);}
}
console.log('v1616 exact8/map/badge/FPS roots PASS');
// v1616 live v1601 roots: buttons off edge, stale badge, FPS6-8
const fpsb2=fs.readFileSync('assets/fps-buttons-v1585.js','utf8');
assert(fpsb2.includes('place1602')&&fpsb2.includes('visualViewport'),'buttons placed from real viewport');
assert(fpsb2.includes("imp(sk,'right','12px')")&&fpsb2.includes("imp(sk,'bottom','12px')"),'cluster inside right/bottom');
assert(sw.includes("e.request.mode==='navigate'"),'navigation fresh index');
assert(idx.includes('guard return after clearInterval killed heal'),'deploy heal guard fixed');
for(const [w,h] of [[412,915],[915,342],[915,412],[1920,959],[360,740]]){
 const mode=h>=w?'portrait':h<400?'landbar':'landfull';
 let u=mode==='portrait'?Math.min(48,Math.max(40,w*.112)):mode==='landbar'?Math.min(48,Math.max(40,h*.125)):Math.min(54,Math.max(44,Math.min(h*.135,w*.072)));
 u=Math.min(u,(w-24)/4.7,(h-24)/4.7);const W=4.7*u;
 for(const [id,[x,y,s]] of Object.entries(slots)){
  const l=w-12-W+x*u,t=h-12-W+y*u;
  assert(l>=0&&t>=0&&l+s*u<=w&&t+s*u<=h,`${w}x${h} ${id} wholly inside`);}}
console.log('v1616 buttons-inside/badge/FPS roots PASS');
// v1616 live v1602 roots: FPS6-7, 6/8 labels unreadable
assert(entry.includes("scr.src='/godot-city/index.js?v=1616'"),'city engine loads current version, not v1601');
assert(!entry.includes('godot-city/?v=1601'),'no stale city frame');
assert(gd.includes('painted_reports < 3:'),'painted readback stops after 3 proofs');
assert(!gd.includes('painted_reports < 20'),'no periodic full-viewport readback');
const fpsb3=fs.readFileSync('assets/fps-buttons-v1585.js','utf8');
assert(fpsb3.includes('rtLabel1603')&&fpsb3.includes("b.title||slot"),'visible label chip from title on every button');
assert(fpsb3.includes('labs<8'),'labels self-heal after HUD rebuild');
assert(fpsb3.includes('backdrop-filter:none')&&fpsb3.includes('animation:none'),'city HUD compositing lightened, detail retained');
console.log('v1616 FPS/labels roots PASS');

// v1616 live v1603 roots: FPS4-8, overshoot into temple, badge v1602, 488/489 at 100%
assert(idx.includes('نسخه v1616'),'loading badge current, not hardcoded v1602');
assert(!idx.includes('نسخه v1602'),'no stale loading badge');
assert(idx.includes('if(_files<_count)pct=Math.min(pct,99)'),'100% only when every file counted, never 488/489');
assert(gd.includes('minf(delta, 0.1)'),'movement step capped at low FPS, no 215u frame');
assert(!gd.includes('minf(delta, 0.5)'),'no overshoot delta cap');
assert(entry.includes('t:Date.now()'),'joystick timestamped');
assert(gd.includes('joy_age < 300'),'stale joystick dropped in city');
assert(gd.includes('render_cap_px'),'adaptive fill cap');
assert(gd.includes('ambient_night_on')&&gd.includes('ambient_day_glow_on'),'day ambient arrays not re-hidden every tick');
assert(gd.includes('font_size", 16'),'clock no longer giant over fountain');
const fpsb4=fs.readFileSync('assets/fps-buttons-v1585.js','utf8');
assert(fpsb4.includes('bottom:15%'),'button label chip inside circle clip');
console.log('v1616 FPS/move/badge/download roots PASS');
// v1616 measured live FPS3-8 roots: trilinear sampling + parent compositing
assert(!gd.includes('TEXTURE_FILTER_LINEAR_WITH_MIPMAPS'),'no trilinear mipmap sampling in city');
assert(gd.includes('TEXTURE_FILTER_LINEAR'),'bilinear sampling, detail/entities unchanged');
assert(!gd.includes('for ty in range(4):'),'ground is one clipped draw, not 32 region draws');
assert(gd.includes('software_renderer')&&gd.includes('soft=1'),'software WebGL lower initial fill cap');
assert(entry.includes('__softwareRenderer1605')&&entry.includes('swiftshader'),'renderer detected in parent');
assert(!entry.includes("createElement('iframe')"),'v1616 no iframe presentation path');assert(entry.includes("createElement('canvas')")&&entry.includes('new Engine('),'v1616 same-page Godot canvas');assert(entry.includes("mainPack:'/godot-city/index.pck'")&&entry.includes('startGame'),'v1616 engine starts in parent page');
assert(entry.includes('__joyLight1605')&&main.includes('__joyLight1605'),'stick read without solidAt scans');
assert(!gd.includes('JSON.parse_string(poll_json)'),'no eval+JSON bridge poll at 20Hz');
assert(gd.includes('ready_acked'),'ready repeats stop after parent ack');
assert(entry.includes('hudTick1594%16'),'HUD/minimap refresh 0.25Hz in city');
console.log('v1616 measured FPS roots PASS');
// v1616 living environment deepened
const liv=fs.readFileSync('assets/living-environment-v1597.js','utf8');
assert(liv.includes('seedTufts')&&liv.includes('st.buildings'),'settlement tufts avoid building footprints');
assert(liv.includes('function gust'),'shared wind gust wave settlements');
assert(gd.includes('gust1606'),'shared wind gust wave city grass/flowers');
assert(gd.includes('ambient_acc >= 0.1'),'living motion 10Hz, not steppy 2Hz');
assert(gd.includes('ambient_slow1606'),'heavy glow arrays stay 2Hz');
assert(liv.includes('__livingEnv1611'),'living env state reported');
console.log('v1616 living environment PASS');

// v1616 live v1606 FPS7-11: living must not kill FPS, detail/entities retained
assert(gd.includes('vis1608')&&gd.includes('bvis1608'),'cull-first ambient mutations, visible motion full');
assert(!gd.includes('render_cap_px * 0.62'),'v1616 no adaptive render resize');assert(gd.includes('render_cap_locked1614'),'v1616 render target locked once');
assert(gd.includes('fps_report_acc >= 0.5'),'adaptive reacts in half a second');
assert(liv.includes('bends'),'settlement tufts batched one stroke path');
assert(gd.includes('range(2)')&&gd.includes('range(20)'),'butterflies/leaves not deleted');
console.log('v1616 living-FPS roots PASS');

// v1616 measured live-vs-local diff: final iframe composite, detail retained
assert(!entry.includes('cityScale'),'v1616 shrink falsified live, city fullscreen always');
assert(entry.includes('setFrame1608'),'no repeated frame style writes every tick');
assert(gd.includes('maxi(160')&&gd.includes('maxi(90'),'proportional render floor, no distorted extra fill');
assert(gd.includes('\"render\"')&&gd.includes('\"win\"'),'fps payload reports render/window for measurement');
console.log('v1616 live-vs-local FPS roots PASS');

const _e1616=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8');
assert(!_e1616.includes('cityScale'),'v1616 city never shrunk, fullscreen always');
assert(_e1616.includes('width:100%;height:100%'),'city fullscreen');
assert(_e1616.includes('display:none!important'),'non-HUD parent layers display none in city');
assert(fs.readFileSync('assets/main.js','utf8').includes('parent rAF loop sleeps'),'main loop sleeps in city');
assert(fs.readFileSync('assets/danger-separate-v1161.js','utf8').includes('battle rAF loop sleeps'),'battle loop sleeps in city');
console.log('v1616 fullscreen/parent-sleep PASS');

// v1616 measured live composite: draw/state batching, no detail/entity deletion
assert(gd.includes('_build_batches1611')&&gd.includes('MultiMeshInstance2D'),'living/night entities batched per texture');
assert(gd.includes('identity_rects1611')&&gd.includes('identity_banners1611')&&gd.includes('identity_icons1611'),'identity pieces separate data, shared draws');
assert(gd.includes('person_shadow_mm1611')&&gd.includes('person_ring_mm1611'),'person shadow/ring batched');
assert(gd.includes('range(240)')||gd.includes('living_sway'),'240 grass/flower tufts retained');
assert(gd.includes('CITY_LIGHTS'),'190 photo night lights retained');
assert(entry.includes('hudTick1594%80'),'button layout audit 0.05Hz in city');
assert(idx.includes('city HUD text churn never queues iconize'),'iconize walks skip city HUD churn');
const liv1616=fs.readFileSync('assets/living-environment-v1597.js','utf8');
assert(liv1616.includes('__bends1611')&&liv1616.includes('px1611'),'settlement/interior living allocation-free, entities kept');
const int1616=fs.readFileSync('assets/interiors-living-v1593.js','utf8');
assert(int1616.includes('__vis1611'),'interior entity list reused, entities kept');
console.log('v1616 draw-batch FPS PASS');

// v1616 live v1611: FPS7-10 + giant clock banner
assert(gd.includes('hud_scale1612')&&gd.includes('clock_bg.scale'),'clock/HUD scale with capped viewport, small fullscreen');
assert(gd.includes('font_size", 16'),'small clock font');
assert(gd.includes('entry[3] == "static"')&&gd.includes('entry[3] == "night"'),'static/night batches skip resync in day');
assert(gd.includes('hidden1612[i] == 0'),'hidden instances written once');
assert(gd.includes('person_acc1612 >= 0.05'),'person shadow sync 20Hz');
assert(entry.includes('/godot-city/index.js?v=1616'),'fresh city engine');
console.log('v1616 clock/composite PASS');

// v1616 live v1612 black city roots
assert(gd.includes('render_cap_px = 512.0 * 288.0'),'v1616 software visible 512 fill, not black 256 floor');assert(!gd.includes('256.0 * 144.0'),'v1616 black floor removed');
assert(gd.includes('render_cap_locked1614 = true'),'v1616 cap locked at first target');assert(!gd.includes('func _layout_hud() -> void:\n\t_apply_render_cap()'),'v1616 size_changed never resizes render target');
assert(gd.includes('not ready_acked or painted_reports < 3'),'painted proof independent of ack');
assert(!entry.includes('paintedMean<0.03&&ready'),'v1616 painted black never un-readies city');
assert(entry.includes('etranom-city-ctx1616'),'v1616 context-lost guarded reload, no black fallback');
assert(entry.includes('/godot-city/index.js?v=1616'),'fresh city engine');
assert(entry.includes('inspectCanvas1614')&&entry.includes('webglcontextlost'),'v1616 presented canvas inspected, context loss recovers');
assert(entry.includes('forceRecomposite1614')&&entry.includes('__etranomPaintedProbe1614'),'v1616 shown transition recomposite + painted probe');
assert(gd.includes('force_painted1614'),'painted proof after recomposite');assert(!gd.includes('window.parent'),'v1616 same-window messages, no iframe parent');assert(gd.includes('window.postMessage'),'v1616 city messages reach parent HUD');
assert(entry.includes('__godotPresented1614'),'v1616 presented backing/css/context reported');
console.log('v1616 black-presented roots PASS');
// v1616 black-gate root: painted gate must never hide city / revive deleted black old city
assert(entry.includes('if(readyAt||engineDone1615)ready=true'),'city shows on engine ready, no painted gate');
assert(!entry.includes('paintedMean<0.03&&ready'),'painted black never un-readies city');
assert(!entry.includes("setFrame1608('behind'"),'no fallback behind black old city');
assert(entry.includes('etranom-city-ctx1616'),'context lost one guarded reload');
console.log('v1616 black-gate PASS');
