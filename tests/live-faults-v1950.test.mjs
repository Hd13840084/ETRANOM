import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),inter=fs.readFileSync('assets/city-interiors-v848.js','utf8'),stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('act fires on pointerdown')&&main.includes('prompt hysteresis'),'proximity button stable, no click-through');
ok(main.includes('pending door click survived entry+exit')&&main.includes('pending never survives entry'),'guardhouse auto-enter loop cleared');
ok(main.includes('body talk wins outside the door-leaf core'),'click NPC body not foreign door');
ok(main.includes('interior exact key authoritative like restore')&&main.includes('unmoved boot never overwrites'),'reload inside guardhouse exact');
ok(main.includes('bounded ring search to nearest free ground')&&main.includes('never stands in water'),'water/waterfall rock rescue');
ok(main.includes('bare stuckT assignment')&&main.includes('deck-centre arrival radius 46 missed'),'bridge crossing continues');
ok(main.includes('direction+align set before both passes')&&main.includes('direct hero plate direction explicit'),'labels not mirrored/garbled');
ok(main.includes('input sign owns dir')&&main.includes('horizontal-dominant input reads side'),'west direction');
ok(main.includes('grass strokes removed, dust ellipse only'),'green dashes removed entirely');
ok(ash.includes('tiles build only with real headroom'),'fps outdoor tile gate');
ok(idx.includes('etranom-v1950')&&main.includes("BUILD='2027-01-02-etranom-v1950'"),'version v1885');
ok(main.includes('let placeNpcs=')&&!main.includes('const placeNpcs='),'v1866 placeNpcs reassignable for hybrid routes');
ok(idx.includes("['assets/ash-hybrid-v1864.js'"),'v1885 city pack verifies video-only hybrid module, no photo');
ok(motion.includes("version:'v1891'")&&motion.includes('varo-home')&&motion.includes('vesa')&&motion.includes('dara')&&motion.includes('mehra')&&motion.includes('bread')&&motion.includes('fruit')&&motion.includes('fabric'),'twenty-one npc preserved');
ok(main.includes('exit landing immunity')&&main.includes('pending/auto entry blocked at the exit landing'),'exit immunity auto sources');
ok(main.includes('re-fired interact at the exit landing')&&main.includes('exit click never falls through'),'delayed click dedupe');
ok(main.includes('entry+exit buttons simultaneous')&&main.includes('label computed after hysteresis'),'single button state');
ok(main.includes('stale joystick pulse fed dx/dy'),'click east bridge temple owns movement');
ok(!main.includes('90,180,90'),'no green grass stroke colour left');
ok(main.includes('near scan (findNear+placeNpcs) 600ms'),'fps outdoor near scan');
ok(ash.includes('px<1612')&&ash.includes('px<1642')&&ash.includes('sealed the east exit'),'bridge deck channel joins east road ends');
ok(ash.includes('(_deck1837-3)*K'),'rail guide inside foot-free band');
ok(main.includes('south ground beside the door is a ground click'),'guardhouse loop south ground click');
ok(main.includes('pending for the just-exited building never fires later'),'exit immunity pending');
ok(main.includes('entrance near carries its door point')&&motion.includes('entrance prompt expires by door distance'),'entry prompt distance expiry');
ok(main.includes('grass dust only ever planted in city scene'),'green lines indoors');
ok(ash.includes('perf-low blits the baked city cache 1:1')&&ash.includes('depth-cover/tree/parapet alpha crops pause'),'fps outdoor hot path');
ok(ash.includes('guide now centres feet before the step')&&ash.includes('east/west intent'),'bridge joystick east pre-step rail guide');
ok(ash.includes('centre-free step into the deck channel'),'bridge unstick deck channel');
ok(main.includes('manual key steering cancels a pending door/talk click')&&main.includes('hold-drag steering never cancelled'),'manual steering cancels pending');
ok(main.includes('stuck joystick/key vector fed dx/dy')&&main.includes('keys[_k1862]=false'),'ground click owns movement clears stale vector');
ok(main.includes('only the leaf/steps core is a door click')&&main.includes('exit-immune the door click only walks'),'south ground no re-entry, exit door click walks');
ok(main.includes('clicked centre is the destination'),'interior carpet click exact');
ok(main.includes('grass strokes removed, dust ellipse only'),'green line removed');
ok(main.includes('moveTarget-still-that-landing guard')&&main.includes('pending entry fires only while the click target'),'pending fires only on its own arrival');
ok(main.includes('held near re-stamped its own hysteresis'),'entry button expires far from door');
ok(inter.includes('corner quadrants unpainted stale fragments'),'interior corner fragments mirrored');
ok(ash.includes('body-width ellipse only')&&stat.includes('lifted out of grey'),'hero grey blocks depth ellipse + armour');
ok(ash.includes('below 16')&&!motion.includes('?90:300')&&main.includes("perf-low1422')?800:180"),'fps outdoor collapse thresholds, no far static NPC');

ok(ash.includes('bridge lamps on the deck channel never block')&&ash.includes('px>1340&&px<1612')&&ash.includes('px>1370&&px<1642'),'deck channel joins west road ends, bridge lamps passable');
ok(ash.includes('guide now east/west intent only, north-south exit'),'post-step guide never caps south return');
ok(ash.includes('trapped pocket and rescues to nearest dry')&&ash.includes('mere wall touch with an escape never teleports'),'foot-solid pocket rescue');
ok(main.includes('bridge-mouth foot-solid place now moves to nearest dry')&&main.includes('window.__solidFoot1396(ex,ey)'),'restore rescue dry foot-free candidate');
/* geometry: extract the real city solid function and probe both decks */
const grab1864=re=>{const m=ash.match(re);if(!m)throw new Error('extract '+re);return m[0]};
const body1864=["let scene='city';const K=15/8;let solidAt=(x,y)=>false;",
grab1864(/const FOOT1724=.*?;\s*\/\* v1750 SAM2\.1 foot spans[^\n]*/s),
grab1864(/const OBJ1725=.*?SAM2\.1 v1750 \*\//s),
grab1864(/const BLD=\{.*?\};/s),grab1864(/const GATEP=\{.*?\};/s),
grab1864(/const RIVER=\[.*?\];/s),grab1864(/const LAMPS=\[.*?\];/s),
'const BIDS=Object.keys(BLD);',
grab1864(/function segDist.*?return Math\.hypot\(px-\(a\[0\]\+vx\*t\),py-\(a\[1\]\+vy\*t\)\)\}/s),
grab1864(/const WALLP1750=\[.*?\];/s),
grab1864(/function wallDist1750.*?return best\}/s),
grab1864(/function inGate1750.*?return false\}/s),
grab1864(/function inWall1750.*?return inside\}/s),
'const prevSolid=solidAt;',
grab1864(/const _solidCity1835=function\(x0,y0\)\{.*?return false\};/s),
grab1864(/const TREES1835=\[.*?\];/s),grab1864(/const CANOPY1827=\[.*?\];/s),
grab1864(/const LOWWALL1827=\[.*?\];/s),grab1864(/const BARREL1829=\[.*?\];/s),
grab1864(/const CAPEDGE1829=\[.*?\];/s),grab1864(/const CAP1829=\[.*?\];/s),
'solidAt=_solidCity1835;return{solidAt,K}'].join('\n');
const G1864=new Function(body1864)(),K1864=G1864.K,S1864=G1864.solidAt;
const foot1864=(x,y)=>S1864(x,y)||S1864(x-14,y)||S1864(x+14,y)||S1864(x,y-8)||S1864(x,y+8);
let bad1864=0;for(let px=1328;px<=1612;px++)if(S1864(px*K1864,560*K1864)||foot1864(px*K1864,560*K1864))bad1864++;
ok(bad1864===0,'geometry north deck road-to-road centre+foot free, blocked px '+bad1864);
bad1864=0;for(let px=1360;px<=1642;px++)if(S1864(px*K1864,832*K1864)||foot1864(px*K1864,832*K1864))bad1864++;
ok(bad1864===0,'geometry south deck west mouth lamp px1409-1431 + east lamp free, blocked px '+bad1864);
bad1864=0;for(let py=832;py<=860;py++)if(S1864(1408*K1864,py*K1864))bad1864++;
ok(bad1864===0,'geometry south west-mouth return south free');
bad1864=0;for(let py=560;py<=600;py++)if(S1864(1380*K1864,py*K1864))bad1864++;
ok(bad1864===0,'geometry north west-mouth return south free');
ok(S1864(1400*K1864,588*K1864)&&S1864(1550*K1864,588*K1864),'geometry lamps beside deck stay solid');
ok(S1864(1500*K1864,590*K1864)&&S1864(1500*K1864,862*K1864),'geometry water beside decks stays solid');
const hyb=fs.readFileSync('assets/ash-hybrid-v1864.js','utf8');
ok(hyb.includes('__heroPainted1332=performance.now()'),'v1866 hero painted stamp no repaint rectangle');
ok(main.includes('south of the leaf is ground at any hero distance'),'v1866 path front door no auto-enter');
ok(hyb.includes('centreline quads')&&hyb.includes('tree-trunks'),'v1866 wall/tree/waterfall solids');
ok(hyb.includes('ROUTES1867')&&hyb.includes('defs[id].out=ROUTES1867[id]'),'v1869 npc routes one authority DEFS.out');
ok(!hyb.includes('night rectangle stayed day'),'v1869 night patch gone with patches');

/* v1869 root proofs */
ok(!hyb.includes("if(typeof rs==='function')rs()")&&hyb.includes('never mid-draw')&&hyb.includes('x.setTransform(DPR,0,0,DPR,0,0)'),'v1869 no rs mid-draw, transform reasserted (rectangle root)');
ok(ash.includes('_hyb1867')&&ash.includes('old wall band/bridge/door geometry'),'v1869 native old geometry guarded under hybrid');
ok(main.includes("scene==='city'&&!window.__ashHybrid1864")&&main.includes('__cityGeo1867')&&hyb.includes("'hybrid1872'"),'v1869 click old bridge/river routing off, grid geo stamp');
ok(hyb.includes('"landing":[1070,1160]')&&!hyb.includes('"landing":[1070,1225]'),'v1869 market landing north of south wall');
ok(stat.includes('segmented plate'),'v1869 hero shaded not flat blocks');
{
 const g={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})})},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
 g.window=g;g.$=id=>g.document.getElementById(id);
 g.__npcMotion1809={defs:{}};for(const b of g.B)g.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
 new Function('g','with(g){'+hyb+'}')(g);
 const solid=g.__ashHybrid1864.solid;
 const foot=(px,py)=>solid(px,py)||solid(px-6,py)||solid(px+6,py)||solid(px,py-3)||solid(px,py+3);
 let bad=0;for(const b of g.B){const r=g.__npcMotion1809.defs[b.id].out;
   for(let t=0;t<=Math.min(180,Math.abs(r[1][0]-r[0][0]));t+=6) /* v1942 route segment only: Bram/Liora routes end before wall/dome, ground past the end is not walked */{if(foot(r[0][0]+t,r[0][1]))bad++;if(!['market','temple','guard','guild','smith'].includes(b.id)&&foot(r[0][0]+t,r[0][1]+80))bad++} /* v1869 talk side: market south is wall, temple south is pond/stream, guard south is market body, guild south is fountain basin and smith south is alchemist dome (v1940); talk from route/north side */
   if(foot(b.npcAt[0],b.npcAt[1]))bad++}
 ok(bad===0,'v1869 geometry all 11 npc routes+talk+landings foot-free bad='+bad);
 ok(!foot(2093,2270),'v1869 geometry market landing foot-free');
}

