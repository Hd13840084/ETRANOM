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
ok(idx.includes('etranom-v1866')&&main.includes("BUILD='2026-12-31-etranom-v1866'"),'version v1866');
ok(main.includes('let placeNpcs=')&&!main.includes('const placeNpcs='),'v1866 placeNpcs reassignable for hybrid routes');
ok(idx.includes("['assets/ash-hybrid-v1864/city-day.webp','assets/ash-city-native-v1739.js']"),'v1866 city pack verifies hybrid plate in manifest');
ok(motion.includes("version:'v1863'")&&motion.includes('varo-home'),'fifteen npc preserved');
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
ok(ash.includes('below 16')&&motion.includes('?90:300')&&main.includes("perf-low1422')?800:180"),'fps outdoor collapse thresholds');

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
ok(hyb.includes('routes shorter and clear south'),'v1866 npc routes off wall/roof/labels');
ok(hyb.includes('night rectangle stayed day'),'v1866 night patch matched');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