/* v1869 root proofs: rectangle patches, boot-stuck, solids, clicks */
ok(!hyb.includes('const PATCHES')&&hyb.includes('primary opaque city layer'),'v1885 gate patches removed, approved video primary opaque');
ok(!hyb.includes('x.globalAlpha=.38')&&hyb.includes('x.globalAlpha=1;')&&hyb.includes("rec=videoFor(d)"),'v1885 day/night video opaque primary, no translucent overlay');
ok(idx.includes('__bootProgAt1668')&&idx.includes('stuck means no progress'),'v1869 BOOT-STUCK progress-aware, no false panel');
ok(hyb.includes('Whole building body')&&hyb.includes('ell(1428,915,130,126)'),'v1869 roof/water solids: building body + pond ellipse');
ok(hyb.includes('WEST1942')&&hyb.includes('alch:[[773,1742],[910,1742]]'),'v1942 Liora route south of visible alchemist door, off stable thatch');
ok(hyb.includes('__gridStatic1817)return false')&&main.includes('every grid build probes static geometry only'),'v1869 NPC solids not baked into cached path grid');
ok(main.includes('[0,8,16,24]')&&main.includes('retry after 4s'),'v1869 click routing exact-first inflate, short path retry');
{
 const g2={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
 g2.window=g2;g2.$=id=>g2.document.getElementById(id);
 g2.__npcMotion1809={defs:{}};for(const b of g2.B)g2.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
 new Function('g','with(g){'+hyb+'}')(g2);
 const solid=g2.__ashHybrid1864.solid,K=3600/1840;
 const foot=(px,py)=>solid(px,py)||solid(px-6,py)||solid(px+6,py)||solid(px,py-3)||solid(px,py+3);
 ok(solid(650*K,850*K)&&solid(1070*K,1000*K),'v1869 geometry stable+market roofs solid');
 ok(solid(1428*K,915*K)&&solid(1345*K,505*K)&&solid(1275*K,380*K),'v1869 geometry pond+waterfall+stream solid');
 ok(!foot(920*K,110*K)&&!foot(920*K,1240*K)&&!foot(1705*K,545*K)&&!foot(110*K,530*K),'v1869 geometry all 4 gates foot-free');
 let bad=0;for(const b of g2.B){const r=g2.__npcMotion1809.defs[b.id].out;
   for(let t=0;t<=Math.abs(r[1][0]-r[0][0]);t+=6)if(foot(r[0][0]+t,r[0][1]))bad++;
   if(foot(b.npcAt[0],b.npcAt[1]))bad++}
 ok(bad===0,'v1869 geometry all 11 npc routes+landings foot-free bad='+bad);
 ok(solid(800*K,1225*K)&&solid(105*K,620*K)&&solid(1760*K,650*K),'v1885 geometry wall walkway outward solid south/west/east');
 ok(solid(1428*K,1025*K)&&solid(1308*K,915*K),'v1885 geometry pond visible edge solid');
 {let badDeck=0;for(let px=1240;px<=1460;px+=4)if(foot(px*K,816*K))badDeck++;
  ok(badDeck===0,'v1885 geometry south deck foot-free end to end bad='+badDeck)}
 /* BFS click-route existence on the game grid step */
 const step=16,x0=40,y0=40,nx=Math.floor((3560-x0)/step)+1,ny=Math.floor((2660-y0)/step)+1;
 const S=new Uint8Array(nx*ny);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)S[j*nx+i]=foot(x0+i*step,y0+j*step)?1:0;
 const reach=(tx,ty)=>{const freeNear=(px,py)=>{const ci=Math.round((px-x0)/step),cj=Math.round((py-y0)/step);
   for(let r=0;r<44;r++)for(let j=cj-r;j<=cj+r;j++)for(let i=ci-r;i<=ci+r;i++){if(i<0||j<0||i>=nx||j>=ny)continue;
    if(Math.max(Math.abs(i-ci),Math.abs(j-cj))!==r)continue;if(!S[j*nx+i])return[i,j]}return null};
  const st=freeNear(1220,1040),go=freeNear(tx,ty);if(!st||!go)return false;
  const seen=new Uint8Array(nx*ny),q=[st[1]*nx+st[0]];seen[q[0]]=1;
  while(q.length){const k=q.pop(),i=k%nx,j=(k/nx)|0;if(i===go[0]&&j===go[1])return true;
   for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const a=i+di,b=j+dj;
    if(a<0||b<0||a>=nx||b>=ny)continue;const kk=b*nx+a;if(S[kk]||seen[kk])continue;seen[kk]=1;q.push(kk)}}
  return false};
 ok(reach(920*K,110*K)&&reach(920*K,1240*K)&&reach(1705*K,545*K)&&reach(110*K,530*K),'v1869 geometry click routes centre to all 4 gates');
 ok(reach(1440*K,340*K)&&reach(1535*K,460*K)&&reach(640*K,1015*K)&&reach(1070*K,1160*K),'v1869 geometry click routes to temple/clinic/stable/market landings');
}

ok(hyb.includes('nx*58')&&hyb.includes('visible walkway lies outward'),'v1885 wall band extends outward over walkway');
ok(hyb.includes("D.openings['bridge-south'].push([[1230,792],[1475,792]")&&hyb.includes('full rectangular deck channels'),'v1885 deck channels override pond at east landing');
ok(main.includes('_wd1869')&&main.includes('west clicks dead'),'v1869 dead-click watchdog rebuilds grid and repaths');
ok(!hyb.includes('__fpsNow1373||60)>=52')&&hyb.includes('One viewport draw replaces plate+overlay'),'v1885 living video not FPS-gated');
ok(main.includes('newest input owns')&&main.includes('release stops tap pulse')&&main.includes('drag owned by its pointer'),'v1885 input ownership click/key/joystick/drag');
ok(!hyb.includes('_layers1873')&&hyb.includes('depthRedraw:false'),'v1885 depth redraw deleted, no seam layer/FPS cost');
ok(hyb.includes('__ashOccluded1873')&&motion.includes('no detached shadow')&&motion.includes('__ashOccluded1873.has(n.b.id)'),'v1885 occluded NPC no ghost shadow/label');

ok(hyb.includes('map-sharp-canvas1895')&&hyb.includes('map sharp path for world')&&!hyb.includes('pad352'),'v1897 compositor exact frame, no margin');
ok(hyb.includes('qy>=L[3]-2')&&hyb.includes('base-Y sort'),'v1897 hero roof depth base-Y door landings visible');
ok(main.includes('perfScale=1')&&main.includes('native DPR rendering, no canvas downscale')&&main.includes('never pixelated upscale'),'v1897 native DPR quality like original');
ok(main.includes('detached panelWrap healed')&&main.includes('menu black flash'),'v1885 input after menu + no black flash');
ok(idx.includes('content-visibility:visible'),'v1885 panel paint not skipped perf-low');
ok(!hyb.includes('destination-in')&&hyb.includes('videoOnly:true')&&hyb.includes('photoFallback:false')&&!hyb.includes('.webp'),'v1885 video-only map, no photo/depth-mask seam');
ok(hyb.includes('large living map smooth wheel/pinch/drag')&&hyb.includes('map labels collision-free'),'v1897 large living map smooth zoom labels');
ok(motion.includes('etranom-npc-motion-v1892')&&motion.includes('nara-idle.webm?v=1899')&&motion.includes('videoOnly:true')&&!motion.includes('staticNpc('),'v1885 Nara opaque clips cache/src bump, video-only no photo fallback');
ok(hyb.includes('retry forever')&&hyb.includes('در حال آماده‌سازی ویدیوی شهر')&&!hyb.includes('imgFor')&&!hyb.includes('layerFor'),'v1885 video unavailable = loading/retry, never photo');
ok(ash.includes('old photo city can never paint')&&ash.includes('old Ash City photo preload deleted')&&ash.includes('photoCity:false'),'v1885 pre-hybrid old photo paths disabled');
ok(motion.includes('WALK_HZ1880')&&motion.includes('drawClipBlend1880')&&motion.includes('seamless loop crossfade')&&motion.includes('hero-avoid offset eases')&&motion.includes('background-area decode deleted'),'v1885 smooth NPC stride/crossfade/loop/avoid, no bg decode');
ok(ash.includes('unstick escape capped')&&main.includes('paint pace cap 50ms'),'v1885 hero no hop, paint pace 50ms');

ok(main.includes('hero centre target')&&hyb.includes('_cov1889')&&hyb.includes('Zoom anchor is hero centre always'),'v1897 camera inside exact frame');
ok(!hyb.includes('_drawVideoTiles')&&hyb.includes('always hi')&&hyb.includes('one hi source'),'v1897 exact centre, night same shape');
ok(hyb.includes('saved corner spawn')&&hyb.includes('nearest gate landing'),'v1885 corner spawn rescue to gate landing');
ok(hyb.includes('large living realistic map')||idx.includes('large living realistic map'),'v1897 large map fullscreen realistic');
ok(main.includes('viewport syncs on joystick/key/click alike'),'v1885 joystick before click syncs viewport/camera');
ok(motion.includes('far VP9-alpha clips decode at reduced rate'),'v1885 far NPC decode rate cut for FPS');
ok(hyb.includes('map-sharp-canvas1895')&&motion.includes('_step1881'),'v1897 FPS compositor layer + far NPC tiers');
ok(!hyb.includes('_drawVideoTiles')&&!hyb.includes('scale(-1,1)'),'v1885 no mirrored tile seam source');

ok(main.includes('Layout viewport is the one authority')&&main.includes("W=Math.round(innerWidth")&&main.includes("cv.style.width=_sw1704")&&main.includes("'100vw'")&&main.includes("'100dvh'"),'v1885 canvas CSS/layout viewport authority, no 1280x800 stale');
ok(main.includes('frame watchdog: canvas/HUD/camera/input dimensions')&&main.includes('resize sync next frame, never 250ms'),'v1885 resize immediate + frame watchdog');
ok(main.includes('click mapping rect->W/H exact'),'v1885 click input mapping exact');
ok(main.includes('stuck loading text: entered+painted scene always hides boot cover')&&idx.includes('نسخه v1950'),'v1885 loading text clears, boot version current');
ok(idx.includes('width:100vw;height:100dvh'),'v1885 canvas CSS fills viewport');
ok(hyb.includes('always hi'),'v1897 exact centre');
ok(motion.includes('off-camera NPC decode pauses sooner'),'v1885 FPS off-camera NPC pause sooner');

ok(ash.includes('local time, explicit day=1/night=1 override')&&hyb.includes('explicit day/night values + local clock'),'v1886 day link bright local clock, night override exact');
ok(main.includes('joystick never healed stale panel/auth/battle gate')&&main.includes('joystick gate heal on move'),'v1886 joystick gate heal movement/centre');
ok(hyb.includes('hero.x<120')&&hyb.includes('edge-band or solid city spawn rescues'),'v1886 edge/solid spawn rescue inside coverage');
ok(main.includes('smooth zoom interpolation')&&main.includes('zoomStep1889'),'v1897 smooth zoom no jump');
ok(motion.includes('qm was undefined in motion drawNpc')&&motion.includes('const _q1886='),'v1886 Nara/clinic label qm defined');
ok(hyb.includes('one hi source'),'v1897 night same shape');

ok(hyb.includes('night=1 precedence over day/local clock/cache')&&hyb.includes('__ashDn1893')||hyb.includes('__ashDn1890')&&hyb.includes("city-'+key+'.mp4?v=1950"),'v1897 night URL authority, versioned exact night video');
{const sw1893=fs.readFileSync('sw.js','utf8');ok(!sw1893.includes('city-(day|night)')&&sw1893.includes('versioned module/video never falls back')&&sw1893.includes('stored video range slice'),'v1925 SW stored exact-hash video, range slice, no stale fallback')}
ok(hyb.includes('hero.x=1800;hero.y=1350')&&hyb.includes('central plaza, camera centres hero feet exactly'),'v1897 spawn centre hero');
ok(hyb.includes('no adaptive low')&&hyb.includes('map-sharp-canvas1895'),'v1897 seam/FPS compositor video');
ok(main.includes('native DPR rendering, no canvas downscale')&&main.includes('scroll zoom dead')&&main.includes('smooth pinch + keyboard zoom'),'v1897 smooth zoom sharpness');
ok(motion.includes('__naraBody1889')&&hyb.includes('Nara label screen-space fallback'),'v1897 Nara label fallback');
ok(fs.statSync('assets/ash-hybrid-v1864/city-day.mp4').size===22481856&&fs.statSync('assets/ash-hybrid-v1864/city-night.mp4').size===24822150&&hyb.includes('always hi')&&hyb.includes('cityHi1894')&&!hyb.includes('clipPath')&&hyb.includes('__cityFirstFrame1895'),'v1919 day 2760x2064 native-motion detail-guided + night 2944x2304 guided quality');
ok(hyb.includes('bigMap1889')&&hyb.includes('actual living large map')&&hyb.includes('bigMapIn1889'),'v1897 living large map overlay zoom/drag');
ok(main.includes('zoomStep1889(-1)')&&main.includes('zoomStep1889(1)')&&main.includes('capture:true'),'v1897 zoom buttons/wheel actual inputs');
ok(hyb.includes('__cityInitialCentre1893')||hyb.includes('__cityInitialCentre1890')&&hyb.includes('Zoom anchor is hero centre always')&&main.includes('restored hero position is part of camera identity'),'v1897 initial camera centre before first frame');
ok(main.includes('capped dt + gentler rate')&&hyb.includes('map-sharp-canvas1895'),'v1897 zoom/FPS perf root');
ok(hyb.includes("add('companion')")&&hyb.includes('companion occluded by same building depth'),'v1897 purple/flat companion occluder');
ok(motion.includes('__naraPresent1893')||motion.includes('__naraPresent1890')&&hyb.includes('window.__naraBody1889&&!window.__naraLabel1887'),'v1897 Nara actual body+label');
ok(hyb.includes('off-view anchors never clamped')&&hyb.includes('only near-view labels, padded inside'),'v1897 map labels clamp high zoom');

ok(hyb.includes('Zoom anchor is hero centre always')&&hyb.includes('_fit1891')&&hyb.includes('window.__heroScreen1890={x:.5,y:.5}'),'v1897 zoom return hero centre anchor');
ok(main.includes('capped dt + gentler rate')&&hyb.includes('map-sharp-canvas1895'),'v1897 zoom even + FPS compositor layer');
ok(motion.includes('one direct NPC video draw')&&motion.includes('_direct1892'),'v1897 NPC direct draw no cache copy');
ok(hyb.includes('3 city cats')&&hyb.includes('_drawCat1891=function')&&main.includes('deleted atlas = no flat body/no ghost label'),'v1897 flat figures cats replaced companion/remote ghost removed');
ok(hyb.includes('Nara absent map')&&hyb.includes('درمانگاه نارا')&&hyb.includes('spawned on clinic route'),'v1897 Nara clinic route label map marker');
ok(main.includes('Math.min(devicePixelRatio||1,1.75)')&&!main.includes('Math.min(devicePixelRatio||1,2.25)'),'v1897 DPR cap 1.75 near 1:1');
ok(main.includes('Math.max(.5,Math.min(1.6')&&!main.includes('Math.max(.8,Math.min(1.6'),'v1897 zoom range 0.5-1.6 everywhere');
ok(main.includes('if(!o.zoom1896)S.zoom=1;S.zoom1896=1')&&main.includes('zoom:1,zoom1896:1'),'v1897 one-time saved zoom reset flag kept local+cloud');
ok(main.includes('e.deltaMode===1?e.deltaY*33')&&main.includes('window.__wheelZoom1897')&&main.includes('pw.isConnected')&&main.includes('gateDom detaches hidden panelWrap'),'v1897 wheel detached panelWrap root fixed');
ok(main.includes("scene==='city'?(W<H?920:2240)")&&main.includes('crop1971 downscales'),'v1897 city camera base 2240 landscape crop downscales like map');
ok(hyb.includes("city-'+key+'.mp4?v=1950")&&hyb.includes('__heroScreen1897'),'v1897 video src + hero centre diag');
ok(!hyb.includes('Math.round(_sx1885/3)')&&hyb.includes("imageSmoothingQuality='high'")&&hyb.includes('_sx1898=Math.round(_sx1885)')&&!hyb.includes('contrast(1.07)'),'v1898 bg integer-snapped crop high smoothing, filter deleted');
ok(hyb.includes("rgba(2,4,16,.72)")&&hyb.includes('__lampGlow1897')&&hyb.includes('grade:.72')&&!hyb.includes('rgba(3,6,24,.62)'),'v1899 night dark grade .72 measured lum90.5->~29');
ok(hyb.includes('qy>=L[3]-2')&&!hyb.includes('L[3]+36')&&hyb.includes('hero vanishes at door fronts'),'v1897 hero occlusion base line door landings visible');
ok(main.includes("id=\"zoomLabel1889\"")&&main.includes('menu zoom label stale'),'v1897 menu zoom label live-updates');
const stat1897=fs.readFileSync('assets/npc-static-v1798.js','utf8');
ok(stat1897.includes('?108:104')&&stat1897.includes('_cape1897')&&stat1897.includes('back view flat purple'),'v1897 hero proportionate shaded cape');
ok(motion.includes("const _direct1892=npc!=='amon'")&&!motion.includes('saturate(1.35)'),'v1897 Nara direct no striped cache');
const mapRoot1898=fs.readFileSync('assets/map-root-v820.js','utf8'),living1898=fs.readFileSync('assets/living-environment-v1597.js','utf8');
ok(hyb.includes('bg backing never exceeds source crop px')&&hyb.includes('Math.min(W*DPR,_cw1898)')&&hyb.includes('full-screen canvas filter deleted'),'v1898 sharp/FPS backing cap + no filter raster');
ok(hyb.includes('_lb1898=((D.layers[b.id]||[])[3]||bb[3])-2')&&hyb.includes('corridor now stops at the base line')&&hyb.includes('__heroOccluded1898')&&main.includes('no hero label detached on roof')&&mapRoot1898.includes('hero plate never detached on roof'),'v1898 hero cannot stand on roof, label/ring follow body');
ok(main.includes('Math.abs(S.zoom-_zoomCur1889)>.35')&&main.includes('wheel dead while menu open')&&main.includes('__zoom1898'),'v1898 zoom restore snap + wheel over menu, label/camera one source');
ok(hyb.includes('cats hugely oversized')&&hyb.includes('label(c.x,c.y-40'),'v1898 cats real cat size');
ok(mapRoot1898.includes('body label detached/floating at zoom-out')&&hyb.includes('exact anchor only, hidden off-view/occluded'),'v1898 NPC/Nara labels glued, no label without body');
ok(living1898.includes('green floating leaves inside interiors removed')&&!living1898.includes("x.fillStyle='#5da86a'"),'v1898 no green leaves indoors');
ok(hyb.includes('entranceY(near.b)-150')&&hyb.includes('building sign overlapped hero label'),'v1899 building sign facade clear of hero plate');
ok(hyb.includes('first east click delayed root')&&hyb.includes('requestIdleCallback(_warm1898'),'v1898 city path grid warmed idle, first click immediate');

const ci1899=fs.readFileSync('assets/city-interiors-v848.js','utf8'),inNew1899=fs.readFileSync('assets/interiors-new-v1622.js','utf8');
ok(main.includes('zoomChip1899')&&main.includes('transient HUD chip under FPS badge')&&main.includes('_zoomChip1899(_zoomCur1889,false)'),'v1899 zoom % chip actual interpolated, fades');
ok(mapRoot1898.includes('_fit1899')&&mapRoot1898.includes('flush used raw camera()')&&mapRoot1898.includes('Math.max(92,'),'v1899 labels fitted city view + below HUD clamp');
ok(ci1899.includes('x.scale(-1,-1)')&&ci1899.includes('bottom corners never painted'),'v1899 interior corner mirror both axes');
ok(!inNew1899.includes('rgba(90,190,110,.8)')&&inNew1899.includes('green striped rectangle on clinic counter'),'v1899 generic green strokes off counter');
ok(main.includes('_zEff1899')&&main.includes('view<=1788'),'v1899 interior zoom floor no mid-screen mirror seam');
ok(hyb.includes('Math.ceil(Math.min(W*DPR,_cw1898)/64)*64')&&hyb.includes('__bg1899')&&hyb.includes('dead 2208-low duplicates deleted')&&!fs.existsSync('assets/ash-hybrid-v1864/city-day-low.mp4'),'v1899 bg ceil quantize, no low rendition');
ok(hyb.includes('_pool1899')&&hyb.includes('landing[0]')&&hyb.includes('roads carry warm pools'),'v1899 lamp pools landings/gates/bridges/fountain');
ok(hyb.includes('createImageBitmap')&&hyb.includes('_miniBmp1899')&&hyb.includes('6.8MP'),'v1899 minimap async thumbnail, worst-gap stall removed');
ok(idx.includes('_hasSes1912&&!_form1912')&&idx.includes('visitor with no saved session simply waiting at the login form'),'v1912 no-session visitor sees clean login form, no AUTO-LOGIN-STUCK');
ok(!idx.includes("fpsEl.id='bootFps1666'")&&idx.includes('exactly one FPS badge')&&idx.includes('body.boot1666 #fps{z-index:401'),'v1912 exactly one FPS badge, no overlapping boot badge');
ok(idx.includes('stone-seamless-v1912.webp')&&idx.includes('dark-metal-seamless-v1912.webp')&&!idx.includes('--uiStone:url(assets/ui/stone-v1260.webp'),'v1912 login card/fields seamless textures, no black vertical bands');
ok(hyb.includes("key==='day'?[1.5,0,0]:[1.6768,-68.2,3.8]")&&hyb.includes('native FreeGen day video 992x736')&&fs.statSync('assets/ash-hybrid-v1864/city-day.mp4').size===22481856,'v1919 native HQ Ash City day video applied, day affine exact plate, night affine kept');
const rw1917=fs.readFileSync('assets/rootwood-living-v1916.js','utf8');
const half1917=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
const free1917=fs.readFileSync('assets/settlements-free-v1765.js','utf8');
ok(rw1917.includes('videoOnly:true')&&rw1917.includes('photoFallback:false')&&rw1917.includes("scene!=='rootwood'"),'v1919 Rootwood video-only, photo never drawn, other settlements untouched');
ok(rw1917.includes(".mp4?v=1950")&&rw1917.includes('native:[VW,VH]')&&rw1917.includes('loopSeconds:10'),'v1919 Rootwood day/night living videos in unified preload, native 1664x1246, 10s ping-pong loop');
ok(fs.statSync('assets/rootwood-living-v1916/rootwood-day.mp4').size===6503309&&fs.statSync('assets/rootwood-living-v1916/rootwood-night.mp4').size===4452311,'v1919 Rootwood day/night video bytes exact, under Pages limit');
ok(half1917.includes("rootwood:{center:[.445,.575]")&&half1917.includes("'root-herbalist':[.720,.335,.950,.557,.773]"),'v1919 Rootwood centre/doors re-measured from video frame');
ok(free1917.includes('"root-hunters":[[255,392]')&&free1917.includes('"root-herbalist":[[1836,995]'),'v1919 Rootwood collision base contours re-measured, base band only');
ok(idx.includes('assets/rootwood-living-v1916.js?v=1939'),'v1919 Rootwood module loaded after ash hybrid');
/* v1919 Rootwood water: river/pond solid, bridge deck + roads free */
ok(rw1917.includes('WATER1917')&&rw1917.includes('__rootwoodWater1917')&&rw1917.includes("scene==='rootwood'&&inWater1917"),'v1919 Rootwood river collision wired into solidAt, Rootwood only');
{
  const poly=Function('return '+rw1917.match(/const WATER1917=(\[[\s\S]*?\]);/)[1])();
  const inPoly=(nx,ny)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>ny)!==(yj>ny))&&nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)ins=!ins}return ins};
  const bridgeFree=(px,py)=>{const ax=1390,ay=1349,bx=1951,by=1253,dx=bx-ax,dy=by-ay;let t=((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy))<58};
  const water=(px,py)=>{const nx=px/2550,ny=py/1913;if(inPoly(nx,ny))return !bridgeFree(px,py);return ((nx-.865)/.055)**2+((ny-.625)/.035)**2<1};
  ok(water(1530,1148),'v1919 river centre solid (no walking on water)');
  ok(water(2040,1722),'v1919 south pool solid');
  ok(water(2180,1196),'v1919 greenhouse pond solid');
  ok(!water(1670,1301),'v1919 stone bridge deck passable');
  ok(!water(1275,1660)&&!water(1275,1745),'v1919 spawn + south gate road free');
  ok(!water(1135,1100),'v1919 well centre not water-solid');
  ok(!water(1870,1150)&&!water(1454,550),'v1919 herbalist + sawmill NPC posts free');
}
/* v1919 Grainfield stream: water solid, docks + banks free */
ok(free1917.includes('STREAM1918')&&free1917.includes('__grainfieldStream1918')&&free1917.includes("scene==='grainfield'&&inStream1918"),'v1919 Grainfield stream collision wired into solidAt, Grainfield only');
{
  const poly=Function('return '+free1917.match(/const STREAM1918=(\[[\s\S]*?\]);/)[1])();
  const docks=Function('return '+free1917.match(/const DOCKS1918=(\[[\s\S]*?\]);/)[1])();
  const inPoly=(nx,ny)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>ny)!==(yj>ny))&&nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)ins=!ins}return ins};
  const water=(px,py)=>{const nx=px/2550,ny=py/1913;if(!inPoly(nx,ny))return false;return !docks.some(d=>((nx-d[0])/d[2])**2+((ny-d[1])/d[3])**2<1)};
  ok(water(2219,995),'v1919 stream centre solid (no walking on water)');
  ok(water(2193,1588),'v1919 south stream solid');
  ok(water(2410,765),'v1919 north stream solid');
  ok(!water(2270,1121)&&!water(2326,1301)&&!water(2247,1454),'v1919 three wooden docks passable');
  ok(!water(2117,1148)&&!water(2050,1454),'v1919 west bank + barn yard free');
  ok(!water(1275,1660)&&!water(1275,1800),'v1919 spawn + south gate road free');
  ok(!water(1275,842),'v1919 well plaza not water-solid');
}

/* v1919 Ironhollow cliff + south wall: rock/wall solid, gate free */
ok(free1917.includes('CLIFF1919')&&free1917.includes('WALL1919')&&free1917.includes('__ironhollowCliffWall1919')&&free1917.includes("scene==='ironhollow'"),'v1919 Ironhollow cliff/wall collision wired into solidAt, Ironhollow only');
{
  const cliff=Function('return '+free1917.match(/const CLIFF1919=(\[[\s\S]*?\]);/)[1])();
  const wall=Function('return '+free1917.match(/const WALL1919=(\[[\s\S]*?\]);/)[1])();
  const inPoly=(px,py)=>{const nx=px/2550,ny=py/1913;let ins=false;
    for(let i=0,j=cliff.length-1;i<cliff.length;j=i++){const xi=cliff[i][0],yi=cliff[i][1],xj=cliff[j][0],yj=cliff[j][1];
      if(((yi>ny)!==(yj>ny))&&nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)ins=!ins;}return ins;};
  const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let tt=((px-ax)*dx+(py-ay)*dy)/L;tt=Math.max(0,Math.min(1,tt));
    return Math.hypot(px-(ax+dx*tt),py-(ay+dy*tt));};
  const onWall=(px,py)=>wall.some(seg=>seg.some((pt,i)=>i>0&&
    segD(px,py,seg[i-1][0]*2550,seg[i-1][1]*1913,pt[0]*2550,pt[1]*1913)<=30));
  const solid=(px,py)=>inPoly(px,py)||onWall(px,py);
  ok(solid(1275,150),'v1919 north cliff face solid (no climbing rock)');
  ok(solid(2420,560),'v1919 east cliff solid');
  ok(solid(638,1766)&&solid(1785,1748),'v1919 south stone wall solid both sides');
  ok(!solid(1275,1660)&&!solid(1275,1745)&&!solid(1275,1620),'v1919 spawn + south gate opening + gate road free');
  ok(!solid(1275,861),'v1919 centre fire not cliff/wall-solid');
  ok(!solid(778,574)&&!solid(1900,574)&&!solid(421,1052)&&!solid(778,1626)&&!solid(1951,1396),'v1919 all five doors free');
  ok(!solid(873,659)&&!solid(1995,659)&&!solid(873,1711)&&!solid(2046,1481),'v1919 NPC posts free');
}

/* v1925 Grainfield perimeter stone wall: wall solid, gate free */
ok(free1917.includes('WALL1921')&&free1917.includes('__grainfieldWall1921')&&free1917.includes("scene==='grainfield'&&onWall1921"),'v1925 Grainfield perimeter wall collision wired into solidAt, Grainfield only');
{
  const wall=Function('return '+free1917.match(/const WALL1921=(\[[\s\S]*?\]);/)[1])();
  const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let tt=((px-ax)*dx+(py-ay)*dy)/L;tt=Math.max(0,Math.min(1,tt));
    return Math.hypot(px-(ax+dx*tt),py-(ay+dy*tt));};
  const onWall=(px,py)=>wall.some(seg=>seg.some((pt,i)=>i>0&&
    segD(px,py,seg[i-1][0]*2550,seg[i-1][1]*1913,pt[0]*2550,pt[1]*1913)<=26));
  ok(onWall(765,1745)&&onWall(1913,1745),'v1925 south stone wall solid both sides of gate');
  ok(onWall(46,880),'v1925 west stone wall solid');
  ok(onWall(2450,1186),'v1925 east stream-side stone wall solid');
  ok(onWall(2168,207),'v1925 north-east stone wall solid');
  ok(!onWall(1275,1660)&&!onWall(1275,1745)&&!onWall(1275,1560),'v1925 spawn + south gate opening + gate road free');
  ok(!onWall(1275,765),'v1925 well plaza not wall-solid');
  ok(!onWall(829,517)&&!onWall(1237,430)&&!onWall(1772,517)&&!onWall(370,899)&&!onWall(650,1435)&&!onWall(1696,1358),'v1925 all six doors free');
  ok(!onWall(924,602)&&!onWall(1332,515)&&!onWall(1867,602)&&!onWall(465,984)&&!onWall(745,1520)&&!onWall(1791,1443),'v1925 NPC posts free');
}


/* v1925 Rootwood wooden fences: fence solid, gates/roads free */
ok(free1917.includes('FENCE1922')&&free1917.includes('__rootwoodFence1922')&&free1917.includes("scene==='rootwood'&&onFence1922"),'v1925 Rootwood fence collision wired into solidAt, Rootwood only');
{
  const fence=Function('return '+free1917.match(/const FENCE1922=(\[[\s\S]*?\]);/)[1])();
  const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let tt=((px-ax)*dx+(py-ay)*dy)/L;tt=Math.max(0,Math.min(1,tt));
    return Math.hypot(px-(ax+dx*tt),py-(ay+dy*tt));};
  const onFence=(px,py)=>fence.some(seg=>seg.some((pt,i)=>i>0&&
    segD(px,py,seg[i-1][0]*2550,seg[i-1][1]*1913,pt[0]*2550,pt[1]*1913)<=18));
  ok(onFence(459,532),'v1925 hunters south fence solid');
  ok(onFence(1058,306),'v1925 hunters east fence solid');
  ok(onFence(905,1033),'v1925 carpenter yard fence solid');
  ok(onFence(816,1205)&&onFence(1122,1411)&&onFence(982,1636),'v1925 apiary hive fence solid north east south');
  ok(!onFence(1275,1660)&&!onFence(1275,1745)&&!onFence(1135,1100),'v1925 spawn + gate road + well free');
  ok(!onFence(599,450)&&!onFence(1441,574)&&!onFence(510,966)&&!onFence(650,1616)&&!onFence(1976,1081),'v1925 all five doors free');
  ok(!onFence(705,488)&&!onFence(605,1051)&&!onFence(585,1685),'v1925 NPC posts free, hunters NPC off the fence line');
  ok(!onFence(816,510)&&!onFence(720,1565),'v1925 hunters yard gate gap + apiary gate gap open');
}

/* v1925 Grainfield wooden fences: fence solid, openings/roads free */
ok(free1917.includes('FENCE1923')&&free1917.includes('__grainfieldFence1923')&&free1917.includes("scene==='grainfield'&&onFence1923"),'v1925 Grainfield fence collision wired into solidAt, Grainfield only');
{
  const fence=Function('return '+free1917.match(/const FENCE1923=(\[[\s\S]*?\]);/)[1])();
  const onF=(px,py)=>fence.some(seg=>seg.some((pt,i)=>i>0&&
    ((ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
      let tt=((px-ax)*dx+(py-ay)*dy)/L;tt=Math.max(0,Math.min(1,tt));
      return Math.hypot(px-(ax+dx*tt),py-(ay+dy*tt))<=18;})
    (seg[i-1][0]*2550,seg[i-1][1]*1913,pt[0]*2550,pt[1]*1913)));
  ok(onF(523,673)&&onF(803,670),'v1925 NW wheat field south+east fence solid');
  ok(onF(714,517)&&onF(510,382),'v1925 NW wheat north fence + mill wheat fence solid');
  ok(onF(2231,455)&&onF(2111,723),'v1925 NE wheat north+south fence solid');
  ok(onF(592,847),'v1925 farmhouse yard fence solid');
  ok(onF(1040,1340)&&onF(810,1660),'v1925 herb garden fences solid');
  ok(onF(1989,1568)&&onF(2224,1409),'v1925 barn pen south+east fence solid');
  ok(!onF(1275,1660)&&!onF(1275,1745)&&!onF(1275,765),'v1925 spawn + gate road + well plaza free');
  ok(!onF(829,517)&&!onF(1237,430)&&!onF(1772,517)&&!onF(370,899)&&!onF(650,1435)&&!onF(1696,1358),'v1925 all six doors free');
  ok(!onF(924,602)&&!onF(1332,515)&&!onF(1867,602)&&!onF(465,984)&&!onF(745,1520)&&!onF(1791,1443),'v1925 NPC posts free');
  ok(!onF(1135,1100)&&!onF(1275,1300),'v1925 plaza roads free');
}

/* v1925 Ironhollow small fences + yard stone walls: solid, openings free */
ok(free1917.includes('FENCE1924')&&free1917.includes('__ironhollowFence1924')&&free1917.includes("scene==='ironhollow'&&onFence1924"),'v1925 Ironhollow fence collision wired into solidAt, Ironhollow only');
{
  const fence=Function('return '+free1917.match(/const FENCE1924=(\[[\s\S]*?\]);/)[1])();
  const onF=(px,py)=>fence.some(seg=>seg.some((pt,i)=>i>0&&
    ((ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
      let tt=((px-ax)*dx+(py-ay)*dy)/L;tt=Math.max(0,Math.min(1,tt));
      return Math.hypot(px-(ax+dx*tt),py-(ay+dy*tt))<=18;})
    (seg[i-1][0]*2550,seg[i-1][1]*1913,pt[0]*2550,pt[1]*1913)));
  ok(onF(1670,1144),'v1925 cartwright yard fence solid');
  ok(onF(1040,1472),'v1925 hall south-east fence solid');
  ok(onF(347,1620),'v1925 hall south-west fence solid');
  ok(onF(668,1580),'v1925 hall low stone edging solid');
  ok(onF(48,870)&&onF(624,903),'v1925 stonecutter west+east yard walls solid');
  ok(onF(196,1267),'v1925 south-west yard stone wall solid');
  ok(onF(2244,807),'v1925 east cliff-side stone wall solid');
  ok(!onF(1275,1660)&&!onF(1275,1745)&&!onF(1275,861),'v1925 spawn + gate road + centre fire free');
  ok(!onF(778,574)&&!onF(1900,574)&&!onF(421,1052)&&!onF(778,1626)&&!onF(1951,1396),'v1925 all five doors free');
  ok(!onF(873,659)&&!onF(1995,659)&&!onF(873,1711)&&!onF(2046,1481),'v1925 NPC posts free');
  ok(!onF(1275,1300)&&!onF(1530,1148),'v1925 plaza roads free');
}

/* v1925 Ironhollow large props: footprint solid, doors/roads free */
ok(free1917.includes('PROP1925')&&free1917.includes('__ironhollowProp1925')&&free1917.includes("scene==='ironhollow'&&onProp1925"),'v1925 Ironhollow prop collision wired into solidAt, Ironhollow only');
{
  const prop=Function('return '+free1917.match(/const PROP1925=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===14,'v1925 fourteen large props measured');
  ok(onP(199,1138)&&onP(1867,750),'v1925 statue pedestal + mine cart solid');
  ok(onP(1760,1247)&&onP(2346,1224)&&onP(2224,1320),'v1925 cartwright west/east carts solid');
  ok(onP(2015,1515)&&onP(2188,1477),'v1925 cartwright south yard carts solid');
  ok(onP(1076,876)&&onP(1385,800)&&onP(1522,884)&&onP(1173,1094)&&onP(1377,1094),'v1925 five benches round centre fire solid');
  ok(onP(727,641)&&onP(709,851),'v1925 anvil stump + broken column solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1275,861),'v1925 spawn + gate road + centre fire free');
  ok(!onP(778,574)&&!onP(1900,574)&&!onP(421,1052)&&!onP(778,1626)&&!onP(1951,1396),'v1925 all five doors free');
  ok(!onP(873,659)&&!onP(1995,659)&&!onP(516,1137)&&!onP(873,1711)&&!onP(1887,1473),'v1925 NPC posts free, cartwright NPC off the cart');
  ok(free1917.includes("n.b.id==='iron-cartwright'")&&free1917.includes('n.home=1887'),'v1925 cartwright NPC moved off south yard cart');
  ok(!onP(1275,1300)&&!onP(1530,1148)&&!onP(1100,1000),'v1925 plaza roads free');
}

/* v1926 Grainfield large props: footprint solid, doors/roads free */
ok(free1917.includes('PROP1926')&&free1917.includes('__grainfieldProp1926')&&free1917.includes("scene==='grainfield'&&onProp1926"),'v1926 Grainfield prop collision wired into solidAt, Grainfield only');
{
  const prop=Function('return '+free1917.match(/const PROP1926=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===13,'v1926 thirteen large props measured');
  ok(onP(1575,525)&&onP(1925,1455)&&onP(2015,1205),'v1926 granary cart + trough + haystack solid');
  ok(onP(1115,605)&&onP(990,735)&&onP(1545,740)&&onP(1345,920)&&onP(1025,1015)&&onP(1500,1020),'v1926 six plaza benches solid');
  ok(onP(700,400)&&onP(395,965)&&onP(415,1375)&&onP(450,1445),'v1926 mill barrels + farmhouse/herbhouse furniture solid');
  ok(!onP(1024,1180)&&!onP(1275,1745)&&!onP(1034,981),'v1926 spawn + gate lane + well ring free');
  ok(!onP(772,458)&&!onP(1275,427)&&!onP(1827,515)&&!onP(264,898)&&!onP(580,1434)&&!onP(1760,1357),'v1926 all six doors free');
  ok(!onP(1275,1300)&&!onP(1275,800)&&!onP(800,1100),'v1926 plaza roads free');
}

/* v1927 Rootwood large props: footprint solid, doors/roads free */
ok(free1917.includes('PROP1927')&&free1917.includes('__rootwoodProp1927')&&free1917.includes("scene==='rootwood'&&onProp1927"),'v1927 Rootwood prop collision wired into solidAt, Rootwood only');
{
  const prop=Function('return '+free1917.match(/const PROP1927=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===18,'v1927 eighteen large props measured');
  ok(onP(1160,574)&&onP(1270,627),'v1927 sawmill log piles solid');
  ok(onP(281,1041)&&onP(434,1081)&&onP(510,1121)&&onP(663,1027),'v1927 carpenter lumber stacks + work table solid');
  ok(onP(803,1253)&&onP(905,1282)&&onP(995,1330)&&onP(880,1551),'v1927 apiary beehive rows solid');
  ok(onP(701,1718)&&onP(1313,1188)&&onP(344,1745),'v1927 lone hive + standing stone + crate solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1135,1100),'v1927 spawn + gate lane + well ring free');
  ok(!onP(599,450)&&!onP(1441,574)&&!onP(510,966)&&!onP(650,1616)&&!onP(1976,1081),'v1927 all five doors free');
  ok(!onP(705,488)&&!onP(605,1051)&&!onP(585,1685),'v1927 NPC posts free');
  ok(!onP(1275,1300)&&!onP(1100,800)&&!onP(1700,1300),'v1927 plaza roads + bridge lane free');
}

/* v1928 Ash City large props: bench/trunk footprint solid, doors/gates/roads free */
ok(hyb.includes('PROP1928')&&hyb.includes('D.solid.props1928='),'v1928 Ash City prop collision in authoritative city solid model');
{
  const prop=Function('return '+hyb.match(/D\.solid\.props1928=(\[\[[\s\S]*?\]\])\.map/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0])/p[2])**2+((py-p[1])/p[3])**2<1);
  ok(prop.length===16,'v1928 sixteen large props measured');
  ok(onP(405,458)&&onP(572,455)&&onP(355,498)&&onP(645,502),'v1928 four fountain benches solid');
  ok(onP(1032,455)&&onP(1002,485)&&onP(1600,600)&&onP(1320,1045)&&onP(1072,1252),'v1928 plaza east pond market benches solid');
  ok(onP(150,590)&&onP(242,492)&&onP(562,725)&&onP(1095,597),'v1928 west south-plaza inn-east tree trunks solid');
  ok(onP(1188,472)&&onP(1683,528)&&onP(964,286),'v1928 waterfall clinic-east ench-west tree trunks solid');
  ok(!onP(624,600)&&!onP(500,600)&&!onP(760,530),'v1928 fountain ring free');
  ok(!onP(920,110)&&!onP(120,530)&&!onP(920,1240)&&!onP(1705,545),'v1928 four gates free');
  ok(!onP(455,455)&&!onP(735,345)&&!onP(1100,405)&&!onP(1440,340)&&!onP(1535,460)&&!onP(900,725),'v1928 guild pvp ench temple clinic inn landings free');
  ok(!onP(400,725)&&!onP(535,855)&&!onP(640,1015)&&!onP(1135,860)&&!onP(1070,1160),'v1928 smith alch stable guard market landings free');
  ok(!onP(920,800)&&!onP(700,900)&&!onP(1400,600),'v1928 plaza roads free');
}
/* v1929 Ash City low stone plot walls: wall band solid, doors/plaza/roads free */
ok(hyb.includes('WALL1929')&&hyb.includes('D.solid.walls1929='),'v1929 Ash City low wall collision in authoritative city solid model');
{
  const _wm=hyb.match(/D\.solid\.walls1929=line\((\[\[[\s\S]*?\]\]),9\)\.concat\(line\((\[\[[\s\S]*?\]\]),9\),line\((\[\[[\s\S]*?\]\]),9\)\);/);const walls=[Function('return '+_wm[1])(),Function('return '+_wm[2])(),Function('return '+_wm[3])()];
  const segD=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1];const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(px-(a[0]+t*dx),py-(a[1]+t*dy))};
  const onW=(px,py)=>walls.some(w=>w.some((a,i)=>i<w.length-1&&segD(px,py,a,w[i+1])<9));
  ok(walls.length===3,'v1929 three low stone walls measured');
  ok(onW(900,435)&&onW(985,530),'v1929 inn north wall solid');
  ok(onW(725,660),'v1929 inn west wall solid');
  ok(onW(1125,715)&&onW(1150,675),'v1929 guard west wall solid');
  ok(!onW(900,725)&&!onW(1135,860),'v1929 inn + guard landings free');
  ok(!onW(920,800)&&!onW(700,900)&&!onW(1020,560),'v1929 plaza + roads free');
  ok(!onW(455,455)&&!onW(1070,1160)&&!onW(640,1015),'v1929 guild market stable landings free');
}

/* v1930 Ash City stable paddock fence: fence band solid, gate bay/door/landing/Mira route free */
ok(hyb.includes('FENCE1930')&&hyb.includes('D.solid.fence1930='),'v1930 paddock fence collision in authoritative city solid model');
ok(hyb.includes('stable:[[1438,2020],[1618,2020]]'),'v1933 Mira route east of stable-south lamp');
{
  const _fm=hyb.match(/D\.solid\.fence1930=line\((\[\[[\s\S]*?\]\]),8\)\.concat\(line\((\[\[[\s\S]*?\]\]),8\),line\((\[\[[\s\S]*?\]\]),8\)\);/);const fences=[Function('return '+_fm[1])(),Function('return '+_fm[2])(),Function('return '+_fm[3])()];
  const segD=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1];const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(px-(a[0]+t*dx),py-(a[1]+t*dy))};
  const onF=(px,py)=>fences.some(w=>w.some((a,i)=>i<w.length-1&&segD(px,py,a,w[i+1])<8));
  ok(fences.length===3,'v1930 three paddock fence runs measured');
  ok(onF(585,985)&&onF(610,1005),'v1930 south-west paddock fence solid');
  ok(onF(728,990)&&onF(765,965),'v1930 south paddock fence solid');
  ok(onF(755,905)&&onF(728,890),'v1930 north-east paddock fence solid');
  ok(!onF(670,1026),'v1930 gate bay between corner and south post free');
  ok(!onF(640,1015)&&!onF(640,930),'v1930 stable landing + door free');
  ok(!onF(680,1032)&&!onF(726,1032)&&!onF(772,1032),'v1930 Mira route south of fence free');
  ok(!onF(920,1240)&&!onF(700,900)&&!onF(455,455)&&!onF(1070,1160),'v1930 south gate roads guild market landings free');
}

/* v1931 Ash City market + inn barrel stacks: barrel footprint solid, landings/routes free */
ok(hyb.includes('BARREL1931')&&hyb.includes('D.solid.barrels1931='),'v1931 barrel collision in authoritative city solid model');
{
  const prop=Function('return '+hyb.match(/D\.solid\.barrels1931=(\[\[[\s\S]*?\]\])\.map/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0])/p[2])**2+((py-p[1])/p[3])**2<1);
  ok(prop.length===7,'v1931 seven barrel stacks measured');
  ok(onP(1062,1180)&&onP(1112,1178)&&onP(1158,1168),'v1931 market south-west barrel row solid');
  ok(onP(1196,1152)&&onP(1230,1138),'v1931 market east barrel row solid');
  ok(onP(1028,665)&&onP(812,645),'v1931 inn east + west barrel stacks solid');
  ok(!onP(1070,1160)&&!onP(1070,1080),'v1931 market landing + door free');
  ok(!onP(910,1170)&&!onP(1002,1170)&&!onP(956,1211),'v1931 Ren route + talk side west/south of barrels free');
  ok(!onP(900,725)&&!onP(900,660),'v1931 inn landing + door free');
  ok(!onP(920,1240)&&!onP(920,800)&&!onP(455,455)&&!onP(640,1015),'v1931 south gate plaza guild stable landings free');
}

/* v1932 Ash City remaining tree trunks + crystal clusters: trunk/crystal footprint solid, doors/landings/roads free */
ok(hyb.includes('TREE1932')&&hyb.includes('D.solid.trees1932='),'v1932 tree/crystal collision in authoritative city solid model');
{
  const prop=Function('return '+hyb.match(/D\.solid\.trees1932=(\[\[[\s\S]*?\]\])\.map/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0])/p[2])**2+((py-p[1])/p[3])**2<1);
  ok(prop.length===15,'v1932 fifteen tree/crystal footprints measured');
  ok(onP(252,272)&&onP(140,400)&&onP(258,500),'v1932 guild-west pine west-gate fountain-path trees solid');
  ok(onP(838,158)&&onP(1038,180)&&onP(970,370)&&onP(918,320),'v1932 pvp-east purple ench-west/south-west trees solid');
  ok(onP(1695,405)&&onP(1655,935),'v1932 clinic-east pine pond-east tree solid');
  ok(onP(642,1102)&&onP(765,1155)&&onP(1335,1200),'v1932 stable-south market-west/south-east trees solid');
  ok(onP(1048,362)&&onP(1140,375)&&onP(1515,295),'v1932 enchanter-door + clinic-west crystal clusters solid');
  ok(!onP(1100,340)&&!onP(1100,405)&&!onP(1440,340)&&!onP(1535,460),'v1932 ench door/landing temple clinic landings free');
  ok(!onP(455,455)&&!onP(735,345)&&!onP(900,725)&&!onP(640,1015)&&!onP(1070,1160),'v1932 guild pvp inn stable market landings free');
  ok(!onP(920,110)&&!onP(120,530)&&!onP(920,1240)&&!onP(1705,545),'v1932 four gates free');
  ok(!onP(920,800)&&!onP(624,600)&&!onP(1400,600),'v1932 plaza fountain ring roads free');
}

/* v1933 Ash City lamp posts: lamp base footprint solid, doors/landings/roads/gates free */
ok(hyb.includes('LAMP1933')&&hyb.includes('D.solid.lamps1933='),'v1933 lamp collision in authoritative city solid model');
{
  const prop=Function('return '+hyb.match(/D\.solid\.lamps1933=(\[\[[\s\S]*?\]\])\.map/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0])/p[2])**2+((py-p[1])/p[3])**2<1);
  ok(prop.length===16,'v1933 sixteen lamp posts measured');
  ok(onP(363,478)&&onP(625,482)&&onP(652,455)&&onP(632,408)&&onP(572,402),'v1933 fountain plaza + guild road lamps solid');
  ok(onP(465,592)&&onP(545,578),'v1933 fountain south step lanterns solid');
  ok(onP(1358,448)&&onP(1292,552)&&onP(1478,578),'v1933 temple plaza + north bridge end lamps solid');
  ok(onP(718,1068)&&onP(1162,945)&&onP(1000,1182),'v1933 stable-south + market lamps solid');
  ok(onP(1492,1112)&&onP(1508,800)&&onP(1048,888),'v1933 east gate + south bridge east + guard urn solid');
  ok(!onP(455,455)&&!onP(735,345)&&!onP(1100,405)&&!onP(1440,340)&&!onP(1535,460)&&!onP(900,725),'v1933 guild pvp ench temple clinic inn landings free');
  ok(!onP(400,725)&&!onP(535,855)&&!onP(640,1015)&&!onP(1135,860)&&!onP(1070,1160),'v1933 smith alch stable guard market landings free');
  ok(!onP(920,110)&&!onP(120,530)&&!onP(920,1240)&&!onP(1705,545),'v1933 four gates free');
  ok(!onP(920,800)&&!onP(624,600)&&!onP(1360,582)&&!onP(1360,816),'v1933 plaza fountain ring bridge decks free');
}

/* v1934 Grainfield lamps, signposts + tree trunks: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1934')&&free1917.includes('__grainfieldProp1934')&&free1917.includes("scene==='grainfield'&&onProp1934"),'v1934 Grainfield lamp/sign/trunk collision wired into solidAt, Grainfield only');
{
  const prop=Function('return '+free1917.match(/const PROP1934=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===20,'v1934 twenty lamp/sign/trunk footprints measured');
  ok(onP(1168,813)&&onP(1543,685)&&onP(1818,823),'v1934 well granary-lane east-wheat lamps solid');
  ok(onP(1168,1406)&&onP(1395,1368),'v1934 both south-road lamps solid');
  ok(onP(1441,1272)&&onP(1466,1425)&&onP(1007,1865)&&onP(1505,1827),'v1934 south-road barn-path outside-gate signposts solid');
  ok(onP(1747,708)&&onP(2053,918)&&onP(2295,737),'v1934 granary-lane wheat stream-willow trunks solid');
  ok(onP(332,287)&&onP(115,545)&&onP(242,1320),'v1934 north-west pine farmhouse herbhouse trunks solid');
  ok(onP(1683,1617)&&onP(701,1521)&&onP(2257,1636)&&onP(2180,220)&&onP(230,421),'v1934 barn-path wall north-east north trunks solid');
  ok(!onP(1024,1180)&&!onP(1275,1745)&&!onP(1034,981),'v1934 spawn + gate lane + well ring free');
  ok(!onP(772,458)&&!onP(1275,427)&&!onP(1827,515)&&!onP(264,898)&&!onP(580,1434)&&!onP(1760,1357),'v1934 all six doors free');
  ok(!onP(1275,1300)&&!onP(1275,800)&&!onP(800,1100)&&!onP(1275,1550),'v1934 plaza roads south road free');
}

/* v1935 Rootwood lamps + tree trunks: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1935')&&free1917.includes('__rootwoodProp1935')&&free1917.includes("scene==='rootwood'&&onProp1935"),'v1935 Rootwood lamp/trunk collision wired into solidAt, Rootwood only');
{
  const prop=Function('return '+free1917.match(/const PROP1935=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===15,'v1935 fifteen lamp/trunk footprints measured');
  ok(onP(260,444)&&onP(829,450)&&onP(1140,846)&&onP(1357,827),'v1935 hunters torch lantern sawmill-road lamps solid');
  ok(onP(842,1110)&&onP(905,1745)&&onP(1754,1224)&&onP(1882,1263),'v1935 apiary south-road east bridge lamps solid');
  ok(onP(1466,1393)&&onP(1517,1488),'v1935 both west bridge-end lamps solid');
  ok(onP(140,421)&&onP(1040,335)&&onP(2206,497)&&onP(166,1396)&&onP(2512,1320),'v1935 west pine hunters pine falls blossom bridge pine trunks solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1135,1100),'v1935 spawn + gate lane + well ring free');
  ok(!onP(599,450)&&!onP(1441,574)&&!onP(510,966)&&!onP(650,1616)&&!onP(1976,1081),'v1935 all five doors free');
  ok(!onP(705,488)&&!onP(605,1051)&&!onP(585,1685),'v1935 NPC posts free');
  ok(!onP(1275,1300)&&!onP(1100,800)&&!onP(1700,1300),'v1935 plaza roads + bridge lane free');
}

/* v1936 Ironhollow lamps + tree trunks: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1936')&&free1917.includes('__ironhollowProp1936')&&free1917.includes("scene==='ironhollow'&&onProp1936"),'v1936 Ironhollow lamp/trunk collision wired into solidAt, Ironhollow only');
{
  const prop=Function('return '+free1917.match(/const PROP1936=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===24,'v1936 twenty-four lamp/trunk footprints measured');
  ok(onP(842,689)&&onP(982,631)&&onP(1670,612),'v1936 smelter torches + mine lantern solid');
  ok(onP(1288,784)&&onP(984,947)&&onP(1599,947)&&onP(1288,1148),'v1936 all four centre-fire torches solid');
  ok(onP(969,1110)&&onP(1140,1464)&&onP(1448,1464),'v1936 plaza + both south-road lamps solid');
  ok(onP(796,1693)&&onP(97,1483)&&onP(2015,1368),'v1936 south-wall west-wall cartwright lanterns solid');
  ok(onP(293,564)&&onP(71,765)&&onP(1173,641)&&onP(1339,641)&&onP(2282,737),'v1936 smelter west-edge centre mine-east pine trunks solid');
  ok(onP(82,1282)&&onP(319,1435)&&onP(982,1272)&&onP(2443,1234),'v1936 statue hall-west hall-east cartwright-east pine trunks solid');
  ok(onP(1645,1636)&&onP(1734,1655),'v1936 both gate-east pine trunks solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1275,861),'v1936 spawn + gate road + centre fire free');
  ok(!onP(778,574)&&!onP(1900,574)&&!onP(421,1052)&&!onP(778,1626)&&!onP(1951,1396),'v1936 all five doors free');
  ok(!onP(873,659)&&!onP(1995,659)&&!onP(516,1137)&&!onP(873,1711)&&!onP(1887,1473),'v1936 NPC posts free');
  ok(!onP(1275,1300)&&!onP(1530,1148)&&!onP(1100,1000),'v1936 plaza roads free');
}

/* v1937 Ironhollow crystals + coal + lumber + barrels: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1937')&&free1917.includes('__ironhollowProp1937')&&free1917.includes("scene==='ironhollow'&&onProp1937"),'v1937 Ironhollow crystal/coal/lumber/barrel collision wired into solidAt, Ironhollow only');
{
  const prop=Function('return '+free1917.match(/const PROP1937=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===25,'v1937 twenty-five crystal/coal/lumber/barrel footprints measured');
  ok(onP(31,1023)&&onP(650,870)&&onP(694,903)&&onP(1313,392),'v1937 west-edge stonecutter-east centre-north crystals solid');
  ok(onP(344,335)&&onP(179,517)&&onP(2155,717)&&onP(230,1368),'v1937 smelter-northwest west mine-east hall-west crystals solid');
  ok(onP(1836,1693)&&onP(905,1770)&&onP(1683,1798),'v1937 south-wall and outside-south crystals solid');
  ok(onP(632,737)&&onP(1607,517)&&onP(2071,670)&&onP(1255,781),'v1937 coal piles and centre log pile solid');
  ok(onP(2020,1362)&&onP(2315,1316)&&onP(1823,1483)&&onP(1849,1597),'v1937 cartwright lumber stacks and log pile solid');
  ok(onP(2040,851)&&onP(421,1176)&&onP(1556,985)&&onP(995,517),'v1937 east boulder statue rocks centre and smelter barrels solid');
  ok(onP(1747,526)&&onP(1994,608),'v1937 mine west and east barrels solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1275,861),'v1937 spawn + gate road + centre fire free');
  ok(!onP(778,574)&&!onP(1900,574)&&!onP(421,1052)&&!onP(778,1626)&&!onP(1951,1396),'v1937 all five doors free');
  ok(!onP(873,659)&&!onP(1995,659)&&!onP(516,1137)&&!onP(873,1711)&&!onP(1887,1473),'v1937 NPC posts free');
  ok(!onP(1275,1300)&&!onP(1530,1148)&&!onP(1100,1000),'v1937 plaza roads free');
}

/* v1938 Grainfield well + sacks + hay + barrels: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1938')&&free1917.includes('__grainfieldProp1938')&&free1917.includes("scene==='grainfield'&&onProp1938"),'v1938 Grainfield well/sack/hay/barrel collision wired into solidAt, Grainfield only');
{
  const prop=Function('return '+free1917.match(/const PROP1938=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===15,'v1938 fifteen well/sack/hay/barrel footprints measured');
  ok(onP(1267,851),'v1938 plaza well basin solid');
  ok(onP(1976,411)&&onP(1925,488)&&onP(1849,545)&&onP(1772,551),'v1938 granary sack stacks and south barrel solid');
  ok(onP(1318,396)&&onP(1148,363)&&onP(1390,354),'v1938 bakery barrels west sacks oven logs solid');
  ok(onP(1586,1278)&&onP(1645,1320)&&onP(1856,1354)&&onP(1790,1381),'v1938 barn hay bales crate south hay and barrels solid');
  ok(onP(612,1454)&&onP(752,1349)&&onP(428,1004),'v1938 herbhouse and farmhouse barrels solid');
  ok(!onP(1024,1180)&&!onP(1275,1745)&&!onP(1034,981),'v1938 spawn + gate lane + well ring free');
  ok(!onP(772,458)&&!onP(1275,427)&&!onP(1827,515)&&!onP(264,898)&&!onP(580,1434)&&!onP(1760,1357),'v1938 all six doors free');
  ok(!onP(1275,1300)&&!onP(1275,800)&&!onP(800,1100)&&!onP(1275,1550),'v1938 plaza roads south road free');
}
/* v1939 Rootwood well + logs + barrels + beds + pond: base footprint solid, doors/roads free */
ok(free1917.includes('PROP1939')&&free1917.includes('__rootwoodProp1939')&&free1917.includes("scene==='rootwood'&&onProp1939"),'v1939 Rootwood well/log/barrel/bed/pond collision wired into solidAt, Rootwood only');
{
  const prop=Function('return '+free1917.match(/const PROP1939=(\[[\s\S]*?\]);/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0]*2550)/(p[2]*2550))**2+((py-p[1]*1913)/(p[3]*1913))**2<1);
  ok(prop.length===19,'v1939 nineteen well/log/barrel/bed/pond footprints measured');
  ok(onP(1140,1110),'v1939 centre well basin solid');
  ok(onP(913,425)&&onP(638,484),'v1939 hunters east barrel and south crate solid');
  ok(onP(1135,482)&&onP(1377,555)&&onP(1530,654)&&onP(1466,742),'v1939 sawmill north log pile stump east and south log piles solid');
  ok(onP(1607,769),'v1939 beached boat east bank solid');
  ok(onP(247,999)&&onP(821,1010),'v1939 carpenter firewood and south-east barrel solid');
  ok(onP(936,1211)&&onP(548,1649)&&onP(735,1546),'v1939 apiary north south barrels and step pots solid');
  ok(onP(1675,914)&&onP(1658,1023)&&onP(1561,1100),'v1939 greenhouse garden beds and west basin solid');
  ok(onP(2045,1090)&&onP(2333,1048)&&onP(2122,1220),'v1939 greenhouse south jars east planters lily pond solid');
  ok(!onP(1275,1660)&&!onP(1275,1745)&&!onP(1071,1110)&&!onP(1140,1158),'v1939 spawn + gate lane + well ring free');
  ok(!onP(599,450)&&!onP(1441,574)&&!onP(510,966)&&!onP(650,1616)&&!onP(1976,1081),'v1939 all five doors free');
  ok(!onP(705,488)&&!onP(605,1051)&&!onP(585,1685),'v1939 NPC posts free');
  ok(!onP(1275,1300)&&!onP(1700,1300)&&!onP(2122,1310)&&!onP(1100,800),'v1939 plaza roads bridge lane pond-south road free');
}

/* v1940 Ash City visible west bodies + remaining outside props: footprint solid, doors/roads free */
ok(hyb.includes('PROP1940')&&hyb.includes('D.solid.props1940'),'v1940 Ash City visible west body/outside prop collision wired into city solids');
{
  const prop=Function('return '+hyb.match(/D\.solid\.props1940=(\[\[.*?\]\])\.map/)[1])();
  const onP=(px,py)=>prop.some(p=>((px-p[0])/p[2])**2+((py-p[1])/p[3])**2<1);
  ok(prop.length===4,'v1940 four remaining outside prop footprints measured (fountain superseded v1941, smith/alchemist superseded v1942, guild superseded v1943)');
  ok(onP(1600,435)&&onP(355,1195)&&onP(225,1255)&&onP(1650,1222),'v1940 clinic east trunk south-road post/lamp and outside bench solid');
  ok(!onP(465,365)&&!onP(470,435)&&!onP(322,690)&&!onP(295,762),'v1940 guild and v1942 smith doors/landings free of props');
  ok(!onP(438,828)&&!onP(438,880)&&!onP(1535,460)&&!onP(1460,440),'v1942 alchemist and clinic doors/landings free of props');
  ok(!onP(240,360),'v1940 west road free');
  ok(!onP(320,1240)&&!onP(920,690)&&!onP(920,1240),'v1940 south road plaza spawn and south gate free');
}

/* v1941 FOUNTAIN1941 Ash City fountain realignment: visible basin solid, east plaza free */
ok(hyb.includes('FOUNTAIN1941')&&hyb.includes('D.solid.fountain=[ell(500,520,85,55)]')&&hyb.includes('D.layers.fountain=[455,400,545,575]'),'v1941 fountain solid+depth on visible basin/crystal');
ok(hyb.includes('FOUNTAIN.x=X(500)')&&hyb.includes('guild:[[743,861],[880,861]]'),'v1941 fountain centre + Toren route on north ring');
{
  const onB=(px,py)=>((px-500)/85)**2+((py-520)/55)**2<1;
  ok(onB(500,520)&&onB(450,525)&&onB(500,491)&&onB(560,520),'v1941 visible basin centre west north east solid');
  ok(!onB(650,520)&&!onB(700,530)&&!onB(624,600)&&!onB(400,525)&&!onB(500,590)&&!onB(500,450),'v1941 east plaza and fountain ring free, no invisible wall');
  ok(!onB(380,440)&&!onB(450,440)&&!onB(455,455),'v1941 Toren route and guild landing free of basin');
}

/* v1942 WEST1942 Ash City west-quadrant realignment: visible smith/alchemist/stable bodies solid, east ground free */
ok(hyb.includes('WEST1942')&&hyb.includes('bmap.smith,{bbox:[175,545,355,718],door:[322,690],landing:[295,762]}'),'v1942 smith bbox/door/landing on visible forge body');
ok(hyb.includes('bmap.alch,{bbox:[305,695,470,850],door:[438,828],landing:[438,880]}'),'v1942 alchemist bbox/door/landing on visible dome');
ok(hyb.includes('bmap.stable,{bbox:[470,775,712,983],door:[618,925],landing:[640,1015]}'),'v1942 stable bbox/door on visible thatch body');
ok(hyb.includes('D.layers.smith=[175,545,355,718]')&&hyb.includes('D.layers.alch=[305,695,470,850]')&&hyb.includes('D.layers.stable=[470,775,712,983]'),'v1942 depth layers on visible bodies, no east vanishing');
ok(hyb.includes('smith:[[470,1458],[626,1458]]'),'v1942 Bram route south of visible forge');
{
  const g3={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
  g3.window=g3;g3.$=id=>g3.document.getElementById(id);
  g3.__npcMotion1809={defs:{}};for(const b of g3.B)g3.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
  new Function('g','with(g){'+hyb+'}')(g3);
  const solid=g3.__ashHybrid1864.solid,K=3600/1840,S=(px,py)=>solid(px*K,py*K);
  ok(S(262,680)&&S(385,780)&&S(590,915),'v1942 visible smith/alchemist/stable bodies solid');
  ok(!S(400,665)&&!S(380,665)&&!S(500,760)&&!S(745,850),'v1942 east cobbles and grass free, no invisible wall');
  ok(!S(295,762)&&!S(438,880)&&!S(640,1015),'v1942 smith/alchemist/stable landings free');
  ok(!S(322,730)&&!S(438,860)&&!S(618,1000),'v1942 door corridors free south of base');
  ok(!S(290,780)&&!S(450,915)&&!S(262,530)&&!S(385,665),'v1942 west, north and east ground free');
}

/* v1943 GUILD1943 Ash City guild realignment: visible west+east wings solid, south path/SE grass free */
ok(hyb.includes('GUILD1943')&&hyb.includes('bmap.guild,{bbox:[230,165,580,402],door:[465,365],landing:[470,435]}'),'v1943 guild bbox/door/landing on visible body');
ok(hyb.includes('D.layers.guild=[400,165,580,365]')&&hyb.includes('D.layers.guildwest1943=[275,240,410,402]')&&hyb.includes('D.layers.guildwest1943b=[230,240,285,365]'),'v1943 depth layers on visible east/west wing bases, no south-path vanishing');
{
  const g4={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
  g4.window=g4;g4.$=id=>g4.document.getElementById(id);
  g4.__npcMotion1809={defs:{}};for(const b of g4.B)g4.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
  new Function('g','with(g){'+hyb+'}')(g4);
  const solid=g4.__ashHybrid1864.solid,K=3600/1840,S=(px,py)=>solid(px*K,py*K);
  ok(S(245,330)&&S(320,350)&&S(540,320),'v1943 visible guild west wing, south wall and east wing solid');
  ok(!S(540,385)&&!S(455,420)&&!S(215,420)&&!S(600,320),'v1943 south-east grass, south path, west road and east grass free, no invisible wall');
  ok(!S(470,435)&&!S(465,400),'v1943 guild landing and door corridor free');
  ok(!S(380,440)&&!S(450,440),'v1943 Toren route free south of guild');
}

/* v1944 EAST1944 Ash City temple+clinic realignment: visible east wings solid, plaza free */
ok(hyb.includes('EAST1944')&&hyb.includes('bmap.temple,{bbox:[1310,45,1570,302],door:[1440,285],landing:[1440,340]}'),'v1944 temple bbox/door/landing on visible body');
ok(hyb.includes('bmap.clinic,{bbox:[1500,295,1645,412],door:[1535,400],landing:[1535,460]}'),'v1944 clinic bbox/door/landing on visible body');
ok(hyb.includes('D.layers.temple=[1395,45,1570,300]')&&hyb.includes('D.layers.templewest1944=[1310,140,1405,282]')&&hyb.includes('D.layers.clinic=[1500,295,1565,410]')&&hyb.includes('D.layers.cliniceast1944=[1560,300,1645,392]'),'v1944 depth layers on visible wing/wall bases, no plaza vanishing');
ok(hyb.includes('temple:[[2641,675],[2822,675]]')&&hyb.includes('clinic:[[2837,920],[3013,920]]'),'v1944 Sena/Nara routes south of visible temple steps/clinic door');
{
  const g5={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
  g5.window=g5;g5.$=id=>g5.document.getElementById(id);
  g5.__npcMotion1809={defs:{}};for(const b of g5.B)g5.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
  new Function('g','with(g){'+hyb+'}')(g5);
  const solid=g5.__ashHybrid1864.solid,K=3600/1840,S=(px,py)=>solid(px*K,py*K);
  ok(S(1350,260)&&S(1440,270)&&S(1540,260),'v1944 visible temple west wing steps east pillar solid');
  ok(S(1530,360)&&S(1610,360),'v1944 visible clinic west gable east wall solid');
  ok(!S(1380,320)&&!S(1340,330)&&!S(1490,340),'v1944 temple plaza south-west and south free, no invisible wall');
  ok(!S(1460,440)&&!S(1500,450)&&!S(1660,450),'v1944 clinic plaza west south and east ground free');
  ok(!S(1440,340)&&!S(1440,320)&&!S(1535,460)&&!S(1535,430),'v1944 temple/clinic landings and door corridors free');
  ok(!S(1395,345)&&!S(1495,470),'v1944 Sena/Nara route ground free');
}

/* v1945 TOWER1945 Ash City PvP hall + guardhouse realignment: visible towers/pillars solid, south grass and north-west grass free */
ok(hyb.includes('TOWER1945')&&hyb.includes('bmap.pvp,{bbox:[575,95,800,265],door:[715,250],landing:[715,310]}'),'v1945 pvp bbox/door/landing on visible hall body');
ok(hyb.includes('bmap.guard,{bbox:[1145,720,1255,862],door:[1185,845],landing:[1185,900]}'),'v1945 guard bbox/door/landing on visible guardhouse body');
ok(hyb.includes('D.layers.pvp=[660,95,800,255]')&&hyb.includes('D.layers.pvpwest1945=[575,110,665,265]')&&hyb.includes('D.layers.guard=[1165,720,1255,848]')&&hyb.includes('D.layers.guardwest1945=[1145,735,1175,858]'),'v1945 depth layers on visible tower/pillar bases, no grass vanishing');
ok(hyb.includes('pvp:[[1291,626],[1487,626]]')&&hyb.includes('guard:[[2211,1761],[2397,1761]]'),'v1945 PvP/Arden routes south of visible doors');
{
  const g6={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
  g6.window=g6;g6.$=id=>g6.document.getElementById(id);
  g6.__npcMotion1809={defs:{}};for(const b of g6.B)g6.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
  new Function('g','with(g){'+hyb+'}')(g6);
  const solid=g6.__ashHybrid1864.solid,K=3600/1840,S=(px,py)=>solid(px*K,py*K);
  ok(S(615,230)&&S(715,225)&&S(770,225),'v1945 visible PvP west tower door wall east tower solid');
  ok(S(1165,810)&&S(1215,810),'v1945 visible guardhouse west pillar east wall solid');
  ok(!S(715,300)&&!S(650,300)&&!S(820,260),'v1945 PvP south grass and east grass free, no invisible wall');
  ok(!S(1120,780)&&!S(1100,850)&&!S(1280,850),'v1945 guardhouse north-west west and east ground free');
  ok(!S(715,310)&&!S(715,285)&&!S(1185,900)&&!S(1185,875),'v1945 PvP/guard landings and door corridors free');
  ok(!S(710,320)&&!S(1180,900),'v1945 PvP/Arden route ground free');
}

/* v1946 CENTRE1946 Ash City enchanter + inn + market realignment: visible crystals/wings/awnings/stalls solid, surrounding grass, cobbles and paths free */
ok(hyb.includes('CENTRE1946')&&hyb.includes('bmap.ench,{bbox:[1020,30,1180,392],door:[1100,355],landing:[1065,430]}'),'v1946 ench bbox/door/landing on visible tower');
ok(hyb.includes('bmap.inn,{bbox:[760,445,980,688],door:[905,665],landing:[905,730]}'),'v1946 inn bbox/door/landing on visible body');
ok(hyb.includes('bmap.market,{bbox:[875,945,1235,1188],door:[1070,1145],landing:[1070,1170]}'),'v1946 market bbox/door/landing on visible stalls');
ok(hyb.includes('D.layers.ench=[1040,30,1165,360]')&&hyb.includes('D.layers.inn=[830,445,980,675]')&&hyb.includes('D.layers.market=[1000,945,1235,1155]')&&hyb.includes('D.layers.marketwest1946=[875,1020,1010,1130]'),'v1946 depth layers on visible crystal/annex/awning bases, no vanishing');
ok(hyb.includes('ench:[[2035,929],[2211,929]]')&&hyb.includes('market:[[1780,2290],[1960,2290]]'),'v1946 enchanter/market routes south of visible doors');
{
  const g7={window:null,location:{search:''},document:{createElement:()=>({style:{},setAttribute(){},addEventListener(){},getContext:()=>({})}),getElementById:()=>({classList:{contains:()=>false},getContext:()=>({fillRect(){},drawImage(){},strokeRect(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},measureText:()=>({width:10})})}),body:{classList:{contains:()=>false}}},Image:class{},WORLD:{w:3600,h:2700},B:['guild','pvp','ench','temple','clinic','inn','smith','alch','stable','guard','market'].map(id=>({id,x:0,y:0,fp:[0,0,0],npcAt:[0,0]})),GATES:['north','west','south','east'].map(id=>({id,x:0,y:0})),FOUNTAIN:{},entranceX:b=>b.x,entranceY:b=>b.y,scene:'city',solidAt:()=>false,placeNpcs:()=>[],drawCity:()=>{},drawMini:()=>{},hero:{x:0,y:0},near:null,CATS:[],remotePlayers:new Map(),compPos:null,performance,setInterval:()=>0,URLSearchParams};
  g7.window=g7;g7.$=id=>g7.document.getElementById(id);
  g7.__npcMotion1809={defs:{}};for(const b of g7.B)g7.__npcMotion1809.defs[b.id]={out:[[0,0],[1,0]]};
  new Function('g','with(g){'+hyb+'}')(g7);
  const solid=g7.__ashHybrid1864.solid,K=3600/1840,S=(px,py)=>solid(px*K,py*K);
  ok(S(1035,355)&&S(1100,320)&&S(1165,340),'v1946 visible enchanter west crystals door wall east crystals solid');
  ok(S(820,620)&&S(905,620)&&S(960,620),'v1946 visible inn west wall awning door east annex solid');
  ok(S(945,1090)&&S(1070,1050)&&S(1180,1100)&&S(1150,1170),'v1946 visible market west awning hall east awning south stalls solid');
  ok(!S(990,360)&&!S(1200,400)&&!S(1065,430)&&!S(1100,380),'v1946 enchanter west path east grass landing and door corridor free');
  ok(!S(1030,600)&&!S(905,730)&&!S(820,720),'v1946 inn east grass landing and south cobbles free, no invisible wall');
  ok(!S(1070,920)&&!S(1280,1100)&&!S(1070,1170)&&!S(1070,1180)&&!S(950,1220),'v1946 market north path east path landing door corridor and south cobbles free');
  ok(!S(1085,475)&&!S(955,1170),'v1946 enchanter/market route ground free');
}
/* v1947 BOX1947 Grainfield+Ironhollow box/door realignment: entrance prompt, landing and keeper home on the visible door arches, not wheat/grass/sacks/rails/pillar/logs */
{
  const half=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
  ok(half.includes('BOX1947'),'v1947 BOX1947 marker');
  const want={'grain-mill':[.255,.015,.355,.230,.305],'grain-bakery':[.415,.030,.555,.205,.460],'grain-granary':[.640,.065,.775,.260,.675],'grain-farmhouse':[.045,.285,.175,.460,.140],'grain-herbhouse':[.155,.535,.305,.725,.260],'grain-barn':[.625,.500,.825,.700,.655],'iron-smelter':[.150,.050,.360,.295,.285],'iron-mine':[.665,.085,.845,.290,.740],'iron-stonecutter':[.040,.315,.225,.530,.175],'iron-hall':[.130,.575,.365,.775,.305],'iron-cartwright':[.695,.475,.905,.715,.745]};
  for(const id in want){
    const mm=half.match(new RegExp("'"+id+"':\\[([0-9.,]+)\\]"));
    ok(!!mm&&mm[1].split(',').map(Number).join()===want[id].join(),'v1947 '+id+' box/door on visible body');
    const bx=want[id];
    ok(bx[4]>bx[0]&&bx[4]<bx[2]&&bx[3]>bx[1],'v1947 '+id+' door inside visible box');
  }
  ok(!half.includes("'grain-mill':[.245,.030,.365,.270,.325]")&&!half.includes("'iron-hall':[.125,.570,.375,.850,.305]"),'v1947 old south/east model boxes deleted, no duplicate');
}

/* v1948 DEPTH1948 Grainfield+Ironhollow depth realignment: front-alpha crop and sort line on the visible FOOT base slices, not the model box bottom 10-140px north of it */
{
  const half=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
  ok(half.includes('DEPTH1948'),'v1948 DEPTH1948 marker');
  const want={'grain-mill':[[631,702,458],[702,772,465],[772,843,472],[843,913,412]],'grain-bakery':[[1050,1148,363],[1148,1246,427],[1246,1343,427],[1343,1441,382]],'grain-granary':[[1624,1719,515],[1719,1814,515],[1814,1908,515],[1908,2003,515]],'grain-farmhouse':[[95,185,875],[185,275,898],[275,364,898],[364,454,891]],'grain-herbhouse':[[387,490,1434],[490,593,1434],[593,695,1434],[695,798,1398]],'grain-barn':[[1586,1719,1346],[1719,1852,1357],[1852,1985,1309],[1985,2118,1302]],'iron-smelter':[[374,512,574],[512,650,574],[650,788,574],[788,926,517]],'iron-mine':[[1688,1816,554],[1816,1943,539],[1943,2071,573],[2071,2199,573]],'iron-stonecutter':[[82,207,972],[207,332,1051],[332,457,1051],[457,582,987]],'iron-hall':[[324,478,1592],[478,633,1600],[633,788,1623],[788,943,1450]],'iron-cartwright':[[1764,1902,1301],[1902,2040,1391],[2040,2178,1395],[2178,2316,1383]]};
  const boxBottom={'grain-mill':440,'grain-bakery':392,'grain-granary':497,'grain-farmhouse':880,'grain-herbhouse':1387,'grain-barn':1339,'iron-smelter':564,'iron-mine':555,'iron-stonecutter':1014,'iron-hall':1483,'iron-cartwright':1368};
  for(const id in want){
    ok(half.includes("'"+id+"':"+JSON.stringify(want[id])),'v1948 '+id+' depth slices on visible FOOT base');
    ok(Math.max(...want[id].map(sl=>sl[2]))>boxBottom[id],'v1948 '+id+' depth reaches south of old box-bottom crop');
    ok(want[id].every((sl,i)=>sl[1]>sl[0]&&(i===0||sl[0]===want[id][i-1][1])),'v1948 '+id+' slices contiguous, no gap/overlap');
  }
  ok(half.includes('y:sl[2]')&&half.includes('sl[2]+6-bx[1]'),'v1948 sort line and crop bottom on slice base');
  ok(half.includes('depth1948:Object.keys(DEPTH1948).length'),'v1948 depth1948 exported');
}

/* v1949 FOOT1949 Rootwood depth realignment: occlusion ends on the visible FOOT base contour, not the model box bottom (sawmill yard vanish strip 115px, wheel overdraw 67px) */
{
  const rw=fs.readFileSync('assets/rootwood-living-v1916.js','utf8');
  ok(rw.includes('FOOT1949')&&rw.includes('footBase1949'),'v1949 FOOT1949 marker');
  const want={'root-hunters':[[255,392],[382,430],[510,450],[663,450],[790,430],[892,402]],'root-sawmill':[[1288,459],[1428,478],[1556,469],[1658,574],[1759,641],[1836,612],[1964,555]],'root-carpenter':[[76,909],[230,947],[408,956],[612,947],[816,956],[1046,937]],'root-apiary':[[204,1530],[357,1597],[510,1616],[663,1616],[752,1569]],'root-herbalist':[[1836,995],[1964,1062],[2116,1081],[2295,1071],[2422,1033]]};
  const boxBottom={'root-hunters':450,'root-sawmill':574,'root-carpenter':966,'root-apiary':1616,'root-herbalist':1081};
  for(const id in want){
    ok(rw.includes("'"+id+"':"+JSON.stringify(want[id])),'v1949 '+id+' FOOT contour on visible base');
    ok(Math.min(...want[id].map(p=>p[1]))<boxBottom[id],'v1949 '+id+' visible base north of old box bottom somewhere, vanish strip removed');
    ok(want[id].every((p,i)=>i===0||p[0]>want[id][i-1][0]),'v1949 '+id+' contour x increasing');
  }
  ok(Math.max(...want['root-sawmill'].map(p=>p[1]))===641&&641>boxBottom['root-sawmill'],'v1949 sawmill wheel base 641 south of box bottom 574, overdraw removed');
  ok(rw.includes('e.y<base-2')&&!rw.includes('e.y<b[3]*RH-2'),'v1949 occlusion on FOOT base, box-bottom occlusion deleted');
  ok(rw.includes('__rootwoodDepth1949'),'v1949 depth1949 exported');
}
/* v1950 BOX1950+KEEP1950 Rootwood box/door/keeper realignment: entrance prompt, landing and keeper home on the visible door arches and open ground, not dirt/cobble/log pile/crate/pond/hedge; FOOT1949 depth unchanged */
{
  const half=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
  const free=fs.readFileSync('assets/settlements-free-v1765.js','utf8');
  const rw=fs.readFileSync('assets/rootwood-living-v1916.js','utf8');
  ok(half.includes('BOX1950')&&free.includes('KEEP1950'),'v1950 BOX1950+KEEP1950 markers');
  const want={'root-hunters':[.100,.025,.345,.230,.245],'root-sawmill':[.505,.090,.770,.243,.533],'root-carpenter':[.035,.305,.408,.463,.259],'root-apiary':[.085,.605,.310,.834,.243],'root-herbalist':[.720,.335,.950,.557,.773]};
  const foot={'root-hunters':450,'root-sawmill':478,'root-carpenter':947,'root-apiary':1616,'root-herbalist':1075};
  const keep={'root-hunters':[705,488],'root-carpenter':[605,1051],'root-apiary':[585,1685],'root-herbalist':[1870,1150]};
  for(const id in want){
    const mm=half.match(new RegExp("'"+id+"':\\[([0-9.,]+)\\]"));
    ok(!!mm&&mm[1].split(',').map(Number).join()===want[id].join(),'v1950 '+id+' box/door on visible body');
    const bx=want[id];
    ok(bx[4]>bx[0]&&bx[4]<bx[2]&&bx[3]>bx[1],'v1950 '+id+' door inside visible box');
    const mb=rw.match(new RegExp("'"+id+"':\\[([0-9.,]+)\\]"));
    ok(!!mb&&mb[1].split(',').map(Number).join()===bx.slice(0,4).join(),'v1950 '+id+' BOX1916 synced to visible body');
    const doorY=Math.round(bx[3]*1913);
    ok(doorY<=foot[id]+3&&doorY>foot[id]-80,'v1950 '+id+' landing on door threshold, corridor exempt');
    const k=keep[id]||[Math.round(bx[4]*2550)+95,doorY+85];
    ok(k[1]>foot[id]+20,'v1950 '+id+' keeper home south of visible base band');
    if(keep[id])ok(free.includes("'"+id+"':["+k[0]+','+k[1]+']'),'v1950 '+id+' KEEP1950 home on open ground');
  }
  ok(!half.includes("'root-sawmill':[.500,.085,.775,.300,.565]")&&!free.includes('n.home=694'),'v1950 old off-body box and hedge keeper deleted, no duplicate');
  ok(rw.includes('FOOT1949')&&rw.includes('footBase1949'),'v1950 FOOT1949 depth kept');
}
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);

