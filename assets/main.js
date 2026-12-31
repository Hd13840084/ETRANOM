'use strict';
const BUILD='2026-12-31-etranom-v1861'; /* v1756 badge root: BUILD lagged at v1732 while index advanced, badge lied */
let _framePending1683=false;function scheduleFrame1683(){if(_framePending1683)return;_framePending1683=true;requestAnimationFrame(t1683=>{_framePending1683=false;frame(t1683)})} /* v1683 single rAF owner: frameInner scheduled the next frame and the frame fault catch scheduled another, so every fault doubled the loop (phone FPS 813, heavy, scene never painted); one pending frame only, fault catch is a no-op while one is pending */
function badgeOlder1482(build,want){const b=String(build||'').match(/v(\d+)$/),w=String(want||'').match(/v(\d+)$/);return !!(b&&w&&+b[1]<+w[1])} /* v1492 live v1481: index meta lagged main (served index older, main.js already v1481) so stale __badgeOlder1203 kept ⟳ beside the equal actual version forever; ⟳ only when actual BUILD < requested version, equal/newer never marked */function badgeText1481(f,avg,worst,ms,hz,ver,gap){const _rawAvg1683=avg,_hz1683=+hz||0;if(_hz1683){f=Math.min(f,_hz1683);avg=Math.min(avg,_hz1683);worst=Math.min(worst,avg)} /* v1683 visible FPS/avg/worst never above the display ceiling; capacity stays separate headroom from measured work */const _work1564=Math.max(0,+ms||0),_avg1564=Math.max(1,+_rawAvg1683||f||1),_busy1564=Math.round(Math.max(_work1564,1000/_avg1564)*10)/10;return 'FPS '+f+' ~'+avg+' \u2193'+worst+'\n\u062a\u0648\u0627\u0646 '+Math.min(Math.round(_avg1564),Math.round(1000/_busy1564)) /* v1564 live v1562 capacity 999/833/769 while avg~10: busy ms is max(JS work, measured frame interval 1000/avg) and capacity never exceeds avg FPS; no fake headroom */+' \u2022 \u0633\u0642\u0641 '+(hz||'\u2014')+' \u2022 '+_busy1564.toFixed(1)+'ms \u2022 '+ver} /* v1562 badge consistency: frame-bound (avg below 92% of ceiling) busy ms = measured frame interval 1000/avg, so FPS/avg/ms/capacity always reconcile and capacity never jumps to 999 while FPS is 6; at ceiling busy = measured JS work ms (headroom). One ms field, no work+gap split to misread. */
let _fpsRing1527=[];function fpsSample1527(now){_fpsRing1527.push(now);while(_fpsRing1527.length&&_fpsRing1527[0]<now-6000)_fpsRing1527.shift();if(_fpsRing1527.length>1800)_fpsRing1527.splice(0,_fpsRing1527.length-1200)}function fpsStats1527(now){const a=_fpsRing1527.filter(t=>t>now-5000);if(a.length<10)return null;let worstGap=0;for(let i=1;i<a.length;i++)worstGap=Math.max(worstGap,a[i]-a[i-1]);const span=Math.max(1,now-a[0]),avg=Math.round(a.length*1000/span);return{avg,worst:Math.min(avg,worstGap>0?Math.round(1000/worstGap):avg),n:a.length}} /* v1533 instant/avg/worst from one 5s rAF ring in main; no 10s window, no avg cap120, no p10 relabelled worst */try{const _reprobe1527=()=>{window.__dispTries1481=0;window.__dispNext1481=0;window.__dispReprobe1832=1;window.__dispBootIv1825=[];window.__dispGameIv1825=[]}; /* v1832 fullscreen/orientation may change display: allow a fresh real snap to replace persisted cap */ /* v1705 keep last measured ceiling while re-probing (fullscreen/orientation): سقف — only before the first successful measure, new snap overwrites */addEventListener('fullscreenchange',_reprobe1527);addEventListener('orientationchange',_reprobe1527)}catch(_){} /* v1533 ceiling re-probed on fullscreen/orientation change */ /* v1520 badge second line Persian-first, no bidi scramble */function snapHz1481(iv,allowLow){const L=(iv||[]).filter(v=>v>=2&&v<=34);if(L.length<30)return 0;for(const hz of[240,165,144,120,90,75,60,50,30]){if(hz<60&&!allowLow)continue;const t=1000/hz;let n=0,f=0;for(const v of L){if(Math.abs(v-t)<=t*.12)n++;else if(v<t*.88)f++}if(n>=12&&n>=L.length*.35&&f<=Math.max(2,L.length*.08))return hz}return 0} /* v1825 cap acceptance root: old snap let ONE anomalously short interval veto every candidate (mn<t*.88 continue down the whole list), so mixed 144/120 cadence during light preload rejected all and سقف stayed dash live v1824 city/inside/transition; now light intervals accumulate across probes, a candidate needs a real cluster (>=35%, >=12) with only a small faster-cadence minority, heavy frames (>34ms) never count so a heavy 30fps game cannot fake a 30 cap, low caps accepted only from pre-entry light probe, dash only until measured */function medianMs1481(win,raw){if(raw>0){win.push(raw);if(win.length>8)win.shift()}if(!win.length)return 0;const s=[...win].sort((a,b)=>a-b);return s[s.length>>1]}function smoothMs1481(prev,raw){if(!(raw>0))return prev||0;if(!(prev>0))return raw;const c=Math.max(prev*.7,Math.min(prev*1.4,raw));return prev*.88+c*.12}function _dispKey1832(){try{const _a1843=Math.max(screen.width,screen.height),_b1843=Math.min(screen.width,screen.height);return 'etranom-disp-hz-'+_a1843+'x'+_b1843}catch(_){return 'etranom-disp-hz'}}
try{let _sv1832=+localStorage.getItem(_dispKey1832());for(let _i1843=0;_i1843<localStorage.length;_i1843++){const _k1843=localStorage.key(_i1843);if(_k1843&&_k1843.indexOf('etranom-disp-hz')===0)_sv1832=Math.max(_sv1832||0,+localStorage.getItem(_k1843)||0)}if([240,165,144,120,90,75,60,50,30].includes(_sv1832))window.__dispHz1478=_sv1832}catch(_){} /* v1843 live v1841 reload cap144->75: dpr/orientation in key missed persisted cap and heavy boot every-other-frame cadence snapped 75; key is display size only, old keys scanned for the real measured max */ /* v1832 live v1831 cap mostly dash occasionally144: measured cap was session-only and heavy game frames starve re-measurement; a real measured cap persists per display size/dpr, never invented */
function probeDisp1825(){if(window.__dispProbe1479)return; /* v1832 re-probe keeps running until a real cluster measures, even with a persisted cap (display may change) */window.__dispProbe1479=1;window.__dispTries1481=(window.__dispTries1481||0)+1;const boot=!window.__entered1272;let n=0,last=0;const step=t=>{if(last){const d=t-last;if(d>=2&&d<=34){const a=boot?(window.__dispBootIv1825=window.__dispBootIv1825||[]):(window.__dispGameIv1825=window.__dispGameIv1825||[]);a.push(d);if(a.length>900)a.splice(0,a.length-900)}}last=t;if(++n<90)requestAnimationFrame(step);else{window.__dispProbe1479=0;const hz=snapHz1481(window.__dispBootIv1825,1)||snapHz1481(window.__dispGameIv1825,0);if(hz&&(!window.__dispHz1478||hz>=window.__dispHz1478)) /* v1843 reprobe never lowers a real measured cap (heavy cadence is not a display change) */{window.__dispHz1478=hz;window.__dispReprobe1832=0;try{localStorage.setItem(_dispKey1832(),hz)}catch(_){}} /* v1832 heavy in-game cadence never lowers a real measured cap */else{window.__dispNext1481=performance.now()+4000;setTimeout(probeDisp1825,4000)}}};requestAnimationFrame(step)}const probeDisp1824=probeDisp1825; /* v1825 probe: 90 empty-rAF intervals per try, light intervals accumulate boot vs in-game across tries (retry 4s x30), boot probe at main exec during light preload/login */try{probeDisp1825();addEventListener('visibilitychange',()=>{if(!document.hidden)probeDisp1825()})}catch(_){} /* v1479 exact badge always visible two lines: visible FPS avg worst / frame-work ms, capacity headroom, display ceiling, version; fields never omitted, ceiling shows dash only until measured *//* v1406 boot1406 external cacheable main: live v1405 watchdog released at exactly 12s because entry waited on the 478KB inline main inside the 674KB no-store document; main is now assets/main-v1407.js?v=1407 (immutable + SW cache-first), critical auth stays inline before it and never waits for main/modules to accept a grant */
try{window.__boot1409=window.__boot1409||{};window.__boot1409.mainExecStartAt=Math.round(performance.now())}catch(_){}/* v1193 served BUILD is badged exactly; competing self-update reload deleted *//* exit entrance ring only, no door shape; building footprint solid, natural entrance step open; two contact shadows; NPC walks at a real 62px/s; old-video HUD minimap; FPS60 adaptive; 62px inset from every wall edge; v144 tap-to-move; tap target kept; tap-to-move eases into arrival; joystick overrides tap target; blocked: settle against wall; gate label above hero; v148 NPC scale harmonized; v148 cat scale harmonized; natural acceleration and braking; no instant start/stop jerk; frame blend removes popping; hip/shoulder sway; walk bob tied to real steps; dust only on a real footfall; facing hysteresis; smooth camera follow; keeper harmonious with furniture; guest strolls naturally; cats wander, pause, turn and step naturally; real online players in Ash City; 30s heartbeat, hidden tab silent; facing hysteresis: no mirror flicker; v152 calm breathing, feet planted; v152 slower with rest between strokes; v152 keeper calm, no ghost blend; v152 guest calm steps, no ghost blend; v152 calm quest marker; rescue a cat left on a roof edge; slide along building edges instead of climbing them; online players in regions; no world render behind login gate; near scan throttled; minimap plate/buildings/title cached */
if(document.fonts&&document.fonts.load){document.fonts.load('800 25px Vazirmatn');document.fonts.load('900 34px Vazirmatn')}
function tehranDay(now){return Math.floor(((now||Date.now())+126e5)/864e5)} /* v367 Asia/Tehran UTC+03:30 daily rotations reset at Tehran midnight */
const cv=document.getElementById('cv');let x=cv.getContext('2d',{alpha:false}) /* v1476 desynchronized canvas can fall back to CPU raster/no GPU composite layer on Android Chrome: full-screen blit + HUD composite then collapse after seconds; standard GPU-composited canvas, pixels identical */ /* v1421 diag1421 visible frame-cost counters: draw calls/area, timers, layer bisect query */;const _diag1421=(()=>{const q=new URLSearchParams(location.search);const d={diag:q.has('diag')||q.has('layer'),layer:q.get('layer')||'',draws:0,area:0,mainDraws:0,mainArea:0,intervals:0,timeouts:0,frameDraws:0,frameArea:0,texts:0,grads:0};window.__diag1421=d;if(d.diag){try{const P=CanvasRenderingContext2D.prototype /* v1480 diag wrappers only with ?diag: drawImage/fillText/gradient/timer wrappers ran on every draw in normal play, pure frame-work tax on phone */,od=P.drawImage;P.drawImage=function(...a){try{const dw=a.length>=9?a[7]:a.length>=5?a[3]:(a[0]&&a[0].width)||0,dh=a.length>=9?a[8]:a.length>=5?a[4]:(a[0]&&a[0].height)||0;const t=this.getTransform?this.getTransform():{a:1,d:1};const ar=Math.abs(dw*dh*t.a*t.d);d.draws++;d.area+=ar;if(this.canvas&&this.canvas.id==='cv'){d.mainDraws++;d.mainArea+=ar}}catch(_){}return od.apply(this,a)}}catch(_){}try{const P2=CanvasRenderingContext2D.prototype,of=P2.fillText,ol=P2.createLinearGradient,or2=P2.createRadialGradient;P2.fillText=function(...a){d.texts++;return of.apply(this,a)};P2.createLinearGradient=function(...a){d.grads++;return ol.apply(this,a)};P2.createRadialGradient=function(...a){d.grads++;return or2.apply(this,a)}}catch(_){}try{const oi=window.setInterval,oc=window.clearInterval,ot=window.setTimeout;const live=new Set();window.setInterval=function(...a){const id=oi.apply(window,a);live.add(id);d.intervals=live.size;return id};window.clearInterval=function(id){live.delete(id);d.intervals=live.size;return oc.call(window,id)};window.setTimeout=function(...a){d.timeouts++;return ot.apply(window,a)}}catch(_){}}return d})() /* v944 opaque canvas: no alpha compositing of the whole frame */;const mainX=x;
let W=innerWidth,H=innerHeight,DPR=1,perfScale=(innerWidth*innerHeight>1200000?.45:.72) /* v1823 FPS live v1822 entry12 avg11 east10 avg7: large starts .45 (373k backing px vs 557k), clarity recovery to .55 sustained f>=32, phone .72 untouched */ /* v1457 pixel sim: .22 backing floor gave hero 32 backing px/face 5px at 1920 interior, washed+tiny live v1456; readability floor .52 */ /* v1419 large/cloud starts light backing, clarity returns sustained; phone sharp */ /* v1378 FPS start lighter, clarity returns sustained */ /* v1238 sharp start, no blur tradeoff */ /* v1230 live v1229 FPS5-6 reload3-4 yet cobble/ground/hero blurry stretched vs HUD: large screen started .30 and fell to .20 floor (canvas ~1/5 screen upscaled) while FPS stayed 5-6, so pixel count was not the bottleneck and the drop only bought blur. Large starts sharp .62 like phone; CPU costs cut instead, no blur tradeoff */ /* v1227 live v1226 FPS1-16 final9: large canvas starts lighter, phone sharp kept */ /* v1223 live v1222 reload tiny blurry hero/plates: large canvas starts readable, adapts on sustained collapse */ /* v1222 phone blurry root: .36 start + EMA52 gate never sharpened at FPS54 avg47; phone starts sharp, adapts down only on sustained collapse */ /* v1207 live v1206 FPS9 avg8 worst7: start at severe light, clarity returns sustained */ /* v1204 live FPS7-10 avg5-10 worst4-6: start at severe light, clarity returns sustained */ /* v1030 faster first frames on large/cloud, clarity returns sustained */ /* v941 live FPS1: large/cloud starts light, phone sharp; emergency adapt below, clarity returns sustained */ /* v905 live standing FPS3-5: start at light floor, clarity returns sustained */ /* v903 live city FPS 5-11: start light, clarity returns sustained */ /* v902 entry FPS starts light, clarity returns only at sustained FPS */ /* v900 no 4x blurred outside texture */ /* v792 masterpiece clarity, adapt down only if FPS drops */ /* v778 cloud starts at floor, adapts up only at FPS>=58 */ /* v737 clear canvas, adapt floor keeps labels readable */ /* v651 cloud starts light, phone quality kept */ /* v463 large/cloud starts lighter */ /* v303 large/cloud screens start lighter; phone keeps quality, adaptation raises when FPS allows */;
let perfEma1121=0;
function perfBudget1121(w,h,scale){if(typeof _budgetTier1416!=='undefined'&&_budgetTier1416===1)return w*h>1200000?Math.max(420000,w*h*.22):Math.max(650000,w*h*.30); /* v1822 FPS live v1821 8-17: large-screen collapse budget follows the .40 floor, phone budget untouched */ /* v1705 tier state, not EMA: EMA-direct budget applied the new size on any rs() inside the tier cooldown, bypassing it */ /* v1457 backing budget keeps DPR>=~.52, labels/face glyphs >=10 backing px */ /* v1414 fps1414 live v1413 avg12-13 worst8 after45s: 950k sharp-floor budget + DPR floor kept ~1M backing px resampled every frame in software raster; sustained collapse may reach 320k, clarity returns sustained */return w*h>1200000?(scale>=.62?2100000:950000 /* v1230 sharp floor budget, never 180k blur */ /* v1227 live v1226 FPS1-16: severe large-screen pixel budget cut harder */):(scale<.62?1200000:1150000) /* v1474 phone backing budget = proven 56fps state, fullscreen area growth cannot flood raster */} /* v1207 live FPS9: severe budget 140k */ /* v1204 live FPS7-10: severe budget 300k applies at the .30 start */ /* v1202 severe-FPS pixel budget */ /* v1121 live v1120 single window: standing 91~71, walking avg 51-60, yet image soft/upscaled. Root counted: large-screen pixel budget 800k capped DPR at ~.66 on 1920x959 no matter how high perfScale rose, and perfScale itself stayed at the .45 start (864x432 canvas upscaled 2.2x) because clarity return needed f>=52 in every 500ms window for 1.5s then +.05/900ms -- walking windows of 42-49 reset the good streak forever. Budget now follows proven scale: light 800k while struggling, 2.1M once scale>=.62 so a sharp canvas is actually allowed */
let _budgetTier1416=0,_perfCeil1704=9,_perfLastRealloc1704=-1e9,_perfLastTier1704=-1e9,_perfUpAt1704=-1e9,_perfUpFrom1704=0,_perfLastUp1704=-1e9;
function perfAdapt1121(f,now){if(window.__entered1272&&window.__boot1409&&window.__boot1409.enteredAt&&performance.now()-window.__boot1409.enteredAt<(W*H>1200000?1200:3500) /* v1823 entry grace held collapse scale 3.5s on large, entry avg11 */)return false; /* v1695 entry grace 3.5s, badge honest */
  /* v1704 FPS remaining root (profile1704.mjs): adapt limit cycle. Live v1703
     windows 6/72/60/15/8/58/70/7 = scale drops -> FPS recovers -> scale-up
     +.10 after 1.5s -> canvas realloc + city cache FULL rebuild (key=cv size)
     -> crash -> repeat; tier flip resized with NO cooldown on every EMA
     crossing of 20. Feedback sim 120s cloud: 134 rs(), 80 backing-size
     changes. Fix: learned ceiling (a scale-up that crashes within 8s caps
     scale at the pre-up value for the session), scale-up only EMA>=55
     sustained 4s, step .05, one up per 8s, tier flips cooled 4s/6s exit,
     drops at most one per 1.5s unless f<8. Same detail/pixels at any scale,
     badge honest; sim after: 6 rs(), 4 size changes. */
  perfEma1121=perfEma1121?perfEma1121*.55+f*.45:f;
  const _tier1416=perfEma1121&&perfEma1121<20?1:0;
  if(_tier1416!==_budgetTier1416){const _exiting1704=_budgetTier1416===1&&_tier1416===0;
    /* v1705: cooldown-blocked flip must NOT change tier state (v1704
       flipped the var, then EMA-direct budget resized on the next rs()
       anyway); state flips only when the resize is allowed */
    if(now-_perfLastTier1704<(_exiting1704?6000:4000)&&perfEma1121>=12)return false;
    _budgetTier1416=_tier1416;perfT=now;
    _perfLastTier1704=now;_perfLastRealloc1704=now;return true}
  /* v1705 remaining idle hitch root (profile1705.mjs): v1704 ceiling
     was learned only inside drop branches (EMA<40 or f<24&EMA<34), so
     live idle windows 44~43/42~30 after a scale-up taught it nothing
     and ups repeated every ~8-16s, each = canvas realloc + city cache
     FULL rebuild (1306x902, plate+5 layers = 7.07M dest px) = f=7
     window, worst 5-7. Any degradation 1.5-12s after an up (f<30 or
     EMA<48) now caps scale at the pre-up value for the session and
     reverts once; sim idle 120s size changes 9->2, median f 68->79.
     Same detail/pixels at any scale, badge honest. */
  if(now-_perfUpAt1704>1500&&now-_perfUpAt1704<12000&&
     perfScale>_perfUpFrom1704&&(f<30||perfEma1121<48)){
    _perfCeil1704=Math.min(_perfCeil1704,_perfUpFrom1704);
    perfScale=_perfUpFrom1704;perfT=now;perfGood871=0;
    _perfLastRealloc1704=now;_perfUpAt1704=-1e9;return true}
  const large=W*H>1200000,floor=large?.40:.52,cap=Math.min(large?.95:.72,_perfCeil1704); /* v1822 FPS: profile1821 JS 0.85ms/frame, raster-bound; large floor .52 kept 498k backing px at FPS13, .40 = 295k (-41%) only under sustained collapse, phone floor .52 sharp kept */
  if(now-perfT<(f<18?500:900))return false;
  if(now-_perfLastRealloc1704<1500&&f>=8)return false;
  /* v1706 movement hitch amplifier (profile1706.mjs): heavy-zone entry
     crossed EMA40, then drops fired every >=1.5s while EMA still reflected
     the old scale, each = realloc + city cache FULL rebuild window
     f~8-14, 4 rebuilds to floor = live seg3 14~35. EMA<40 drops paced
     >=4s after a realloc and severe drops >=2.5s (f<10 true collapse
     still immediate) so one drop can prove itself before the next. */
  if(f<24&&perfEma1121<34&&perfScale>floor){if(f>=10&&now-_perfLastRealloc1704<2500){perfGood871=0;return false}
    if(now-_perfUpAt1704<8000&&perfScale>_perfUpFrom1704)_perfCeil1704=Math.min(_perfCeil1704,_perfUpFrom1704);
    perfScale=Math.max(floor,perfScale-(f<10?.16:.09));perfT=now;perfGood871=0;_perfLastRealloc1704=now;return true}
  if(perfEma1121<40&&perfScale>floor){if(now-_perfLastRealloc1704<4000){perfGood871=0;return false}
    if(now-_perfUpAt1704<8000&&perfScale>_perfUpFrom1704)_perfCeil1704=Math.min(_perfCeil1704,_perfUpFrom1704);
    perfScale=Math.max(floor,perfScale-.06);perfT=now;perfGood871=0;_perfLastRealloc1704=now;return true}
  /* v1705 scale-up gate: EVERY 500ms window f>=48 and EMA>=55 for 6s,
     one up per 12s (v1704 EMA>=55/4s with alpha.45 passed on
     alternating 81/44 idle windows, perfGood reset only below EMA48) */
  if(large&&perfScale<.55&&f>=32&&perfEma1121>=34){if(!frame._rec1822)frame._rec1822=now;
    if(now-frame._rec1822>=4000&&now-_perfLastRealloc1704>=6000){perfScale=Math.min(.55,perfScale+.04);perfT=now;frame._rec1822=0;_perfLastRealloc1704=now;return true}}
  else frame._rec1822=0; /* v1822 clarity returns: collapse floor is not sticky, sustained f>=32 steps back toward .55, drop gate f<24 keeps hysteresis */
  if(f>=48&&perfEma1121>=55&&perfScale<cap){if(!perfGood871)perfGood871=now;
    if(now-perfGood871>=6000&&now-_perfLastUp1704>=12000){_perfUpFrom1704=perfScale;_perfUpAt1704=now;_perfLastUp1704=now;
      perfScale=Math.min(cap,perfScale+.05);perfT=now;perfGood871=0;_perfLastRealloc1704=now;return true}}
  else perfGood871=0;
  return false;
}
function paintBoot1236(msg1240){const bw=cv.width||300,bh=cv.height||150;const g=x.createLinearGradient(0,0,bw,bh);g.addColorStop(0,'#3a2c22');g.addColorStop(.55,'#24351f');g.addColorStop(1,'#1d2438') /* v1243 no flat-green boot */;x.setTransform(1,0,0,1,0,0);x.fillStyle=g;x.fillRect(0,0,bw,bh);x.fillStyle='rgba(255,243,208,.35)';for(let i=0;i<36;i++){x.beginPath();x.ellipse((i*197)%Math.max(1,bw),(i*149)%Math.max(1,bh),Math.max(24,bw*.035),Math.max(10,bh*.02),i,0,7);x.fill()}x.fillStyle='#ffe9a8';x.font='900 '+Math.max(18,Math.min(40,bw*.035))+'px Vazirmatn,Tahoma';x.textAlign='center';x.textBaseline='middle';x.fillText(msg1240||'ETRANOM — در حال بارگذاری…',bw/2,bh/2);x.font='700 '+Math.max(13,Math.min(22,bw*.02))+'px Vazirmatn,Tahoma';x.fillText('اگر طول کشید، بازی خودش با حالت سبک شروع می‌شود',bw/2,bh/2+Math.max(34,bh*.06))} /* v1240 honest boot progress, never silent infinite loading */ /* v1236 bright boot ground painted synchronously, centre never black */
function rs(){const vv=window.visualViewport;W=Math.round(vv?vv.width:innerWidth);H=Math.round(vv?vv.height:innerHeight);
DPR=Math.min(devicePixelRatio||1,2.25)*perfScale;const budget=perfBudget1121(W,H,perfScale) /* v1030 pixel flood cut for FPS */ /* v941 FPS first: retina kept, pixel flood deleted */ /* v905 */ /* v903 entry FPS */ /* v900 clearer cached ground */ /* v792 no 4x blur */ /* v778 cloud pixel budget; phone 340k kept */ /* v737 110k made 4x upscale blur */; /* v715 large/cloud lighter, phone unchanged */ /* v651 large/cloud canvas light enough to move, phone unchanged */ /* v555 less blurry canvas/labels */  const px=W*H*DPR*DPR;
if(px>budget)DPR=Math.max(W*H>1200000?.40:.52, /* v1822 large collapse floor matches perfAdapt */ /* v1457 final backing floor */ /* v1249 backing floor follows collapse adaptation */DPR*Math.sqrt(budget/px)) /* v941 emergency floor only under severe FPS */ /* v900 clarity floor */ /* v778 cloud floor .22, phone .34 */ /* v737 clarity floor */; /* v303 lower floor/budget on large screens so a slow cloud browser can really adapt */
const _bw=Math.max(1,Math.round(W*DPR)),_bh=Math.max(1,Math.round(H*DPR));DPR=_bw/W; /* v944 exact backing ratio: rounded canvas vs unrounded transform stretched every pixel (blur) */if(cv.width!==_bw||cv.height!==_bh){/* v1228 live v1227 first movement full black + FPS dash: realloc clears an alpha:false canvas to black; keep the last complete frame across the resize so no black frame can present */let _keep1228=null;try{if(window.__scenePainted1236&&cv.width>1&&cv.height>1){_keep1228=document.createElement('canvas');_keep1228.width=cv.width;_keep1228.height=cv.height;_keep1228.getContext('2d').drawImage(cv,0,0)}}catch(e){}cv.width=_bw;cv.height=_bh;window.__canvasRealloc1228=(window.__canvasRealloc1228||0)+1;if(_keep1228){try{x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=true;x.drawImage(_keep1228,0,0,_bw,_bh)}catch(e){}}else{try{paintBoot1236()}catch(e){}} /* v1236 initial black root: default alpha:false canvas is black and rs() copied that black as the kept frame; keep only a painted scene, else paint bright boot ground synchronously */} /* v943 same backing size never reallocs/clears the canvas on adapt/resize */const _sw1704=W+'px',_sh1704=H+'px',_sr1704=perfScale<.45?'pixelated':'auto';if(cv.style.width!==_sw1704)cv.style.width=_sw1704;if(cv.style.height!==_sh1704)cv.style.height=_sh1704;if(cv.style.imageRendering!==_sr1704)cv.style.imageRendering=_sr1704; /* v1704 no style writes on no-op rs() */if(_diag1421.layer==='hudoff'&&!document.body.classList.contains('diag-hudoff1421'))document.body.classList.add('diag-hudoff1421')} /* v1421 pixelated upscale under collapse: cheaper composite, pixel-art sharp; hudoff bisect */
let _rsT1238=0;const rsSoon1238=()=>{clearTimeout(_rsT1238);_rsT1238=setTimeout(rs,250)};addEventListener('resize',rsSoon1238);if(window.visualViewport)visualViewport.addEventListener('resize',rsSoon1238);rs();paintBoot1236(); /* v1238 resize storm debounced: visualViewport fires per scroll tick, each realloc copied whole canvas */
const fa=n=>Number(n).toLocaleString('fa-IR');
const clamp=(v,a,b)=>v<a?a:v>b?b:v, dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bf03635;h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967295};
const WORLD={w:2048,h:2000,wall:90};
const WALL_POLY=[[635,280],[1413,280],[1843,460],[1843,920],[1905,1040],[1843,1160],[1843,1480],[1519,1740],[533,1740],[205,1480],[205,1160],[143,1040],[205,920],[205,460]];
const B=[
{id:'guild', name:'انجمن ماجراجویان',npc:'تورن',icon:'⚔️',x:706,y:530,fp:[430,820,260],npcAt:[590,610],roof:'#2446a8',wall:'#e8dcc4',acc:'#d4af37',sec:['ثبت ماجراجو','تابلوی مأموریت','تالار افتخار'],svc:'guild',desc:'قلب شهر خاکستر؛ مأموریت و رتبه از اینجا شروع می‌شود.'},
{id:'pvp',   name:'تالار نبرد',npc:'کای',icon:'🏟️',x:1372,y:520,fp:[1250,1620,240],npcAt:[1450,644] /* v1519 Kai feet south of pvp base 586, never on roof/front */,roof:'#8e2438',wall:'#e2d4c2',acc:'#ff7a9a',sec:['میدان نبرد','رده‌بندی','تمرین'],svc:'arena',desc:'با پژواک تمرینی کای بجنگ و جایزه بگیر؛ هر روز کلاس پژواک عوض می‌شود.'},
{id:'stable',name:'اصطبل میرا',npc:'میرا',icon:'🐴',x:492,y:1460,fp:[305,635,1300],npcAt:[620,1510],roof:'#5a4632',wall:'#e8d8b8',acc:'#c9a86a',sec:['اسب‌ها','زینی و افسار','علوفه'],svc:'stable',desc:'اسب کرایه کن و تندتر در شهر بدو.'},
{id:'smith', name:'آهنگری برام',npc:'برام',icon:'🔨',x:410,y:680,fp:[265,535,480],npcAt:[560,782] /* v1519 Bram south of forge base */,roof:'#343a4a',wall:'#ddd0ba',acc:'#ff9a4a',sec:['سلاح‌ها','زره‌ها','کوره'],svc:'smith',desc:'سلاح را تیز و زره را محکم کن.'},
{id:'inn',   name:'مسافرخانه الا',npc:'الا',icon:'🛏️',x:553,y:960,fp:[350,635,700],npcAt:[670,1010],roof:'#2c447e',wall:'#f0e2c8',acc:'#ffd75e',sec:['غذا','اتاق خواب','چای‌خانه'],svc:'inn',desc:'بخواب، غذا بخور و جانت را کامل کن.'},
{id:'alch',  name:'کیمیاگری لیورا',npc:'لیورا',icon:'🧪',x:1290,y:780,fp:[1145,1435,500],npcAt:[1210,860],roof:'#205e4a',wall:'#e4e0cc',acc:'#6affc9',sec:['معجون‌ها','گیاهان','پاتیل'],svc:'alch',desc:'غبار‌ملکه و مانا از لیورا بخر.'},
{id:'clinic',name:'درمانگاه نارا',npc:'نارا',icon:'💚',x:737,y:1280,fp:[550,860,1080],npcAt:[860,1340],roof:'#2c5aa8',wall:'#f2f2ee',acc:'#7affa8',sec:['درمان','داروها','بستر'],svc:'clinic',desc:'نارا جانت را کامل درمان می‌کند.'},
{id:'ench',  name:'افسونگر آمون',npc:'آمون',icon:'🔮',x:1556,y:790,fp:[1455,1640,460],npcAt:[1460,912] /* v1519 Amon south of purple house base, clear of entrance lane */,roof:'#6a2aa0',wall:'#e0d4ea',acc:'#c99aff',sec:['افسون سلاح','کریستال‌ها','طلسم‌ها'],svc:'ench',desc:'آمون سلاحت را افسون می‌کند.'},
{id:'temple',name:'معبد عناصر سنا',npc:'سنا',icon:'🔥',x:1660,y:940,fp:[1575,1760,720],npcAt:[1580,1010],roof:'#a82c1e',wall:'#ead8c0',acc:'#ffb04a',sec:['۱۶ عنصر','دعا','نذری'],svc:'temple',desc:'برکت ۱۶ عنصر سنا قدرتت را زیاد می‌کند.'},
{id:'guard', name:'نگهبانی آردن',npc:'آردن',icon:'🛡️',x:1208,y:1520,fp:[1105,1310,1340],npcAt:[1130,1580],roof:'#46536e',wall:'#d8dce2',acc:'#9ac9ff',sec:['گشت شهر','گزارش','زره نگهبان'],svc:'guard',desc:'آردن نگهبان شهر است؛ گشت روزانه با اوست.'},
{id:'market',name:'بازار رن',npc:'رن',icon:'🛒',x:1310,y:1280,fp:[1185,1620,1020],npcAt:[1180,1490],roof:'#b9822e',wall:'#eee0c0',acc:'#ffe27a',sec:['کالاها','مواد','معامله'],svc:'market',desc:'رن موادت را می‌خرد و معجون می‌فروشد.'}];
const INDOOR={
guild:{keeper:[704,1180],guest:[430,1250]},pvp:{keeper:[704,1180],guest:[430,1320]},
stable:{keeper:[704,1320],guest:[704,760]},smith:{keeper:[430,1360],guest:[980,1250]},
inn:{keeper:[1040,980],guest:[520,1320]},alch:{keeper:[704,1340],guest:[430,1050]},
clinic:{keeper:[1010,1120],guest:[520,1240]},ench:{keeper:[704,1180],guest:[430,1050]},
temple:{keeper:[950,1181],guest:[520,1208]} /* v1759 Sena behind east counter of Temple of Elements interior, guest west aisle */,guard:{keeper:[704,1180],guest:[520,1250]},
market:{keeper:[980,1320],guest:[520,1320]}};
const FOUNTAIN={x:1024,y:970,r:125};
const GATES=[
{id:'north',x:1024,y:340,label:'🌌 دروازه شمالی — خروج از شهر',desc:'دروازه بزرگ خروج از شهر خاکستر؛ انتخاب کن: منطقه‌های خطر یا بیرون شهر و خانهٔ بازیکن‌ها.'},
{id:'south',x:1024,y:1680,label:'🌾 دروازه جنوبی — گرین‌فیلد',desc:'دروازه مخصوص آبادی گرین‌فیلد با نشان گندم؛ راه جنوبی به مزرعه‌ها، چاه و خانه‌های آبادی می‌رسد.'},
{id:'west',x:266,y:1040,label:'🌲 دروازه غربی — روت‌وود',desc:'دروازه ریشه‌ای روت‌وود از بغل داخل دیوار غربی؛ راه غربی به جنگل، چاه و خانه‌های آبادی می‌رسد.'},
{id:'east',x:1782,y:1040,label:'⛏️ دروازه شرقی — آیرون‌هالو',desc:'دروازه سنگی آیرون‌هالو از بغل داخل دیوار شرقی؛ راه شرقی به معدن، آتش مرکزی و خانه‌های آبادی می‌رسد.'}];
const HUB={w:2048,h:2027},ZONEW={w:2048,h:2027};
/* v1238 item6 locked by Eron 2026-12-25: regions 2-10 names/themes Echo Swamp, Cold Iron Mountains, Salt Storm Coast, Glass Desert, Glowing Mushroom Forest, Ruined City of Clocks, Earth-Heart Volcano, Hall of Eternal Ice, Sky Rift and Ash Crown */
const REGIONS=[
{n:1,name:'جنگل سوخته',icon:'🔥',mob:'گرگ خاکستری سوخته',mobIcon:'🐺',zones:['جنگل سوخته','بیشه خارزار','تپه‌های خاکستر','رود ورداش','دشت جنوبی و ویرانه‌های ریشه‌پوش']},
{n:2,name:'خلابِ وهم‌آب',icon:'🔔',mob:'قورباغه ناقوس‌گلو',mobIcon:'🐸',zones:['نیزارِ پچ‌پچه','گورستانِ قایق‌های وارونه','تالارِ آینه‌های زیرآب','گذرگاهِ مارماهی‌های شیشه‌ای','پلکانِ کلیسای فرورفته']} /* v1770 Eron: region2 identity/names completely distinct, no shared word */,
{n:3,name:'چکادِ فولادین',icon:'⛏️',mob:'برف‌پنجه',mobIcon:'🐺',zones:['دهلیزِ زنگ‌خورده','رگه‌های مغناطیسی','یخچالِ آویزان','کارگاهِ زنجیرسازان','معبرِ تیغه‌های بادی']} /* v1771 Eron: region3 identity/names completely distinct, no shared word */,
{n:4,name:'ساحلِ شورابهٔ گردباد',icon:'🌀',mob:'نمک‌پوسته',mobIcon:'🦀',zones:['دشتِ پوسته‌های ترک‌دار','صخره‌های سوت‌زن','خلیجِ مرجانِ خشکیده','نخلستانِ کج‌شده','دماغهٔ بادگیرِ خروشان']} /* v1772 Eron: region4 identity/names completely distinct, no shared word */,
{n:5,name:'بیابانِ منشورین',icon:'🔮',mob:'شیشه‌خزک آفتاب‌سوخته',mobIcon:'🪲',zones:['تپه‌های زجاجی زعفرانی','ناودانِ آذرخش‌خوردهٔ عنبرین','وادیِ ستون‌های نیلگون','شنزارِ ارغوانی پیچان','بلندی‌های سیلیسِ رخشان']} /* v1773 Eron: distinct identity/names, no shared word */,
{n:6,name:'بومِ هاگستان',icon:'🍄',mob:'قارچ‌خزک نورده',mobIcon:'🍄',zones:['سایه‌سارِ کلاهک‌های لاجوردی','برکهٔ ژله‌ای سبزفام','راهِ ساقه‌های میان‌تهی','چمنزارِ شبنم‌های زمردین','ارتفاعاتِ چترهای یاقوتی']} /* v1773 Eron: distinct identity/names, no shared word */,
{n:7,name:'شهرِ دیرینه‌زمان',icon:'🕰️',mob:'نگهبان زنگ‌زده',mobIcon:'⚙️',zones:['کوچهٔ عقربه‌های شکسته','بازارِ چرخ‌دنده‌های زنگاری','بام‌های کج‌نشینِ مسی','پلِ ساعت‌شن‌های تهی','حیاطِ فنرهای پیچ‌خورده']} /* v1773 Eron: distinct identity/names, no shared word */,
{n:8,name:'سرزمینِ آتشفشان',icon:'🌋',mob:'گرگ خاکستر',mobIcon:'🐺',zones:['شیبِ سنگ‌های داغ','درهٔ رودهای آتشین','دیوارهٔ بازالت‌های ستونی','غارِ بخارهای سوزان','قلهٔ دهانه‌های غران']} /* v1773 Eron: distinct identity/names, no shared word */,
{n:9,name:'دیارِ سرمازدگان',icon:'❄️',mob:'گرگ سپیدطوفان',mobIcon:'🐺',zones:['تنگهٔ سرمازده','بیشهٔ کاجستان','آبگیرِ منجمد','پرتگاهِ بورانی','سرایِ الماسین']} /* v1773 Eron: distinct identity/names, no shared word */,
{n:10,name:'قلمروِ اختران',icon:'✨',mob:'گرگ خاکسترستاره',mobIcon:'🐺',zones:['جزیرهٔ آویخته','ویرانهٔ ستاره‌باران','کمانِ کهکشانی','گلزارِ سحابی','صومعهٔ خورشیدی']} /* v1773 Eron: distinct identity/names, no shared word */];
let curZone=null;const defeatedMobs={};
const ZONE_GATES=[[430,500],[1618,500],[360,1080],[1688,1080],[1024,320]];
const MOB_POINTS=[[620,900],[1428,900],[620,1320],[1428,1320],[1024,760],[1024,1560]];
function sceneInfo(sc){sc=sc||scene;let m=/^r([1-9]|10)$/.exec(sc);if(m)return{kind:'hub',r:+m[1]}; /* v632 only real regions 1-10, junk r11/r99 never crashes sceneName or loads a missing plate */
m=/^z([1-9]|10)_([1-5])$/.exec(sc);if(m)return{kind:'zone',r:+m[1],zi:+m[2]};return null}
const isRegionScene=()=>!!sceneInfo();
function sceneSize(){const i=sceneInfo();return scene==='in'?indoorSize():scene==='city'?WORLD:scene==='outside'?{w:20480,h:8108}:i?(i.kind==='hub'?HUB:ZONEW):{w:2048,h:2027}}
function zoneObj(r,zi){const R=REGIONS[r-1];return{region:r,regionName:R.name,icon:R.icon,mob:R.mob,mobIcon:R.mobIcon,zi,name:R.zones[zi-1],lv:(r-1)*10+(zi-1)*2+1,lvMax:(r-1)*10+zi*2}}
function sceneName(sc){const i=sceneInfo(sc);if(i){const R=REGIONS[i.r-1];return i.kind==='hub'?R.icon+' منطقه '+fa(i.r)+' — '+R.name:R.icon+' منطقه '+fa(i.r)+' — محدوده '+fa(i.zi)+' — '+R.zones[i.zi-1]} /* v1199 area number in place pill/minimap/scene name, same as gates */
return sc==='city'?'شهر خاکستر':sc==='outside'?'🏡 بیرون شهر؛ خانهٔ بازیکن‌ها':sc==='sky'?'جزیرهٔ آسمانیِ سرگردان':sc==='bossroom'?'👑 اتاق باس':sc==='in'?'🏠 داخل ساختمان':SETTLEMENTS[sc]?SETTLEMENTS[sc].name:'شهر خاکستر'} /* v633 place label always Persian, never raw bossroom/in/junk id */
const STAT_KEYS=['str','agi','int','spi','vit','end','acc','spd','res','luk'];
const STAT_DEFS={str:['💪','قدرت','حمله فیزیکی: هر ۱۰ امتیاز = +۸٫۵ حمله'],agi:['🌀','چابکی','هر ۱۰ امتیاز = +۱٫۸٪ بحرانی، +۱٫۵٪ جاخالی، +۲٪ اصابت'],int:['🧠','هوش','حمله جادویی و مانا: هر ۱۰ امتیاز = +۹ حمله جادویی، +۳۰ مانا'],spi:['✨','اراده','هر ۱۰ امتیاز = +۳٫۵ دفاع جادویی، +۲۰ مانا'],vit:['❤️','بنیه','جان و دفاع فیزیکی: هر ۱۰ امتیاز = +۴۰ جان، +۳٫۵ دفاع'],end:['🫁','استقامت','بازسازی جان در نبرد؛ هر ۱۰ امتیاز = +۲۰ جان، +۲٫۵ دفاع'],acc:['🎯','دقت','اصابت و بحرانی: هر ۱۰ امتیاز = +۵٪ اصابت، +۱٫۲٪ بحرانی'],spd:['💨','سرعت','ضربه اول نبرد؛ هر ۱۰ امتیاز = +۱٫۲٪ جاخالی'],res:['🛡️','مقاومت','هر ۱۰ امتیاز = +۱٫۵ دفاع فیزیکی، +۳٫۵ دفاع جادویی'],luk:['🍀','شانس','بحرانی و سکه غنیمت: هر ۱۰ امتیاز = +۱٪ بحرانی، +۵٪ سکه پیروزی']};
const CLASS_STATS={
warrior:{name:'جنگجو',icon:'⚔️',type:'phys',base:[16,10,8,10,15,13,11,10,11,9],growth:[1.7,.8,.5,.7,1.5,1.2,.8,.7,.9,.5]},
wizard:{name:'جادوگر',icon:'🧙',type:'magic',base:[8,10,17,14,10,9,12,10,12,10],growth:[.5,.8,1.9,1.3,.9,.7,1,.7,1,.5]},
assassin:{name:'آدمکش',icon:'🗡️',type:'phys',base:[12,16,9,8,10,10,14,15,8,12],growth:[1,1.6,.6,.5,.85,.85,1.25,1.35,.6,.85]},
gunner:{name:'تفنگدار',icon:'🔫',type:'phys',base:[11,13,11,8,10,11,16,12,9,11],growth:[.9,1.15,.9,.5,.9,.95,1.65,1.05,.7,.8]},
monk:{name:'راهب',icon:'👊',type:'hybrid',base:[13,14,9,13,12,14,12,13,11,9],growth:[1.1,1.15,.6,1.1,1,1.3,1,1.1,.85,.5]},
paladin:{name:'پالادین',icon:'🌅',type:'hybrid',base:[14,8,10,14,14,12,10,8,13,9],growth:[1.35,.55,.8,1.35,1.35,1.1,.75,.55,1.25,.55]},
priest:{name:'کشیش',icon:'🕊️',type:'magic',base:[8,9,13,16,10,10,10,9,13,10],growth:[.55,.65,1.3,1.75,.9,.9,.75,.65,1.3,.65]},
ranger:{name:'رنجر',icon:'🏹',type:'phys',base:[12,14,9,10,11,12,15,13,10,11],growth:[1,1.25,.6,.75,.95,1,1.45,1.2,.75,.75]},
shaman:{name:'شمن',icon:'🪶',type:'magic',base:[10,10,14,14,11,11,11,10,12,10],growth:[.8,.8,1.45,1.45,1,1,.8,.7,1.1,.65]},
skywarden:{name:'نگهبان آسمان',icon:'☁️',type:'hybrid',base:[14,13,14,14,13,12,13,14,13,12],growth:[1.35,1.1,1.35,1.2,1.2,1,1.1,1.2,1.1,.8]}, /* v1233 hidden class, secret quest only */
summoner:{name:'احضارگر',icon:'👻',type:'magic',base:[8,10,15,14,10,9,11,10,11,11],growth:[.55,.8,1.65,1.45,.9,.75,.9,.75,1,.8]}};
const SPEC_STATS={
wizard_arcane_mage:['wizard','آرکین‌میج',{int:4,acc:2,spi:1,str:-1}],wizard_elementalist:['wizard','عنصرگرا',{int:3,spi:2,res:2}],wizard_warlock:['wizard','وارلاک',{int:4,luk:2,spi:1,vit:-1}],wizard_necromancer:['wizard','نکرومنسر',{int:3,spi:3,luk:1,agi:-1}],
warrior_sword_ascetic:['warrior','شمشیرزن زاهد',{str:3,agi:2,acc:2,vit:-1}],warrior_iron_bastion:['warrior','دژ آهنین',{vit:4,end:3,res:2,agi:-2,spd:-1}],warrior_chaos:['warrior','آشوب',{str:4,luk:3,res:-2,acc:-1}],warrior_apocalypse_harbinger:['warrior','منادی آخرالزمان',{str:3,int:2,spi:2,luk:1,vit:-1}],
assassin_1:['assassin','سایه‌رو',{agi:4,spd:3,acc:1,vit:-1}],assassin_2:['assassin','زهرنشان',{agi:2,int:2,luk:2,acc:2}],assassin_3:['assassin','رقصنده تیغ',{agi:3,acc:3,spd:2,str:1,vit:-1}],assassin_4:['assassin','شکارچی شب',{agi:3,str:2,acc:2,luk:2,spi:-1}],
gunner_1:['gunner','تیرانداز دوربرد',{acc:4,agi:2,spd:1}],gunner_2:['gunner','مهندس باروت',{int:3,acc:2,end:2}],gunner_3:['gunner','آتش‌بار',{str:3,acc:2,vit:1,agi:-1}],gunner_4:['gunner','شکارچی متحرک',{agi:3,spd:3,acc:2,end:1}],
monk_1:['monk','مشت آهنین',{str:3,vit:2,end:2}],monk_2:['monk','راه سالک',{spi:3,agi:2,acc:1}],monk_3:['monk','رقص باد',{agi:3,spd:3,acc:2}],monk_4:['monk','نگهبان آرامش',{spi:2,vit:2,res:3,end:1}],
paladin_1:['paladin','سوگند سپیده',{spi:3,str:2,res:1}],paladin_2:['paladin','سپر عهد',{vit:3,end:2,res:3,agi:-1}],paladin_3:['paladin','داور آتش',{str:3,spi:2,int:1}],paladin_4:['paladin','پاسدار سپیده‌دم',{spi:2,acc:2,res:2,agi:1}],
priest_1:['priest','شفابخش',{spi:4,int:2}],priest_2:['priest','سرودخوان',{spi:3,luk:2,acc:1}],priest_3:['priest','اعتراف‌گیر',{int:3,spi:2,acc:2}],priest_4:['priest','حافظ آستان',{res:3,spi:2,vit:2,end:1}],
ranger_1:['ranger','ردیاب جنگل',{acc:3,agi:2,spd:2}],ranger_2:['ranger','شاهین‌بان',{acc:4,luk:2,agi:1}],ranger_3:['ranger','نگهبان گذرگاه',{end:3,vit:2,acc:2,res:1}],ranger_4:['ranger','شکارچی هیولا',{str:3,acc:2,vit:1,luk:1}],
shaman_1:['shaman','پژواک‌خوان',{spi:3,int:2,luk:1}],shaman_2:['shaman','پاسدار توتم',{vit:3,res:2,spi:2}],shaman_3:['shaman','آذرشمن',{int:3,str:2,spi:1}],shaman_4:['shaman','شمن ژرفا',{spi:3,res:2,int:1,luk:1}],
skywarden_1:['skywarden','بادسوار',{agi:3,spd:3,acc:2}],skywarden_2:['skywarden','ستاره‌خوان',{int:4,spi:2,luk:2}],skywarden_3:['skywarden','سپر ابر',{vit:3,res:3,end:2}],skywarden_4:['skywarden','تاج‌دار آسمان',{str:2,int:2,spi:2,acc:2}],
summoner_1:['summoner','پیمان‌نویس',{int:3,spi:2,luk:2}],summoner_2:['summoner','جانورپیوند',{agi:2,vit:2,spi:2,luk:1}],summoner_3:['summoner','شکاف‌گشا',{int:4,luk:1,res:-1}],summoner_4:['summoner','فرمانروای ارواح',{spi:4,int:2,luk:1,agi:-1}]};
const CREATURE_KINDS={normal:['معمولی',.9],elite:['نخبه',1.05],brute:['سرسخت',1],miniboss:['مینی‌باس',1.28],boss:['باس',1.55],npc:['شخصیت',.92],pet:['حیوان',.45],summon:['احضارشده',1.05],training:['تمرینی',1],mirror:['آینه‌ای',1.1]};
const REGION_MOB_PROFILE=[
['phys',{str:1.15,agi:1.1,vit:1.05}],['hybrid',{int:1.1,spi:1.1,res:1.15,agi:.9}],['phys',{agi:1.2,spd:1.15,res:1.1}],['phys',{acc:1.25,luk:1.1,str:1.05}],['magic',{int:1.25,agi:1.15,res:1.1}],
['phys',{str:1.3,vit:1.2,agi:.85}],['magic',{spi:1.25,int:1.15,vit:1.05,spd:.9}],['phys',{vit:1.3,end:1.25,agi:.85}],['magic',{int:1.3,agi:1.2,spd:1.2}],['hybrid',{str:1.2,int:1.2,vit:1.2,spi:1.15,res:1.15}]];
function statBlock(base,growth,lv,mods){const o={};STAT_KEYS.forEach((k,i)=>{const m=(mods&&mods[k])||0;o[k]=Math.max(1,Math.round(base[i]+m+(growth[i]+m*.06)*(lv-1)))});return o}
function deriveStats(st,lv){return{
maxHp:Math.round(40+st.vit*4+st.end*2+lv*6),maxMp:Math.round(20+st.int*3+st.spi*2+lv*3),
physAtk:Math.round(5+st.str*.85+st.acc*.15+lv*.8),magAtk:Math.round(5+st.int*.9+st.spi*.2+lv*.8), /* v1254 balance sim: high-level battles ran 30+ rounds, attack scales with level */
physDef:Math.round(st.vit*.35+st.end*.25+st.res*.15),magDef:Math.round(st.spi*.35+st.res*.35+st.int*.1),
crit:Math.round(clamp(3+st.agi*.18+st.acc*.12+st.luk*.1,3,35)*10)/10,
dodge:Math.round(clamp(2+st.agi*.15+st.spd*.12,2,30)*10)/10,
accuracy:Math.round(clamp(80+st.acc*.5+st.agi*.2,80,97)*10)/10,
speed:st.spd,regenHp:Math.round(st.end*.06*10)/10,regenMp:Math.round(st.spi*.08*10)/10,
power:STAT_KEYS.reduce((a,k)=>a+st[k],0)}}
function classStats(clsId,specId,lv){const c=CLASS_STATS[clsId]||CLASS_STATS.warrior,sp=SPEC_STATS[specId];
const mods=sp&&sp[0]===clsId?sp[2]:null,st=statBlock(c.base,c.growth,clamp(lv||1,1,100),mods);
return{kind:'class',cls:clsId,className:c.name,icon:c.icon,type:c.type,spec:mods?specId:'',specName:mods?sp[1]:'',lv:clamp(lv||1,1,100),stats:st,derived:deriveStats(st,clamp(lv||1,1,100))}}
function heroStats(){const cls=S.cls&&CLASS_STATS[S.cls]?S.cls:(S.heroStyle?'ranger':'warrior');const e=classStats(cls,S.spec,S.lv);
e.derived.physAtk+=S.atkBonus||0;e.derived.magAtk+=S.atkBonus||0;e.derived.physDef+=S.defBonus||0;e.derived.magDef+=S.defBonus||0;const gh=S.guildHall;if(gh){const fl=Math.max(0,Math.min(10,Math.floor(gh.flame)||0)),stn=Math.max(0,Math.min(10,Math.floor(gh.stone)||0));e.derived.physAtk+=fl;e.derived.magAtk+=fl;e.derived.physDef+=stn;e.derived.magDef+=stn} /* v383 hall buffs capped 0..10 */if(typeof sourcePackDerived828==='function'){const sd=sourcePackDerived828();for(const k of Object.keys(sd))e.derived[k]=(e.derived[k]||0)+sd[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v828 equipped source items */if(typeof regionGearDerived868==='function'){const rg=regionGearDerived868();for(const k of Object.keys(rg))e.derived[k]=(e.derived[k]||0)+rg[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge)} /* v868 equipped region gear */if(typeof regionBannersDerived871==='function'){const rb=regionBannersDerived871();for(const k of Object.keys(rb))e.derived[k]=(e.derived[k]||0)+rb[k]} /* v871 raised region banners */if(typeof regionSealsDerived872==='function'){const rs=regionSealsDerived872();for(const k of Object.keys(rs))e.derived[k]=(e.derived[k]||0)+rs[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge)} /* v872 region mastery seals */if(typeof regionSetDerived873==='function'){const rt=regionSetDerived873();for(const k of Object.keys(rt))e.derived[k]=(e.derived[k]||0)+rt[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge)} /* v873 region set resonance */if(typeof dungeonBlessingsDerived884==='function'){const db=dungeonBlessingsDerived884();for(const k of Object.keys(db))e.derived[k]=(e.derived[k]||0)+db[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v884 active dungeon blessings */if(typeof towerRelicsDerived885==='function'){const tr=towerRelicsDerived885();for(const k of Object.keys(tr))e.derived[k]=(e.derived[k]||0)+tr[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v885 active tower relics */if(typeof ruinBoonsDerived886==='function'){const rb2=ruinBoonsDerived886();for(const k of Object.keys(rb2))e.derived[k]=(e.derived[k]||0)+rb2[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v886 active ruin boons */if(typeof bossOathsDerived887==='function'){const bo=bossOathsDerived887();for(const k of Object.keys(bo))e.derived[k]=(e.derived[k]||0)+bo[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v887 active boss-room oath */if(typeof companionPathsDerived888==='function'){const cp=companionPathsDerived888();for(const k of Object.keys(cp))e.derived[k]=(e.derived[k]||0)+cp[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v888 companion bond path */if(typeof mountTrainingDerived889==='function'){const mt=mountTrainingDerived889();for(const k of Object.keys(mt))e.derived[k]=(e.derived[k]||0)+mt[k];e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v889 equipped soul-mount training */if(typeof professionPathsDerived890==='function'){const pp=professionPathsDerived890();for(const k of Object.keys(pp))e.derived[k]=(e.derived[k]||0)+pp[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v890 profession mastery path */if(typeof outsideGardenDerived901==='function'){const og=outsideGardenDerived901();for(const k of Object.keys(og))e.derived[k]=(e.derived[k]||0)+og[k];e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy)} /* v901 daily outside garden blessing */ e.derived.crit=Math.min(35,e.derived.crit);e.derived.dodge=Math.min(30,e.derived.dodge);e.derived.accuracy=Math.min(97,e.derived.accuracy); /* v1248 final caps after every system bonus */ if(typeof wearState==='function'){const w=wearState();e.derived.physAtk=Math.round(e.derived.physAtk*wearFactor(w.weapon))+(w.temper>0?3:0);e.derived.magAtk=Math.round(e.derived.magAtk*wearFactor(w.weapon))+(w.temper>0?3:0);e.derived.physDef=Math.round(e.derived.physDef*wearFactor(w.armor));e.derived.magDef=Math.round(e.derived.magDef*wearFactor(w.armor))}return e}
function mirrorStats(){const he=heroStats(),base=classStats(he.cls,S.spec,S.lv),st={};
STAT_KEYS.forEach(k=>st[k]=Math.max(1,Math.round(he.stats[k]*1.1)));
const d=deriveStats(st,S.lv);
d.physAtk+=Math.round((he.derived.physAtk-base.derived.physAtk)*1.1);
d.magAtk+=Math.round((he.derived.magAtk-base.derived.magAtk)*1.1);
d.physDef+=Math.round((he.derived.physDef-base.derived.physDef)*1.1);
d.magDef+=Math.round((he.derived.magDef-base.derived.magDef)*1.1);
return{kind:'mirror',rank:'mirror',rankName:'آینه‌ای',cls:he.cls,className:he.className,icon:he.icon,type:he.type,spec:he.spec,specName:he.specName,lv:S.lv,stats:st,derived:d}}
function monsterStats(mob){const mi=mob.mi||0,lv=clamp(mob.lv+(mi>=4?1:mi%2),1,100) /* v1248 level cap 100 for monsters too */,rank=mi===5?'boss':mi===4?'miniboss':'normal';
const prof=REGION_MOB_PROFILE[mob.region-1],mult=CREATURE_KINDS[rank][1]*(1+(mob.zi-1)*.04)*(typeof diffMult==='function'?diffMult():1);
const base=[13,11,10,10,13,12,11,11,10,8],growth=[1.35,1,.95,.9,1.35,1.15,.95,1,.95,.5],mods={};
STAT_KEYS.forEach((k,i)=>{mods[k]=Math.round(base[i]*(((prof[1][k]||1)*mult)-1))});
const st=statBlock(base,growth,lv,mods),d=deriveStats(st,lv);
return{kind:'monster',rank,rankName:CREATURE_KINDS[rank][0],type:prof[0],lv,stats:st,derived:d}}
function creatureStats(kind,lv,clsId){const mult=(CREATURE_KINDS[kind]||CREATURE_KINDS.normal)[1],e=classStats(clsId||'warrior','',lv);
STAT_KEYS.forEach(k=>e.stats[k]=Math.max(1,Math.round(e.stats[k]*mult)));e.derived=deriveStats(e.stats,e.lv);e.kind=kind;e.rankName=(CREATURE_KINDS[kind]||CREATURE_KINDS.normal)[0];return e}
function npcStats(b){const classes=CLASS_ORDER; /* v1248 hidden sky class never leaks to NPCs */let h=0;for(const ch of b.id)h=(h*31+ch.charCodeAt(0))>>>0;
return creatureStats('npc',10+h%21,classes[h%classes.length])}
function statDamage(att,def,skill){const type=skill&&att.type!=='phys'?'magic':att.type==='magic'?'magic':'phys';
const hit=clamp(att.derived.accuracy-def.derived.dodge,5,97); /* v1248 hit cap 97 */if(Math.random()*100>hit)return{dmg:0,miss:true,crit:false,type};
const crit=Math.random()*100<att.derived.crit,raw=(type==='magic'?att.derived.magAtk:att.derived.physAtk)*(typeof skill==='number'?skill:skill?1.9:1)*(.9+Math.random()*.2)*(crit?1.6:1);
const guard=type==='magic'?def.derived.magDef:def.derived.physDef;
return{dmg:Math.max(1,Math.round(raw*100/(100+guard*2.5))),miss:false,crit,type}}
function statsHtml(e){return STAT_KEYS.map(k=>STAT_DEFS[k][0]+' '+STAT_DEFS[k][1]+' <b>'+fa(e.stats[k])+'</b>').join(' &nbsp; ')} /* v1248 menu stats only, no formula clutter */
const CLASS_ORDER=['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner'];
const CLASS_INFO={
wizard:{en:'Wizard',tag:'آسیب جادویی دوربرد',role:'آسیب جادویی (DPS)',weapon:'عصا و گوی جادویی',range:'دوربرد',diff:'متوسط',diffN:3,desc:'استاد آسیب جادویی از راه دور؛ با جادوهای ویرانگر، دشمنان را پیش از رسیدن از پا درمی‌آورد.',good:'آسیب انفجاری بسیار بالا، کنترل منطقه و جادوهای متنوع و قدرتمند.',bad:'بدنی ضعیف و شکننده؛ وابسته به فاصله و مانا و در نبرد نزدیک آسیب‌پذیر.'},
warrior:{en:'Warrior',tag:'نبرد نزدیک و دوام',role:'تانک و جنگجوی خط مقدم',weapon:'شمشیر و سپر',range:'نزدیک',diff:'آسان',diffN:1,desc:'جنگجوی خط مقدم شهر خاکستر؛ با شمشیر و سپر وسط میدان می‌ایستد و از یارانش محافظت می‌کند.',good:'جان، قدرت و دفاع بالا؛ برای شروع بازی مطمئن‌ترین و ساده‌ترین کلاس است.',bad:'جادو و سرعت کم؛ برابر دشمن چابک سخت‌تر ضربه می‌زند.'},
assassin:{en:'Assassin',tag:'سرعت و ضربه بحرانی',role:'کشتن سریع و ضربه بحرانی',weapon:'خنجرهای دوقلو',range:'نزدیک',diff:'سخت',diffN:5,desc:'سایه‌ای سریع در تاریکی؛ پیش از آنکه دشمن بفهمد، با ضربه‌ای بحرانی کارش را تمام می‌کند.',good:'چابکی، سرعت و بحرانی بالا؛ ضربه اول، جاخالی و فرار عالی.',bad:'جان و مقاومت کم؛ اگر ضربه‌اش خطا برود خیلی زود می‌میرد.'},
gunner:{en:'Gunner',tag:'شلیک دوربرد و دقت',role:'تیراندازی دقیق و انفجار',weapon:'تفنگ و باروت',range:'دوربرد',diff:'متوسط',diffN:3,desc:'تیرانداز باروت و آهن؛ از دورترین فاصله دقیق‌ترین شلیک‌ها و انفجارها را می‌سازد.',good:'دقیق‌ترین کلاس بازی؛ تقریباً هیچ ضربه‌ای خطا نمی‌رود و از دور امن است.',bad:'دفاع جادویی و اراده کم؛ برابر جادوگرها و نفرین‌ها ضعیف است.'},
monk:{en:'Monk',tag:'مشت، سرعت و استقامت',role:'مشت، تعادل و ماندگاری',weapon:'مشت و دستکش رزمی',range:'نزدیک',diff:'متوسط',diffN:3,desc:'راهب مشت آهنین؛ بدنش سلاح اوست و با تعادل، سرعت و استقامت در نبرد طولانی می‌ماند.',good:'استقامت و بازسازی جان بالا؛ در نبرد طولانی خسته نمی‌شود و تعادل خوبی دارد.',bad:'آسیب انفجاری ندارد؛ کشتن باس‌های پرجان با او طولانی‌تر است.'},
paladin:{en:'Paladin',tag:'سپر، نور و محافظت',role:'سپر مقدس و نور سپیده',weapon:'چکش نور و سپر عهد',range:'نزدیک',diff:'آسان',diffN:2,desc:'پاسدار سپیده‌دم؛ سپر عهد و نور مقدسش هم خودش و هم یارانش را از تاریکی نگه می‌دارد.',good:'دفاع فیزیکی و جادویی هر دو بالا؛ یکی از سخت‌ترین کلاس‌ها برای کشتن.',bad:'چابکی و سرعت کم؛ ضربه بحرانی و جاخالی کمی دارد.'},
priest:{en:'Priest',tag:'درمان و پشتیبانی',role:'درمان و نور مقدس',weapon:'عصای مقدس',range:'دوربرد',diff:'متوسط',diffN:3,desc:'حافظ نور و زندگی؛ زخم یاران را می‌بندد و با نیایش، تاریکی را از میدان دور می‌کند.',good:'بهترین درمان و دفاع جادویی؛ در گروه قلب تیم و نجات‌دهنده است.',bad:'حمله فیزیکی خیلی کم؛ تنهایی کندتر از بقیه پیش می‌رود.'},
ranger:{en:'Ranger',tag:'تیر، طبیعت و ردیابی',role:'شکارچی جنگل و کماندار',weapon:'کمان بلند',range:'دوربرد',diff:'آسان',diffN:2,desc:'ردیاب جنگل‌های سوخته؛ رد هیولا را از دور می‌گیرد و پیش از نزدیک‌شدن با تیر می‌زند.',good:'دقت، چابکی و سرعت بالا؛ از دور امن، سریع و دقیق می‌جنگد.',bad:'جان متوسط و دفاع کم؛ در محاصره و نبرد نزدیک ضعیف است.'},
shaman:{en:'Shaman',tag:'عناصر و توتم',role:'ارواح طبیعت و توتم',weapon:'عصای توتم و آتش روح',range:'میان‌برد',diff:'متوسط',diffN:3,desc:'صدای ارواح و عناصر؛ آتش، باد و توتم‌هایش هم آسیب می‌زنند، هم یاران را نگه می‌دارند.',good:'جادو، درمان و مقاومت متعادل؛ برای تقریباً هر نبردی جواب دارد.',bad:'در هیچ آماری بهترین نیست؛ همه‌کاره است و تمرکز کمتری دارد.'},
summoner:{en:'Summoner',tag:'موجودات و ارواح',role:'احضار ارواح و موجودات',weapon:'کتاب پیمان و داس روح',range:'دوربرد',diff:'سخت',diffN:4,desc:'پیمان‌نویس ارواح؛ موجودات احضارشده به جایش می‌جنگند و خودش از دور میدان را فرماندهی می‌کند.',good:'موجودات احضارشده سپر و سلاح اویند؛ هوش و اراده و مانای بالا دارد.',bad:'خودش شکننده است؛ اگر احضارشده‌اش بمیرد بی‌دفاع می‌ماند.'}};
let pickedClass='wizard';
function classSpecs(id){return Object.entries(SPEC_STATS).filter(([,sp])=>sp[0]===id).map(([sid,sp])=>({id:sid,name:sp[1],mods:sp[2]}))}
function specModsText(mods){return Object.entries(mods).map(([k,v])=>STAT_DEFS[k][1]+' '+(v>0?'+':'')+fa(v)).join('، ')}
function renderCreate(){try{if(window.__domEnsure1425)window.__domEnsure1425('createGate')}catch(_){} /* v1428 create1428 disposable harness root: v1425 DOM gate detached createGate after entry, renderCreate ran before show so classGrid descendant lookup returned null and race/class/custom grids stayed empty; reattach creation root before rendering */ const g=document.getElementById('classGrid');if(!g)return;
g.innerHTML=CLASS_ORDER.map((id,i)=>'<button type="button" style="--i:'+i+'" class="classCard'+(id===pickedClass?' sel':'')+'" onclick="pickClass(\''+id+'\')" aria-pressed="'+(id===pickedClass)+'">'+(id===pickedClass?'<span class="check">✓</span>':'')+'<strong>'+CLASS_STATS[id].name+'</strong><small>'+CLASS_INFO[id].en+'</small><em>'+CLASS_INFO[id].tag+'</em></button>').join('');
const _rb1374=[['human','انسان خاکستر'],['highelf','الف بلند'],['darkelf','الف تاریک'],['dwarf','دورف آهن'],['orc','اورک جنگی'],['goblin','گابلین تیز'],['troll','ترول یخی'],['vampire','خون‌آشام'],['dragonkin','اژدها‌زاد'],['archdemon','اهریمن سرخ'],['angel','فرشته سپیده'],['fairy','پری جنگل'],['dryad','درخت‌زاد'],['naga','ناگا دریا'],['kitsune','کیتسونه نه‌دم'],['oni','اونی سرخ'],['minotaur','مینوتور'],['lizard','مارمولک‌مرد'],['eagle','عقاب‌مرد'],['cat','گربه‌مرد'],['rabbit','خرگوش‌مرد'],['bear','خرس‌مرد'],['wolf','گرگ‌مرد'],['fox','روباه‌مرد'],['deer','گوزن‌مرد'],['mushroom','قارچ‌مرد'],['ice','عنصر یخ'],['shadow','سایه‌زاد'],['star','ستاره‌زاد'],['lava','عنصر گدازه']];if(!window.__customReady1258){const _rg=document.getElementById('raceGrid1257');if(_rg)_rg.innerHTML=_rb1374.map(r=>'<button type="button" class="btn'+(window.pickedRace1257===r[0]?' gold':'')+'" aria-pressed="'+(window.pickedRace1257===r[0])+'" onclick="pickRaceBase1374(\''+r[0]+'\')">'+r[1]+'</button>').join(' ');const _rd=document.getElementById('raceDetail1257');const _sel=_rb1374.find(r=>r[0]===window.pickedRace1257);if(_rd)_rd.innerHTML=_sel?'<b>'+_sel[1]+'</b> انتخاب شد؛ جزئیات و مهارت‌های نژادی در ساخت شخصیت می‌آید.':'';const _cu=document.getElementById('custom1257');if(_cu)_cu.innerHTML='<button type="button" class="btn gold" onclick="openCustom1257(\'create\')">ساخت شخصیت — نژاد، کلاس و سفارشی‌سازی کامل</button>'} /* v1374 creation root: race/custom data lives in module 141 of 242 sequential modules, creation opened before it arrived and grids stayed empty; base 30 races + customization entry render at once, rich panel replaces them when module lands */
const i=CLASS_INFO[pickedClass],c=CLASS_STATS[pickedClass],e=classStats(pickedClass,'',1),idx=CLASS_ORDER.indexOf(pickedClass);
const top=STAT_KEYS.map((k,x)=>[c.base[x],k]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(v=>STAT_DEFS[v[1]][0]+' '+STAT_DEFS[v[1]][1]).join('، ');
document.getElementById('classDetail').innerHTML=
'<div class="detailHero"><div class="detailText"><h2>'+c.icon+' '+c.name+'</h2><small>'+i.en+'</small><p>'+i.desc+'</p></div><div class="detailArt" style="--i:'+idx+'"></div></div>'+
'<div class="detailGrid"><div><b>نقش</b>'+i.role+'</div><div><b>سلاح</b>'+i.weapon+'</div><div><b>فاصله نبرد</b>'+i.range+'</div><div><b>سختی</b><span class="diamonds">'+'◆'.repeat(i.diffN)+'◇'.repeat(5-i.diffN)+'</span> '+i.diff+'</div></div>'+
'<div class="detailBody"><b>آمار اصلی:</b> '+top+
'<div class="goodBad"><div><b>⬆️ نقاط قوت</b><br>'+i.good+'</div><div><b>⬇️ نقاط ضعف</b><br>'+i.bad+'</div></div>'+
'<h3>🌟 تخصص‌های آینده</h3><div class="specGrid">'+classSpecs(pickedClass).map(sp=>'<div class="specCard"><b>'+sp.name+'</b><small>'+specModsText(sp.mods)+'</small></div>').join('')+'</div>'+
'<h3>📊 آمار پایه سطح ۱</h3><div class="statBars">'+STAT_KEYS.map(k=>'<div class="statBar" title="'+STAT_DEFS[k][2]+'"><span>'+STAT_DEFS[k][0]+' '+STAT_DEFS[k][1]+'</span><i><b style="width:'+Math.round(e.stats[k]/18*100)+'%"></b></i><strong>'+fa(e.stats[k])+'</strong></div>').join('')+'</div>'+
'<div class="derivedLine">❤️ جان '+fa(e.derived.maxHp)+' &nbsp; 🔷 مانا '+fa(e.derived.maxMp)+' &nbsp; ⚔️ حمله فیزیکی '+fa(e.derived.physAtk)+' &nbsp; 🔮 حمله جادویی '+fa(e.derived.magAtk)+' &nbsp; 🛡️ دفاع '+fa(e.derived.physDef)+' &nbsp; ✨ دفاع جادویی '+fa(e.derived.magDef)+' &nbsp; 💥 بحرانی '+fa(e.derived.crit)+'٪ &nbsp; 💨 جاخالی '+fa(e.derived.dodge)+'٪</div></div>'}
if(typeof window!=='undefined')window.pickRaceBase1374=id=>{window.pickedRace1257=id;if(window.__customReady1258&&window.pickRace1257)window.pickRace1257(id);renderCreate()};
if(typeof window!=='undefined')window.pickClass=id=>{if(typeof createBusy483!=='undefined'&&createBusy483)return;pickedClass=id;renderCreate()} /* v485 class cards locked while creating */;
const NPC_FRAMES={omid:[0,1,3,4],tala:[6,7,6,6],varo:[8,9,11,10],vesa:[14,15,12,13],daran:[16,17,19,18],nima:[21,22,20,21],sorin:[23,25,26,24],kaveh:[30,31,29,30],roha:[32,33,35,34],boran:[38,39,36,37]};
const SETTLEMENTS={
grainfield:{name:'گرین‌فیلد',icon:'🌾',plate:'assets/settlements/grainfield.webp',spawn:[1024,1180] ,gate:[1024,180],returnTo:[1024,1510],center:[1034,953,105],centerLabel:'⛲ نوشیدن از چاه گرین‌فیلد',buildings:[
{id:'grain-mill',name:'آسیاب بادی امید',npc:'امید',icon:'🌾',x:543,y:578,fp:[388,697,221],npcAt:[742,663],acc:'#ffd75e',sec:['سنگ آسیاب','آرد','گندم'],svc:'mill',svcLabel:'🌾 خرید آرد تازه — 🪙 ۲۰',desc:'امید گندم آبادی را آرد می‌کند.',quest:'یک کیسه آرد از امید بگیر و از چاه آبادی بنوش.',event:'fountain'},
{id:'grain-bakery',name:'نانوایی تالا',npc:'تالا',icon:'🍞',x:1106,y:558,fp:[921,1291,281],npcAt:[1097,643],acc:'#ffb04a',sec:['نان تازه','شیرینی','تنور'],svc:'bread',svcLabel:'🍞 نان گرم و درمان — 🪙 ۱۸',desc:'تالا بهترین نان گرین‌فیلد را می‌پزد.',quest:'نان گرم تالا را بخور و جانت را تازه کن.',event:'bread'},
{id:'grain-granary',name:'انبار غله وارو',npc:'وارو',icon:'🧺',x:1618,y:558,fp:[1433,1803,261],npcAt:[1618,643],acc:'#e8c96a',sec:['غله','ترازو','کیسه‌ها'],svc:'granary',svcLabel:'🧺 فروش ماه‌سرا — 🪙 ۴۵',desc:'وارو غله و محصول مزرعه را نگه می‌دارد.',quest:'ماه‌سرا را به وارو بفروش.',event:'sell'},
{id:'grain-farmhouse',name:'خانه مزرعه وارو',npc:'وارو',icon:'🏡',x:297,y:1024,fp:[122,472,788],npcAt:[482,1109],acc:'#ff9a6a',sec:['آتشدان','غذا','اتاق خواب'],svc:'farmrest',svcLabel:'🏡 استراحت مزرعه — 🪙 ۱۵',desc:'خانه گرم وارو کنار باغ سبزی است.',quest:'در خانه مزرعه استراحت کن.',event:'rest'},
{id:'grain-herbhouse',name:'خانه گیاهان وسا',npc:'وسا',icon:'🌿',x:502,y:1633,fp:[306,697,1335],npcAt:[724,1717],acc:'#7affa8',sec:['گیاهان','معجون','باغچه'],svc:'herb',svcLabel:'🌿 معجون گیاهان — 🪙 ۲۲',desc:'وسا از باغچه‌اش معجون و دارو می‌سازد.',quest:'از وسا معجون گیاهان بگیر.',event:'potion'},
{id:'grain-barn',name:'طویله دام گرین‌فیلد',npc:'دامدار',icon:'🐄',x:1464,y:1429,fp:[1207,1721,1092],npcAt:[1364,1514],acc:'#c9a86a',sec:['دام‌ها','علوفه','اسب'],svc:'barn',svcLabel:'🐴 اسب مزرعه — 🪙 ۲۵',desc:'گاو، گوسفند و مرغ‌های آبادی اینجایند.',quest:'یک اسب از طویله کرایه کن.',event:'mount'}]},
rootwood:{name:'روت‌وود',icon:'🌲',plate:'assets/settlements/rootwood.webp',spawn:[1780,1120] ,gate:[1940,920],returnTo:[430,1040],center:[1024,872,95],centerLabel:'⛲ نوشیدن از چاه روت‌وود',buildings:[
{id:'root-hunters',name:'کلبه شکارچیان داران',npc:'داران',icon:'🏹',x:573,y:578,fp:[388,759,261],npcAt:[718,663],acc:'#9ae86a',sec:['شکار','کمان','آتشدان'],svc:'hunt',svcLabel:'🏹 تمرین شکار و تجربه — 🪙 ۲۰',desc:'داران نگهبان جنگل و شکارچی روت‌وود است.',quest:'با داران تمرین شکار کن.',event:'hunt'},
{id:'root-sawmill',name:'اره‌کشی روت‌وود',npc:'اره‌کش',icon:'🪵',x:1485,y:619,fp:[1248,1721,281],npcAt:[1531,704],acc:'#d8a86a',sec:['چرخ آبی','تنه‌ها','تخته‌ها'],svc:'sawmill',svcLabel:'🪵 فروش ماه‌سرا — 🪙 ۴۵',desc:'چرخ آبی اره‌کشی تنه‌های جنگل را می‌برد.',quest:'ماه‌سرا را به اره‌کشی بفروش.',event:'sell'},
{id:'root-carpenter',name:'کارگاه نجاری نیما',npc:'نیما',icon:'🪚',x:266,y:1024,fp:[81,452,788],npcAt:[500,1109],acc:'#ffb04a',sec:['ابزار','مبلمان','چوب'],svc:'carpenter',svcLabel:'🪚 سپر چوبی دفاع +۱ — 🪙 ۴۵',desc:'نیما از چوب جنگل سپر و وسایل می‌سازد.',quest:'از نیما سپر چوبی بگیر.',event:'armor'},
{id:'root-apiary',name:'خانه زنبورداری سورین',npc:'سورین',icon:'🍯',x:553,y:1693,fp:[368,738,1335],npcAt:[715,1778],acc:'#ffd75e',sec:['عسل','کندوها','شمع مومی'],svc:'honey',svcLabel:'🍯 عسل درمانی — 🪙 ۲۰',desc:'سورین عسل کندوهای روت‌وود را می‌فروشد.',quest:'عسل سورین را بخور و درمان شو.',event:'heal'},
{id:'root-herbalist',name:'کلبه گیاه‌شناس',npc:'گیاه‌شناس',icon:'🍄',x:1546,y:1348,fp:[1371,1721,1052],npcAt:[1524,1433],acc:'#c99aff',sec:['قارچ‌ها','معجون','کتاب گیاهان'],svc:'rootpotion',svcLabel:'🍄 معجون جنگل — 🪙 ۲۴',desc:'قارچ و گیاهان کمیاب جنگل اینجاست.',quest:'معجون جنگل بگیر.',event:'potion'}]},
ironhollow:{name:'آیرون‌هالو',icon:'⛏️',plate:'assets/settlements/ironhollow.webp',spawn:[300,1180] ,gate:[120,1030],returnTo:[1610,1040],center:[1034,993,105],centerLabel:'🔥 گرم شدن کنار آتش آیرون‌هالو',buildings:[
{id:'iron-smelter',name:'کوره ذوب روها',npc:'روها',icon:'🔥',x:584,y:598,fp:[368,800,241],npcAt:[735,683],acc:'#ff9a4a',sec:['کوره','شمش‌ها','سندان'],svc:'smelter',svcLabel:'🔥 تقویت سلاح +۲ — 🪙 ۵۵',desc:'روها سنگ معدن را ذوب و سلاح را تقویت می‌کند.',quest:'سلاحت را پیش روها تقویت کن.',event:'smith'},
{id:'iron-mine',name:'ورودی معدن کاوه',npc:'کاوه',icon:'⛏️',x:1577,y:639,fp:[1392,1762,281],npcAt:[1658,724],acc:'#c99aff',sec:['ریل معدن','کریستال','واگن'],svc:'mine',svcLabel:'⛏️ فروش ماه‌سرا — 🪙 ۵۰',desc:'کاوه سرکارگر معدن کریستال آیرون‌هالو است.',quest:'ماه‌سرا را به کاوه بفروش.',event:'sell'},
{id:'iron-stonecutter',exitU:.30,name:'کارگاه سنگ‌تراشی بوران',npc:'بوران',icon:'🗿',x:307,y:1146,fp:[101,513,849],npcAt:[486,1231],acc:'#9ac9ff',sec:['مجسمه‌ها','سنگ‌ها','ابزار'],svc:'stone',svcLabel:'🗿 زره سنگی دفاع +۱ — 🪙 ۵۰',desc:'بوران مجسمه و زره سنگی می‌تراشد.',quest:'از بوران زره سنگی بگیر.',event:'armor'},
{id:'iron-hall',exitU:.72,name:'تالار معدنچیان',npc:'سرکارگر معدن',icon:'🍺',x:563,y:1754,fp:[306,820,1376],npcAt:[784,1839],acc:'#ffd75e',sec:['میزهای بلند','آتشدان','اتاق خواب'],svc:'hallrest',svcLabel:'🍺 غذا و استراحت — 🪙 ۱۸',desc:'معدنچیان بعد از کار در تالار جمع می‌شوند.',quest:'در تالار معدنچیان استراحت کن.',event:'rest'},
{id:'iron-cartwright',exitU:.68,name:'کارگاه گاری‌سازی',npc:'گاری‌ساز',icon:'🛒',x:1628,y:1470,fp:[1392,1865,1112],npcAt:[1608,1555],acc:'#d8a86a',sec:['گاری‌ها','چرخ‌ها','ابزار'],svc:'cart',svcLabel:'🛒 گاری سریع — 🪙 ۲۸',desc:'گاری‌های معدن و چرخ‌هایشان اینجا ساخته می‌شوند.',quest:'یک گاری سریع کرایه کن.',event:'mount'}]}};
const SETTLEMENT_SOLIDS={grainfield:{c:[[1034,953,72]],r:[]},rootwood:{c:[[1024,872,66]],r:[]},ironhollow:{c:[[1034,993,72]],r:[]}}; /* v1579 solids match redesigned settlements: building footprints + centre well/fire only, no invisible old props */
const SETTLEMENT_BUILDINGS=Object.entries(SETTLEMENTS).flatMap(([sid,st])=>st.buildings.map(b=>({...b,settlement:sid,returnScene:sid,interior:'assets/interiors/'+b.id+'.webp' /* v1243 own plate even before interiors module loads, never shared/same */,
frames:NPC_FRAMES[{ 'امید':'omid','تالا':'tala','وارو':'varo','وسا':'vesa','داران':'daran','نیما':'nima','سورین':'sorin','کاوه':'kaveh','روها':'roha','بوران':'boran','دامدار':'varo','اره‌کش':'nima','گیاه‌شناس':'vesa','سرکارگر معدن':'kaveh','گاری‌ساز':'boran'}[b.npc]]})));
const ALL_B=[...B.map(b=>({...b,returnScene:'city'})),...SETTLEMENT_BUILDINGS];
const OUTDOOR_NPCS=['grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright']; /* v664 every settlement keeper beside own building outdoors too */
const CATS=[{scene:'city',home:[1024,1270],box:[760,1300,1080,1420],x:900,y:1160,c:0,a:0,dir:1,phase:0,pause:1.2,tx:900,ty:1160},{scene:'city',home:[1024,1270],box:[760,1300,1080,1420],x:1160,y:1120,c:1,a:2,dir:-1,phase:2,pause:.4,tx:1160,ty:1120},{scene:'city',home:[1024,1270],box:[760,1300,1080,1420],x:1024,y:1331,c:1,a:4,dir:1,phase:4,pause:2,tx:1024,ty:1331},{scene:'grainfield',home:[1150,285],box:[760,1300,150,430],x:1150,y:285,c:0,a:1,dir:1,phase:1,pause:1,tx:1150,ty:285},{scene:'rootwood',home:[1180,1160],box:[790,1320,1010,1320],x:1180,y:1160,c:1,a:3,dir:-1,phase:3,pause:1,tx:1180,ty:1160},{scene:'ironhollow',home:[1024,1180],box:[820,1230,1060,1320],x:1024,y:1180, /* v849 cat by the centre fire, never floating in the void */c:0,a:5,dir:1,phase:5,pause:1,tx:1180,ty:1080}]; /* v672 one living cat per settlement */
let currentUser=null;const nm24=v=>String(v||'ماجراجو').slice(0,24); /* v381 social sanitizers usable during local restore */
let S={lv:1,xp:0,coins:100, /* v1459 default is not fake progress: lv2/254 default blocked and overwrote real lv1 cloud hero on fresh device */hp:124,mp:60,pot:3,atk:14,def:6,atkBonus:0,defBonus:0,cls:'warrior',spec:'',heroName:'',heroCreated:0,heroCreatedAt:'',skin:0,loot:{},quests:{},done:{},friends:[],party:null,guild:null,ashBond:0,echoRating:1000,echoStreak:0,echoWins:0,echoLosses:0,companion:null,guildHall:null,ashHome:null,wear:null,deep:null,ach:null,prof:null,mail:null,mounts:null,story:null,audio:null,counters:null,missions:null,guestErrands:{},outsideErrands899:{},outsideGarden901:null,sourcePack:{mats:{},owned:{},equipped:{},recipes:{},derived:null},sourceQuest:{step:0,state:'available',defeated:0},sourceSide1249:{},sourceDeep:{run:null,ruinsStage:0,ruinsClears:0},regionChains:{},regionGear:{owned:{},equipped:{}},regionElixirs:{},regionBanners:{owned:{},raised:{}},deepEvent:null,difficulty:'normal',bossRooms:{},regionGate1251:{unlocked:[],defeatedAt:{}},mountRental:null,profVigor:100,profVigorAt:0,mats:null,plot:null,houseBuild:null,sky1233:null,npc1244:null,zoom:1,sound:true,mount:0,miniClosed1247:false,heroStyle:0,px:1024,py:1270,pscene:'city',posUser:''};
function sp0(o){const cap=(v,m)=>isFinite(v)?Math.max(0,Math.min(m,Math.floor(v))):0,mats={},owned={},equipped={},recipes={};
 if(o.mats&&typeof o.mats==='object'&&!Array.isArray(o.mats))for(const[k,q]of Object.entries(o.mats)){if(/^[a-z0-9_]{3,48}$/.test(k)&&cap(q,999999)>0)mats[k]=cap(q,999999);if(Object.keys(mats).length>=42)break}
 if(o.owned&&typeof o.owned==='object'&&!Array.isArray(o.owned))for(const[k,q]of Object.entries(o.owned)){if(/^item_recipe_\d+_\d+_\d+$/.test(k)&&cap(q,999)>0)owned[k]=cap(q,999);if(Object.keys(owned).length>=260)break}
 if(o.equipped&&typeof o.equipped==='object'&&!Array.isArray(o.equipped))for(const slot of['سلاح اصلی','سلاح دوم','زره','کلاه','چکمه','دستکش','ساق‌پوش','بازوبند','حلقه ۱','حلقه ۲','گردنبند','شنل','نشان']){const id=o.equipped[slot];if(typeof id==='string'&&owned[id]>0)equipped[slot]=id}
 if(o.recipes&&typeof o.recipes==='object'&&!Array.isArray(o.recipes))for(const k of Object.keys(o.recipes)){if(/^recipe_\d+_\d+_\d+$/.test(k))recipes[k]=1;if(Object.keys(recipes).length>=260)break}
 for(const id of Object.keys(owned))recipes['recipe'+id.slice('item_recipe'.length)]=1;
 const d0=o.derived&&typeof o.derived==='object'&&!Array.isArray(o.derived)?o.derived:{},dc=(v,m)=>isFinite(v)?Math.max(0,Math.min(m,+v)):0;
 const derived={maxHp:dc(d0.maxHp,100000),maxMp:dc(d0.maxMp,100000),physAtk:dc(d0.physAtk,100000),magAtk:dc(d0.magAtk,100000),physDef:dc(d0.physDef,100000),magDef:dc(d0.magDef,100000),crit:dc(d0.crit,35),dodge:dc(d0.dodge,30),accuracy:dc(d0.accuracy,97),speed:dc(d0.speed,10000),power:dc(d0.power,1000000)};
 return{mats,owned,equipped,recipes,derived}} /* v828/v831/v832 */
let profileHeroStamp1081={uid:'',stamp:''}; /* v1081 profile stamp is the authority; a stale cloud save applied after the account read must never erase or revert it */
/* v1251 Eron: entrance to region 2..10 is the physical gate inside
   area 5's final-boss room of the previous region. It opens only
   after that boss is defeated and stays open permanently for that
   player (saved local + cloud). No menu/map/atlas teleport bypass:
   travelTo itself refuses a locked region. */
function regionGateState1251(){if(!S.regionGate1251||typeof S.regionGate1251!=='object'||Array.isArray(S.regionGate1251))S.regionGate1251={unlocked:[],defeatedAt:{}};const q=S.regionGate1251;if(!Array.isArray(q.unlocked))q.unlocked=[];q.unlocked=[...new Set(q.unlocked.filter(v=>Number.isInteger(v)&&v>=2&&v<=10))].sort((a,b)=>a-b);if(!q.defeatedAt||typeof q.defeatedAt!=='object'||Array.isArray(q.defeatedAt))q.defeatedAt={};return q}
function regionGateUnlocked1251(dest){return dest<=1||regionGateState1251().unlocked.includes(dest)}
function regionGateDefeat1251(r){if(!Number.isInteger(r)||r<1||r>9)return false;const q=regionGateState1251(),dest=r+1;if(!q.unlocked.includes(dest)){q.unlocked.push(dest);q.unlocked.sort((a,b)=>a-b);q.defeatedAt[dest]=Date.now();return true}return false}
function regionOfScene1251(sc){const m=/^(?:r|z)([1-9]|10)(?:_[1-5])?$/.exec(String(sc||''));return m?+m[1]:0}
function regionGateCanEnter1251(dest){if(dest<=1||regionGateUnlocked1251(dest))return true;const cur=regionOfScene1251(typeof scene!=='undefined'?scene:'');return cur>=dest /* already there / moving back never strands */}
window.__regionGate1251={unlocked:regionGateUnlocked1251,defeat:regionGateDefeat1251,canEnter:regionGateCanEnter1251,state:regionGateState1251,physicalGateInBossRoom:true,permanentPerPlayer:true,noTeleportBypass:true,extraButton:false,newSql:false};
function restoreExtraState(o){ /* v366 difficulty, boss-room cooldowns and rental mount survive reload/cloud */ if(!o||typeof o!=='object')return;{const full1251=('lv'in o)||('pscene'in o)||('heroName'in o);if(o.regionGate1251!==undefined||full1251){const src=o.regionGate1251&&typeof o.regionGate1251==='object'&&!Array.isArray(o.regionGate1251)?o.regionGate1251:{},unlocked=Array.isArray(src.unlocked)?[...new Set(src.unlocked.filter(v=>Number.isInteger(v)&&v>=2&&v<=10))]:[],defeatedAt={};if(src.defeatedAt&&typeof src.defeatedAt==='object'&&!Array.isArray(src.defeatedAt))for(const d of unlocked)if(isFinite(src.defeatedAt[d]))defeatedAt[d]=Math.max(0,Math.min(Date.now(),+src.defeatedAt[d]));/* grandfather: a hero saved inside a later region (pre-v1251 route) keeps that region and earlier ones, never a future one */const savedRegion1251=regionOfScene1251(o.pscene||S.pscene);for(let d=2;d<=savedRegion1251;d++)if(!unlocked.includes(d))unlocked.push(d);/* a live final-boss cooldown proves a recent defeat */if(o.bossRooms&&typeof o.bossRooms==='object')for(let r=1;r<=9;r++)if(isFinite(o.bossRooms['bossroom-'+r+'-5-boss'])&&o.bossRooms['bossroom-'+r+'-5-boss']>Date.now()&&!unlocked.includes(r+1))unlocked.push(r+1);S.regionGate1251={unlocked:unlocked.sort((a,b)=>a-b),defeatedAt}}} /* v1251 permanent boss-gate unlocks sanitized on local + cloud restore */if(typeof o.miniClosed1247==='boolean')S.miniClosed1247=o.miniClosed1247;if(isFinite(o.mount))S.mount=Math.max(0,Math.min(Date.now()+864e7,+o.mount));if(isFinite(o.regenAt1148))S.regenAt1148=Math.max(0,Math.min(Date.now(),+o.regenAt1148)); /* v1247 all-field save: minimap choice + mount timer + regen stamp restore on local and cloud paths */if(['normal','hard','hell'].includes(o.difficulty))S.difficulty=o.difficulty;if(o.bossRooms&&typeof o.bossRooms==='object'&&!Array.isArray(o.bossRooms)){const now=Date.now(),out={};for(const[k,v]of Object.entries(o.bossRooms))if(/^bossroom-(?:[1-9]|10)-[1-5]-(?:mini|boss)$/.test(k)&&isFinite(v)&&v>now)out[k]=Math.min(v,now+12*3600000);S.bossRooms=out}if(o.mountRental&&typeof o.mountRental==='object'&&['stable','farm','cart'].includes(o.mountRental.kind)&&isFinite(o.mountRental.until)&&o.mountRental.until>Date.now())S.mountRental={kind:o.mountRental.kind,until:Math.min(o.mountRental.until,Date.now()+600000) /* v418 extended rental survives reload, cap 10min */};else if(o.mountRental!==undefined)S.mountRental=null;if(o.guestErrands!==undefined){const out={},td=tehranDay();if(o.guestErrands&&typeof o.guestErrands==='object'&&!Array.isArray(o.guestErrands))for(const b of ALL_B){const q=o.guestErrands[b.id];if(q&&typeof q==='object'&&['active','ready','done'].includes(q.state)&&Number.isInteger(q.day)&&q.day>=td-1&&q.day<=td)out[b.id]={day:q.day,state:q.state}}S.guestErrands=out} /* v730 guest errands sanitized both restore paths, real buildings and Tehran day only */
 if(o.sourcePack!==undefined){const sp=o.sourcePack&&typeof o.sourcePack==='object'&&!Array.isArray(o.sourcePack)?sp0(o.sourcePack):{mats:{},owned:{},equipped:{},recipes:{},derived:null};S.sourcePack=sp} /* v828 source pack sanitized both restore paths */
 if(o.sourceQuest!==undefined){const q=o.sourceQuest&&typeof o.sourceQuest==='object'&&!Array.isArray(o.sourceQuest)?o.sourceQuest:{};const step=Math.max(0,Math.min(6,Math.floor(q.step)||0));S.sourceQuest={step,state:step>=6?'done':(q.state==='active'?'active':'available'),defeated:q.state==='active'&&step<6?Math.max(0,Math.min(1,Math.floor(q.defeated)||0)):0}} /* v830 main chain sanitized */
 if(o.sourceSide1249!==undefined){const raw=o.sourceSide1249&&typeof o.sourceSide1249==='object'&&!Array.isArray(o.sourceSide1249)?o.sourceSide1249:{};const out={};for(const id of['mira_burnt_forest_report','liora_thorn_grove_samples','bram_ash_hills_ore','nara_vardash_samples','ella_southern_plains_supply','amon_rootbound_relics']){const q=raw[id];if(q&&typeof q==='object'&&['active','done'].includes(q.state))out[id]={state:q.state,kills:q.state==='active'?Math.max(0,Math.min(3,Math.floor(q.kills)||0)):3}}S.sourceSide1249=out} /* v1249 six source side quests sanitized both restore paths */
 if(o.regionChains!==undefined){const out={},src=o.regionChains&&typeof o.regionChains==='object'&&!Array.isArray(o.regionChains)?o.regionChains:{};for(let r=2;r<=10;r++){const q=src[r]&&typeof src[r]==='object'&&!Array.isArray(src[r])?src[r]:{},step=Math.max(0,Math.min(6,Math.floor(q.step)||0));out[r]={step,state:step>=6?'done':q.state==='active'?'active':'available',defeated:step<6&&q.state==='active'?Math.max(0,Math.min(1,Math.floor(q.defeated)||0)):0}}S.regionChains=out} /* v867 region chains sanitized both restore paths */
 if(o.regionGear!==undefined){const src=o.regionGear&&typeof o.regionGear==='object'&&!Array.isArray(o.regionGear)?o.regionGear:{},owned={},equipped={};if(src.owned&&typeof src.owned==='object'&&!Array.isArray(src.owned))for(let r=1;r<=10;r++)for(const slot of['weapon','armor','charm']){const id='rg'+r+'-'+slot;if(src.owned[id]>0)owned[id]=1}if(src.equipped&&typeof src.equipped==='object'&&!Array.isArray(src.equipped))for(const slot of['weapon','armor','charm']){const id=src.equipped[slot];if(typeof id==='string'&&owned[id]&&id.endsWith('-'+slot))equipped[slot]=id}S.regionGear={owned,equipped}} /* v868 region gear sanitized both restore paths */
 if(o.profPath890!==undefined)S.profPath890=['ember','root','echo'].includes(o.profPath890)?o.profPath890:null; /* v891 profession path survives reload/cloud */
 if(o.npc1244!==undefined){const src=o.npc1244&&typeof o.npc1244==='object'&&!Array.isArray(o.npc1244)?o.npc1244:{},out={};for(const[k,v]of Object.entries(src))if(/^(sky|keeper)-[a-z0-9-]{2,24}$/.test(k)&&typeof v==='string'&&v.length<=40)out[k]=v;S.npc1244=out} /* v1244 NPC daily service/quest state sanitized */
 if(o.outsideErrands899!==undefined){const out={},td=tehranDay(),src=o.outsideErrands899&&typeof o.outsideErrands899==='object'&&!Array.isArray(o.outsideErrands899)?o.outsideErrands899:{};for(let d=1;d<=10;d++){const q=src[d];if(q&&typeof q==='object'&&['active','ready','done'].includes(q.state)&&Number.isInteger(q.day)&&q.day>=td-1&&q.day<=td)out[d]={day:q.day,state:q.state}}S.outsideErrands899=out} /* v899 outside errands sanitized both restore paths */
 if(o.outsideGarden901!==undefined){const q=o.outsideGarden901&&typeof o.outsideGarden901==='object'&&!Array.isArray(o.outsideGarden901)?o.outsideGarden901:null;S.outsideGarden901=q&&q.day===tehranDay()&&Number.isInteger(q.district)&&q.district>=1&&q.district<=10&&['ember','root','echo'].includes(q.id)?{day:q.day,district:q.district,id:q.id}:null} /* v901 outside garden blessing sanitized both restore paths */
 if(o.sky1233!==undefined){const q=o.sky1233&&typeof o.sky1233==='object'&&!Array.isArray(o.sky1233)?o.sky1233:{};const stones=Array.isArray(q.stones)?[...new Set(q.stones.filter(v=>Number.isInteger(v)&&v>=0&&v<=3))]:[];S.sky1233={stones,teleport:q.teleport?1:0,flight:q.flight?1:0,visits:Math.max(0,Math.min(100000,Math.floor(q.visits)||0)),lanterns:Array.isArray(q.lanterns)?[...new Set(q.lanterns.filter(v=>Number.isInteger(v)&&v>=0&&v<=2))]:[],rewardCycle:isFinite(q.rewardCycle)?Math.floor(q.rewardCycle):-1,chestCycle:isFinite(q.chestCycle)?Math.floor(q.chestCycle):-1,returnSide:Number.isInteger(q.returnSide)&&q.returnSide>=0&&q.returnSide<=3?q.returnSide:0,scrolls:Math.max(0,Math.min(99,Math.floor(q.scrolls)||0)),scrollCycle:isFinite(q.scrollCycle)?Math.floor(q.scrollCycle):-1,region:Number.isInteger(q.region)&&q.region>=1&&q.region<=6?q.region:1,area:Number.isInteger(q.area)&&q.area>=1&&q.area<=4?q.area:1,classQuest:Math.max(0,Math.min(4,Math.floor(q.classQuest)||0)),bosses:Array.isArray(q.bosses)?[...new Set(q.bosses.filter(v=>Number.isInteger(v)&&v>=1&&v<=6))]:[],visited:Array.isArray(q.visited)?[...new Set(q.visited.filter(v=>Number.isInteger(v)&&v>=1&&v<=6))]:[1],skyLoot:Array.isArray(q.skyLoot)?q.skyLoot.filter(v=>typeof v==='string'&&v.length<=60).slice(0,60):[],cityQuests:(q.cityQuests&&typeof q.cityQuests==='object'&&!Array.isArray(q.cityQuests))?Object.fromEntries(Object.entries(q.cityQuests).filter(([k,v])=>/^[a-z]{3,12}$/.test(k)&&(v==='active'||v==='done')).slice(0,20)):{},interior:['forge','alchemy','inn','market','temple','library','clinic','stable','guild'].includes(q.interior)?q.interior:'',skyKills:Math.max(0,Math.min(100000,Math.floor(q.skyKills)||0)),chests1234:(q.chests1234&&typeof q.chests1234==='object'&&!Array.isArray(q.chests1234))?Object.fromEntries(Object.entries(q.chests1234).filter(([k,v])=>/^[1-6]-[1-4]$/.test(k)&&v).slice(0,24)):{},areaKills1234:(q.areaKills1234&&typeof q.areaKills1234==='object'&&!Array.isArray(q.areaKills1234))?Object.fromEntries(Object.entries(q.areaKills1234).filter(([k,v])=>/^[1-6]-[1-4]$/.test(k)&&isFinite(v)).map(([k,v])=>[k,Math.max(0,Math.min(100000,Math.floor(v)))]).slice(0,24)):{},missions1234:(q.missions1234&&typeof q.missions1234==='object'&&!Array.isArray(q.missions1234))?Object.fromEntries(Object.entries(q.missions1234).filter(([k,v])=>/^[1-6]-[1-4]$/.test(k)&&(v==='active'||v==='done')).slice(0,24)):{}}} /* v1234 sky city/chest/mission persist */ /* v1233 sky island unlocks sanitized both restore paths */
 if(o.regionElixirs!==undefined){const out={},src=o.regionElixirs&&typeof o.regionElixirs==='object'&&!Array.isArray(o.regionElixirs)?o.regionElixirs:{};for(let r=1;r<=10;r++){const q=Math.max(0,Math.min(999,Math.floor(src['re'+r])||0));if(q>0)out['re'+r]=q}S.regionElixirs=out} /* v870 region elixirs sanitized both restore paths */
 if(o.regionBanners!==undefined){const src=o.regionBanners&&typeof o.regionBanners==='object'&&!Array.isArray(o.regionBanners)?o.regionBanners:{},owned={},raised={};for(let r=1;r<=10;r++){const id='rb'+r;if(src.owned&&src.owned[id]>0)owned[id]=1;if(owned[id]&&src.raised&&src.raised[id])raised[id]=1}S.regionBanners={owned,raised}} /* v871 region banners sanitized both restore paths */
 if(o.sourceDeep!==undefined){const d=o.sourceDeep&&typeof o.sourceDeep==='object'&&!Array.isArray(o.sourceDeep)?o.sourceDeep:{};S.sourceDeep={run:d.run&&['dungeon_thorn','dungeon_south'].includes(d.run.id)&&Number.isInteger(d.run.wave)&&d.run.wave>=1&&d.run.wave<=6?{id:d.run.id,wave:d.run.wave}:null,ruinsStage:Math.max(0,Math.min(4,Math.floor(d.ruinsStage)||0)),ruinsClears:Math.max(0,Math.min(100000,Math.floor(d.ruinsClears)||0)),ruinBoonDay:isFinite(d.ruinBoonDay)?Math.floor(d.ruinBoonDay):0,ruinBoonEarned:Math.max(0,Math.min(2,Math.floor(d.ruinBoonEarned)||0)),ruinBoons:Array.isArray(d.ruinBoons)?[...new Set(d.ruinBoons.filter(v=>['ember','rootstone','memory','thread'].includes(v)))].slice(0,2):[]}} /* v833 source deep sanitized */
 /* v375 job-tower state caps: souls/stones/skills bounded, cursed 1..50,
    heritage boolean, tower floor 0..10, stats known keys, lock 0..120,
    choices only real tower items */
 const cap=(v,m)=>isFinite(v)?Math.max(0,Math.min(m,Math.floor(v))):0;
 /* v378 core/loot caps: hero numbers, echo record, prof vigor and loot bounded on both restore paths; loot only r1-r10/shard/named, named names bounded */
 const coreCaps={lv:[1,100],xp:[0,1000000],coins:[0,999999999],hp:[0,100000],mp:[0,100000],pot:[0,9999],skin:[0,999999],atkBonus:[0,5000],defBonus:[0,5000],ashBond:[0,100000],echoRating:[0,10000],echoStreak:[0,1000000],echoWins:[0,1000000],echoLosses:[0,1000000],profVigor:[0,100]};
 for(const[k,[lo,hi]]of Object.entries(coreCaps))if(isFinite(o[k]))S[k]=Math.max(lo,Math.min(hi,Math.floor(o[k])));
 if(o.heroStyle!==undefined)S.heroStyle=o.heroStyle?1:0;
 if(o.zoom!==undefined)S.zoom=[.8,1,1.25].includes(o.zoom)?o.zoom:1; /* v470 forged zoom cannot break camera */
 if(o.px!==undefined)S.px=isFinite(o.px)?Math.max(0,Math.min(20480,Math.floor(o.px))):1024; /* v471 position fields bounded both paths */
 if(o.py!==undefined)S.py=isFinite(o.py)?Math.max(0,Math.min(20000,Math.floor(o.py))):1270;
 if(o.pscene!==undefined)S.pscene=typeof o.pscene==='string'&&/^(city|outside|sky|in|grainfield|rootwood|ironhollow|r(?:[1-9]|10)|z(?:[1-9]|10)_[1-5])$/.test(o.pscene)?o.pscene:'city';if(typeof o.pbuilding==='string')S.pbuilding=o.pbuilding; /* v1261 interior reload survives cloud sanitize */
 if(o.posUser!==undefined)S.posUser=typeof o.posUser==='string'?o.posUser.slice(0,64):'';
 if(o.heroCreatedAt!==undefined){const stamp1081=typeof o.heroCreatedAt==='string'&&isFinite(Date.parse(o.heroCreatedAt))?new Date(Date.parse(o.heroCreatedAt)).toISOString():'';const guard1082=profileHeroStamp1081.uid&&typeof currentUser!=='undefined'&&currentUser&&profileHeroStamp1081.uid===currentUser.id?profileHeroStamp1081:null;if(guard1082&&guard1082.stamp)S.heroCreatedAt=guard1082.stamp;else if(stamp1081&&!(guard1082&&guard1082.pending1082))S.heroCreatedAt=stamp1081} /* v1082 root: a stamp-less profile set the guard stamp to '' and that empty guard then erased the known persisted stamp on every cloud apply, and a newly created hero never updated the guard, so a stale cloud save could resurrect the deleted hero stamp; empty guard never erases, pending-create guard blocks stale save stamps until capture lands */ /* v1081 root: account read set the profile stamp, then the cloud save (saved before the stamp existed, heroCreatedAt:'', or carrying the deleted hero's stamp) applied over it and erased/reverted it every entry, so the persisted stamp v1080 relied on was gone again; profile stamp wins, empty/invalid save stamp never erases a known one */
 if(isFinite(o.profVigorAt))S.profVigorAt=Math.max(0,Math.min(Date.now(),Math.floor(o.profVigorAt)));
 if(o.loot&&typeof o.loot==='object'&&!Array.isArray(o.loot)){const out={};
 for(let r=1;r<=10;r++)if(cap(o.loot['r'+r],999999)>0)out['r'+r]=cap(o.loot['r'+r],999999);
 if(cap(o.loot.shard,999999)>0)out.shard=cap(o.loot.shard,999999);
 if(o.loot.named&&typeof o.loot.named==='object'&&!Array.isArray(o.loot.named)){const named={};
 for(const[n,q]of Object.entries(o.loot.named)){if(typeof n!=='string'||!n.trim()||n.length>80)continue;
 const v=cap(q,999999);if(v>0)named[n]=v;if(Object.keys(named).length>=500)break}
 if(Object.keys(named).length)out.named=named}
 S.loot=out}
 if(o.souls!==undefined)S.souls=cap(o.souls,1000000);
 if(o.skillStones!==undefined)S.skillStones=cap(o.skillStones,10000);
 if(o.bossSkills!==undefined)S.bossSkills=cap(o.bossSkills,10000);
 if(o.fusedSkills!==undefined)S.fusedSkills=cap(o.fusedSkills,10000);
 if(o.cursed!==undefined)S.cursed=o.cursed&&isFinite(o.cursed.left)&&o.cursed.left>=1?{left:Math.min(50,Math.floor(o.cursed.left)),bonus:Math.max(0,Math.min(60,Math.floor(o.cursed.bonus)||0))} /* v425 cursed actual bonus */:null;
 if(o.heritage!==undefined)S.heritage=!!o.heritage;
 if(o.tower!==undefined){const t=o.tower&&typeof o.tower==='object'?o.tower:{},stats={};
 for(const k of['str','agi','int','spi','vit','acc','spd','luk'])if(t.stats&&isFinite(t.stats[k]))stats[k]=cap(t.stats[k],200);
 const items={'str':['⚔️','تیغه قدرت'],'agi':['🌀','چکمه چابکی'],'int':['🔮','گوی هوش'],'spi':['✨','مهر اراده'],'vit':['❤️','قلب بنیه'],'acc':['🎯','چشم دقت'],'spd':['💨','باد سرعت'],'luk':['🍀','سکه شانس']};
 let choices=null;
 if(Array.isArray(t.choices)){const seen=new Set(),out=[];
 for(const c of t.choices){if(Array.isArray(c)&&items[c[2]]&&!seen.has(c[2])&&isFinite(c[3])){seen.add(c[2]);out.push([items[c[2]][0],items[c[2]][1],c[2],Math.max(1,Math.min(30,Math.floor(c[3])))])}}
 if(out.length)choices=out.slice(0,4)}
 S.tower={floor:cap(t.floor,10),stats,lockUntil:cap(t.lockUntil,100) /* v423 lock never above level cap */,choices}}
 if(o.deepEvent!==undefined){const e=o.deepEvent;S.deepEvent=e&&typeof e==='object'&&!Array.isArray(e)&&isFinite(e.week)&&isFinite(e.region)?{week:Math.floor(e.week),region:Math.max(1,Math.min(10,Math.floor(e.region))),dungeon:e.dungeon?1:0,tower:e.tower?1:0,hidden:e.hidden?1:0,claimed:e.claimed?1:0}:null} /* v1177 deep event survives reload/cloud */
 if(o.bossOath887!==undefined){const e=o.bossOath887;S.bossOath887=e&&typeof e==='object'&&!Array.isArray(e)&&isFinite(e.r)&&isFinite(e.zi)?{r:Math.max(1,Math.min(10,Math.floor(e.r))),zi:Math.max(1,Math.min(5,Math.floor(e.zi))),kind:String(e.kind||'').slice(0,24),id:String(e.id||'').slice(0,64),active:e.active?1:0}:null} /* v1177 boss oath survives reload/cloud */
 /* v383 companion/guild-hall/ash-home/wear caps: forged save or server reply
    cannot mint hall buffs, home storage or companion power; both restore
    paths and server applies pass through here */
 if(o.companion!==undefined){const c=o.companion,names={ember:'روباه اخگر',owl:'جغد خاکستر',wisp:'روح سنگی'};
 S.companion=c&&typeof c==='object'&&names[c.kind]?{kind:c.kind,bond:cap(c.bond,300),
 lv:Math.max(1,cap(c.lv,100)),xp:cap(c.xp,5999),
 name:typeof c.name==='string'&&/^[\p{L}\p{N} _-]{1,20}$/u.test(c.name.trim())?c.name.trim():names[c.kind],path888:['fang','guard','spirit'].includes(c.path888)&&cap(c.bond,300)>=25?c.path888:undefined}:null}
 if(o.guildHall!==undefined){const h=o.guildHall;
 S.guildHall=h&&typeof h==='object'&&!Array.isArray(h)?{name:typeof h.name==='string'?h.name.slice(0,24):'انجمن',
 flame:cap(h.flame,10),stone:cap(h.stone,10),echo:cap(h.echo,10),soul:cap(h.soul,10),
 treasuryCoins:cap(h.treasuryCoins,999999999),treasurySkin:cap(h.treasurySkin,999999),
 soulLink:cap(h.soulLink,1000000),power:cap(h.power,1000000),
 soldiers:Math.min(cap(h.soldiers,1000000),5+cap(h.echo,10)*5),
 defenseWins:cap(h.defenseWins,1000000),defenseLosses:cap(h.defenseLosses,1000000),
 leaderId:typeof h.leaderId==='string'?h.leaderId.slice(0,64):'',
 defenseDay:typeof h.defenseDay==='string'&&h.defenseDay.length<=32?h.defenseDay:null}:null}
 if(o.ashHome!==undefined){const h=o.ashHome;
 if(h&&typeof h==='object'&&!Array.isArray(h)){const storage={},trophies={};
 if(h.storage&&typeof h.storage==='object'&&!Array.isArray(h.storage))
 for(const[k,q]of Object.entries(h.storage)){const ok=k==='skin'||k==='pot'||/^r(?:[1-9]|10)$/.test(k)||
 (k.startsWith('named:')&&k.length>6&&k.length<=86);const v=cap(q,999999);
 if(ok&&v>0)storage[k]=v;if(Object.keys(storage).length>=500)break}
 if(h.trophies&&typeof h.trophies==='object'&&!Array.isArray(h.trophies))
 for(const n of Object.keys(h.trophies)){if(n.trim()&&n.length<=80)trophies[n]=1;
 if(Object.keys(trophies).length>=500)break}
 S.ashHome={lv:Math.max(1,cap(h.lv,10)),ember:cap(h.ember,1000000),
 used:cap(h.used,1000000),capacity:cap(h.capacity,1000000),storage,trophies,
 gardenDay:typeof h.gardenDay==='string'&&h.gardenDay.length<=32?h.gardenDay:null,
 restDay:typeof h.restDay==='string'&&h.restDay.length<=32?h.restDay:null}}
 else S.ashHome=null}
 /* v1248 every system field sanitized on local+cloud restore */
 if(o.deep!==undefined){const d=o.deep&&typeof o.deep==='object'&&!Array.isArray(o.deep)?o.deep:{},clears={},best={},hidden={};
  for(let r=1;r<=10;r++){if(cap(d.clears&&d.clears[r],100000))clears[r]=cap(d.clears[r],100000);if(cap(d.best&&d.best[r],6))best[r]=cap(d.best[r],6)}
  if(d.hidden&&typeof d.hidden==='object'&&!Array.isArray(d.hidden))for(const k of Object.keys(d.hidden))if(/^d\d{1,10}$/.test(k)&&d.hidden[k])hidden[k]=1;
  const run=d.run&&Number.isInteger(d.run.r)&&d.run.r>=1&&d.run.r<=10&&Number.isInteger(d.run.wave)&&d.run.wave>=1&&d.run.wave<=6?{r:d.run.r,wave:d.run.wave,blessings:Array.isArray(d.run.blessings)?[...new Set(d.run.blessings.filter(v=>['flame','stone','echo'].includes(v)))].slice(0,d.run.wave>=5?2:d.run.wave>=3?1:0):[]}:null;
  S.deep={depth:cap(d.depth,1000000),keys:cap(d.keys,10000),towerFloor:cap(d.towerFloor,20),towerBest:cap(d.towerBest,20),clears,best,hidden,run,
   towerRelics:cap(d.towerFloor,20)&&Array.isArray(d.towerRelics)?[...new Set(d.towerRelics.filter(v=>['sun','root','moon','wind'].includes(v)))].slice(0,4):[]}}
 if(o.ach!==undefined){const out={},src=o.ach&&typeof o.ach==='object'&&!Array.isArray(o.ach)?o.ach:{};
  for(const[k,v]of Object.entries(src))if(/^[a-z0-9_]{3,32}$/.test(k)&&cap(v,4102444800000))out[k]=cap(v,4102444800000);S.ach=out}
 if(o.prof!==undefined){const out={},src=o.prof&&typeof o.prof==='object'&&!Array.isArray(o.prof)?o.prof:{};
  for(const k of['herb','mine','hunt','fish','smith','scribe']){const q=src[k]&&typeof src[k]==='object'?src[k]:{};out[k]={lv:Math.max(1,cap(q.lv,100)),xp:cap(q.xp,9999)}}S.prof=out}
 if(o.mounts!==undefined){const src=o.mounts&&typeof o.mounts==='object'&&!Array.isArray(o.mounts)?o.mounts:{},owned={};
  for(const k of['ash_horse','ember_wolf','sky_ray','crown_drake'])if(src.owned&&src.owned[k])owned[k]=Math.max(1,Math.min(Date.now(),Math.floor(src.owned[k])||1));
  S.mounts={owned,equipped:owned[src.equipped]?src.equipped:null};
  if(['swift','guard','spirit'].includes(src.training889)&&Object.keys(owned).length)S.mounts.training889=src.training889}
 if(o.story!==undefined){const choices={},src=o.story&&typeof o.story==='object'&&!Array.isArray(o.story)?o.story:{};
  if(src.choices&&typeof src.choices==='object')for(let i=0;i<10;i++)if(src.choices[i]===0||src.choices[i]===1)choices[i]=src.choices[i];S.story={choices}}
 if(o.audio!==undefined){const a=o.audio&&typeof o.audio==='object'&&!Array.isArray(o.audio)?o.audio:{};
  S.audio={music:a.music!==false,sfx:a.sfx!==false,volume:isFinite(a.volume)?Math.max(0,Math.min(1,+a.volume)):.7}}
 if(o.counters!==undefined){const c=o.counters&&typeof o.counters==='object'&&!Array.isArray(o.counters)?o.counters:{};
  S.counters={wins:cap(c.wins,1000000),bosses:cap(c.bosses,1000000),events:cap(c.events,1000000)}}
 if(o.missions!==undefined){const m=o.missions&&typeof o.missions==='object'&&!Array.isArray(o.missions)?o.missions:{},
  keys=['battle','fountain','smith','potion','heal','bless','ench','sell','mount','rest','hunt','bread','named','trophy'],pick=(src,max)=>{const out={};if(src&&typeof src==='object'&&!Array.isArray(src))for(const k of keys)if(cap(src[k],max))out[k]=cap(src[k],max);return out};
  S.missions={day:cap(m.day,100000),week:cap(m.week,100000),tz:m.tz?1:0,streak:cap(m.streak,3650),prog:pick(m.prog,9),claimed:pick(m.claimed,1),wprog:pick(m.wprog,27),wclaimed:pick(m.wclaimed,1)}}
 if(o.mail!==undefined)S.mail=null; /* mail lives server-side, never in save */
 if(o.wear!==undefined){const w=o.wear;
 S.wear=w&&typeof w==='object'?{weapon:Math.min(100,cap(w.weapon,100)),
 armor:Math.min(100,cap(w.armor,100)),temper:cap(w.temper,500)}:null}}
function restoreHouseState(o){ /* v368 mats/plot/build restore parity local+cloud, sanitized like v255 */ if(!o||typeof o!=='object')return;const num=v=>Math.max(0,Math.min(1000000,Math.floor(+v)||0));if(o.mats&&typeof o.mats==='object')S.mats={wood:num(o.mats.wood),stone:num(o.mats.stone),iron:num(o.mats.iron),herb:num(o.mats.herb),crystal:num(o.mats.crystal),salt:num(o.mats.salt)} /* v1780 gathered mats survive restore, were silently deleted */;const ok=q=>q&&Number.isInteger(q.district)&&q.district>=1&&q.district<=10&&Number.isInteger(q.plot)&&q.plot>=1&&q.plot<=100;if(ok(o.plot))S.plot={district:o.plot.district,plot:o.plot.plot,type:Math.max(0,Math.min(20,Math.floor(+o.plot.type)||0))};const b=o.houseBuild;if(b&&ok(b)&&Number.isInteger(b.type)&&b.type>=0&&b.type<=20&&Number.isInteger(b.stage)&&b.stage>=0&&b.stage<=5){const d={};if(b.delivered&&typeof b.delivered==='object')for(const k of['wood','stone','skin','iron','shard'])if(num(b.delivered[k])>0)d[k]=num(b.delivered[k]);S.houseBuild={district:b.district,plot:b.plot,type:b.type,stage:b.stage,delivered:d,complete:!!b.complete,place:[-1,0,1].includes(b.place)?b.place:0,readyAt:isFinite(b.readyAt)?Math.max(0,+b.readyAt):0,cancelled963:b.cancelled963&&Number.isInteger(b.cancelled963.type)&&Number.isInteger(b.cancelled963.stage)?{type:b.cancelled963.type,stage:b.cancelled963.stage,at:+b.cancelled963.at||0}:undefined}}if([.8,1,1.25].includes(o.zoom))S.zoom=o.zoom;if(typeof o.sound==='boolean')S.sound=o.sound}
function restoreQuestState(o){ /* v377 quest/done caps: only real buildings, state/tier bounded, title/text/event/reward/xp recomputed so edited save cannot forge reward or inject panel text; done only guild/guard daily stamps */
if(!o||typeof o!=='object')return;
if(o.quests&&typeof o.quests==='object'&&!Array.isArray(o.quests)){const out={};
for(const b of ALL_B){const q=o.quests[b.id];if(!q||typeof q!=='object'||!['active','ready','done'].includes(q.state))continue;
const tier=Math.max(1,Math.min(1000,Math.floor(+q.tier)||1)),base=questOf(b);
out[b.id]={tier,xp:40+(tier-1)*15,title:'کار '+b.npc+(tier>1?' — مرحله '+fa(tier):''),event:base.event,text:base.text,reward:Math.round((60+S.lv*10)*(1+(tier-1)*.5)),state:q.state}}
S.quests=out}
if(o.done&&typeof o.done==='object'&&!Array.isArray(o.done)){const out={};
for(const k of['guild','guard'])if(typeof o.done[k]==='string'&&o.done[k].length<=32)out[k]=o.done[k];
S.done=out}}
try{let o=null,best1099=-1;const norm1099=v=>{if(!v||typeof v!=='object')return null;for(const k of['state','save','data','hero','ashCityV150'])if(v[k]&&typeof v[k]==='object'&&(v[k].heroCreated||v[k].heroName||v[k].posUser))return v[k];return v};const score1099=v=>((v.heroCreated||(typeof v.heroName==='string'&&v.heroName.trim().length>=2))?4:0)+(v.posUser?2:0);const keys1099=['etranom-ashcity-v118','etranom-ashcity-v118-backup1050','etranom-simple-v1'];try{for(let i1099=0;i1099<localStorage.length;i1099++){const k1099=localStorage.key(i1099);if(k1099&&/^etranom-(ashcity|simple|save|hero)/.test(k1099)&&!keys1099.includes(k1099))keys1099.push(k1099)}}catch(e1099){}for(const k1050 of keys1099){try{const raw1050=localStorage.getItem(k1050);if(!raw1050)continue;const cand1050=norm1099(JSON.parse(raw1050));if(!cand1050)continue;const sc1099=score1099(cand1050);if(!o||sc1099>best1099||(sc1099===best1099&&(cand1050.savedAt1046||0)>=(o.savedAt1046||0))){o=cand1050;best1099=sc1099}}catch(e1050){}} /* v1099 root of known-hero miss: newest-by-stamp selection let a hero-less simple/backup copy (savedAt tie, later in list) overwrite the real hero+posUser copy, so boot fell to busy form; hero-bearing copy now wins across all historical save keys/formats, newest among equals */
if(o){for(const k of['lv','xp','coins','hp','mp','pot','atk','def','atkBonus','defBonus','skin','heroStyle','ashBond','echoRating','echoStreak','echoWins','echoLosses','profVigor','profVigorAt'])if(isFinite(o[k]))S[k]=o[k];/* v380 local identity parity with cloud: only real class, its own spec, valid hero name */if(typeof o.cls==='string'&&CLASS_STATS[o.cls])S.cls=o.cls;if(typeof o.spec==='string'&&(!o.spec||(SPEC_STATS[o.spec]&&SPEC_STATS[o.spec][0]===S.cls)))S.spec=o.spec;if(typeof o.heroName==='string'&&/^[\p{L}\p{N} _\-‌.']{2,20}$/u.test(o.heroName.trim()))S.heroName=o.heroName.trim();if(o.heroCreated)S.heroCreated=1;if(typeof o.race1257==='string'&&/^[a-z0-9_-]{2,32}$/.test(o.race1257)){S.race1257=o.race1257;S.race=o.race1257} /* v1440 one race identity local/cloud/draw */if(o.custom1257&&typeof o.custom1257==='object'&&!Array.isArray(o.custom1257))S.custom1257=o.custom1257;if(o.skill1257&&typeof o.skill1257==='object'&&!Array.isArray(o.skill1257))S.skill1257=o.skill1257;window.__identityReady1310=!!(S.heroCreated||S.heroName); /* v1310 live v1309 temporary female purple bow root: local saved race/custom/class applied synchronously before first frame, never default temporary character */restoreQuestState(o);/* v381 local social parity with cloud: friends/party/guild sanitized, no forged members or injected names */if(Array.isArray(o.friends))S.friends=sanitizeFriends(o.friends);if(o.party!==undefined)S.party=sanitizeParty(o.party);if(o.guild!==undefined)S.guild=sanitizeGuild(o.guild);if(o.companion&&typeof o.companion==='object')S.companion=o.companion;if(o.guildHall&&typeof o.guildHall==='object')S.guildHall=o.guildHall;if(o.ashHome&&typeof o.ashHome==='object')S.ashHome=o.ashHome;if(o.wear&&typeof o.wear==='object')S.wear=o.wear;for(const k of['deep','ach','prof','mail','mounts','story','audio','counters','missions'])if(o[k]&&typeof o[k]==='object')S[k]=o[k]; S.zoom=[.8,1,1.25].includes(o.zoom)?o.zoom:1; /* v900 corrupted zoom never zooms outside render */if(typeof o.sound==='boolean')S.sound=o.sound;if(isFinite(o.px))S.px=o.px;if(isFinite(o.py))S.py=o.py;if(typeof o.pscene==='string')S.pscene=o.pscene;if(typeof o.pbuilding==='string')S.pbuilding=o.pbuilding;if(typeof o.posUser==='string')S.posUser=o.posUser;if(isFinite(o.savedAt1046))S.savedAt1046=o.savedAt1046;if(isFinite(o.posAt1238))S.posAt1238=o.posAt1238;restoreExtraState(o);restoreHouseState(o)}}catch(e){}
if(!S.atkBonus&&S.atk>14)S.atkBonus=Math.max(0,S.atk-(12+S.lv));if(!S.defBonus&&S.def>6)S.defBonus=Math.max(0,S.def-(4+Math.floor(S.lv/2)));
const maxHp=()=>heroStats().derived.maxHp,maxMp=()=>heroStats().derived.maxMp,xpNeed=()=>S.lv*100;
function refreshHeroStats(){const e=heroStats();S.atk=e.type==='magic'?e.derived.magAtk:e.derived.physAtk;S.def=e.derived.physDef;S.hp=clamp(S.hp,0,e.derived.maxHp);S.mp=clamp(S.mp,0,e.derived.maxMp);return e}
let saveT=0;function stampPosition(){try{if(typeof hero!=='undefined'&&typeof scene!=='undefined'&&scene!=='bossroom'&&!battle&&!entranceAnim){const _np1238=[Math.round(hero.x),Math.round(hero.y),scene];if(S.px!==_np1238[0]||S.py!==_np1238[1]||S.pscene!==_np1238[2])S.posAt1238=Date.now();S.px=_np1238[0];S.py=_np1238[1];S.pscene=_np1238[2];S.pbuilding=(scene==='in'&&typeof curB!=='undefined'&&curB&&hero.x>=0&&hero.x<=1408&&hero.y>=0&&hero.y<=1760)?curB.id:'';if(scene==='in'&&!S.pbuilding)S.pscene='city'; /* v1841 reload inside temple returned outside green house: north interior y<240 stamp fell to city with interior coords */ /* v1839 live v1837 reload twice returned battle hall: exit-transition stamp kept scene in+pvp with city coords; interior place only with interior coords */ /* v1259 reload inside market/building returns inside, never gate */ /* v1238 position own stamp */if(typeof currentUser!=='undefined'&&currentUser)S.posUser=currentUser.id}}catch(e){}}
window.__flushPos1243=function(){try{if(typeof hero==='undefined'||typeof scene==='undefined'||scene==='bossroom'||battle||entranceAnim||!window.__entered1272)return; /* v1843 reload inside temple returned Ironhollow: an unentered/stale tab flushed its old scene over the live exact place; only the entered live tab writes */const _pre1309={px:S.px,py:S.py,pscene:S.pscene,pbuilding:S.pbuilding||'',posAt:S.posAt1238||0};stampPosition();try{const _old1309=JSON.parse(localStorage.getItem('etranom-pos1243')||'null');const _write1309=window.__animFrames1373?window.__animFrames1373.shouldWritePosition100 /* v1363 guard1371 exact latest-module guard, never call unloaded module */ /* v1339 stale guard root1340: exact guard, never call unloaded module */:window.__animFrames1310?window.__animFrames1310.shouldWritePosition40(_old1309,_pre1309,S,S.posUser):window.__animFrames1309?window.__animFrames1309.shouldWritePosition39(_old1309,_pre1309,S,S.posUser):true; /* v1310 building identity in exact place */if(!_write1309&&_old1309&&(Date.now()-(_old1309.posAt||0))<5000&&!window.__entered1272)return /* v1837 live v1835 reload stream->thatch roof place lost, second reload kept: entered live hero always writes exact place on hide/pagehide, stale unentered tab still protected */ /* v1835 pagehide flush guard rejected the bridge write (unmoved since stamp, old key differed) leaving a stale tiny key that restore then outranked; only a fresh (<5s) other-tab key is protected, this live hero exact place always writes */ /* v1309 stale tab never writes */}catch(e){}try{const _old1858=JSON.parse(localStorage.getItem('etranom-pos1243')||'null');if(_old1858&&window.__enteredAt1858&&window.__entryHero1858&&Math.hypot(hero.x-window.__entryHero1858.x,hero.y-window.__entryHero1858.y)<8&&(_old1858.pscene!==S.pscene||Math.hypot(_old1858.px-S.px,_old1858.py-S.py)>40))return}catch(e){} /* v1858 reload exact place: boot/start place flushed within 1s overwrote the differing exact key before cloud reconcile could re-place; unmoved boot never overwrites it */ S.posAt1238=Date.now();localStorage.setItem('etranom-pos1243',JSON.stringify({px:S.px,py:S.py,pscene:S.pscene,pbuilding:S.pbuilding||'',posAt:S.posAt1238, /* v1853 flush stamp shared with S.posAt1238 so cloud keepPos never ranks the interior place older than a stale city save */posUser:S.posUser||'',face:hero.face||'s',dir:hero.dir<0?-1:1})) /* v1303 reload gate root: hide flush always fresh-stamped, exact place wins */}catch(e){}}; /* v1261 interior flushes too */ /* v1243 reload during version change never resets camp: tiny sync position key */
try{const _pp1243=JSON.parse(localStorage.getItem('etranom-pos1243')||'null');if(_pp1243&&(true) /* v1855 live v1854 reload inside inn/Amon returned outside ditch/temple: tiny exact-place key authoritative at boot too, a newer full-save stamp at the old city place never outranks it */&&/^(city|outside|sky|in|grainfield|rootwood|ironhollow|r(?:[1-9]|10)|z(?:[1-9]|10)_[1-5])$/.test(_pp1243.pscene||'')&&isFinite(_pp1243.px)&&isFinite(_pp1243.py)&&(!_pp1243.posUser||!S.posUser||_pp1243.posUser===S.posUser)){S.px=_pp1243.px;S.py=_pp1243.py;S.pscene=_pp1243.pscene;S.pbuilding=_pp1243.pbuilding||'';S.posAt1238=_pp1243.posAt}}catch(e){}
addEventListener('pagehide',()=>window.__flushPos1243());addEventListener('beforeunload',()=>window.__flushPos1243());document.addEventListener('visibilitychange',()=>{if(document.hidden)window.__flushPos1243()}); /* v1855 reload inside building lost interior: exact place flushed on hide/beforeunload too, not only pagehide/1s */setInterval(()=>{try{if(window.__entered1272&&!entranceAnim)window.__flushPos1243()}catch(e){}},1000); /* v1854 reload inside Amon returned outside: exact interior place flushes every 1s while entered */ /* v1844 reload inside temple/clinic lost the interior: exact place flushes every 2s while entered, not only on hide/pagehide during entranceAnim */
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.__flushPos1243()});
addEventListener('beforeunload',()=>window.__flushPos1243()); /* v1307 reload entrance root: unload flushes exact place too */ /* v1306 reload exact place: hidden tab flushes tiny position key too, not only pagehide */
/* v1046 save instant + permanent, without lag: every save()
   only marks dirty (no JSON, no storage, no network on the
   tap/frame); one coalesced flush at most every 50ms writes
   the latest local snapshot, cloud follows coalesced below,
   and pagehide/hidden flushes local synchronously. */
let saveDirty1046=false,saveLast1046=0,saveIdle1048=0;
let saveBackupT1050=0,saveBackupRaw1050='';
/* v1065 cross-tab permanent save, v1066 backup/clock
   hardening: the delayed backup copy could fire after a
   fresh start deleted every local save and resurrect the
   deleted hero from backup, or overwrite a newer backup
   written by another tab; a same-millisecond or
   clock-backwards save also looked older than the synced
   base, so a stale tab could clobber it. Track the last
   save this tab synced; a newer same-hero local save in
   either copy is adopted, never clobbered, backup writes
   never go backwards, and stamps only move forward. */
let saveBase1065=S.savedAt1046||0;
function saveStamp1066(o1066){return o1066&&isFinite(o1066.savedAt1046)?+o1066.savedAt1046:0}
function localSaveCand1066(raw1066){try{const o1066=typeof raw1066==='string'?JSON.parse(raw1066):raw1066;if(!o1066||typeof o1066!=='object')return null;if(o1066.posUser&&S.posUser&&o1066.posUser!==S.posUser)return null;if(o1066.posUser&&typeof currentUser!=='undefined'&&currentUser&&o1066.posUser!==currentUser.id)return null;if(o1066.heroName&&S.heroName&&o1066.heroName!==S.heroName)return null;return o1066}catch(e){return null}}
let _saveRawCache1249={};function newestLocalSave1066(raw1066){let best1066=raw1066?localSaveCand1066(raw1066):null;if(!raw1066)for(const k1066 of['etranom-ashcity-v118','etranom-ashcity-v118-backup1050']){const raw1249=localStorage.getItem(k1066);let o1066;if(_saveRawCache1249[k1066]&&_saveRawCache1249[k1066].raw===raw1249)o1066=_saveRawCache1249[k1066].obj;else{o1066=localSaveCand1066(raw1249);_saveRawCache1249[k1066]={raw:raw1249,obj:o1066}} /* v1249 walking save parsed the whole save twice per flush; unchanged copies reuse parse */if(o1066&&(!best1066||saveStamp1066(o1066)>saveStamp1066(best1066)))best1066=o1066}return best1066}
function newerLocalSave1065(raw1065){const o1066=newestLocalSave1066(raw1065);return o1066&&saveStamp1066(o1066)>saveBase1065?o1066:null}
function adoptNewerLocal1065(o1065){if(!o1065)return false;applyCloudCityState(o1065,true);S.savedAt1046=o1065.savedAt1046;saveBase1065=o1065.savedAt1046;saveDirty1046=false;return true}
addEventListener('storage',e1065=>{if(window.__etranomFreshStart||(e1065.key!=='etranom-ashcity-v118'&&e1065.key!=='etranom-ashcity-v118-backup1050')||!e1065.newValue)return;if(saveDirty1046||window.__instantPending1044)return;adoptNewerLocal1065(newerLocalSave1065(e1065.newValue))}); /* v1066 idle tab syncs from either copy the playing tab wrote */
function writeBackup1066(raw1066){if(window.__etranomFreshStart||!raw1066)return;const cand1066=localSaveCand1066(raw1066);if(!cand1066)return;const cur1066=newestLocalSave1066();if(cur1066&&saveStamp1066(cur1066)>saveStamp1066(cand1066))return; /* v1066 delayed backup never overwrites a newer save or resurrects a deleted hero */try{localStorage.setItem('etranom-ashcity-v118-backup1050',raw1066)}catch(e){}}
function flushLocalSave1046(force){if(window.__etranomFreshStart)return;const newest1066=newestLocalSave1066();const newer1065=window.__instantPending1044?null:(newest1066&&saveStamp1066(newest1066)>saveBase1065?newest1066:null);if(newer1065&&(force||!saveDirty1046)){const _cp1238={px:S.px,py:S.py,pscene:S.pscene,pbuilding:S.pbuilding||'',posAt1238:S.posAt1238||0};stampPosition();_cp1238.px=S.px;_cp1238.py=S.py;_cp1238.pscene=S.pscene;_cp1238.pbuilding=S.pbuilding||'';_cp1238.posAt1238=S.posAt1238||0;adoptNewerLocal1065(newer1065);if(_cp1238.posAt1238>=(S.posAt1238||0)&&_cp1238.pscene){S.px=_cp1238.px;S.py=_cp1238.py;S.pscene=_cp1238.pscene;S.pbuilding=_cp1238.pbuilding||'';S.posAt1238=_cp1238.posAt1238;S.savedAt1046=Math.max(Date.now(),(newer1065.savedAt1046||0)+1);try{localStorage.setItem('etranom-ashcity-v118',JSON.stringify(S))}catch(e){}saveBase1065=S.savedAt1046}return} /* v1238 live reload city->forest: newer resources adopted, current tab position never discarded */ /* v1065 hide/pagehide of a stale tab adopts the newer save instead of force-writing old coins/plot/plan over it */if(!saveDirty1046&&!force)return;stampPosition();S.savedAt1046=Math.max(Date.now(),saveBase1065+1,newest1066?saveStamp1066(newest1066)+1:0);const raw1050=JSON.stringify(S);try{localStorage.setItem('etranom-ashcity-v118',raw1050)}catch(e){}if(force){clearTimeout(saveBackupT1050);saveBackupT1050=0;saveBackupRaw1050='';writeBackup1066(raw1050)}else{saveBackupRaw1050=raw1050;if(!saveBackupT1050)saveBackupT1050=setTimeout(()=>{saveBackupT1050=0;const raw1066=saveBackupRaw1050;saveBackupRaw1050='';writeBackup1066(raw1066)},900)}saveDirty1046=false;saveLast1046=Date.now();saveBase1065=S.savedAt1046} /* v1066 monotonic stamp: same-ms/clock-backwards saves still order correctly, no frame lag */
function save(positionOnly1250){if(window.__etranomFreshStart)return;stampPosition();saveDirty1046=true;if(window.scheduleCloudSave)window.scheduleCloudSave(positionOnly1250?'position':undefined); /* v1250 Disk IO: walking position is local-instant, cloud full-save at most every 30s; every progress save stays immediate */if(saveT||saveIdle1048)return;const run1048=()=>{saveT=0;saveIdle1048=0;flushLocalSave1046()};const wait1046=Math.max(0,50-(Date.now()-saveLast1046));if(window.requestIdleCallback)saveIdle1048=requestIdleCallback(run1048,{timeout:Math.max(50,wait1046)});else saveT=setTimeout(run1048,wait1046)} /* v1049 save instant+permanent, no lag: dirty mark on tap, local flush in idle time capped 50ms, pagehide/hidden sync local + keepalive cloud */
window.__save1049={instantLocal:true,permanentLocal:true,cloudKeepaliveOnHide:true,cloudCoalesceMs:120,noFrameJson:true,noLag:true,extraButton:false,newSql:false};window.__save1050={backupLocal:true,newestValidLocal:true,keepaliveQueuedDuringFlight:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1057={keepaliveThroughWrappers:true,keepaliveParallelFlight:true,accountPendingDirectSaveBlocked:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1058={carpenterPlanSurvivesClaimFlushRetry:true,realFlushWaitsSave:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1059={progressDuringConfirmSurvives:true,instantRollbackDelta:true,marketRollbackDelta:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1060={instantConfirmNeverAbandons:true,transientNeverRollsBack:true,lateReplyMergesPendingProgress:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1061={ambiguousNeverResends:true,notSentSafeRetry:true,reconcileReadOnly:true,coinsOnce:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1062={durableConfirm:true,pendingJournal:true,unsentResumeSendsOnce:true,ambiguousResumeReconciles:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1063={marketRollbackOwnOutcome:true,unrelatedToastNeverRollsMarket:true,marketResumeQueued:true,echoResumeQueued:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1064={crossTabAuthLease:true,hiddenAuthRetryPaused:true,crossTabConfirmLease:true,perRecordPendingJournal:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1065={crossTabSaveAdopt:true,staleTabNeverClobbers:true,cloudConflictNewerServerWins:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1066={backupNeverResurrects:true,backupNeverGoesBackwards:true,monotonicSaveStamp:true,eitherCopyAdopted:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1067={servedNewerBuildAccepted:true,badgeHonest:true,liveSessionEntersNoLocalHero:true,authErrorNeverEmptyAccount:true,authLeaseReleasedOnHide:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1068={exactProjectSessionOnly:true,foreignSessionNeverEnters:true,directTokenAccountBound:true,cloudSaveTokenAccountBound:true,coinsOnce:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1069={crossTabRefreshSingleSender:true,lateRefreshNeverClobbersNewerSession:true,refreshAccountBound:true,sdkAutoRefreshOff:true,coinsOnce:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1070={signOutWithoutSdk:true,crossTabSignOut:true,sessionRemovedAccountBound:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1071={instantTapBlockedDuringAccountTransition:true,confirmRpcPausedDuringTransition:true,pendingResumePausedDuringTransition:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1072={crossTabAccountTransitionLease:true,staleTabTapBlocked:true,transitionLeaseAccountBound:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1073={crossTabFreshStartInvalidatesStaleSave:true,deletedSaveConflictNeverReinserts:true,staleTabSaveBlockedDuringTransition:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1074={staleTabPendingResumeBlocked:true,staleTabClaimConfirmStopped:true,journalNeverResurrectsAfterFreshStart:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1075={activeFreshStartDirectWithoutSdk:true,freshStartPublishesInvalidation:true,freshStartClearsBackupPending:true,freshStartFailureKeepsHero:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1076={freshStartDrainChainRestored:true,inFlightWritesDrainBeforeDelete:true,presenceStoppedBeforeDelete:true,secondTransitionSameTabBlocked:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1077={ambiguousFreshStartReconciled:true,unknownFreshStartKeepsSaveBlocked:true,freshStartPendingSurvivesReload:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1078={freshStartReconcileByHeroIdentity:true,newHeroNeverDeletedByRetry:true,clockSkewSafeFreshStart:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1079={freshStartReconcileByServerHeroStamp:true,sameIdentityNewHeroNeverDeleted:true,fallbackCreateStampsHero:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1080={heroStampPersistedInSave:true,busyCaptureReadStillStampSafe:true,accountReadRefreshesHeroStamp:true,createHeroPersistsStamp:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1081={profileStampWinsOverStaleCloud:true,emptySaveStampNeverErases:true,basicProfileReadKeepsStamp:true,stampCaptureRetriesBeforeDelete:true,rpcCreateStampCaptureRetries:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1082={stampLessProfileKeepsKnownStamp:true,emptyGuardNeverErasesStamp:true,createdHeroOwnsStampGuard:true,pendingCreateBlocksStaleSaveStamp:true,freshStartClearsStampGuard:true,instantPermanentNoLag:true,extraButton:false,newSql:false};window.__save1083={stampLessProfileOtherHeroClearsStamp:true,stampLessLowerLevelHeroClearsStamp:true,stampIdentityMustBePresent:true,marketEchoProgressToastNeverOverwritesInstant:true,noInProgressToastVariants:true,stampCaptureGenerationBound:true,lateCaptureNeverStampsRecreatedHero:true,pendingGuardLiftsWhenStampLands:true,instantPermanentNoLag:true,extraButton:false,newSql:false};
addEventListener('pagehide',()=>flushLocalSave1046(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushLocalSave1046(true)});
const hero={x:1024,y:1270,dir:1,face:'s',phase:0,moving:false,running:false,speed:0,vx:0,vy:0,lean:0,sway:0,actionT:0,turnT:0,dust:[]};
let scene='city',curB=null,near=null,panelOpen=false,battle=null,entranceAnim=null,heroAlpha=1,authOpen=true;
try{if(S&&S.pscene==='in'&&S.pbuilding&&isFinite(S.px)&&isFinite(S.py)&&S.px>=0&&S.px<=1408&&S.py>=0&&S.py<=1760){ /* v1841 interior north place restores inside exact */ /* v1839 stale interior stamp with city coords restores city exact, never battle hall */const _b1259=B.find(v=>v.id===S.pbuilding)||ALL_B.find(v=>v.id===S.pbuilding) /* v1815 live v1814 first exit from restored smithy landed fountain: ALL_B copy predates city redesign door, live B object carries door1694 */;if(_b1259){scene='in';curB=_b1259;hero.x=S.px;hero.y=S.py}}else if(S&&/^(city|outside|sky|grainfield|rootwood|ironhollow|r(?:[1-9]|10)|z(?:[1-9]|10)_[1-5])$/.test(S.pscene||'')&&isFinite(S.px)&&isFinite(S.py)){scene=S.pscene;hero.x=S.px;hero.y=S.py}}catch(e){} /* v1241 reload position: local saved place is the first frame, auth/cloud reconcile after, never start-point flash/reset */
const npcs=[...B.map((b,i)=>({b,scene:'city',x:b.npcAt[0],y:b.npcAt[1],home:b.npcAt[0],homeY:b.npcAt[1],t:i*1.7,phase:hash(i+7,29)*8,px:b.npcAt[0],py:b.npcAt[1],dir:b.x<1024?1:-1,seed:hash(i+11,7),tempo:.95+hash(i+3,19)*.25,range:55+hash(i+5,23)*35})),
...SETTLEMENT_BUILDINGS.filter(b=>OUTDOOR_NPCS.includes(b.id)).map((b,i)=>({b,scene:b.settlement,x:b.npcAt[0],y:b.npcAt[1],home:b.npcAt[0],homeY:b.npcAt[1],t:i*2.1,phase:hash(i+31,29)*8,px:b.npcAt[0],py:b.npcAt[1],dir:b.x<1024?1:-1,seed:hash(i+41,7),tempo:.92+hash(i+43,19)*.25,range:50+hash(i+47,23)*32})),
...REGIONS.map((R,i)=>({b:{id:'region-guard-'+(i+1),name:'مرکز '+R.name,npc:'نگهبان منطقه',icon:'🛡️',acc:'#ffd75e',infoOnly:true,desc:'پنج محدوده این منطقه از همین مرکز باز می‌شود. لانه هیولاها از دروازه‌ها دور است؛ برای برگشت، دروازه جنوبی را بگیر.'},scene:'r'+(i+1),x:850,y:1660,home:850,homeY:1660,t:i*1.9,phase:i,px:850,py:1660,dir:1,seed:hash(i+61,7),tempo:.95,range:45})), /* v673 region hub guard */
...['نان','میوه','پارچه','ابزار','گل','عسل','سنگ','کتاب'].map((w,i)=>{const a=i*Math.PI/4,sx=10240+Math.cos(a)*520,sy=4054+Math.sin(a)*360,hx=sx+Math.cos(a)*150,hy=sy+Math.sin(a)*104 /* v697 keeper stands clear of stall counter */;return{b:{id:'outside-stall-'+i,name:'غرفه '+w+' میدان بیرون شهر',npc:'فروشنده '+w,icon:'🏪',acc:'#ffd75e',infoOnly:true,desc:'این غرفه کنار میدان مرکزی بیرون شهر است. قطعه خانه‌ات را از زمین‌های ده منطقه مسکن انتخاب کن و برای ساخت پیش نجار و معمار برو.'},scene:'outside',x:hx,y:hy,home:hx,homeY:hy,t:i*1.6,phase:i*2,px:hx,py:hy,dir:Math.cos(a)>=0?-1:1,seed:hash(i+71,7),tempo:.94,range:24}}), /* v674 outside stall keepers */
{b:{id:'bossroom-guard',name:'دروازه اتاق باس',npc:'نگهبان اتاق باس',icon:'🛡️',acc:'#ffcf4d',infoOnly:true,desc:'خروج اضطراری جریمه دارد. اگر جانت کم است، پیش از روبه‌رو شدن با باس برگرد و درمان شو.'},scene:'bossroom',x:760,y:1640,home:760,homeY:1640,t:2,phase:1,px:760,py:1640,dir:1,seed:.4,tempo:.95,range:42}]; /* v675 boss-room guard */
let _pbScene='',_pbCache=[],_pnScene='',_pnCache=[];
const placeBuildings=()=>{if(_pbScene!==scene){_pbScene=scene;_pbCache=scene==='city'?B:SETTLEMENTS[scene]?SETTLEMENTS[scene].buildings.map(v=>ALL_B.find(b=>b.id===v.id)):[]}return _pbCache};
let _pnT=-1;const placeNpcs=()=>{if(_pnScene!==scene){_pnScene=scene;_pnCache=npcs.filter(n=>n.scene===scene)}if(_pnT!==T&&!window.__npcProbe681){_pnT=T;for(const n of _pnCache){const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir}}return _pnCache}; /* v699 NPC body current for collision/interaction, not only when drawn */
const hash721=id=>{let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))>>>0;return h}; /* v721 stable per-building identity */
const GUEST_NAMES721=['رها','کیان','مهر','سارا','آریا','نیلوفر','پارسا','ترانه','بهار','سام','دریا','فرهاد','یاسمن','امیدرضا','شیرین','کوروش','لیلا','رستم','آناهیتا','بهمن','مهتاب','سیاوش','گلنار','داریوش','پری','خشایار','رویا'];
function guestOf721(b){const h=hash721(b.id),i=Math.max(0,typeof ALL_B!=='undefined'?ALL_B.findIndex(v=>v.id===b.id):h%27) /* v738 guest identity by id, city guests unique */,sec=b.sec[(h+tehranDay())%b.sec.length];return{name:b.id==='guild'?'کیان':b.id==='pvp'?'رها':GUEST_NAMES721[i%GUEST_NAMES721.length] /* v1844 guild guest is Kian exact identity/label inside guild, battle-hall guest Raha, never duplicate */,role:'مهمان '+sec,sec,line:'برای '+sec+' آمده‌ام؛ '+b.npc+' همین‌جاست و کارش حرف ندارد.'}} /* v729 one unique named guest per interior, errand section rotates Tehran day */
function guestErrandOf729(b){const g=guestOf721(b),base=questOf(b);return{day:tehranDay(),event:base.event,text:'کار امروز '+g.name+' در بخش '+g.sec+': '+base.text,reward:35+S.lv*4,xp:25+S.lv*2}} /* v731 daily guest errand uses the building's real service event */
function guestErrandState729(b){const q=S.guestErrands&&S.guestErrands[b.id];return q&&q.day===tehranDay()?q.state:null}
function guestPanel729(b){const g=guestOf721(b),e=guestErrandOf729(b),st=guestErrandState729(b);let eh='';if(!st)eh=IT+'📜 کار امروز: '+e.text+'<br>جایزه: 🪙 '+fa(e.reward)+' و ⭐ '+fa(e.xp)+' تجربه</div><div class="row"><button class="btn gold" onclick="acceptGuestErrand729(\''+b.id+'\')">قبول کار '+g.name+'</button></div>';else if(st==='active')eh=IT+'📜 کار فعال '+g.name+': '+e.text+'</div>';else if(st==='ready')eh=IT+'✅ کار '+g.name+' انجام شد!</div><div class="row"><button class="btn gold" onclick="turnGuestErrand729(\''+b.id+'\')">تحویل و گرفتن 🪙 '+fa(e.reward)+'</button></div>';else eh=IT+'✔️ کار امروز '+g.name+' انجام شده؛ فردا کار تازه‌ای دارد.</div>';openPanel('<h2>🧑 '+g.name+' — '+g.role+'</h2><div class="sub">«'+g.line+'»</div>'+eh+'<div class="item">'+b.icon+' '+b.name+' — نگهبان: '+b.npc+' — بخش‌ها: '+b.sec.join('، ')+'</div>'+closeBtn)} /* v732 guest errand panel inside existing talk panel, no extra HUD button */
function acceptGuestErrand729(id){const b=ALL_B.find(v=>v.id===id);if(!b)return toast('این کار وجود ندارد.');if(guestErrandState729(b))return toast('کار امروز این مهمان از قبل گرفته شده است.');S.guestErrands=S.guestErrands||{};S.guestErrands[id]={day:tehranDay(),state:'active'};toast('📜 کار '+guestOf721(b).name+' قبول شد: '+guestErrandOf729(b).text);hud();save();guestPanel729(b)} /* v733 accept once per building per Tehran day */
function turnGuestErrand729(id){const b=ALL_B.find(v=>v.id===id);if(!b||guestErrandState729(b)!=='ready')return toast('این کار آماده تحویل نیست.');if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه کار مهمان هدر نمی‌رود.');const e=guestErrandOf729(b);S.guestErrands[id]={day:tehranDay(),state:'done'};const reward=coinGot(e.reward),xpGot=gainXp(e.xp);S.coins=Math.min(999999999,(S.coins||0)+reward);toast('🎉 '+guestOf721(b).name+' تشکر کرد: 🪙 '+fa(reward)+' و ⭐ '+fa(xpGot));hud();save();guestPanel729(b)} /* v734 turn-in only ready, honest capped reward, done before reward */
const indoorSize=()=>{if(curB&&curB.settlement){const h=hash721(curB.id);return{w:1408,h:1760,cx:704,exitX:(window.__interiorExitX1739&&window.__interiorExitX1739[curB.id])||(curB.exitU||.5)*1408,keeper:[704+(h%5-2)*28,850+((h>>>3)%5-2)*14],guest:[((h>>>5)&1)?1050:358,1260+((h>>>7)%5-2)*24]}} /* v752 approved v721: large walkable settlement room, keeper behind own counter, guest side, counter gaps/exit open */
return{w:1408,h:1760,cx:704,exitX:(window.__interiorExitX1739&&window.__interiorExitX1739[curB.id])||704,keeper:INDOOR[curB.id].keeper,guest:INDOOR[curB.id].guest} /* v1739 landing/exit at the plate's real door, never behind a wall */};
function travelTo(nextScene,px,py,face){if(battle)return toast('در نبرد هستی؛ اول نبرد را تمام کن یا فرار کن.'); /* v468 no travel out of battle */ const _validScene624=nextScene==='city'||nextScene==='outside'||nextScene==='sky'||nextScene==='bossroom'||!!SETTLEMENTS[nextScene]||/^r(?:[1-9]|10)$/.test(nextScene)||/^z(?:[1-9]|10)_[1-5]$/.test(nextScene);if(!_validScene624||!isFinite(px)||!isFinite(py))return toast('این مسیر وجود ندارد.'); /* v625 invalid travel never strands hero */ const _destRegion1251=regionOfScene1251(nextScene);if(_destRegion1251>1&&!regionGateCanEnter1251(_destRegion1251))return toast('🔒 منطقه '+fa(_destRegion1251)+' قفل است؛ ورودی‌اش داخل تالار باس نهایی محدوده ۵ منطقه '+fa(_destRegion1251-1)+' است و پس از شکست باس برای همیشه باز می‌شود.'); /* v1251 no menu/map/atlas/direct-call bypass */ if(nextScene==='bossroom'&&!(typeof bossRoom!=='undefined'&&bossRoom))return toast('🚪 تالار باس فقط از درِ خودش در محدوده خطر باز می‌شود.'); const _sz624=nextScene==='outside'?{w:20480,h:8108}:nextScene==='city'?WORLD:/^[rz][12](?:_[1-5])?$/.test(nextScene)||nextScene==='bossroom'?{w:3600,h:2025}:{w:2048,h:2027}; /* v1770 large region worlds, old 2048 clamp cut exact gate spawns */px=Math.max(90,Math.min(_sz624.w-90,px));py=Math.max(90,Math.min(_sz624.h-90,py));near=null;entranceAnim=null;heroAlpha=1; /* v900 no stale entrance fade */ scene=nextScene;try{const _ti1239=sceneInfo(nextScene);if(_ti1239){plateReady(regionPlateFor(nextScene,'high'));if(_ti1239.kind==='zone'&&window.__warmMonsterPainted306)window.__warmMonsterPainted306(_ti1239.r,_ti1239.zi)}}catch(e){} /* v1239 transition starts current plate+monster atlas at once, next warmed behind */if(nextScene==='outside'&&window.__warmOutside1114)window.__warmOutside1114();warmNeighbours(nextScene);curB=null;hero.x=px;hero.y=py;hero.face=face||'s';hero.vx=0;hero.vy=0;hero.speed=0;hero.moving=false;moveTarget=null;camX=null;camY=null;camScene='';closePanel();hud();if(typeof drawMini==='function')drawMini();save();if(window.trackPresence)trackPresence(true)}
let AC=null;function beep(f){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f||660;o.type='sine';
g.gain.setValueAtTime(.06,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.15);
o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+.16)}catch(e){}}
const $=id=>document.getElementById(id);

/* v1425 hidden DOM gate: live v1424 cv2 fixed but dom429 FPS11 gap70-97 js2-4.
   Auth/create/panel and display:none HUD roots are detached only after entry;
   a registry + narrow getElementById return + MutationObserver reattaches any
   root the moment existing code shows it, so entry/creation/panel paths and
   visible HUD/visual/races are unchanged. */
const _domGate1425={roots:{},obs:null};
function _domVisible1425(id,el){if(!el)return false;if(id==='authGate')return !el.classList.contains('hidden');if(id==='createGate')return el.classList.contains('show');if(id==='panelWrap')return el.style.display==='flex';if(id==='status'||id==='pot')return false;return el.style.display!=='none'&&el.style.display!==''}
function _domEnsure1425(id){const el=_domGate1425.roots[id]||document.getElementById(id);if(el){_domGate1425.roots[id]=el;if(!el.isConnected)document.body.appendChild(el)}return el}
function gateDom1425(){if(!window.__entered1272)return 0;let detached=0;for(const id of['authGate','createGate','panelWrap','status','pot','onlineBadge','questTrack']){let el=_domGate1425.roots[id];if(!el){el=document.getElementById(id);if(el){_domGate1425.roots[id]=el;if(window.MutationObserver){_domGate1425.obs=_domGate1425.obs||new MutationObserver(()=>gateDom1425());_domGate1425.obs.observe(el,{attributes:true,attributeFilter:['class','style']})}}}if(!el)continue;const show=_domVisible1425(id,el)||(id==='authGate'&&typeof authOpen!=='undefined'&&authOpen)||(id==='panelWrap'&&typeof panelOpen!=='undefined'&&panelOpen);if(show){if(!el.isConnected)document.body.appendChild(el)}else if(el.isConnected){el.remove();detached++}}return detached}
window.__gateDom1425=gateDom1425;window.__domEnsure1425=_domEnsure1425;
try{const _gid1425=document.getElementById.bind(document);document.getElementById=id=>{const hit=_gid1425(id)||_domGate1425.roots[id];if(hit)return hit;for(const rid of['authGate','createGate','panelWrap','status','pot','onlineBadge','questTrack']){const root=_domGate1425.roots[rid];if(!root||root.isConnected)continue;const el=root.querySelector&&root.querySelector('#'+CSS.escape(id));if(el){if(rid==='authGate'||rid==='createGate'||rid==='panelWrap')document.body.appendChild(root);return el}}return null}}catch(_){} /* v1428 dom1428 descendant root: detached-root shim returned roots only, so authNote/heroNameInput/classGrid/panel lookups were null after entry (empty creation, broken signout/fresh paths); auth/create/panel descendants reattach their root on real use, hidden HUD descendants stay detached for FPS */
function hud(){try{if(typeof setOnlineBadge==='function')setOnlineBadge()}catch(_){} /* v1498 online badge re-syncs with every HUD refresh */refreshHeroStats();window.__level1332={lv:S.lv,source:'save S.lv',profileLv:(window.__level1332&&window.__level1332.profileLv!==undefined)?window.__level1332.profileLv:null}; /* v1322 level label root check: HUD level is save S.lv only, profile/place/remote levels never feed it */$('lv').textContent='سطح '+fa(S.lv)+' از ۱۰۰';
const set=(id,v,m)=>{const e=$(id);e.querySelector('i').style.width=clamp(v/m*100,0,100)+'%';e.querySelector('span').textContent=fa(Math.round(v))+'/'+fa(m)};
set('hp',S.hp,maxHp());set('mp',S.mp,maxMp());set('xp',S.xp,xpNeed());
$('coins').textContent='🪙 '+fa(S.coins)+'   ⚔️ '+fa(S.atk)+'   🛡️ '+fa(S.def);
$('potN').textContent=fa(S.pot);
const _pi=sceneInfo();$('placePill').textContent='📍 '+(scene==='in'&&curB?curB.name:_pi?sceneName(scene)+(_pi.kind==='zone'?' — سطح '+fa(zoneObj(_pi.r,_pi.zi).lv)+' تا '+fa(zoneObj(_pi.r,_pi.zi).lvMax):''):scene==='outside'&&typeof DISTRICTS!=='undefined'?(()=>{const d=Math.min(5,Math.floor(hero.x/(OUT_W/5))+1)+(hero.y<OUT_H/2?0:5);return '🏡 بیرون شهر — منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]})():sceneName(scene));try{questTrack()}catch(e){}} /* v900 place pill syncs before tracker; tracker fault cannot stale location */
let toastT=0;function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>e.style.opacity=0,2600)}
function gainXp(n){n=isFinite(n)?Math.max(0,Math.min(1000000,Math.floor(n))):0;S.lv=Math.max(1,Math.min(100,Math.floor(S.lv)||1));S.xp=Math.max(0,Math.min(1000000,Math.floor(S.xp)||0));let _cap=1000000-S.xp;for(let _l=S.lv;_l<100;_l++)_cap+=_l*100;const _got=Math.min(n,Math.max(0,_cap));S.xp+=_got;let _leveled=0;while(S.xp>=xpNeed()&&S.lv<100){S.xp-=xpNeed();S.lv++;_leveled++}if(_leveled){S.hp=maxHp();S.mp=maxMp();toast('🎉 سطح '+fa(S.lv)+' شدی! جان و مانا کامل شد.');beep(880)} /* v534 xp capacity includes every level to 100 plus final xp cap; no xp is clipped before leveling */const _uid534=typeof accountId502==='function'?accountId502():null;if(S.lv>=10&&!S.spec&&window.__specToast534!==(_uid534||'local')){window.__specToast534=_uid534||'local';setTimeout(()=>{if((!_uid534||(typeof accountCurrent502==='function'&&accountCurrent502(_uid534)))&&S.lv>=10&&!S.spec)toast('🌟 تخصصت باز شد! از منو ← تخصص، یکی از ۴ تخصص کلاست را انتخاب کن.')},2700)} /* v534 spec toast once per account, owner-bound, still unchosen */hud();save();return _got}
function event(key,amount){if(typeof missionEvent==='function')missionEvent(key,amount);for(const b of ALL_B){const q=S.guestErrands&&S.guestErrands[b.id];if(q&&q.day===tehranDay()&&q.state==='active'&&guestErrandOf729(b).event===key){q.state='ready';toast('✅ کار '+guestOf721(b).name+' آماده تحویل است؛ پیش او در '+b.name+' برگرد.');beep(990)}} /* v735 real service event completes guest errand */for(const b of ALL_B){const q=S.quests[b.id];if(q&&q.state==='active'&&q.event===key){q.state='ready';toast('✅ مأموریت «'+q.title+'» آماده تحویل است؛ پیش '+b.npc+' برگرد.');beep(990)}}hud();save()}
let panelSeq486=0,panelKind486='';function openPanel(html,kind){_domEnsure1425('panelWrap');const _tt1249=$('toast');if(_tt1249){_tt1249.style.opacity=0;_tt1249.textContent=''}clearTimeout(toastT);document.body.classList.add('panel-open'); /* v1249 stale not-near toast never sits behind/over a fresh panel */panelSeq486++;panelKind486=kind||'';const pn=$('panel');pn.innerHTML=html;$('panelWrap').style.display='flex';panelOpen=true;pn.scrollTop=0;requestAnimationFrame(()=>{pn.scrollTop=0})} /* v486 panel identity+generation: stale async replies cannot reopen a closed panel or hijack another panel */
function panelToken486(kind){return{kind,seq:panelSeq486,user:typeof currentUser!=='undefined'&&currentUser?currentUser.id:null}}
function panelCurrent486(t){return!!(panelOpen&&t&&panelKind486===t.kind&&panelSeq486===t.seq&&(!t.user||(typeof currentUser!=='undefined'&&currentUser&&currentUser.id===t.user)))}
function accountId502(){return typeof currentUser!=='undefined'&&currentUser?currentUser.id:null}function accountCurrent502(uid){return!!uid&&accountId502()===uid} /* v502 server-action replies belong to the account that started them */
function closePanel(){if(battle)return toast('در نبرد هستی؛ برای خروج از دکمه فرار استفاده کن.'); /* v468 battle panel cannot be closed away */ panelSeq486++;panelKind486='';$('panelWrap').style.display='none';$('panel').innerHTML='';panelOpen=false;gateDom1425();document.body.classList.remove('panel-open')} /* v486 closing invalidates pending panel replies */
$('panelWrap').addEventListener('pointerdown',e=>{if(e.target.id==='panelWrap')closePanel()});
const closeBtn='<div class="row closeRow"><button class="btn gold" onclick="closePanel()">بستن ✕</button></div>';
function questTrack(){const el=$('questTrack');if(!el)return;const list=ALL_B.map(b=>[b,S.quests[b.id]]).filter(([,q])=>q&&(q.state==='active'||q.state==='ready'));const _gl=ALL_B.filter(b=>['active','ready'].includes(guestErrandState729(b)));if(!list.length&&_gl.length){const b=_gl.find(v=>guestErrandState729(v)==='ready')||_gl[0],st=guestErrandState729(b);el.style.display='block';el.textContent=(st==='ready'?'✅ آماده تحویل پیش '+guestOf721(b).name+' — ':'📜 کار '+guestOf721(b).name+': ')+guestErrandOf729(b).text+(_gl.length>1?' (+'+fa(_gl.length-1)+' کار مهمان دیگر)':'');return} /* v736 guest errand tracked beside keeper quests */
if(!list.length){el.style.display='none';return}const ready=list.find(([,q])=>q.state==='ready'),[b,q]=ready||list[0];
el.style.display='block';el.textContent=(q.state==='ready'?'✅ آماده تحویل پیش '+b.npc+' — ':'📜 ')+q.title+': '+q.text+(list.length>1?' (+'+fa(list.length-1)+' مأموریت دیگر)':'')}
function questOf(b){const cur=S.quests[b.id],tier=cur?(cur.state==='done'?(cur.tier||1)+1:(cur.tier||1)):1;return{tier,xp:40+(tier-1)*15,title:'کار '+b.npc+(tier>1?' — مرحله '+fa(tier):''),event:b.event||{guild:'fountain',pvp:'arena',stable:'mount',smith:'smith',inn:'rest',alch:'potion',clinic:'heal',ench:'ench',temple:'bless',guard:'fountain',market:'sell'}[b.id],
text:b.quest||{guild:'از فواره کریستال بنوش و برگرد.',pvp:'در تالار نبرد یک حریف را شکست بده.',stable:'یک اسب کرایه کن.',smith:'سلاحت را پیش برام تیز کن.',inn:'در مسافرخانه استراحت کن.',alch:'از لیورا معجون بخر.',clinic:'پیش نارا درمان شو.',ench:'سلاحت را پیش آمون افسون کن.',temple:'برکت عناصر سنا را بگیر.',guard:'در میدان فواره گشت بزن و از فواره بنوش.',market:'ماه‌سرا به رن بفروش.'}[b.id],
reward:Math.round((60+S.lv*10)*(1+(tier-1)*.5))}}
function npcPanel(b){window.__lastNpc1244=b&&b.id;if(b.infoOnly){openPanel('<h2>'+b.icon+' '+b.name+'</h2><div class="sub"><b>'+b.npc+'</b>: «'+b.desc+'»</div>'+closeBtn);return}const q=S.quests[b.id],nq=questOf(b);
let qh='';if(!q||q.state==='done')qh=(q?IT+'✔️ مرحله '+fa(q.tier||1)+' انجام شده؛ مرحله بعدی باز است.</div>':'')+IT+'📜 مأموریت: <b>'+nq.title+'</b><br>'+nq.text+'<br>جایزه: 🪙 '+fa(nq.reward)+' و ⭐ '+fa(nq.xp)+' تجربه</div><div class="row"><button class="btn gold" onclick="acceptQuest(\''+b.id+'\')">قبول مأموریت</button></div>';
else if(q.state==='active')qh=IT+'📜 مأموریت فعال: '+q.text+'</div>';
else if(q.state==='ready')qh=IT+'✅ مأموریت انجام شد!</div><div class="row"><button class="btn gold" onclick="turnQuest(\''+b.id+'\')">تحویل و گرفتن 🪙 '+fa(q.reward)+'</button></div>';
else qh='';
const _dl721=['امروز بخش '+b.sec[tehranDay()%b.sec.length]+' شلوغ‌تر از همیشه است.','اگر برای '+b.sec[(tehranDay()+1)%b.sec.length]+' آمده‌ای، درست به‌موقع رسیدی.','کار '+b.sec[(tehranDay()+2)%b.sec.length]+' را تازه تمام کرده‌ام؛ بفرما.'][hash721(b.id)%3]; /* v724 keeper daily line rotates by Tehran day + own sections */
openPanel('<h2>'+b.icon+' '+b.name+'</h2><div class="sub"><b>'+b.npc+'</b>: «'+b.desc+' '+_dl721+'»</div>' /* v1247 NPC dialogue/service/quest only, no hash class/level/power */+qh+
'<div class="row">'+serviceBtns(b)+'</div>'+closeBtn)}
function serviceBtns(b){const m={guild:BTN+'svc(\'guild\')">📜 پاداش روزانه انجمن</button>',
arena:'<button class="btn gold" onclick="startTraining()">🏟️ نبرد با پژواک تمرینی کای</button><button class="btn gold" onclick="showEcho()">🌀 نبرد پژواک و آرنای پژواک</button>',
stable:BTN+'svc(\'stable\')">🐴 کرایه اسب — 🪙 ۳۰</button>',
smith:BTN+'svc(\'smith\')">🔨 تیز کردن سلاح +۲ — 🪙 ۵۰</button>'+BTN+'svc(\'armor\')">🛡️ محکم کردن زره +۱ — 🪙 ۵۰</button>',
inn:BTN+'svc(\'inn\')">🛏️ استراحت کامل — 🪙 ۲۰</button>',
alch:BTN+'svc(\'alch\')">🧪 غبار‌ملکه — 🪙 ۲۵</button>',
clinic:BTN+'svc(\'clinic\')">💚 درمان کامل — 🪙 ۱۵</button>',
ench:BTN+'svc(\'ench\')">🔮 افسون سلاح +۳ — 🪙 ۸۰</button>',
temple:BTN+'svc(\'temple\')">✦ برکت عناصر +۱ حمله — 🪙 ۴۰</button>',
guard:BTN+'svc(\'guard\')">🛡️ گشت روزانه شهر</button>',
market:BTN+'svc(\'market\')">🧪 معجون — 🪙 ۳۰</button>'+BTN+'svc(\'sell\')">💰 فروش ماه‌سرا</button><button class="btn gold" onclick="showMarket()">🏺 بازار خاکستر رن، حراج شعله و پیمان معامله</button>'};
return m[b.svc]||(b.svcLabel?'<button class="btn gold" onclick="svc(\''+b.svc+'\')">'+b.svcLabel+'</button>':'')}
function coinGot(n){n=isFinite(n)?Math.max(0,Math.floor(n)):0;return Math.min(n,Math.max(0,999999999-(S.coins||0)))} /* v469 honest capped coins */
function pay(n){n=isFinite(n)?Math.max(0,Math.min(999999999,Math.floor(n))):0;if(S.coins<n){toast('🪙 سکه کافی نداری!');beep(220);return false}S.coins-=n;return true}
function svc(k,price){if(!['guild','guard','stable','smith','armor','inn','alch','clinic','ench','temple','market','sell','mill','bread','granary','farmrest','herb','barn','hunt','sawmill','carpenter','honey','rootpotion','smelter','mine','stone','hallrest','cart'].includes(k))return toast('این خدمت وجود ندارد.'); /* v448 svc feedback */ const bonusGot=(key,want)=>Math.min(want,Math.max(0,5000-(S[key]||0)));const today='t'+tehranDay(); /* v369 daily guild/guard reset Tehran midnight, legacy date-string migrated */const doneToday=v=>v===today||(typeof v==='string'&&!isNaN(Date.parse(v))&&tehranDay(Date.parse(v+' 12:00 UTC'))===tehranDay());
if(k==='guild'){if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ پاداش روزانه هدر نمی‌رود.'); /* v542 daily guard uses xp cap */ /* v429 daily reward waste guard */ if(doneToday(S.done.guild))return toast('پاداش امروز انجمن را گرفته‌ای.');S.done.guild=today;const _cg=coinGot(80);S.coins=Math.min(999999999,(S.coins||0)+_cg);const _xg=gainXp(30);toast('📜 پاداش انجمن: 🪙 '+fa(_cg)+' و ⭐ '+fa(_xg)); /* v469 honest daily reward */}
if(k==='guard'){if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ پاداش روزانه هدر نمی‌رود.'); /* v542 daily guard uses xp cap */if(doneToday(S.done.guard))return toast('گشت امروز انجام شده است.');S.done.guard=today;const _cg=coinGot(60);S.coins=Math.min(999999999,(S.coins||0)+_cg);const _xg=gainXp(25);toast('🛡️ گشت شهر تمام شد: 🪙 '+fa(_cg)+' و ⭐ '+fa(_xg)); /* v469 honest daily reward */}
if(k==='stable'){if(typeof rentalFull==='function'&&rentalFull())return toast('کرایه مرکبت به سقف ۱۰ دقیقه رسیده؛ سکه هدر نمی‌رود.');if(!pay(30))return;rentMount('stable');toast('🐴 اسب اصطبل میرا کرایه شد؛ دو دقیقه تندتر می‌دوی!');event('mount')}
if(k==='smith'){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ سکه هدر نمی‌رود.');const _g=bonusGot('atkBonus',2);if(!pay(50))return;S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);toast('🔨 سلاح تیز شد! حمله +'+fa(_g)) /* v449 honest service bonus */;event('smith')}
if(k==='armor'){if((S.defBonus||0)>=5000)return toast('دفاعت به سقف رسیده؛ سکه هدر نمی‌رود.');const _g=bonusGot('defBonus',1);if(!pay(50))return;S.defBonus=Math.min(5000,(S.defBonus||0)+_g);toast('🛡️ زره محکم شد! دفاع +'+fa(_g))}
if(k==='inn'){if(S.hp>=maxHp()&&S.mp>=maxMp())return toast('جان و مانایت کامل است؛ سکه هدر نمی‌رود.');if(!pay(20))return;S.hp=maxHp();S.mp=maxMp();toast('🛏️ استراحت کامل؛ جان و مانا پر شد.');event('rest')}
if(k==='alch'){if((S.pot||0)>=9999)return toast('معجونت به سقف رسیده؛ سکه هدر نمی‌رود.'); /* v426 potion cap waste guard */ if(!pay(25))return;S.pot=Math.min(9999,(S.pot||0)+1);toast('🧪 یک غبار‌ملکه گرفتی.');event('potion')}
if(k==='clinic'){if(S.hp>=maxHp())return toast('جانت کامل است؛ سکه هدر نمی‌رود.');if(!pay(15))return;S.hp=maxHp();toast('💚 نارا جانت را کامل درمان کرد.');event('heal')}
if(k==='ench'){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ سکه هدر نمی‌رود.');const _g=bonusGot('atkBonus',3);if(!pay(80))return;S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);toast('🔮 سلاح افسون شد! حمله +'+fa(_g));event('ench')}
if(k==='temple'){if((S.atkBonus||0)>=5000&&S.mp>=maxMp())return toast('حمله و مانایت کامل‌اند؛ سکه هدر نمی‌رود.');const _g=bonusGot('atkBonus',1);if(!pay(40))return;S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);S.mp=maxMp();toast('✦ برکت عناصر گرفتی! حمله +'+fa(_g)+' و مانا کامل شد');event('bless')}
if(k==='market'){if((S.pot||0)>=9999)return toast('معجونت به سقف رسیده؛ سکه هدر نمی‌رود.');if(!pay(30))return;S.pot=Math.min(9999,(S.pot||0)+1);toast('🧪 معجون خریدی.');event('potion')}
if(k==='sell'){if((S.coins||0)>=999999999)return toast('سکه‌ات به سقف رسیده؛ پوست هدر نمی‌رود.'); /* v428 sell coin-cap waste guard */ if(S.skin<1)return toast('ماه‌سرا نداری؛ از فواره و نبرد به دست می‌آید.');price=[35,45,50].includes(price)?price:35;const _cg=coinGot(price);S.skin--;S.coins=Math.min(999999999,(S.coins||0)+_cg);toast('💰 ماه‌سرا فروخته شد: 🪙 '+fa(_cg)) /* v469 honest sell */ /* v397 sell price whitelist */;event('sell')}
const settleSvc={mill:[20,()=>{const _xg=gainXp(18);toast('🌾 آرد تازه گرفتی؛ تجربه +'+fa(_xg));event('fountain')}] /* v543 mill xp actual */,bread:[18,()=>{const _bh=Math.min(Math.max(55,Math.round(maxHp()*.2)),Math.max(0,maxHp()-S.hp));S.hp=clamp(S.hp+_bh,0,maxHp());toast('🍞 نان گرم تالا؛ +'+fa(_bh)+' جان');event('bread')}] /* v522 honest bread heal */ /* v415 bread scales */,granary:[0,()=>svc('sell',45)],farmrest:[15,()=>{S.hp=maxHp();S.mp=maxMp();toast('🏡 استراحت مزرعه؛ جان و مانا کامل شد.');event('rest')}],herb:[22,()=>{S.pot=Math.min(9999,(S.pot||0)+1);toast('🌿 معجون گیاهان گرفتی.');event('potion')}],barn:[25,()=>{rentMount('farm');toast('🐴 اسب جنگل مزرعه کرایه شد!');event('mount')}],hunt:[20,()=>{const _xg=gainXp(45),_sg=Math.min(1,Math.max(0,999999-(S.skin||0)));S.skin=Math.min(999999,(S.skin||0)+_sg);toast('🏹 تمرین شکار تمام شد؛ تجربه +'+fa(_xg)+' و ماه‌سرا +'+fa(_sg));event('hunt')}] /* v543 hunt xp/skin actual */,sawmill:[0,()=>svc('sell',45)],carpenter:[45,()=>{const _g=bonusGot('defBonus',1);S.defBonus=Math.min(5000,(S.defBonus||0)+_g);toast('🪚 سپر چوبی گرفتی؛ دفاع +'+fa(_g));event('armor')}],honey:[20,()=>{S.hp=maxHp();toast('🍯 عسل سورین جانت را کامل کرد.');event('heal')}],rootpotion:[24,()=>{S.pot=Math.min(9999,(S.pot||0)+1);toast('🍄 معجون جنگل گرفتی.');event('potion')}],smelter:[55,()=>{const _g=bonusGot('atkBonus',2);S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g);toast('🔥 سلاح تقویت شد؛ حمله +'+fa(_g));event('smith')}],mine:[0,()=>svc('sell',50)],stone:[50,()=>{const _g=bonusGot('defBonus',1);S.defBonus=Math.min(5000,(S.defBonus||0)+_g);toast('🗿 زره سنگی گرفتی؛ دفاع +'+fa(_g));event('armor')}],hallrest:[18,()=>{S.hp=maxHp();S.mp=maxMp();toast('🍺 غذا و استراحت تالار؛ جان و مانا کامل شد.');event('rest')}],cart:[28,()=>{rentMount('cart');toast('🛒 گاری گوزن خارپوش کرایه شد!');event('mount')}]};
if(settleSvc[k]){const [cost,fn]=settleSvc[k];if(k==='mill'&&S.lv>=100&&(S.xp||0)>=1000000)return toast('تجربه‌ات کامل است؛ سکه هدر نمی‌رود.');if(k==='hunt'&&S.lv>=100&&(S.xp||0)>=1000000&&(S.skin||0)>=999999)return toast('تجربه و پوستت کامل‌اند؛ سکه هدر نمی‌رود.'); /* v543 settlement xp guards use xp cap */if(['bread','honey'].includes(k)&&S.hp>=maxHp())return toast('جانت کامل است؛ سکه هدر نمی‌رود.');if(['farmrest','hallrest'].includes(k)&&S.hp>=maxHp()&&S.mp>=maxMp())return toast('جان و مانایت کامل است؛ سکه هدر نمی‌رود.'); /* v415 no paid heal/rest waste at full */ if(['herb','rootpotion'].includes(k)&&(S.pot||0)>=9999)return toast('معجونت به سقف رسیده؛ سکه هدر نمی‌رود.');if(['barn','cart'].includes(k)&&typeof rentalFull==='function'&&rentalFull())return toast('کرایه مرکبت به سقف ۱۰ دقیقه رسیده؛ سکه هدر نمی‌رود.'); /* v427 rental cap waste guard */ if(['carpenter','stone'].includes(k)&&(S.defBonus||0)>=5000)return toast('دفاعت به سقف رسیده؛ سکه هدر نمی‌رود.');if(k==='smelter'&&(S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ سکه هدر نمی‌رود.'); /* v420 bonus-cap services never waste coins */ if(cost&&!pay(cost))return;fn()}
hud();save();beep(760);if(panelOpen){const _b1244=ALL_B.find(v=>v.id===window.__lastNpc1244)||curB;if(_b1244)npcPanel(_b1244)}} /* v1244 service panel returns to same NPC, never stale interior keeper */
function acceptQuest(id){const b=ALL_B.find(v=>v.id===id);if(!b)return toast('این مأموریت وجود ندارد.'); /* v448 quest feedback */const cur=S.quests[id];if(cur&&cur.state!=='done')return toast('این مأموریت از قبل فعال است.');S.quests[id]={...questOf(b),state:'active'};toast('📜 مأموریت قبول شد: '+S.quests[id].text);hud();save();npcPanel(b)} /* v396 accept never overwrites active/ready quest */
function turnQuest(id){const b=ALL_B.find(v=>v.id===id),q=S.quests[id];if(!b||!q||q.state!=='ready')return toast('این مأموریت آماده تحویل نیست.');if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه مأموریت هدر نمی‌رود و آماده تحویل می‌ماند.'); /* v438/v544 quest turn-in waste guard uses xp cap */ q.state='done';const reward=coinGot(q.reward),xpGot=gainXp(q.xp||40);S.coins=Math.min(999999999,(S.coins||0)+reward);toast('🎉 جایزه گرفتی: 🪙 '+fa(reward)+' و ⭐ '+fa(xpGot)+' — مرحله بعدی پیش همین NPC باز شد!'); /* v469 honest quest reward */hud();save();npcPanel(b)} /* v396 turn-in only when ready, marked done before reward */
function startTraining(){const classes=CLASS_ORDER, /* v1248 training never reveals hidden class */cls=classes[tehranDay()%classes.length],c=CLASS_STATS[cls];
startBattle({mob:'پژواک تمرینی کای — '+c.name,mobIcon:c.icon,name:'تالار نبرد شهر خاکستر',training:true,trainingClass:cls,classSprite:cls,lv:S.lv})}
function startBattle(mob){if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی.');if(S.hp<1)S.hp=1;const enemy= /* v410 one battle at a time */mob&&mob.mirror?mirrorStats():mob&&mob.training?creatureStats('training',S.lv,mob.trainingClass):mob?monsterStats(mob):creatureStats('training',S.lv,S.heroStyle?'ranger':'warrior');
const _packN=mob&&Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0; /* v410 pack cap */if(_packN){enemy.derived.maxHp=Math.round(enemy.derived.maxHp*(1+.6*_packN));enemy.derived.physAtk=Math.round(enemy.derived.physAtk*(1+.25*_packN));enemy.derived.magAtk=Math.round(enemy.derived.magAtk*(1+.25*_packN))} /* v343 pack mates really fight: more HP and attack */
battle={round:0,shield:0,stamina:100,cd:[0,0,0],enemyMp:enemy.derived.maxMp,phase:1,foeStatus:null,heroStatus:null,dealt:0,taken:0, /* v1254 stamina/cooldown/AI/status/boss phases/report */spriteState:'idle',hp:enemy.derived.maxHp,max:enemy.derived.maxHp,mob:mob||null,enemy,log:[(mob?escHtml(mob.mob)+' '+enemy.rankName+' سطح '+fa(enemy.lv)+' از '+escHtml(mob.name):'🏟️ حریف تمرینی سطح '+fa(enemy.lv))+' وارد میدان شد! قدرت کلی '+fa(enemy.derived.power)]};
const he0=heroStats();
if(mob&&mob.forcedLiving1253){battle.log.push('⚠️ هیولا نزدیک شد؛ نوبت اول با توست و پیش از حرکتت آسیبی نمی‌خوری.')}else if(enemy.stats.spd>he0.stats.spd){const fh=statDamage(enemy,he0,false); /* v1253 forced contact never damages before the player's first move */if(fh.miss)battle.log.push('💨 حریف سریع‌تر بود و اول زد، ولی جاخالی دادی.');else{const _cap1199=Math.max(1,Math.ceil(maxHp()*.08));fh.dmg=Math.min(fh.dmg,_cap1199);S.hp-=fh.dmg; /* v1199 opening speed hit capped 8% max HP: three forced flee battles took Eron 132->65 */battle.spriteState='attack';battle.log.push('💨 حریف سریع‌تر بود و اول زد: 🩸 '+fa(fh.dmg)+' آسیب.')}if(S.hp<=0)S.hp=1}
else battle.log.push(enemy.stats.spd===he0.stats.spd?'💨 سرعتتان برابر است؛ نوبت اول با توست.':'💨 سرعتت بیشتر است؛ نوبت اول با توست.'); /* v522 equal speed is not faster */
hud();save();battlePanel()}
const CLASS_SKILLS={
wizard:[['گلوله آتش','🔥',1,10,1.9,'dmg'],['زنجیره برق','⚡',5,16,2.4,'dmg'],['شهاب خاکستر','☄️',10,26,3.2,'dmg']],
warrior:[['ضربه سنگین','⚔️',1,8,1.8,'dmg'],['چرخش تیغ','🌀',5,14,2.3,'dmg'],['ضربه زمین‌لرزه','🌋',10,22,3.0,'dmg']],
assassin:[['خنجر سایه','🗡️',1,8,1.9,'dmg'],['زهر خاموش','☠️',5,14,2.4,'dmg'],['اعدام سایه','🌑',10,24,3.3,'dmg']],
gunner:[['شلیک دقیق','🎯',1,8,1.8,'dmg'],['رگبار باروت','💥',5,15,2.4,'dmg'],['گلوله اژدها','🐉',10,24,3.1,'dmg']],
monk:[['مشت آهنین','👊',1,8,1.8,'dmg'],['رقص باد','🌪️',5,13,2.2,'dmg'],['مشت کوه‌شکن','⛰️',10,20,2.9,'dmg']],
paladin:[['ضربه نور','✨',1,10,1.8,'dmg'],['نیایش سپیده','🌅',5,16,35,'heal'],['داوری آتش','🔆',10,24,3.0,'dmg']],
priest:[['نور مقدس','🕊️',1,10,1.7,'dmg'],['شفای نور','💚',5,15,45,'heal'],['باران نیایش','🌟',10,24,2.8,'dmg']],
ranger:[['تیر تیز','🏹',1,8,1.8,'dmg'],['باران تیر','🌧️',5,15,2.4,'dmg'],['تیر شاهین','🦅',10,23,3.1,'dmg']],
shaman:[['آتش روح','🔥',1,10,1.8,'dmg'],['توتم شفا','🪵',5,15,40,'heal'],['طوفان ارواح','🌩️',10,25,3.1,'dmg']],
skywarden:[['تیغ باد','🌪️',1,9,2.0,'dmg'],['باران ستاره','🌠',5,17,2.6,'dmg'],['سقوط تاج آسمان','☄️',10,27,3.4,'dmg']],
summoner:[['چنگال روح','👻',1,10,1.9,'dmg'],['داس ارواح','🌙',5,16,2.4,'dmg'],['فرمان ارواح','💀',10,26,3.2,'dmg']]};
function heroSkills(){const cls=S.cls&&CLASS_SKILLS[S.cls]?S.cls:(S.heroStyle?'ranger':'warrior');return CLASS_SKILLS[cls]}
function skillBtns(){return heroSkills().map((k,i)=>{const locked=S.lv<k[2],noMp=S.mp<k[3],cd=battle&&battle.cd?battle.cd[i]:0,noSt=battle&&battle.stamina<18;
return '<button class="btn'+(i===0?' gold':'')+'" '+(locked||noMp||cd>0||noSt?'disabled style="opacity:.45"':'')+' onclick="battleAct(\'skill'+i+'\')">'+k[1]+' '+k[0]+' — '+(k[5]==='heal'?'درمان '+fa(k[4])+'٪ جان':'آسیب ×'+fa(k[4]))+' — 🔷 '+fa(k[3])+(locked?' — 🔒 سطح '+fa(k[2]):cd>0?' — ⏳ '+fa(cd)+' دور':noMp?' — مانا کم':noSt?' — استقامت کم':'')+'</button>'}).join('')} /* v1254 cooldown+stamina shown only when relevant */
function showSkills(){const he=heroStats();openPanel('<h2>✨ مهارت‌های '+he.className+(he.specName?' — '+he.specName:'')+'</h2>'+heroSkills().map(k=>IT+k[1]+' <b>'+k[0]+'</b> — '+(k[5]==='heal'?'درمان '+fa(k[4])+'٪ جان':'آسیب ×'+fa(k[4]))+' — 🔷 '+fa(k[3])+' مانا — '+(S.lv>=k[2]?'✅ باز':'🔒 سطح '+fa(k[2]))+'</div>').join('')+((S.skillStones||S.bossSkills||S.fusedSkills)?IT+'🪨 سنگ مهارت: '+fa(S.skillStones||0)+' — مهارت باسی: '+fa(S.bossSkills||0)+' — ترکیب‌شده: '+fa(S.fusedSkills||0)+'<br>شکستن و ترکیب پیش برج تغییر شغل است.</div>':'')+closeBtn)} /* v1248 skills useful only */
function showSpec(){const he=heroStats(),specs=classSpecs(he.cls);let h='<h2>🌟 تخصص '+he.className+'</h2>';
if(S.spec)h+='<div class="sub">تخصص تو: <b>'+he.specName+'</b> — انتخاب تخصص یک‌بار است و آمارش همین حالا روی قهرمانت اعمال شده.</div>';
else if(S.lv>=10)h+='<div class="sub">سطح '+fa(S.lv)+' شدی؛ یکی از ۴ تخصص کلاست را انتخاب کن. انتخاب یک‌بار است، پس آمار هر کدام را ببین.</div>';
else h+='<div class="sub">🔒 در سطح ۱۰ باز می‌شود؛ '+fa(10-S.lv)+' سطح دیگر مانده. این ۴ تخصص کلاس توست:</div>';
h+=(S.spec?specs.filter(sp=>sp.id===S.spec):specs).map(sp=>{const e=classStats(he.cls,sp.id,S.lv); /* v1248 chosen spec only, no repeat catalogue */return IT+(S.spec===sp.id?'✅ ':'')+'<b>'+sp.name+'</b><br>'+specModsText(sp.mods)+'<br>❤️ '+fa(e.derived.maxHp)+' 🔷 '+fa(e.derived.maxMp)+' ⚔️ '+fa(e.derived.physAtk)+' 🔮 '+fa(e.derived.magAtk)+' 🛡️ '+fa(e.derived.physDef)+' 💥 '+fa(e.derived.crit)+'٪ ⭐ '+fa(e.derived.power)+(!S.spec&&S.lv>=10?'<div class="row"><button class="btn gold" onclick="pickSpec(\''+sp.id+'\')">انتخاب '+sp.name+'</button></div>':'')+'</div>'}).join('');
openPanel(h+closeBtn)}
function pickSpec(id){const sp=SPEC_STATS[id];if(!sp||sp[0]!==heroStats().cls||S.spec||S.lv<10)return toast('الان نمی‌شود تخصص انتخاب کرد.');
if(!confirm('تخصص «'+sp[1]+'» انتخاب شود؟ این انتخاب یک‌بار است و آمارش فوراً اعمال می‌شود.'))return;
S.spec=id;refreshHeroStats();S.hp=clamp(S.hp,0,maxHp());S.mp=clamp(S.mp,0,maxMp());hud();save();beep(990);toast('🌟 تخصص «'+sp[1]+'» انتخاب شد!');showSpec()}
const REGION_LOOT=[['رعد‌موبد','🔥',8],['کوره‌سوز','🌫️',14],['گرگ‌دژ','⛏️',22],['بنفشه‌بان','🐚',32],['بید‌نیزه','🏜️',45],['ماهی‌فشان','🍄',60],['حلزون‌گرد','🕰️',78],['الماس‌شاخ‌دار','🌋',98],['عنکبوت‌زار','❄️',125],['کاج‌گشا','👑',160]];window.__worldIdentity329={gatesCurrent:true,storyRegion1:true,achievementHonest:true};window.__deadDiag330={distinctBodiesWrites:0,professionName:'شکاربان خاکستر',achievementName:'شکارچی خاکستر'};window.__deepIdentity331={waveMobNamed:true,towerMobNamed:true};window.__guildRaidIdentity337={dailyNamedMiniboss:true,paintedSprite:true};window.__worldBossSprite336={paintedDreamBody:true,states:['idle','hurt','attack','dead']};window.__worldBossWeek371={serverWeek:true,tehranThursday:true,claimGraceWeeks:1,levelDamageCap:true};window.__mirrorCaps372={companionBond:300,companionLv:100,temper:500,missionDayServer:true};window.__trainingSprite335={dailyClassSprite:true,states:['idle','attack','hurt','dead']};window.__mirrorIdentity334={ownClassSprite:true,ownStatsPlus10:true,noRegionLoot:true};window.__materialIdentity328={companionFeedsLowest:true,professionNamed:true,deepNamed:true};window.__companionNamedFeed349={cheapest:true,namedBond:3};window.__companionPanel350={buttonFeed:true,noFeedMat:true};window.__namedSellOne351={perItem:true};window.__namedLootValue348={sellable:true,byRegionRank:true};window.__packLootRespawn347={mateNamedLoot:true,wholePackRespawn:true};window.__namedLootCaps346={namedSurvives:true,invalidNamedRemoved:true};window.__regionLoot326={regions:REGIONS.map(r=>r.name),loot:REGION_LOOT.map(m=>m[0]),keys:REGION_LOOT.map((m,i)=>'r'+(i+1)),prices:REGION_LOOT.map(m=>m[2])};
function rollLoot(mob,ee,he){const out=[];if(!mob||mob.training||mob.mirror||!mob.region)return out;if(!S.loot||typeof S.loot!=='object')S.loot={};
const rank=ee.rank||'normal',base={normal:.55,elite:.85,brute:.75,miniboss:1,boss:1}[rank]?? .55;
const _dm=typeof diffDropMult828==='function'?diffDropMult828():1;const chance=Math.min(1,(base+Math.min(.2,(he.stats.luk||0)*.003))*Math.sqrt(_dm)); /* v821 difficulty drops */
if(Math.random()<chance){let qty=rank==='miniboss'||rank==='boss'?3:rank==='brute'?2:rank==='elite'&&Math.random()<.5?2:1;qty=Math.max(1,Math.floor(qty*_dm)+(Math.random()<(qty*_dm)%1?1:0)); /* v821 hard/hell material quantity */
const key='r'+mob.region,_q=Math.min(qty,Math.max(0,999999-(S.loot[key]||0)));S.loot[key]=Math.min(999999,(S.loot[key]||0)+_q);const m=REGION_LOOT[mob.region-1];if(_q>0)out.push(m[1]+' '+m[0]+': +'+fa(_q))} /* v469 honest loot cap */
if(Math.random()<Math.min(.6,.12*_dm)&&(S.pot||0)<9999) /* v821 difficulty potion drop */{S.pot=Math.min(9999,(S.pot||0)+1);out.push('🧪 غبار‌ملکه: +۱')} /* v469 honest loot cap */
for(const d of[mob.def,...(mob.packMateDefs||[])])if(d&&d.drop){const _nc=rank==='normal'?Math.min(1,.5*_dm):1;let _nq=Math.random()<_nc?1:0;if(_nq&&_dm>1&&Math.random()<(_dm-1)*.4)_nq++; /* v822 hard/hell named drop chance and extra copy */ for(let _ni=0;_ni<_nq;_ni++){if(!S.loot.named||typeof S.loot.named!=='object')S.loot.named={};if((S.loot.named[d.drop]||0)<999999){S.loot.named[d.drop]=Math.min(999999,(S.loot.named[d.drop]||0)+1);out.push('🎁 '+d.drop+' از '+d.name+' — وارد کوله شد');if(typeof missionEvent==='function')missionEvent('named')}}} /* v469 honest loot cap */ /* v347 pack named loot */
if((rank==='miniboss'||rank==='boss')&&Math.random()<Math.min(.75,.25*_dm)&&(S.loot.shard||0)<999999) /* v822 difficulty shard drop */{S.loot.shard=Math.min(999999,(S.loot.shard||0)+1); /* v411 loot caps */out.push('💎 تکه روح: +۱')} /* v469 honest loot cap */
if(typeof sourcePackRoll828==='function')out.push(...sourcePackRoll828(mob,rank)); /* v823 source materials drop in Region 1 */ return out}
let namedLootCache=null;function namedLootValue(n){if(!namedLootCache){namedLootCache={};if(typeof livingMonsterDef==='function')for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)for(let sl=0;sl<(zi===5?10:9);sl++){const d=livingMonsterDef(r,zi,sl);if(d&&d.drop&&!(d.drop in namedLootCache))namedLootCache[d.drop]=REGION_LOOT[r-1][2]*(sl===9?8:sl===8?5:2)}}return namedLootCache[n]||16} /* v348 named loot value by source region and rank */
function lootHtml(){if(!S.loot||typeof S.loot!=='object')S.loot={};let rows='',total=0,namedTotal=0;
REGION_LOOT.forEach((m,i)=>{const q=S.loot['r'+(i+1)]||0;if(q>0){rows+='<br>'+m[1]+' '+m[0]+': '+fa(q)+' (هرکدام 🪙 '+fa(m[2])+')';total+=q*m[2]}});
if(S.loot.shard>0)rows+='<br>💎 تکه روح: '+fa(S.loot.shard)+' (فروختنی نیست؛ برای سلاح روح)';
window.__namedKeys=[];if(S.loot.named&&typeof S.loot.named==='object')for(const[n,q]of Object.entries(S.loot.named))if(q>0){const v=namedLootValue(n),ki=window.__namedKeys.push(n)-1;namedTotal+=q*v;rows+='<br>🎁 '+escHtml(n)+': '+fa(q)+' (غنیمت نام‌دار هیولا؛ هرکدام 🪙 '+fa(v)+' نزد رن) <button class="btn" onclick="sellNamedOne('+ki+')">فروش یکی</button>'}
return{rows,total,namedTotal}}
function sellLoot(){const{total}=lootHtml();if((S.coins||0)>=999999999)return toast('سکه‌ات به سقف رسیده؛ مواد هدر نمی‌رود.');if(total<1)return toast('ماده‌ای برای فروش نداری.');
const _cg=coinGot(total);REGION_LOOT.forEach((m,i)=>{S.loot['r'+(i+1)]=0});S.coins=Math.min(999999999,(S.coins||0)+_cg);hud();save();closePanel();toast('🪙 مواد فروخته شد: +'+fa(_cg)+' سکه')} /* v469 honest sell */
function sellNamedOne(ki){const n=(window.__namedKeys||[])[ki];if(!n||!S.loot.named||!(S.loot.named[n]>0))return toast('این غنیمت دیگر در کیفت نیست؛ کیف تازه شد.'); /* v473 stale loot feedback */if((S.coins||0)>=999999999)return toast('سکه‌ات به سقف رسیده؛ غنیمت هدر نمی‌رود.');const v=coinGot(namedLootValue(n));S.loot.named[n]--;if(S.loot.named[n]<=0)delete S.loot.named[n];S.coins=Math.min(999999999,(S.coins||0)+v);hud();save();toast('🎁 '+n+' نزد رن فروخته شد: +'+fa(v)+' سکه'); /* v469 honest sell */showBag()} /* v351 sell one named loot, keep the rest */
function sellNamedLoot(){const{namedTotal}=lootHtml();if((S.coins||0)>=999999999)return toast('سکه‌ات به سقف رسیده؛ غنیمت هدر نمی‌رود.');if(namedTotal<1)return toast('غنیمت نام‌داری برای فروش نداری.');const _cg=coinGot(namedTotal);S.loot.named={};S.coins=Math.min(999999999,(S.coins||0)+_cg);hud();save();closePanel();toast('🎁 غنیمت‌های نام‌دار نزد رن فروخته شد: +'+fa(_cg)+' سکه')} /* v469 honest sell */ /* v348 */

/* v208 هم‌روح خاکستر: soul-bound companion, distinct from generic pets/supports.
   Bond grows by feeding ash materials; every 3rd battle round it acts on its own;
   it walks behind the hero on the map with planted feet. */
const COMPANIONS={
ember:{icon:'🦊',name:'سرو‌کاهن',role:'آسیب آتشین هر ۳ دور',cost:300,body:[1,2,0]},
owl:{icon:'🦉',name:'پل‌فرمانروا',role:'درمان و مانا هر ۳ دور',cost:300,body:[8,1,5]},
wisp:{icon:'🔮',name:'لاله‌سردار',role:'سپر خاکستر هر ۳ دور',cost:300,body:[1,2,6]}};
function companionDef(kind){const k=COMPANIONS[kind];return k&&typeof livingMonsterDef==='function'?livingMonsterDef(k.body[0],k.body[1],k.body[2]):null}
function companionSprite(kind){const k=COMPANIONS[kind],d=companionDef(kind),owned=S.companion&&S.companion.kind===kind?companionInfo():null;return d&&typeof battleSpriteHtml==='function'?battleSpriteHtml({mob:owned?owned.name:k.name,mobIcon:k.icon,def:d},'idle'):k.icon} /* v391 */
window.__companionIdentity391={customEverywhere:true,syncSanitized:true};window.__companionCustomName390={customWins:true,speciesKept:true,renameValidated:true};window.__companionSprite338={paintedBodies:true,humanNpcFrame:false,floatingEmoji:false};
function companionInfo(){const c=S.companion;if(!c||!COMPANIONS[c.kind])return null;
const k=COMPANIONS[c.kind];c.bond=clamp(Math.round(c.bond||0),0,300);c.lv=clamp(Math.round(c.lv||1),1,100);c.xp=clamp(Math.round(c.xp||0),0,5999);const bond=c.bond; /* v372 companion caps */
const stage=bond>=120?'هم‌روح کامل':bond>=60?'پیوند ژرف':bond>=25?'پیوند گرم':'آشنایی تازه';
return{...k,...c,species:k.name,name:(typeof c.name==='string'&&c.name.trim())?c.name.trim().slice(0,20):k.name,stage,power:Math.round(6+(c.lv||1)*1.6+bond*.12)}} /* v390 custom name wins over species name */
async function companionSync(){try{if(supabase&&currentUser&&S.companion)await supabase.rpc('etranom_companion_sync_v208',
{p_kind:S.companion.kind,p_bond:S.companion.bond||0,p_lv:S.companion.lv||1,p_xp:S.companion.xp||0,p_name:(companionInfo()||{}).name||''})}catch(e){}}
function cheapestFeed(){if(!S.loot)S.loot={};const opts=[];for(const k of Object.keys(S.loot))if(/^r\d+$/.test(k)&&S.loot[k]>0){const m=REGION_LOOT[+k.slice(1)-1];opts.push({kind:'mat',key:k,label:m[1]+' '+m[0]+' از '+REGIONS[+k.slice(1)-1].name,short:m[1]+' خوراندن '+m[0],value:m[2],bond:2,qty:S.loot[k]})}
if(S.loot.named&&typeof S.loot.named==='object')for(const[n,q]of Object.entries(S.loot.named))if(q>0)opts.push({kind:'named',name:n,label:'🎁 '+n+' (غنیمت نام‌دار هیولا)',short:'🎁 خوراندن '+n,value:namedLootValue(n),bond:3,qty:q});
return opts.sort((a,b)=>a.value-b.value)[0]||null} /* v349 companion eats cheapest mat or named loot */
function showCompanion(){const c=companionInfo();let h='<h2>🦊 هم‌روح خاکستر</h2>';
if(!c){h+='<div class="sub">هم‌روح حیوان خانگی نیست؛ تکه‌ای از روح شهر خاکستر است که به روح تو گره می‌خورد، دنبالت راه می‌رود و در نبرد هر ۳ دور خودش عمل می‌کند. یکی را انتخاب کن:</div>';
h+=Object.entries(COMPANIONS).map(([id,k])=>IT+companionSprite(id)+'<b>'+k.name+'</b> — '+k.role+'<div class="row"><button class="btn gold" onclick="adoptCompanion(\''+id+'\')">پیمان روحی — 🪙 '+fa(k.cost)+'</button></div></div>').join('')}
else{const feed=cheapestFeed();h+=IT+companionSprite(c.kind)+ '<b>'+escHtml(c.name)+'</b> — '+escHtml(c.species)+' از '+REGIONS[companionDef(c.kind).region-1].name+'<br>❤️ پیوند روحی: '+fa(c.bond||0)+' ('+c.stage+') &nbsp; ⭐ سطح هم‌روح: '+fa(c.lv||1)+' &nbsp; 💪 قدرت عمل: '+fa(c.power)+'<br>'+c.role+'. با خوراندن ماه‌سرا یا مادهٔ نام‌دار منطقه پیوندش ژرف‌تر و عملش قوی‌تر می‌شود.'+(feed?'<br>ارزان‌ترین خوراک آماده: '+escHtml(feed.label)+' ('+fa(feed.qty)+')':'')+'</div>';
h+='<div class="row"><button class="btn gold" onclick="feedCompanion()">🦴 خوراندن ماه‌سرا ('+fa(S.skin)+') — پیوند +۳</button>'+BTN+'feedCompanionLoot()">'+(feed?escHtml(feed.short):'🔥 خوراندن مادهٔ منطقه')+' — پیوند +'+fa(feed?feed.bond:2)+'</button></div>';
h+='<div class="row"><button class="btn" onclick="renameCompanion()">✏️ نام‌گذاری</button></div>'}
openPanel(h+closeBtn)}
function adoptCompanion(id){const k=COMPANIONS[id];if(!k)return toast('این هم‌روح وجود ندارد.'); /* v448 companion feedback */if(S.companion)return toast('همین حالا هم‌روح داری؛ پیمان روحی یکی است.'); /* v417 adopt feedback, no silent no-op */
if(S.coins<k.cost)return toast('سکه کافی نیست؛ پیمان روحی 🪙 '+fa(k.cost)+' می‌خواهد.');
S.coins-=k.cost;S.companion={kind:id,bond:0,lv:1,xp:0,name:k.name};hud();save();companionSync();beep(990);
toast(k.icon+' پیمان روحی بسته شد؛ '+k.name+' دنبالت راه می‌رود.');showCompanion()}
function feedCompanion(){const c=S.companion;if(!c)return toast('هم‌روح نداری؛ اول پیمان روحی ببند.');if((c.bond||0)>=300)return toast('پیوند هم‌روح کامل است؛ خوراک هدر نمی‌رود.'); /* v417 no feed waste at max bond */
if(S.skin<1)return toast('ماه‌سرا نداری.');S.skin--;const _bg=Math.min(3,Math.max(0,300-(c.bond||0)));c.bond=Math.min(300,(c.bond||0)+_bg);hud();save();companionSync();toast('ماه‌سرا به '+companionInfo().name+' خورانده شد؛ پیوند +'+fa(_bg));showCompanion()} /* v391/v449 honest bond gain */
function feedCompanionLoot(){const c=S.companion;if(!c)return toast('هم‌روح نداری؛ اول پیمان روحی ببند.');if((c.bond||0)>=300)return toast('پیوند هم‌روح کامل است؛ خوراک هدر نمی‌رود.');const feed=cheapestFeed();
if(!feed)return toast('مادهٔ منطقه یا غنیمت نام‌داری نداری؛ از نبرد منطقه‌ها به دست می‌آید.');
if(feed.kind==='named'){S.loot.named[feed.name]--;if(S.loot.named[feed.name]<=0)delete S.loot.named[feed.name]}else S.loot[feed.key]--;
const _bg=Math.min(feed.bond,Math.max(0,300-(c.bond||0)));c.bond=Math.min(300,(c.bond||0)+_bg);hud();save();companionSync();toast(feed.label+' به '+companionInfo().name+' خورانده شد؛ پیوند +'+fa(_bg));showCompanion()} /* v349/v449 honest bond gain */
function renameCompanion(){const c=S.companion;if(!c)return toast('هم‌روح نداری؛ اول پیمان روحی ببند.');
const name=prompt('نام هم‌روحت را بنویس:',companionInfo().name);if(name===null)return;
const clean=name.trim().slice(0,20);if(!/^[\p{L}\p{N} _-]{1,20}$/u.test(clean))return toast('نام هم‌روح فقط حرف و عدد و فاصله و خط تیره، تا ۲۰ نویسه.');
c.name=clean;save();companionSync();toast('نام هم‌روح «'+clean+'» شد.');showCompanion()} /* v390 */
function companionAssist(){const c=companionInfo();if(!c||!battle)return;
if(c.kind==='ember'){const dmg=Math.max(1,Math.round(c.power*(0.9+Math.random()*.2)));battle.hp-=dmg;
battle.log.push(c.icon+' '+escHtml(c.name)+' اخگر پرتاب کرد: 🔥 '+fa(dmg)+' آسیب.')}
else if(c.kind==='owl'){const heal=Math.min(Math.round(c.power*1.4),Math.max(0,maxHp()-S.hp)),mana=Math.min(6,Math.max(0,maxMp()-S.mp));S.hp=clamp(S.hp+heal,0,maxHp());S.mp=clamp(S.mp+mana,0,maxMp());
battle.log.push(c.icon+' '+escHtml(c.name)+' بال زد: 💚 +'+fa(heal)+' جان و +'+fa(mana)+' مانا.')} /* v520 honest owl heal/mana */
else{const shieldGot=Math.min(c.power,Math.max(0,c.power*2-(battle.shield||0)));battle.shield=Math.min(c.power*2,(battle.shield||0)+c.power);
battle.log.push(c.icon+' '+escHtml(c.name)+' سپر خاکستر ساخت: 🛡️ +'+fa(shieldGot)+' سپر (مجموع '+fa(battle.shield)+').')} /* v520 companion shield capped at twice power */}
function companionGainXp(n){const c=S.companion;if(!c)return;n=isFinite(n)?Math.max(0,Math.min(100000,Math.floor(n))):0;c.xp=Math.min(5999,(c.xp||0)+n); /* v399 companion xp cap */
let leveled518=false;while((c.lv||1)<100&&c.xp>=(c.lv||1)*60){c.xp-=(c.lv||1)*60;c.lv=(c.lv||1)+1;c.bond=Math.min(300,(c.bond||0)+2);leveled518=true}
if(leveled518){const ci=companionInfo(),uid518=typeof accountId502==='function'?accountId502():null,lv518=c.lv,icon518=ci?ci.icon:'🦊',name518=ci?ci.name:'هم‌روح';setTimeout(()=>{if(!uid518||(typeof accountCurrent502==='function'&&accountCurrent502(uid518)))toast(icon518+' '+name518+' سطح '+fa(lv518)+' شد و پیوندتان ژرف‌تر شد.')},600)} /* v518/v525 one owner-bound companion level toast with snapshot */
companionSync()}

let compPos=null;
function drawCompanion(){const c=companionInfo();if(!c)return;
const tx=hero.x-hero.dir*64,ty=hero.y+16;
if(!compPos||compPos.scene!==scene||dist(compPos.x,compPos.y,tx,ty)>420)compPos={x:tx,y:ty,phase:0,scene}; /* v683 companion never trails in from another map */
const dx=tx-compPos.x,dy=ty-compPos.y,d=Math.hypot(dx,dy);
if(d>6){const step=Math.min(d,Math.max(90,hero.speed*1.15)*(typeof frameDt!=='undefined'?frameDt:.016)); /* v462 companion keeps up at low FPS */compPos.x+=dx/d*step;compPos.y+=dy/d*step;compPos.phase+=step/95;compPos.dir=dx>=0?1:-1;compPos.moving=true}
else compPos.moving=false;
const cd=companionDef(c.kind);const _bl1026=scene==='outside'&&window.__outsideCity996&&window.__outsideCity996.bridgeLift?window.__outsideCity996.bridgeLift(compPos.x,compPos.y):0;if(_bl1026){x.save();x.translate(0,-_bl1026)}try{if(cd&&typeof drawMonsterFull==='function')drawMonsterFull(cd,compPos.x,compPos.y,72,compPos.dir||1,compPos.phase,compPos.moving?(hero.running?'chase':'roam'):'idle' /* v1276 companion run frames */,0);
if(typeof label==='function')label(compPos.x,compPos.y-82,c.name,'#ffe9a8',17,true)}finally{if(_bl1026)x.restore()}} /* v1026 companion rides bridge camber after its move */

const CLASS_SPRITE_FILE={warrior:'hero-warrior-painted-v239',wizard:'hero-wizard-painted-v241',ranger:'hero-ranger-painted-v241',assassin:'hero-assassin-painted-v242',gunner:'hero-gunner-painted-v242',monk:'hero-monk-painted-v243',paladin:'hero-paladin-painted-v243',priest:'hero-priest-painted-v244',shaman:'hero-shaman-painted-v244',summoner:'hero-summoner-painted-v245'};
function battleSpriteHtml(mob,stateOverride){const cls=mob&&mob.classSprite,file=cls&&CLASS_SPRITE_FILE[cls];
if(false&&file){/* v1785 hero images deleted, icon fallback */const state=stateOverride||(battle&&battle.spriteState)||'idle';
const idx={idle:17,attack:27,hurt:20,dead:36}[state]??17;
return '<div role="img" aria-label="'+escHtml(mob.mob||cls)+'" data-battle-sprite-state="'+state+'" data-class-sprite="'+cls+'" style="display:block;width:min(150px,100%);height:min(150px,38vw);min-height:120px;margin:auto;border-radius:14px;background-color:rgba(20,16,10,.55);background-image:url(assets/'+file+'.webp);background-size:800% 500%;background-position:'+((idx%8)/7*100)+'% '+(Math.floor(idx/8)/4*100)+'%;background-repeat:no-repeat'+(mob.mirror?';transform:scaleX(-1)':'')+'"></div>'}
let d=mob&&mob.def; /* v1199 battle identity: if caller name and def disagree, resolve the def by exact name in its region/area */
if(d&&mob.mob&&d.name!==mob.mob&&typeof livingMonsterDef==='function'){for(let sl=0;sl<(d.zi===5?10:9);sl++){const cand=livingMonsterDef(d.region,d.zi,sl);if(cand&&cand.name===mob.mob){d=cand;break}}}
const pv=d&&{1:263,2:264,3:272,4:273,5:275,6:276,7:278,8:279,9:281,10:282}[d.region];
const valid=pv&&Number.isInteger(d.zi)&&d.zi>=1&&d.zi<=5&&Number.isInteger(d.slot)&&d.slot>=0&&d.slot<=(d.zi===5?9:8);
return mob?mob.mobIcon:'🏟️'} /* v1767 all monster photos deleted completely; battle shows icon only until redesign */
function battlePanel(){if(!battle)return;const he=heroStats(),ee=battle.enemy;
if(battle.view==='skills'){openPanel('<h2>✨ مهارت‌های '+he.className+'</h2><div class="sub">🔷 مانا: '+fa(Math.round(S.mp))+' / '+fa(maxMp())+' — مهارت را انتخاب کن؛ بعد نوبت حریف است.</div><div class="row" style="flex-direction:column;align-items:stretch">'+skillBtns()+'</div><div class="row"><button class="btn" onclick="battle.view=null;battlePanel()">↩️ برگشت به نبرد</button></div>');return}
const bar=(v,m,c)=>'<div class="bar"><i style="width:'+clamp(v/m*100,0,100)+'%;background:'+c+'"></i><span>'+fa(Math.max(0,Math.round(v)))+' / '+fa(m)+'</span></div>';
openPanel('<h2>'+(battle.mob?'نبرد '+escHtml(battle.mob.mob)+' '+ee.rankName:'🏟️ نبرد تالار')+'</h2>'+ /* v523 battle names escaped */
'<div style="display:flex;gap:10px;align-items:stretch;text-align:center"><div style="flex:1" class="item">'+he.icon+' <b>'+escHtml(profileName)+'</b><br>'+he.className+(he.specName?' — '+he.specName:'')+' — سطح '+fa(S.lv)+bar(S.hp,maxHp(),'linear-gradient(90deg,#ff5a5a,#ffb35a)')+bar(S.mp,maxMp(),'linear-gradient(90deg,#4da3ff,#9a6bff)')+bar(battle.stamina,100,'linear-gradient(90deg,#7affa8,#ffd75e)')+(battle.heroStatus?'<div class="sub">'+battle.heroStatus.icon+' '+battle.heroStatus.name+' ('+fa(battle.heroStatus.turns)+')</div>':'')+'</div>'+
'<div style="align-self:center;font-weight:900;color:#ffd75e">VS</div>'+
'<div style="flex:1" class="item">'+battleSpriteHtml(battle.mob)+' <b>'+(battle.mob?escHtml(battle.mob.mob):'حریف تمرینی')+'</b><br>'+ee.rankName+' — سطح '+fa(ee.lv)+bar(battle.hp,battle.max,'linear-gradient(90deg,#c0392b,#ff5a5a)')+'<div class="sub">حمله '+fa(ee.type==='magic'?ee.derived.magAtk:ee.derived.physAtk)+' | دفاع '+fa(ee.derived.physDef)+' | بحرانی '+fa(ee.derived.crit)+'٪'+(battle.phase>1?' | 🔥 فاز '+fa(battle.phase):'')+(battle.foeStatus?' | '+battle.foeStatus.icon+' '+battle.foeStatus.name+' ('+fa(battle.foeStatus.turns)+')':'')+'</div></div></div>'+((typeof companionInfo==='function'&&companionInfo())||(S.guild&&S.guild.name)?'<div class="sub">'+(companionInfo()?'🦊 '+escHtml(companionInfo().name)+' هر ۳ دور کمک می‌کند':'')+(S.guild&&S.guild.name?' 🏰 '+escHtml(S.guild.name):'')+'</div>':'')+
'<div class="log">'+battle.log.slice(-6).join('<br>')+'</div><div class="row">'+
'<button class="btn gold" onclick="battleAct(\'atk\')">⚔️ حمله عادی</button>'+BTN+'battle.view=\'skills\';battlePanel()">✨ مهارت‌ها</button>'+
BTN+'battleAct(\'def\')">🛡️ دفاع / جاخالی</button>'+BTN+'battleAct(\'pot\')">🧪 آیتم: معجون ('+fa(S.pot)+')</button>'+
BTN+'battleAct(\'flee\')">🏃 فرار</button></div>')}
function battleAct(a){if(!battle||!['atk','def','pot','flee','skill0','skill1','skill2'].includes(a))return; /* v410 action whitelist */
if(a==='flee'){const br=battle.mob&&battle.mob.bossRoom;battle=null;closePanel();if(br&&typeof exitBossRoom==='function'){exitBossRoom(true);return} /* v394 boss-room flee is the emergency exit, 10% fee cannot be bypassed */ if(typeof livingCooldownUntil!=='undefined')livingCooldownUntil=Date.now()+90000;hud();save();toast('از نبرد فرار کردی؛ هیولاها مدتی دنبالت نمی‌آیند.') /* v1199 flee safety 90s */;return}
const he=heroStats(),ee=battle.enemy;let playerHit=false;
if(battle.foeStatus){const _sd=Math.max(1,Math.round(battle.max*.03));battle.hp-=_sd;battle.dealt+=_sd;battle.log.push(battle.foeStatus.icon+' '+battle.foeStatus.name+': '+fa(_sd)+' آسیب.');if(--battle.foeStatus.turns<=0)battle.foeStatus=null;if(battle.hp<=0){/* fallthrough to victory below */}}
const _cost=a==='atk'?10:a.startsWith('skill')?18:0;if(_cost&&battle.stamina<_cost)return toast('استقامت کم است؛ دفاع/جاخالی بگیر تا برگردد.');
if(a.startsWith('skill')&&battle.cd[+a.slice(5)]>0)return toast('این مهارت در کول‌داون است.');
battle.stamina=clamp(battle.stamina-_cost+(a==='def'?35:6),0,100); /* v1254 stamina: attack10 skill18 defend/dodge restores */
if(a==='pot'){if(S.pot<1)return toast('معجون نداری!');if(S.hp>=maxHp())return toast('جانت کامل است؛ معجون هدر نمی‌رود.');S.pot--;const _ph=Math.min(Math.max(60,Math.round(maxHp()*.3)),Math.max(0,maxHp()-S.hp));S.hp=clamp(S.hp+_ph,0,maxHp());battle.log.push('🧪 معجون خوردی؛ +'+fa(_ph)+' جان.')} /* v414 potion scales with max HP, never wasted at full HP */
else if(a==='def'){battle.log.push('🛡️ دفاع گرفتی؛ آسیب این نوبت نصف می‌شود.')}
else if(a.startsWith('skill')){const k=heroSkills()[+a.slice(5)];if(!k||S.lv<k[2])return toast('این مهارت هنوز قفل است.');if(S.mp<k[3])return toast('مانا کافی نیست!');if(k[5]==='heal'&&S.hp>=maxHp())return toast('جانت کامل است؛ مهارت درمان و مانا هدر نمی‌رود.');S.mp-=k[3];battle.cd[+a.slice(5)]=[2,3,4][+a.slice(5)]; /* v1254 cooldowns 2/3/4 rounds */
if(k[5]==='heal'){const healed=Math.min(Math.round(maxHp()*k[4]/100),Math.max(0,maxHp()-S.hp));S.hp=clamp(S.hp+healed,0,maxHp());battle.log.push(k[1]+' '+k[0]+': +'+fa(healed)+' جان.')} /* v449 honest heal skill amount */
else{const hit=statDamage(he,ee,k[4]);
if(hit.miss)battle.log.push(k[1]+' '+k[0]+' خطا رفت؛ حریف جاخالی داد.');
else{battle.hp-=hit.dmg;battle.dealt+=hit.dmg;playerHit=true;battle.log.push(k[1]+' '+k[0]+': '+fa(hit.dmg)+' آسیب'+(hit.crit?' 💥 بحرانی!':'')+'.');if(!battle.foeStatus&&Math.random()<.22){battle.foeStatus=he.type==='magic'?{icon:'🔥',name:'سوختن',turns:2}:{icon:'☠️',name:'زهر',turns:2};battle.log.push(battle.foeStatus.icon+' حریف دچار '+battle.foeStatus.name+' شد.')}}}}
else{const hit=statDamage(he,ee,false);
if(hit.miss)battle.log.push('💨 حمله‌ات خطا رفت؛ حریف جاخالی داد.');
else{battle.hp-=hit.dmg;battle.dealt+=hit.dmg;playerHit=true;battle.log.push((hit.type==='magic'?'🔮 ':'⚔️ ')+fa(hit.dmg)+' آسیب زدی'+(hit.crit?' 💥 بحرانی!':'')+'.')}}
try{save()}catch(e){} /* v1148 potion/MP/HP change persists the same turn, leaving mid-battle keeps it */
battle.round=(battle.round||0)+1;battle.cd=battle.cd.map(v=>Math.max(0,v-1));battle.enemyMp=Math.min(ee.derived.maxMp,(battle.enemyMp||0)+8);const _ph=ee.rank==='boss'?(battle.hp<battle.max*.33?3:battle.hp<battle.max*.66?2:1):1;if(_ph>battle.phase){battle.phase=_ph;ee.derived.physAtk=Math.round(ee.derived.physAtk*1.15);ee.derived.magAtk=Math.round(ee.derived.magAtk*1.15);battle.log.push('🔥 باس وارد فاز '+fa(_ph)+' شد؛ حمله‌اش بیشتر شد!')} /* v1254 boss phases 66/33 */if(typeof wearTick==='function'){wearTick(a);const w=wearState();if(w.temper>0)w.temper--}if(battle.hp>0&&battle.round%3===0){const hpBeforeAssist=battle.hp;companionAssist();if(battle.hp<hpBeforeAssist)playerHit=true}
if(battle.hp<=0){companionGainXp(18);const mob=battle.mob,lv=ee.lv,reward=Math.round((mob?40+lv*9:50+S.lv*8)*(1+he.stats.luk/200)*(mob&&typeof diffReward==='function'?diffReward():1)*(1+.5*(mob&&Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0))),xpGain=Math.round((mob?30+lv*4:35)*(mob&&typeof diffReward==='function'?diffReward():1)*(1+.5*(mob&&Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0))),foe=(mob?escHtml(mob.mob):'🏟️ حریف تمرینی'),deadSprite=battleSpriteHtml(mob,'dead'),rewardGot=coinGot(reward);S.coins=Math.min(999999999,(S.coins||0)+rewardGot); /* v469 honest battle reward */const lootLines=rollLoot(mob,ee,he); /* v395 battle reward cap */if(typeof battleVictoryHooks==='function')battleVictoryHooks(mob,ee);const _rep1254={round:battle.round,dealt:battle.dealt,taken:battle.taken};battle=null;const xpGot=gainXp(xpGain); if(mob&&mob.region)defeatedMobs[mob.region+'-'+mob.zi+'-'+(mob.mi||0)]=Date.now()+90000;event(mob&&mob.training?'arena':'battle',mob&&!mob.training?1+(Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0) /* v413 pack reward/count cap matches battle cap */:1) /* v365 pack mission count */;hud();save();openPanel('<h2>🏆 گزارش پایان نبرد</h2><div class="item">'+deadSprite+foe+' شکست خورد.<br>⭐ تجربه: +'+fa(xpGot)+'<br>🪙 سکه: +'+fa(rewardGot)+(lootLines.length?'<br>🎁 غنیمت:<br>'+lootLines.join('<br>'):'<br>🎁 غنیمتی نیفتاد.')+ '<br>❤️ جان باقی‌مانده: '+fa(Math.round(S.hp))+' / '+fa(maxHp())+'<br>🔁 دور: '+fa(_rep1254.round)+' | ⚔️ آسیب زده: '+fa(_rep1254.dealt)+' | 🩸 آسیب خورده: '+fa(_rep1254.taken)+'</div>'+closeBtn);return}
const _eSkill=battle.round%3===0&&battle.enemyMp>=18;if(_eSkill)battle.enemyMp-=18;const eh=(a==='def'&&Math.random()<.25)?{dmg:0,miss:true,crit:false}:statDamage(ee,he,_eSkill?1.9:false);if(_eSkill&&!eh.miss)battle.log.push('✨ حریف مهارت زد (×۱٫۹).'); /* v1254 enemy AI skill every 3rd round, mana-gated; defend also dodges */
battle.spriteState=eh.miss?(playerHit?'hurt':'idle'):'attack';
if(eh.miss)battle.log.push('💨 جاخالی دادی؛ حمله حریف خطا رفت.');
else{let taken=a==='def'?Math.max(1,Math.round(eh.dmg/2)):eh.dmg;if(battle.shield>0){const absorbed=Math.min(battle.shield,taken);battle.shield-=absorbed;taken-=absorbed;battle.log.push('🛡️ سپر خاکستر '+fa(absorbed)+' آسیب را گرفت.')}S.hp-=taken;battle.taken+=taken;battle.log.push('🩸 حریف '+fa(taken)+' آسیب زد'+(eh.crit?' 💥 بحرانی!':'')+(a==='def'?' (دفاع نصفش کرد)':'')+'.');if(!battle.heroStatus&&Math.random()<.16){battle.heroStatus=ee.type==='magic'?{icon:'🔥',name:'سوختن',turns:2}:{icon:'☠️',name:'زهر',turns:2};battle.log.push(battle.heroStatus.icon+' دچار '+battle.heroStatus.name+' شدی.')}}
if(S.hp>0&&battle.heroStatus){const _hd=Math.max(1,Math.round(maxHp()*.02));S.hp-=_hd;battle.taken+=_hd;battle.log.push(battle.heroStatus.icon+' '+battle.heroStatus.name+': '+fa(_hd)+' آسیب.');if(--battle.heroStatus.turns<=0)battle.heroStatus=null}if(S.hp>0){S.hp=clamp(S.hp+he.derived.regenHp,0,maxHp());S.mp=clamp(S.mp+he.derived.regenMp,0,maxMp())} /* v472 regen never revives a lethal hit */
if(S.hp<=0){const xpLoss=Math.min(S.xp,Math.round(xpNeed()*.03)),goldLoss=Math.floor(S.coins*.01);S.xp-=xpLoss;S.coins-=goldLoss;S.hp=Math.round(maxHp()*.4);battle=null;if(typeof bossRoom!=='undefined')bossRoom=null; /* v394 death clears boss room, no stale room on respawn */ scene='city';curB=null;near=null;entranceAnim=null;heroAlpha=1;hero.x=1024;hero.y=1270;hero.face='s';hero.vx=0;hero.vy=0;if(typeof moveTarget!=='undefined')moveTarget=null;if(typeof livingCooldownUntil!=='undefined')livingCooldownUntil=Date.now()+20000; /* v412 death always wakes at Ash City clinic side, no zone-entrance chain death, no stale scene */hud();save();openPanel('<h2>💀 گزارش پایان نبرد</h2><div class="item">شکست خوردی و در شهر خاکستر به هوش آمدی.<br>⭐ تجربه از دست رفته: −'+fa(xpLoss)+' (۳٪ سطح، بدون افت سطح)<br>🪙 سکه از دست رفته: −'+fa(goldLoss)+' (۱٪)</div>'+closeBtn);return}
hud();save();battlePanel()}
function showQuests(){let h='<h2>📜 مأموریت‌ها</h2>';let any=false;
for(const b of ALL_B){const q=S.quests[b.id];if(q&&q.state!=='done'){any=true;h+=IT+b.icon+' <b>'+q.title+'</b> — '+q.text+(q.state==='ready'?' ✅ آماده تحویل':'')+'</div>'}}
if(!any)h+='<div class="sub">مأموریت فعالی نداری؛ کنار هر NPC برو و تعامل بزن.</div>';openPanel(h+closeBtn)}
function showMap(){openPanel('<h2>🌍 نقشه جهان</h2><div class="sub">الان: <b>'+escHtml(sceneName(scene))+'</b> — از دروازه شمالی شهر خاکستر به منطقه ۱ برو؛ هر منطقه ۵ محدوده جدا دارد.</div>'+
REGIONS.map(r=>IT+r.icon+' <b>منطقه '+fa(r.n)+' — '+r.name+'</b> — سطح '+fa((r.n-1)*10+1)+' تا '+fa(r.n*10)+'</div>').join('')+closeBtn)} /* v1248 map useful only, no zone atlas clutter */
function showBag(){const L=lootHtml();openPanel('<h2>🎒 کیف</h2><div class="item">🧪 غبار‌ملکه: '+fa(S.pot)+'<br>🦴 ماه‌سرا: '+fa(S.skin)+L.rows+(typeof sourceBagHtml828==='function'?sourceBagHtml828():'')+'<br>🪙 سکه: '+fa(S.coins)+'</div><div class="row"><button class="btn gold" onclick="drink()">🧪 خوردن معجون</button>'+(L.total>0?BTN+'sellLoot()">💰 فروش همه مواد (🪙 '+fa(L.total)+')</button>':'')+(L.namedTotal>0?BTN+'sellNamedLoot()">🎁 فروش همه غنیمت نام‌دار (🪙 '+fa(L.namedTotal)+')</button>':'')+'</div>'+closeBtn)} /* v351 */
document.querySelectorAll('.qb').forEach(btn=>btn.addEventListener('click',()=>{if(battle)return toast('در نبرد هستی؛ پنل نبرد می‌ماند تا حمله کنی یا فرار کنی.'); /* v474 quick buttons cannot replace/trap battle panel */ beep(620);const p=btn.dataset.p;
if(p==='bag')showBag();
if(false){const L=lootHtml();openPanel('<h2>🎒 کیف</h2><div class="item">🧪 غبار‌ملکه: '+fa(S.pot)+'<br>🦴 ماه‌سرا: '+fa(S.skin)+L.rows+'<br>🪙 سکه: '+fa(S.coins)+'</div><div class="row"><button class="btn gold" onclick="drink()">🧪 خوردن معجون</button>'+(L.total>0?BTN+'sellLoot()">💰 فروش همه مواد (🪙 '+fa(L.total)+')</button>':'')+(L.namedTotal>0?BTN+'sellNamedLoot()">🎁 فروش غنیمت نام‌دار (🪙 '+fa(L.namedTotal)+')</button>':'')+'</div>'+closeBtn)}
if(p==='quests')showQuests(); /* v830 same quest panel */
if(p==='map')showMap();
if(p==='menu'){const he=heroStats();openPanel('<h2>☰ منو</h2><div class="item">🧙 '+escHtml(profileName)+' — '+he.icon+' '+he.className+(he.specName?' — '+he.specName:'')+' — سطح '+fa(S.lv)+' از ۱۰۰<br>'+statsHtml(he)+'<br>⚔️ حمله فیزیکی '+fa(he.derived.physAtk)+' &nbsp; 🔮 حمله جادویی '+fa(he.derived.magAtk)+' &nbsp; 🛡️ دفاع '+fa(he.derived.physDef)+' &nbsp; ✨ دفاع جادویی '+fa(he.derived.magDef)+'<br>💥 بحرانی '+fa(he.derived.crit)+'٪ &nbsp; 💨 جاخالی '+fa(he.derived.dodge)+'٪ &nbsp; 🎯 اصابت '+fa(he.derived.accuracy)+'٪ &nbsp; ⭐ قدرت کلی '+fa(he.derived.power)+'</div>' /* v1247 menu no HUD-duplicate HP/MP */+
'<div class="row"><button class="btn" onclick="showSkills()">✨ مهارت‌ها</button>'+BTN+'showSpec()">🌟 تخصص'+(S.spec?' — '+heroStats().specName:S.lv>=10?' — انتخاب کن!':' 🔒 سطح ۱۰')+'</button></div>'+'<div class="row">'+BTN+'cycleZoom()">🔍 زوم: '+fa(S.zoom*100)+'٪</button></div>'+'<div class="row"><button class="btn" onclick="toggleSound()">🔊 صدا: '+(S.sound?'روشن':'خاموش')+'</button></div>'+'<div class="row">'+BTN+'signOutAccount()">↩️ خروج از حساب</button></div>'+'<div class="row"><button class="btn" onclick="resetSave()">🗑️ شروع تازه</button></div>'+closeBtn)}}));
function drink(){if(battle)return toast('در نبرد از دکمه معجون نبرد استفاده کن تا نوبت حریف هم حساب شود.'); /* v468 no free potion turn */ if(S.pot<1)return toast('معجون نداری!');if(S.hp>=maxHp())return toast('جانت کامل است؛ معجون هدر نمی‌رود.');S.pot--;const _ph=Math.min(Math.max(60,Math.round(maxHp()*.3)),Math.max(0,maxHp()-S.hp));S.hp=clamp(S.hp+_ph,0,maxHp());hud();save();toast('🧪 +'+fa(_ph)+' جان');closePanel()} /* v414/v449 honest heal amount */
$('pot').addEventListener('click',()=>drink()); /* v1100 same captured-original root for the potion button */
window.openCustom1257=window.openCustom1257||function(mode){let n=0;const go=()=>{if(window.__customReady1258)return window.openCustom1257(mode);if(++n>900)return toast('پنل شخصی‌سازی هنوز بارگذاری نشده؛ چند ثانیه بعد دوباره بزن.');setTimeout(go,200)};toast('پنل شخصی‌سازی در حال آماده‌شدن است…');go()}; /* v1258 live: menu click before last module loaded ran old gender toggle; entry now queues exact approved panel */
function toggleHeroStyle(){return toast('شخصی‌سازی فقط هنگام ساخت قهرمان است.')} /* v1265 customization creation-only, removed from game/menu */ /* v1258 appearance entry opens exact customization panel, never gender toggle */
function cycleZoom(){if(![.8,1,1.25].includes(S.zoom))S.zoom=1; /* v476 zoom always a real step */ S.zoom=S.zoom===1?1.25:S.zoom===1.25?.8:1;save();closePanel();toast('🔍 زوم '+fa(S.zoom*100)+'٪')}
function toggleSound(){S.sound=!S.sound;save();closePanel();toast(S.sound?'🔊 صدا روشن شد':'🔇 صدا خاموش شد')}
function goFountain(){if(battle)return toast('در نبرد هستی؛ اول نبرد را تمام کن یا فرار کن.');if(typeof bossRoom!=='undefined'&&bossRoom)return toast('در اتاق باس هستی؛ خروج اضطراری جریمه دارد و از فواره دور نمی‌شود.'); /* v468 no fountain bypass */ scene='city';curB=null;hero.x=1024;hero.y=1270;closePanel();hud()}
function resetSave(){openPanel('<h2>🗑️ حذف قهرمان و شروع تازه</h2><div class="item"><b>'+escHtml(profileName)+'</b> و همهٔ پیشرفت و دادهٔ بازی‌اش همین حالا حذف می‌شود و مستقیم به ساخت قهرمان تازه می‌روی.<br><b>حساب ورودت می‌ماند</b>؛ حذف کامل حساب ورود از داخل بازی ممکن نیست و این دکمه آن را جعل نمی‌کند.</div><div class="row"><button class="btn gold" onclick="resetSaveStep2()">ادامه — تأیید اول</button></div>'+closeBtn)} /* v1293 fresh instant clear: hero/data vs login account stated exactly, no fake account deletion */
function resetSaveStep2(){openPanel('<h2>⚠️ تأیید نهایی</h2><div class="item">حذف قهرمان و پیشرفت <b>برگشت ندارد</b>. با زدن دکمه، حذف فوری انجام و صفحهٔ ساخت قهرمان باز می‌شود.</div><div class="row"><button class="btn gold" onclick="doResetSave()">🗑️ همین حالا حذف کن</button></div>'+closeBtn)} /* v1293 safe double confirm, minimal taps, immediate creation */
async function doResetSave(){
/* v1076 root: the escrow-safe delete lived only in the audit-fixes
   override, which REPLACED doResetSave and silently discarded the
   whole v299-v303+v517 drain chain wrapped around this function --
   in-flight cloud saves, mirror syncs, market/mail/boss writes and
   presence heartbeat were never drained or stopped before the
   delete, so a late write could land after it and resurrect rows
   for the deleted hero. The delete itself now lives here (SDK or
   direct with the same account's live session, local state cleared
   only after the server confirms) and every layer above only
   wraps it, so drains run first again. */
const uid517=window.__freshStartOwner517||(currentUser&&currentUser.id);
if(!uid517||!currentUser||currentUser.id!==uid517){window.__etranomFreshStart=false;return toast('حساب عوض شد؛ شروع تازه روی حساب تازه اجرا نشد.')} /* v517 fresh start only deletes confirming account */
openPanel('<h2>🗑️ در حال حذف فوری…</h2><div class="item">قهرمان و دادهٔ بازی حذف می‌شود؛ حساب ورود می‌ماند.</div>');
window.__etranomFreshStart=true;clearTimeout(saveT);clearTimeout(saveBackupT1050);saveBackupT1050=0;saveBackupRaw1050='';if(saveIdle1048&&window.cancelIdleCallback)cancelIdleCallback(saveIdle1048);saveIdle1048=0; /* v1066 pending local/backup flush cancelled before deletion, deleted hero cannot resurrect */
let clearPending1077=()=>{};
try{
clearTimeout(cloudSaveTimer);
let ses1076=typeof cachedSession1030==='function'?cachedSession1030():null;
if(ses1076&&ses1076.user&&ses1076.user.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
const live1076=ses=>!!(ses&&ses.access_token&&ses.user&&ses.user.id===uid517&&(!ses.expires_at||ses.expires_at*1000>Date.now()+5000));
if(!live1076(ses1076)&&window.__etranomRefresh1030){await window.__etranomRefresh1030();ses1076=typeof cachedSession1030==='function'?cachedSession1030():null;if(ses1076&&ses1076.user&&ses1076.user.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.')}
if(!currentUser||currentUser.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
/* v1077 root: a gateway timeout / lost body after the delete
   RPC may mean the server already committed the fresh start.
   Treating that ambiguous reply as a plain failure reopened
   saving and could resurrect the deleted hero. The delete is
   idempotent, so an ambiguous reply is reconciled read-only
   against the two core rows and retried calmly; a durable
   pending record keeps saves/taps blocked across a reload
   until the outcome is known. Only a definitive refusal (or
   core rows provably still present after the last retry)
   reopens saving with the hero kept. */
const msg1077=e=>String(e&&e.message||e||'');
const notSent1077=e=>/session|jwt|\b401\b|\b403\b|unauthorized|not authenticated/i.test(msg1077(e));
const ambiguous1077=e=>!notSent1077(e)&&/\b(429|500|502|503|504)\b|gateway|timeout|timed out|fetch|network|load failed|abort|response body incomplete|rate.?limit|too many|over_request/i.test(msg1077(e));
const wait1077=ms=>new Promise(r=>setTimeout(r,ms));
const pendingAt1077=Date.now();
const readCore1077=async()=>{
let profile1077=null,save1077=null;
const sesNow1077=typeof cachedSession1030==='function'?cachedSession1030():null;
if(typeof directRows1038==='function'&&live1076(sesNow1077)){
const rows1077=await Promise.all([directRows1038('player_profiles','user_id,display_name,hero_created_at,player_level,player_class',uid517),directRows1038('game_saves','user_id,updated_at',uid517)]);
profile1077=rows1077[0].data;save1077=rows1077[1].data;
}else if(supabase&&supabase.from){
const rows1077=await Promise.all([supabase.from('player_profiles').select('user_id,display_name,hero_created_at,player_level,player_class').eq('user_id',uid517).maybeSingle(),supabase.from('game_saves').select('user_id,updated_at').eq('user_id',uid517).maybeSingle()]);
if(rows1077[0].error)throw rows1077[0].error;
if(rows1077[1].error)throw rows1077[1].error;
profile1077=rows1077[0].data;save1077=rows1077[1].data;
}else throw new Error('session token missing');
return{profile1077,save1077}};
 /* v1079 root: v1078 identity (name/level/class) cannot tell a
   NEW hero from the deleted one when the player recreates the
   same name, same class at level 1 -- the retry loop then read
   'present' and deleted the new hero, and the boot guard saved
   the old hero over it. hero_created_at is stamped by the
   server at creation and never moves for one hero, so capture
   it BEFORE the delete: any different (or missing) stamp on
   the profile afterwards is a different hero, whatever the
   name/class/level and whatever either clock says. Capture is
   best-effort; if the busy server refuses the read, the v1078
   identity check still guards the retry. */
let heroCreated1079=(typeof S!=='undefined'&&S&&(!S.posUser||S.posUser===uid517)&&typeof S.heroCreatedAt==='string'&&isFinite(Date.parse(S.heroCreatedAt)))?new Date(Date.parse(S.heroCreatedAt)).toISOString():''; /* v1080 stamp persisted in the save: a busy-server capture read can no longer leave the retry blind to a same-identity new hero */
if(!heroCreated1079){try{const cap1079=await readCore1077();if(cap1079.profile1077&&cap1079.profile1077.hero_created_at)heroCreated1079=String(cap1079.profile1077.hero_created_at)}catch(e){}} /* v1293 fresh instant root: four serial stamp-capture retries delayed delete up to 6.5s; one parallel read only, identity guard still protects ambiguous retry */
if(!currentUser||currentUser.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
try{localStorage.setItem('etranom-fresh-start-pending-1077',JSON.stringify({uid:uid517,at:pendingAt1077,heroName:profileName,heroLevel:(typeof S!=='undefined'&&S?S.lv:0),heroClass:(typeof S!=='undefined'&&S?S.cls:''),heroCreatedAt:heroCreated1079}) /* v1078 identity + v1079 server creation stamp */)}catch(e){}
clearPending1077=()=>{try{const v1077=JSON.parse(localStorage.getItem('etranom-fresh-start-pending-1077')||'null');if(!v1077||(v1077.uid===uid517&&v1077.at===pendingAt1077))localStorage.removeItem('etranom-fresh-start-pending-1077')}catch(e){}};
const coreState1077=async()=>{
const {profile1077,save1077}=await readCore1077();
const created1077=profile1077&&profile1077.hero_created_at?Date.parse(profile1077.hero_created_at):0;
const stamp1079=heroCreated1079?Date.parse(heroCreated1079):0;
const replaced1079=!!profile1077&&!!stamp1079&&created1077!==stamp1079; /* v1079 different/missing server stamp = different hero */
const name1078=profile1077&&profile1077.display_name?String(profile1077.display_name).trim().toLowerCase():'';
const cls1078=profile1077&&typeof classIdFromValue==='function'?classIdFromValue(profile1077.player_class):'';
const lv1078=typeof S!=='undefined'&&S&&isFinite(S.lv)?S.lv:0,ownCls1078=typeof S!=='undefined'&&S?S.cls:'';
const newHero1078=!!profile1077&&((profileName&&name1078&&name1078!==String(profileName).trim().toLowerCase())||(lv1078&&isFinite(profile1077.player_level)&&profile1077.player_level<lv1078)||(cls1078&&ownCls1078&&cls1078!==ownCls1078));
if((!profile1077&&!save1077)||created1077>pendingAt1077+1000||newHero1078||replaced1079)return 'gone';
if(profile1077&&save1077)return 'present';
return 'unknown'; /* one core row only: never guess */
};
const deleteOnce1077=async()=>{
let sesNow1077=typeof cachedSession1030==='function'?cachedSession1030():null;
if(sesNow1077&&sesNow1077.user&&sesNow1077.user.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.');
if(!live1076(sesNow1077)&&window.__etranomRefresh1030){await window.__etranomRefresh1030();sesNow1077=typeof cachedSession1030==='function'?cachedSession1030():null;if(sesNow1077&&sesNow1077.user&&sesNow1077.user.id!==uid517)throw new Error('حساب عوض شد؛ شروع تازه اجرا نشد.')}
if(typeof directRpc1041==='function'&&live1076(sesNow1077)){await directRpc1041('etranom_fresh_start_v776',{})} /* v1293 direct same-origin delete first, no SDK wait */
else if(supabase){const {error}=await supabase.rpc('etranom_fresh_start_v776');if(error)throw error}
else throw new Error('اتصال سرور آماده نیست؛ چیزی پاک نشد.');
};
let landed1077=false,ambiguousSeen1077=false;
for(let attempt1077=0;attempt1077<3&&!landed1077;attempt1077++) /* auth1370 idempotent fresh retry max3 */{
if(!currentUser||currentUser.id!==uid517){const e1077=new Error('حساب عوض شد؛ نتیجه شروع تازه حساب قبلی نامشخص ماند.');e1077.accountChanged1077=true;e1077.ambiguous1077=ambiguousSeen1077;throw e1077}
try{await deleteOnce1077();landed1077=true}catch(e1077){
if(notSent1077(e1077)&&attempt1077<2&&window.__etranomRefresh1030&&await window.__etranomRefresh1030().catch(()=>false)){await wait1077(250);continue}
if(!ambiguous1077(e1077))throw e1077;
ambiguousSeen1077=true;
let state1077='unknown';
try{state1077=await coreState1077()}catch(readErr1077){if(notSent1077(readErr1077)&&window.__etranomRefresh1030)await window.__etranomRefresh1030().catch(()=>false)}
if(state1077==='gone'){landed1077=true;break}
if(state1077==='present'&&attempt1077===2)throw e1077; /* core rows provably remain: delete did not land */
if(attempt1077<2)await wait1077([0,250][attempt1077]); /* auth1370 no serial fresh waits */
}}
if(!landed1077){const e1077=new Error('پاسخ حذف از سرور نامشخص ماند.');e1077.unknown1077=true;throw e1077}
/* Server deletion landed for uid517. Publish cross-tab invalidation
   even if this tab switched account meanwhile, but never clear the
   new account's local hero or reload it away. */
try{localStorage.setItem('etranom-fresh-start-1073',JSON.stringify({uid:uid517,at:Date.now()}))}catch(e){}clearPending1077();if(profileHeroStamp1081.uid===uid517)profileHeroStamp1081={uid:'',stamp:''}; /* v1082 deleted hero stamp guard dies with the hero; a recreated hero never inherits it */ /* v1073 stale same-account tab must never save deleted hero back; v1077 pending outcome is now known */
if(!currentUser||currentUser.id!==uid517){window.__etranomFreshStart=false;return toast('حساب عوض شد؛ قهرمان حساب قبلی حذف شد و حساب تازه دست نخورد.')}
if(supabase&&presenceChannel)await supabase.removeChannel(presenceChannel).catch(()=>{});
try{localStorage.removeItem('etranom-ashcity-v118');localStorage.removeItem('etranom-ashcity-v118-backup1050');localStorage.removeItem('etranom-simple-v1');localStorage.removeItem('etranom-pending-claim-1044');localStorage.removeItem('etranom-pending-confirm-1062');for(let i1076=localStorage.length-1;i1076>=0;i1076--){const k1076=localStorage.key(i1076);if(k1076&&k1076.startsWith('etranom-pending-confirm-1064:'))localStorage.removeItem(k1076)}}catch(e){}
window.__instantPending1044=0;
heroExists=false;profileName='';profileLoadedName='';legacySave=null;cloudSaveRevision=null;S.heroCreated=0;S.heroName='';S.heroCreatedAt='';S.posUser=uid517;scene='city';curB=null;battle=null;authOpen=true;
closePanel();renderCreate();$('heroNameInput').value='';createSay('قهرمان قبلی حذف شد؛ حساب ورودت ماند. نژاد، بعد کلاس و سپس شخصی‌سازی را انتخاب کن.');$('createGate').classList.add('show');document.body.classList.remove('auth-checking','auth-pending');setTimeout(()=>{try{$('heroNameInput').focus()}catch(e){}},30); /* v1293 fresh instant root: full reload delayed creation; server-confirmed delete opens race->class->customization in place, save stays blocked until new hero lands */
}catch(e){
if(e&&e.unknown1077){window.__etranomFreshStart=true;
openPanel('<h2>⚠️ نتیجه حذف نامشخص است</h2><div class="item">پاسخ سرور نرسید و معلوم نیست قهرمان حذف شده یا نه؛ برای اینکه قهرمان حذف‌شده برنگردد، سیو و خرید بسته ماند. صفحه را دوباره باز کن تا نتیجه از سرور بررسی شود.</div>'+closeBtn);
return}
if(e&&e.accountChanged1077&&e.ambiguous1077){window.__etranomFreshStart=false;
openPanel('<h2>⚠️ نتیجه حذف نامشخص است</h2><div class="item">حساب عوض شد و نتیجه شروع تازه حساب قبلی معلوم نشد؛ حساب تازه دست نخورد. وقتی به حساب قبلی برگردی نتیجه بررسی می‌شود.</div>'+closeBtn);
return}
clearPending1077();window.__etranomFreshStart=false;
openPanel('<h2>⚠️ حذف انجام نشد</h2><div class="item">حذف انجام نشد؛ چیزی پاک نشد و حساب ورودت ماند. خطای دقیق: <b>'+escHtml(String((e&&e.message)||e||'نامشخص'))+'</b><br>دوباره «شروع تازه» را بزن؛ تأیید دوم لازم است.</div>'+closeBtn); /* v1286 fresh-start failure shows the exact error, never a silent/generic dead end */
try{setTimeout(()=>{try{if(typeof save==='function')save()}catch(_){}},0)}catch(_){} /* dirty progress blocked during attempt flushes after lease lifts */
}}
const keys={},keyPulse={},keyPulseSteps={};let joyVec={x:0,y:0},holdTarget=null,moveTarget=null;
let joyPulse1027={x:0,y:0},joyPulseSteps1027=0,joyDownAt1027=0,joyPulseUntil1126=0; /* v1027 short drag survives low FPS */
window.__keyCode1123=e=>e.code||({ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',' ':'Space',Shift:'ShiftLeft',w:'KeyW',a:'KeyA',s:'KeyS',d:'KeyD',e:'KeyE',W:'KeyW',A:'KeyA',S:'KeyS',D:'KeyD',E:'KeyE','ص':'KeyW','ش':'KeyA','س':'KeyS','ی':'KeyD'}[e.key]||''); /* v1196 live W unreliable: key-only events and Persian-layout letters never mapped to movement codes */ /* v1123 live v1122 arrows did not move the hero while WASD did: accept key-only arrow events too, same movement path */
window.__inputGate1393=function(){ /* v1393 keyboard1393 live v1392 ArrowLeft x6 no displacement while ground click walked: keydown gate returned BEFORE arming the pulse whenever panelOpen/authOpen was stale, and the v1392 self-heal ran only in frame() for panelOpen with display exactly 'none' -- a hidden panel (display ''/unset) or hidden auth gate with a live hero ate every tap at the listener, before any drain. Heal both stale gates at the listener and in frame, same rule. */
 if(panelOpen){const _pw=$('panelWrap');if(!_pw||_pw.style.display!=='flex'){panelOpen=false;document.body.classList.remove('panel-open')}}
 if(battle){const _pw2=$('panelWrap');if(!_pw2||_pw2.style.display!=='flex')battle=null} /* v1832 live v1831 click/A/arrow no move: stale battle flag with no battle panel ate every input at clickMove/keydown */
 if(authOpen&&heroExists){const _ag=$('authGate');if(_ag&&_ag.classList.contains('hidden'))authOpen=false}
 return panelOpen||authOpen};
addEventListener('keydown',_e1193=>{window.__inputGate1393();const _pd1193=_e1193.preventDefault.bind(_e1193);let e={code:window.__keyCode1123(_e1193),key:_e1193.key,target:_e1193.target,repeat:_e1193.repeat,preventDefault:_pd1193}; /* v1193 root: preventDefault closure called itself, Arrow/Space keydown recursed and movement died */const t=e.target,tag=t&&t.tagName;if((tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable))&&t.offsetParent!==null)return; /* v1393 keyboard1393 a hidden input keeping focus after login/panel close ate arrows; only a visible field owns typing */ /* v478 typing in chat/mail/market/auth/hero-name never moves the hero, eats Space/arrows, or fires interact */if((tag==='BUTTON'||tag==='A')&&(e.code==='Enter'||e.code==='Space'))return;if((tag==='BUTTON'||tag==='A')&&t.blur)t.blur(); /* v1832 focused HUD button never owns movement keys */ /* v480 focused button keeps native Enter/Space, no double interact */if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();if((e.code==='Escape'||e.code==='KeyM')&&!e.repeat&&!panelOpen&&!authOpen&&!battle){const _mini1811=document.getElementById('mini');if(_mini1811&&_mini1811.classList.contains('miniBig1583')){e.preventDefault();_mini1811.classList.remove('miniBig1583');if(window.__characters1583)window.__characters1583.minimapBig=false;if(typeof drawMini==='function')drawMini();return}if(e.code==='KeyM'&&_mini1811&&!S.miniClosed1247){e.preventDefault();_mini1811.classList.add('miniBig1583');if(window.__characters1583)window.__characters1583.minimapBig=true;if(typeof drawMini==='function'){drawMini();requestAnimationFrame(drawMini)}return}} /* v1811 big map Escape/M close, M opens; click toggle kept */if(panelOpen||authOpen||battle){if(e.code==='Escape'&&!e.repeat)closePanel();if(panelOpen&&(e.code==='PageDown'||e.code==='PageUp')){e.preventDefault();const pn=$('panel');pn.scrollTop+=(e.code==='PageDown'?1:-1)*pn.clientHeight*.85}return} /* v479 no movement queue behind panel/auth/battle: keys pressed there must not walk the hero after close/flee */keys[e.code]=true;keyPulse[e.code]=performance.now()+1250; /* v1851 ArrowDown tiny/unreliable at FPS3: tap pulse survives frame slicing, visible stride */ /* v1366 arrow-pulse1367 */ /* v1364 arrow-pulse1367 live v1363 ArrowUp no displacement at FPS3: bounded pulse survives low-FPS frame, held key walks */ /* v1332 bounded tap1332: 1600ms+34 steps at FPS59 shot hero huge north to Ren counter; short tap bounded, held key still walks */ /* v1235 live arrows/WASD no-move at FPS2-7: tap pulse is sim-step based below, wall clock only backstop */keyPulseSteps[e.code]=38; /* v1851 tap steps by sim time below */ /* v1366 arrow-pulse1367 steps */ /* v1364 arrow-pulse1367 steps */ /* v1332 bounded tap1332 steps */moveTarget=null;if(['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){window.__pendingEntrance1852=null;window.__pendingTalk1841=null} /* v1854 manual movement cancels a pending door/talk click, never auto-enters later */if((e.code==='KeyE'||e.code==='Enter')&&!e.repeat)interact(); /* v481 held E/Enter interacts once */if(e.code==='Escape'&&!e.repeat)closePanel()}); /* v318 panel paging */
addEventListener('keyup',e=>keys[window.__keyCode1123(e)]=false);
const armJoyPulse1027=()=>{const m=Math.hypot(joyVec.x,joyVec.y);if(performance.now()-joyDownAt1027<900&&m>.12){joyPulse1027={x:joyVec.x,y:joyVec.y};joyPulseSteps1027=30;joyPulseUntil1126=performance.now()+1600 /* v1560 pulse lives until sim consumes it, FPS1-7 frame cannot expire it */ /* v1520 live short drag over 320ms still moves hero/camera */ /* v1128 short drag step firmer */ /* v1126 pulse survives movement slicing */}}; /* v1028 short drag 16 sim steps, joystick not weak at FPS2-13, a held stick stops at once */
const clearInput=keepPulse1027=>{for(const k in keys)keys[k]=false;for(const k in keyPulseSteps)keyPulseSteps[k]=0;joyVec={x:0,y:0};joyId=null;holdTarget=null;if(!keepPulse1027)joyPulseSteps1027=0;const kb=$('joyKnob');if(kb){kb.style.left='50%';kb.style.top='50%';kb.style.transform='translate(-50%,-50%)'}};addEventListener('blur',()=>clearInput());document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()});addEventListener('pointerup',e=>{if(e.pointerId===joyId){armJoyPulse1027();clearInput(true)}else if(joyId===null){const _k1856=document.getElementById('joyKnob');if(_k1856){_k1856.style.left='50%';_k1856.style.top='50%';_k1856.style.transform='translate(-50%,-50%)'}}});addEventListener('pointercancel',e=>{if(e.pointerId===joyId)clearInput();else if(joyId===null){const _k1856=document.getElementById('joyKnob');if(_k1856){_k1856.style.left='50%';_k1856.style.top='50%';_k1856.style.transform='translate(-50%,-50%)'}}}); /* v1856 knob re-centre guard: release with a different pointer id never leaves the knob displaced while no joystick pointer is active */ /* v303 a stray pointer cancel must not erase a key tap */
window.__joyLight1605=()=>({joy:((joyVec.x||joyVec.y)?joyVec:(joyPulseSteps1027>0&&performance.now()<joyPulseUntil1126?joyPulse1027:joyVec)),joyPulse:!(joyVec.x||joyVec.y)&&joyPulseSteps1027>0&&performance.now()<joyPulseUntil1126}); /* v1605 city stick read without solidAt scans */
window.__movementReport=()=>({build:BUILD,scene,hero:[Math.round(hero.x),Math.round(hero.y)],vel:[Math.round(hero.vx),Math.round(hero.vy)],speed:Math.round(hero.speed||0),moving:!!hero.moving,joy:((joyVec.x||joyVec.y)?joyVec:(joyPulseSteps1027>0&&performance.now()<joyPulseUntil1126?joyPulse1027:joyVec)),joyPulse:!(joyVec.x||joyVec.y)&&joyPulseSteps1027>0&&performance.now()<joyPulseUntil1126,keys:Object.keys(keys).filter(k=>keys[k]),panelOpen,authOpen,entrance:!!entranceAnim,solid:solidAt(hero.x,hero.y),fountainSolid:solidAt(1024,1038),southSolid:solidAt(1024,1270)});
const joy=$('joy'),knob=$('joyKnob');let joyId=null;
joy.addEventListener('pointerdown',e=>{window.__joyAt1860=Date.now();moveTarget=null;window.__pendingEntrance1852=null;window.__pendingTalk1841=null; /* v1854 joystick cancels pending door/talk click */ /* v1179 touching joystick overrides click target at once, even inside dead zone */joyId=e.pointerId;joyDownAt1027=performance.now();joyPulseSteps1027=0;joyMove(e);try{joy.setPointerCapture(joyId)}catch(_){} /* v1832 live v1831 joystick edge press no drag sometimes no move: setPointerCapture threw on synthetic/inactive pointer before joyMove, vector never armed */});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e)});
const joyEnd=e=>{window.__joyAt1860=Date.now();knob.style.left='50%';knob.style.top='50%';knob.style.transform='translate(-50%,-50%)'; /* v1856 live v1855 knob stayed off-centre after release twice: pointer-id mismatch skipped the reset; knob always re-centres on any release/lost capture */ if(e.pointerId===joyId){armJoyPulse1027();joyId=null;joyVec={x:0,y:0}}};
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);joy.addEventListener('lostpointercapture',joyEnd);
function joyVector303(dx,dy){const m=Math.hypot(dx,dy);if(m<.035)return{x:0,y:0}; /* v1028 smaller dead zone */
if(m>1){dx/=m;dy/=m}
/* v1027 snap only on a strong push: a short diagonal drag
   keeps its true direction instead of jumping cardinal */
if(m>.45){if(Math.abs(dx)<Math.abs(dy)*.28)dx=0;else if(Math.abs(dy)<Math.abs(dx)*.28)dy=0}
const n=Math.hypot(dx,dy);if(n>0){const mag=Math.min(1,Math.pow(n,.72)) /* v1028 stronger small-drag response */;dx=dx/n*mag;dy=dy/n*mag}return{x:dx,y:dy}}
function joyMove(e){const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
const rad=Math.max(24,r.width*.39);
const rawX1027=(e.clientX-cx)/rad,rawY1027=(e.clientY-cy)/rad;
joyVec=joyVector303(rawX1027,rawY1027);
/* v1027 knob follows the raw finger, never the snapped vector:
   right drag = knob and hero right, down = down, no RTL flip */
const rawM1027=Math.hypot(rawX1027,rawY1027),rawK1027=rawM1027>1?1/rawM1027:1;
/* v1100 live v1099: knob escaped its gold ring (travel rad*.86
   plus knob radius exceeded the ring radius, leaving a dark
   empty ring); travel is now ring radius minus knob radius */
const travel1100=Math.max(6,r.width/2-(knob.offsetWidth||34)/2-3);
knob.style.left='calc(50% + '+(rawX1027*rawK1027*travel1100)+'px)';
knob.style.top='calc(50% + '+(rawY1027*rawK1027*travel1100)+'px)';
knob.style.transform='translate(-50%,-50%)'}
function clickMove1231(e,src1231){window.__inputGate1393();joyPulseSteps1027=0; /* v1860 live v1859 click east bridge/temple steps no move: stale joystick pulse fed dx/dy in moveHero and nulled the fresh click target; a ground click owns movement */if(panelOpen||authOpen||battle)return false; /* v1398 click1398 live v1397 ground clicks no displacement: click path never healed stale panel/auth gates like keyboard, frame drain erased target */
holdTarget={x:e.clientX,y:e.clientY}; /* v552 no click-move behind panel/auth/battle */
const cam=camera(),r1180=cv.getBoundingClientRect();
const _cx1833=cam.x+(e.clientX-r1180.left-r1180.width/2)/cam.z,_cy1833=cam.y+(e.clientY-r1180.top-r1180.height/2)/cam.z;moveTarget=freeTarget552(_cx1833,_cy1833);
try{if((scene==='city'||scene==='grainfield')&&typeof placeNpcs==='function'){let _bn1841=null,_bd1841=1e9;for(const _n1841 of placeNpcs()){if(!_n1841||_n1841.scene!==scene)continue; /* v1842 direct click Omid walks to talk side like Sena */const _d1841=Math.hypot((_cx1833-_n1841.x)/46,(_cy1833-(_n1841.y-54))/60);if(_d1841<_bd1841){_bd1841=_d1841;_bn1841=_n1841} /* v1851 empty temple plaza click no move: NPC talk override was a 95u circle, plaza clicks near Sena resolved to hero spot; body ellipse only, empty ground stays ground */}let _nearDoor1843=false,_doorB1852=null,_doorD1853=1e9;try{for(const _b1843 of placeBuildings()){const _dx1853=_cx1833-entranceX(_b1843),_dy1853=_cy1833-entranceY(_b1843);if(Math.abs(_dx1853)<130&&_dy1853>-170&&_dy1853<170 /* v1857 live v1856 ground click east/bridge re-entered clinic/opened Nara: door click rect was 400x470, plain ground near a building read as its door; visible door+steps only */ /* v1854 live v1853 temple/clinic door click no entry: visible door leaf top sits ~104u north of entranceY, old dy>-80 zone missed upper-door clicks */&&Math.hypot(_dx1853,_dy1853)<_doorD1853){_doorD1853=Math.hypot(_dx1853,_dy1853);_nearDoor1843=true;_doorB1852=_b1843}}}catch(_){} /* v1853 live v1852 temple door/steps click never reached door, Sena talk prompt persisted: door click zone is the visible door+steps+front rectangle south of the door point, not a 150u circle around it; nearest door wins */
 if(_doorB1852&&_cy1833-entranceY(_doorB1852)>60&&dist(hero.x,hero.y,entranceX(_doorB1852),entranceY(_doorB1852))<240)_doorB1852=null; /* v1861 live v1860 guardhouse loop: exit landing hero clicking west path/NW road south ground inside the door rect set pending entrance and re-entered at once; south ground beside the door is a ground click, door leaf/approach from afar still enters */
 if(_doorB1852&&_bn1841&&_bd1841<1&&_bn1841.b&&_bn1841.b.id!==_doorB1852.id&&!(Math.abs(_cx1833-entranceX(_doorB1852))<60&&_cy1833-entranceY(_doorB1852)>-120&&_cy1833-entranceY(_doorB1852)<60))_doorB1852=null; /* v1859 live v1858 click Sena/temple steps/clinic roof/south path auto-entered guardhouse: a clicked NPC body inside a foreign door rect read as that door; body talk wins outside the door-leaf core */
 if(_doorB1852){moveTarget=clearExitSpot(_doorB1852);window.__pendingTalk1841=null;window.__pendingEntrance1852=_doorB1852.id;window.__pendingLand1857={x:moveTarget.x,y:moveTarget.y};window.__pendingAt1854=Date.now()} /* v1852 live v1851 click temple/clinic/market/guild/house door stopped/deviated/no entry prompt: door click walks to the exact clear front-door landing inside the entrance zone, never the click point on steps/roof edge */ if(_bn1841&&_bd1841<1&&!_nearDoor1843){moveTarget=dist(hero.x,hero.y,_bn1841.x,_bn1841.y)<170?{x:hero.x,y:hero.y}:freeTarget552(_bn1841.x,_bn1841.y+80);window.__pendingTalk1841=_bn1841.b&&_bn1841.b.id;window.__pendingEntrance1852=null;window.__pendingAt1854=Date.now()}else if(!_doorB1852){window.__pendingTalk1841=null;window.__pendingEntrance1852=null} /* v1853 ground/NPC click clears the other pending target, stale Sena talk never outlives a door/ground click */ /* v1843 guild door click went to Toren/Kai and Kai click overshot past him: door clicks stay door/ground, talk target is the near south side, already-near hero stops for the talk button */}}catch(e){} /* v1841 direct click Sena no dialogue/path: click body walks to talk side south, talk button near */if(moveTarget&&dist(moveTarget.x,moveTarget.y,hero.x,hero.y)<28&&dist(_cx1833,_cy1833,hero.x,hero.y)>70 /* v1851 click resolved to hero spot within 140u read as no-move; nearest free edge toward click from 70u */){let _bb1833=null,_bs1833=1e18;for(let r=48;r<=520;r+=24)for(let a=0;a<24;a++){const qx=_cx1833+Math.cos(a*Math.PI/12)*r,qy=_cy1833+Math.sin(a*Math.PI/12)*r;if(window.__solidFoot1396(qx,qy))continue;const sc=dist(qx,qy,_cx1833,_cy1833)+dist(qx,qy,hero.x,hero.y)*.35;if(sc<_bs1833){_bs1833=sc;_bb1833={x:qx,y:qy}}}if(_bb1833)moveTarget=_bb1833} /* v1833 click far/behind NPC resolved to hero spot = no move; fallback nearest free edge toward click */if(moveTarget&&window.__solidFoot1396(moveTarget.x,moveTarget.y)){let _bf1858=null,_bs1858=1e18;for(let r=16;r<=420;r+=16)for(let a=0;a<24;a++){const qx=moveTarget.x+Math.cos(a*Math.PI/12)*r,qy=moveTarget.y+Math.sin(a*Math.PI/12)*r;if(window.__solidFoot1396(qx,qy))continue;const sc=dist(qx,qy,moveTarget.x,moveTarget.y)+dist(qx,qy,hero.x,hero.y)*.3;if(sc<_bs1858){_bs1858=sc;_bf1858={x:qx,y:qy}}}if(_bf1858)moveTarget=_bf1858} /* v1858 live v1857 click east into stream beside water + bridge end water edge + click temple from water no move: a resolved target still footprint-solid (bridge snap end/talk side/door landing in water) wedged A* at the bank; target resolves to nearest truly free ground on the hero side */
if(moveTarget&&scene==='city'){const _opp1855=(hero.x<2700&&moveTarget.x>2700)||(hero.x>2700&&moveTarget.x<2700); /* v1856 live v1855 temple door/steps click no move/entry: temple landing x2887 missed the >2900 east-bank threshold and routed straight into the ditch; river centre x2700 is the bank line */if(_opp1855){const _b1855=[[2760,1050],[2805,1560]].sort((a,b)=>(Math.hypot(a[0]-hero.x,a[1]-hero.y)+Math.hypot(a[0]-moveTarget.x,a[1]-moveTarget.y))-(Math.hypot(b[0]-hero.x,b[1]-hero.y)+Math.hypot(b[0]-moveTarget.x,b[1]-moveTarget.y)))[0];moveTarget={x:_b1855[0],y:_b1855[1],_next1855:moveTarget}}} /* v1855 live v1854 click temple/clinic door crossed ditch/waterfall not bridge and wedged: opposite-bank city click routes via a bridge deck centre first, then the real target/door landing */
if(moveTarget)moveTarget._at1510=Date.now(); /* v1510 click timestamp: interior-entry poll must not clear a fresh click */
window.__lastClick1231={src:src1231,x:e.clientX,y:e.clientY,tx:moveTarget&&moveTarget.x,ty:moveTarget&&moveTarget.y,heroX:hero.x,heroY:hero.y,scene}; /* v1231 live v1230 click ground no move, joystick works: click target recorded for live diagnosis */
return true}
cv.addEventListener('pointerdown',e=>clickMove1231(e,'canvas')); /* v1180 click from canvas rect, not window origin */
document.addEventListener('pointerdown',e=>{ /* v1231 a non-interactive overlay (plate layer, pill, badge, toast) must never swallow a ground click */
const t=e.target;if(t===cv||!t||t===document.body||t===document.documentElement)return;
if(t.closest&&t.closest('button,input,textarea,select,a,#joy,#mini,#panelWrap,#authGate,#createGate'))return; /* v1235 live click no-move: HUD labels/quest track are non-interactive overlays, ground click passes */
clickMove1231(e,'overlay:'+(t.id||t.tagName))});
cv.addEventListener('pointermove',e=>{if(holdTarget&&!panelOpen&&!authOpen){holdTarget={x:e.clientX,y:e.clientY};const _now1512=performance.now();if(_now1512-(window.__holdMove1512||0)<90)return;window.__holdMove1512=_now1512; /* v1512 hold-drag resolution throttled: unthrottled pointermove ran up to 12 A* reachability searches + ~1150 footprint probes per event */
const cam=camera(),r1180=cv.getBoundingClientRect();moveTarget=freeTarget552(cam.x+(e.clientX-r1180.left-r1180.width/2)/cam.z,cam.y+(e.clientY-r1180.top-r1180.height/2)/cam.z,true);if(moveTarget)moveTarget._at1510=Date.now()}});
addEventListener('pointerup',()=>holdTarget=null);addEventListener('pointercancel',()=>holdTarget=null); /* v1041 cancelled touch never leaves click routing in hold mode */
function freeTarget552(px,py,light1512){if(scene==='city'){for(const _br1834 of[[2760,1050,2490,3030],[2805,1560,2550,3075]] /* v1837 small bridge click west end no move: snap joins road ends */ /* v1835 north deck centre py560*K=1050, was 1106 on front arch */)if(px>_br1834[2]&&px<_br1834[3]&&Math.abs(py-_br1834[1])<170)return{x:Math.max(_br1834[2]+40,Math.min(_br1834[3]-40,px)),y:_br1834[1]}} /* v1834 live v1833 click bridge deck/arch no move: click on visible deck/arch snaps to deck centre line, A* crosses */ if(scene==='city')for(const _g1837 of GATES)if(dist(px,py,_g1837.x,_g1837.y)<300&&window.__solidFoot1396(px,py))return{x:_g1837.x,y:_g1837.y}; /* v1837 click west wall/gate no move: wall click resolves to gate opening, never hero spot */
 if(!window.__solidFoot1396(px,py))return{x:px,y:py}; /* v1510 footprint-free point is the destination itself (was centre-only: a click beside a stall/prop edge kept a footprint-solid target and click-walk wedged at the edge, live v1509 market) */ /* v1508 a free street point beside a building is the destination itself; the old rect test retargeted guild/pvp fronts to inn/ench entrances */ /* v716 click on a building body/roof goes to its measured entrance front, never inside/behind it */
for(const b of placeBuildings()){const bw=b.w||460;if(px>b.x-bw/2&&px<b.x+bw/2&&py>b.y-440&&py<b.y+90){ /* v1833 click far/behind NPC on roof top resolved to door front, never no-move */const ex=entranceX(b),ey=entranceY(b);return clearExitSpot(b) /* v1828 click on building lands clear front door, never behind barrels/fire */}}
/* v1510 click inside/near a solid prop/stall resolves to the nearest
   footprint-free edge point on the hero side, searching deep enough
   for a whole stall (was r<=360 first-angle: deep clicks returned the
   hero's own spot = no movement, or a far-side edge). */
let _first1510=null,_tests1510=0;
for(let r=16;r<=760;r+=16){const _cands1510=[];
for(let a=0;a<24;a++){const qx=px+Math.cos(a*Math.PI/12)*r,qy=py+Math.sin(a*Math.PI/12)*r;
if(!window.__solidFoot1396(qx,qy))_cands1510.push({x:qx,y:qy,d:dist(qx,qy,hero.x,hero.y)+(scene==='in'?Math.max(0,py-qy)*1.2-Math.max(0,qy-py)*1.2:0)})} /* v1818 live v1817: click on ingot pile landed behind/north of it; interior click on a solid resolves to its front/south reachable edge, never the far side */
_cands1510.sort((a,b)=>a.d-b.d);
for(const _c1510 of _cands1510){
 if(!_first1510)_first1510=_c1510;
 /* v1510 nearest edge can be a sealed pocket (far side of a stall
    between two others): verify A* reachability from the hero and
    keep searching outward for a reachable edge instead of wedging */
 if(scene==='outside'||scene==='bossroom'||!window.__path1508||_tests1510>=(light1512?2:12)) /* v1512 drag resolves with at most 2 reachability searches; full 12 only on pointerdown */
   return{x:_c1510.x,y:_c1510.y};
 _tests1510++;
 try{if(window.__path1508(_c1510.x,_c1510.y,scene==='in'?12:16,scene==='in'?0:14))return{x:_c1510.x,y:_c1510.y}} /* v1817 click on armour base/gap: clearance-14 verification rejected reachable edge points, click produced no movement */catch(e){return{x:_c1510.x,y:_c1510.y}}
}}
return _first1510?{x:_first1510.x,y:_first1510.y}:{x:hero.x,y:hero.y}} /* v552 click into fountain/wall retargets nearest free ground */
function insideWall(px,py){let inside=false;
for(let i=0,j=WALL_POLY.length-1;i<WALL_POLY.length;j=i++){const xi=WALL_POLY[i][0],yi=WALL_POLY[i][1],xj=WALL_POLY[j][0],yj=WALL_POLY[j][1];
if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))inside=!inside}
if(!inside)return false;
for(let i=0,j=WALL_POLY.length-1;i<WALL_POLY.length;j=i++){const xi=WALL_POLY[i][0],yi=WALL_POLY[i][1],xj=WALL_POLY[j][0],yj=WALL_POLY[j][1];
const ex=xi-xj,ey=yi-yj,L2=ex*ex+ey*ey;let t=L2?((px-xj)*ex+(py-yj)*ey)/L2:0;t=clamp(t,0,1);
if(dist(px,py,xj+ex*t,yj+ey*t)<62)return false}
return true}
function solidAt(px,py){const r=15;
if(scene==='in'){const z=indoorSize();if(px<70||px>z.w-70||py<300||py>1690)return true;
if(py>1600&&Math.abs(px-(z.exitX||z.cx))>70)return true; /* v1243 own exit corridor */
if(px>z.cx-404&&px<z.cx+404&&py>1010&&py<1135)return true;
if(dist(px,py,z.keeper[0],z.keeper[1])<68)return true;
if(z.guest&&dist(px,py,z.guest[0],z.guest[1])<68)return true; /* v1342 guest collision: hero overlapped keeper live, guest (Darya) had no collision at all; same sprite-width radius, no walk-through overlap */ /* v1341 live v1340 hero overlapped Ren head: keeper collision radius matches sprite width, no walk-through overlap */
return false}
if(scene==='outside')return px<120||px>20360||py<120||py>19880;
const _si=sceneInfo();if(_si){if(px<110||px>1938||py<110||py>1917)return true;if(dist(px,py,1024,1013)<125)return true;
if(_si.kind==='hub'){for(const g of ZONE_GATES)if(dist(px,py,g[0],g[1])<62)return true;
if(dist(px,py,1024,1780)<62)return true}
else{if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
for(let mi=0;mi<mobCount(_si.zi);mi++){if(defeatedMobs[_si.r+'-'+_si.zi+'-'+mi]>Date.now())continue;
if(dist(px,py,MOB_POINTS[mi][0],MOB_POINTS[mi][1])<56)return true}}
return false}
if(scene==='sky')return px<110||px>1938||py<110||py>1917; /* v1233 island solids in sky module */
if(scene!=='city'){const st=SETTLEMENTS[scene];if(px<110||px>1938||py<110||py>1917)return true;
for(const b of placeBuildings()){const f=b.fp;if(px>f[0]-r&&px<f[1]+r&&py>f[2]&&py<b.y-6)return true}
if(dist(px,py,st.gate[0],st.gate[1])<52)return true;
for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<26 /* v1533 NPC body collision unified */)return true;
if(dist(px,py,st.center[0],st.center[1])<st.center[2]+r)return true;
const _ss=SETTLEMENT_SOLIDS[scene];if(_ss){for(const c of _ss.c)if(dist(px,py,c[0],c[1])<c[2]+r)return true;
for(const q of _ss.r)if(px>q[0]-r&&px<q[2]+r&&py>q[1]-r&&py<q[3]+r)return true}return false}
if(!insideWall(px,py))return true;
for(const b of B){const f=b.fp;if(px>f[0]-r&&px<f[1]+r&&py>f[2]&&py<b.y-6)return true}
if(((px-FOUNTAIN.x)/178)**2+((py-(FOUNTAIN.y+62))/152)**2<1)return true; /* v261 visual basin */
for(const g of GATES)if(dist(px,py,g.x,g.y)<48)return true;
for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<26 /* v1533 NPC body collision unified */)return true;
return false}
function face1124(oldFace,dx,dy){const ax=Math.abs(dx),ay=Math.abs(dy);
if(ax>=.4&&ax>=ay)return dx>0?'e':'w'; /* v1859 west/east click face: horizontal-dominant input reads side, never camera/back */
if(ay>=.35&&ay>=ax*.62)return dy>0?'s':'n'; /* v1125 joystick north diagonal keeps back */
if(ax>=.45&&ax>ay*1.6)return dx>0?'e':'w';
return oldFace||'s'}
window.__depen1393=function(px,py,dx,dy,solidFn){ /* v1815 live v1814: hero crossed ingot/crystal onto furnace + weapon rack. Root same as city v1708/v1731, never fixed non-city: depen fired on a mere footprint-probe touch (centre free) and score r-56*alignment teleported him up to 96u across the body (simulated ingot-east push-west: 960,470 -> 923,559), and the search cost thousands of probes per sim step while pushing (FPS). Now every scene: centre free = no depen, he just stops/slides at the visible body; centre truly inside = one small 5u step toward the nearest exit (bonus 10), repeated per frame, never a jump across a body. */
 if(!solidAt(px,py))return null;
 let best=null,bs=1e18;const m=Math.hypot(dx,dy),ux=m?dx/m:0,uy=m?dy/m:0;
 for(let r=8;r<=96;r+=8)for(let a=0;a<16;a++){
  const ex=px+Math.cos(a*Math.PI/8)*r,ey=py+Math.sin(a*Math.PI/8)*r;
  if(solidFn(ex,ey))continue;
  const score=r-(m?10*((ex-px)*ux+(ey-py)*uy)/r:0)+(ey>py?0:2);
  if(score<bs){bs=score;best=[ex,ey]}}
 if(!best)return null;
 const d=Math.hypot(best[0]-px,best[1]-py)||1,st=Math.min(5,d);
 return [px+(best[0]-px)/d*st,py+(best[1]-py)/d*st]};
window.__solidFoot1396=function(px,py){if(scene==='city'||scene==='grainfield'||scene==='rootwood'||scene==='ironhollow'||scene==='r1'||scene==='r2'||/^[rz][12](?:_[1-5])?$/.test(scene)||scene==='bossroom')return solidAt(px,py)||solidAt(px-6,py) /* v1768 r1 main field narrow feet, path free except real bases */||solidAt(px+6,py)||solidAt(px,py-3)||solidAt(px,py+3); /* v1732 narrower feet, no jump-back wedge */ /* v1730 lag+roads root: movement/grid use const solidFoot1396 captured here, native window override never reached it; old +-24/+-18 probes sealed temple/bridge/east+west gate channels and cost 9 solidAt per probe */ return (window.__cityBody993&&window.__cityBody993(px,py))||solidAt(px,py)|| /* v1510 footprint truth includes the swept-movement building body (entrance notch kept inside cityBody993) */solidAt(px-24,py)||solidAt(px+24,py)||solidAt(px,py-12)||solidAt(px,py+12)||solidAt(px-18,py-9)||solidAt(px+18,py-9)||solidAt(px-18,py+9)||solidAt(px+18,py+9) /* v1508 footprint = feet/ring width (44px ring): the v1471 68px probes sealed Ash City streets and wedged click-walk on every building corner; body still stops at visible bodies */}; /* v1398 collision1398 live v1397 hero on planter/pillar/arch/sack/crate/counter/wall: probes narrower than feet+ring */ /* v1396 collision1396 live v1395 ring floated on gate/crate/planter and hero stuck on pillar: centre-only probes let the 44px ring/feet enter visible bodies; hero footprint probes feet width/depth, depenetration exits the whole footprint */
const solidFoot1396=window.__solidFoot1396;
window.__path1508=function(tx,ty,stepIn,inflateIn){ /* v1508 click routing root: sampled tangent routing oscillated south of the fountain forever and never reached north Ash City/guild/north gate (disposable proof 20s, dist 701); grid A* over the same footprint collision finds the real channels around fountain/buildings/props. Bounded scenes only; outside keeps sampled routing. */
 if(scene==='outside'||scene==='bossroom')return null;
 let x0=80,y0=80,x1=1968,y1=1968;if(scene==='city'){x0=40;y0=40;x1=3560;y1=2660} /* v1808 click path grid full 3600x2700 city, old bounds cut east routes and sampled routing crossed obstacles */if(scene==='grainfield'||scene==='rootwood'||scene==='ironhollow'){x0=40;y0=40;x1=2510;y1=1873}if(scene==='r1'||scene==='r2'||/^[rz][12](?:_[1-5])?$/.test(scene)){x0=40;y0=40;x1=3560;y1=1985} /* v1768 r1 main field world 3600x2025, old 1968 bound cut east paths */ /* v1765 settlement world 2550x1913, old 1968 bound cut east paths */ /* v1726 city world is 2560x1920: old 1968 bound cut click routes to east buildings/gate (guard door x2220, east gate x2397) */
 if(scene==='in'){const z=indoorSize();x0=64;y0=292;x1=z.w-64;y1=1696}
 const step=stepIn||16,nx=Math.floor((x1-x0)/step)+1,ny=Math.floor((y1-y0)/step)+1;
 if(nx*ny>((scene==='city')?70000: /* v1841 click ground/Sena/guild no path: city step12 grid 64386 cells exceeded 42000 cap, A* returned null in narrow channels */(scene==='r1'||scene==='r2'||/^[rz][12](?:_[1-5])?$/.test(scene))?30000:26000))return null;
 const _gk1508=scene+'|'+(scene==='in'&&typeof curB!=='undefined'&&curB?curB.id:'')+'|'+step+'|'+x0+'|'+y0; /* v1510 grid key includes the interior: scene 'in' shared one cached grid across all buildings, guard/temple clicks routed on the market grid and cleared instantly in disposable proof */
 window.__grid1508=window.__grid1508||{};
 let _dist1508;
 const _gc1508=window.__grid1508[_gk1508];if(_gc1508&&(scene==='in'||scene==='city'||performance.now()-_gc1508.at<30000) /* v1828 city collision is static (NPCs excluded from native solidAt): grid never expires, 30s rebuild after indoor stay was click/exit worst-FPS spike; v1817 interior same */)_dist1508=_gc1508.dist; /* v1508 one cached distance grid per scene (8s): every clearance is a threshold on it, so watchdog repaths never rebuild; NPC drift inside the TTL is handled by body collision + repath */
 else{const _solid1508=new Uint8Array(nx*ny);_dist1508=new Float32Array(nx*ny);if(scene==='in')window.__gridStatic1817=true;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;_solid1508[k]=(()=>{const _cx1510=x0+i*step,_cy1510=y0+j*step;return solidFoot1396(_cx1510,_cy1510)?1:0 /* v1726 grid uses real city footprint probes +-9/+-5, old +-24/+-12 sealed roads/channels */})() /* v1510 grid cells are footprint-free centres (was centre-only: low-clearance waypoints sat 18px from a stall, inside the footprint, and click-walk wedged on the corner); clearance below is only extra margin beyond the footprint */;_dist1508[k]=_solid1508[k]?0:1e9}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;if(!_dist1508[k])continue;
   if(i>0)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k-1]+1);
   if(j>0)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k-nx]+1);
   if(i>0&&j>0)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k-nx-1]+1.414);
   if(i<nx-1&&j>0)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k-nx+1]+1.414)}
  for(let j=ny-1;j>=0;j--)for(let i=nx-1;i>=0;i--){const k=j*nx+i;if(!_dist1508[k])continue;
   if(i<nx-1)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k+1]+1);
   if(j<ny-1)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k+nx]+1);
   if(i<nx-1&&j<ny-1)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k+nx+1]+1.414);
   if(i>0&&j<ny-1)_dist1508[k]=Math.min(_dist1508[k],_dist1508[k+nx-1]+1.414)} /* v1508 chamfer distance transform: clearance grids used to probe solidAt 5x per cell per clearance (130-220ms hitch per repath in disposable proof); one centre grid + distance thresholds routes mid-street at every clearance */
  window.__gridStatic1817=false;window.__grid1508[_gk1508]={at:performance.now(),dist:_dist1508};for(const _k1508 in window.__grid1508)if(!_k1508.startsWith('in|')&&!_k1508.startsWith('city|')&&performance.now()-window.__grid1508[_k1508].at>=30000)delete window.__grid1508[_k1508]} /* v1508 per-key cache: step16/step12 grids must not evict each other on every repath */
 const _inf1508=(inflateIn||0)/step; /* v1510 clearance = extra margin beyond footprint cells; the earlier min-24+step clamp demanded 40px from every solid cell centre and sealed the market landing pocket (flowerpot/Darya gap 57px, Ren ring) so A* was null to everywhere and click-north cleared in 2s in disposable proof */
 const solid=k=>_dist1508[k]<=_inf1508;
 const cell=(px,py)=>[Math.max(0,Math.min(nx-1,Math.round((px-x0)/step))),Math.max(0,Math.min(ny-1,Math.round((py-y0)/step)))];
 const freeNear=(px,py)=>{const[ci,cj]=cell(px,py);for(let r=0;r<44;r++) /* v1510 goal/start deep inside a stall or wedged pocket: r<14 cells (168px) returned null path and sampled routing wedged; nearest open cell now searched to ~528px */for(let j=cj-r;j<=cj+r;j++)for(let i=ci-r;i<=ci+r;i++){if(i<0||j<0||i>=nx||j>=ny)continue;if(Math.max(Math.abs(i-ci),Math.abs(j-cj))!==r)continue;if(!solid(j*nx+i))return[i,j]}return null};
 const start=freeNear(hero.x,hero.y),goal=freeNear(tx,ty);
 if(!start||!goal)return null;
 const si=start[1]*nx+start[0],gi=goal[1]*nx+goal[0];
 const gS=new Float32Array(nx*ny).fill(1e18),from=new Int32Array(nx*ny).fill(-1),closed=new Uint8Array(nx*ny);
 const heap=[[0,si]];gS[si]=0;
 const heur=k=>{const i=k%nx,j=(k/nx)|0;return Math.hypot(i-goal[0],j-goal[1])};
 const hpush1508=v=>{heap.push(v);let c=heap.length-1;while(c>0){const par=(c-1)>>1;if(heap[par][0]<=heap[c][0])break;const t=heap[par];heap[par]=heap[c];heap[c]=t;c=par}};
 const hpop1508=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let c=0;for(;;){let m=c;const l=c*2+1,r=l+1;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===c)break;const t=heap[m];heap[m]=heap[c];heap[c]=t;c=m}}return top}; /* v1508 binary heap: linear-scan open list was quadratic on city-wide searches */
 while(heap.length){
  const[,k]=hpop1508();
  if(closed[k])continue;closed[k]=1;
  if(k===gi)break;
  const i=k%nx,j=(k/nx)|0;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){
   if(!di&&!dj)continue;const a=i+di,b=j+dj;
   if(a<0||b<0||a>=nx||b>=ny)continue;const kk=b*nx+a;
   if(solid(kk)||closed[kk])continue;
   if(di&&dj&&solid(j*nx+a)&&solid(b*nx+i))continue; /* no diagonal through a sealed corner */
   const ng=gS[k]+(di&&dj?1.414:1);
   if(ng<gS[kk]){gS[kk]=ng;from[kk]=k;hpush1508([ng+heur(kk),kk])}}}
 if(!closed[gi]&&gi!==si)return null;
 const pts=[];let k=gi;
 while(k!==-1){pts.push([x0+(k%nx)*step,y0+(((k/nx)|0))*step]);if(k===si)break;k=from[k]}
 pts.reverse();
 /* line-of-sight smoothing against the same footprint */
 const los=(ax,ay,bx,by)=>{const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/12));for(let q=1;q<n;q++)if(solidFoot1396(ax+(bx-ax)*q/n,ay+(by-ay)*q/n))return false;return true}; /* v1508 smoothing respects the body: centre-only LOS cut the fountain corner and wedged the hero at 1197,920 */
 const out=[];let ax=hero.x,ay=hero.y,idx=0;
 while(idx<pts.length){let far=idx;for(let q=Math.min(pts.length-1,idx+5);q>idx;q--)if(los(ax,ay,pts[q][0],pts[q][1])){far=q;break} /* v1508 dense waypoints: long smoothed legs cut building corners the body cannot pass */
  out.push({x:pts[far][0],y:pts[far][1]});ax=pts[far][0];ay=pts[far][1];idx=far+1}
 if(!solidFoot1396(tx,ty))out.push({x:tx,y:ty}); /* v1510 final leg only to a footprint-free target, else end at the goal cell edge */
 return out};
function moveHero(dt){let dx=joyVec.x,dy=joyVec.y;if(!dx&&!dy&&joyPulseSteps1027>0&&performance.now()<joyPulseUntil1126){dx=joyPulse1027.x;dy=joyPulse1027.y;joyPulseSteps1027--} /* v1560 step-consumed pulse */ /* v1027 short drag steps */ if(dx||dy)moveTarget=null;
const kd=c=>keys[c]||(keyPulseSteps[c]||0)>0||performance.now()<(keyPulse[c]||0); /* v1235 sim-step tap pulse */
for(const _kc1235 of['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])if((keyPulseSteps[_kc1235]||0)>0)keyPulseSteps[_kc1235]-=Math.max(.34,dt*60); /* v1851 pulse steps died per substep at low FPS, ArrowDown moved a few px; sim-time consumption */
 /* v1126 live v1125 short Arrow/W tap never moved: pulse steps
    were consumed per simulation substep, and outside movement
    slices up to 12x with 4 collision substeps each, so a 34-step
    tap died inside the first frame. Tap is wall-clock now. */
if(kd('KeyA')||kd('ArrowLeft'))dx-=1;if(kd('KeyD')||kd('ArrowRight'))dx+=1;
if(kd('KeyW')||kd('ArrowUp'))dy-=1;if(kd('KeyS')||kd('ArrowDown'))dy+=1;if(dy<0&&!dx&&scene==='in'&&solidFoot1396(hero.x,hero.y-56)){const _slide1367=hero.x>704?-.75:.75;if(!solidFoot1396(hero.x+_slide1367*56,hero.y-40))dx=_slide1367} /* v1366 arrow-slide1367 live v1365 ArrowUp no displacement/stride from right edge: north blocked by crate margin slides toward aisle, pulse steps become visible stride */
let arrive=1;
if(!dx&&!dy&&moveTarget&&moveTarget._next1855&&(dist(hero.x,hero.y,moveTarget.x,moveTarget.y)<72||(hero.stuckT||0)>.4))moveTarget=moveTarget._next1855; /* v1859 live v1858 click bridge centre stopped at west end, crossing never continued: deck-centre arrival radius 46 missed at low FPS stride, stuck on deck also continues to real target */ if(!dx&&!dy&&moveTarget&&!moveTarget._next1855&&scene==='city'&&(hero.stuckT||0)>.6 /* v1858 live v1857 click east/temple half-completed into stream: wedged re-route read a bare stuckT global that never exists, so the bridge re-route never fired */&&((hero.x<2700&&moveTarget.x>2700)||(hero.x>2700&&moveTarget.x<2700))){const _bd1856=Math.abs(hero.y-1050)<Math.abs(hero.y-1560)?[2760,1050]:[2805,1560];moveTarget={x:_bd1856[0],y:_bd1856[1],_next1855:moveTarget};hero.stuckT=0} /* v1859 bare stuckT assignment left hero.stuckT wedged, bridge re-route refired every scan */ /* v1856 click wedged at ditch/waterfall with target across the river: re-route via nearest bridge deck centre instead of pressing the bank forever */ /* v1855 bridge deck reached: continue to the real click/door target on the far bank */
if(!dx&&!dy&&moveTarget){const d=dist(hero.x,hero.y,moveTarget.x,moveTarget.y);
if(d>6&&d<24&&!moveTarget.final&&moveTarget._p1508 /* v1858 live v1857 click stopped short of destination: final-waypoint edge arrival at 56u abandoned the last stretch; arrival only truly at the edge */&&moveTarget._pi1508>=moveTarget._p1508.length-1){moveTarget=null;hero.stuckT=0} /* v1508 final waypoint beside an NPC/stall body: its edge is arrival */
else if(d>6&&d<20&&!moveTarget.final&&hero.stuckT>.6) /* v1858 click short-stop: stuck edge arrival 44u -> 20u, A* repath owns the rest */{moveTarget=null;hero.stuckT=0} /* v1508 click target beside an NPC/stall body: standing at its edge is arrival, not a 30s wedge */
else if(d>6){let _wp1508=null; /* v1508 follow A* waypoints; recompute on new target cell or when wedged */
 const _pk1508=scene+'|'+(scene==='in'&&curB?curB.id:'')+'|'+Math.round(moveTarget.x/48)+'|'+Math.round(moveTarget.y/48); /* v1510 path key per interior too */
 if(!moveTarget._p1508||moveTarget._pk1508!==_pk1508||(hero.stuckT>.6&&performance.now()-(moveTarget._pat1508||0)>1500)){
  if(performance.now()-(moveTarget._pat1508||0)>400){ /* v1512 null-path computation itself is time-gated: !path bypassed the 400ms gate, so an unreachable click recomputed 4 A* searches every movement substep (up to 24/frame) and froze/blacked the phone */
   try{const _seq1508=scene==='in'?[0,14,22,30]:[14,0,22,30] /* v1851 temple plaza click no path: clearance-30 first sealed plaza channels, exact channel second */ /* v1817 live v1816: clearance-first A* sealed the direct furnace-anvil gap and routed south around anvil; interior exact channel first, city clearance kept */,_off1508=moveTarget._try1508||0;moveTarget._p1508=null;
   for(let _q1508=0;_q1508<4&&!moveTarget._p1508;_q1508++){const _inf1508=_seq1508[(_off1508+_q1508)%4];moveTarget._p1508=window.__path1508(moveTarget.x,moveTarget.y,_inf1508?16:12,_inf1508)}
   if(!moveTarget._p1508&&scene!=='outside'&&scene!=='bossroom'){ /* v1510 target in a sealed pocket (click resolved to the far edge of a stall): A* null at every clearance on a rebuilt grid means unreachable — stop instead of sampled-routing into the stall forever (25s wedge in proof); next click works at once */
    if(performance.now()-(moveTarget._failAt1510||0)>400){ /* v1510 time-gated: path recomputes every frame while null, per-frame counting cleared valid clicks in ~100ms */
     moveTarget._failAt1510=performance.now();
     moveTarget._fail1510=(moveTarget._fail1510||0)+1;
     if(moveTarget._fail1510>=1 /* v1854 live v1853 click path/doors from distance no move at FPS4-8: sampled routing after the first null A*, not two 400ms dead windows */) /* v1851 sampled fallback after 2 null A*, not 6x400ms dead click */{moveTarget._fail1510=0;moveTarget._pat1508=performance.now()+60000;moveTarget._sampled1833=true} /* v1833 click far/behind NPC: A* null keeps sampled-routing fallback toward target, never clears to no-move */ /* v1512 grid cache survives a failed target; deleting it forced a 14k-25k cell rebuild through 49 solidAt wrappers every 400ms */}}}catch(e){if(moveTarget)moveTarget._p1508=null} /* v1508 wedge repath tries a different clearance instead of the same corner */ /* v1508 clearance first, then narrower grids for tight channels */
   if(moveTarget){moveTarget._pi1508=0;moveTarget._pk1508=_pk1508;moveTarget._pat1508=performance.now();hero.stuckT=0}}}
 if(moveTarget&&moveTarget._p1508&&moveTarget._p1508.length){
  {const _cw1508=moveTarget._p1508[moveTarget._pi1508],_cd1508=dist(hero.x,hero.y,_cw1508.x,_cw1508.y);
   if(moveTarget._pw1508!==moveTarget._pi1508||_cd1508<(moveTarget._pd1508||1e9)-8){moveTarget._pw1508=moveTarget._pi1508;moveTarget._pd1508=_cd1508;moveTarget._pt1508=performance.now()}
   else if(performance.now()-(moveTarget._pt1508||0)>1800){ /* v1508 progress watchdog: corner oscillation counts as movement, so stuckT never fired and click-walk wedged for 30s; no real progress toward the waypoint means take the next one (or arrive at the final edge) */
    if(moveTarget._pi1508<moveTarget._p1508.length-1){moveTarget._p1508=null;moveTarget._pat1508=0;moveTarget._try1508=(moveTarget._try1508||0)+1;if(moveTarget._try1508%4===0&&window.__grid1508)for(const _k1508 in window.__grid1508)if(_k1508.startsWith(scene+'|'))delete window.__grid1508[_k1508]} /* v1508 full clearance cycle wedged: NPC drift since the grid was cached is the usual cause, rebuild it instead of routing around ghosts */ /* v1508 repath from the wedged spot instead of skipping into the same corner */
    else if(d<64){moveTarget=null}
    if(moveTarget){moveTarget._pw1508=-1;moveTarget._pd1508=1e9;moveTarget._pt1508=performance.now()}}}
  if(moveTarget&&moveTarget._p1508)while(moveTarget._pi1508<moveTarget._p1508.length-1&&dist(hero.x,hero.y,moveTarget._p1508[moveTarget._pi1508].x,moveTarget._p1508[moveTarget._pi1508].y)<26)moveTarget._pi1508++;
  _wp1508=moveTarget&&moveTarget._p1508?moveTarget._p1508[moveTarget._pi1508]:null} /* v1508 watchdog repath nulls the path mid-frame; reading it threw and froze movement */
 if(_wp1508){const _wd1508=dist(hero.x,hero.y,_wp1508.x,_wp1508.y)||1;dx=(_wp1508.x-hero.x)/_wd1508;dy=(_wp1508.y-hero.y)/_wd1508;arrive=moveTarget._pi1508>=moveTarget._p1508.length-1?clamp(d/120,.28,1):clamp(_wd1508/170,.42,1);
  if(false&&solidFoot1396(hero.x+dx*42,hero.y+dy*42)){let _bb1508=null,_bs1508=-2; /* v1508 corner assist disabled: it oscillated along walls; dense waypoints + watchdog repath own corners */ /* v1508 corner assist: waypoint direction blocked by a building corner, steer around it instead of pushing into it for 18s */
   for(const _a1508 of[.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6]){const _c1508=Math.cos(_a1508),_s1508=Math.sin(_a1508),_rx1508=dx*_c1508-dy*_s1508,_ry1508=dx*_s1508+dy*_c1508;
    if(solidFoot1396(hero.x+_rx1508*42,hero.y+_ry1508*42))continue;
    const _sc1508=_rx1508*dx+_ry1508*dy;if(_sc1508>_bs1508){_bs1508=_sc1508;_bb1508=[_rx1508,_ry1508]}}
   if(_bb1508){dx=_bb1508[0];dy=_bb1508[1]}}} /* v1508 slow into waypoint corners: full run speed overshot into building corners and wedged */
 else if(moveTarget){dx=(moveTarget.x-hero.x)/d; /* v1510 fail-clear above may null the target mid-frame */ /* v1398 click1398 old 18px dead zone */dy=(moveTarget.y-hero.y)/d;arrive=clamp(d/120,.28,1);
const _rk1241=_frame919+'|'+Math.round(moveTarget.x/16)+'|'+Math.round(moveTarget.y/16)+'|'+Math.round(hero.x/48)+'|'+Math.round(hero.y/48);const _rc1241=frame._route1241;if(_rc1241&&_rc1241.k===_rk1241){dx=_rc1241.dx;dy=_rc1241.dy}else{const _blocked900=(rx,ry)=>[40,80,120].some(d=>solidFoot1396(hero.x+rx*d,hero.y+ry*d));if(_blocked900(dx,dy)){let best=null,bs=1e18; /* v900 sampled routing, no fence-corner cut */
for(const a of[.45,-.45,.8,-.8,1.15,-1.15,1.55,-1.55,2,-2]){const c=Math.cos(a),sn=Math.sin(a),rx=dx*c-dy*sn,ry=dx*sn+dy*c;
if(_blocked900(rx,ry))continue;
const score=dist(hero.x+rx*120,hero.y+ry*120,moveTarget.x,moveTarget.y)+Math.abs(a)*40;
if(score<bs){bs=score;best=[rx,ry]}}
if(best){dx=best[0];dy=best[1]}else{const ox1041=dx,oy1041=dy,side1041=(moveTarget.x-hero.x)*oy1041-(moveTarget.y-hero.y)*ox1041>=0?1:-1;dx=-oy1041*side1041;dy=ox1041*side1041} /* v1041 live click destination never moved beside building/stall: when every sampled route is blocked, walk the tangent around the body instead of pushing into it forever */}frame._route1241={k:_rk1241,dx,dy}}}} /* v1508 else sampled fallback */ /* v1241 item10/FPS: click routing sampled 33 solidAt probes per moveHero call, up to 24 calls/frame (sim x collision substeps) = ~800 chain probes/frame, t spikes; route once per frame per hero cell */else if(moveTarget.final){moveTarget=moveTarget.final}else moveTarget=null}
const m=Math.hypot(dx,dy),mag=Math.min(1,m),want=m>.10;
if(m>0){dx/=m;dy/=m}
const joyMag=Math.max(Math.hypot(joyVec.x,joyVec.y),performance.now()<joyPulseUntil1126?Math.hypot(joyPulse1027.x,joyPulse1027.y):0);
const wantRun=want&&(joyMag>.96|| /* v552 joystick run only at full push */kd('ShiftLeft')||kd('ShiftRight')||S.mount>Date.now()||(moveTarget&&arrive>=1)); /* v283 keyboard walks, shift runs: no key overshoot */
const top=want?(wantRun?372:292)*(.55+.45*mag)*arrive /* v1193 joystick/key response firmer at partial push */ /* v552 gentler joystick/key speed, no fountain-to-stable leap */*(typeof mountSpeedFactor==='function'?mountSpeedFactor():1):0;
const tx=dx*top,ty=dy*top;
const accel=want?(wantRun?2100:1900):3800; /* v1193 no slow/choppy start */
const dvx=tx-hero.vx,dvy=ty-hero.vy,dv=Math.hypot(dvx,dvy),maxDv=accel*dt;
if(dv>0){const k=Math.min(1,maxDv/dv);hero.vx+=dvx*k;hero.vy+=dvy*k}
hero.speed=Math.hypot(hero.vx,hero.vy);
hero.wantRun1122=wantRun;hero.running=hero.speed>300||(wantRun&&hero.speed>235); /* v1122 root: run top speed is 348 but running required >352, so the real run row never played */
hero.moving=want||hero.speed>10;if(want)hero.lastInput1253=Date.now(); /* v1253 idle hero is calm: monsters never ambush a standing player */
if(want){const _f1125=face1124(hero.face,dx,dy);if(_f1125!==hero.face){hero.face=_f1125;hero.turnT=.22}} /* v1125 face follows input even when collision kills speed: holding north against a fence keeps the back, idle after north keeps it until clear new input */
if(!want&&hero.speed<=10){if(solidFoot1396(hero.x,hero.y)){const _f1400=window.__depen1393(hero.x,hero.y,0,1,solidFoot1396);if(_f1400){hero.x=_f1400[0];hero.y=_f1400[1]}else{let _bf1859=null,_bs1859=1e18;for(let r=8;r<=72;r+=8)for(let a=0;a<16;a++){const ex=hero.x+Math.cos(a*Math.PI/8)*r,ey=hero.y+Math.sin(a*Math.PI/8)*r;if(solidFoot1396(ex,ey))continue;if(r<_bs1859){_bs1859=r;_bf1859=[ex,ey]}}if(_bf1859){const d=Math.hypot(_bf1859[0]-hero.x,_bf1859[1]-hero.y)||1,st=Math.min(4,d);hero.x+=(_bf1859[0]-hero.x)/d*st;hero.y+=(_bf1859[1]-hero.y)/d*st}}} /* v1859 hero stood on water/waterfall rock with centre free: foot-solid idle steps to nearest foot-free ground, never stands in water */ /* v1400 collision1400 guest walks into idle hero footprint / saved wedge: depen even with no input, never stand on crate/wall */ hero.vx=0;hero.vy=0;hero.speed=0;hero.running=false;hero.lean*=.82;hero.sway*=.82;return}
const vx=hero.vx/hero.speed,vy=hero.vy/hero.speed,oldFace=hero.face;
if(Math.abs(dx)>.3)hero.dir=dx>0?1:-1;else if(Math.abs(hero.vx)>8)hero.dir=hero.vx>0?1:-1; /* v1859 live v1858 west click direction camera/back unreliable: dir flip needed |vx|>34, slow click start/end never crossed it; input sign owns dir */
/* v1124 live north back unstable (side profile, front again on
   fence collision/stop): face came from VELOCITY, collision
   kills vy (*.18) while vx survives so face flipped side/front,
   and equal diagonal read side. Face now follows INPUT with
   hysteresis: clear vertical input wins north/south, clear
   horizontal wins east/west, anything between keeps the last
   dominant direction through collision, stop and short taps. */
const face=face1124(oldFace,dx,dy);
if(face!==oldFace){hero.face=face;hero.turnT=.22}
const sp=hero.speed*dt,ox=hero.x,oy=hero.y;
if(solidFoot1396(hero.x,hero.y)){const _free1393=window.__depen1393(hero.x,hero.y,dx,dy,solidFoot1396); /* v1398 collision1398 depen footprint not centre */ /* v1393 exit aligned with input, never south-reset into the prop */
if(_free1393){hero.x=_free1393[0];hero.y=_free1393[1]}} /* v1398 collision1398 no city-fountain teleport from interior wedge */
const nx=hero.x+hero.vx*dt,ny=hero.y+hero.vy*dt;
let movedX=false,movedY=false;
const _wasSolid1393=solidFoot1396(hero.x,hero.y);
if(!solidFoot1396(nx,hero.y)&&!solidFoot1396((hero.x+nx)/2,hero.y)){hero.x=nx;movedX=true} /* v1809 swept joystick+click, no roof/wall/water jump */ /* v1398 collision1398 shallowing step tunneled INTO planter/crate/counter when open ground lay beyond; step into solid always refused, depen owns wedges */
if(!solidFoot1396(hero.x,ny)&&!solidFoot1396(hero.x,(hero.y+ny)/2)){hero.y=ny;movedY=true}
if((hero.vx&&!movedX)||(hero.vy&&!movedY)){ /* v1039 live joystick up south of fountain slid an uncertain way: slide only toward the tangential part the player actually pushed; a pure cardinal push stops at the basin edge, never chooses east/west itself */
const tang1039=!movedX?dy:dx;
if(Math.abs(tang1039)>.02)for(const k of[.35,.55,.85,1.1]) /* v1251 small diagonal push slides around a stall instead of sticking */ /* v1041 joystick diagonal beside building/stall slides at a smaller tangential push */{const sgn1039=(tang1039>0?1:-1)*(!movedX?-1:1)*k;const sx=hero.x-hero.vy*dt*sgn1039,sy=hero.y+hero.vx*dt*sgn1039;
if(!solidFoot1396(sx,sy)&&!solidFoot1396((hero.x+sx)/2,(hero.y+sy)/2)){hero.x=sx;hero.y=sy;movedX=movedY=true;break} /* v1398 collision1398 slide midpoint, no corner jump */}}
if(want&&moveTarget&&((!movedY&&Math.abs(hero.vy)>34&&Math.abs(hero.vx)<Math.abs(hero.vy)*.45)||(!movedX&&Math.abs(hero.vx)>34&&Math.abs(hero.vy)<Math.abs(hero.vx)*.45))){ /* v1508 cardinal push into a round prop/building edge wedged forever (pvp route north of alch): the free axis had ~no input so no slide ever fired; slide tangentially toward the waypoint side, foot-checked, never through the body; click-move only, a pure joystick cardinal still stops at the edge and never chooses a side itself (v1039) */
 const _tg1508=moveTarget&&moveTarget._p1508?moveTarget._p1508[moveTarget._pi1508]:moveTarget;
 const _st1508=Math.max(sp,.55);
 const _cands1508=!movedY?[[hero.x+_st1508,hero.y],[hero.x-_st1508,hero.y]]:[[hero.x,hero.y+_st1508],[hero.x,hero.y-_st1508]];
 let _best1508=null,_bs1508=1e18;
 for(const[_cx1508,_cy1508]of _cands1508){if(solidFoot1396(_cx1508,_cy1508))continue;
  const _sc1508=_tg1508?dist(_cx1508,_cy1508,_tg1508.x,_tg1508.y):((_cx1508-hero.x)*dx+(_cy1508-hero.y)*dy)*-1;
  if(_sc1508<_bs1508){_bs1508=_sc1508;_best1508=[_cx1508,_cy1508]}}
 if(_best1508){hero.x=_best1508[0];hero.y=_best1508[1];movedX=movedY=true}}
if(movedX===false&&movedY===false&&want){/* v1251 wedged at a stall corner: step sideways toward the clearer side, never stuck */for(const s1251 of[1,-1]){const px1251=hero.x-hero.vy*dt*s1251,py1251=hero.y+hero.vx*dt*s1251;if(!solidFoot1396(px1251,py1251)&&!solidFoot1396(px1251-hero.vy*dt*2*s1251,py1251+hero.vx*dt*2*s1251)){hero.x=px1251;hero.y=py1251;movedX=movedY=true;break}}
 if(!movedX&&!movedY){const _ba1508=Math.atan2(dy,dx);for(const _da1508 of[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6]){const _a1508=_ba1508+_da1508,_lx1508=Math.max(sp,.8),_px1508=hero.x+Math.cos(_a1508)*_lx1508,_py1508=hero.y+Math.sin(_a1508)*_lx1508; /* v1508 concave corner: both axis steps probe into the wall while a rotated step is free; foot+midpoint checked so no wall jump */
  if(!solidFoot1396(_px1508,_py1508)&&!solidFoot1396((hero.x+_px1508)/2,(hero.y+_py1508)/2)){hero.x=_px1508;hero.y=_py1508;movedX=movedY=true;break}}}}
if(!movedX)hero.vx*=.18;if(!movedY)hero.vy*=.18;
const moved=dist(ox,oy,hero.x,hero.y),before=hero.phase;
hero.phase+=moved/(hero.running?176:132); /* v1377 stride cycle matched to body, no foot slide */ /* v1122 stride matched to the 96px body: cadence follows ground speed, feet plant instead of sliding */
if(Math.floor(before*2)!==Math.floor(hero.phase*2)&&moved>0)
hero.dust.push({x:hero.x+(hero.face==='e'||hero.face==='w'?hero.dir*14:(Math.floor(hero.phase*2)%2?11:-11)),y:hero.y,a:0,grass:scene==='city'}); /* v1861 green lines guardhouse floor: grass dust only ever planted in city scene */
const accel1122=want?clamp((top-hero.speed)/240,-1,1):-clamp(hero.speed/240,0,1);
hero.accelSm1122=((hero.accelSm1122||0)+(accel1122-(hero.accelSm1122||0))*Math.min(1,dt*6));
hero.lean+=(((hero.running?.058:.020)*hero.dir*(Math.abs(vx)>.35?1:.35)+hero.accelSm1122*.030*hero.dir*(Math.abs(vx)>.35?1:.3))-hero.lean)*Math.min(1,dt*7);
hero.sway=Math.sin(hero.phase*Math.PI*2)*(hero.running?2.6:1.7);
/* v1509 walk-through doorway: market gate steps live fault — leaving
   needed the exit button, walking down off the steps did nothing, and
   walking up into the entrance did nothing. Walking south into the
   interior exit lane leaves; walking north into an entrance corridor
   enters. Buttons remain. */
if(!entranceAnim&&!panelOpen&&!battle){
 const _man1509=joyVec.y||keys.ArrowUp||keys.ArrowDown||keys.KeyW||keys.KeyS; /* click routes passing a doorway must not hijack into it: click entry only when the click itself is in the doorway */
 /* v1813 live v1812: walking south auto-exited to the fountain;
    exit only by the interact button, exit front of same door.
    v1809 no auto-entry either: entry only by interact button/click */}
 hero.blocked1389=moved<sp*.12&&want; /* v1389 treadmill1389 live v1386 cycle ran in place when blocked: visual moving follows actual displacement */
if(moved<sp*.12){hero.vx*=.35;hero.vy*=.35;hero.stuckT=(hero.stuckT||0)+dt;if(moveTarget&&!holdTarget&&hero.stuckT>.3&&!moveTarget._p1508){const f=moveTarget.final||moveTarget, /* v1508 A* watchdog owns repath; old sidestep replaced the routed target mid-route and looped */dx=f.x-hero.x,dy=f.y-hero.y,d=Math.hypot(dx,dy)||1;for(const s of[1,-1]){const wx=hero.x-dy/d*190*s,wy=hero.y+dx/d*190*s; /* v900 routing sidestep clears fence */if(!solidFoot1396(wx,wy)){moveTarget={x:wx,y:wy,final:f};break}}hero.stuckT=0} /* v890 routing sidesteps instead of cancelling */}else hero.stuckT=0 }
function findNear(){if(entranceAnim)return null;let best=null,bd=1e9;const consider=(o,d)=>{if(d<bd){bd=d;best=o}};
if(scene==='in'){const z=indoorSize(),kp=z.keeper;if(hero.y>1430)return{type:'exit',tx:z.exitX||z.cx,ty:1628,label:'⬇️ خروج از '+curB.name}; /* v554 exit wins near door, never replaced by go-to-keeper */consider({type:'keeper',b:curB,tx:kp[0],ty:kp[1]+64,x:kp[0],y:kp[1],label:'✋ صحبت با '+curB.npc,farLabel:'🚶 رفتن پیش '+curB.npc} /* v1835 keeper target carries its own building, never stale curB */,dist(hero.x,hero.y,kp[0],kp[1]));
{const _g721=guestOf721(curB),_gc=(T*.085+Math.max(0,ALL_B.findIndex(v=>v.id===curB.id))*.19)%1,_gt=_gc<.4?ease(_gc/.4):_gc<.58?1:1-ease((_gc-.58)/.42),_gx=z.guest[0]+(_gt-.5)*132;
consider({type:'guest721',tx:_gx,ty:z.guest[1]+56,label:'✋ صحبت با '+_g721.name,farLabel:'🚶 رفتن پیش '+_g721.name},dist(hero.x,hero.y,_gx,z.guest[1]))} /* v725 interior guest talkable at live walking position */
consider({type:'exit',tx:z.exitX||z.cx,ty:1628,label:'⬇️ خروج از '+curB.name,farLabel:'🚶 رفتن به خروج '+curB.name},dist(hero.x,hero.y,z.exitX||z.cx,1660));
if(bd<230)return best;return null} /* v1809 talk/go only near correct visible target */
for(const n of placeNpcs())if(n.b.infoOnly)consider({type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc},dist(hero.x,hero.y,n.x,n.y)); /* v673-v675 living place keepers talk */
for(const b of placeBuildings()){if(hero.y>=entranceY(b)-10&&hero.y<=entranceY(b)+260&&Math.abs(hero.x-entranceX(b))<150 /* v1857 entrance prompt only in the door-front ground, never beside the building */&&!solidAt(hero.x,hero.y))consider({type:'entrance',b,x:entranceX(b),y:entranceY(b),nearRange976:260,label:'⬆️ ورود به '+b.name},dist(hero.x,hero.y,entranceX(b),entranceY(b))) /* v1861 live v1860 entry button remained on bridge far from door: entrance near carried no x/y, nearRange expiry never fired between throttled scans */; /* v1852 entrance zone covers exact front-door landing dy166-184, south ground only */ /* v1837 temple entry button on clinic green roof: entrance only front-of-door ground, never roof/solid/side */ /* v695 entrance only from the front, never through roof */
const n=placeNpcs().find(v=>v.b.id===b.id);if(n)consider({type:'npc',b,x:n.x,y:n.y,label:'✋ صحبت با '+b.npc},dist(hero.x,hero.y,n.x,n.y))} /* v1249 NPC target carries live coords; wrappers never read it as hero position */
if(scene==='city'){const _fd1852=dist(hero.x,hero.y,FOUNTAIN.x,FOUNTAIN.y+FOUNTAIN.r);if(_fd1852<150&&hero.y>FOUNTAIN.y+FOUNTAIN.r-60)consider({type:'fountain',label:'⛲ نوشیدن از فواره کریستال'},_fd1852); /* v1852 click Toren drank fountain +1 skin: fountain point (975,1190) sat within the generic 215 prompt radius of Toren talk side; fountain prompt only at the south basin edge within 150 */
for(const g of GATES)if(!solidAt(hero.x,hero.y))consider({type:'gate',g,label:g.label},dist(hero.x,hero.y,g.x,g.y))} /* v1839 live v1837 temple entry went Ironhollow + east gate button on roof stuck: gate target never from solid roof/wall, only open gate ground */
else if(sceneInfo()){const i=sceneInfo(),R=REGIONS[i.r-1];
if(i.kind==='hub'){ZONE_GATES.forEach((g,zi)=>consider({type:'zoneGate',r:i.r,zi:zi+1,x:g[0],y:g[1],label:'⬆️ ورود به محدوده '+fa(zi+1)+' — '+R.zones[zi]},dist(hero.x,hero.y,g[0],g[1])));
consider({type:'regionGate',dest:i.r===1?'city':'z'+(i.r-1)+'_5',x:1024,y:1780,label:i.r===1?'🏰 برگشت به شهر خاکستر':'⬅️ برگشت به محدوده ۵ منطقه '+fa(i.r-1)+' — تالار باس'},dist(hero.x,hero.y,1024,1780))}
else{const z=zoneObj(i.r,i.zi);curZone=z;
consider({type:'regionGate',dest:'r'+i.r,x:1024,y:1780,label:'⬇️ برگشت به مرکز منطقه '+fa(i.r)},dist(hero.x,hero.y,1024,1780));
consider({type:'zoneNext',r:i.r,zi:i.zi,x:1024,y:300,label:i.zi<5?'⬆️ ورودی محدوده '+fa(i.zi+1)+' — '+R.zones[i.zi]:i.r<10?(regionGateUnlocked1251(i.r+1)?'🔓 دروازه منطقه '+fa(i.r+1)+' داخل تالار باس باز است — شمال‌غرب':'🔒 منطقه '+fa(i.r+1)+' قفل است — باس نهایی تالار شمال‌غرب را شکست بده'):'👑 پایان شکاف آسمان و تاج خاکستر'},dist(hero.x,hero.y,1024,300));
/* v742 dead MOB_POINTS removed from findNear: living monsters only, warming not stolen */}}
else if(scene==='outside') /* v753 missing sceneInfo brace closed: inline script parses again, entry no longer dead */{consider({type:'outsideGate',x:OUT_W/2,y:OUT_H-420,label:'🏰 برگشت به شهر خاکستر'},dist(hero.x,hero.y,OUT_W/2,OUT_H-420));
const pq=plotAt(hero.x,hero.y);if(pq)consider({type:'plot',district:pq.district,plot:pq.plot,x:pq.x,y:pq.y,label:'🏡 '+DISTRICTS[pq.district-1][0]+' — قطعه '+fa(pq.plot)},pq.d)}
else if(scene==='sky'){} /* v1233 sky near in sky module */
else{const st=SETTLEMENTS[scene];consider({type:'center',label:st.centerLabel},Math.max(0,dist(hero.x,hero.y,st.center[0],st.center[1])-st.center[2]));
consider({type:'returnGate',label:'🏰 برگشت به شهر خاکستر'},dist(hero.x,hero.y,st.gate[0],st.gate[1]))}
if(best&&bd<520)warmNear(best);if(bd<(best&&best.type==='gate'?140:best&&best.type==='entrance'?250:best&&best.type==='npc'?150:215)) /* v1857 live v1856 talk Nara active beside Tala and Sena prompt from waterfall: 215u talk radius reached across bodies/water; talk only truly beside the keeper */{ /* v1839 gate radius190 stole temple-east hero to Ironhollow; gate only in its opening */ /* v1809 interaction only truly near; gate label from nearest gate only */ /* v1249 first interact at label range works; NPC walking away between scan and tap no longer eats it *//* v1244 entrance wins only when truly nearer than the NPC beside it; talking to keeper is never stolen by door */
for(const b of placeBuildings()){const _ed1244=dist(hero.x,hero.y,entranceX(b),entranceY(b));if(hero.y>=entranceY(b)-10&&hero.y<=entranceY(b)+260&&Math.abs(hero.x-entranceX(b))<150 /* v1857 entrance prompt only in the door-front ground, never beside the building */&&!solidAt(hero.x,hero.y)&&_ed1244<250&&!(best.type==='npc'&&window.__pendingTalk1841&&best.b&&best.b.id===window.__pendingTalk1841&&bd<_ed1244-60))return{type:'entrance',x:entranceX(b),y:entranceY(b),nearRange976:260 /* v1861 entrance near carries its door point, prompt expires by distance */ /* v1853 live v1852 clinic/market second entry opened dialogue/trade, guild exit Toren+entry prompts simultaneous: in the door-front zone entrance is the one stable prompt unless the keeper was explicitly clicked (pending talk) */,b,label:'⬆️ ورود به '+b.name}} /* v1852 second entry prompt at exact landing, keeper much nearer still talks */
return best}
/* v1809 no far go-to gate button */
return null}
let lastInteractToast458=0;function interact(){if(battle)return toast('در نبرد هستی؛ اول نبرد را تمام کن یا فرار کن.'); /* v475 no interact out of battle */ if(panelOpen||entranceAnim)return;const _disp1835=near;near=(_disp1835&&_disp1835.label&&(!isFinite(_disp1835.x)||Math.hypot(hero.x-_disp1835.x,hero.y-_disp1835.y)<(_disp1835.type==='npc'?190:(_disp1835.nearRange976||260)+40) /* v1857 displayed talk target expires beyond true talk range, never remote dialogue */))?_disp1835:findNear(); /* v1835 live v1834 talk button Kai opened Toren dialogue: fresh findNear at tap could switch identity after the label was shown; the displayed target is the target while still in range */ if(!near){if(Date.now()-lastInteractToast458>2500){lastInteractToast458=Date.now();toast('نزدیک ساختمان یا شخصی نیستی؛ نزدیک‌تر برو و دوباره بزن.')}return} /* v458 interact feedback */beep(700);if(near.far){moveTarget={x:near.tx,y:near.ty};return} hero.actionT=.45;
if(near.type==='entrance'){moveTarget=null;holdTarget=null;try{clearExitSpot(near.b)}catch(_){} /* v1814 exit spot probed on entry frame outside, never on exit frame (FPS spike) */entranceAnim={b:near.b,mode:'enter',t:0,fromX:hero.x,fromY:hero.y}}
else if(near.type==='exit'){moveTarget=null;holdTarget=null;entranceAnim={b:curB,mode:'exit',t:0,fromX:hero.x,fromY:hero.y}}
else if(near.type==='guest721')guestPanel729(curB) /* v732 guest errand panel */
else if(near.type==='npc'||near.type==='keeper')npcPanel(near.b||curB);
else if(near.type==='fountain'||near.type==='center'){if(window.__pendingTalk1841){const _pb1852=placeBuildings().find(v=>v.id===window.__pendingTalk1841);window.__pendingTalk1841=null;if(_pb1852)return npcPanel(_pb1852)} /* v1852 pending talk click never drinks the fountain by prompt overlap, no accidental skin/recovery */if(S.hp>=maxHp()&&S.mp>=maxMp()&&(S.skin||0)>=999999)return toast('جان و مانا و پوستت کامل‌اند؛ نوشیدن دوباره چیزی اضافه نمی‌کند.'); /* v440 fountain full feedback, no event farm */ S.hp=maxHp();S.mp=maxMp();const _skinGot=Math.random()<.5?Math.min(1,Math.max(0,999999-(S.skin||0))):0;S.skin=Math.min(999999,(S.skin||0)+_skinGot);hud();save();toast((scene==='city'?'⛲ از فواره کریستال نوشیدی؛ جان و مانا کامل شد.':'✨ در '+SETTLEMENTS[scene].name+' تازه شدی؛ جان و مانا کامل شد.')+(_skinGot?' ماه‌سرا +۱':''));event('fountain')} /* v547 fountain skin actual and reported */
else if(near.type==='returnGate'){const st=SETTLEMENTS[scene];travelTo('city',st.returnTo[0],st.returnTo[1],'s');toast('🏰 به شهر خاکستر برگشتی.')}
else if(near.type==='zoneGate'){travelTo('z'+near.r+'_'+near.zi,1024,1520,'n');toast('⬆️ وارد محدوده '+fa(near.zi)+' — '+REGIONS[near.r-1].zones[near.zi-1]+' شدی.')}
else if(near.type==='zoneNext'){if(near.zi<5){travelTo('z'+near.r+'_'+(near.zi+1),1024,1520,'n');toast('⬆️ وارد محدوده '+fa(near.zi+1)+' شدی.')}
else if(near.r<10){toast(regionGateUnlocked1251(near.r+1)?'🔓 دروازه منطقه '+fa(near.r+1)+' داخل تالار باس نهایی شمال‌غرب همین محدوده باز است؛ از آنجا وارد محدوده ۱ شو.':'🔒 اینجا ورودی منطقه بعدی نیست؛ دروازه داخل تالار باس نهایی شمال‌غرب است و پس از شکست باس برای همیشه باز می‌شود.')}
else toast('👑 به پایان شکاف آسمان و تاج خاکستر رسیدی!')}
else if(near.type==='regionGate'){if(near.dest==='city'){travelTo('city',1024,560,'s') ;toast('🏰 از دروازه شمالی به شهر خاکستر برگشتی.')}
else{travelTo(near.dest,1024,1520,'n');toast(sceneName(near.dest))}}
else if(near.type==='mob'){startBattle(near.z)}
else if(near.type==='outsideGate'){travelTo('city',1024,560,'s');toast('🏰 به شهر خاکستر برگشتی.')}
else if(near.type==='plot'){showPlot(near.district,near.plot)}
else if(near.type==='gate'){const dest={south:'grainfield',west:'rootwood',east:'ironhollow'}[near.g.id];
if(dest){const st=SETTLEMENTS[dest];travelTo(dest,st.spawn[0],st.spawn[1],dest==='grainfield'?'s':dest==='rootwood'?'w':'e');toast(st.icon+' وارد '+st.name+' شدی.')}
else{showGateChoice()}}}
$('act').addEventListener('pointerdown',e1859=>{e1859.stopPropagation();e1859.preventDefault();window.__actAt1859=Date.now();interact()});$('act').addEventListener('click',e1859=>{e1859.stopPropagation();e1859.preventDefault();if(Date.now()-(window.__actAt1859||0)>2000&&Date.now()-(window.__joyAt1860||0)>1200)interact()}); /* v1860 live v1859 guardhouse loop: at FPS3-6 the click event lands >450ms after pointerdown and re-fired interact at the exit landing (entrance prompt) re-entering; fallback only with no pointerdown in 2s and no joystick release click */ /* v1859 live v1858 proximity buttons unstable/disappeared before click, click fell through to SW ground: act fires on pointerdown like exit, never click-through, click fallback deduped */
/* v1814 live v1813: exit always available as its OWN button inside a
   building, separate from talk/go; never replaced deep inside. */
function exitBuilding1814(){if(battle||panelOpen||entranceAnim||scene!=='in'||!curB)return;
 moveTarget=null;holdTarget=null;near=null;window.__nearHold1859=null;hero.dust.length=0;window.__pendingEntrance1852=null;window.__pendingTalk1841=null;window.__pendingAt1854=0; /* v1860 single button state: stale entrance/exit prompt and outdoor dust never cross the transition */ /* v1859 live v1858 guardhouse auto-enter loop after exit: pending door click survived entry+exit and re-fired at the landing; any exit/entry clears pending */
 entranceAnim={b:curB,mode:'exit',t:0,fromX:hero.x,fromY:hero.y}}
window.exitBuilding1814=exitBuilding1814;try{const _xb1858=document.getElementById('exitBtn1814');if(_xb1858){_xb1858.addEventListener('pointerdown',e1860=>{e1860.stopPropagation();e1860.preventDefault();exitBuilding1814()});_xb1858.addEventListener('click',e1860=>{e1860.stopPropagation();e1860.preventDefault()})} /* v1860 exit click never falls through to canvas/act after the button hides mid-transition */}catch(e){} /* v1858 live v1857 guardhouse exit first click failed, second worked: exit fires on pointerdown, entranceAnim guard makes the following click a no-op */ /* v1100 live v1099: button captured ORIGINAL interact, so outside quarter/keeper/hall/workshop/builder types fell through with no panel while keyboard E (name lookup) worked; dispatch to the current wrapped handler */
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function clearExitSpot(b){/* v1813 FPS: cached per building, front-door
   point probed first (was 336 solidAt probes on the exit frame,
   the FPS2 exit spike); same front-of-door landing, never fountain */
  if(b._exitSpot1829)return b._exitSpot1829;
  const ex=entranceX(b),ey=entranceY(b);
  /* v1828 live v1827 market exit landed partly behind barrels/fire:
     door-to-base depth at market (135u) put ey+78 north of the
     building base, inside its depth cover. Landing is now south
     of the visible base, footprint-clear, clear in front of door. */
  /* v1829 live v1828 market landing feet on barrel, east blocked:
     stall barrels/crates extend south of base, landing is south of
     them on open cobble (photo y1256), east and south clear, entry
     button still in range; other buildings unchanged. */
  const minY=Math.max(ey+78,(b.y||ey)+(b.id==='market'?75:42));
  const clear1828=(px,py)=>!solidAt(px,py)&&!solidAt(px-16,py)&&!solidAt(px+16,py)&&!solidAt(px+32,py)&&!solidAt(px,py+18); /* v1839 live v1837 guild exit not front door: wide probes rejected exact door-front spot, landing shifted sideways */
  for(const [px,py] of [[ex,minY],[ex-48,minY+6],[ex+48,minY+6],
      [ex-96,minY+14],[ex+96,minY+14],[ex,minY+50],[ex-64,minY+62],[ex+64,minY+62]])
    if(clear1828(px,py))return b._exitSpot1829={x:px,y:py};
  let best=null,bs=1e18;
  for(let r=0;r<=240;r+=24)for(let a=0;a<16;a++){
    const px=ex+Math.cos(a/16*6.283)*r,py=minY+Math.sin(a/16*6.283)*r*.55;
    if(py<minY-8||!clear1828(px,py))continue;
    const sc=Math.abs(px-ex)*2+Math.abs(py-minY);
    if(sc<bs){bs=sc;best={x:px,y:py}}}
  return b._exitSpot1829=best||{x:ex,y:minY}}
function updateEntrance(dt){
if(!entranceAnim)return;const a=entranceAnim,b=a.b;a.t+=dt;hero.vx=0;hero.vy=0;
if(a.mode==='enter'){const q=ease((a.t-.02)/.30);
hero.x=a.fromX+(entranceX(b)-a.fromX)*q;hero.y=a.fromY+(entranceY(b)-18-a.fromY)*q;hero.face='n';hero.dir=1;
hero.moving=q>0&&q<1;hero.running=false;hero.phase+=dt*5.2 ;heroAlpha=a.t>.27?clamp(1-(a.t-.27)/.11,0,1):1;
if(a.t>=.38) /* v890 prompt entry */{scene='in';curB=b;hero.x=indoorSize().exitX||704;hero.y=1490; /* v1560 landing on open floor north of arch, never on arch edge */hero.face='n';heroAlpha=1;entranceAnim=null;near=null;window.__nearHold1859=null;window.__pendingEntrance1852=null;window.__pendingTalk1841=null;window.__pendingAt1854=0;hero.dust.length=0; /* v1859 pending never survives entry, dust never crosses scene */window.__transFreeze1827=performance.now()+1400 /* v1828 transition freeze covers minimap/grid/video resume */;try{stampPosition();if(window.__flushPos1243)window.__flushPos1243()}catch(_){} /* v1853 live v1852 reload inside clinic/market returned bridge: exact interior place flushed the moment entry completes, not only on the 2s interval/pagehide */toast(b.icon+' '+b.name);hud();if(typeof drawMini==='function')setTimeout(()=>drawMini(),1500) /* v1827 minimap raster off transition+recovery frames */ /* v1824 transition spike: full minimap raster deferred off the scene-switch frame, one frame stale only */}} /* v1251 minimap interior at once, never stale */
else if(a.mode==='exit'){if(window.__warmCityCache1826)window.__warmCityCache1826(); /* v1826 pre-build city cache strips during exit fade, switch frame builds nothing */const q=ease((a.t-.02)/.28);
hero.x=a.fromX+((indoorSize().exitX||704)-a.fromX)*q;hero.y=a.fromY+(1695-a.fromY)*q;hero.face='s';hero.dir=1;
hero.moving=q>0&&q<1;hero.running=false;hero.phase+=dt*5.2 ;heroAlpha=a.t>.25?clamp(1-(a.t-.25)/.11,0,1):1;
if(a.t>=.36){scene=b.returnScene||'city';curB=null;hero.x=entranceX(b);hero.y=entranceY(b)-18;hero.face='s';heroAlpha=1;
window.__transFreeze1827=performance.now()+1400 /* v1828 transition freeze covers minimap/grid/video resume */;const spot=clearExitSpot(b);entranceAnim={b,mode:'leave',t:0,fromX:hero.x,fromY:hero.y,toX:spot.x,toY:spot.y};hud();if(typeof drawMini==='function')setTimeout(()=>drawMini(),1500) /* v1827 minimap raster off switch+recovery frames, 450ms stale only */}} /* v1251 minimap leaves interior at once */
else if(a.mode==='leave'){const q=ease(a.t/.24);hero.x=a.fromX+((a.toX??b.x)-a.fromX)*q;hero.y=a.fromY+((a.toY??entranceY(b)+64)-a.fromY)*q;
hero.face='s';hero.moving=q<1;hero.running=false;hero.phase+=dt*5.2 ;
if(a.t>=.24){entranceAnim=null;moveTarget=null;holdTarget=null;near=null;window.__nearHold1859=null;window.__exitImmune1860={id:b.id,at:Date.now()}; /* v1860 exit landing immunity: no auto/pending/delayed source re-enters this building until hero leaves its door zone; explicit act/E second entry still works */camX=hero.x;camY=hero.y;try{stampPosition();if(window.__flushPos1243)window.__flushPos1243()}catch(_){} /* v1853 exit landing exact place flushed at once, reload at the door never returns bridge/start */ /* v1814 landing exact front of same door, no stale route, camera on hero */}}}
let camX=null,camY=null,camScene='',_cam944=null,_camKey944='';
function camera(){const _ck944=_frame919+'|'+scene+'|'+W+'x'+H+'|'+S.zoom+'|'+(curB?curB.id:'');if(_cam944&&_camKey944===_ck944)return _cam944; /* v944 one camera per frame: extra calls advanced smoothing again, labels drifted off bodies */if(![.8,1,1.25].includes(S.zoom))S.zoom=1; /* v900 zoom always a real step */ const base=W<H?(scene==='in'?Math.max(430,Math.min(700,W/.88)):Math.max(450,Math.min(760,W/.85))):(scene==='in'?1320:1240); /* v1461 portrait phone screenshot v1458: camera too wide, hero59/NPC~59 CSS px vs 20px labels giant; closer coordinated scale hero82-88px at 412 */ /* v1376 portrait camera by hero screen height: 390px phone z~.62 hero~64px, not fixed1320 hero31px */ /* v1372 portrait1373: camera widens whole world equally; hero/NPC/buildings same scale, no hero-only shrink, HUD compact */const viewW=base/S.zoom; /* v902 outside camera exactly city/settlement scale */const z=W/viewW;const viewH=H/z;
const _sz=sceneSize(),mw=_sz.w,mh=scene==='in'?1760:_sz.h;
let tx=hero.x,ty=hero.y-40;
const pad=scene==='in'?190:36; /* v1520 interior hero centred first frame */ /* v1519 live v1519 hero at 1/3 width in market: interior clamp pinned camera at room edge; 110u overscroll centres hero, warm interior base fill covers margin, no black band */ /* v1400 strip1400 live v1399 brown strip 55-60px every interior frame: 36px overscroll below 1760 room at zoom1.45 = 52 screen px of flat fill; interior camera clamps exactly inside room, margins only when view truly exceeds room */ /* v1243 live dark right edge band: small overscroll + edge-stretched ground, no dark margin band */
tx=viewW>=mw+pad*2?mw/2:clamp(tx,viewW/2-pad,mw-viewW/2+pad);
ty=viewH>=mh+pad*2?mh/2:clamp(ty,viewH/2-pad,mh-viewH/2+pad);
if(camX===null||camScene!==scene||dist(camX,camY,tx,ty)>420){camX=tx;camY=ty;camScene=scene}
else{const _a=1-Math.exp(-(typeof frameDt!=='undefined'?frameDt:1/60)*7);camX+=(tx-camX)*_a;camY+=(ty-camY)*_a;if(Math.abs(tx-camX)<.6&&Math.abs(ty-camY)<.6){camX=tx;camY=ty}} /* v1416 fps1416 asymptotic camera drift rebuilt exact-camera backdrop/plate caches on micro-moves; snap under .6 world units, cache hits idle */ /* v462 camera follows in real time at low FPS */
_cam944={x:camX,y:camY,z,viewW,viewH};_camKey944=_ck944;return _cam944}
function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
function shadow(px,py,rx){x.fillStyle='#00000038';x.beginPath();x.ellipse(px,py,rx,rx*.32,0,0,7);x.fill()}
const labelW={};let viewBox=null;
const _labelSeen919=new Map();let _frame919=0;
function label(px,py,text,acc,size,noStack){let fs=size||25;
/* v1457 screen-constant body labels: world font scaled by cam.z made NPC plates tiny in portrait (27*.66=18 CSS, 5 backing px) and huge/blurry landscape; counter-scale to 20 CSS px at any camera, hero screen plate unchanged */
if(noStack&&!window.__heroLabelScreen1332){try{const _css1479=(typeof cam!=='undefined'&&cam&&cam.z)||1;const _t1479=13*Math.sqrt(Math.min(1,(size||23)/23)); /* v1839 live v1837 labels tiny/absent: body plate 11->13 CSS px, still compact glued */fs=Math.max(9,Math.min(42,Math.round(_t1479/_css1479)))}catch(_){}} /* v1479 NPC labels compact 11 CSS px like hero plate (fullscreen screenshot plates ~25px dwarfed hero label); cam.z replaces per-label getTransform */
const _heroName1332=(typeof profileName!=='undefined'&&profileName)||S.heroName||'قهرمان';const _screen1332=!!window.__heroLabelScreen1332;const _isHeroPlate1332=_screen1332||text===_heroName1332||text.startsWith(_heroName1332+' • سطح '); /* v1332 screen-space final label root: screen coords were tested against world viewBox/hero coords and culled, while dedupe marked it seen before culling; hero plate bypasses both and stamp only after real paint */ /* v1332 live v1325 Eron label/level absent root: name+level text no longer equalled profileName, hero-plate recognition failed and viewBox culled it; label unconditional */const _dk919=(_isHeroPlate1332?'heroPlate1294':noStack?text.replace(/^[✋✅📜!\s]+/,'')+'|'+Math.round(px/24)+'|'+Math.round(py/24):text+'|'+Math.round(px/8)+'|'+Math.round(py/8) /* v1851 dark knight market/tower unlabeled: same-name body plates deduped by text alone, second body lost its label; per-body position key, same body still once */); /* v1809 body label once per identity/frame, duplicate Kian/Toren root */ /* v1294 live label northwest detached root: duplicate hero plate from old+new draw paths, one plate per frame at head */
if(_isHeroPlate1332&&!_screen1332)return false;if(_isHeroPlate1332&&window.__heroLabelFrame1350===_frame919)return false; /* v1366 hero-label1367 live v1365 duplicate overlapping hero label: screen plate stamped once per frame inside label(), fallback+final+repaint never double */ /* v1337 label unconditional1337: world hero plate deferred, final screen sole plate paints every frame over foreground, never absent/double */ if(!_isHeroPlate1332&&_labelSeen919.get(_dk919)===_frame919)return false; /* v919 same sign once per frame, no flicker */
x.font='900 '+fs+'px Vazirmatn,Tahoma';const key=fs+'|'+text; /* v1858 live v1857 hero/Tala/Ella labels cut: width measured at weight 800 but sprite drawn 900 with .55fs padding; measure at drawn weight */let w=labelW[key];if(!w){/* v288 bounded label cache */
if(Object.keys(labelW).length>=240)for(const k of Object.keys(labelW).slice(0,80))delete labelW[k];
w=labelW[key]=x.measureText(text).width+fs*.95 /* v1858 label plate padding clears stroke+descenders, never cut */ /* v1479 compact plate padding every body label */ /* v1471 hero plate compact, narrower than body */}
while(w>900&&fs>16){fs-=2;x.font='800 '+fs+'px Vazirmatn,Tahoma';w=x.measureText(text).width+fs*1.05} /* v919 long sign shrinks, never stretched slab */
const _heroPlate1108=_screen1332||(typeof hero!=='undefined'&&Math.abs(px-hero.x)<=2&&py<=hero.y-60&&py>=hero.y-175&&_isHeroPlate1332); /* v1332 hero label unconditional name+level */ /* v1108 live v1107: plate lagged/drifted north while moving south, re-seated on stop -- camera smoothing lags the hero, so the viewBox bottom clamp (bot=104/z) pulled the plate up off the head until the camera caught up; the hero plate is drawn at the exact head anchor every frame, never clamped */
if(viewBox&&!_heroPlate1108){const _cm1348=noStack?360:70; /* v1363 darya-label1367 live v1362 Darya half-cut no label: NPC plate margin 360, label never culled while body visible */if(px<viewBox.x0-_cm1348||px>viewBox.x1+_cm1348||py<viewBox.y0-_cm1348||py>viewBox.y1+_cm1348)return false; /* v1348 Darya label1348: NPC plate above head culled by 70px viewBox margin while body visible; noStack NPC labels keep wider margin */ /* v465 label stays anchored to its body; far/detached plates hidden */ const _px=px,_py=py; /* v1284 live v1282 floating labels root: viewBox clamping displaced plates away from their bodies near edges; label draws at its exact body anchor or not at all */if(Math.abs(_px-px)>(noStack?8:72)||Math.abs(_py-py)>(noStack?96:72))return false;px=_px;py=_py} /* v1247 guard label hidden by bottom clamp; shift up only, x glued */ /* v1116 body plate (noStack: hero/NPC/cat/companion/keeper) is glued to its body or hidden this frame; the viewport clamp used to drag it up to 72px off the head near screen edges, reading as a detached floating plate */
_labelSeen919.set(_dk919,_frame919);if(_isHeroPlate1332)window.__heroLabelFrame1350=_frame919; /* v1366 hero-label1367 stamp at paint */if(_labelSeen919.size>300)_labelSeen919.clear();
/* v1730 phone shots: building/NPC labels fell over hero name and each
   other. Non-hero plates shift up until clear of plates already drawn
   this frame and of the hero head plate; hero plate itself never moves. */
if(!_isHeroPlate1332){try{const _z1730=(typeof cam!=='undefined'&&cam&&cam.z)||1;
 const _sx1730=W/2+(px-cam.x)*_z1730,_sy1730=H/2+(py-cam.y)*_z1730;
 const _w1730=w*_z1730,_h1730=fs*1.28*_z1730;
 if(!window.__labelRects1730||window.__labelRects1730.f!==_frame919){window.__labelRects1730={f:_frame919,r:[]};
  const _hx1730=W/2+(hero.x-cam.x)*_z1730,_hy1730=H/2+(hero.y-cam.y)*_z1730-124*_z1730;
  window.__labelRects1730.r.push({x:_hx1730-70,y:_hy1730-14,w:140,h:28,hero:1})} /* v1732 hero rect once per frame, not per label */
 const _rects1730=window.__labelRects1730.r;
 for(let _try1730=0;_try1730<(noStack?1:4);_try1730++){ /* v1851 Arden label detached once: body plate never stack-shifted off its crown */ /* v1834 live v1833 labels detached up to 5 rows: body plate max one row above head, sign max three */ /* v1833 label separation more slots */ /* v1821 live v1820: labels overlapped when NPCs near hero (one slot only); body plate up to three slots, still glued above its own head */ /* v1732 video: labels still overlapped, more stack slots */
  const _cy1730=_sy1730-_try1730*(_h1730+4);
  if(!_rects1730.some(r=>Math.abs(r.x-_sx1730)<(r.w+_w1730)/2&&Math.abs(r.y-_cy1730)<(r.h+_h1730)/2)){
   py-=_try1730*(fs*1.28+4/_z1730);
   _rects1730.push({x:_sx1730,y:_cy1730,w:_w1730,h:_h1730});break}
  if(_try1730===(noStack?0:3)){py-=(noStack?0:3)*(fs*1.28+4/_z1730);
   _rects1730.push({x:_sx1730,y:_sy1730-(noStack?0:3)*(_h1730+4),w:_w1730,h:_h1730})}}
}catch(_){}}
if(noStack&&!_heroPlate1108){try{const _z1853=(typeof cam!=='undefined'&&cam&&cam.z)||1;let _sx1853=W/2+(px-cam.x)*_z1853,_sy1853=H/2+(py-cam.y)*_z1853;const _hw1853=w*_z1853/2+8,_hh1853=fs*1.62*_z1853/2+6;_sx1853=Math.max(_hw1853,Math.min(W-_hw1853,_sx1853));_sy1853=Math.max(64+_hh1853,Math.min(H-110-_hh1853,_sy1853));px=cam.x+(_sx1853-W/2)/_z1853;py=cam.y+(_sy1853-H/2)/_z1853}catch(_){}} /* v1853 live v1852 Nara label cut under HUD buttons, labels overlapped screen edge: body plate clamped inside the screen clear of HUD, still glued over its body */
/* v1426 label1426 live v1425 FPS12 gap61-90 js1.5-5 dom366 cv2: every plate re-rasterized rounded rect+stroke+Persian text each frame (software raster gap). Plate rendered once per text/size/accent into a sprite, then one drawImage; identical pixels, bounded cache, font-ready clears widths and sprites. */
const _lk1426=fs+'|'+(acc||'')+'|'+text;let _lc1426=(window.__labelSprites1426||(window.__labelSprites1426=new Map())).get(_lk1426);
if(!_lc1426){if(window.__labelSprites1426.size>160)window.__labelSprites1426.clear();_lc1426=document.createElement('canvas');_lc1426.width=Math.ceil(w)+6;_lc1426.height=Math.ceil(fs*1.62)+6 /* v1756 label descenders clipped */;const _lg1426=_lc1426.getContext('2d');_lg1426.fillStyle='#120c24f5' /* v1455 label readable: near-opaque plate */;_lg1426.beginPath();if(_lg1426.roundRect)_lg1426.roundRect(3,3,w,fs*1.62,9);else _lg1426.rect(3,3,w,fs*1.62);_lg1426.fill();_lg1426.strokeStyle=acc||'#d4af37';_lg1426.lineWidth=3;_lg1426.stroke();_lg1426.font='900 '+fs+'px Vazirmatn,Tahoma';_lg1426.lineJoin='round';_lg1426.strokeStyle='rgba(8,5,16,.95)';_lg1426.lineWidth=Math.max(3,fs*.2);_lg1426.direction=(/^[A-Za-z]/.test(text)||/[!?؟]\s*$/.test(text))?'ltr':'rtl';_lg1426.textAlign='center';_lg1426.textBaseline='middle';_lg1426.strokeText(text,3+w/2,3+fs*.82);_lg1426.fillStyle='#fff3c4'; /* v1859 live v1858 hero/Sena/Tala/Ella labels mirrored/garbled: plate stroke was drawn under inherited rtl before direction was set for the fill, two offset copies; direction+align set before both passes */ /* v1455 outlined bright label text */_lg1426.direction=(/^[A-Za-z]/.test(text)||/[!?؟]\s*$/.test(text))?'ltr':'rtl'; /* v1858 live v1857 Tala/Ella quest ! reversed: icon+Persian+marker plate under rtl put the marker on the wrong side; marker plates read icon, name, marker */ /* v1857 live v1856 hero label Eron reversed/cut: Latin-first plate under rtl bidi flipped order; direction follows first strong character, Persian plates stay rtl */ /* v1856 live v1855 Sena/Amon/Tala/Kian label order reversed and hero label reversed: mixed icon+Persian+! plate sprite needs explicit rtl bidi, transform unflip alone was not enough */ _lg1426.textAlign='center';_lg1426.textBaseline='middle';_lg1426.fillText(text,3+w/2,3+fs*.82);window.__labelSprites1426.set(_lk1426,_lc1426)}
if(viewBox&&!_heroPlate1108&&!noStack){if(py<viewBox.y0+fs*1.2||py>viewBox.y1+fs||px<viewBox.x0-w/2||px>viewBox.x1+w/2)return false;px=Math.max(viewBox.x0+w/2+8,Math.min(viewBox.x1-w/2-8,px))} /* v1834 small pink building sign clamped onto hero: sign above view hidden, never clamp-displaced onto body */ /* v1819 body plate glued to body or culled above, never clamp-displaced to screen top (floating Sara/Bram live v1818); sign plates keep edge clamp */
if(noStack&&!_isHeroPlate1332){try{const _z1852=(typeof cam!=='undefined'&&cam&&cam.z)||1;const _sy1852=H/2+(py-cam.y)*_z1852;if(_sy1852<66)py+=(66-_sy1852)/_z1852;else if(_sy1852>H-118)py-=(_sy1852-(H-118))/_z1852}catch(_){}} /* v1852 body labels cut under HUD/buttons at view edges: plate nudged inside the screen, still glued beside its head, never hidden */
x.save();try{const _tr1839=x.getTransform&&x.getTransform();if(_tr1839&&_tr1839.a<0){x.translate(2*px,0);x.scale(-1,1)}}catch(_){} /* v1839 live v1837 Eron/guest/Sena labels reversed: plate drawn under a flipped body transform; unflip around plate centre, text always readable */
x.drawImage(_lc1426,px-w/2-3,py-fs*1.5-3);x.restore();return true}
let T=0,presT=0;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{for(const k of Object.keys(labelW))delete labelW[k];if(window.__labelSprites1426)window.__labelSprites1426.clear()}); /* v389 measured widths use the real font */
function loadPlate(im,src,prio){im.decoding='async';try{im.fetchPriority=prio||'low'}catch(e){}im._tries=0;im._ready=false;im._decoded=false;
im._promise=new Promise(r=>im._resolve=r);
im._pendingSrc=src;im._started=false;
const attempt=()=>{if(im._ready)return; /* v1284 live v1282 environment disappears seconds later root: the 6s retry timer re-assigned src on an already-ready plate, unloading it; plateReady went false and the scene fell to brown/black empty. A ready plate is never retried/reloaded. */ im._started=true;im._tries++;clearTimeout(im._loadTimer);
im._loadTimer=setTimeout(()=>{if(!im._ready&&im._tries<4)attempt();else if(!im._ready){im._failed=true;im._resolve(im)}},6000); /* v1240 stalled plate retries in 6s, never holds area 20s x4 */
im.src=src+(im._tries>1?(src.includes('?')?'&':'?')+'retry='+im._tries:'') /* v742 query-less sheets retry */};
im.onload=()=>{im._ready=true;clearTimeout(im._loadTimer);
if(im.decode){let done=false;const fin=()=>{if(!done){done=true;im._decoded=true;im._resolve(im)}};im.decode().then(fin).catch(()=>{if(im.complete&&im.naturalWidth>0)fin()}); /* v1143 decode rejection on a broken plate never marks it ready: that marked-ready broken ground texture threw in createPattern and the fault frame painted flat green over river/cobble live v1142 */setTimeout(()=>{if(im.complete&&im.naturalWidth>0)fin()},700) /* v1235 live v1233/v1234 black/empty first load until reload: onload pixels are drawable, a slow decode() promise must not hold the main plate black for seconds */} /* v389 decode timeout cannot strand a fallback forever */
else{im._decoded=true;im._resolve(im)}};
im.onerror=()=>{clearTimeout(im._loadTimer);if(im._tries<4)setTimeout(attempt,700*im._tries);else{im._failed=true;im._resolve(im)}};
im._start=()=>{if(!im._started)attempt()};return im}
const plateReady=im=>{if(im&&im._start&&!im._started){window.__platesStarted=(window.__platesStarted||0)+1;im._start()}return!!(im&&im._ready&&im.complete&&im.naturalWidth>0)}; /* v1239 item8: onload pixels are drawable, main design shows complete first frame; waiting on decode() held the themed loading/simple frame up to 700ms+ then jumped. _decoded still tracked for warm completion */
/* v1114 entry first-paint root: loadPlate is lazy, so outside
   textures/atlases only started loading+decoding on the first
   outside draw frame -- entry showed a near-empty flat green
   scene at FPS 9-13, then everything popped in. When the saved
   place is outside, start those plates at boot (during entry,
   before the first frame) and hand the same Image objects to
   the outside module so decode is shared, never repeated. */
const OUTSIDE_WARM1114=['assets/outside-ground-city-v990.webp','assets/outside-ground-root-v990.webp','assets/outside-ground-grain-v990.webp','assets/outside-ground-iron-v990.webp','assets/outside-ground-stone-v997.webp','assets/outside-ground-water-v997.webp','assets/env-props-detailed-v235.webp','assets/outside-new-houses-v1009.webp'];
window.__outsideWarmImgs1114={};
function warmOutside1114(){/* v1474 fps1474 warmOutside fired all 8 high-priority plates at once at 20s incl 2048x4276 houses atlas (33MiB decoded) = phone hang; stagger one low-priority plate per 400ms, recheck FPS, houses atlas last */const q1474=OUTSIDE_WARM1114.filter(s=>s.indexOf('houses')<0&&!window.__outsideWarmImgs1114[s]) /* v1475 houses atlas 33MiB decoded never background-warmed; outside entry loads on demand */;let i1474=0;const step1474=()=>{if(i1474>=q1474.length)return;if((window.__fpsNow1373||60)<40){setTimeout(step1474,5000);return}const src1114=q1474[i1474++];if(!window.__outsideWarmImgs1114[src1114]){const im1114=loadPlate(new Image(),src1114,'low');window.__outsideWarmImgs1114[src1114]=im1114;plateReady(im1114)}setTimeout(step1474,400)};step1474()}
window.__warmOutside1114=warmOutside1114;
if(typeof S!=='undefined'&&S.pscene==='outside')warmOutside1114();
const cityPhoto=loadPlate(new Image(),'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
const heroAnim=loadPlate(new Image(),'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');plateReady(heroAnim); /* v1180 body sheet warm at boot, never name without body */
const npcAnim=loadPlate(new Image(),'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
const settlementPhotos={};function settlementPhoto(id,prio){if(!settlementPhotos[id])settlementPhotos[id]=loadPlate(new Image(),SETTLEMENTS[id].plate,prio);else if(prio==='high')try{settlementPhotos[id].fetchPriority='high'}catch(e){}return settlementPhotos[id]}
const npcGrounded=loadPlate(new Image(),'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');plateReady(npcGrounded);
/* v1150 loadPlate is lazy: core map plates only started on first draw, so first frame lacked hero/NPC/city content then popped in; start+decode them at boot */
for(const _p1150 of [cityPhoto,heroAnim,npcAnim,npcGrounded])plateReady(_p1150); /* v941 NPC bodies were labels only: 2.2MB sheet was low priority */
/* v1400 npc1400 early correct interior NPC before danger module 140:
   approved ash sheet 4x3 mapping (market=8 Ren, guest=4 Darya),
   largest alpha component only (detached neighbour fragments and
   baked shadow wings cleared, same cleanup as mature path), sole
   measured, shadow only with a real body, false while sheet decodes
   so callers paint no label/shadow/giant crop. */
const _npcEarlyMap1400={inn:0,clinic:1,alch:2,smith:3,guest:4,ench:5,temple:6,guard:7,market:8,pvp:9,stable:10,guild:11};
const _npcEarlyCache1400={};
function _npcEarlyCell1400(idx,sheet1401){
 if(_npcEarlyCache1400[idx])return _npcEarlyCache1400[idx];
 const _sheet1401=sheet1401||npcGrounded;
 if(!plateReady(_sheet1401))return null;
 const cw=_sheet1401.naturalWidth/4,ch=_sheet1401.naturalHeight/3;
 const c=document.createElement('canvas');c.width=Math.ceil(cw);c.height=Math.ceil(ch);
 const g=c.getContext('2d');if(!g)return null;
 const _idxN1401=typeof idx==='string'?parseInt(idx.slice(1),10):idx;g.drawImage(_sheet1401,(_idxN1401%4)*cw,Math.floor(_idxN1401/4)*ch,cw,ch,0,0,c.width,c.height);
 try{const im=g.getImageData(0,0,c.width,c.height),d=im.data,Wc=c.width,Hc=c.height;
  const seen=new Uint8Array(Wc*Hc);let best=null;
  for(let i0=0;i0<Wc*Hc;i0++){if(seen[i0]||d[i0*4+3]<=48)continue;
   const comp=[i0];seen[i0]=1;let head=0;
   while(head<comp.length){const q=comp[head++],qx=q%Wc,qy=(q/Wc)|0;
    if(qx>0&&!seen[q-1]&&d[(q-1)*4+3]>48){seen[q-1]=1;comp.push(q-1)}
    if(qx<Wc-1&&!seen[q+1]&&d[(q+1)*4+3]>48){seen[q+1]=1;comp.push(q+1)}
    if(qy>0&&!seen[q-Wc]&&d[(q-Wc)*4+3]>48){seen[q-Wc]=1;comp.push(q-Wc)}
    if(qy<Hc-1&&!seen[q+Wc]&&d[(q+Wc)*4+3]>48){seen[q+Wc]=1;comp.push(q+Wc)}}
   if(!best||comp.length>best.length)best=comp}
  if(!best)return null;
  const keep=new Uint8Array(Wc*Hc);for(const q of best)keep[q]=1;
  let x0=Wc,y0=Hc,x1=0,y1=0;
  for(let i0=0;i0<Wc*Hc;i0++){if(!keep[i0]){d[i0*4+3]=0;continue}
   const px=i0%Wc,py=(i0/Wc)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
  /* v1467 live v1466: early interior path still drew the v1455 V-split
     + boot ellipses (danger path fixed in v1466, this path was the one
     on screen). Painted cells carry styled legs/boots; untouched. */
  {let hx=0,hn=0;const bh0=Math.max(1,y1-y0);
   for(let py=y0;py<y0+bh0*.20;py++)for(let px=x0;px<=x1;px++)
    if(d[(py*Wc+px)*4+3]>48){hx+=px;hn++}
   c.__headCx1400=hn?hx/hn:(x0+x1)/2}
  const cxb=(x0+x1)/2;
  for(let yy=Math.max(y0,y1-30);yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){
   const o=(yy*Wc+xx)*4;
   if(d[o+3]>48&&Math.max(d[o],d[o+1],d[o+2])<44&&Math.abs(xx-cxb)>54)d[o+3]=0}
  g.putImageData(im,0,0);
  let sole=y1+1;const cx0=Math.floor(Wc*.32),cx1=Math.ceil(Wc*.68);
  for(let yy=y1;yy>y0;yy--){let n=0;for(let xx=cx0;xx<cx1;xx++)if(d[(yy*Wc+xx)*4+3]>48)n++;
   if(n>(cx1-cx0)*.04){sole=yy+1;break}}
  c.__bb1400={x0,y0,x1:x1+1,y1:y1+1};c.__sole1400=sole;
 }catch(e){return null}
 return _npcEarlyCache1400[idx]=c}
const settlementNpcAnim=loadPlate(new Image(),'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');plateReady(settlementNpcAnim); /* v1408 entry1408 TDZ root: __npcSheets1401 referenced settlementNpcAnim 20 lines before its const declaration, main threw before auth-ready on every load since v1401 */
window.__npcSheets1401={ash:npcGrounded,settlements:settlementNpcAnim}; /* v1401 npc1401 danger module shared the same decoded sheets, no duplicate download/decode */
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir,walking,phase){
 const _settle1401=typeof role==='string'&&role.startsWith('settle:');
 const idx=_settle1401?parseInt(role.slice(7),10):_npcEarlyMap1400[role];if(idx===undefined||!(idx>=0))return false;
 const cell=_npcEarlyCell1400(_settle1401?'s'+idx:idx,_settle1401?settlementNpcAnim:npcGrounded);if(!cell)return false;
 const bb=cell.__bb1400,bw=Math.max(1,bb.x1-bb.x0),bh=Math.max(1,bb.y1-bb.y0);
 const H=104,W=bw*H/bh;
 x.save();x.fillStyle='rgba(0,0,0,.34)';x.beginPath();
 x.ellipse(nx,ny-1.5,19,4,0,0,7);x.fill();x.restore();
 const soleShift=Math.min(12,Math.max(0,(bb.y1-(cell.__sole1400||bb.y1))*H/bh));
 const _a1528=(phase||0)*Math.PI*2;
 const _bob1528=walking?-Math.abs(Math.sin(_a1528))*2.6:-Math.sin(T*1.1+nx*.01)*.7;
 const _sway1528=walking?Math.sin(_a1528)*1.7:Math.sin(T*.55+nx*.01)*.7;
 x.save();x.translate(nx+_sway1528,ny+soleShift+_bob1528);
 x.rotate((walking?.035+Math.sin(_a1528)*.02:Math.sin(T*1.1+nx*.01)*.008)*(dir<0?-1:1));
 x.scale(dir<0?-1:1,walking?1+Math.cos(_a1528*2)*.008:1+Math.sin(T*1.1+nx*.01)*.006);
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=3;x.shadowOffsetY=2;
 /* v1533 complete approved cell head-to-boots at natural aspect:
    enlarged oval head crop deleted (big-head root), no split limbs. */
 x.drawImage(cell,bb.x0,bb.y0,bw,bh,-W/2,-H,W,H);
 x.restore();return H};
window.__npcEarly1400={map:_npcEarlyMap1400,correctCells:true,noLabelWithoutBody:true};
const skyNpcAnim1371=new Image();skyNpcAnim1371.decoding='async';skyNpcAnim1371.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='; /* v1371 sky NPC sheet lazy load, no first-paint preload FPS */
const regionPlates=new Map();const REGION_PLATE_CAP1239=8;
function regionPlateFor(key,prio){return null} /* v1767 Eron order: all 10 danger-region hub + 50 area map photos deleted completely; no plate is ever requested, scene uses plain fallback ground until redesign */
window.__regionPlateCache1239=()=>({size:regionPlates.size,cap:REGION_PLATE_CAP1239,keys:[...regionPlates.keys()]});
function regionPlate(){return regionPlateFor(scene)}
/* v1223 live v1222 reload transient black/simple seconds: saved
   region plate starts decoding at boot, before auth/entry, so the
   first world frame is the main painted design. */
try{if(typeof S!=='undefined'&&S&&sceneInfo(S.pscene)){plateReady(regionPlateFor(S.pscene,'high'));
  const _bi1239=sceneInfo(S.pscene),_nk1239=_bi1239.kind==='hub'?'z'+_bi1239.r+'_1':_bi1239.zi<5?'z'+_bi1239.r+'_'+(_bi1239.zi+1):_bi1239.r<10?'z'+(_bi1239.r+1)+'_1':null;
  if(_nk1239)plateReady(regionPlateFor(_nk1239,'high'))}}catch(e){} /* v1239 saved area + next area decode at boot, reload first frame complete */
const interiorPhotos={},_interiorOrder1427=[];function interiorPhoto(b,prio1520){const key=b.id;if(!interiorPhotos[key])interiorPhotos[key]=loadPlate(new Image(),(b.interior||('assets/interiors/'+b.id+'.webp')),prio1520||'high');const _io1427=_interiorOrder1427.indexOf(key);if(_io1427>=0)_interiorOrder1427.splice(_io1427,1);_interiorOrder1427.push(key);while(_interiorOrder1427.length>4){const _ev1427=_interiorOrder1427.shift();if(_ev1427!==key)delete interiorPhotos[_ev1427]}return interiorPhotos[key]} /* v1427 img1427 interior plates LRU cap4, current never evicted, dropped ref releases decoded bitmap; region plates already cap8, settlements 3 */
try{if(scene==='in'&&typeof curB!=='undefined'&&curB)plateReady(interiorPhoto(curB,'high'))}catch(e){} /* v1520 saved interior plate decodes at boot, not 15s after entry */
const warmQ=[],warmSeen=new Set();let warmActive=0,warmOn=false;
function queueWarm(key,get,front){if(warmSeen.has(key))return;warmSeen.add(key);const j={key,get};front?warmQ.unshift(j):warmQ.push(j);pumpWarm()}
function pumpWarm(){/* v1250 urgent danger loading: one background plate at a time; current/next high priority never compete with 3 decodes + modules on phone bandwidth */while(warmActive<1&&warmQ.length){const j=warmQ.shift();let im;try{im=j.get()}catch(e){warmSeen.delete(j.key);continue}
if(plateReady(im)&&im._decoded){warmSeen.delete(j.key);continue}warmActive++;const done=()=>{warmActive--;warmSeen.delete(j.key);setTimeout(pumpWarm,25)};(im._promise||Promise.resolve()).then(done)}} /* v1239 warmSeen cleared on completion: an evicted plate can warm again instead of being blocked forever */
function warmScene(key,front){if(SETTLEMENTS[key])queueWarm(key,()=>settlementPhoto(key),front);else if(sceneInfo(key))queueWarm(key,()=>regionPlateFor(key),front)}
function warmNeighbours(sc){const i=sceneInfo(sc);
if(SETTLEMENTS[sc]){warmScene(sc,true);return}
if(!i)return;
/* v1239 item8 priority: current, next area, hub, previous first;
   remaining zones queue behind at low priority so phone bandwidth
   and decode never compete with the frame being entered */
const next1239=i.kind==='hub'?'z'+i.r+'_1':i.zi<5?'z'+i.r+'_'+(i.zi+1):i.r<10?'z'+(i.r+1)+'_1':null;
const prev1239=i.kind==='zone'&&i.zi>1?'z'+i.r+'_'+(i.zi-1):null;
const front1239=[sc,next1239,'r'+i.r,prev1239].filter((k,ix,a)=>k&&a.indexOf(k)===ix);
for(let ix=front1239.length-1;ix>=0;ix--)warmScene(front1239[ix],true);
clearTimeout(window.__warmRest1250);window.__warmRest1250=setTimeout(()=>{for(let z=1;z<=5;z++){const k='z'+i.r+'_'+z;if(!front1239.includes(k))warmScene(k,false)}},30000) /* v1284 FPS idle warm later */} /* v1250 remaining areas idle-warm after current/next/hub/prev, still cached before arrival */
function warmNear(n){const dest={south:'grainfield',west:'rootwood',east:'ironhollow'};
if(n.type==='gate'){const d=dest[n.g.id];if(d)settlementPhoto(d,'high');else{regionPlateFor('r1','high');warmNeighbours('r1')}}
else if(n.type==='zoneGate'){regionPlateFor('z'+n.r+'_'+n.zi,'high');warmNeighbours('z'+n.r+'_'+n.zi)}
else if(n.type==='zoneNext'){const k=n.zi<5?'z'+n.r+'_'+(n.zi+1):'r'+(n.r+1);if(sceneInfo(k)){regionPlateFor(k,'high');warmNeighbours(k)}}
else if(n.type==='regionGate'&&sceneInfo(n.dest)){regionPlateFor(n.dest,'high');warmNeighbours(n.dest)}
else if(n.type==='entrance'&&n.b)interiorPhoto(n.b)}
function startWarm(){if(warmOn)return;warmOn=true;warmNeighbours(scene);pumpWarm()}
/* v1408 entry1408 noncritical plate warming deferred until after entry/create (20s idle fallback): auth+enter first, images follow */
(function(){const t1408=Date.now();const iv1408=setInterval(()=>{const cg1408=document.getElementById('createGate');if(window.__entered1272||(cg1408&&cg1408.classList.contains('show'))||Date.now()-t1408>=20000){clearInterval(iv1408);try{window.__boot1409.warmStartAt=Math.round(performance.now())}catch(_){}setTimeout(function _warmGate1418(){try{if((window.__fpsNow1373||60)<40){setTimeout(_warmGate1418,15000);return} /* v1419 warm decode only at FPS>=40, modules-done alone stole collapsing frame */}catch(e){}startWarm()},15000) /* v1418 fps1418 neighbour plate decode never competes with loader/low-FPS frame; starts when FPS recovers or modules done */}},250)})(); /* v1413 warm1413 plate warming 6s after entry, never steals first FPS window */setTimeout(function _warm1414(){try{if((window.__fpsNow1373||60)<40){setTimeout(_warm1414,30000);return}if(scene!=='outside')warmOutside1114()}catch(e){}},20000); /* v1414 warm1414 outside plate decode never steals a collapsing frame */ /* v1250 outside warm never steals danger-area bandwidth at entry */ /* v1150 neighbours+outside warm from boot/idle, not 6s after entry or at gate */
function shade(hex,amt){const n=parseInt(hex.slice(1),16);
return 'rgb('+clamp((n>>16)+amt,0,255)+','+clamp(((n>>8)&255)+amt,0,255)+','+clamp((n&255)+amt,0,255)+')'}
function drawBuilding(b,nearest){
if(nearest)label(b.x,b.y-150,b.icon+' '+b.name,b.acc)}
function drawBuildingFront(b,photo,mw,mh){ /* v207 facade depth */
if(!plateReady(photo))return;const f=b.fp,x0=f[0],x1=f[1],y0=b.y-46,y1=b.y+72;
if(hero.y>y1-6||hero.x<x0-30||hero.x>x1+30)return;
const kx=photo.naturalWidth/mw,ky=photo.naturalHeight/mh;
x.save();x.beginPath();x.rect(x0,y0,x1-x0,y1-y0);x.clip();
x.imageSmoothingEnabled=true;x.drawImage(photo,x0*kx,y0*ky,(x1-x0)*kx,(y1-y0)*ky,x0,y0,x1-x0,y1-y0);x.restore()}
let _fountainSprites1475=null;
function drawFountain(){const f=FOUNTAIN;const cy=f.y+62;
 /* v1475 fps1475 profile: fountain redrew 74 vector ops (clip +
    16 sparkle ellipses + 5 jet strokes) every frame. Same water
    is pre-rendered once as a 12-frame sprite cycle; per frame is
    one drawImage, animation and pixels preserved. */
 if(!_fountainSprites1475){_fountainSprites1475=[];
  for(let fr1475=0;fr1475<12;fr1475++){
   const c=document.createElement('canvas');c.width=192;c.height=150;
   const g=c.getContext('2d'),T0=fr1475/12*7.2;
   g.save();g.beginPath();g.ellipse(96,122,92,26,0,0,7);g.clip();
   g.fillStyle='rgba(64,160,190,.20)';g.fillRect(0,94,192,56);
   for(let i=0;i<16;i++){const px=24+((i*47+T0*22)%144),py=110+((i*23)%24);
    g.fillStyle='rgba(220,248,255,.38)';g.beginPath();g.ellipse(px,py,4.5,1.4,0,0,7);g.fill()}
   g.restore();
   g.strokeStyle='rgba(190,235,255,.5)';g.lineWidth=2;g.lineCap='round';
   for(const dx of[-34,-17,0,17,34]){g.beginPath();g.moveTo(96+dx*.3,2);
    g.quadraticCurveTo(96+dx*.8,52,96+dx*1.25,108+Math.sin(T0*6+dx)*1.5);g.stroke()}
   _fountainSprites1475.push(c)}}
 x.drawImage(_fountainSprites1475[Math.floor(T*10)%12],f.x-96,cy-122)}
function drawFrame(img,idx,px,py,h,dir,alpha,bob,tilt,opts){
/* v937 NPC-invisible root: gathering callers pass the options
   object as tilt; opts stayed undefined, cell/cols fell back to
   200/8 and the source rect fell outside the NPC sheet, so only
   labels showed. Accept opts in the tilt slot, guard tilt. */
if(tilt&&typeof tilt==='object'&&!opts){opts=tilt;tilt=0}
/* v941 body never waits for its own sheet: NPC sheets share the
   19x160 layout, so the decoded sister sheet stands in. */
/* v1400 npc1400 live v1399 first frame Ren label+detached shadow no body, Darya giant cropped pixel body: redesigned NPC sheets are 4x3 cells, old fallback assumed deleted 19x160 layout (market idx190 -> sy1600 beyond 1344 sheet = shadow+label only; guest idx76 = arbitrary giant crop) and sister-sheet substitution drew wrong bodies. Substitution deleted; bounds guard below returns false before any shadow/label. */
if(!isFinite(tilt))tilt=0;
if(!plateReady(img))return false; /* v1398 npc1398 live v1397 reload labels+shadows only, bodies absent 10s: contact shadow painted before the sheet-ready check and callers labelled anyway; no body = no shadow, caller suppresses label until the sprite lands */
const o=opts||{},cell=o.cell||200,cols=o.cols||8,w=h;
{const _sx=(idx%cols)*cell+2,_sy=Math.floor(idx/cols)*cell+3;if(_sx<0||_sy<0||_sx+cell-4>img.naturalWidth||_sy+cell-6>img.naturalHeight)return false} /* v1400 npc1400 source rect outside sheet = no body, no shadow, no label */
x.save();x.globalAlpha=(alpha===undefined?1:alpha);

const ph=o.phase||0,feet=o.feet||(o.moving?[0,1].map(k=>{const a=ph*Math.PI*2+k*Math.PI;
return{dx:Math.sin(a)*h*.11*(dir<0?-1:1),lift:Math.max(0,Math.cos(a))}}):
[{dx:-h*.07,lift:0},{dx:h*.07,lift:0}]);
for(const f of feet){x.fillStyle='rgba(0,0,0,'+(.66-f.lift*.16)+')'; /* v1128 live archer contact shadow weak/absent, feet on ring top edge: planted foot shadow firmer+wider, lifted foot fades more so planting reads */
x.beginPath();x.ellipse(px+f.dx+1,py+1.5,h*.165,h*.048,0,0,7);x.fill()} /* v1124 contact shadow firm and glued at the ground point, lifted foot fades */
x.restore();
const drawOne=(id,a)=>{if(a<=0)return;
if(!plateReady(img)){return} /* v1372 no vector placeholder: detailed sprite only, shadow/label until decoded */
x.save();x.globalAlpha=(alpha===undefined?1:alpha)*a;
x.translate(px+(o.sway||0),py-(bob||0)+1.5); /* v1125 planted foot seated in ring band */ /* v1124 sprite bottom = py-bob-~1: planted foot on ring/ground, never floating above it */if(tilt)x.rotate(tilt);
x.scale((dir<0?-1:1)*(o.sx||1),o.sy||1);
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium' /* v1476 high-quality resample per living sprite per frame is a phone raster cost; medium at <=112px bodies is visually identical, sharpness kept */ /* v1376 smoothing follows FPS */ /* v1209 live FPS3-7: low resample while severe */; /* v1040 low-FPS bodies medium, sharp returns sustained */
const ix=2,iy=3,sx=(id%cols)*cell+ix,sy=Math.floor(id/cols)*cell+iy,sw=cell-2*ix,sh=cell-2*iy;
if(o.walk120&&o.moving&&typeof walkFrame1386==='function'){const wf=walkFrame1386(img,[0,0,sw,sh],sx,sy,o.walk120,ph),scx=w/cell,scy=h/cell;x.drawImage(wf.c,-w/2+w*ix/cell-wf.pad*scx,-h+h*iy/cell-wf.pad*scy,w*sw/cell+wf.pad*2*scx,h*sh/cell+wf.pad*2*scy)} /* v1388 npc120: NPCs get same 120 distinct walk frames as hero, one drawImage, shared bounded LRU */
else x.drawImage(img,sx,sy,sw,sh,-w/2+w*ix/cell,-h+h*iy/cell,w*sw/cell,h*sh/cell);x.restore()};
const mix=clamp(o.mix||0,0,1);drawOne(idx,1-mix);
if(o.next!==undefined&&mix>0)drawOne(o.next,mix);
x.globalAlpha=1;return true}
const GAIT=[0,1.3,2.05,3.05,3.9,5.2,5.95,6.95,7.8];
function gaitPos(phase){const p=((phase%7.8)+7.8)%7.8;
for(let i=0;i<8;i++)if(p<GAIT[i+1])return i+(p-GAIT[i])/(GAIT[i+1]-GAIT[i]);return 7.99}
function seqFrame(seq,pos,blend){const n=seq.length,p=((pos%n)+n)%n,i=Math.floor(p),f=p-i;
return{idx:seq[i],next:seq[(i+1)%n],mix:(blend||0)*(f<.68?0:(f-.68)/.32)} /* v207: no frame ghosting while walking/running */}
function gait1122(phase,run){/* v1122 living gait from the real 8-frame sheets: two footfalls per cycle, body rises between plants and settles on each plant, hips counter-sway, frame blend only at the change so arms/legs never pop or ghost */
const a=phase*Math.PI*2,plant=Math.cos(a*2);
const pos=((phase*8)%8+8)%8,fr=Math.floor(pos),f=pos-fr;
return{fr,next:(fr+1)%8,mix:f<.80?0:(f-.80)/.20*.42, /* v1128 less frame ghost: run read sliding */
bob:Math.abs(Math.sin(a))*(run?1.9:1.1), /* v1125 live run feet floated above ring */ /* v1124 live bob excessive + feet floated above ring: amplitude halved, planted foot stays on ground point */
sway:Math.sin(a)*(run?2.6:1.7),
sy:1-plant*(run?.016:.010),sx:1+plant*(run?.010:.006)}}
function heroFrame(){const st=S.heroStyle?1:0;
if(hero.actionT>0){const q=1-hero.actionT/.45;
return{idx:64+(st?5:2),bob:Math.sin(q*Math.PI)*2.2,sway:Math.sin(q*Math.PI)*3*hero.dir,sy:1+Math.sin(q*Math.PI)*.012,sx:1-Math.sin(q*Math.PI)*.008}}
if(hero.moving){const g=gait1122(hero.phase,hero.running);
const row=(hero.face==='e'||hero.face==='w')?st*2+(hero.running?1:0):4+st*2+(hero.face==='s'?0:1);
return{idx:row*8+g.fr,next:row*8+g.next,mix:g.mix,bob:g.bob,sway:g.sway,sy:g.sy,sx:g.sx,phase:hero.phase,moving:true,running:hero.running}}
const breath=Math.sin(T*1.85)*.5+.5,shift=Math.sin(T*.31)*.5+.5;
/* v1126 live v1125 north/south always read east side profile:
   base idle returned the side cell 64 whatever the facing, so
   stopping after north/south (and every end-of-drag screenshot)
   snapped to side. Idle now keeps the real front/back row. */
return{idx:(hero.face==='s'||hero.face==='n')?
(4+st*2+(hero.face==='s'?0:1))*8:64+(st?3:0),mix:0,bob:breath*.7,sway:(shift-.5)*2.2+Math.sin(T*.72)*.5,sy:1+breath*.009,sx:1-breath*.004}}

/* v1372 unified detailed hero: approved mature sprite preloaded before
   entry; base, interior repaint and emergency path all draw this same
   body. No vector/guarantee/fallback placeholder exists in final draw.
   Gunner uses one unified body+rifle sprite with visible fingers on
   grip/trigger and supporting hand; no floating gun overlay. */
const heroMature1372=new Image();heroMature1372.decoding='async';heroMature1372.fetchPriority='high';heroMature1372.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const heroGunner1372=new Image();heroGunner1372.decoding='async';heroGunner1372.fetchPriority='high';heroGunner1372.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const heroRifle1373=new Image();heroRifle1373.decoding='async';heroRifle1373.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const heroBrute1469=window.__heroBrute1471||(window.__heroBrute1471=new Image());heroBrute1469.decoding='async';heroBrute1469.fetchPriority='high';let _bruteRetry1471=0;heroBrute1469.onerror=()=>{if(_bruteRetry1471++<6)setTimeout(()=>{heroBrute1469.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=&cb='+Date.now()},400*_bruteRetry1471)};if(!heroBrute1469.src)heroBrute1469.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='; /* v1470 full plate torso/arms/thighs/sabatons, proportionate two-hand rifle; retry deploy-race HTML, never permanent bare fallback */
const heroRaceAtlas1441=new Image();heroRaceAtlas1441.decoding='async';heroRaceAtlas1441.fetchPriority='high';heroRaceAtlas1441.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='; /* v1442 one body: exact balanced race cell from first frame, never hash-row green body then ice cell after late module */
window.__heroRaceAtlas1441=heroRaceAtlas1441;
window.__heroSpriteReady1372=Promise.all([heroMature1372,heroGunner1372,heroRifle1373,heroRaceAtlas1441,heroBrute1469].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve()));
function drawDetailedHero1372(px,py,targetH,dir,phase,moving,running){ /* v1390 run1390 distinct 120-frame run cycle, not faster walk */
 const gunner=(typeof S!=='undefined'&&S.cls==='gunner');
 const im=gunner?heroGunner1372:heroMature1372;
 if(!im.complete||!im.naturalWidth)return false;
 const race=String((typeof S!=='undefined'&&(S.race1257||S.race))||'human').toLowerCase();
 const raceIds1441=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
 const raceIdx1441=raceIds1441.indexOf(race);
 /* v1464 item1 live v1463 panda-mask/wide torso/stick legs/blue feather
    armour: the balanced race cell (ice = sheer female gown, alpha~56)
    is no longer the hero body at all. Approved mature class body is the
    base for every race (natural head, solid plate/cloth, thick legs and
    boots painted in); race identity = body family row + subtle tint +
    horns/ears/wings accessory in the late module, never a squeezed,
    cropped or recoloured gown cell and never a synthetic face. */
 const female1464=!!(S.custom1257&&S.custom1257.gender==='زن');
 let row=/^(orc|goblin|troll|oni|minotaur|lizard|bear|wolf)$/.test(race)?1
  :/^(archdemon|vampire|shadow|lava)$/.test(race)?3
  :/^(highelf|darkelf|angel|fairy|dryad|naga|kitsune|eagle|cat|rabbit|fox|deer|mushroom|ice|star)$/.test(race)?(female1464?2:0):0;
 const tint1464='none'; /* v1465 tint filter washed armour blue-grey, removed */
 const col={gunner:0,warrior:1,wizard:2,assassin:3,paladin:4,ranger:5,monk:3,priest:2,shaman:2,summoner:2}[(typeof S!=='undefined'&&S.cls)||'gunner']??0;
 const crops=[[2,158,468,476],[472,154,458,474],[952,160,362,474],[1308,152,482,488]]; /* v1373 crops end before neighbour figure: no green/dark sliver */
 const brute1469=gunner&&row===1&&heroBrute1469.complete&&heroBrute1469.naturalWidth;if(gunner&&row===1&&!brute1469)return false; /* v1471 live v1470 bare forearms/thighs/toes = old gunner crop drawn while full-plate sprite still loading; never old fallback, preload+retry lands exact sprite */const src=brute1469?[0,0,heroBrute1469.naturalWidth,heroBrute1469.naturalHeight]:gunner?crops[row]:[col*(im.naturalWidth/6),row*(im.naturalHeight/4),im.naturalWidth/6,im.naturalHeight/4];
 const H=targetH||96,W=src[2]*H/src[3];
 const ph=phase||0,pose1380=window.__walkPose1380(ph,moving),bob=pose1380.bob,sway=pose1380.sway;
 /* v1380 feet1380: crop soles sit 14/476 above crop bottom; body shifted
    so soles land exactly on py-bob, ring/shadow centre = py (ground
    point, never bobs). Head axis measured at crop x .374, so dest is
    shifted right by .13W: head/feet axis = px, label centred on head. */
 x.save();x.globalAlpha=1;x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(px,py-2,Math.min(34,W*.30),5,0,0,7) /* v1382 ring1382 shadow+ring centre seated on soles */;x.fill();x.restore();
 x.save();x.globalAlpha=1;x.translate(px+sway,py-bob);x.rotate(pose1380.lean*(dir<0?-1:1));x.scale(dir<0?-1:1,1);
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(window.__fpsNow1373||60)>=47?'high':'medium';
 const dw=brute1469?src[2]*H/src[3]:gunner?W*.98:W,dx0=brute1469?-dw*.60:gunner?-dw*.374:-dw/2 /* v1384 width1384 live v1382 too broad/heavy body150 shoulders85 vs Ren95/65: dw .98W body~108 shoulders~60 same height */,dy0=-H; /* v1469 bbox-normalized feet on anchor */ /* v1382 width1382 live v1381 shoulders narrower than Ren/Darya: crop body is only 200/468 of crop width, 1.38W body=69px at H112; dx0 puts head axis (crop .374) exactly on px so label centres */
 /* v1465 clean final composite: prescaled whole mature sprite only.
    No gun erase, no rifle overlay, no walk bands, no tint: painted
    face/armour/legs/boots/gun exactly as approved, bob/lean unified. */
 const _bc1465=window.__heroBase1465||(window.__heroBase1465={});
 const _bk1465=brute1469?'b1471':gunner?'g'+row:'m'+row+'c'+col;
 let body1380=_bc1465[_bk1465];
 if(!body1380){const _t1469=document.createElement('canvas');_t1469.width=src[2];_t1469.height=src[3];
  const _tg1469=_t1469.getContext('2d');_tg1469.drawImage(brute1469?heroBrute1469:im,src[0],src[1],src[2],src[3],0,0,src[2],src[3]);
  let _bx0=0,_by0=0,_bx1=src[2],_by1=src[3];
  try{const _d1469=_tg1469.getImageData(0,0,_t1469.width,_t1469.height).data;_bx0=_t1469.width;_by0=_t1469.height;_bx1=0;_by1=0;
   for(let _yy=0;_yy<_t1469.height;_yy++)for(let _xx=0;_xx<_t1469.width;_xx++)if(_d1469[(_yy*_t1469.width+_xx)*4+3]>30){if(_xx<_bx0)_bx0=_xx;if(_xx>_bx1)_bx1=_xx;if(_yy<_by0)_by0=_yy;if(_yy>_by1)_by1=_yy}
   _bx1++;_by1++;if(_bx1<=_bx0||_by1<=_by0){_bx0=0;_by0=0;_bx1=src[2];_by1=src[3]}}catch(_){}
  body1380=document.createElement('canvas');body1380.height=192;body1380.width=Math.max(1,Math.round((_bx1-_bx0)*192/(_by1-_by0)));
  const _bg1465=body1380.getContext('2d');_bg1465.imageSmoothingEnabled=true;_bg1465.imageSmoothingQuality='high';
  _bg1465.drawImage(_t1469,_bx0,_by0,_bx1-_bx0,_by1-_by0,0,0,body1380.width,body1380.height);_bc1465[_bk1465]=body1380}
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium' /* v1476 hero resample medium, see drawFrame */;
 const _dw1469=body1380.width*H/body1380.height,_dx1469=brute1469?-_dw1469*.60:gunner?-_dw1469*.374:-_dw1469/2;x.drawImage(body1380,0,0,body1380.width,body1380.height,_dx1469,dy0,_dw1469,H);
 x.restore();window.__heroPainted1332=performance.now();window.__heroDetailed1372={gunner,row,col,H,W:Math.round(W),at:Date.now()};return true}

const _walkFrames1386={},_walkOrder1387=[];
function walkFrame1386(body,src,bsx,bsy,key,ph,running){
 /* v1387 walk120: Eron ordered >=100 distinct walk frames. 120 phases
    per body, each leg/heel/arm/bob pose distinct; frames render lazily
    at half scale into a bounded 40-entry LRU so FPS/memory stay safe. */
 const q=((Math.floor((((ph%1)+1)%1)*120+1e-6))%120),ck=key+'|'+q;
 if(_walkFrames1386[ck])return _walkFrames1386[ck]; /* v1395 fps1395 live v1394 dips54-58: LRU hit did indexOf+splice+push over up to 512 entries for hero+every NPC every frame; FIFO eviction, 512 still fits the 120-phase cycles, zero per-hit array churn */
 const pad=90,c=document.createElement('canvas');
 const _ws1389=src[2]>300?.25:.5;c.width=Math.ceil((src[2]+pad*2)*_ws1389);c.height=Math.ceil((src[3]+pad*2)*_ws1389);
 const g=c.getContext('2d');g.scale(_ws1389,_ws1389); /* v1389 quarter-scale hero frames: 162px wide >=110px display, sharp, 4x less memory/build cost */
 const atk1391=running==='attack',ap1391=q/120,t=q/120*Math.PI*2,s=atk1391?Math.sin(ap1391*Math.PI*2-Math.PI/2):Math.sin(t),co=Math.cos(t),amp1390=running===true?1.55:atk1391?1.25:1,flight1390=running===true?Math.max(0,Math.sin(t*2))*src[3]*.022:0; /* v1391 attack: anticipation lean-back, strike lunge/twist, recovery; v1390 run flight */
 const lunge1391=atk1391?(ap1391<.25?-ap1391/.25*.018:ap1391<.48?-.018+(ap1391-.25)/.23*.075:.057*(1-(ap1391-.48)/.52))*src[2]:0,twist1391=atk1391?(ap1391<.25?-ap1391/.25*.07:ap1391<.48?-.07+(ap1391-.25)/.23*.20:.13*(1-(ap1391-.48)/.52)):0;
 const split=.54,knee=.80,ov=src[2]*.03;
 g.save();g.translate(pad-s*src[2]*.012*amp1390+lunge1391,pad-Math.abs(Math.cos(t))*src[3]*.012*amp1390-flight1390-(atk1391?Math.sin(ap1391*Math.PI)*src[3]*.014:0));
 g.rotate(s*.038*amp1390+(running===true?.045:0)+twist1391); /* v1391 attack torso twist + v1390 forward run lean */ /* v1389 arms1389 live v1386 arms/torso rigid: banded upper body, shoulders counter-sway vs hips */
 /* v1398 cage1398 live v1397 black cage/strands/specks moving east: three horizontally offset torso bands opened dark seams; upper body ONE piece small counter-sway, arm swing in rifle/pose, legs keep cycle */
 g.drawImage(body,bsx,bsy,src[2],src[3]*split+6,-s*src[2]*.018*amp1390,0,src[2],src[3]*split+6);
 g.drawImage(body,bsx+src[2]*.42,bsy+src[3]*split,src[2]*.16,src[3]*(1-split),src[2]*.42,src[3]*split,src[2]*.16,src[3]*(1-split)); /* v1400 cage1400 live v1399 black cage/strands around weapon/counter moving east: rotated leg halves opened V gap showing counter verticals through body; centre coat strip unrotated behind legs closes gap, 120 phases unchanged */
 for(const sd of[1,-1]){
  const hipX=src[2]*(sd>0?.40:.60),hipY=src[3]*split;
  const lx=sd>0?bsx:bsx+src[2]/2-ov,dx=sd>0?0:src[2]/2-8;
  g.save();g.translate(hipX,hipY-Math.max(0,co*sd)*src[3]*.018*amp1390);g.rotate(sd*s*.16*amp1390); /* v1387 heel lift alternates with stride */
  g.drawImage(body,lx,bsy+src[3]*split,src[2]/2+ov,src[3]*(knee-split),
   dx-hipX,0,src[2]/2+8,src[3]*(knee-split));
  g.translate(0,src[3]*(knee-split));g.rotate(-sd*Math.max(0,s*sd)*.18*amp1390);
  g.drawImage(body,lx,bsy+src[3]*knee,src[2]/2+ov,src[3]*(1-knee),
   dx-hipX,0,src[2]/2+8,src[3]*(1-knee));
  g.restore()}
 g.restore();
 const fr={c,pad,q};_walkFrames1386[ck]=fr;_walkOrder1387.push(ck);
 while(_walkOrder1387.length>512) /* v1389 fps1389 live v1386 FPS avg22: 40-entry LRU vs 120-phase cycle = miss+canvas alloc EVERY frame; 512 fits hero+NPC cycles, quarter-scale large bodies bounds memory */{const old=_walkOrder1387.shift();delete _walkFrames1386[old]}
 return fr}
window.__walkFrames1386=_walkFrames1386;
window.__walkPose1380=function(ph,moving){const s=Math.sin((ph||0)*Math.PI*2);
 return moving?{legSwing:s*11,armSwing:-s*5,sway:s*2.6,bob:Math.abs(Math.cos((ph||0)*Math.PI*2))*2.4,lean:s*.05} /* v1384 deep1384 readable leg/arm cycle */
  :{legSwing:0,armSwing:0,sway:s*.5,bob:0,lean:0}}; /* v1382 walk1382 bigger alternating swing; idle soles planted, never below ring */
const _gunnerBody1380={};
function gunnerBody1380(im,src,row){ /* v1381 hero1381 live v1380 hero+label invisible root: 7-arg drawImage threw TypeError every frame before body/label; 9-arg now, any failure falls back to plain sprite so hero always visible. Cached once per race row, never per frame */
 if(_gunnerBody1380[row])return _gunnerBody1380[row];
 try{
 const c=document.createElement('canvas');c.width=src[2];c.height=src[3];
 if(!c.width||!c.height)return im;
 const g=c.getContext('2d');if(!g)return im;
 g.drawImage(im,src[0],src[1],src[2],src[3],0,0,src[2],src[3]);
 g.globalCompositeOperation='destination-out';g.beginPath();
 /* v1382 barrel1382 live v1381 thin diagonal sliver remained: erase receiver+barrel below horizontal rifle, grip hand (x<205) and support fingers (254-304,230-264) spared; simulated on sheet before applying */
 const sx=src[2]/468,sy=src[3]/476,poly1382=pts=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]*sx,p[1]*sy):g.moveTo(p[0]*sx,p[1]*sy));g.closePath();g.fill()};
 poly1382([[205,225],[468,272],[468,320],[306,264],[304,230],[254,230],[252,250],[215,245]]);
 poly1382([[215,190],[282,198],[268,242],[220,242]]);
 if(c.width>256){const s1420=document.createElement('canvas');s1420.width=256;s1420.height=Math.round(c.height*256/c.width);
const sg1420=s1420.getContext('2d');sg1420.imageSmoothingEnabled=true;sg1420.imageSmoothingQuality='high';
sg1420.drawImage(c,0,0,s1420.width,s1420.height);return _gunnerBody1380[row]=s1420} /* v1420 fps1420 hero source 468px downscaled to ~64 backing px every frame in software raster; one-time 256px prescale, still >3x display backing, sharp */
return _gunnerBody1380[row]=c}catch(e){return im}} /* v1381 visible whole hero beats clever erase */
window.__drawDetailedHero1372=drawDetailedHero1372;window.__drawDetailedHero1373=drawDetailedHero1372; /* v1375 alias root: danger called undefined 1373, gunner no-op + 96px emergency won live v1374 */
function drawHeroRing(){if(window.__heroFallbackAt1332&&performance.now()-window.__heroFallbackAt1332<1200 /* v1332 shadow suppress spans low-FPS frames, no separate oval north */)return; /* v1332 attached shadow only1332: world ring/shadow at hero coords while fallback body clamped elsewhere; fallback draws attached ring+contact shadow, world one suppressed */x.save();x.setLineDash([]); /* v1319 live v1318 yellow hex platform + separate shadow root: small soft contact shadow under feet + thin ellipse ring only */
/* v1320 separate far shadow root: ring only here, one contact shadow in drawHero */
x.strokeStyle='rgba(20,14,4,.55)';x.lineWidth=5;x.beginPath();x.ellipse(hero.x,hero.y-3,42,5.5,0,0,7);x.stroke();x.strokeStyle='rgba(255,225,77,.95)';x.lineWidth=3.2;x.beginPath();x.ellipse(hero.x,hero.y-3,42,5.5,0,0,7) /* v1821 live v1820: ring read below feet near wall (depth cover ate top arc); ring seated on feet, flatter */ /* v1374 ring1374 live v1373 feet on upper edge: ring centre seated at feet, flatter ellipse */ /* v1373 ring centre under feet, not below */;x.stroke(); /* v1353 ring1353: ring was 27x7 thin under 148px body and unclear live v1351; wider gold ring with dark under-stroke, attached at feet */x.restore()}
function drawHero(alpha){if(!entranceAnim)alpha=1;const f=heroFrame();
 if(drawDetailedHero1372(hero.x,hero.y,scene==='in'?112:108,hero.dir,hero.moving?hero.phase:T*.18,hero.moving&&!hero.blocked1389,hero.running&&!hero.blocked1389)){label(hero.x,hero.y-118, /* v1455 label close above head, readable size */(typeof profileName!=='undefined'&&profileName)||S.heroName||'قهرمان','#ffd75e',20,true);return}
 return; /* v1372 sprite gate: never vector placeholder while decoding */
 const turn=hero.turnT>0?Math.sin((.22-hero.turnT)/.22*Math.PI):0;
drawFrame(window.__heroPaintedSheet314?window.__heroPaintedSheet314():heroAnim,f.idx,hero.x,hero.y,112,hero.dir /* v1223 hero readable full body, not tiny */ /* v903 live v902: hero was twice baked plate people; exact plate scale */,alpha,f.bob,
hero.lean+turn*.018*hero.dir+(f.tilt||0),{next:f.next,mix:f.mix,sway:f.sway,sx:(f.sx||1)*(1-turn*.1),sy:f.sy||1,phase:f.phase,moving:f.moving,running:f.running});
label(hero.x,(typeof viewBox!=='undefined'&&viewBox?Math.max(hero.y-116,viewBox.y0+(viewBox.top||0)+26):hero.y-116), /* v1226 live v1225 hero plate clipped under HUD at top edge: seat below HUD, still at head */ /* v1223 plate glued to bigger hero head */ /* v1110 live v1109: plate still read drifting up off the head while moving/stopping south; sprite head top is hero.y-92 (cell alpha top 8/200 at h96), so the anchor seats 4px closer and the plate bottom meets the head at phone and desktop zoom, never floating above it */(typeof profileName!=='undefined'&&profileName)||S.heroName||'قهرمان','#ffd75e',17,true); /* v553 hero name plate */
for(const d of hero.dust){const q=d.a/.55;if(q>=1)continue;if(scene!=='city')d.grass=false; /* v1861 no grass stroke can paint indoors/transition */
x.fillStyle='rgba(240,230,210,'+(.28*(1-q))+')';x.beginPath();
x.ellipse(d.x-hero.dir*q*10,d.y-q*3,5+q*9,2.5+q*3.5,0,0,7);x.fill();
if(d.grass&&scene==='city'&&!entranceAnim&&!solidAt(d.x,d.y)){x.strokeStyle='rgba(90,180,90,' /* v1860 green dashes in water/interior: grass strokes only on free city ground, never water/transition/interior */+(.32*(1-q))+')'; /* v1859 live v1858 green dashes on guardhouse floor + scattered outdoor: dust grass strokes planted outdoors kept painting after entry; never indoors, softer outdoor */x.lineWidth=2;
for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(d.x+k*5,d.y+2);x.quadraticCurveTo(d.x+k*7,d.y-7,d.x+k*11,d.y-11-q*4);x.stroke()}}}}
const NPC_BASE=[0,4,8,12,16,20,24,28,32,36,39];
function npcStateRaw1531(n){
const rest=1.1+n.seed*.9,talk=1.5+hash(n.seed,31)*1.1,work=1.7+hash(n.seed,37)*1.2;
/* v1377 distinct NPC waypoint routes: each seed has own triangle
   route (work point -> north errand -> south return), distance phase */
const _wp1377=[[n.home-n.range,n.homeY],
 [n.home+n.range*(.1+n.seed*.45),n.homeY-(30+n.seed*42)],
 [n.home+n.range,n.homeY+(16+n.seed*30)]];
const _seg1377=[0,1,2].map(i=>{const a=_wp1377[i],b=_wp1377[(i+1)%3];
 return Math.hypot(b[0]-a[0],b[1]-a[1])});
const _route1377=_seg1377[0]+_seg1377[1]+_seg1377[2];
const walkT=_route1377/92,pause=.9+n.seed*.8;
const cycle=rest+talk+work+walkT+pause;
const c=((T*n.tempo+n.t*2.3)%cycle+cycle)%cycle;
if(c<rest)return{mode:'idle',x:_wp1377[0][0],y:_wp1377[0][1],dir:1,q:c/rest};
if(c<rest+talk)return{mode:'talk',x:_wp1377[0][0],y:_wp1377[0][1],dir:hero.x>_wp1377[0][0]+28?1:hero.x<_wp1377[0][0]-28?-1:1,q:(c-rest)/talk};
if(c<rest+talk+work)return{mode:'work',x:_wp1377[0][0],y:_wp1377[0][1],dir:1,q:(c-rest-talk)/work};
let t=c-rest-talk-work;
if(t<walkT){let walked=t*92,seg=0;
 while(seg<2&&walked>_seg1377[seg]){walked-=_seg1377[seg];seg++}
 const a=_wp1377[seg],b=_wp1377[(seg+1)%3],q=_seg1377[seg]?walked/_seg1377[seg]:0;
 return{mode:'walk',x:a[0]+(b[0]-a[0])*q,y:a[1]+(b[1]-a[1])*q,
  dir:b[0]>=a[0]?1:-1,phase:(t*92)/132,route:_wp1377}}
return{mode:'idle',x:_wp1377[0][0],y:_wp1377[0][1],dir:1,q:0}}
function npcState(n){const st=npcStateRaw1531(n);
 /* v1533 NPC wander never inside a building body (Liora inside
    alchemy ~22% of cycle, sunk under front): ground at base+26,
    entrance notch preserved by __cityBody993 itself. */
 try{const t=window.__cityBody993&&window.__cityBody993(st.x,st.y);
  if(t)st.y=t.body.base+26}catch(e){}
 return st}
const SETTLE_ROW={'امید':0,'تالا':1,'وارو':2,'وسا':3,'داران':4,'نیما':5,'سورین':6,'کاوه':7,'روها':8,'بوران':9,'دامدار':2,'اره‌کش':5,'گیاه‌شناس':3,'سرکارگر معدن':7,'گاری‌ساز':9,'نگهبان منطقه':7,'نگهبان اتاق باس':8,'فروشنده نان':1,'فروشنده میوه':3,'فروشنده پارچه':6,'فروشنده ابزار':5,'فروشنده گل':3,'فروشنده عسل':6,'فروشنده سنگ':9,'فروشنده کتاب':0};
function drawNpc(n){const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
const settle=n.scene!=='city',row=settle?(SETTLE_ROW[n.b.npc]||0):B.indexOf(n.b),base=row*19;
const breath1122=Math.sin(T*1.35*n.tempo+n.t)*.5+.5;
let f={idx:base,bob:breath1122*.8,sway:Math.sin(T*.45*n.tempo+n.t)*.9,sy:1+breath1122*.007,sx:1-breath1122*.003};
if(st.mode==='talk'){const gesture=Math.sin(st.q*Math.PI*3+n.seed*4);
const nod1122=Math.max(0,Math.sin(st.q*Math.PI*6+n.seed*4));
f={idx:gesture>.05?base+1:base,bob:nod1122*1.1,sway:gesture*1.3*n.dir,sy:1+nod1122*.006,sx:1-nod1122*.003};
}else if(st.mode==='work'){const burst=Math.sin(st.q*Math.PI*4+n.seed*3);
const strike1122=Math.max(0,burst);
f={idx:burst>-.15?base+2:base+1,bob:strike1122*1.8,sway:burst*1.7*n.dir,sy:1-strike1122*.012,sx:1+strike1122*.007};
}else if(st.mode==='walk'){const g1122=gait1122(st.phase,false);
f={idx:base+3,next:base+3+g1122.next,mix:g1122.mix,bob:g1122.bob*1.15,sway:g1122.sway*n.dir,sy:g1122.sy,sx:g1122.sx,phase:st.phase,moving:true};
n.px=n.x;n.py=n.y}
if(st.mode!=='walk'&&Math.abs(hero.x-n.x)<300&&Math.abs(hero.y-n.y)<260)n.dir=hero.x>=n.x?1:-1; /* v1122 idle/talk/work NPC turns to face the hero instead of staring past him */
const _np1276=window.__animFrames1276?window.__animFrames1276.poseForEntity('npc',st.mode==='walk'?'walk':st.mode==='talk'?'talk':st.mode==='work'?'work':'idle',(st.phase||0)+n.t):null; /* v1276 NPC frames: entity pose language in real draw path */
const _npcBody1401=window.__drawInteriorNpcEarly1400&&window.__drawInteriorNpcEarly1400(n.x,n.y,settle?'settle:'+row:n.b.id,n.dir,st.mode==='walk',st.phase||0); /* v1401 npc1401 base city/settlement NPC old 19x160 indices on 4x3 sheet = giant crop/label-only before danger module; correct cell sole painter, label only with body */
const q=S.quests[n.b.id];const _qm=n.b.infoOnly?'':!q||q.state==='done'?' !':q.state==='ready'?' ?':'';
if(_npcBody1401&&(dist(n.x,n.y,hero.x,hero.y)<470||_qm===' ?'))label(n.x+(settle?[-5,5,-10,-8,-11,-6,-2,6,-9,-8][row]:-11)*n.dir+(f.sway||0),n.y-116, /* v1455 NPC label close above head */ /* v1118 per-row measured head anchor: settlement sheet headCx by row (alpha>40 centroid, all 19 cells) is 73.6/85.8/68/70/66.2/73.2/77.2/86.9/69.1/69.9, so one -7 offset was wrong-signed for rows 1 and 7 (Niloofar row7 head sits +6 world px right of centre, her plate sat left/beside it); offsets above are (headCx-80)*.825 per row, mirrored by dir; city sheet keeps -11; plate bottom ~2px above measured head top (v1116) */n.b.icon+' '+n.b.npc+_qm,n.b.acc,23,true) /* v1455 NPC label readable at live size */} /* v465 near NPC plate only, anchored above body */ /* v389 full NPC name with quest marker on the same plate, never a separate floating ! */
function drawCat(c){const walking=c.pause<=0;
const f=walking?seqFrame(c.c===0?[43,44,43,44]:[47,45,47,46],c.phase,0):{idx:c.c===0?44:45};
drawFrame(npcAnim,f.idx,c.x,c.y,72,c.dir,1,
walking?Math.max(0,Math.sin(c.phase*Math.PI/2))*1.6:Math.sin(T*1.1+c.a)*.45,
walking?.018*c.dir:0,{next:f.next,mix:f.mix,sway:walking?Math.sin(c.phase*Math.PI/2)*1.1*c.dir:0});
if(dist(c.x,c.y,hero.x,hero.y)<300)label(c.x,c.y-84,(c.name1247||(c.name1247=['پشمک','برفی','زغالی','عسلی','نقره‌ای','دودی'][CATS.indexOf(c)%6])) /* v1247 each cat own name */,'#ffd75e',16,true)} /* v465 cat named when near */
function catGround(px,py){return !solidAt(px,py)&&!solidAt(px-18,py)&&!solidAt(px+18,py)&&!solidAt(px,py-10)&&!solidAt(px,py+10)}
function updateCat(c,dt){c.a+=dt;
if(scene!==c.scene)return;
if(!catGround(c.x,c.y)){c.x=c.home[0];c.y=c.home[1];c.tx=c.x;c.ty=c.y;c.pause=.6;return}
if(c.pause>0){c.pause-=dt;return}
const d=dist(c.x,c.y,c.tx,c.ty);
if(d<8||!catGround(c.tx,c.ty)){c.pause=1.4+hash(Math.floor(T)+c.c*17,41)*3.2;
for(let k=0;k<10;k++){const tx=clamp(c.box[0]+hash(Math.floor(T*2)+c.c*31+k*7,43)*(c.box[1]-c.box[0]),c.box[0],c.box[1]);
const ty=clamp(c.box[2]+hash(Math.floor(T*3)+c.c*37+k*11,47)*(c.box[3]-c.box[2]),c.box[2],c.box[3]);
if(catGround(tx,ty)){c.tx=tx;c.ty=ty;break}}
return}
const sp=creatureStats('pet',1,'ranger').derived.speed*6*clamp(d/70,.35,1) ,vx=(c.tx-c.x)/d*sp,vy=(c.ty-c.y)/d*sp;
let moved=false;
if(catGround(c.x+vx*dt,c.y)){c.x+=vx*dt;moved=true}
if(catGround(c.x,c.y+vy*dt)){c.y+=vy*dt;moved=true}
if(!moved){c.tx=c.x;c.ty=c.y;c.pause=.8;return}
c.dir=vx>=0?1:-1;c.phase+=sp*dt/19}
function drawGateGlow(g){
const d=dist(hero.x,hero.y,g.x,g.y);if(d>430)return;
if(window.__heroBehind1395){return} /* v1693 gate label only on interact button, never duplicated in world */ /* v1395 ring1395 live v1394 bright stretched ring detached on gate roof/wall edge: gate glow ellipse + near ring painted bright over the roof while hero behind gate piece; both suppressed while behind, hero ring ghosts with body */
const a=clamp(1-d/430,0,1)*(.16+Math.sin(T*3)*.04); /* v319 soft gate glow, no ghost plate */
x.fillStyle='rgba(255,190,80,'+a+')';x.beginPath();
x.ellipse(g.x,g.y,g.id==='west'||g.id==='east'?32:46,g.id==='west'||g.id==='east'?48:33,0,0,7);x.fill(); /* v1237 smaller gate glow */
} /* v1693 duplicate gate label removed at root */
function paintPlateView1415(photo,cam,mw,mh,bg){
const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
if(!plateReady(photo)){x.fillStyle=bg;x.fillRect(vx,vy,cam.viewW,cam.viewH)} /* v1243 no full-view fill under plate (FPS + edge band) */
if(plateReady(photo)){const kx0=photo.naturalWidth/mw,ky0=photo.naturalHeight/mh;x.imageSmoothingEnabled=true;
 /* v1827 live v1826 lower-edge vertical stretch strip: 3px edge rows
    stretched over the whole overscroll margin. Margins now mirror the
    real edge pixels at natural scale, never stretched. */
 const _ex0=Math.max(0,vx),_ey0=Math.max(0,vy),_ex1=Math.min(mw,vx+cam.viewW),_ey1=Math.min(mh,vy+cam.viewH);
 x.fillStyle=bg;
 if(vx<0)x.fillRect(vx,vy,-vx,cam.viewH);if(vx+cam.viewW>mw)x.fillRect(mw,vy,vx+cam.viewW-mw,cam.viewH);
 if(vy<0)x.fillRect(vx,vy,cam.viewW,-vy);if(vy+cam.viewH>mh)x.fillRect(vx,mh,cam.viewW,vy+cam.viewH-mh);
 if(_ex1>_ex0&&_ey1>_ey0){
  if(vx<0){const w=Math.min(-vx,mw);x.save();x.scale(-1,1);x.drawImage(photo,0,_ey0*ky0,w*kx0,(_ey1-_ey0)*ky0,0,_ey0,w,_ey1-_ey0);x.restore()}
  if(vx+cam.viewW>mw){const w=Math.min(vx+cam.viewW-mw,mw);x.save();x.translate(2*mw,0);x.scale(-1,1);x.drawImage(photo,(mw-w)*kx0,_ey0*ky0,w*kx0,(_ey1-_ey0)*ky0,mw-w,_ey0,w,_ey1-_ey0);x.restore()}
  if(vy<0){const h=Math.min(-vy,mh);x.save();x.scale(1,-1);x.drawImage(photo,_ex0*kx0,0,(_ex1-_ex0)*kx0,h*ky0,_ex0,0,_ex1-_ex0,h);x.restore()}
  if(vy+cam.viewH>mh){const h=Math.min(vy+cam.viewH-mh,mh);x.save();x.translate(0,2*mh);x.scale(1,-1);x.drawImage(photo,_ex0*kx0,(mh-h)*ky0,(_ex1-_ex0)*kx0,h*ky0,_ex0,mh-h,_ex1-_ex0,h);x.restore()}}}
const ix0=Math.max(0,vx),iy0=Math.max(0,vy),ix1=Math.min(mw,vx+cam.viewW),iy1=Math.min(mh,vy+cam.viewH);
if(ix1<=ix0||iy1<=iy0)return;
const kx=photo.naturalWidth/mw,ky=photo.naturalHeight/mh;
x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(window.__fpsNow1373||60)>=25?'medium':'low' /* v1562 rebuild resample capped medium: high full-overscan resample was the 497ms entry spike; medium is the proven city quality under 55fps, detail unchanged */ /* v1415 collapse resample low */ /* v1393 fps1393 live v1392 city dips 48-55 under strict 60: high resample of the full plate quad every frame is the largest single GPU cost; medium while under 55, high returns sustained (same rule interiors already use) */ /* v1235 centre soft/painterly */
x.drawImage(photo,ix0*kx,iy0*ky,(ix1-ix0)*kx,(iy1-iy0)*ky,ix0,iy0,ix1-ix0,iy1-iy0)}
/* v1415 fps1415 same raster root as interior v1414 in every plate
   scene (city/settlement/region/outside): full plate+margins
   resampled every frame. Exact-camera backdrop cache, 1:1 blit
   smoothing off; camera move repaints exactly as before. */
let _plateCache1415=null,_plateKey1415='',_plateCam1420=null;
function drawPlateView(photo,cam,mw,mh,bg){
 if(!plateReady(photo))return paintPlateView1415(photo,cam,mw,mh,bg);
 /* v1420 fps1420 exact-camera key rebuilt the full plate on every
    micro camera move (walking = rebuild every frame). Overscan
    cache: paint view+48 backing px margin once, blit shifted by
    the exact camera delta, rebuild only past 32px drift. Pixels
    identical, no resample while walking/idle. */
 const PAD1420=192,sc1420=cam.z*DPR; /* v1695 movement worst-FPS root: 96px overscan rebuilt (canvas copy+strip resample) every ~58 world units walked; 192px halves rebuild rate, pixels identical */ /* v1564 overscan 96: cache area ~30% smaller, strip rebuilds cheaper, identical pixels */
 const dx1420=_plateCam1420?(cam.x-_plateCam1420.x)*sc1420:0;
 const dy1420=_plateCam1420?(cam.y-_plateCam1420.y)*sc1420:0;
 const key=(photo.currentSrc||photo.src||'')+'|'+Math.round(cam.viewW)+'|'+
  Math.round(cam.viewH)+'|'+mw+'x'+mh+'|'+cv.width+'x'+cv.height;
 if(key!==_plateKey1415||Math.abs(dx1420)>176||Math.abs(dy1420)>176){ /* v1564 drift threshold inside overscan */
  const _same1562=key===_plateKey1415&&_plateCache1415&&_plateCam1420;
  _plateKey1415=key;_plateCam1420={x:cam.x,y:cam.y};
  if(!_plateCache1415)_plateCache1415=document.createElement('canvas');
  if(_plateCache1415.width!==cv.width+PAD1420*2)_plateCache1415.width=cv.width+PAD1420*2;
  if(_plateCache1415.height!==cv.height+PAD1420*2)_plateCache1415.height=cv.height+PAD1420*2;
  const g=_plateCache1415.getContext('2d');
  g.setTransform(1,0,0,1,0,0);
  /* v1562 lag root: drift rebuild repainted the whole view+384px
     overscan at high smoothing in one frame (497ms spike). Same-key
     drift now shifts the cached pixels 1:1 and repaints only the
     newly exposed strips under clip; identical pixels, ~4x less
     raster per rebuild. First build / size change still full. */
  let _clip1562=null;
  if(_same1562&&(dx1420||dy1420)){
   const _sx1562=Math.round(dx1420),_sy1562=Math.round(dy1420),_W1562=_plateCache1415.width,_H1562=_plateCache1415.height;
   g.globalCompositeOperation='copy';g.drawImage(_plateCache1415,-_sx1562,-_sy1562);g.globalCompositeOperation='source-over';
   _clip1562=[];
   if(_sx1562>0)_clip1562.push([_W1562-_sx1562,0,_sx1562,_H1562]);else if(_sx1562<0)_clip1562.push([0,0,-_sx1562,_H1562]);
   if(_sy1562>0)_clip1562.push([0,_H1562-_sy1562,_W1562,_sy1562]);else if(_sy1562<0)_clip1562.push([0,0,_W1562,-_sy1562]);
  }else g.clearRect(0,0,_plateCache1415.width,_plateCache1415.height);
  try{const m1420=x.getTransform();g.save();if(_clip1562){g.beginPath();for(const r1562 of _clip1562)g.rect(r1562[0],r1562[1],r1562[2],r1562[3]);g.clip()}g.setTransform(m1420.a,m1420.b,m1420.c,m1420.d,m1420.e+PAD1420,m1420.f+PAD1420)}catch(e){}
  const mainCtx1415=x;x=g;
  const mx1420=PAD1420/sc1420;
  try{paintPlateView1415(photo,{x:cam.x,y:cam.y,viewW:cam.viewW+mx1420*2,viewH:cam.viewH+mx1420*2},mw,mh,bg)}finally{x=mainCtx1415;try{g.restore()}catch(e){}}
  window.__plateCache1415={key,builds:(window.__plateCache1415?.builds||0)+1,hits:window.__plateCache1415?.hits||0,strips:(window.__plateCache1415?.strips||0)+(_clip1562?1:0)}}
 else if(window.__plateCache1415)window.__plateCache1415.hits++;
 x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;
 x.drawImage(_plateCache1415,PAD1420+(cam.x-_plateCam1420.x)*sc1420,PAD1420+(cam.y-_plateCam1420.y)*sc1420,cv.width,cv.height,0,0,cv.width,cv.height);x.restore()} /* v1564 exact viewport source-rect blit: overscan pixels are never rastered per frame */
window.__safeEnt1286=e=>{x.save();try{e.f()}catch(err){window.__sceneFault1286=String(err&&err.message||err);window.__sceneFaultCount1286=(window.__sceneFaultCount1286||0)+1}finally{try{x.restore()}catch(_){}x.globalAlpha=1;x.globalCompositeOperation='source-over';if(x.shadowBlur)x.shadowBlur=0}}; /* v1475 shadow state write only when set (25 entities/frame) */ /* v1286 live environment disappears root: one faulting entity (NPC/companion/monster/label) threw through the whole scene draw seconds after modules settled, and the frame catch painted the brown/navy gradient over the already-drawn market/danger environment, leaving hero + floating labels on empty gradient. Entities are fault-isolated now; the environment persists. */
function drawCity(cam){
if(plateReady(cityPhoto)){drawPlateView(cityPhoto,cam,WORLD.w,WORLD.h,'#141d18')} else{x.fillStyle='#2a3a2a';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)} /* v1533 no loading overlay during play; entities draw, plate swaps in */
for(const g of GATES)drawGateGlow(g);
if(near){let p=[hero.x,hero.y+6];
if(near.type==='entrance')p=[near.b.x,near.b.y+42];
else if(near.type==='fountain')p=[FOUNTAIN.x,FOUNTAIN.y+165];
else if(near.type==='gate')p=[near.g.x,near.g.y+34];
else if(near.type==='npc'){p=null} /* v1393 ring1393 live v1392 second yellow ring at Arden feet read as detached hero ring; NPC plate + hero ring are the markers, target ellipse only for entrance/fountain/gate */
if(p){x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();
x.ellipse(p[0],p[1],25+Math.sin(T*5)*2,8+Math.sin(T*5)*1,0,0,7);x.stroke()}}
/* v1394 ring1394 exactly one hero ring in the hero depth pass below, occluded/faded exactly with the body behind building/gate/NPC, never bright over roof/arch */
const ents=[];
for(const b of B){ents.push({y:b.y,x:b.x,f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b===b)});ents.push({y:b.y+72,x:b.x,f:()=>drawBuildingFront(b,cityPhoto,WORLD.w,WORLD.h)})}
ents.push({y:FOUNTAIN.y+60,x:FOUNTAIN.x,f:drawFountain});
if(window.__worldProps1393)for(const _wp1393 of window.__worldProps1393)ents.push({y:_wp1393.y,x:_wp1393.x,f:()=>window.__drawWorldProp1393(_wp1393)}); /* v1393 collision1393/depth1393 live v1392 props painted after the whole city pass, so a fence/planter north of the hero covered his feet and he read as standing ON it; props are depth-sorted entities now, south props in front, north props behind */
for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
for(const c of CATS)if(c.scene===scene)ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
for(const rp of remotePlayers.values())ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}}); /* v1394 ring1394 ring+body same depth pass */ /* v1305 depth tie-break */ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0))); /* v1305 depth: south entity in front, hero/NPC overlap exact */
const vy0=cam.y-cam.viewH/2-320,vy1=cam.y+cam.viewH/2+220;
const vx0=cam.x-cam.viewW/2-320,vx1=cam.x+cam.viewW/2+320;
for(const e of ents)if(e.y>vy0&&e.y<vy1&&(e.x===undefined||(e.x>vx0&&e.x<vx1)))window.__safeEnt1286(e);
for(const b of B)if(near&&near.type==='entrance'&&near.b===b)label(b.x,b.y-150,b.icon+' '+b.name,b.acc);
}
function drawSettlement(cam){const st=SETTLEMENTS[scene],photo=settlementPhoto(scene);
if(plateReady(photo)){drawPlateView(photo,cam,2048,2027,'#141d18')} else{x.fillStyle='#2a3a2a';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)} /* v1533 no loading overlay */
if(near){let p=[hero.x,hero.y+6];
if(near.type==='entrance')p=[near.b.x,near.b.y+42];
else if(near.type==='center')p=[st.center[0],st.center[1]+st.center[2]+35];
else if(near.type==='returnGate')p=[st.gate[0],st.gate[1]+34];
else if(near.type==='npc'){p=null} /* v1393 ring1393 no second ring at NPC feet */
if(p){x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();x.ellipse(p[0],p[1],25+Math.sin(T*5)*2,8+Math.sin(T*5)*1,0,0,7);x.stroke()}
if(near.type==='returnGate')label(st.gate[0],st.gate[1]-150,'🏰 برگشت به شهر خاکستر','#ffd75e')} /* v1394 ring1394 ring in hero depth pass */
const ents=[];
for(const b of placeBuildings()){ents.push({y:b.y,x:b.x,f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b.id===b.id)});ents.push({y:b.y+72,x:b.x,f:()=>drawBuildingFront(b,photo,2048,2027)})}
for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
for(const rp of remotePlayers.values())if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}}); /* v1394 ring1394 ring+body same depth pass */ /* v1305 depth tie-break */ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0))); /* v1305 depth: south entity in front, hero/NPC overlap exact */
const vy0=cam.y-cam.viewH/2-320,vy1=cam.y+cam.viewH/2+220,vx0=cam.x-cam.viewW/2-320,vx1=cam.x+cam.viewW/2+320;
for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)window.__safeEnt1286(e)}
function drawRegionScene(cam){const i=sceneInfo(),R=REGIONS[i.r-1],photo=regionPlate(),sz=sceneSize();
if(plateReady(photo)){drawPlateView(photo,cam,sz.w,sz.h,'#171426')} else{const bg1250=['#6b5436','#3a6e5e','#7d94b0','#a08a68','#b08a4e','#2e6b52','#7a6e58','#7a3a22','#8aa8c4','#5a4478'][i.r-1];x.fillStyle=bg1250;x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);x.fillStyle='rgba(255,243,208,.28)';for(let q1250=0;q1250<36;q1250++){x.beginPath();x.ellipse((q1250*197)%sz.w,(q1250*149)%sz.h,54,20,q1250,0,7);x.fill()}} /* v1250 playable first frame: hero/gates/monsters draw while main page finishes, then complete page swaps in; never stuck loading text */
const gates=i.kind==='hub'?[...ZONE_GATES.map((g,zi)=>({x:g[0],y:g[1],t:'⬆️ '+fa(zi+1)+'. '+R.zones[zi]})),{x:1024,y:1780,t:i.r===1?'🏰 شهر خاکستر':'⬅️ منطقه '+fa(i.r-1)}]
:[{x:1024,y:1780,t:'⬇️ مرکز منطقه '+fa(i.r)},{x:1024,y:300,t:i.zi<5?'⬆️ محدوده '+fa(i.zi+1):i.r<10?'➡️ منطقه '+fa(i.r+1):'👑 پایان'}];
const gateDs=gates.map(g=>dist(hero.x,hero.y,g.x,g.y)),gateMin=Math.min(...gateDs);
gates.forEach((g,gi)=>{const d=gateDs[gi];if(d>620)return;
x.fillStyle='rgba(255,190,80,'+(clamp(1-d/620,0,1)*(.30+Math.sin(T*3)*.07))+')';x.beginPath();x.ellipse(g.x,g.y,46,30,0,0,7) /* v1244 live large fire/gate ring smaller */;x.fill();
if(d<430&&d===gateMin)label(g.x,g.y-112,g.t,'#ffd75e',20)})
if(near&&near.x!==undefined){x.strokeStyle=near.type==='mob'?'#ff5a5a':'#ffd75e';x.lineWidth=4;x.beginPath();
x.ellipse(near.x,near.type==='mob'?near.y+8:near.y+34,25+Math.sin(T*5)*2,8+Math.sin(T*5)*1,0,0,7);x.stroke()} /* v1394 ring1394 ring in hero depth pass */
const ents=[];
if(i.kind==='zone'){const z=zoneObj(i.r,i.zi);curZone=z;
MOB_POINTS.slice(0,mobCount(i.zi)).forEach((mp,mi)=>{if(defeatedMobs[i.r+'-'+i.zi+'-'+mi]>Date.now())return;
ents.push({y:mp[1],x:mp[0],f:()=>{const my=mp[1]+Math.sin(T*2+i.r*3+i.zi+mi)*5;
shadow(mp[0],my+8,48);x.strokeStyle='rgba(255,90,90,.75)';x.lineWidth=3.5;x.beginPath();
x.ellipse(mp[0],my+8,50+Math.sin(T*3+mi)*4,17+Math.sin(T*3+mi)*1.5,0,0,7);x.stroke();
const md=monsterDef(i.r,i.zi,mi),rim=mi===5?'#ffcf4d':mi===4?'#c07aff':'#ff5a5a',bob=Math.sin(T*2.2+mi*1.7)*3;
if(md&&drawMonsterSprite(md,mp[0],my+8,mi>=4?190:150)){label(mp[0],my-(mi>=4?196:158),md.name+' — '+md.rankName+' — سطح '+fa(z.lv+(mi>=4?1:mi%2)),'#ff8a8a',near&&near.type==='mob'&&near.z.mi===mi?22:19);return}
const grd=x.createRadialGradient(mp[0]-13,my-50+bob,7,mp[0],my-34+bob,48);
grd.addColorStop(0,'#4a2140f2');grd.addColorStop(.7,'#2a1230f2');grd.addColorStop(1,'#170a20f5');
x.fillStyle=grd;x.beginPath();x.arc(mp[0],my-34+bob,45,0,7);x.fill();
x.strokeStyle=rim;x.lineWidth=4;x.stroke();x.strokeStyle='rgba(255,233,168,.5)';x.lineWidth=1.6;
x.beginPath();x.arc(mp[0],my-34+bob,39,0,7);x.stroke();
x.font='64px Vazirmatn,Tahoma';x.textAlign='center';x.textBaseline='middle';
x.shadowColor='#000';x.shadowBlur=(window.__fpsNow1373||60)>=25?6:0;x.fillText(z.mobIcon,mp[0],my-30+bob);x.shadowBlur=0; /* v1426 shadow1426 blur text gated under collapse */
label(mp[0],my-94,z.mobIcon+' '+z.mob+' — سطح '+fa(z.lv+(mi>=4?1:mi%2)),'#ff8a8a',near&&near.type==='mob'&&near.z.mi===mi?22:19)}})})}
for(const rp of remotePlayers.values())if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}}); /* v1394 ring1394 ring+body same depth pass */ /* v1305 depth tie-break */ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0))); /* v1305 depth: south entity in front, hero/NPC overlap exact */
const vy0=cam.y-cam.viewH/2-320,vy1=cam.y+cam.viewH/2+220,vx0=cam.x-cam.viewW/2-320,vx1=cam.x+cam.viewW/2+320;
for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)window.__safeEnt1286(e);
const my2=hero.y-136+Math.sin(T*3.2)*5;
x.fillStyle='#ffd75e';x.strokeStyle='#3a2400';x.lineWidth=2;x.beginPath();
x.moveTo(hero.x-13,my2);x.lineTo(hero.x+13,my2);x.lineTo(hero.x,my2+20);x.closePath();x.fill();x.stroke()}
function drawInteriorRoom603(b,z){ /* v600 rich interior while photo loads: separate floor/wall/rug/counter/shelves/lanterns, never a blank page */
const grd=x.createLinearGradient(0,-700,0,2460);grd.addColorStop(0,'#3a2a1e');grd.addColorStop(.34,'#6d4b2c');grd.addColorStop(1,'#8a6238');x.fillStyle=grd;x.fillRect(-900,-900,z.w+1800,3560); /* v1393 edge1393 fallback room ground covers full viewBox incl margins before plate decode, no navy CSS gradient */
x.fillStyle='rgba(43,28,18,.92)';x.fillRect(0,0,z.w,330);x.fillStyle=b.acc;x.globalAlpha=.16;x.fillRect(0,318,z.w,14);x.globalAlpha=1;
x.strokeStyle='rgba(46,29,16,.42)';x.lineWidth=3;for(let py=390;py<1760;py+=92){x.beginPath();x.moveTo(0,py);x.bezierCurveTo(z.w*.3,py-12,z.w*.7,py+12,z.w,py);x.stroke()}
for(let px=90;px<z.w;px+=170){x.strokeStyle='rgba(255,220,160,.10)';x.beginPath();x.moveTo(px,340);x.lineTo(px-40,1760);x.stroke()}
x.fillStyle='rgba(92,28,38,.88)';x.beginPath();x.ellipse(z.cx,1220,z.w*.34,330,0,0,7);x.fill();x.strokeStyle=b.acc;x.lineWidth=7;x.beginPath();x.ellipse(z.cx,1220,z.w*.30,292,0,0,7);x.stroke();
for(const sx of [120,z.w-300]){x.fillStyle='#4a301c';x.beginPath();x.moveTo(sx,430);x.lineTo(sx+180,410);x.lineTo(sx+168,760);x.lineTo(sx+12,780);x.closePath();x.fill();
for(let r=0;r<3;r++){x.fillStyle='#7a5632';x.fillRect(sx+16,500+r*92,148,14);for(let i=0;i<4;i++){x.fillStyle=[b.acc,'#d8c49a','#7a9a5a','#9a5a7a'][(i+r)%4];x.beginPath();x.ellipse(sx+42+i*36,478+r*92,13,24,0,0,7);x.fill()}}}
x.fillStyle='#5a3a20';x.beginPath();x.moveTo(z.cx-330,1010);x.lineTo(z.cx+330,1010);x.lineTo(z.cx+292,1135);x.lineTo(z.cx-292,1135);x.closePath();x.fill();x.fillStyle='#9a6d3d';x.beginPath();x.ellipse(z.cx,1012,338,34,0,0,7);x.fill();
for(const lx of [z.cx-430,z.cx+430]){const lg=x.createRadialGradient(lx,520,8,lx,520,190);lg.addColorStop(0,'rgba(255,205,110,.55)');lg.addColorStop(1,'rgba(255,205,110,0)');x.fillStyle=lg;x.beginPath();x.arc(lx,520,190,0,7);x.fill();x.fillStyle='#2c1c10';x.fillRect(lx-5,390,10,92);x.fillStyle='#ffcf7a';x.beginPath();x.ellipse(lx,520,24,36,0,0,7);x.fill()}}
function drawInteriorProp603(kind,px,py,acc){ /* v601 sparse depth prop entity with contact shadow */
x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(px,py+8,58,15,0,0,7);x.fill();x.save();x.translate(px,py);
if(kind==='crate'){x.fillStyle='#8a6238';x.beginPath();x.moveTo(-52,-72);x.lineTo(48,-84);x.lineTo(58,0);x.lineTo(-44,4);x.closePath();x.fill();x.strokeStyle='#5a3a20';x.lineWidth=6;x.strokeRect(-42,-70,88,66);x.beginPath();x.moveTo(-42,-70);x.lineTo(46,-4);x.moveTo(46,-70);x.lineTo(-42,-4);x.stroke()}
else if(kind==='barrel'){x.fillStyle='#7a4f2a';x.beginPath();x.moveTo(-38,-92);x.quadraticCurveTo(-58,-42,-40,2);x.lineTo(40,2);x.quadraticCurveTo(58,-42,38,-92);x.closePath();x.fill();x.strokeStyle='#3f2814';x.lineWidth=7;for(const yy of[-78,-42,-8]){x.beginPath();x.moveTo(-46,yy);x.quadraticCurveTo(0,yy+10,46,yy);x.stroke()}x.fillStyle='#a87a48';x.beginPath();x.ellipse(0,-92,38,12,0,0,7);x.fill()}
else if(kind==='plant'){x.fillStyle='#8a4a32';x.beginPath();x.moveTo(-34,-38);x.lineTo(34,-38);x.lineTo(24,2);x.lineTo(-24,2);x.closePath();x.fill();x.strokeStyle='#3f7a3a';x.lineWidth=7;x.lineCap='round';for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(0,-38);x.quadraticCurveTo(i*24,-92,i*34,-118-Math.abs(i)*8);x.stroke();x.fillStyle=i%2?acc:'#69a84f';x.beginPath();x.ellipse(i*34,-122-Math.abs(i)*8,17,9,i*.5,0,7);x.fill()}}
else{x.fillStyle='#5a3a20';x.beginPath();x.ellipse(0,-62,78,22,0,0,7);x.fill();x.fillRect(-62,-62,16,62);x.fillRect(46,-62,16,62);x.fillStyle=acc;x.beginPath();x.ellipse(-24,-78,24,13,0,0,7);x.fill();x.fillStyle='#e8dcc0';x.beginPath();x.ellipse(28,-76,18,11,0,0,7);x.fill()}
x.restore()}
function drawInterior(){const b=curB,z=indoorSize(),im=interiorPhoto(b);
if(!plateReady(im)){x.fillStyle='#2a1c12';x.fillRect(-900,-900,3208,3560)} /* v1816 FPS: giant fill under the ready plate every frame deleted; plate cache below covers the whole view incl margins */ /* v1393 edge1393 live v1392 navy strip bottom + dark smudge top on first interior frame: base fill was navy #1b122b and margins beyond the plate showed it; warm ground covers beyond any viewBox from frame one */
if(plateReady(im)&&viewBox){drawPlateView(im,{x:(viewBox.x0+viewBox.x1)/2,y:(viewBox.y0+viewBox.y1)/2,viewW:viewBox.x1-viewBox.x0,viewH:viewBox.y1-viewBox.y0,z:viewBox.z},z.w,1760,'#2a1c12')} /* v1816 FPS live v1815 inside 7-16: interior plate was the one plate scene still resampled full-view every frame; same exact-camera overscan cache + 1:1 blit as city/settlement/region, identical pixels, no detail deleted */
else drawInteriorRoom603(b,z)
const _inY=y=>!viewBox||(y>viewBox.y0-60&&y<viewBox.y1+60);
if(_inY(150))label(z.cx,150,b.icon+' '+b.npc+' — '+b.name,b.acc,24,true);
if(_inY(255))b.sec.forEach((s,i)=>label(z.cx+(i-1)*(z.w/3.35),255,b.icon+' '+s,b.acc,20,true));
const frames=b.frames||null,kRow=frames?(SETTLE_ROW[b.npc]||0):B.indexOf(b),base=kRow*19,fr=i=>base+i,keeperImg=frames?settlementNpcAnim:npcGrounded;
const keeperQ=(T*.22+B.indexOf(b)*.37)%1;
const keeperF=keeperQ<.52?seqFrame([fr(2),fr(1)],T*.55,0):seqFrame([fr(1),fr(0)],T*.40,0);
const kp=z.keeper,gp=z.guest;
const guestCycle=(T*.085+B.indexOf(b)*.19)%1;
const guestTravel=guestCycle<.4?ease(guestCycle/.4):guestCycle<.58?1:1-ease((guestCycle-.58)/.42);
const guestX=gp[0]+(guestTravel-.5)*132,guestDir=guestCycle<.5?1:-1;
const guestWalking=guestCycle<.4||guestCycle>=.58;
const guestBase=((kRow+5)%11)*19;
const guestPhase=guestTravel*132/170,guestF=guestWalking?{idx:guestBase+3+(Math.floor(guestPhase*8)%8)}:{idx:guestBase};
const ents=[];
ents.push({y:kp[1],x:kp[0],f:()=>{if(!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(kp[0],kp[1],b.id,(near&&near.type==='keeper'?'✋ ':'')+b.npc,1,false))){const _eh1400=window.__drawInteriorNpcEarly1400&&window.__drawInteriorNpcEarly1400(kp[0],kp[1],b.id,1,false);if(_eh1400)label(kp[0],kp[1]-_eh1400-4,(near&&near.type==='keeper'?'✋ ':'')+b.npc,b.acc,21,true) /* v1455 keeper label readable/close */;/* v1401 npc1401 old 19x160 drawFrame fallback deleted everywhere: no body = no label/shadow/giant crop, early/mature correct 4x3 cell sole painters */}}}); /* v1297 mature interior keeper, painted fallback preserved */
ents.push({y:gp[1],x:guestX,f:()=>{if(!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(guestX,gp[1],'guest',(guestErrandState729(b)==='ready'?'✅ ':guestErrandState729(b)==='active'?'📜 ':'')+guestOf721(b).name+' — '+guestOf721(b).role,guestDir,guestWalking))){const _eh1400=window.__drawInteriorNpcEarly1400&&window.__drawInteriorNpcEarly1400(guestX,gp[1],'guest',guestDir,guestWalking,guestPhase);if(_eh1400)label(guestX,gp[1]-_eh1400-6,(guestErrandState729(b)==='ready'?'✅ ':guestErrandState729(b)==='active'?'📜 ':'')+guestOf721(b).name+' — '+guestOf721(b).role,b.acc,17,true);}}}); /* v1297 mature interior guest, painted fallback preserved */
if(!plateReady(im))for(const [kind,fx,fy] of [['crate',.13,760],['barrel',.88,820],['plant',.16,1430],['table',.84,1450],['plant',.90,520],['crate',.10,1180]]){const px=z.w*fx,py=fy;ents.push({y:py,x:px,f:()=>{x.save();x.translate(px,py);x.scale(.34,.34);x.translate(-px,-py);drawInteriorProp603(kind,px,py,b.acc);x.restore()}})} /* v1316 live v1313 oversized props root: fallback props drew over the ready designed interior photo as stuck-on oversized plant/table; props only while photo loads, scaled .38 */
/* v1355 single-draw1355: interior entity pass drew hero+ring under foreground repaint every frame (double drawHero FPS cost + double edges); repaint is the single interior body+ring */ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0))).forEach(e=>window.__safeEnt1286(e));
/* v1364 exit-dedupe1367 live v1363 second exit ring: index ellipse removed, city-interiors sole exit marker */ /* v1349 exit marker1349: small exit ellipse+label restored (live v1348 absent), single marker */ /* v1348 exit ring1348: index+city-interiors both drew exit ellipse = second empty ring at gate; single small exit marker in city-interiors only */ /* v1316 live v1313 double yellow arcs root: hero ring + exit ellipse both drew at the exit; single arc only, exit ellipse hidden while hero ring marks the exit */
if(_inY(1630))label((z.exitX||z.cx)+90,1630,'خروج' /* v1350 exit1350 label above ellipse inside view, never culled south */ /* v1313 exit label off body */,b.acc,20,true) /* v1311 exit plate beside body */ /* v1309 live v1308 labels cover body: exit plate below exit ring, no emoji */}
let _miniKey='',_miniBg=null;
function drawMini(){if(window.__paintMini1247)window.__paintMini1247();const el=$('miniCv');if(el.width!==300){el.width=300;el.height=232;_miniKey=''} /* v909 one minimap resolution every scene */
const m=el.getContext('2d');
const photo=scene==='in'||scene==='outside'?null:scene==='city'?cityPhoto:isRegionScene()?regionPlate():SETTLEMENTS[scene]?settlementPhoto(scene):null,_sz=sceneSize(),mw=_sz.w,mh=_sz.h; /* v1047 live v1046 reload root: instant restore runs before the deferred outside minimap loads, and drawMini asked SETTLEMENTS['outside'].plate, threw, and the entry catch teleported the hero from the outside workshop to the city fountain */
const _fontOk1394=document.fonts&&document.fonts.check?document.fonts.check('900 19px Vazirmatn','شهر خاکستر') /* v1395 mini1395 Persian sample check, latin sample passed before Persian subset */:true;const _miniFont1394=_fontOk1394?'Vazirmatn,Tahoma':'Tahoma'; /* v1394 tofu1394 live v1393 minimap tofu first frame: cached bg baked labels before Vazirmatn ready; font state in key rebuilds, Tahoma readable meanwhile */const key=scene+'|'+(scene==='in'&&typeof curB!=='undefined'&&curB?curB.id:'')+'|'+(photo&&plateReady(photo)?(photo.currentSrc||photo.src||'1'):'0')+(_fontOk1394?'|F':'|f');const _miniPaint1425=key+'|'+Math.round(30+Math.max(0,Math.min(1,hero.x/mw))*240)+'|'+Math.round(36+Math.max(0,Math.min(1,hero.y/mh))*196)+'|'+Math.floor((Date.now()-Date.UTC(2026,11,25,0,0,0))/60000);if(_miniBg&&window.__miniPaint1425===_miniPaint1425)return;window.__miniPaint1425=_miniPaint1425; /* v1425 minimap repaint only on scene/marker-pixel/sky-minute change */ /* v1308 minimap stale black/title root: building+photo in bg key */
if(key!==_miniKey){_miniKey=key;_miniBg=_miniBg||document.createElement('canvas');_miniBg.width=300;_miniBg.height=232;
const g=_miniBg.getContext('2d');g.fillStyle='#16241c';g.fillRect(0,0,300,232);
if(typeof isRegionScene==='function'&&isRegionScene()){/* v1189 reload minimap was the simple pasted plate: danger minimap is a living schematic - ground, main path, gates, boss north, hero dot below */
const _pal1222=[['#4a5a34','#7a9a52'],['#24443a','#4a8a72'],['#54687c','#a8cde8'],['#6b7a5a','#d8c9a0'],['#8a6a42','#e8c85a'],['#2a3a4a','#6affc9'],['#4a4038','#c9a86a'],['#4a2a1e','#ff9a4a'],['#5d7d99','#dff2ff'],['#34253e','#c99aff']][(sceneInfo()||{r:1}).r-1];
g.fillStyle=_pal1222[0];g.fillRect(30,36,240,196);g.fillStyle=_pal1222[1]+'55';
for(let k1189=0;k1189<26;k1189++){g.beginPath();g.ellipse(42+((k1189*67)%216),48+((k1189*43)%172),17,9,k1189,0,7);g.fill()}
g.strokeStyle='#c9b088';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(150,224);g.quadraticCurveTo(138,150,150,52);g.stroke();
g.lineWidth=5;g.beginPath();g.moveTo(150,190);g.lineTo(66,150);g.moveTo(150,190);g.lineTo(234,156);g.moveTo(150,96);g.lineTo(84,84);g.moveTo(150,96);g.lineTo(216,84);g.stroke();
g.fillStyle='#ffd75e';g.beginPath();g.arc(150,50,8,0,7);g.fill();g.fillStyle='#7affa8';g.beginPath();g.arc(150,222,7,0,7);g.fill();
g.font='900 19px '+_miniFont1394;g.textAlign='center'; /* v1394 tofu1394 */ /* v1235 live minimap labels tiny/crowded, node covered: 19px on dark plate, label clear of node */
for(const d1189 of[[66,150,'اردوگاه'],[234,156,'ویرانه'],[84,84,'زیارتگاه'],[216,84,'دیده‌بانی']]){
  const _tw1235=g.measureText(d1189[2]).width+14;
  g.fillStyle='rgba(16,12,30,.88)';g.fillRect(d1189[0]-_tw1235/2,d1189[1]-34,_tw1235,24);
  g.fillStyle='#ffe9a8';g.fillText(d1189[2],d1189[0],d1189[1]-16);
  g.beginPath();g.arc(d1189[0],d1189[1],5,0,7);g.fill();
  g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}}
else if(photo&&plateReady(photo)){g.drawImage(photo,30,36,240,196);g.fillStyle='rgba(255,224,160,.40)';g.fillRect(30,36,240,196);g.fillStyle='rgba(74,122,68,.18)';g.fillRect(30,36,240,196); /* v1308 live v1307 minimap black blocks: dark roofs lifted */g.strokeStyle='rgba(255,233,168,.55)';g.lineWidth=3;g.strokeRect(30,36,240,196)} /* v1291 live v1288 minimap black blocks root: dark plate roofs read as black slabs; warm wash lifts plate, gold markers stay readable */
else if(scene==='in'){/* v1373 detailed interior floor-plan minimap: floor, rug, counters/stalls, shelves, keeper+guest, exit */
g.fillStyle='#3a2c20';g.fillRect(30,36,240,196);g.fillStyle='#5a4630';g.fillRect(38,44,224,180);
g.strokeStyle='#8a6a42';g.lineWidth=2;for(let _i=0;_i<8;_i++){g.beginPath();g.moveTo(38,44+_i*23);g.lineTo(262,44+_i*23);g.stroke()}
g.fillStyle='#7a2436';g.fillRect(105,120,90,70);g.strokeStyle='#c9a86a';g.strokeRect(105,120,90,70);
g.fillStyle='#2e5c34';g.fillRect(44,52,64,34);g.fillRect(192,52,64,34);g.fillRect(44,150,52,58);g.fillRect(204,150,52,58);
g.fillStyle='#c9b088';g.fillRect(120,52,60,26);g.fillRect(120,196,60,20);
g.fillStyle='#ffd75e';g.beginPath();g.arc(150,92,7,0,7);g.fill();g.fillStyle='#7de8ff';g.beginPath();g.arc(96,168,6,0,7);g.fill();
g.fillStyle='#7affa8';g.beginPath();g.arc(150,222,7,0,7);g.fill();
g.strokeStyle='#e8dcc4';g.lineWidth=3;g.strokeRect(38,44,224,180);g.fillStyle='#ffd75e';g.font='900 15px '+_miniFont1394;g.textAlign='center';g.fillText('نگهبان',150,84);g.fillStyle='#7de8ff';g.fillText('مهمان',96,160);g.fillStyle='#ffe9a8';g.font='900 17px '+_miniFont1394;g.fillText('خروج',150,214)} /* v1374 minimap1374 interior plan labelled keeper/guest/exit, never green crossed lines */
else{/* v1282 live v1280 minimap black root: before the plate decodes
  the minimap was a near-black slab; paint a living schematic ground,
  paths and centre at once, the exact plate replaces it when ready. */
const _mg1282=g.createLinearGradient(0,36,0,232);
_mg1282.addColorStop(0,'#4a7a44');_mg1282.addColorStop(1,'#2e5c34');
g.fillStyle=_mg1282;g.fillRect(30,36,240,196);
g.strokeStyle='#c9b088';g.lineCap='round';g.lineWidth=10;
g.beginPath();g.moveTo(150,232);g.lineTo(150,36);
g.moveTo(30,134);g.lineTo(270,134);g.stroke();
g.fillStyle='#7ec8e8';g.beginPath();g.ellipse(150,134,24,15,0,0,7);g.fill();
g.fillStyle='rgba(255,243,208,.5)';
for(let _k1282=0;_k1282<18;_k1282++){g.beginPath();
g.ellipse(44+((_k1282*61)%212),48+((_k1282*47)%172),13,7,_k1282,0,7);g.fill()}}
if(scene!=='in'){const _labRects1602=[];g.font='900 11.5px '+_miniFont1394; /* v1855 live v1854 map card text cut at plate edge: smaller font, wider plate, text fits inside */g.textAlign='center';g.direction='rtl'; /* v1602 readable big-map labels */
for(const b of placeBuildings()){const _mx=30+b.x/mw*240,_my=36+b.y/mh*196;g.save();g.translate(_mx,_my);g.rotate(Math.PI/4);g.fillStyle='#ffd75e';g.strokeStyle='rgba(20,14,4,.9)';g.lineWidth=1.5;g.fillRect(-4,-4,8,8);g.strokeRect(-4,-4,8,8);g.restore();
const _short1602=String(b.name||'').replace(/\s+(امید|تالا|وارو|وسا|داران|نیما|سورین|کاوه|روها|بوران|میرا|برام|الا|لیورا|نارا|آمون|سنا|آردن|رن|تورن|کای)$/,'');
const _tw1602=Math.min(98,g.measureText(_short1602).width+12);
for(const _off1602 of [[0,-13],[0,20],[-34,3],[34,3],[-30,-16],[30,-16],[-30,22],[30,22],[0,-28],[0,34]]){
 const _lx=Math.max(34+_tw1602/2,Math.min(266-_tw1602/2,_mx+_off1602[0])),_ly=Math.max(48,Math.min(224,_my+_off1602[1]));
 const _r=[_lx-_tw1602/2,_ly-11,_tw1602,15];
 if(_labRects1602.some(q=>_r[0]<q[0]+q[2]+2&&_r[0]+_r[2]+2>q[0]&&_r[1]<q[1]+q[3]+2&&_r[1]+_r[3]+2>q[1]))continue;
 _labRects1602.push(_r);g.fillStyle='rgba(13,10,24,.88)';g.fillRect(_r[0],_r[1],_r[2],_r[3]);
 g.strokeStyle='rgba(255,214,120,.75)';g.lineWidth=1;g.strokeRect(_r[0],_r[1],_r[2],_r[3]);
 g.fillStyle='#ffe9a8';g.fillText(_short1602,_lx,_ly,_tw1602-6);break;}}} /* v1601 big minimap readable building labels, candidate rects never overlap */
g.fillStyle='rgba(58,74,52,.88)';g.fillRect(4,1,292,34); /* v1291 minimap title bar lifted, never a black block */ /* v1284 translucent */g.direction='rtl';g.fillStyle='#ffe9a8';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(10,8,20,.92)';const _mt=scene==='city'?'شهر خاکستر ↑':scene==='outside'?'بیرون شهر':isRegionScene()?sceneName(scene):SETTLEMENTS[scene]?SETTLEMENTS[scene].name:(scene==='in'&&typeof curB!=='undefined'&&curB?curB.name:'داخل ساختمان');let _tfs1115=26;g.font='900 '+_tfs1115+'px '+_miniFont1394;while(_tfs1115>18&&g.measureText(_mt).width>286){_tfs1115--;g.font='900 '+_tfs1115+'px '+_miniFont1394}g.strokeText(_mt,150,27);g.fillText(_mt,150,27)} /* v1115 minimap title readable, shrinks only to fit */
m.drawImage(_miniBg,0,0);
{const _hx=30+Math.max(0,Math.min(1,hero.x/mw))*240,_hy=36+Math.max(0,Math.min(1,hero.y/mh))*196;m.fillStyle='#ff5a5a';m.beginPath();m.arc(_hx,_hy,9,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=3;m.stroke();m.fillStyle='#fff';m.beginPath();m.arc(_hx,_hy,3,0,7);m.fill();m.strokeStyle='rgba(255,90,90,.65)';m.lineWidth=2;m.beginPath();m.arc(_hx,_hy,13,0,7);m.stroke()} /* v1374 player marker ringed every scene incl interior */ /* v1373 player marker every scene incl interior */
{/* v1245 live v1244 sky indicator invisible in city: it lived in the LAST module (danger), so during the 15min window + sequential module load the city minimap showed nothing. Deterministic orbit drawn in base drawMini from first frame, every scene; late wrapper skips its duplicate. */
const _t1245=Date.now()-Date.UTC(2026,11,25,0,0,0),_cy1245=Math.floor(_t1245/5400000),_ph1245=_t1245-_cy1245*5400000;
if(scene!=='sky'&&_ph1245<900000){const _side1245=((_cy1245%4)+4)%4,_names1245=['شمال','شرق','جنوب','غرب'],_mins1245=Math.max(1,Math.ceil((900000-_ph1245)/60000));
let _route1245='دروازهٔ شمالی ← بیرون شهر ← حلقهٔ '+_names1245[_side1245];
if(scene==='outside'){const _c1245=[[10240,640],[19860,4054],[10240,7420],[620,4054]][_side1245],_dx1245=_c1245[0]-hero.x,_dy1245=_c1245[1]-hero.y,_ns1245=_dy1245<-240?'شمال':_dy1245>240?'جنوب':'',_ew1245=_dx1245<-240?'غرب':_dx1245>240?'شرق':'';
_route1245='حلقهٔ بیدار: '+((_ns1245&&_ew1245)?_ns1245+'‌'+_ew1245:(_ns1245||_ew1245||'همین‌جا'))+' — '+fa(Math.round(Math.hypot(_dx1245,_dy1245)))+' گام'}
m.save();m.fillStyle='rgba(44,33,69,.96)';m.fillRect(34,118,232,54);m.strokeStyle='#c9b8ff';m.lineWidth=2;m.strokeRect(34,118,232,54); /* v1371 sky1373 live east text clipped both ends inside circular minimap: narrower plate + shrink-to-fit both lines, never partial */ /* v1348 sky plate1348: plate was y152-228 under circular minimap clip, text at184/216 clipped invisible indoors; compact plate inside circle */
m.fillStyle='#e6dcff';m.textAlign='center';const _skyT1371='جزیرهٔ '+_names1245[_side1245]+' • '+fa(_mins1245)+' دقیقه';const _skyCache1372=window.__skyTextCache1372||(window.__skyTextCache1372={});let _sf1371=_skyCache1372[_skyT1371]||19;m.font='900 '+_sf1371+'px Vazirmatn,Tahoma';while(m.measureText(_skyT1371).width>204&&_sf1371>12){_sf1371--;m.font='900 '+_sf1371+'px Vazirmatn,Tahoma'}_skyCache1372[_skyT1371]=_sf1371; /* v1372 sky1373 short cached text fits minimap, no per-redraw measure loop */
m.fillText(_skyT1371 /* v1332 sky countdown positive1332 interior sky indicator1337 east countdown every scene: em dash before minutes read live as -15/-11/-5; positive remaining text, no minus */,150,141);
m.fillStyle='#ffe9a8';let _rf1371=15;m.font='800 '+_rf1371+'px Vazirmatn,Tahoma';while(m.measureText(_route1245).width>204&&_rf1371>11){_rf1371--;m.font='800 '+_rf1371+'px Vazirmatn,Tahoma'}m.fillText(_route1245,150,163);
const _ax1245=[150,262,150,38][_side1245],_ay1245=[38,92,104,92][_side1245] /* v1348 sky arrow inside circle clip */,_ang1245=[-Math.PI/2,0,Math.PI/2,Math.PI][_side1245];
m.translate(_ax1245,_ay1245);m.rotate(_ang1245);m.fillStyle='#7de8ff';m.beginPath();m.lineWidth=3;m.strokeStyle='#123';m.moveTo(18,0);m.lineTo(-11,-13);m.lineTo(-11,13);m.closePath();m.fill();m.stroke();m.restore();
window.__skyMini1245At=Date.now()}}}
window.__frameProfile1231=window.__frameProfile1231||{totalMs:0,gapMs:0};window.__frameProfile1229=window.__frameProfile1229||{groundMs:0,entsMs:0,platesMs:0,ents:0};let _frameStart1243=0,_frameTotal1243=0;let last=performance.now(),posSaveT1041=0,acc=0,fpsN=0,fpsT=performance.now(),miniT=0,perfT=0,perfGood871=0,nearT=0,actOp=-1,frameDt=1/60,miniFrame942=-99,nearFrame942=-99,presFrame942=-99; /* v942 time throttles also need frames: at FPS1 every ms throttle expired every frame */
function frame(now){try{return frameInner1511(now)}catch(e1511){window.__frameFault1511=String(e1511&&e1511.message||e1511);window.__frameFaultStack1511=String(e1511&&e1511.stack||'').slice(0,500);window.__frameFaultCount1511=(window.__frameFaultCount1511||0)+1;if(window.__frameFaultPainted1677!==window.__frameFault1511){window.__frameFaultPainted1677=window.__frameFault1511;try{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;if(!window.__entered1272)paintBoot1236('ETRANOM — در حال بازیابی صفحه…')}catch(_){}}scheduleFrame1683();return}} /* v1677 frame fault never kills rAF/recovery trap; entered city keeps last bright frame and retries real scene */ /* v1511 black-screen guard: a late module/wrapper throw before paint left the opaque canvas black forever; frame faults now paint the bright recovery ground and the next rAF retries the real scene */
function frameInner1511(now){_frame919++;/* v1681 Ash City native in main game: parent loop always paints the city, no engine frame to sleep under */scheduleFrame1683();const _ft1243=performance.now();{const _p1243=window.__frameProfile1231;_p1243.gapMs=Math.round(((_p1243.gapMs||0)*.8+(_frameStart1243?Math.max(0,(now-_frameStart1243)-_frameTotal1243):0)*.2)*100)/100;_frameStart1243=now;queueMicrotask(()=>{_frameTotal1243=performance.now()-_ft1243;if(!window.__frameWrapper1527)_p1243.totalMs=Math.round(((_p1243.totalMs||_frameTotal1243)*.8+_frameTotal1243*.2)*100)/100})} /* v1243 badge t/u real from first frame, no placeholders before modules */if(!window.__fpsStart1527){window.__fpsStart1527=now;fpsT=now;fpsN=0;last=now}{const _fk1562=(window.__entered1272?1:0)+'|'+scene;if(window.__fpsKey1562!==undefined&&window.__fpsKey1562!==_fk1562){_fpsRing1527.length=0;fpsT=now;fpsN=0;last=now}window.__fpsKey1562=_fk1562} /* v1562 loading/entry and scene-change gaps never pollute gameplay avg/worst; ring restarts at entry and each scene */fpsSample1527(now);let dt=(now-last)/1000;last=now;
if(dt>.5)dt=.5;frameDt=Math.max(dt,1/240);acc=Math.min(acc+dt,scene==='outside'?.34:.5); /* v1020 outside low-FPS joystick keeps real time, swept move guards fences */T+=dt; /* v462 simulate real elapsed time: at FPS2 the old .12 cap moved the hero at 23% speed */
fpsN++;if(now-fpsT>=500){const f=_fpsRing1527.filter(t=>t>now-1000).length; /* v1811 badge exact: instant/avg/worst all from the same rAF ring, no 500ms-vs-5s mismatch */window.__fpsNow1309=f;window.__fpsNow1310=f;window.__fpsNow1360=f;window.__fpsNow1373=f; /* v1311 measured FPS drives pose44/minimap budget */fpsN=0;fpsT=now;
try{const _pl1432=document.body.classList.contains('perf-low1422');const _f1432=window.__fpsNow1373||60;
 /* v1705 perf-low oscillator: enter<26/exit>36 instant toggled the
    universal-selector class (body.perf-low1422 * + pseudos, 417 tags,
    718 rules = whole-DOM style recalc) on every live f swing 7..81,
    sim 16 toggles/120s idle. Enter needs 2 consecutive windows f<26,
    exit needs f>36 sustained 6s; sim toggles 16->0. Visual design at
    normal FPS unchanged, collapse still gated within 1s. */
 if(!_pl1432){frame._lowBad1705=_f1432<18?2:_f1432<26?(frame._lowBad1705||0)+1:0; /* v1854 live v1853 bridge/reload FPS4-8: perf-low gates engage in one severe window, not after two */
  if(frame._lowBad1705>=2){document.body.classList.add('perf-low1422');frame._lowBad1705=0;frame._lowGood1705=0}}
 else if(_f1432>36){if(!frame._lowGood1705)frame._lowGood1705=now;
  if(now-frame._lowGood1705>=6000){document.body.classList.remove('perf-low1422');frame._lowGood1705=0}}
 else frame._lowGood1705=0}catch(_){} /* v1432 fps1432 hysteresis: single <20 threshold toggled perf-low class every 500ms around FPS20, full HUD style recalc oscillation; enter <20 exit >28 */ const e=$('fps');const _fs=fpsStats1527(now);const _fp1230=window.__frameProfile1229,_ft1231=window.__frameProfile1231;const _msRaw1481=_ft1231&&_ft1231.totalMs>0?_ft1231.totalMs:(_frameTotal1243||0);window.__msSmooth1480=smoothMs1481(window.__msSmooth1480,_msRaw1481);const _ms1479=window.__msSmooth1480;if(now>(window.__dispNext1481||0))probeDisp1825(); /* v1832 keep measuring real cap */ /* v1825 frame loop shares the accumulating probe, no second cadence */ /* v1480 ceiling snap: v1479 min-interval probe read false ceiling 46-48 in slow browser (min rAF interval 21ms = frame time, not vsync) and per-frame min-interval ceiling compounded it; now 120 empty-rAF intervals must cluster within 10% of a plausible 30/60/90/120/144/165Hz vsync with no faster cadence, else dash and retry; ms/capacity EMA-smoothed alpha.12 per 500ms with clamped change, basis still measured frame-work totalMs */try{const _sk1498=scene+'|'+(window.__entered1272?1:0);if(window.__sceneHud1496!==_sk1498){window.__sceneHud1496=_sk1498;hud();const _ob1498=document.getElementById('onlineBadge');if(_ob1498&&window.__entered1272)_ob1498.style.display='block'}}catch(_){} /* v1498 entered flip also re-hud (online badge) */ /* v1496 item7: place pill/HUD re-sync on ANY scene change (sky/interior/teleport paths that skip travelTo hud) */
let _badge1432=badgeText1481(f,_fs?_fs.avg:f,_fs?_fs.worst:f,_ms1479,window.__dispHz1478,(BUILD.match(/v\d+$/)||[''])[0]+((window.__badgeOlder1203=badgeOlder1482(BUILD,window.__badgeWant1220))?' \u27f3':''),_ft1231?_ft1231.gapMs:0);e.style.visibility='visible'; /* v1215 frame updater always keeps FPS badge visible; older state omits version text only */if(_diag1421.diag){const _fc=window.__frameCost1420||{};_badge1432+=' | b'+cv.width+'x'+cv.height+' js'+(_fc.totalMs||0)+' gap'+(_fc.gapMs||0)+' d'+(_fc.frameDraws||0)+'/'+Math.round((_fc.frameArea||0)/1000)+'k ld'+(_fc.loaderExecuted||0)+(_fc.loaderDone?'/done':'')+' tm'+_diag1421.intervals+'/'+_diag1421.timeouts+' dom'+(window.__diagDom1432&&now-window.__diagDom1432.at<2000?window.__diagDom1432.dom:(window.__diagDom1432={at:now,dom:document.getElementsByTagName('*').length,cv:document.querySelectorAll('canvas').length}).dom)+' cv'+window.__diagDom1432.cv+' pc'+(window.__paintPace1427?window.__paintPace1427.skipped+'/'+window.__paintPace1427.painted:'0/0')+' txt'+_diag1421.texts+' gr'+_diag1421.grads+' img'+(performance.getEntriesByType?performance.getEntriesByType('resource').filter(r=>r.initiatorType==='img'||/\.webp/.test(r.name)).length:0)+(_diag1421.layer?' L:'+_diag1421.layer:'')} /* v1421 diag1421 badge: backing, JS vs raster/composite gap, draw calls/area per frame, loader, timers */if(e.textContent!==_badge1432)e.textContent=_badge1432; /* v1432 badge write-on-change, no layout when unchanged */ if(!e.title)e.title='FPS لحظه‌ای ~ میانگین ↓ بدترین'; /* v318 */const _bc1432=f>=50?'#7affa8':f>=30?'#ffd75e':'#ff8a8a';if(e.style.color!==_bc1432)e.style.color=_bc1432;
if(authOpen&&window.__entered1272)authOpen=false; /* v1680 entered means auth done; stuck authOpen froze parent city painting on recovery page while HUD lived */ /* v1511 entered + hidden gate can never strand a black no-paint frame */if(authOpen){acc=0;perfGood871=0;perfEma1121=0;return} /* v1051 live v1047 form FPS fluctuated: quality adaptation + canvas realloc ran behind the login form while scripts loaded; form frames now only update the badge */
if(!(typeof entranceAnim!=='undefined'&&entranceAnim)&&now>(window.__transFreeze1827||0)&&perfAdapt1121(f,now))rs(); /* v1827 exit FPS1: perfScale recovery realloc + canvas copy landed on the switch frame; adaptation frozen across transition, resumes after */ /* v1121 EMA adaptation above */}
if(authOpen){acc=0;return} /* v1051 no hero/cat/dust simulation behind the login form; entry tap gets the whole frame */
if(now-(frame._gateDom1479||0)>400){frame._gateDom1479=now;gateDom1425()} /* v1479 DOM gate 5Hz in frame; MutationObserver still reattaches instantly on show */window.__inputGate1393(); /* v1393 keyboard1393 same stale-gate heal before drain as at the keydown listener */ if(false){} /* v1392 input1392 live v1389 keyboard taps + ground click did not move: stale panelOpen with hidden panel drained every input each frame; self-heal before drain */
if(panelOpen||authOpen){for(const k in keys)keys[k]=false;for(const k in keyPulseSteps)keyPulseSteps[k]=0;joyVec={x:0,y:0};joyPulseSteps1027=0;holdTarget=null;moveTarget=null} /* v479 drain stale input while a panel/auth gate is up, hero never lurches on close */
const _simT1393=performance.now();const simStep=acc>.045?1/24:1/60;let steps=0;const simDt=Math.min(acc,.5);while(acc>=simStep&&steps<6) /* v1208 live FPS7-8 root: at dt~140ms the old 1/60 step ran moveHero+updateLiving 8x per frame; 1/24 keeps real time in 3-4 steps, hero step ~15px still inside footprint probes */ /* v1193 low-FPS sim keeps real time, controls not slow-motion */ /* v1034 fewer collision steps at low FPS, swept move still guards fences/rails/water */{steps++;acc-=simStep;if(!panelOpen){updateEntrance(simStep);if(!entranceAnim)moveHero(simStep);
hero.actionT=Math.max(0,hero.actionT-simStep);hero.turnT=Math.max(0,hero.turnT-simStep)}} /* v715 cloud FPS3: 8 collision steps max (17px/step at run speed), not 16 */
window.__simMs1393=(window.__simMs1393||0)*.8+(performance.now()-_simT1393)*.2;if(steps){for(let _di1479=hero.dust.length-1;_di1479>=0;_di1479--){hero.dust[_di1479].a+=simDt;if(hero.dust[_di1479].a>=.55)hero.dust.splice(_di1479,1)} /* v1479 no per-frame dust array allocation */
for(const c of CATS)updateCat(c,simDt)} /* v715 cats/dust once per frame, not per sim step */
if(authOpen)return;
const _miniKey1332=scene+'|'+(scene==='in'&&typeof curB!=='undefined'&&curB?curB.id:'')+'|'+(window.__modules1241done?1:0)+'|'+Math.floor((Date.now()-Date.UTC(2026,11,25,0,0,0))/60000);if(frame._miniScene1251!==_miniKey1332&&!(typeof entranceAnim!=='undefined'&&entranceAnim)&&now>(window.__transFreeze1827||0)){frame._miniScene1251=_miniKey1332;miniT=now;miniFrame942=_frame919; /* v1828 minimap raster never on switch/freeze frame (was immediate scene-change draw = exit spike), deferred timeout + retry after freeze */if(_diag1421.layer!=='minioff'&&!S.miniClosed1247&&typeof drawMini==='function')try{drawMini()}catch(e){}} /* v1332 empty green interior minimap root: first draw ran before deferred modules/building resolved, then 19s throttle kept generic inside-building schematic; building/module/sky-minute change redraws at once */
if(_diag1421.layer!=='minioff'&&!S.miniClosed1247&&now-miniT>(((Date.now()-Date.UTC(2026,11,25,0,0,0))%5400000<900000)?5000: /* v1350 sky minimap5000: appearance redraw 5s not 1s, FPS root */(window.__animFrames1373?window.__animFrames1373.fpsBudget100 /* v1363 guard1371 stale-guard root: guard checked predecessor 1360 while calling 1361, threw during inert load before latest module arrived */ /* v1339 stale guard root1340 */(window.__fpsNow1373||3).minimapMs:window.__animFrames1310?window.__animFrames1310.fpsBudget40(window.__fpsNow1310||3).minimapMs:window.__animFrames1309?window.__animFrames1309.fpsBudget39(window.__fpsNow1309||3).minimapMs:window.__animFrames1308?window.__animFrames1308.fpsBudget38(window.__fpsNow1309||3).minimapMs:2200)) /* v1332 sky countdown redraws every 1s during appearance, never stale plate */ /* v1309 minimap redraw from measured-FPS budget39; scene/sky immediate */ /* v1308 minimap redraw from measured-FPS budget; scene/sky immediate */ /* v1307 FPS1-5: minimap foreground redraw throttled, scene/sky immediate */ /* v1282 live minimap black/FPS0-3 root: the 10-frame gate left a black/stale minimap for 3-10s after reload; cached schematic redraw is cheap and now lands within 2 frames */&&(_frame919-miniFrame942>=2||(Date.now()-Date.UTC(2026,11,25,0,0,0))%5400000<900000)){miniT=now;miniFrame942=_frame919;try{drawMini()}catch(e){}}
if(!authOpen&&now-posSaveT1041>250&&(scene!==S.pscene||Math.hypot(hero.x-S.px,hero.y-S.py)>2) /* v1305 live v1304 reload gate root: exact place flushed sooner */ /* v1303 exact place saved sooner */){posSaveT1041=now;window.__flushPos1243(); /* v1309 reload gate root: no pre-stamp before stale-tab comparison */if(now-(frame._posFull1243||0)>5000)frame._posFullDue1561=frame._posFullDue1561||now; /* v1561 full save due while moving, executed on stop (exact pos flush 250ms unchanged) */} if(frame._posFullDue1561&&!(typeof entranceAnim!=='undefined'&&entranceAnim)&&now>(window.__transFreeze1827||0)&&(!hero.moving||now-frame._posFullDue1561>15000)) /* v1827 full save never on transition frame, position flush kept */{frame._posFullDue1561=0;frame._posFull1243=now;save(true)} /* v1561 deferred full save never spikes a movement frame */ /* v1243 exact place survives version reload */ /* v1238 scene change stamps position at once */ /* v1041 live reload lost outside place: walking itself stamps+saves position, not only panels/actions */
if(now-presT>10000&&_frame919-presFrame942>=20) /* v1250 presence movement 10s, heartbeat 30s, travel/visibility force */{presT=now;presFrame942=_frame919;publishPresence()} /* v942 presence frame-gated at low FPS */updateRemotePlayers(dt);
if(now-nearT>(document.body.classList.contains('perf-low1422')?600:180) /* v1860 outdoor FPS3-16: near scan (findNear+placeNpcs) 600ms in perf-low, prompt hysteresis covers taps */ /* v1855 perf-low near scan 340ms, prompt still stable */ /* v1256 region-guard label stale up to 4 frames at FPS3; time-based scan only */&&!panelOpen&&!authOpen) /* v779 */ /* v715 */{nearT=now;nearFrame942=_frame919;window.__nearFrameAt1420=now;try{const _im1860=window.__exitImmune1860;if(_im1860){const _ib1860=placeBuildings().find(v=>v.id===_im1860.id);if(!_ib1860||scene==='in'||dist(hero.x,hero.y,entranceX(_ib1860),entranceY(_ib1860))>340)window.__exitImmune1860=null}}catch(e){}try{near=findNear()}catch(e){near=null}try{const _pa1854=window.__pendingAt1854||0;if(_pa1854&&Date.now()-_pa1854>90000) /* v1855 live v1854 temple door click never entered in 25s at FPS4-7: cross-city pending door/talk lives 90s, manual input still cancels */{window.__pendingEntrance1852=null;window.__pendingTalk1841=null;window.__pendingAt1854=0}else if(!panelOpen&&!authOpen&&!entranceAnim&&window.__pendingEntrance1852){const _pb1855=placeBuildings().find(v=>v.id===window.__pendingEntrance1852);const _im1860=window.__exitImmune1860;if(_im1860&&_pb1855&&_im1860.id===_pb1855.id) /* v1861 pending for the just-exited building never fires later on return; immunity clears only after hero leaves the door zone, explicit act/E entry untouched */{window.__pendingEntrance1852=null;window.__pendingAt1854=0}else /* v1860 pending/auto entry blocked at the exit landing */if(_pb1855&&window.__pendingLand1857&&dist(hero.x,hero.y,window.__pendingLand1857.x,window.__pendingLand1857.y)<110&&!solidAt(hero.x,hero.y)) /* v1857 live v1856 active prompt ground click activated interaction: pending door entered from anywhere in a 460x390 zone; explicit door click enters only on arrival at its landing */{window.__pendingEntrance1852=null;window.__pendingAt1854=0;moveTarget=null;near={type:'entrance',b:_pb1855,label:'⬆️ ورود به '+_pb1855.name};interact()}else if(near&&(!moveTarget||dist(hero.x,hero.y,moveTarget.x,moveTarget.y)<70)&&near.type==='entrance'&&near.b&&near.b.id===window.__pendingEntrance1852){window.__pendingEntrance1852=null;window.__pendingAt1854=0;interact()}} /* v1855 live v1854 inn/guild/temple/clinic door click stopped near building, prompt was npc/other or moveTarget still far: explicit door click enters from anywhere in the door-front ground zone */
else if(near&&!panelOpen&&!authOpen&&!entranceAnim&&(!moveTarget||dist(hero.x,hero.y,moveTarget.x,moveTarget.y)<70)){if(false){}else if(window.__pendingTalk1841&&(near.type==='npc'||near.type==='keeper')&&near.b&&near.b.id===window.__pendingTalk1841){window.__pendingTalk1841=null;window.__pendingAt1854=0;interact()}}}catch(e){} /* v1858 live v1857 Sena/Ella click no dialogue + deferred guardhouse entry instead: motion findNear returns type keeper, pending-talk consumption only accepted npc, so the click never opened and a stale pending entrance fired later */ /* v1854 live v1853 door click reached landing but never entered, Sena click never opened dialogue: pending entrance/talk was set on click and never consumed; explicit door/NPC click enters/opens on arrival, stale pending expires, manual input cancels */} /* v551 keys behind menu cannot change interact label */
if(near&&near.nearRange976&&isFinite(near.x)&&isFinite(near.y)&&Math.hypot(hero.x-near.x,hero.y-near.y)>near.nearRange976+24)near=null; /* v976 stale interact label expires immediately out of range, throttled scan cannot leave a dead button */ const act=(frame._act1042&&frame._act1042.isConnected)?frame._act1042:(frame._act1042=$('act')); /* v1101 act button was clone-replaced by v894; a cached detached node would take every label/opacity update while the visible button stayed dead */ /* v1042 no DOM lookup every frame (FPS) */if(near&&((scene==='in'&&near.type==='entrance')||(scene!=='in'&&near.type==='exit')))near=null; /* v1860 entry+exit buttons simultaneous: stale near from the other scene never renders */
{const _dupExit1815=scene==='in'&&near&&near.type==='exit'; /* v1815 live v1814 duplicate small exit above joystick: act near-exit duplicated exitBtn1814; one exit button only, talk act untouched */
 if(!near&&window.__nearHold1859&&now-window.__nearHold1859.at<1100&&!panelOpen&&!authOpen&&!entranceAnim&&scene===window.__nearHold1859.scene&&(isFinite(window.__nearHold1859.n.x)&&Math.hypot(hero.x-window.__nearHold1859.n.x,hero.y-window.__nearHold1859.n.y)<(window.__nearHold1859.n.nearRange976||245)+80) /* v1861 hold never keeps a prompt with no anchor point */)near=window.__nearHold1859.n; /* v1859 prompt hysteresis: keeper walking across the 165 radius flickered the button at FPS1-6 and the tap fell through; displayed prompt holds 1.1s while hero stays in extended range */ if(near)window.__nearHold1859={n:near,at:now,scene};
 const lbl=near?near.label:'✋ تعامل';if(act.textContent!==lbl)act.textContent=lbl; /* v1860 label computed after hysteresis hold, never stale entrance label beside exit */
 const _ad1815=(_dupExit1815||!near)?'none':''; /* v1820 live v1819: interact/talk button remained far from door/Bram; act is near-only, separate exit button always inside */
 if(act.style.display!==_ad1815)act.style.display=_ad1815}
{const _xb1814=frame._exitBtn1814||(frame._exitBtn1814=document.getElementById('exitBtn1814'));
 const _xs1814=(scene==='in'&&curB&&!entranceAnim&&!panelOpen)?'block':'none';
 if(_xb1814&&_xb1814.style.display!==_xs1814){_xb1814.style.display=_xs1814;
  if(_xs1814==='block')_xb1814.textContent='⬇️ خروج از '+curB.name}}
const op=near?1:.55;if(op!==actOp){actOp=op;act.style.opacity=op}
let cam=camera();if(!isFinite(cam.x)||!isFinite(cam.y)||!isFinite(cam.z)||cam.z<=0){camX=hero.x;camY=hero.y;cam=camera()}viewBox={x0:cam.x-cam.viewW/2,x1:cam.x+cam.viewW/2,y0:cam.y-cam.viewH/2,y1:cam.y+cam.viewH/2,top:118/cam.z,bot:104/cam.z,z:cam.z}; /* v318 */
if(panelOpen&&now-(frame._panelDraw1043||0)<500)return; /* v1238 world behind panel 2Hz, panel taps instant */ /* v1043 live FPS1-4: redrawing the whole world behind an open plot panel every frame starved the buy tap; hero input is drained while a panel is up, so the kept frame is exact and the panel answers at once */
frame._panelDraw1043=now;
{/* v1427 pace1427 live v1426 FPS14 gap50-114 js1.5-7 d10/96k: scene already ~10 draws/96k, cost is repaint+composite every rAF. When non-JS gap EMA>40ms, pace canvas paint to 15Hz for 3s (canvas keeps last frame = static frame cache), sim/input/minimap/presence still every rAF, living NPC/cat/effects still animate at paint rate, movement/action/entrance/battle/panel/scene/camera/size change forces instant paint. Then 1s full-rate probe; re-enter only if gap still >40. */
const _pp1427=window.__paintPace1427||(window.__paintPace1427={last:0,until:0,probeUntil:0,skipped:0,painted:0,key:''});
const _gap1427=(window.__frameProfile1231||{}).gapMs||0;
if(_gap1427>40&&now>_pp1427.probeUntil)_pp1427.until=Math.max(_pp1427.until,now+3000);
const _pk1427=scene+'|'+(scene==='in'&&typeof curB!=='undefined'&&curB?curB.id:'')+'|'+Math.round(hero.x)+'|'+Math.round(hero.y)+'|'+hero.dir+'|'+Math.round(cam.x)+'|'+Math.round(cam.y)+'|'+Math.round(cam.z*100)+'|'+W+'x'+H+'|'+DPR+'|'+(window.__modules1241done?1:0)+'|'+(near?near.label:'');
const _force1427=_pk1427!==_pp1427.key||hero.moving||hero.actionT>0||!!entranceAnim||(typeof battle!=='undefined'&&!!battle)||panelOpen;
/* v1477 fps1477 profile: paint pacing never applied while moving
   (hero.moving + position key forced every frame), exactly when
   Eron plays and the phone collapses. Under severe non-JS gap
   (>55ms) paint is paced to 30Hz even while moving; sim/input/
   minimap/presence still run every rAF, and action/entrance/
   battle/panel/scene/size still force an instant paint. Stable
   30Hz paint beats a collapsing 10Hz raster. */
const _severe1477=_gap1427>40&&now<_pp1427.until; /* v1855 live v1854 outdoor/bridge/market FPS4-7 cap144: severe paint pace engages at gap40, sim/input every rAF, detail/phone/cap untouched */
const _pkSevere1477=scene+'|'+(scene==='in'&&typeof curB!=='undefined'&&curB?curB.id:'')+'|'+W+'x'+H+'|'+DPR+'|'+(window.__modules1241done?1:0);
const _forceSevere1477=_pkSevere1477!==_pp1427.keySevere1477||hero.actionT>0||!!entranceAnim||(typeof battle!=='undefined'&&!!battle)||panelOpen;
if(_severe1477&&!_forceSevere1477&&now-_pp1427.last<Math.min(100,Math.max(33,_gap1427))){_pp1427.skipped++;return} /* v1564 live avg10 worst1 jump717ms: paint interval follows measured non-JS gap (33-100ms) instead of queueing 30Hz raster into a 100ms raster pipeline; sim/input every rAF, stable paint beats collapse */
if(now<_pp1427.until&&!_force1427&&now-_pp1427.last<((window.__fpsNow1373||60)<20?40:(window.__fpsNow1373||60)<35?33:25) /* v1437 pace 25/30/40Hz live avg13: 80ms/12.5Hz dragged live avg26->18, input/sim every rAF */){_pp1427.skipped++;return}
if(_pp1427.until&&now>=_pp1427.until){_pp1427.until=0;_pp1427.probeUntil=now+1000}
_pp1427.last=now;_pp1427.painted++;_pp1427.key=_pk1427;_pp1427.keySevere1477=_pkSevere1477}
x.setTransform(DPR,0,0,DPR,0,0); /* v1243 no full-screen base fill under scene (FPS); every scene covers view incl edge-stretched margins */
x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);
const _plate1240=isRegionScene()?regionPlate():null,_gateWait1240=isRegionScene()&&!plateReady(_plate1240);window.__areaLoad1250=window.__areaLoad1250||[];if(isRegionScene()&&plateReady(_plate1240)&&window.__areaLoadScene1250!==scene){window.__areaLoadScene1250=scene;const e1250=performance.getEntriesByName(new URL(_plate1240.currentSrc||_plate1240.src,location.href).href).pop();window.__areaLoad1250.push({scene,readyAt:Math.round(performance.now()),transferSize:e1250?e1250.transferSize:null,duration:e1250?Math.round(e1250.duration):null});if(window.__areaLoad1250.length>20)window.__areaLoad1250.shift()} /* v1250 transition measure hook, no player clutter */
/* v1533 region plate gate removed: playable at once, no loading overlay, plate swaps in when decoded */ /* v1533 loading frame is not a complete painted scene /* v1240 area loading gate max 4s then playable fallback, plate keeps retrying behind */
if(!entranceAnim)heroAlpha=1; /* v1223 hero opaque outside entrance fade */ if(hero.moving)window.__moved1228=true; /* v1228 badge reload never interrupts play after first movement */
const _et1243=performance.now();try{if(_diag1421.layer==='none'){x.fillStyle='#24351f';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}else if(scene==='city')drawCity(cam); /* v1421 layer1421 bisect: ?layer=none fill-only, noent skips hero repaint/label, hudoff/minioff below */else if(scene==='in')drawInterior();else if(scene==='outside')drawOutside(cam);else if(scene==='sky'&&typeof drawSky1233==='function')drawSky1233(cam);else if(isRegionScene())drawRegionScene(cam);else drawSettlement(cam);window.__scenePainted1236=true;try{const _complete1527=scene==='city'?plateReady(cityPhoto):scene==='in'?(curB&&plateReady(interiorPhoto(curB))):SETTLEMENTS[scene]?plateReady(settlementPhoto(scene)):true;if(_complete1527&&window.__heroPainted1332>=_et1243)window.__completeFrame1527=performance.now()}catch(_){}}catch(e){/* v1286 live market/danger environment disappears seconds later root: this catch painted the brown/navy gradient OVER the already-drawn environment whenever any late entity/wrapper threw, so the map vanished leaving hero + floating labels on empty gradient (reload repeated it). The drawn environment is never covered now: record the fault, reset canvas state/transform, redraw hero over the persisting scene. */window.__sceneFault1286=String(e&&e.message||e);window.__sceneFaultCount1286=(window.__sceneFaultCount1286||0)+1;x.setTransform(DPR,0,0,DPR,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.shadowBlur=0;x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);try{drawHeroRing();drawHero(1)}catch(_){}x.setTransform(DPR,0,0,DPR,0,0)}
if(_diag1421.layer!=='noent'&&_diag1421.layer!=='none'&&(scene==='in'?!window.__heroDepth1373:!(window.__heroPainted1332>=_et1243))){ /* v1363 depth1373 live v1360 repaint OR-stamp logic repainted hero over stall despite depth flag; indoors repaint only when not behind stall */ /* interior foreground repaint1322 exact interior scale: repaint lacked 88/96 entity scale and drew larger offset double body/gun; same scale/transform now, single stable body; interior foreground/photo drawn after hero covered body while stamp suppressed repaint; exact same opaque hero repainted once over foreground, single stable body, never shadow-only/flicker/double */x.setTransform(DPR,0,0,DPR,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.translate(W/2,H/2);x.scale(cam.z,cam.z);x.translate(-cam.x,-cam.y);try{/* v1372 interior hero/NPC same scale: no 76/96 shrink */drawHeroRing();drawHero(1) /* v1323 single interior hero draw1332: entity pass no longer draws hero a second time under foreground (double body edges + double drawHero FPS cost); this repaint is the one interior body, exact 76/96 scale */}catch(_){}} /* v1323 live v1322 body/label/gun absent, ArrowUp no stride, bodiless shadows only: world paint missing or hero coords outside camera left nothing; unconditional final hero paint screen-space fallback below */ x.setTransform(DPR,0,0,DPR,0,0);try{const _psx1332=W/2+(hero.x-cam.x)*cam.z,_psy1332=H/2+(hero.y-cam.y)*cam.z;if(window.__heroPainted1332>=_et1243&&(_psx1332<-260||_psx1332>W+260||_psy1332<-260||_psy1332>H+260)){cam.x=hero.x;cam.y=hero.y} /* v1332 blocky overpaint root: screen fallback also fired when detailed hero was already painted near an edge, drawing a second trapezoid body over it; fallback now only when unpainted this frame */if(!(window.__heroPainted1332>=_et1243)){if(_psx1332<-260||_psx1332>W+260||_psy1332<-260||_psy1332>H+260){cam.x=hero.x;cam.y=hero.y} /* v1332 live v1326 hero+camera double displacement root: camera resync only when hero far outside, never snap every frame while walking */ /* v1332 camera follows hero at exit: clamped fallback hid ArrowUp displacement/stride */ /* v1332 camera/hero desync root: projected hero far outside viewport means camera lost hero; resync camera onto hero instead of clamped detached body */ const _sw1332=hero.moving?Math.sin((hero.phase||0)*6.283):0; const _fx1332=Math.max(70,Math.min(W-70,_psx1332)),_fy1332=Math.max(170,Math.min(H-36,_psy1332));window.__heroFallbackAt1332=performance.now();window.__heroFallback1332={scene:scene,x:Math.round(hero.x),y:Math.round(hero.y),sx:Math.round(_fx1332),sy:Math.round(_fy1332),transition:window.__sceneTransition1332||null,level:window.__level1332||null,at:Date.now()};x.save();x.globalAlpha=1;x.globalCompositeOperation='source-over';x.translate(_fx1332,_fy1332);const _fs1332=(cam.z||1);x.scale(_fs1332,_fs1332); /* v1372 emergency detailed sprite uses exact camera scale, hero/NPC same world height */x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,1,34,6,0,0,7);x.fill() /* v1375 emergency shadow seated */ /* v1333 live v1332 ring clear no shadow: attached contact shadow visible */;x.strokeStyle='rgba(255,215,94,.85)';x.lineWidth=3;x.beginPath();x.ellipse(0,1,46,9,0,0,7);x.stroke();drawDetailedHero1372(0,0,scene==='in'?112:108, /* v1375 emergency same projected scale */hero.dir,hero.moving?hero.phase:T*.18,hero.moving,hero.running); /* v1372 emergency final draw is same unified detailed sprite, never vector/design crop/gun overlay */x.restore();try{window.__heroLabelScreen1332=true;if(label(Math.max(90,Math.min(W-90,_fx1332)),Math.max(64,_fy1332-124*(cam.z||1) /* v1455 fallback plate close above crown */), /* v1367 label-anchor1367 live v1366 label offset up-left + temporary double after ArrowUp: fallback and final share one centre-head anchor -116z, never two anchors */((typeof profileName!=='undefined'&&profileName)||S.heroName||'قهرمان')+' • سطح '+fa(S.lv),'#ffd75e',W<H?15:15 /* v1856 live v1855 hero label still small/black unreadable: 15px plate */,true))window.__heroLabel1332 /* v1455 fallback plate readable */=performance.now(),window.__heroLabelFrame1350=_frame919;window.__heroLabelScreen1332=false /* v1349 label stamp1349: stamp only after successful paint, failed fallback label never blocks final plate (live v1348 label gone after 6s) */ /* v1332 fallback label name+level above head, screen-space bypass, stamp only after paint */}catch(_){window.__heroLabelScreen1332=false}window.__heroPainted1332=performance.now()}}catch(_){} try{{if(window.__heroLabelFrame1350!==_frame919){ /* v1851 hero label absent on roof/behind tower: final plate always glued over crown, body occlusion never hides identity */ /* v1805 hero label never floats over roof while body behind building */ /* v1359 label dedupe1359: fallback plate already painted this frame, final never doubles head+torso */ /* v1353 hero label unconditional1353: frame gate could leave label absent live v1352; final plate paints every frame, stamp after paint */const _lx1332=Math.max(90,Math.min(W-90,W/2+(hero.x-cam.x)*cam.z)),_ly1332=Math.max(64,H/2+(hero.y-cam.y)*cam.z-(scene==='in'?136:132)*(cam.z||1)) /* v1855 live v1854 hero head hidden under plate/sign: plate clears crown */ /* v1455 label close above crown (H100/96, crown -108/-104), readable; v1451 label1451 live v1450 head/shoulders hidden under plate: offset116 sat inside scaled head (112*hScale up to ~135 + hair/horns); plate bottom now clears head top with gap, centre anchor kept */; /* v1348 hero label1348: unscaled -118 sat on chin/neck at cam zoom+interior scale; offset scales with camera, plate above head */window.__heroLabelScreen1332=true;const _lt1353=((typeof profileName!=='undefined'&&profileName)||S.heroName||'قهرمان')+' • سطح '+fa(S.lv);if(label(_lx1332,_ly1332,_lt1353,'#ffd75e',W<H?15:15 /* v1856 live v1855 hero label still small/black unreadable: 15px plate */,true) /* v1455 hero plate readable at live size (was 14 screen px) */ /* v1380 hero/NPC label sizes harmonised */){window.__heroLabel1332=performance.now();window.__heroLabelFrame1350=_frame919}else if(window.__heroLabelFrame1350!==_frame919){x.save();x.font='900 '+(W<H?15:15 /* v1856 live v1855 hero label still small/black unreadable: 15px plate */)+'px Vazirmatn,Tahoma'; /* v1461 direct plate proportional */ /* v1395 label1395 live v1394 double first frame: pre-map-root label wrappers painted the index plate but returned undefined, so this direct plate painted a second copy; stamp check makes it sole-or-never */const _lw1353=(window.__heroLabelW1354&&window.__heroLabelT1354===_lt1353)?window.__heroLabelW1354:(window.__heroLabelT1354=_lt1353,window.__heroLabelW1354=x.measureText(_lt1353).width+8); /* v1354 label width cache1354: measureText every frame at FPS10 removed */x.fillStyle='rgba(20,14,8,.82)';x.strokeStyle='#ffd75e';x.lineWidth=1.6;rr(_lx1332-_lw1353/2,_ly1332-(W<H?10:10),_lw1353,W<H?20:20,8);x.fill();x.stroke();x.fillStyle='#ffd75e';x.direction=/^[A-Za-z]/.test(_lt1353)?'ltr':'rtl';x.textAlign='center';x.textBaseline='middle';x.fillText(_lt1353,_lx1332,_ly1332+1); /* v1859 direct hero plate direction explicit, never inherited rtl garble */x.restore();window.__heroLabel1332=performance.now();window.__heroLabelFrame1350=_frame919} /* v1353 hero label unconditional1353 direct plate if label() dedupe/cull refuses */window.__heroLabelScreen1332=false /* v1350 label frame1353: final label paints whenever fallback did not, stamp frame exact */ /* v1348 label dedupe1348: fallback+final both painted double plate; one plate per frame */}}}catch(_){window.__heroLabelScreen1332=false} /* v1332 live v1326 label absent final root: label glued1343 final screen sole plate name+level above head every frame */ /* v1320 stamp only after body painted: repaint once under exact camera transform if entity culled or draw faulted before body, never shadow-only/double */
x.setTransform(DPR,0,0,DPR,0,0);{const _fp1243=window.__frameProfile1229;_fp1243.entsMs=Math.round(((_fp1243.entsMs||0)*.8+(performance.now()-_et1243)*.2)*100)/100;{const _fc1393=window.__frameCost1392||(window.__frameCost1392={});_fc1393.sceneMs=_fp1243.entsMs;_fc1393.modulesLoaded=window.__boot1240?window.__boot1240.loaded:0;_fc1393.modulesDone=!!window.__modules1241done;_fc1393.fps=window.__fpsNow1373||0;_fc1393.perfScale=Math.round(perfScale*100)/100;_fc1393.simMs=Math.round((window.__simMs1393||0)*100)/100;_fc1393.loaderMs=window.__loader1393&&window.__loader1393.doneMs||0;_fc1393.loaderExecuted=window.__loader1393&&window.__loader1393.executed||0;_fc1393.loaderMaxSliceMs=window.__loader1393&&window.__loader1393.maxSliceMs||0;_fc1393.totalMs=window.__frameProfile1231&&window.__frameProfile1231.totalMs||0;_fc1393.gapMs=window.__frameProfile1231&&window.__frameProfile1231.gapMs||0;window.__frameCost1421=_fc1393;window.__frameCost1420=_fc1393;_fc1393.frameDraws=_diag1421.draws-(_diag1421._pd||0);_fc1393.frameArea=_diag1421.area-(_diag1421._pa||0);_diag1421._pd=_diag1421.draws;_diag1421._pa=_diag1421.area;_fc1393.timers=_diag1421.intervals;_fc1393.layer=_diag1421.layer;window.__frameCost1419=_fc1393;window.__frameCost1418=_fc1393;window.__frameCost1417=_fc1393;window.__frameCost1416=_fc1393;window.__frameCost1415=_fc1393;_fc1393.canvasW=cv.width;_fc1393.canvasH=cv.height;_fc1393.backingPx=cv.width*cv.height;_fc1393.overlayHidden=!!window.__overlayHidden1419;_fc1393.dpr=Math.round(DPR*100)/100;_fc1393.viewW=Math.round(cam.viewW);_fc1393.scene=scene;_fc1393.solidCache=window.__solidCache1241||null;_fc1393.backBuilds=window.__backCache1414&&window.__backCache1414.builds||0;_fc1393.plateBuilds=window.__plateCache1415&&window.__plateCache1415.builds||0;_fc1393.loaderDone=!!window.__modules1241done;_fc1393.backHits=window.__backCache1414&&window.__backCache1414.hits||0;_fc1393.plateHits=window.__plateCache1415&&window.__plateCache1415.hits||0;_fc1393.nodeCanvasHidden=!!window.__nodeCanvasHidden1420;_fc1393.overlayDisplay=(document.getElementById('rtCanvas1255')||{}).style?.display||'';_fc1393.worldDisplay=(document.getElementById('worldCanvas1257')||{}).style?.display||''} /* v1396 fps1396 profile sim+loader+solid cache beside scene, actual final frame */ /* v1393 fps1393 profile object reused, no per-frame allocation */} /* v1392 profile1392 actual final-frame scene cost + module-loader state, dev hook only never badge */ /* v1243 badge e real every scene */
}
const SUPABASE_DIRECT_URL='https://oqqhtctqzffglorurdhg.supabase.co';const SUPABASE_PROJECT_REF='oqqhtctqzffglorurdhg';const SUPABASE_URL=location.origin+'/sb'; /* v1099 dashboard logs showed OPTIONS preflights but no login/signup POST from Eron phone: Auth/REST now same-origin through narrow Pages Function, direct host only definitive-unavailable fallback */
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_6-jModjPqRglQfAiHJc5iw_9Ifh-VAM';
let supabase=null,profileName='', /* v1438 save1438 live v1437 level1/blue body labelled Eron: hardcoded default profileName made any unloaded/other hero read as Eron and could be written into that account save; identity is empty until profile/save proves it */heroExists=false,profileLoadedName='',presenceChannel=null,cloudSaveRevision=null,legacySave=null,cloudSaveTimer=null,cloudSaving=false,lastPresenceAt=0,lastPresenceKey='';
const remotePlayers=new Map();
function onlineCount(){return 1+remotePlayers.size}
const BTN='<button class="btn" onclick="',IT='<div class="item">';
const escHtml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setOnlineBadge(){const e=$('onlineBadge');e.style.display=(currentUser||window.__entered1272||(typeof cachedSession1030==='function'&&cachedSession1030()))?'block':'none' /* v1498 item9: entered hero = online session even when currentUser lags */; /* v1492 online badge: session-backed entry kept badge hidden when currentUser lagged presence */
e.textContent='🟢 آنلاین • '+fa(onlineCount())+' بازیکن'}
function authSay(t){$('authNote').textContent=t}
let authBusy482=false;function setAuthBusy(v){authBusy482=v;$('loginBtn').disabled=v;$('signupBtn').disabled=v} /* v482 auth busy state, form Enter cannot double-submit */
const transient1028=e=>/\b(429|500|502|503|504)\b|gateway|timeout|timed out|fetch|network|load failed|abort|rate.?limit|too many|over_request/i.test(String(e&&e.message||e||'')); /* v1052 live v1049 busy form: rate-limit/500 answers are transient too, never a dead form */ /* v1030 Eron cannot enter at all: HTTP504/Failed to fetch stranded the login form; every request now has a hard abort and transient failures retry with backoff */
const accountAuthError1067=e=>/\b401\b|jwt|unauthorized|session token missing|invalid[^.]*token|token[^.]*expired/i.test(String(e&&e.message||e||'')); /* v1067 a revoked/expired token is not a definitive empty account */
const wait1028=ms=>new Promise(r=>setTimeout(r,ms));
async function sbRetry1028(fn){let r;for(let i=0;i<2;i++){try{r=await fn()}catch(e){if(i<1&&transient1028(e)){await wait1028(600);continue}throw e}if(!r||!r.error||i===1||!transient1028(r.error))return r;await wait1028(600)}return r}
function httpError1099(j,status){const e=new Error((j&&(j.error_description||j.msg||j.message))||('HTTP '+status));e.status=status;e.code=j&&j.error_code;return e}window.__proxyRoute1099={sameOriginProxy1099:true,proxyFirst1099:true,directFallbackDefinitiveOnly1099:true,sessionKeyPreserved1099:true,knownHeroAllSaveKeys1099:true,signedOutManualProxyLogin1099:true,authRetryCapped1099:true,authErrorsClassified1099:true};async function fetch1030(url,opts){if(String(url).startsWith(SUPABASE_DIRECT_URL+'/auth/v1/')||String(url).startsWith(SUPABASE_DIRECT_URL+'/rest/v1/'))url=SUPABASE_URL+String(url).slice(SUPABASE_DIRECT_URL.length);const ctl=new AbortController();const u1052=String(url);const ms1033=/grant_type=refresh_token/.test(u1052)?8000:/\/auth\/v1\/(token|signup)/.test(u1052)?8000:u1052.includes('/auth/v1/')?2500:6000; /* auth1370 instant: short timeout, never hang */ /* v1052 password grant gets a loaded gateway's full deadline */const ext1042=opts&&opts.signal;let done1053=false;const cleanup1053=()=>{if(done1053)return;done1053=true;clearTimeout(t);if(ext1042)ext1042.removeEventListener('abort',onAbort1042)};const t=setTimeout(()=>{ctl.abort(new Error('timeout'));cleanup1053()},ms1033);const onAbort1042=()=>ctl.abort(ext1042.reason||new Error('aborted')); /* v1042 hedged losers really aborted */if(ext1042){if(ext1042.aborted)onAbort1042();else ext1042.addEventListener('abort',onAbort1042,{once:true})}let r1053;try{r1053=await fetch(url,{...(opts||{}),signal:ctl.signal});if(String(url).startsWith(SUPABASE_URL+'/')&&[403,404,405,501] /* v1332 login root1332: a Cloudflare 403 without the proxy header never reached Auth, direct host rescues; proxied upstream errors carry the header and are never resent */.includes(r1053.status)&&!(r1053.headers&&r1053.headers.get&&r1053.headers.get('x-etranom-proxy')))r1053=await fetch(SUPABASE_DIRECT_URL+String(url).slice(SUPABASE_URL.length),{...(opts||{}),signal:ctl.signal}) /* v1099 fallback only when Pages Function definitively absent; ambiguous network/5xx never resent to direct host, so signup/RPC cannot double */}catch(e){cleanup1053();throw e} /* v1053 root of busy-form/save/action hangs: fetch resolves at headers, and the old finally cleared BOTH deadlines before r.json(), so a gateway that sent headers then stalled the body held sign-in, cloud save and SDK actions forever and no retry ever fired. Deadlines now live until the body is consumed (or the cap aborts it); cleanup is idempotent. */for(const m1053 of['json','text','arrayBuffer','blob','formData']){const orig1053=r1053[m1053];if(typeof orig1053!=='function')continue;try{r1053[m1053]=(...a1053)=>Promise.resolve(orig1053.apply(r1053,a1053)).finally(cleanup1053)}catch(e){}}return r1053} /* v1030/v1053 no supabase request or stalled body can hang entry/save/actions forever */
let memorySession1256=null; /* v1256 live market/mail/leaderboard 'session token missing' while online: enterGame kept only currentUser, so an evicted/blocked localStorage session lost the token although sign-in had just succeeded. The live session now also stays in memory (never shown/logged), account-bound below. */
function cachedSession1030(){let local1256=null;try{const exact1068='sb-'+SUPABASE_PROJECT_REF+'-auth-token';const v=JSON.parse(localStorage.getItem(exact1068)||'null');local1256=v&&(v.currentSession||v.session||v)}catch(e){}const cands=[local1256,memorySession1256].filter(ses=>ses&&ses.user&&ses.user.id&&(ses.access_token||ses.refresh_token)&&(!currentUser||ses.user.id===currentUser.id));if(!cands.length)return null;cands.sort((a,b)=>(b.expires_at||0)-(a.expires_at||0));return cands[0]} /* v1069 root: a foreign Supabase project's live session was the fallback when this project's key was absent, so entry/refresh/direct save could run as another account; only this project's exact session key is ever used */ /* v1030 the session already on this phone is never thrown away on a gateway outage */
let refreshFlight1030=null;
const tabId1069=(()=>{try{let t=sessionStorage.getItem('etranom-tab-1064');if(!t){t='t'+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36);sessionStorage.setItem('etranom-tab-1064',t)}return t}catch(e){return 't'+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36)}})();
const REFRESH_LEASE1069='etranom-refresh-lease-1069';let refreshLeaseTimer1069=0;
function readRefreshLease1069(){try{const v=JSON.parse(localStorage.getItem(REFRESH_LEASE1069)||'null');return v&&v.owner&&isFinite(v.until)?v:null}catch(e){return null}}
function writeRefreshLease1069(uid){try{localStorage.setItem(REFRESH_LEASE1069,JSON.stringify({owner:tabId1069,uid:uid||'',until:Date.now()+20000}))}catch(e){}}
function releaseRefreshLease1069(){clearInterval(refreshLeaseTimer1069);refreshLeaseTimer1069=0;try{const v=readRefreshLease1069();if(v&&v.owner===tabId1069)localStorage.removeItem(REFRESH_LEASE1069)}catch(e){}}
if(typeof addEventListener==='function')addEventListener('pagehide',releaseRefreshLease1069);
async function claimRefreshLease1069(uid){for(let i=0;i<6;i++) /* v1404 boot1404 lease wait bounded 3s, was 35s of silent auto-login hang */{const cur=readRefreshLease1069();if(!cur||cur.owner===tabId1069||cur.until<=Date.now()){writeRefreshLease1069(uid);await wait1028(35);const verify=readRefreshLease1069();if(verify&&verify.owner===tabId1069){clearInterval(refreshLeaseTimer1069);refreshLeaseTimer1069=setInterval(()=>{const v=readRefreshLease1069();if(v&&v.owner===tabId1069)writeRefreshLease1069(uid)},5000);return true}continue}const ses=cachedSession1030();if(ses&&ses.user&&ses.user.id===uid&&ses.access_token&&(!ses.expires_at||ses.expires_at*1000>Date.now()+30000))return 'landed';await wait1028(500)}return false}
let refreshTimer1069=0;function scheduleRefresh1069(ses){clearTimeout(refreshTimer1069);refreshTimer1069=0;if(!ses||!ses.expires_at||!ses.refresh_token)return;const delay=Math.min(2147483647,Math.max(1000,ses.expires_at*1000-Date.now()-60000));refreshTimer1069=setTimeout(()=>{refreshTimer1069=0;refreshSession1030().catch(()=>{})},delay);if(refreshTimer1069&&refreshTimer1069.unref)refreshTimer1069.unref()} /* v1069 SDK auto-refresh is off so tabs cannot rotate tokens independently; the lease owner refreshes calmly before expiry instead */
function persistSession1038(ses,guard1069){if(guard1069){const cur=cachedSession1030();if(!cur||!cur.user||cur.user.id!==guard1069.uid||cur.refresh_token!==guard1069.refreshToken)return null}memorySession1256=ses;try{localStorage.setItem('sb-'+SUPABASE_PROJECT_REF+'-auth-token',JSON.stringify(ses))}catch(e){}const adopt=()=>{if(guard1069){const cur=cachedSession1030();if(!cur||cur.access_token!==ses.access_token||cur.refresh_token!==ses.refresh_token)return}try{if(supabase&&supabase.auth&&supabase.auth.setSession)supabase.auth.setSession({access_token:ses.access_token,refresh_token:ses.refresh_token}).catch(()=>{})}catch(e){}};scheduleRefresh1069(ses);if(supabase)adopt();else if(window.__supabaseReady1032)window.__supabaseReady1032.then(adopt).catch(()=>{});return ses} /* v1038 session persisted in SDK shape, adopted when SDK lands */
async function directRefresh1038(ses){ /* v1038 root: refresh still called supabase.auth, so an expired token before the SDK landed threw and entry/claim waited minutes; GoTrue refresh directly, no SDK */ if(!ses||!ses.refresh_token)return{data:null,error:new Error('no session')};const r=await fetch1030(SUPABASE_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:ses.refresh_token})});let j=null,bodyErr1054=null;try{j=await r.json()}catch(e){bodyErr1054=e}if(bodyErr1054)return{data:null,error:new Error('timeout: response body incomplete')}; /* v1054 root: a stalled/truncated body was swallowed as empty/non-transient, so entry stopped retrying, account reads looked empty, cloud save and instant confirms counted as success; an unreadable body is transient everywhere now */if(!r.ok||!j||!j.access_token)return{data:null,error:httpError1099(j,r.status)};if(j.user&&ses.user&&j.user.id!==ses.user.id)return{data:null,error:new Error('session account changed')};const next={access_token:j.access_token,refresh_token:j.refresh_token||ses.refresh_token,expires_in:j.expires_in,expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),token_type:j.token_type||'bearer',user:j.user||ses.user};if(!persistSession1038(next,{uid:ses.user&&ses.user.id,refreshToken:ses.refresh_token}))return{data:null,error:new Error('session superseded'),stale1069:true};return{data:{session:next,user:next.user},error:null}}
async function directRows1038(table,select,uid){ /* v1038 root: direct sign-in on a device with no cached hero reached loadAccountData before the SDK, supabase.from threw, heroExists stayed false and an existing hero was sent to hero creation; profile+save read straight from PostgREST with the session token, in parallel, no SDK wait */ const ses=cachedSession1030();const tok=ses&&ses.user&&ses.user.id===uid&&ses.access_token;if(!tok)throw new Error('session token missing');const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(new Error('timeout')),2200);try{const r=await fetch1030(SUPABASE_URL+'/rest/v1/'+table+'?select='+encodeURIComponent(select)+'&user_id=eq.'+encodeURIComponent(uid)+'&limit=1',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+tok,Accept:'application/json'},signal:ctl.signal});let j=null,bodyErr1054=null;try{j=await r.json()}catch(e){bodyErr1054=e}if(bodyErr1054)throw new Error('timeout: response body incomplete');if(!r.ok)throw httpError1099(j,r.status);if(!Array.isArray(j))throw new Error('timeout: response body incomplete');return{data:j[0]||null,error:null}}finally{clearTimeout(t)}}
async function directRpc1041(fn,args,tok1259){ /* v1259 mail token root: backendRpc resolved a fresh token then discarded it and this used a stale cached one; resolved token now flows through, expiry checked */ const ses=cachedSession1030();const tok=tok1259||(ses&&(!currentUser||(ses.user&&ses.user.id===currentUser.id))&&ses.access_token&&(!ses.expires_at||ses.expires_at*1000>Date.now()+5000)?ses.access_token:null);if(!tok)throw new Error('session token missing');const r=await fetch1030(SUPABASE_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(args||{})});let j=null,bodyErr1054=null;try{j=await r.json()}catch(e){bodyErr1054=e}if(bodyErr1054&&r.status!==204)throw new Error('timeout: response body incomplete');if(!r.ok)throw httpError1099(j,r.status);return{data:j,error:null}}
async function directProfile1041(name,cls,uid){ /* v1041 direct profile fallback when the create RPC is absent and SDK has not landed */ const ses=cachedSession1030();const tok=ses&&ses.user&&ses.user.id===uid&&ses.access_token;if(!tok)throw new Error('session token missing');const head={apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json'};const dupR=await fetch1030(SUPABASE_URL+'/rest/v1/player_profiles?select=user_id&display_name=ilike.'+encodeURIComponent(name)+'&user_id=neq.'+encodeURIComponent(uid)+'&limit=1',{headers:head});let dup=null,dupErr1054=null;try{dup=await dupR.json()}catch(e){dupErr1054=e}if(dupErr1054||!dupR.ok||!Array.isArray(dup))throw new Error('timeout: response body incomplete');if(dup.length)throw new Error('این نام قهرمان قبلاً گرفته شده؛ نام دیگری انتخاب کن.');const row={user_id:uid,username:'etranom_'+uid.replace(/-/g,'').slice(0,16),display_name:name,player_level:1,player_class:cls,hero_created_at:new Date().toISOString(),updated_at:new Date().toISOString()}; /* v1079 fallback-created hero carries a creation stamp so fresh-start reconcile can tell it from the deleted hero */const r=await fetch1030(SUPABASE_URL+'/rest/v1/player_profiles?on_conflict=user_id',{method:'POST',headers:{...head,Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(row)});if(!r.ok){let j=null;try{j=await r.json()}catch(e){}throw httpError1099(j,r.status)}return row.hero_created_at} /* v1080 caller persists the fallback stamp */
async function directSignUp1038(email,password){ /* v1038 signup no longer waits for the SDK CDN either; sequential caller retries, never hedged, never created twice */ const r=await fetch1030(SUPABASE_URL+'/auth/v1/signup',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password})});let j=null,bodyErr1054=null;try{j=await r.json()}catch(e){bodyErr1054=e}if(bodyErr1054)return{data:null,error:new Error('timeout: response body incomplete')};if(!r.ok||!j)return{data:null,error:httpError1099(j,r.status)};if(j.access_token){const ses={access_token:j.access_token,refresh_token:j.refresh_token,expires_in:j.expires_in,expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),token_type:j.token_type||'bearer',user:j.user||j};persistSession1038(ses);return{data:{session:ses,user:ses.user},error:null}}return{data:{session:null,user:j.user||j},error:null}}
let refreshRearm1056=0;function scheduleRefreshRearm1056(){if(refreshRearm1056)return;refreshRearm1056=setTimeout(()=>{refreshRearm1056=0;refreshSession1030().then(ok1056=>{if(ok1056&&!currentUser&&!authBusy482&&!$('authGate').classList.contains('hidden')){const s1056=cachedSession1030();if(s1056)enterGame(s1056).catch(()=>{})}}).catch(()=>{})},45000)} /* v1056 live v1048 busy entry FPS form144 avg120: form was smooth, gateway was not; transient refresh exhaustion re-arms calmly and enters by itself, never a dead form */
function refreshSession1030(){if(refreshFlight1030)return refreshFlight1030;refreshFlight1030=(async()=>{const first=cachedSession1030();if(!first||!first.refresh_token||!first.user)return false;const uid1069=first.user.id;const claim=await claimRefreshLease1069(uid1069);if(claim==='landed'){const ses=cachedSession1030();if(ses&&ses.user&&ses.user.id===uid1069){scheduleRefresh1069(ses);if(!currentUser||currentUser.id===uid1069)currentUser=ses.user;return true}return false}if(!claim)return false;try{const delays=[0,4000] /* v1404 boot1404 refresh bounded: two calm tries then exact form release, never 25s/60s silent waits */;let transient1056=false;for(const d of delays){if(d)await wait1028(d);try{while(authBusy482)await wait1028(500); /* v1097 refresh never competes with the password grant on the same busy gateway */const ses=cachedSession1030();if(!ses||!ses.refresh_token||!ses.user||ses.user.id!==uid1069)return false;const r1069=await directRefresh1038(ses);const data=r1069.data,error=r1069.error;if(r1069.stale1069){const cur=cachedSession1030();return !!(cur&&cur.user&&cur.user.id===uid1069&&cur.access_token&&(!cur.expires_at||cur.expires_at*1000>Date.now()+5000))}if(!error&&data&&data.session){if(data.session.user.id!==uid1069)return false;clearTimeout(refreshRearm1056);refreshRearm1056=0;if(!currentUser||currentUser.id===uid1069){currentUser=data.session.user;setOnlineBadge();if(window.scheduleCloudSave)window.scheduleCloudSave();try{startPresence().then(()=>setOnlineBadge()).catch(()=>{})}catch(e){}}return true}if(error){if(!transient1028(error))return false;transient1056=true}}catch(e){if(!transient1028(e))return false;transient1056=true}}if(transient1056)scheduleRefreshRearm1056();return false}finally{releaseRefreshLease1069()}})().finally(()=>{refreshFlight1030=null});return refreshFlight1030} /* v1030 expired token refreshes itself in the background while Eron plays */
window.__etranomRefresh1030=refreshSession1030;window.__instantLogin1097={liveSessionEntersWithoutAccountRead1097:true,knownHeroEntersWithoutSession1097:true,passwordVerifiesBehindHero1097:true,accountReadOncePerRound1097:true,refreshNeverCompetesWithGrant1097:true,sdkSequentialDeferred1097:true,definitiveEmptyRoutesToCreation1097:true,otherAccountNeverEntered1097:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1097:true};window.__v1121={perfEmaAdapt1121:true,sharpBudget1121:true,walkingAvgRecovers1121:true,dropSustainedOnly1121:true,exactChunkUpgradeIdle1121:true,prefetchIdle5_1121:true,prefetchStaleEvict1121:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1121:true};window.__v1120={blurVariantReverted1120:true,fullPieces1120:true,houseVariant70_1120:true,chunkIdleOnly1120:true,prefetchBudgetCap1120:true,groundFullSize1120:true,perfFloor45_1120:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1120:true};window.__v1119={lowPieceVariant1119:true,fenceBridgeJoinPropLow1119:true,chunkQueueIdle1119:true,chunkCachePixelBudget1119:true,prefetchNoBusyFrame1119:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1119:true};window.__v1118={bodyPlateExactOrHide1118:true,bodyPlateNearestFirst1118:true,labelBoxZoomScaled1118:true,flushNeverClampShiftsBody1118:true,npcHeadAnchorPerRow1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1118:true};window.__v1117={bodyPlatePriority1117:true,bannerDefersToBody1117:true,bannerShiftsOrHides1117:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1117:true};window.__v1116={npcPlateOnMeasuredHead1116:true,bodyPlateGluedOrHidden1116:true,bodyPlateStackCap1116:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1116:true};window.__v1115={minimapTextReadable1115:true,minimapTagPlate1115:true,minimapImportantTagsFirst1115:true,minimapTitleBigger1115:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1115:true};window.__v1114={entryPrewarm1114:true,outsidePlatesWarmAtBoot1114:true,chunkBuildStagger1114:true,oneChunkBuildPerFrame1114:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1114:true};window.__v1113={roadWashRoot1113:true,roadBaseWarm1113:true,roadTextureAlpha1113:true,cobblesOpaque1113:true,jointsDarkWide1113:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1113:true};window.__v1112={roadCobbleContrast1112:true,roadJointStrong1112:true,roadPebblesBig1112:true,roadDetailBaked1111:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1112:true};window.__v1111={roadCobbleDetail1111:true,roadTwoToneWorn1111:true,roadPebbles1111:true,roadDetailBaked1111:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1111:true};window.__v1110={groundDetailVisible1110:true,groundPatchesTwoTone1110:true,groundTuftsSpeckles1110:true,heroPlateSeatedOnHead1110:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1110:true};window.__v1109={thresholdRingStrictEllipse1109:true,noRingSouthOfFeet1109:true,heroPlateNoFlushClamp1109:true,interactRangeUnchanged1109:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1109:true};window.__v1108={thresholdRingEllipseFeetInside1108:true,noStandaloneRingBesideBody1108:true,heroPlateGluedWhileMoving1108:true,heroPlateNoViewportClamp1108:true,interactRangeUnchanged1108:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1108:true};window.__v1107={thresholdRingFeetInside1107:true,noDetachedGoldRing1107:true,heroPlateOneAnchor1107:true,bodyRingNameSameFrame1107:true,interactRangeUnchanged1107:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1107:true};window.__v1106={thresholdRingOnlyAtEntrance1106:true,noDetachedRoadRing1106:true,destinationMarkerDot1106:true,interactRangeUnchanged1106:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1106:true};window.__v1105={labelSafeBand1105:true,bannerNeverOverHud1105:true,npcPlatesShareLabelStack1105:true,labelCollisionAfterClamp1105:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1105:true};window.__v1104={propSpriteFullBody1104:true,propFeetOnGround1104:true,blackOvalRootFixed1104:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1104:true};window.__v1103={actDispatchNeverPresetsTapKey1103:true,wrappedInteractOwnsTapKey1103:true,pointerClickInlineExactlyOnce1103:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1103:true};window.__v1102={actClickCaptureDispatchesInteract1102:true,potClickCaptureDispatchesDrink1102:true,actInlineOnclick1102:true,pointerAndClickShareOneTap1102:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1102:true};window.__v1101={actPointerDownDispatchesInteract1101:true,potPointerDownDispatchesDrink1101:true,actLabelCacheNeverDetached1101:true,clickAfterPointerDownSuppressed1101:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1101:true};window.__v1100={actButtonDispatchesCurrentInteract1100:true,potButtonDispatchesCurrentDrink1100:true,joystickKnobStaysInsideRing1100:true,plotInteractRangeCoversYard1100:true,heroNameOnceBehindBuilding1100:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1100:true};window.__instantLogin1098={localSaveHeroEntersWithoutMarker1098:true,signedOutTombstone1098:true,authFallbackForm1098:true,staleBuildSelfUpdate1098:true,singleGrantLongDeadline1098:true,rateLimitCalmRetry1098:true,presenceDeferred1098:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1099:true,sameOriginProxy1099:true};
async function enterCached1030(session,email1067){if(!session||!session.user)return false;if(email1067&&String(session.user.email||'').toLowerCase()!==String(email1067).toLowerCase())return false;if(S.posUser&&S.posUser!==session.user.id)return false;const localHero1067=S.heroCreated||validHeroName(S.heroName);const tokenLive1067=session.access_token&&(!session.expires_at||session.expires_at*1000>Date.now()+5000);if(!localHero1067&&!tokenLive1067)return false;const expired=session.expires_at&&session.expires_at*1000<=Date.now()+30000;await enterGame(session);if(expired)refreshSession1030().then(ok1539=>{if(!ok1539)toast('⚠️ نشست منقضی شده و تازه‌سازی نشد؛ ذخیرهٔ ابری فعلاً متوقف است. یک بار خروج و ورود با رمز درست بزن.')}).catch(()=>{}); /* v1539 dead session is told, never silent */else if(typeof scheduleRefresh1069==='function')scheduleRefresh1069(session);return true} /* v1067 live v1056 busy entry: a live same-account session enters even with no local hero instead of sending another password grant into the busy gateway; expired token still needs the local hero */ /* v1030 cached hero on this device enters even while Supabase auth is 504; server actions still need the refreshed token */
async function loadSupabaseClient(){
const urls=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm','https://esm.sh/@supabase/supabase-js@2','https://unpkg.com/@supabase/supabase-js@2/+esm'];
let mod,lastErr1097=null;for(const url1097 of urls){try{mod=await Promise.race([import(url1097),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),4500))]);break}catch(e){lastErr1097=e}}if(!mod)throw lastErr1097||new Error('sdk load failed'); /* v1097 one CDN download at a time: racing three SDK copies at boot competed with sign-in on a busy gateway */
return mod.createClient(SUPABASE_DIRECT_URL,SUPABASE_PUBLISHABLE_KEY /* v1099 SDK base stays direct for Realtime presence; its global fetch1030 rewrites Auth/REST to same-origin proxy first */,{auth:{persistSession:true,autoRefreshToken:false,detectSessionInUrl:true,storageKey:'sb-'+SUPABASE_PROJECT_REF+'-auth-token'},global:{fetch:fetch1030}})}
const validHeroName=v=>typeof v==='string'&&/^[\p{L}\p{N} _-]{2,20}$/u.test(v.trim())&&!/^(wanderer[-_][a-z0-9]+|مسافر[-_][a-z0-9]+|مسافر بی‌نام)$/i.test(v.trim());
const classIdFromValue=v=>Object.keys(CLASS_STATS).find(k=>k===v||CLASS_STATS[k].name===v)||'';
function applyCloudCityState(city,force1177){
if(!city||typeof city!=='object')return false;
const _stamp1438=v=>typeof v==='string'&&isFinite(Date.parse(v))?new Date(Date.parse(v)).toISOString():'';
const _recreate1438=!!(_stamp1438(city.heroCreatedAt)&&_stamp1438(S.heroCreatedAt)&&_stamp1438(city.heroCreatedAt)!==_stamp1438(S.heroCreatedAt));
if(city.posUser&&typeof currentUser!=='undefined'&&currentUser&&city.posUser!==currentUser.id){window.__saveRegressionBlocked1438={reason:'posUser',at:Date.now()};return false} /* v1438 a save stamped for another account never applies to this account */
const _localProven1459=!!(_stamp1438(S.heroCreatedAt)&&_stamp1438(city.heroCreatedAt)&&_stamp1438(S.heroCreatedAt)===_stamp1438(city.heroCreatedAt)&&S.posUser&&typeof currentUser!=='undefined'&&currentUser&&S.posUser===currentUser.id&&validHeroName(S.heroName)); /* v1459 stamp alone is copied from profile during load and made fresh-device default look proven; proven local also needs this device's posUser ownership + name */
if(!force1177&&isFinite(city.lv)&&isFinite(S.lv)&&city.lv<S.lv&&!_recreate1438&&_localProven1459){window.__saveRegressionBlocked1438={reason:'level',localLv:S.lv,cloudLv:city.lv,at:Date.now()};if(city.heroCreated||validHeroName(city.heroName))heroExists=true;if(window.scheduleCloudSave)window.scheduleCloudSave();return false} /* v1459 disposable proof: fresh-device default S lv2/coins254 + name-only identity blocked the real cloud lv1 hero (coins121) as a level regression, reload kept fake default; block only when local hero stamp proves same hero, v1438 lv3 same-stamp protection preserved. v1438 live v1437 cloud-newer toast dropped level3->1: level never drops in play; only a proven fresh-start/recreate (different heroCreatedAt) may apply a lower level, ambiguous newer-stamped regression preserves higher local and pushes it back instead of overwriting identity/body */
/* v1148 Eron 18:54 many things not saved after leaving (potion
   use, HP/MP recovery, much else): the account read applied
   the cloud save unconditionally, so a stale cloud copy --
   pagehide keepalive blocked behind account-pending or lost
   with the page -- reverted potion/HP/MP/coins/XP/inventory/
   quests over the newer local save; only position was kept.
   Newer local now wins whole and is pushed back up; stale
   cloud can never revert a single field. */
/* v1177 dirty local progress (potion/HP/MP/coins/XP/inventory/
   quests/position/plot/construction changed, stamp not yet
   flushed) wins whole over any cloud copy landing in that
   window; only an explicit newer-local adopt bypasses. */
if(!force1177&&_localProven1459&&typeof saveDirty1046!=='undefined'&&saveDirty1046&&
  (!city.heroName||!S.heroName||city.heroName===S.heroName)&&
  (!S.posUser||!currentUser||S.posUser===currentUser.id)){
  if(city.heroCreated||validHeroName(city.heroName))heroExists=true;
  if(window.scheduleCloudSave)window.scheduleCloudSave();
  return false}
if(_localProven1459&&(S.savedAt1046||0)>(city.savedAt1046||0)&&
  (!city.heroName||!S.heroName||city.heroName===S.heroName)&&
  (!S.posUser||!currentUser||S.posUser===currentUser.id)){
  if(city.heroCreated||validHeroName(city.heroName))heroExists=true;
  if(window.scheduleCloudSave)window.scheduleCloudSave();
  return false}
const _tiny1855=(()=>{try{const t=JSON.parse(localStorage.getItem('etranom-pos1243')||'null');return t&&isFinite(t.px)&&isFinite(t.py)&&t.pscene&&(t.pscene==='in'&&t.pbuilding||!t.posUser||!currentUser||t.posUser===currentUser.id)&&(t.pscene!=='in'||t.pbuilding) /* v1859 live v1858 reload inside guardhouse returned waterfall rock: cloud tiny-key check required resolved account id while restore did not, stale cloud city place won; interior exact key authoritative like restore */?{px:t.px,py:t.py,pscene:t.pscene,pbuilding:t.pbuilding||''}:null}catch(e){return null}})(); /* v1857 live v1856 reload guardhouse/bridge/clinic returned above waterfall: tiny exact-place key won cloud only indoors, stale cloud city place overwrote the outdoor exact place; tiny key authoritative every scene, account-bound */const keepPos1047=_tiny1855||(((S.posAt1238||0)>=(city.posAt1238||0)) /* v1309 reload gate root: position keeps its own stamp; a newer cloud save with an older place never un-places the hero */&&(!S.posUser||!currentUser||S.posUser===currentUser.id)?{px:S.px,py:S.py,pscene:S.pscene,pbuilding:S.pbuilding||''}:null); /* v1855 cloud reconcile never un-places an interior tiny-key place */ /* v1047 capture before any cloud overwrite: stale cloud never un-places the hero, a newer local save keeps its outside/workshop position even when the account read lands before restore */
for(const k of['lv','xp','coins','hp','mp','pot','atk','def','atkBonus','defBonus','skin','heroStyle','ashBond','echoRating','echoStreak','echoWins','echoLosses','profVigor','profVigorAt'])if(isFinite(city[k]))S[k]=city[k];
/* v1148 offline HP/MP recovery: elapsed since the applied
   save regenerates at the hero's own regen rate (per battle
   turn ~= per 10s), capped 8h, never revives the dead, and
   the recovered state is saved again at once */
try{const el1148=Math.min(8*3600e3,Math.max(0,
  Date.now()-(city.savedAt1046||Date.now())));
  if(el1148>60e3&&S.hp>0&&(S.hp<maxHp()||S.mp<maxMp())){
    const d1148=heroStats().derived,t1148=el1148/10e3;
    S.hp=clamp(S.hp+d1148.regenHp*t1148,0,maxHp());
    S.mp=clamp(S.mp+d1148.regenMp*t1148,0,maxMp());
    S.regenAt1148=Date.now();
    setTimeout(()=>{try{save()}catch(e){}},0)}}catch(e){}
const cc=classIdFromValue(city.cls);if(cc)S.cls=cc;
if(typeof city.spec==='string'&&(!city.spec||(SPEC_STATS[city.spec]&&SPEC_STATS[city.spec][0]===S.cls)))S.spec=city.spec;
if(validHeroName(city.heroName)){S.heroName=city.heroName.trim();profileName=S.heroName;$('heroName').textContent=profileName}
if(city.heroCreated||validHeroName(city.heroName))heroExists=true;
restoreQuestState(city);
if(city.companion&&typeof city.companion==='object')S.companion=city.companion;if(city.guildHall&&typeof city.guildHall==='object')S.guildHall=city.guildHall;if(city.ashHome&&typeof city.ashHome==='object')S.ashHome=city.ashHome;if(city.wear&&typeof city.wear==='object')S.wear=city.wear;for(const k of['deep','ach','prof','mail','mounts','story','audio','counters','missions'])if(city[k]&&typeof city[k]==='object')S[k]=city[k];if(typeof authOpen!=='undefined'&&!authOpen&&typeof hero!=='undefined'&&typeof scene!=='undefined'&&scene!=='in'){stampPosition()} /* v1041 cloud load behind instant entry must not overwrite the live outside place with the older city place */
else{if(isFinite(city.px))S.px=city.px;if(isFinite(city.py))S.py=city.py;if(typeof city.pscene==='string')S.pscene=city.pscene;if(typeof city.pbuilding==='string')S.pbuilding=city.pbuilding}if(typeof currentUser!=='undefined'&&currentUser)S.posUser=currentUser.id;restoreExtraState(city);if(keepPos1047){S.px=keepPos1047.px;S.py=keepPos1047.py;S.pscene=keepPos1047.pscene;S.pbuilding=keepPos1047.pbuilding||'';if(window.__entered1272&&typeof scene!=='undefined'&&typeof restorePosition303==='function'&&(keepPos1047.pscene!==scene||Math.hypot(hero.x-keepPos1047.px,hero.y-keepPos1047.py)>120))restorePosition303()} /* v1858 live v1857 reload guardhouse/clinic/bridge all returned start by water: cloud keepPos only re-placed indoors, outdoor exact place updated S but hero stayed at boot/water spawn; exact place re-places in every scene */ /* v1856 cloud apply after entry left hero outside while exact place said inside: re-place inside the same building, resources untouched */const keepHouse1046=(S.savedAt1046||0)>(city.savedAt1046||0)?{plot:S.plot?{...S.plot}:null,houseBuild:S.houseBuild?JSON.parse(JSON.stringify(S.houseBuild)):null}:null;restoreHouseState(city);if(keepHouse1046&&(keepHouse1046.plot||keepHouse1046.houseBuild)){S.plot=keepHouse1046.plot;S.houseBuild=keepHouse1046.houseBuild} /* v1046 stale cloud never un-chooses the carpenter plan */
if((city.savedAt1046||0)>(S.savedAt1046||0)){S.savedAt1046=city.savedAt1046;saveBase1065=city.savedAt1046} /* v1065 applied state is this tab's synced base */if(Array.isArray(city.friends))S.friends=sanitizeFriends(city.friends);if(city.party!==undefined)S.party=sanitizeParty(city.party);if(city.guild!==undefined)S.guild=sanitizeGuild(city.guild);
hud();return true}
async function loadAccountData(){const uid494=currentUser&&currentUser.id;if(!uid494)return{ok:false,transient:true};let accountTransient1050=false,accountAuth1067=false,heroFound1097=false; /* v1050 a busy gateway is not 'no hero': transient account reads retry, only a definitive empty account reaches hero creation */ /* v494 account load reply only for the account that started it */
const ses1041=cachedSession1030();
const direct1041=!!(ses1041&&ses1041.access_token&&ses1041.user&&ses1041.user.id===uid494&&(!ses1041.expires_at||ses1041.expires_at*1000>Date.now()+5000)); /* v1041 account load goes direct whenever the token is live; waiting for SDK made entry slow/broken */
const read1041=(table,select)=>direct1041?directRows1038(table,select,uid494):supabase?supabase.from(table).select(select).eq('user_id',uid494).maybeSingle():Promise.reject(new Error('session refresh pending')); /* v1097 account read once per round: sbRetry doubled every profile/save request on the busy gateway, the calm account retry behind entry already re-reads */
const saveP1041=read1041('game_saves','save_data,updated_at').then(r=>r,e=>({data:null,error:e})); /* v1041 root: save promise was const inside the profile try, so the save try hit ReferenceError and cloud position/coins silently never applied */
try{
let profile=null;
const ext=await read1041('player_profiles','display_name,username,player_level,player_class,spec_id,hero_created_at');
if(!ext.error)profile=ext.data;
else if(accountAuthError1067(ext.error))accountAuth1067=true;else if(transient1028(ext.error))accountTransient1050=true;
else{ /* v1041 basic fallback only for a missing-column answer; a transient 504 must not add a second sequential wait before entry */
const basic=await read1041('player_profiles','display_name,username,player_level,player_class,hero_created_at') /* v1081 basic fallback must ask for the stamp too: it used to return a stamp-less profile and the assignment below erased the persisted stamp every entry */;
if(!basic.error)profile=basic.data;else if(accountAuthError1067(basic.error))accountAuth1067=true;else if(transient1028(basic.error))accountTransient1050=true}
if(!currentUser||currentUser.id!==uid494)return; /* v494 stale profile dropped */
if(profile){window.__level1332={lv:S.lv,profileLv:isFinite(profile.player_level)?profile.player_level:null,source:'save S.lv; profile level never overwrites hero'};window.__profileLv1439=isFinite(profile.player_level)?profile.player_level:null;if(window.__profileLv1439>S.lv&&(S.heroCreated||validHeroName(S.heroName))){window.__saveRegressionHold1439={profileLv:window.__profileLv1439,heroLv:S.lv,at:Date.now()};console.warn('[ETRANOM save] regression hold: profile level above hero, cloud save + profile sync blocked to preserve history')}else if(window.__saveRegressionHold1439&&S.lv>=window.__saveRegressionHold1439.profileLv)window.__saveRegressionHold1439=null; /* v1439 live v1438 still lv1: profile player_level is independent evidence of prior lv3; never let lv1 saves prune game_save_history (100 snapshots) or overwrite profile level before recovery decision */ /* v1322 level10 label investigation without touching hero: profile player_level recorded for diagnosis only, never assigned to S.lv */const prevHeroName1083=S.heroName,prevHeroCls1083=S.cls,prevHeroLv1084=S.lv;profileLoadedName=validHeroName(profile.display_name)?profile.display_name.trim():(validHeroName(profile.username)?profile.username.trim():'');
if(profileLoadedName){profileName=profileLoadedName;S.heroName=profileLoadedName;$('heroName').textContent=profileName} /* v1047 local identity stays complete, so reload enters instantly and restores the saved place */
const pc=classIdFromValue(profile.player_class);
if(pc){S.cls=pc;if(profile.spec_id&&SPEC_STATS[profile.spec_id]&&SPEC_STATS[profile.spec_id][0]===pc)S.spec=profile.spec_id}
if('hero_created_at' in profile){const profStamp1082=profile.hero_created_at&&isFinite(Date.parse(profile.hero_created_at))?new Date(Date.parse(profile.hero_created_at)).toISOString():'';const sameHero1083=!!(profileLoadedName&&prevHeroName1083&&profileLoadedName.toLowerCase()===String(prevHeroName1083).trim().toLowerCase())&&!!(pc&&prevHeroCls1083&&pc===prevHeroCls1083)&&!(isFinite(profile.player_level)&&isFinite(prevHeroLv1084)&&profile.player_level<prevHeroLv1084); /* v1084 root: v1083 matched name+class only, so a stamp-less recreated hero with the SAME name+class at a lower level (fresh-started in another tab/device) still inherited the deleted hero stamp, and a missing local name/class counted as a match; level never drops, so a lower profile level is a different hero, and identity must be present to be proven */if(profStamp1082)S.heroCreatedAt=profStamp1082;else if(!sameHero1083)S.heroCreatedAt='';profileHeroStamp1081={uid:uid494,stamp:S.heroCreatedAt||''}} /* v1083 root: a stamp-less profile for a DIFFERENT hero (fresh-started in another tab/device, recreated) kept the deleted hero's persisted stamp, so the new hero inherited it and a later ambiguous fresh start could read the still-present stamp-less hero as already gone; the known stamp is kept only when name+class still match the local hero */ /* v1082 stamp-less profile keeps the known persisted stamp instead of erasing it before the cloud save applies */ /* v1081 only a profile that actually carries the field may set/clear the stamp; a field-less fallback reply preserves the known stamp, and the guard makes the profile stamp win over the stale cloud save applied next */
if(profile.hero_created_at||(profileLoadedName&&pc)){heroExists=true;heroFound1097=true;S.heroCreated=1}}
}catch(e){if(accountAuthError1067(e))accountAuth1067=true;else if(transient1028(e))accountTransient1050=true;console.warn('[ETRANOM online] profile load deferred',e)}
try{
const {data,error}=await saveP1041;
if(error)throw error;
if(!currentUser||currentUser.id!==uid494)return; /* v494 stale cloud save dropped */
if(data){legacySave=(data.save_data&&typeof data.save_data==='object')?data.save_data:{};
cloudSaveRevision=data.updated_at||null;
const _applied1438=applyCloudCityState(legacySave.ashCityV150);
const ch=legacySave.character&&typeof legacySave.character==='object'?legacySave.character:null;
if(ch){const cn=validHeroName(ch.name)?ch.name.trim():'',cc=classIdFromValue(ch.classId||ch.class_id||ch.class||ch.archetype);
if(_applied1438&&cn){profileName=cn;S.heroName=cn;$('heroName').textContent=cn} /* v1438 character block no longer overwrites name/class/body after a blocked regression apply */
if(_applied1438&&cc)S.cls=cc;
const sp=ch.specId||ch.specializationId||ch.specialization_id||ch.specialization;
if(_applied1438&&sp&&SPEC_STATS[sp]&&SPEC_STATS[sp][0]===S.cls)S.spec=sp;
if(cn||cc){heroExists=true;heroFound1097=true}
const ash1097=legacySave.ashCityV150;if(ash1097&&(ash1097.heroCreated||validHeroName(ash1097.heroName)))heroFound1097=true;if(!heroExists&&Object.keys(legacySave).some(k=>!['ashCityV150','settings','meta'].includes(k)))heroExists=true;if(heroExists&&Object.keys(legacySave).some(k=>!['settings','meta'].includes(k)))heroFound1097=heroFound1097||!!(ash1097&&(ash1097.heroCreated||validHeroName(ash1097.heroName)))}} /* v1097 close character + data blocks */
}catch(e){if(accountAuthError1067(e))accountAuth1067=true;else if(transient1028(e))accountTransient1050=true;console.warn('[ETRANOM online] cloud save load deferred',e)}return{ok:!accountTransient1050&&!accountAuth1067,transient:accountTransient1050||accountAuth1067,auth:accountAuth1067,heroExists,heroFound1097} /* v1067 auth failure retries/refreshes, never definitive hero creation */}
let cloudDirtyAt1046=0,cloudDirtyGen1048=0,cloudSavedGen1048=0,lastCloudStart1250=0,cloudProgressPending1250=false;
window.scheduleCloudSave=function(kind1250){
if(window.__etranomFreshStart||!currentUser)return;
const uid511=currentUser.id,positionOnly1250=kind1250==='position';cloudDirtyGen1048++;if(!positionOnly1250)cloudProgressPending1250=true;else if(cloudProgressPending1250)return; /* progress timer already carries latest position too */ if(!cloudDirtyAt1046)cloudDirtyAt1046=Date.now();
clearTimeout(cloudSaveTimer);
const blocked1046=window.__accountPending1033===uid511||window.__instantPending1044; /* v1057 a stale pending flag from another account never blocks this account's save */
const delay1046=blocked1046?250:positionOnly1250?Math.max(120,30000-(Date.now()-lastCloudStart1250)):Math.max(0,Math.min(120,500-(Date.now()-cloudDirtyAt1046)));
cloudSaveTimer=setTimeout(()=>{if(!currentUser||currentUser.id!==uid511)return;if(window.__accountPending1033===uid511||window.__instantPending1044){window.scheduleCloudSave(positionOnly1250?'position':undefined);return}if(positionOnly1250&&Date.now()-lastCloudStart1250<30000){window.scheduleCloudSave('position');return}cloudDirtyAt1046=0;cloudProgressPending1250=false;saveCloudNow(window.__cloudKeepaliveQueued1050?{keepalive:true}:undefined)},delay1046)}; /* v1049 cloud save coalesced 120ms, max wait 500ms, blocked save retries instead of dropping; direct REST, never waits SDK; no per-tap network lag */
let cloudSaveRetry1040=0,cloudSaveFlights1057=0,cloudSaveSeq1057=0; /* v1040 transient save/expired token retries itself; v1057 parallel keepalive flights are counted, only the latest reply may move legacy/revision */
async function saveCloudNow(opts1049){
if(window.__etranomFreshStart||!currentUser)return false; /* v1145 landed truth for the plot-claim flush */
if(window.__accountPending1033===currentUser.id){if(opts1049&&opts1049.keepalive)window.__cloudKeepaliveQueued1050=true;if(window.scheduleCloudSave)window.scheduleCloudSave();return false} /* v1057 direct flush/pagehide/warm calls obey the same account-pending block as the scheduler: stale local state must not overwrite the cloud before the account read lands; the queued save runs when it lands, local copy is already sync on hide */
if((window.__instantPending1044&&!window.__instantFlush1044)||(cloudSaving&&!(opts1049&&opts1049.keepalive))){if(opts1049&&opts1049.keepalive)window.__cloudKeepaliveQueued1050=true;return false} /* v1057 keepalive during a running save starts the latest snapshot in parallel instead of queueing behind a non-keepalive fetch that dies with the page; pending instant purchase still owns the save row until confirmed */
if(opts1049&&opts1049.keepalive)window.__cloudKeepaliveQueued1050=false;const uid495=currentUser.id;if(typeof saveDirty1046!=='undefined'&&saveDirty1046&&typeof flushLocalSave1046==='function')flushLocalSave1046();stampPosition(); /* v1177 cloud snapshot carries a fresh monotonic stamp, never the pre-action stamp */lastCloudStart1250=Date.now();const flight1057=++cloudSaveSeq1057;cloudSaveFlights1057++;cloudSaving=true;const gen1048=cloudDirtyGen1048; /* v495 cloud-save reply only for starting account */
try{
const _heroName1438=validHeroName(S.heroName)?S.heroName.trim():(validHeroName(profileName)?profileName.trim():'');if(!_heroName1438||(S.posUser&&S.posUser!==uid495)){window.__saveBlocked1438={reason:!_heroName1438?'no-identity':'posUser',at:Date.now()};return false}if(window.__saveRegressionHold1439&&S.lv<window.__saveRegressionHold1439.profileLv){window.__saveBlocked1439={reason:'profile-level-regression',profileLv:window.__saveRegressionHold1439.profileLv,heroLv:S.lv,at:Date.now()};return false} /* v1439 preserve history/profile until Eron recovery decision */ /* v1438 never write an unidentified/other-account hero into this account row */
const oldChar=legacySave&&legacySave.character&&typeof legacySave.character==='object'?legacySave.character:{};
const character={...oldChar,name:_heroName1438,archetype:S.cls,classId:S.cls,level:S.lv,specialization:S.spec,specId:S.spec};
const base1525=(legacySave&&legacySave.ashCityV150)||{}; /* v1525 economy base at last sync */
const merged={...(legacySave||{}),character,ashCityV150:{...S,heroName:_heroName1438,posUser:uid495,heroCreated:heroExists?1:S.heroCreated,quests:S.quests,done:S.done,stats:heroStats()}};
const snapSavedAt1065=merged.ashCityV150.savedAt1046||0;const saveArgs1039={p_save_data:merged,p_expected_updated_at:cloudSaveRevision};
let data,error;
const ses1039=cachedSession1030();
if(ses1039&&ses1039.user&&ses1039.user.id===uid495&&ses1039.access_token&&(!ses1039.expires_at||ses1039.expires_at*1000>Date.now()+5000)){
const body1057=JSON.stringify(saveArgs1039);try{const r1039=await fetch1030(SUPABASE_URL+'/rest/v1/rpc/etranom_save_game_state_v1643',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+ses1039.access_token,'Content-Type':'application/json'},body:body1057,keepalive:!!(opts1049&&opts1049.keepalive)&&new TextEncoder().encode(body1057).length<60000 /* v1057 keepalive bodies over the browser 64KB cap reject outright; oversized snapshot falls back to ordinary fetch instead of guaranteed-dead closing save */});let j1039=null,bodyErr1054=null;try{j1039=await r1039.json()}catch(e){bodyErr1054=e}if(bodyErr1054)throw new Error('timeout: response body incomplete');if(!r1039.ok)throw httpError1099(j1039,r1039.status);data=j1039;error=null}catch(e){error=e}
}else if(supabase){({data,error}=await supabase.rpc('etranom_save_game_state_v1643',saveArgs1039))}
else{refreshSession1030();error=new Error('session refresh pending')}
if(error&&(transient1028(error)||/jwt|401|unauthorized|session/i.test(String(error.message||error)))&&currentUser&&currentUser.id===uid495&&true){const attempt1040=++cloudSaveRetry1040;refreshSession1030().catch(()=>{});setTimeout(()=>{if(currentUser&&currentUser.id===uid495&&window.__accountPending1033!==uid495){if(cloudSaving&&window.scheduleCloudSave)window.scheduleCloudSave();else saveCloudNow()}},[900,2200,5000,12000,30000][Math.min(attempt1040,5)-1])} /* v1040 save never silently dies on 504/expired token; account-bound, retries until it lands, account-bound */
if(error)throw error;
if(window.__etranomFreshStart||!currentUser||currentUser.id!==uid495)return false; /* v495 stale save reply dropped after fresh-start/account change */
const result=Array.isArray(data)?data[0]:data;cloudSaveRetry1040=0;if(flight1057!==cloudSaveSeq1057)return true; /* a newer flight owns the landed state */ /* v1057 an older parallel save reply never regresses legacy state/revision or applies server state over the newer snapshot */
if(result&&result.conflict&&!result.server_state&&!result.state&&!result.server_updated_at){window.__etranomFreshStart=true;clearTimeout(cloudSaveTimer);location.reload();return} /* v1073 save row deleted by fresh start (another tab/device): conflict with no server state must never retry with a null revision, that retry would insert the deleted hero back; reload into hero creation instead. A genuine first save has no expected revision and inserts without conflict. */
if(result&&result.conflict){legacySave=result.server_state||result.state||legacySave;
cloudSaveRevision=result.server_updated_at||cloudSaveRevision;
/* v941 live: a delayed own save conflicted and teleported the
   hero back. First conflict retries once with the fresh revision
   and the CURRENT scene/position; only a second conflict applies
   the server state. */
const serverCity1065=legacySave&&legacySave.ashCityV150;
if(serverCity1065){/* v1525 three-way merge: server settlement (counterparty market/auction/trade/mail) + local delta since base; blind retry used to erase seller proceeds */
 for(const k1525 of['coins','skin','pot','ashBond']){const sv=+serverCity1065[k1525]||0,bv=+base1525[k1525]||0,lv=+merged.ashCityV150[k1525]||0;S[k1525]=Math.max(0,sv+(lv-bv))}
 const sl1525=serverCity1065.loot||{},bl1525=base1525.loot||{},ll1525=merged.ashCityV150.loot||{};S.loot=S.loot||{};
 for(const k1525 of new Set([...Object.keys(sl1525),...Object.keys(ll1525)])){if(k1525==='named')continue; /* v1538 named loot is an object, numeric merge deleted it all */
  const v1525=(+sl1525[k1525]||0)+((+ll1525[k1525]||0)-(+bl1525[k1525]||0));if(v1525>0)S.loot[k1525]=v1525;else delete S.loot[k1525]}
 const sn1538=sl1525.named||{},bn1538=bl1525.named||{},ln1538=ll1525.named||{},mn1538={};
 for(const k1538 of new Set([...Object.keys(sn1538),...Object.keys(ln1538)])){const v1538=(+sn1538[k1538]||0)+((+ln1538[k1538]||0)-(+bn1538[k1538]||0));if(v1538>0)mn1538[k1538]=v1538}
 if(Object.keys(mn1538).length)S.loot.named=mn1538;else delete S.loot.named}if(serverCity1065&&(serverCity1065.savedAt1046||0)>snapSavedAt1065&&!saveDirty1046){if(applyCloudCityState(serverCity1065)){hud();toast('☁️ ذخیره ابری تازه‌تر بود و همان برگشت.')}else{stampPosition();setTimeout(()=>saveCloudNow(opts1049),350);toast('🛡️ پیشرفت بالاتر قهرمان حفظ شد و دوباره همگام می‌شود.')}} /* v1438 conflict toast/apply only when server state is not a level/identity regression; blocked regression retries higher local with fresh revision */ /* v1065 conflict from another tab/device: newer server save wins, stale tab never retries its old state over it; dirty local progress after the snapshot still retries below */else if(!window.__cloudConflictRetry941){window.__cloudConflictRetry941=1;stampPosition();setTimeout(()=>{window.__cloudConflictRetry941=0;saveCloudNow(opts1049)},350);toast('☁️ ذخیره ابری همگام شد؛ جای قهرمان حفظ شد.')}
else{if(applyCloudCityState(legacySave&&legacySave.ashCityV150)){hud();toast('☁️ ذخیره ابری تازه‌تر بود و همان برگشت.')}else{stampPosition();setTimeout(()=>saveCloudNow(opts1049),350);toast('🛡️ پیشرفت بالاتر قهرمان حفظ شد و دوباره همگام می‌شود.')}} /* v1438 second conflict no longer applies server state unconditionally */ /* v1041 conflict never teleports the live hero back to city */}
else if(result&&result.success){window.__cloudSaveOk1586=gen1048;legacySave=result.state||merged;cloudSaveRevision=result.updated_at||cloudSaveRevision;if(result.adjusted){applyCloudCityState(legacySave.ashCityV150);hud(); /* v1041 adjusted save keeps live place */toast('🛡️ سرور افزایش ناممکن سکه یا مواد را اصلاح کرد.')}syncProfileLevel();return true}
}catch(e){console.warn('[ETRANOM online] cloud save deferred',e)}
finally{cloudSaveFlights1057=Math.max(0,cloudSaveFlights1057-1);cloudSaving=cloudSaveFlights1057>0;if(window.__cloudSaveOk1586===gen1048&&gen1048>=cloudSavedGen1048)cloudSavedGen1048=gen1048; /* v1587 failed save never marked saved */const keep1050=!!window.__cloudKeepaliveQueued1050;window.__cloudKeepaliveQueued1050=false;if((cloudDirtyGen1048>gen1048||keep1050)&&currentUser&&currentUser.id===uid495){if(keep1050)saveCloudNow({keepalive:true});else if(window.scheduleCloudSave)window.scheduleCloudSave()}} /* v1048 a save tapped during a cloud flight is never dropped */}
function presenceMeta(){
return{user_id:currentUser.id,display_name:S.heroName||profileName||'قهرمان',player_level:S.lv,
hero_style:S.heroStyle,player_class:S.cls,scene,x:Math.round(hero.x),y:Math.round(hero.y),
face:hero.face,dir:hero.dir,moving:!!hero.moving,running:!!hero.running,
state:document.visibilityState==='hidden'?'away':'online',last_seen:new Date().toISOString()}}
async function trackPresence(force){
if(!presenceChannel||!currentUser)return;const ch514=presenceChannel,uid514=currentUser.id; /* v514 presence belongs to starting channel/account */
if(document.visibilityState==='hidden'&&!force)return;
const meta=presenceMeta(),key=[meta.scene,meta.x,meta.y,meta.face,meta.moving,meta.running,meta.player_level].join('|');
const now=Date.now();
if(!force&&key===lastPresenceKey&&now-lastPresenceAt<30000)return;
if(!force&&now-lastPresenceAt<10000)return; /* v1250 realtime presence movement coalesced; chat broadcast unaffected */
lastPresenceAt=now;lastPresenceKey=key;
try{if(presenceChannel===ch514&&currentUser&&currentUser.id===uid514)await ch514.track(meta)}catch(e){console.warn('[ETRANOM online] presence track deferred',e)}} /* v514 stale presence never announces on new channel */
function publishPresence(){if(currentUser&&presenceChannel)trackPresence(false)}
function rebuildRemotePlayers(){
if(!presenceChannel)return;
const state=presenceChannel.presenceState()||{},seen=new Set();
for(const [id,metas] of Object.entries(state)){
if(!currentUser||id===currentUser.id)continue;const _meta1844=(Array.isArray(metas)?metas:[metas]).filter(Boolean)[0];if(_meta1844&&_meta1844.display_name&&_meta1844.display_name===((typeof profileName!=='undefined'&&profileName)||S.heroName)&&isFinite(_meta1844.x)&&Math.hypot(_meta1844.x-hero.x,_meta1844.y-hero.y)<500&&_meta1844.scene===scene)continue; /* v1844 duplicate stacked Eron level plate after guild reload: own presence echo (guest session, currentUser unset) drew a second hero body+label at the hero */
const list=Array.isArray(metas)?metas:[metas];
const meta=list.filter(Boolean).sort((a,b)=>String(b.last_seen||'').localeCompare(String(a.last_seen||'')))[0];
if(!meta||!(['city','outside','grainfield','rootwood','ironhollow','sky','in'].includes(meta.scene) /* v1587 sky/interior players visible */ /* v1039 outside players visible */||/^[rz]\d+(_\d+)?$/.test(meta.scene))||!isFinite(meta.x)||!isFinite(meta.y))continue;
seen.add(id);const old=remotePlayers.get(id);
remotePlayers.set(id,{id,name:nm24(meta.display_name),
lv:Math.max(1,Math.min(100,Math.floor(Number(meta.player_level))||1)),style:meta.hero_style?1:0,
x:old&&old.scene===meta.scene?old.x:clamp(Number(meta.x),0,20480),y:old&&old.scene===meta.scene?old.y:clamp(Number(meta.y),0,20000),tx:clamp(Number(meta.x),0,20480),ty:clamp(Number(meta.y),0,20000),
scene:meta.scene,face:['n','s','e','w'].includes(meta.face)?meta.face:'s',dir:meta.dir<0?-1:1,moving:!!meta.moving,running:!!meta.running,phase:old?old.phase:0})}
for(const id of remotePlayers.keys())if(!seen.has(id))remotePlayers.delete(id);
setOnlineBadge()}
function updateRemotePlayers(dt){
for(const rp of remotePlayers.values()){
const dx=rp.tx-rp.x,dy=rp.ty-rp.y,d=Math.hypot(dx,dy);
if(d>1){const step=Math.min(d,(rp.running?430:285)*dt);rp.x+=dx/d*step;rp.y+=dy/d*step;rp.phase+=step/(rp.running?196:158)}
else if(rp.moving)rp.phase+=dt*5}}
function drawRemotePlayer(rp){
const st=rp.style;let idx=64+(st?3:0);
if(rp.moving){const row=(rp.face==='e'||rp.face==='w')?st*2+(rp.running?1:0):4+st*2+(rp.face==='s'?0:1);
idx=row*8+(Math.floor(rp.phase*8)%8)}
drawFrame(heroAnim,idx,rp.x,rp.y,96,rp.dir,.96,0,0,{phase:rp.phase,moving:rp.moving});
label(rp.x,rp.y-162,'🟢 '+rp.name+' • سطح '+fa(rp.lv),'#4ade80',21,true)} /* v1118 remote player is a body plate: exact or hide */
let presenceStarting1039=null,presenceTimer1039=null,presenceReady1040=false,presenceUid1040=null,presenceRetry1040=0,presenceRetryTimer1040=null;
function schedulePresenceRetry1040(uid1040){ /* v1040 SDK late/failed or channel error used to kill online presence until reload; recover by itself, account-bound, never gates entry */
if(presenceRetryTimer1040||!uid1040)return;
const delay1040=[1500,4000,9000,20000,45000][Math.min(presenceRetry1040,4)];presenceRetry1040++;
presenceRetryTimer1040=setTimeout(()=>{presenceRetryTimer1040=null;
if(currentUser&&currentUser.id===uid1040&&window.__presenceActive1040!==false)startPresence().then(()=>setOnlineBadge()).catch(()=>{})},delay1040)}
async function startPresence(){
if(presenceReady1040&&presenceChannel&&currentUser&&presenceUid1040===currentUser.id){clearInterval(presenceTimer1039);presenceTimer1039=setInterval(()=>trackPresence(false),30000);return} /* v1040 healthy channel kept, heartbeat re-armed after lifecycle wrapper cleared it */
if(presenceStarting1039)return presenceStarting1039;
const uid1040=currentUser&&currentUser.id;
presenceStarting1039=(async()=>{
if(!supabase&&window.__supabaseReady1032)await Promise.race([window.__supabaseReady1032,wait1028(6000)]); /* v1039 instant entry before SDK: presence joins when SDK lands, never dies on null */
if(!supabase){ /* v1040 first SDK load failed/late: load it again behind the hero */
try{window.__supabaseReady1032=loadSupabaseClient().then(c=>{supabase=c;return true}).catch(()=>false);
await Promise.race([window.__supabaseReady1032,wait1028(6000)])}catch(e){}}
if(!supabase||!currentUser||currentUser.id!==uid1040){schedulePresenceRetry1040(uid1040);return}
if(presenceChannel)await supabase.removeChannel(presenceChannel).catch(()=>{});
presenceReady1040=false;presenceUid1040=uid1040;
const ch1040=supabase.channel('etranom:global-presence',{config:{presence:{key:uid1040}}});
presenceChannel=ch1040;
ch1040.on('presence',{event:'sync'},rebuildRemotePlayers)
.on('presence',{event:'join'},rebuildRemotePlayers)
.on('presence',{event:'leave'},rebuildRemotePlayers)
.on('broadcast',{event:'chat'},({payload})=>{if(payload&&payload.text)pushChat(payload.name,payload.lv,payload.text,false)})
.on('broadcast',{event:'party'},({payload})=>onPartyMsg(payload))
.on('broadcast',{event:'guild'},({payload})=>onGuildMsg(payload));
const ok1040=await new Promise(resolve=>{
const timer=setTimeout(()=>resolve(false),8000);
ch1040.subscribe(async status=>{
if(status==='SUBSCRIBED'){clearTimeout(timer);presenceReady1040=true;presenceRetry1040=0;await trackPresence(true);rebuildRemotePlayers();setOnlineBadge();resolve(true)}
else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED'){clearTimeout(timer);if(presenceChannel===ch1040){presenceReady1040=false;schedulePresenceRetry1040(uid1040)}resolve(false)}})});
if(!ok1040){if(presenceChannel===ch1040)presenceChannel=null;schedulePresenceRetry1040(uid1040);return}
clearInterval(presenceTimer1039);presenceTimer1039=setInterval(()=>trackPresence(false),30000)})().finally(()=>{presenceStarting1039=null});return presenceStarting1039}
let enterBusy496=null,enterUser496=null;
let entryRetryT1050=0,entryRetryN1050=0;
function cancelEntryRetry1050(){clearTimeout(entryRetryT1050);entryRetryT1050=0;entryRetryN1050=0}
function scheduleEntryRetry1050(session,pending1050){ /* v1050 live v1048: entry sat on the busy-server form with no answer; a transient account read now releases the form and re-enters by itself, hero/coins untouched */
if(entryRetryT1050||!session||!session.user)return;
const delays1050=[1200,2500,5000,10000,20000,40000];
const delay1050=delays1050[Math.min(entryRetryN1050++,delays1050.length-1)];
entryRetryT1050=setTimeout(async()=>{entryRetryT1050=0;
if(currentUser&&currentUser.id!==session.user.id)return;
if(authBusy482){scheduleEntryRetry1050(session,pending1050);return}
if(pending1050){const r1050=await Promise.race([Promise.resolve(pending1050).then(r=>({done:true,r}),e=>({done:true,error:e})),wait1028(3000).then(()=>({done:false}))]);
if(!r1050.done){scheduleEntryRetry1050(session,pending1050);return}
if(!r1050.error&&!(r1050.r&&r1050.r.transient&&!heroExists)){entryRetryN1050=0;enterGame(session).catch(()=>scheduleEntryRetry1050(session,null));return}}
enterGame(session).catch(()=>scheduleEntryRetry1050(session,null))},delay1050)}
async function enterGame(session){const uid496=session&&session.user&&session.user.id;if(!uid496)return;
if(enterBusy496&&enterUser496===uid496)return enterBusy496; /* v496 duplicate enter for same account coalesced */
enterUser496=uid496;enterBusy496=(async()=>{while(!window.__wholeContentReady1654){if(window.__wholeContentError1654)throw new Error('whole-content-failed-1669: '+window.__wholeContentError1654); /* v1666 auto-login never waits forever on failed download */try{const _bp1654=document.getElementById('bootCover1569');if(_bp1654)_bp1654.style.display='flex';const _bn1654=document.getElementById('authNote');if(_bn1654)_bn1654.textContent=window.__wholeContentError1654?('دانلود کل محتوا کامل نشد: '+window.__wholeContentError1654+' — برای تلاش دوباره صفحه را تازه کن.'):'اول کل محتوای بازی دانلود و ذخیره می‌شود، بعد وارد بازی می‌شوی…'}catch(_){}await new Promise(r=>setTimeout(r,250))} /* v1654 Eron order: whole content download/load/store FIRST, only then enter game */
if(profileHeroStamp1081.uid&&profileHeroStamp1081.uid!==uid496)profileHeroStamp1081={uid:'',stamp:''};if(S.posUser&&S.posUser!==uid496){Object.assign(S,{regionGate1251:{unlocked:[],defeatedAt:{}},bossRooms:{},difficulty:'normal',guildHall:null,ashHome:null,wear:null,missions:null,friends:[],mount:0,skillStones:null,bossSkills:null,fusedSkills:null,souls:null,mail:null,story:null,profVigor:100,profVigorAt:0, /* v1538 fresh hero inherits no gates/boss cooldowns/difficulty/guild/home/mount/stones from deleted hero */lv:1,xp:0,coins:100,hp:120,mp:60,pot:3,atk:14,def:6,atkBonus:0,defBonus:0,cls:'warrior',spec:'',heroName:'',heroCreated:0,heroCreatedAt:'',skin:0,heroStyle:0,loot:{},quests:{},done:{},friends:[],party:null,guild:null,companion:null,wear:null,plot:null,houseBuild:null,mats:{wood:0,stone:0,iron:0},px:1024,py:1270,pscene:'city',pbuilding:'',savedAt1046:0,posAt1238:0,posUser:uid496});profileName='';profileLoadedName='';legacySave=null;cloudSaveRevision=null;window.__accountSwitchReset1438=true} /* v1438 live v1437 root candidate: account switch cleared only plot/stamp, previous account hero level/class/race/customization stayed in memory, entered instantly and could be saved into the new account; mismatch now resets in-memory hero only (localStorage copy untouched) and account read proves the real hero behind pending-save block */const localHero1097=!!(S.heroCreated||validHeroName(S.heroName));const liveToken1097=!!(session.access_token&&(!session.expires_at||session.expires_at*1000>Date.now()+5000));const instant1033=(localHero1097||liveToken1097)&&(!S.posUser||S.posUser===uid496);heroExists=instant1033;profileLoadedName='';currentUser=session.user;window.__instantEntry1033=instant1033;if(session.access_token){memorySession1256=session;try{localStorage.removeItem('etranom-signed-out-1098')}catch(e){}}if(session.user.email){try{localStorage.setItem('etranom-last-account-1097',JSON.stringify({uid:uid496,email:String(session.user.email).toLowerCase()}))}catch(e){}} /* v1097 root of busy-form entry: a live session with no hero copy on this device still waited on profile+cloud-save reads (3s race, then busy form + retry loop) although the session itself already proves the account; entry is instant now, account reconciles behind, cloud save stays blocked until it lands, and a definitively empty account is routed to hero creation below. Last account (uid+email only, never password) lets a known hero on this device enter at boot/tap even if the session was evicted. */ /* v1033 root: v1032 still awaited account load up to 3.5s before control; a hero already on this device enters now, account refreshes behind him */window.__entryTiming=Object.assign(window.__entryTiming||{},{session:Math.round(performance.now())});
const loadAccount1043=async()=>{try{const r1067=await loadAccountData();if(r1067&&r1067.auth){const ok1067=await refreshSession1030().catch(()=>false);if(ok1067&&currentUser&&currentUser.id===uid496)return await loadAccountData()}return r1067}catch(e1043){ /* v1043 root of cannot-enter: an expired saved token made the direct account read fail once and it was never retried, so cloud hero/coins/position never landed (and a no-local-hero device fell to hero creation). Refresh direct, then read once more. */ const ok1043=await refreshSession1030().catch(()=>false);if(ok1043&&currentUser&&currentUser.id===uid496)return await loadAccountData();throw e1043}};
if(instant1033){profileName=S.heroName||'';window.__accountPending1033=uid496;const gen1097=window.__accountRetryGen1097=(window.__accountRetryGen1097||0)+1;const accountRetry1056=()=>{if(window.__accountRetryGen1097!==gen1097)return;const ses1097=cachedSession1030();if(!ses1097||!ses1097.user||ses1097.user.id!==uid496||!ses1097.access_token){setTimeout(()=>{if(currentUser&&currentUser.id===uid496)accountRetry1056()},15000);return} /* v1097 known-hero entry with no session sends no account request at all until a session lands */loadAccount1043().then(r1056=>{if(!currentUser||currentUser.id!==uid496||window.__accountRetryGen1097!==gen1097)return;if(r1056&&r1056.transient){const n1056=window.__accountRetry1050=(window.__accountRetry1050||0)+1;setTimeout(()=>{if(currentUser&&currentUser.id===uid496)accountRetry1056()},[4000,8000,15000,30000,45000,60000][Math.min(n1056-1,5)]);return}window.__accountRetry1050=0;if(window.__accountPending1033===uid496)window.__accountPending1033=null;if(r1056&&r1056.ok&&!r1056.heroFound1097&&!localHero1097){heroExists=false;authOpen=true;if(profileLoadedName)$('heroNameInput').value=profileLoadedName;renderCreate();$('createGate').classList.add('show');document.body.classList.remove('auth-checking');return} /* v1097 definitively empty account reaches hero creation, default state never saved over it */heroExists=true;hud();if(window.scheduleCloudSave)window.scheduleCloudSave()}).catch(()=>{if(!currentUser||currentUser.id!==uid496||window.__accountRetryGen1097!==gen1097)return;const n1056=window.__accountRetry1050=(window.__accountRetry1050||0)+1;setTimeout(()=>{if(currentUser&&currentUser.id===uid496)accountRetry1056()},[4000,8000,15000,30000,45000,60000][Math.min(n1056-1,5)])})};accountRetry1056()} /* v1056 account refresh behind instant hero never gives up after six tries and cloud save stays blocked until it lands, so busy-server entry cannot overwrite cloud save with stale local state */
else{const pending1050=loadAccount1043();const settled1050=await Promise.race([pending1050.then(r=>({done:true,r}),e=>({done:true,error:e})),wait1028(3000).then(()=>({done:false}))]); /* v1050 no-local-hero entry never strands on a busy form: 3s deadline, form released, automatic re-entry behind it; definitive empty account still reaches hero creation */
if(!settled1050.done||settled1050.error||(settled1050.r&&settled1050.r.transient&&!heroExists)){scheduleEntryRetry1050(session,pending1050);document.body.classList.remove('auth-checking');$('authGate').classList.remove('hidden');authSay('سرور شلوغ است؛ قهرمان و سکه‌ات سالم است. خودکار دوباره وارد می‌شوم…');return}}
if(!currentUser||currentUser.id!==uid496)return;
$('authGate').classList.add('hidden');
if(!heroExists){
if(profileLoadedName)$('heroNameInput').value=profileLoadedName;
renderCreate();$('createGate').classList.add('show');document.body.classList.remove('auth-checking');return}
try{if(window.__entered1272&&currentUser&&currentUser.id===uid496){authOpen=false;$('authGate').classList.add('hidden');$('createGate').classList.remove('show')}else await finishEnter()}catch(e){if(heroExists){authOpen=false;document.body.classList.remove('auth-pending','auth-checking');$('authGate').classList.add('hidden')}else{$('authGate').classList.remove('hidden');document.body.classList.remove('auth-checking');authSay('ورود کامل نشد؛ دوباره وارد شو.')}}})().finally(()=>{if(enterUser496===uid496){enterBusy496=null;enterUser496=null}});
const _enterP1511=enterBusy496;return Promise.race([_enterP1511,(async()=>{while(!window.__wholeContentReady1654)await wait1028(250);await wait1028(12000)})().then(()=>{ /* v1657 entry 12s cap starts only after whole content ready; download time never kills auto-login */if(enterBusy496===_enterP1511){enterBusy496=null;enterUser496=null}throw new Error('entry timeout')})])} /* v1511 entry flight bounded: a never-settling enterGame no longer locks every later login tap to the same dead promise */
function restorePosition303(){
try{const _pk1303=JSON.parse(localStorage.getItem('etranom-pos1243')||'null');
 if(_pk1303&&isFinite(_pk1303.px)&&isFinite(_pk1303.py)&&
  (true) /* v1835 live v1834 reload bridge lost, start near Ella/Mira/Tara: tiny exact-place key is authoritative on this device whenever user matches; a later full/cloud stamp at the boot place must never outrank it */ /* v1834 fresh tiny key within 30s */&& /* v1307 reload market entrance root: fresh interior place beats stale entrance save */
  (_pk1303.pscene==='in'||!_pk1303.posUser||!S.posUser||_pk1303.posUser===S.posUser)){ /* v1856 live v1855 reload inside guardhouse returned outside by water: interior exact-place key authoritative even when account id not yet known at boot */
  S.px=_pk1303.px;S.py=_pk1303.py;S.pscene=_pk1303.pscene;
  S.pbuilding=_pk1303.pbuilding||'';S.posAt1238=_pk1303.posAt}}catch(e){}
 /* v1303 exact position save: freshest tiny key wins over cloud/local */
const okScene=sc=>sc==='city'||sc==='outside'||sc==='sky'||sc==='in'||!!SETTLEMENTS[sc]||/^r([1-9]|10)$/.test(sc)||/^z([1-9]|10)_([1-5])$/.test(sc); /* v1259 interior reload */
let sc=okScene(S.pscene)?S.pscene:'city',px=+S.px,py=+S.py;
if(S.posUser&&currentUser&&S.posUser!==currentUser.id&&sc!=='in'){sc='city';px=1024;py=1270} /* v1856 reload inside guardhouse/bridge returned start: account-id timing never un-places an interior exact place */
if(!isFinite(px)||!isFinite(py)){px=1024;py=sc==='city'?1270:1520}
scene=sc;curB=sc==='in'?(B.find(v=>v.id===S.pbuilding)||ALL_B.find(v=>v.id===S.pbuilding)||ALL_B.find(v=>v.id==='market')||null):null;if(sc==='in'&&!curB)scene='city'; /* v1305 reload gate root: interior exact place kept, building resolved, never city gate */battle=null;entranceAnim=null;heroAlpha=1;camX=null;camY=null;camScene='';panelOpen=false; /* v1259 reload inside market/building stays inside */const _pw900=document.getElementById('panelWrap');if(_pw900)_pw900.style.display='none';document.body.classList.remove('panel-open'); /* v900 restore never strands fade/panel/camera */
const sz=sceneSize();px=clamp(px,24,sz.w-24);py=clamp(py,32,sz.h-32); /* v1308 reload exact place: bounds clamp only, never pushed to entrance/gate */
hero.x=px;hero.y=py;hero.vx=0;hero.vy=0;hero.speed=0;hero.moving=false;hero.running=false;if(scene==='in'&&hero.y<1250){hero.x=indoorSize().exitX||704;hero.y=1490;hero.face='n'} /* v1811 spawn visible: saved deep-interior place behind counter/crystal hid the body label-only at entry; restore lands on open exit floor, saved south place kept exact */ /* v1322 live v1321 exterior->interior after 6s body/label/gun gone, two bodiless shadows, ArrowUp no stride root: delayed account restore changed scene/curB without synchronizing hero draw state; transition now syncs coordinates/camera/alpha/dir/phase/input in one place, single stable body stride */hero.dir=hero.dir<0?-1:1;if(!['n','s','e','w'].includes(hero.face))hero.face=scene==='in'?'n':'s';if(!isFinite(hero.phase))hero.phase=0;if(!isFinite(hero.actionT))hero.actionT=0;if(!isFinite(hero.turnT))hero.turnT=0;if(scene==='in'&&curB){const _iz1332=indoorSize(),_ex1332=_iz1332.exitX||_iz1332.cx;if(!(hero.x>=60&&hero.x<=1348&&hero.y>=280&&hero.y<=1700)){hero.x=_ex1332;hero.y=1490;hero.face='n'}hero.x=clamp(hero.x,90,1318);hero.y=clamp(hero.y,300,1680)}try{moveTarget=null}catch(e){}window.__sceneTransition1332={scene:scene,building:curB?curB.id:'',x:Math.round(hero.x),y:Math.round(hero.y),face:hero.face,dir:hero.dir,at:Date.now()};window.__level1332={lv:S.lv,source:'save S.lv'};
if(scene!=='in'&&typeof solidAt==='function'&&solidAt(hero.x,hero.y)) /* v1859 live v1858 reload landed hero on waterfall rock/in water: disabled solid rescue kept a solid saved place forever; bounded ring search to nearest free ground, exact free place untouched */{let freed=false; /* v1303 reload reset gate root: saved place solid-searched up to 360px and teleported; exact place kept, collision resolves on move */ /* v1296 live v1295 reload market->fountain root: interior saved place was solid-tested against city footprints and teleported out; interior place is exact, never searched */ /* v1241 restore before modules: base solidAt lacks footprint tables, exact saved place kept, never reset to start */
for(let r=18;r<=360&&!freed;r+=18)for(let a=0;a<24;a++){
const ex=px+Math.cos(a*Math.PI/12)*r,ey=py+Math.sin(a*Math.PI/12)*r;
if(ex>110&&ex<sz.w-110&&ey>120&&ey<sz.h-110&&!solidAt(ex,ey)){hero.x=ex;hero.y=ey;freed=true;break}}
if(!freed){if(sc==='outside'){scene='outside';hero.x=10240;hero.y=7248}else{scene='city';hero.x=1024;hero.y=1270}}} /* v1041 outside restore never falls back to south fountain */
stampPosition();try{hud()}catch(e){}try{if(typeof drawMini==='function')drawMini()}catch(e){}return{scene:scene,x:Math.round(hero.x),y:Math.round(hero.y)}} /* v900 place+minimap sync on restore */ /* v1047 a minimap/HUD fault after restore never throws the hero back to the city fountain */
async function finishEnter(){
/* v902 black-screen root: deferred world scripts (outside renderer,
   gardens, minimap) must exist before restore/render; entry could
   finish first and strand auth-pending with only the FPS pill. */
if(document.readyState==='loading'&&!window.__instantEntry1033)await Promise.race([new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true})),new Promise(r=>setTimeout(r,1200))]); /* v1033 instant hero never waits for 141 deferred scripts; frame fallback covers the gap */
await Promise.race([window.__heroSpriteReady1372||Promise.resolve(),new Promise(r=>setTimeout(r,900))]);
 /* v1638 very-old entry restored: no unified-download wait before entry */
try{restorePosition303()}catch(e){if(scene==='city'&&hero.x===1024&&hero.y===1270){curB=null;battle=null;entranceAnim=null;heroAlpha=1;camX=null;camY=null;camScene=''}else{curB=null;battle=null;entranceAnim=null;heroAlpha=1;camX=null;camY=null;camScene=''}} /* v1047 restore fault keeps the restored place; only a never-restored hero falls back */
finally{authOpen=false;window.__entered1272=true;window.__enteredAt1858=performance.now();window.__entryHero1858={x:hero.x,y:hero.y}; /* v1858 entry stamp for exact-place boot guard */try{if(window.__boot1240&&!window.__boot1240.started){window.__boot1240.started=true;scheduleFrame1683()}}catch(e){}window.__entryTiming=Object.assign(window.__entryTiming||{},{control:Math.round(performance.now())});document.body.classList.remove('auth-pending','auth-checking');window.__entryTiming=Object.assign(window.__entryTiming||{},{oldEntry1638:true});$('authGate').classList.add('hidden');$('createGate').classList.remove('show')} /* v1533 live v1525 first frame: gate stays up (loading text) until first complete plate+hero frame, bounded 2.5s escape onto explicit loading frame; never dark empty scene as entered */
try{setOnlineBadge();hud();nearT=0;drawMini()}catch(e){}
setTimeout(()=>startPresence().then(()=>setOnlineBadge()).catch(()=>{}),5000); /* v1098 presence/realtime deferred 5s so startup requests never compete with entry/sync */
toast('🟢 آنلاین شدی، '+profileName+'! بازیکن‌های واقعی شهر و آبادی‌ها را می‌بینی.');
window.scheduleCloudSave()}
function createSay(t){$('createNote').textContent=t}
let createBusy483=false;async function createHero(){
if(createBusy483)return createSay('در حال ساخت قهرمان است؛ کمی صبر کن.'); /* v483 Enter cannot double-create */
const uid497=currentUser&&currentUser.id;if(!uid497)return createSay('برای ساخت قهرمان باید وارد حساب آنلاین باشی.');const name=$('heroNameInput').value.trim(),pickedCls483=pickedClass; /* v497 hero-create reply only for starting account */ /* v483 class captured at submit, card clicks during RPC cannot split profile vs save class */
if(!validHeroName(name))return createSay('نام قهرمان باید ۲ تا ۲۰ نویسه باشد؛ فقط حرف، عدد، فاصله، _ یا -.');
const btn=$('createHeroBtn');btn.disabled=true;createBusy483=true;createSay('در حال ساخت قهرمان…');
try{
let serverDone=false,serverStats=null,createdStamp1080='';
try{const {data,error}=await (supabase?supabase.rpc('etranom_create_hero_v176',{p_name:name,p_class:pickedCls483}):directRpc1041('etranom_create_hero_v176',{p_name:name,p_class:pickedCls483})); /* v1041 create hero direct, no SDK wait */
if(error)throw error;
const result=Array.isArray(data)?data[0]:data;
serverDone=true;serverStats=result&&result.stats;
if(result&&result.save_data)legacySave=result.save_data;
if(result&&result.updated_at)cloudSaveRevision=result.updated_at;
}catch(e){
const m=(e&&e.message)||'';
if(/duplicate hero name|unique|already taken/i.test(m))throw new Error('این نام قهرمان قبلاً گرفته شده؛ نام دیگری انتخاب کن.');
if(/hero already exists/i.test(m))throw new Error('این حساب از قبل قهرمان دارد؛ صفحه را دوباره باز کن تا مستقیم وارد شهر شوی.');
if(!/etranom_create_hero_v176|schema cache|PGRST202|could not find the function|function .* does not exist/i.test(m+' '+(e&&e.code||'')))throw e;
console.warn('[ETRANOM v177] hero RPC not installed yet, direct Supabase profile write',e)}
if(!currentUser||currentUser.id!==uid497)throw new Error('حساب عوض شد؛ ساخت قهرمان روی حساب تازه اعمال نشد.'); /* v497 stale create dropped */
if(!serverDone&&!supabase){createdStamp1080=await directProfile1041(name,pickedCls483,uid497)||''} /* v1041 profile fallback direct too */
else if(!serverDone){
const {data:dup,error:dupErr}=await supabase.from('player_profiles').select('user_id').ilike('display_name',name).neq('user_id',uid497).limit(1);
if(!dupErr&&dup&&dup.length)throw new Error('این نام قهرمان قبلاً گرفته شده؛ نام دیگری انتخاب کن.');
const row={user_id:uid497,username:'etranom_'+uid497.replace(/-/g,'').slice(0,16),display_name:name,player_level:1,player_class:pickedCls483,hero_created_at:new Date().toISOString(),updated_at:new Date().toISOString()}; /* v1079 see directProfile1041 */
const {error:upErr}=await supabase.from('player_profiles').upsert(row,{onConflict:'user_id'});
if(upErr){const {error:updErr}=await supabase.from('player_profiles')
.update({display_name:name,player_level:1,player_class:pickedCls483,hero_created_at:row.hero_created_at,updated_at:row.updated_at}).eq('user_id',uid497);
if(updErr)throw updErr}createdStamp1080=row.hero_created_at}
if(!currentUser||currentUser.id!==uid497)throw new Error('حساب عوض شد؛ ساخت قهرمان روی حساب تازه اعمال نشد.');
const e=classStats(pickedCls483,'',1),derived=serverStats&&serverStats.derived?serverStats.derived:e.derived;
Object.assign(S,{lv:1,xp:0,coins:100,mats:null,plot:null,houseBuild:null,sky1233:null,npc1244:null,guestErrands:{},outsideErrands899:{},outsideGarden901:null,sourcePack:{mats:{},owned:{},equipped:{},recipes:{},derived:null},sourceQuest:{step:0,state:'available',defeated:0},sourceSide1249:{},sourceDeep:{run:null,ruinsStage:0,ruinsClears:0},regionChains:{},regionGear:{owned:{},equipped:{}},regionElixirs:{},regionBanners:{owned:{},raised:{}},deep:null,deepEvent:null,companion:null,bossOath887:null,mounts:null,mountRental:null,counters:null,prof:null,ach:null,profPath890:null, /* v744/v830/v867/v868/v869/v870/v885/v888/v889/v890 fresh hero inherits nothing */hp:derived.maxHp,mp:derived.maxMp,pot:3,atkBonus:0,defBonus:0,skin:0,loot:{},
cls:pickedCls483,spec:'',party:null,guild:null,friends:null,guildHall:null,ashHome:null,wear:null,mail:null,missions:null,story:null,regionGate1251:null,bossRooms:null,difficulty:null,skillStones:null,bossSkills:null,fusedSkills:null,souls:null,mount:null, /* v1587 fresh hero inherits nothing from the deleted hero */ashBond:0,echoRating:1000,echoStreak:0,echoWins:0,echoLosses:0,heroName:name,heroCreated:1,heroCreatedAt:createdStamp1080,heroStyle:(window.__custom1257&&window.__custom1257.gender==='زن')?1:pickedCls483==='ranger'?1:0,race1257:window.pickedRace1257||'human',custom1257:window.__custom1257||null,skill1257:null,quests:{},done:{},px:1024,py:1270,pscene:'city',posUser:uid497});
profileHeroStamp1081={uid:uid497,stamp:createdStamp1080||'',pending1082:!!(serverDone&&!createdStamp1080)}; /* v1082 created hero owns the guard at once: known stamp wins over stale cloud, unknown RPC stamp blocks stale save stamps while capture retries */
const stampGuard1083=profileHeroStamp1081; /* v1083 capture belongs to this exact hero generation */
if(serverDone&&!createdStamp1080){(async()=>{for(const delay1081 of[0,1500,4000,9000,20000,45000,60000]){if(delay1081)await wait1028(delay1081);if(profileHeroStamp1081!==stampGuard1083)return; /* v1083 fresh start/recreate replaced the guard: a late capture reply for the deleted hero must never stamp the new same-name hero */if(!currentUser||currentUser.id!==uid497||S.heroName!==name)return;if(S.heroCreatedAt){profileHeroStamp1081={uid:uid497,stamp:S.heroCreatedAt};return} /* v1083 stamp landed another way: pending guard lifts instead of blocking save stamps for the whole tab life */try{let prof1080=null;const ses1080=cachedSession1030();if(ses1080&&ses1080.user&&ses1080.user.id===uid497&&ses1080.access_token&&(!ses1080.expires_at||ses1080.expires_at*1000>Date.now()+5000))prof1080=(await directRows1038('player_profiles','display_name,hero_created_at',uid497)).data;else if(supabase)prof1080=(await supabase.from('player_profiles').select('display_name,hero_created_at').eq('user_id',uid497).maybeSingle()).data;if(profileHeroStamp1081!==stampGuard1083)return;if(prof1080&&prof1080.hero_created_at&&isFinite(Date.parse(prof1080.hero_created_at))&&currentUser&&currentUser.id===uid497&&S.heroName===name&&String(prof1080.display_name||'').trim().toLowerCase()===name.trim().toLowerCase()){S.heroCreatedAt=new Date(Date.parse(prof1080.hero_created_at)).toISOString();profileHeroStamp1081={uid:uid497,stamp:S.heroCreatedAt};save();return}if(prof1080&&'hero_created_at' in prof1080&&!prof1080.hero_created_at){if(profileHeroStamp1081===stampGuard1083)profileHeroStamp1081={uid:uid497,stamp:''};return} /* RPC profile provably stamp-less: stop, identity guard remains, pending guard lifts */}catch(e){}}})()} /* v1081 one busy capture read used to leave an RPC-created hero stamp-less in the save; capture retries calmly behind entry, account+hero bound, never delays entry */
scene='city';curB=null;hero.x=1024;hero.y=1270;hero.face='s';
window.__etranomFreshStart=false; /* v1293 new hero server-landed: save unblocks only now */
heroExists=true;profileName=name;$('heroName').textContent=name;
try{localStorage.setItem('etranom-ashcity-v118',JSON.stringify(S))}catch(err){}
saveCloudNow().catch(()=>{}); /* auth1370 create instant, cloud save behind entry */
toast('🏰 قهرمان '+name+' — '+CLASS_STATS[pickedCls483].name+' ساخته شد!');
await finishEnter();
}catch(e){createSay(e.message||'ساخت قهرمان انجام نشد؛ دوباره تلاش کن.')}
finally{btn.disabled=false;createBusy483=false}}
$('createHeroBtn').addEventListener('click',createHero);
$('randomNameBtn').addEventListener('click',()=>{if(createBusy483)return; /* v485 name locked while creating */const names=['آرش خاکستر','سایه‌بان','رها','کیان','مهتاب','آذر','سورن','نیلوفر','بردیا','ترانه','آریا','یاسمین'];$('heroNameInput').value=names[Math.floor(Math.random()*names.length)]});
$('heroNameInput').addEventListener('keydown',e=>{if(e.key==='Enter')createHero()});
function authErrorFa(e){
const m=(e&&e.message)||String(e||'');
if(e&&e.code==='invalid_credentials'||/invalid login credentials/i.test(m))return 'ایمیل یا رمز عبور نادرست است.';
if(/already registered|already exists/i.test(m))return 'این ایمیل قبلاً حساب دارد؛ با همان ایمیل وارد شو.';
if(/password/i.test(m)&&/6|least|short/i.test(m))return 'رمز عبور باید حداقل ۶ نویسه باشد.';
if(/email/i.test(m)&&/invalid|valid/i.test(m))return 'ایمیل معتبر وارد کن.';
if(e&&e.status===429)return 'تلاش‌ها زیاد شده؛ ۳۰ ثانیه صبر کن و دوباره بزن.';if(e&&e.status>=500)return 'سرور ورود موقتاً خطا داد؛ قهرمان و سکه‌ات سالم است و فرم باز است.';if(transient1028(e))return 'اتصال به مسیر ورود برقرار نشد؛ اینترنت را بررسی کن و دوباره بزن.';
return 'ورود انجام نشد'+(e&&e.status?' (HTTP '+e.status+(e.code?'/'+e.code:'')+')':'')+': '+m.slice(0,120)}
async function directSignIn1037(email,password,signal1042){ /* v1037 entry never waits for the SDK CDN: GoTrue REST directly, hedged by caller; session persisted in SDK storage shape + setSession when SDK lands */ const r=await fetch1030(SUPABASE_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password}),signal:signal1042}); let j=null,bodyErr1054=null;try{j=await r.json()}catch(e){bodyErr1054=e} if(bodyErr1054)return{data:null,error:new Error('timeout: response body incomplete')}; if(!r.ok||!j||!j.access_token){return{data:null,error:httpError1099(j,r.status)}} const ses={access_token:j.access_token,refresh_token:j.refresh_token,expires_in:j.expires_in,expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),token_type:j.token_type||'bearer',user:j.user}; persistSession1038(ses);return{data:{session:ses,user:ses.user},error:null}}
let authGen498=0;
let authFlight1036=null;
let authRetryT1050=0,authRetryN1050=0;
function cancelAuthRetry1050(){clearTimeout(authRetryT1050);authRetryT1050=0;authRetryN1050=0}
const authTab1064=(()=>{try{let t1064=sessionStorage.getItem('etranom-tab-1064');if(!t1064){t1064='t'+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36);sessionStorage.setItem('etranom-tab-1064',t1064)}return t1064}catch(e){return 't'+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36)}})(); /* v1064 live v1055 entry still incomplete on busy server, form FPS63 avg59: every open tab auto-retried the password grant and loaded the same gateway. One tab now owns the grant lease; other tabs wait for the session it lands, hidden tabs pause auto-retry, and no password/email is stored in the lease. */
const AUTH_LEASE1064='etranom-auth-lease-1064';let authLeaseTimer1064=0;
function readAuthLease1064(){try{const v=JSON.parse(localStorage.getItem(AUTH_LEASE1064)||'null');return v&&v.owner&&isFinite(v.until)?v:null}catch(e){return null}}
function writeAuthLease1064(){try{localStorage.setItem(AUTH_LEASE1064,JSON.stringify({owner:authTab1064,until:Date.now()+20000}))}catch(e){}}
async function claimAuthLease1064(gen498,email){for(let i1064=0;i1064<2;i1064++) /* auth1370 no serial lease wait; idempotent grant proceeds */{if(gen498!==authGen498)return false;const cur1064=readAuthLease1064();if(!cur1064||cur1064.owner===authTab1064||cur1064.until<=Date.now()){writeAuthLease1064();await wait1028(35);const verify1064=readAuthLease1064();if(verify1064&&verify1064.owner===authTab1064){clearInterval(authLeaseTimer1064);authLeaseTimer1064=setInterval(()=>{const v1064=readAuthLease1064();if(v1064&&v1064.owner===authTab1064)writeAuthLease1064()},5000);return true}continue}if(!claimAuthLease1064._said1098){claimAuthLease1064._said1098=true;authSay('ورود در برگهٔ دیگر در حال انجام است؛ همان‌جا وارد می‌شوی…')}const ses1064=cachedSession1030();if(ses1064&&ses1064.user&&String(ses1064.user.email||'').toLowerCase()===String(email||'').toLowerCase()&&(!S.posUser||S.posUser===ses1064.user.id)){if(await enterCached1030(ses1064,email))return false}await wait1028(0)}return true} /* auth1370 other tab never blocks instant login */
function releaseAuthLease1064(){clearInterval(authLeaseTimer1064);authLeaseTimer1064=0;try{const v1064=readAuthLease1064();if(v1064&&v1064.owner===authTab1064)localStorage.removeItem(AUTH_LEASE1064)}catch(e){}}
if(typeof addEventListener==='function')addEventListener('pagehide',releaseAuthLease1064); /* v1067 a closed/reloading owner tab never makes followers wait out the 20s lease */
if(typeof window!=='undefined')window.__authLease1064={crossTabAuthLease1064:true,hiddenAuthRetryPaused1064:true,leaseStoresNoPassword1064:true,tab:authTab1064};
function scheduleAuthRetry1050(delay1056,signup1098){return; /* auth1370 exact error immediately, manual idempotent retry, no artificial wait */ /* v1099 at most two calm automatic retries, then form stays usable for a manual tap; no endless busy-server hammering */
if(authRetryT1050||authRetryN1050>=2)return;const delays1050=[15000,30000];
authRetryN1050++;authRetryT1050=setTimeout(()=>{authRetryT1050=0;if(typeof document!=='undefined'&&document.hidden){authRetryN1050=Math.max(0,authRetryN1050-1);scheduleAuthRetry1050(15000,signup1098);return} /* v1064 hidden tabs never hammer the busy gateway */if(authBusy482){authRetryN1050=Math.max(0,authRetryN1050-1);scheduleAuthRetry1050(2000,signup1098);return}if(!currentUser&&!$('authGate').classList.contains('hidden'))authAction(!!signup1098)},delay1056||delays1050[Math.min(authRetryN1050,delays1050.length-1)])}
function authAction(signup){ /* v1587 flight keyed by intent: signup tap after login tap is queued, never silently dropped */
if(authFlight1036){if(authFlight1036.signup===!!signup)return authFlight1036.p;return authFlight1036.p.then(()=>authAction(signup),()=>authAction(signup))}
const p1036=authActionInner1036(signup).finally(()=>{if(authFlight1036&&authFlight1036.p===p1036)authFlight1036=null});
authFlight1036={p:p1036,signup:!!signup};return p1036}
async function authActionInner1036(signup){
if(authBusy482)return; /* v482 no double sign-in/sign-up */cancelEntryRetry1050();if(signup)cancelAuthRetry1050();else{clearTimeout(authRetryT1050);authRetryT1050=0}
const email=$('authEmail').value.trim(),password=$('authPassword').value;
if(!email||!password)return authSay('ایمیل و رمز عبور را وارد کن.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return authSay('ایمیل معتبر وارد کن.'); /* v1521 invalid email never reaches server */
/* v1587 typed password is ALWAYS verified by the grant; cached-session entry is only for auto-login without typing (wrong password with a live stored session used to enter) */
/* v1038 sign-in and signup both direct REST, never wait SDK */
if(password.length<6)return authSay('رمز عبور باید حداقل ۶ نویسه باشد.');
if(false){let last1097=null;try{last1097=JSON.parse(localStorage.getItem('etranom-last-account-1097')||'null')}catch(e){}let out1099=''; /* auth1370 password always verified; known-hero bypass removed */try{out1099=localStorage.getItem('etranom-signed-out-1098')||''}catch(e){}if(last1097&&last1097.uid&&out1099!==last1097.uid&&String(last1097.email||'').toLowerCase()===email.toLowerCase()&&(!S.posUser||S.posUser===last1097.uid)&&(S.heroCreated||validHeroName(S.heroName))){S.posUser=last1097.uid;await enterGame({user:{id:last1097.uid,email}});(async()=>{for(const d1097 of[0,15000,45000]){if(d1097)await wait1028(d1097);if(!currentUser||currentUser.id!==last1097.uid)return;const pw1097=$('authPassword').value;if(!pw1097)return;try{const r1097=await directSignIn1037(email,pw1097);if(r1097&&r1097.data&&r1097.data.session){await enterGame(r1097.data.session);return}if(r1097&&r1097.error&&!transient1028(r1097.error)){try{localStorage.removeItem('etranom-last-account-1097')}catch(e){}currentUser=null;authOpen=true;$('authGate').classList.remove('hidden');document.body.classList.remove('auth-checking');authSay(authErrorFa(r1097.error));return}}catch(e){if(!transient1028(e))return}}})();return}} /* v1097 known hero on this device enters on the tap itself, password grant verifies behind him; a definitive wrong-password answer returns to the form and forgets the last account, transient busy never kicks him out */
const gen498=++authGen498;setAuthBusy(true);authSay(signup?'در حال ساخت حساب…':'در حال ورود…');if(!await claimAuthLease1064(gen498,email)){if(gen498===authGen498){setAuthBusy(false);if(!currentUser&&!$('authGate').classList.contains('hidden'))scheduleAuthRetry1050()}return} /* v1064 only one tab sends the grant; followers enter from the landed session */ /* v498 timeout does not release busy while the real auth request is still running */
const makeReq1028=signal1042=>signup?directSignUp1038(email,password)
:directSignIn1037(email,password,signal1042); /* v1037 hedged direct entry, no SDK wait, no 504 strand */
try{
let data=null,error=null;
if(signup){const delays1030=[400,900,1800,3200];
for(let i=0;i<1;i++){ /* v1098 signup one request only: five sequential 8s-capped attempts on the slow Auth gateway stranded signup for a minute and loaded it further; now one 20s-deadline request, calm auto-retry below */
try{({data,error}=await makeReq1028())}catch(e){error=e;data=null}
if(gen498!==authGen498)return;
if(!error)break;
if(!transient1028(error)||i===4)break;
authSay('در حال ساخت حساب…');
await wait1028(delays1030[i]);
if(gen498!==authGen498)return}}
else{ /* v1052 live v1049 busy form root: three parallel password grants at 0/450/1100ms, each aborted at 2.5s, loaded the same gateway and none could finish; now single sequential grant, one at a time with a growing deadline, sequential retry only on transient answers */
let res1052={data:null,error:null};
for(let i1052=0;i1052<1;i1052++){ /* v1098 one grant only: Auth health alone took ~6-7s, the old 8s cap aborted healthy logins and retries loaded the gateway */
if(i1052&&gen498===authGen498)authSay('در حال ورود…');
const ctl1052=new AbortController();const cap1052=8000; /* auth1370 */ /* v1056 full deadline every attempt */
const t1052=setTimeout(()=>ctl1052.abort(new Error('timeout')),cap1052);
try{res1052=await makeReq1028(ctl1052.signal)}catch(e1052){res1052={data:null,error:e1052}}finally{clearTimeout(t1052)}
if(gen498!==authGen498)return;
if(!res1052.error||!transient1028(res1052.error))break;
if(/timeout|abort/i.test(String(res1052.error.message||res1052.error)))break; /* v1056 hung grant: auto-retry in 4s, no stacked aborts */
if(i1052<1)await wait1028(900);
if(gen498!==authGen498)return}
if(gen498!==authGen498)return;
data=res1052.data;error=res1052.error}
if(error){if(!signup&&transient1028(error)&&await enterCached1030(cachedSession1030(),email))return;throw error}
if(data&&data.session)await enterGame(data.session);
else if(signup){const r1177=await directSignIn1037(email,password).catch(e=>({data:null,error:e}));if(r1177&&r1177.data&&r1177.data.session)await enterGame(r1177.data.session);else if(r1177&&r1177.error&&/invalid login credentials/i.test(String(r1177.error.message||'')))authSay('این ایمیل قبلاً حساب دارد و رمز عبور با آن یکی نیست؛ با رمز درست وارد شو.');else authSay('حساب ساخته شد؛ حالا با همان ایمیل و رمز عبور وارد شو.')} /* v1521 duplicate signup with wrong password never claims account created */ /* v1177 signup without a session signs in itself, no second manual tap */
else authSay('حساب ساخته شد؛ حالا با همان ایمیل و رمز عبور وارد شو.');
}catch(e){if(gen498===authGen498){if(transient1028(e)){authSay(authErrorFa(e)+' فرم باز است؛ دوباره بزن.')}else authSay(authErrorFa(e)) /* v1098 429 waits 30s, timeout 8s: retry never hammers */}}
finally{releaseAuthLease1064();if(gen498===authGen498)setAuthBusy(false)}}
window.__authReady1098=true;try{window.__boot1409.authReadyAt=Math.round(performance.now())}catch(_){} /* v1406 timing marker: main landed + auth owner ready */window.__authMain1403=signup=>authAction(signup);window.__enterSaved1404=()=>{const s1404=cachedSession1030();return s1404&&s1404.user?enterBounded1404(s1404):Promise.resolve(false)} /* v1405 watchdog drive is bounded entry, was unbounded enterGame */; /* v1404 boot1404 early watchdog drives saved session the moment main lands */ /* v1403 auth1403 single owner: early guard delegates here, never a second submit handler racing the rescue grant */if(!window.__authEarly1403){$('authCard').addEventListener('submit',e=>{e.preventDefault();authAction(false)});$('signupBtn').addEventListener('click',()=>authAction(true))}['authEmail','authPassword'].forEach(id1050=>$(id1050).addEventListener('input',()=>{cancelAuthRetry1050();cancelEntryRetry1050()})); /* v1050 editing credentials cancels every automatic entry retry */document.addEventListener('visibilitychange',()=>{if(!document.hidden&&authRetryT1050&&!currentUser&&!$('authGate').classList.contains('hidden')){clearTimeout(authRetryT1050);authRetryT1050=0;scheduleAuthRetry1050(300)}}); /* v1064 visible tab resumes entry at once */
const chatLog=[];let lastChatAt=0;
function chatRows(){return chatLog.length?chatLog.map(m=>'<div class="item" style="margin-top:6px">'+(m.mine?'🧙':'🟢')+' <b>'+escHtml(m.name)+'</b> — سطح '+fa(m.lv)+'<br>'+escHtml(m.text)+'</div>').join(''):IT+'هنوز پیامی نیست؛ اولین پیام جهانی را بفرست.</div>'}
function pushChat(name,lv,text,mine){chatLog.push({name:nm24(name),lv:Math.max(1,Math.min(100,Math.floor(+lv)||1)),text:String(text||'').slice(0,160),mine:!!mine});if(chatLog.length>30)chatLog.shift();const el=$('chatLog');if(el&&el.isConnected&&panelKind486==='online'){el.innerHTML=chatRows();el.scrollTop=el.scrollHeight}} /* v500 chat render only in current social panel */
async function sendChat(){const inp=$('chatInput');if(!inp)return;const text=inp.value.trim().slice(0,160);if(!text)return toast('پیام خالی فرستاده نمی‌شود؛ چیزی بنویس.'); /* v458 chat feedback */if(Date.now()-lastChatAt<1500)return toast('کمی صبر کن و دوباره بفرست.');if(!presenceChannel||!currentUser)return toast('اتصال آنلاین برقرار نیست.');const ch499=presenceChannel,uid499=currentUser.id;lastChatAt=Date.now();inp.value='';pushChat(profileName,S.lv,text,true);try{const st499=await ch499.send({type:'broadcast',event:'chat',payload:{name:profileName,lv:S.lv,text}});if(st499&&st499!=='ok')throw new Error(st499)}catch(e){if(currentUser&&currentUser.id===uid499){lastChatAt=0;if(inp.isConnected&&!inp.value)inp.value=text;toast('پیام فرستاده نشد؛ متنت برگشت، اینترنت را بررسی کن و دوباره بفرست.')}} /* v516 stale chat failure never touches new account draft */} /* v499 failed chat restores draft and allows immediate retry */
function sanitizeFriends(list){const seen=new Set(),out=[];for(const f of Array.isArray(list)?list:[]){if(!f||typeof f.id!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(f.id)||seen.has(f.id))continue;if(currentUser&&f.id===currentUser.id)continue;seen.add(f.id);out.push({id:f.id,name:nm24(f.name)});if(out.length>=50)break}return out}
function friendBtn(id){if(!/^[A-Za-z0-9-]{8,64}$/.test(id))return'';const isF=(Array.isArray(S.friends)?S.friends:[]).some(f=>f.id===id);return ' <button class="btn" style="padding:4px 10px" onclick="toggleFriend(\''+id+'\')">'+(isF?'💔 حذف دوست':'🤝 افزودن دوست')+'</button>'}
function toggleFriend(id){if(!/^[A-Za-z0-9-]{8,64}$/.test(id||''))return toast('این بازیکن درست نیست.');if(currentUser&&id===currentUser.id)return toast('خودت را نمی‌توانی به دوستان اضافه کنی.'); /* v458 friend feedback */S.friends=sanitizeFriends(S.friends);const i=S.friends.findIndex(f=>f.id===id);
if(i>=0){const n=S.friends[i].name;S.friends.splice(i,1);toast('💔 '+n+' از دوستان حذف شد.')}
else{const rp=remotePlayers.get(id);if(!rp)return toast('این بازیکن دیگر آنلاین نیست.');if(S.friends.length>=50)return toast('فهرست دوستان پر است (۵۰ نفر).');S.friends.push({id,name:rp.name});toast('🤝 '+rp.name+' به دوستان اضافه شد.')}
save();showOnline()}
function friendsRows(){const list=sanitizeFriends(S.friends);if(!list.length)return IT+'هنوز دوستی نداری؛ از بازیکن‌های آنلاین بالا با دکمهٔ «افزودن دوست» اضافه کن.</div>';
return list.map(f=>{const rp=remotePlayers.get(f.id);return IT+(rp?'🟢':'⚪')+' <b>'+escHtml(rp?rp.name:f.name)+'</b> — '+(rp?'آنلاین — سطح '+fa(rp.lv)+' — '+sceneName(rp.scene):'آفلاین')+friendBtn(f.id)+'</div>'}).join('')}
const GRP={party:{cap:5,icon:'👥',label:'گروه'},guild:{cap:30,icon:'🏰',label:'انجمن'}},PEND={party:null,guild:null};
function sanitizeGrp(g,cap,named){if(!g||typeof g!=='object'||typeof g.leaderId!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(g.leaderId)||!Array.isArray(g.members))return null;const name=named?String(g.name||'').trim().slice(0,24):'';if(named&&name.length<2)return null;const seen=new Set(),mem=[];for(const m of g.members){if(!m||typeof m.id!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(m.id)||seen.has(m.id))continue;seen.add(m.id);mem.push({id:m.id,name:nm24(m.name)});if(mem.length>=cap)break}if(!mem.some(m=>m.id===g.leaderId))return null;return named?{name,leaderId:g.leaderId,members:mem}:{leaderId:g.leaderId,members:mem}}
function sanitizeParty(p){return sanitizeGrp(p,5,false)}
function sanitizeGuild(g){return sanitizeGrp(g,30,true)}
function myGrp(k){S[k]=k==='guild'?sanitizeGuild(S[k]):sanitizeParty(S[k]);if(S[k]&&currentUser&&!S[k].members.some(m=>m.id===currentUser.id))S[k]=null;return S[k]}
function myParty(){return myGrp('party')}function myGuild(){return myGrp('guild')}
function grpSend(k,kind,to,extra){if(presenceChannel&&currentUser){const ch515=presenceChannel,uid515=currentUser.id;if(presenceChannel!==ch515||!currentUser||currentUser.id!==uid515)return Promise.resolve(null);return ch515.send({type:'broadcast',event:k,payload:{kind,to,from:uid515,name:profileName,lv:S.lv,...(extra||{})}}).catch(()=>{})}} /* v515 group broadcast bound to starting channel/account */
function grpBtn(k,id){if(!GRP[k]||!/^[A-Za-z0-9-]{8,64}$/.test(id||''))return''; /* v558 invalid social kind/id never crashes */const g=myGrp(k),c=GRP[k];if(g&&g.members.some(m=>m.id===id))return' <span class="btn">'+c.icon+' هم‌'+c.label+'</span>';if(!g&&k==='guild')return'';if(g&&currentUser&&g.leaderId!==currentUser.id)return'';if(g&&g.members.length>=c.cap)return'';return' <button class="btn" onclick="inviteGrp(\''+k+'\',\''+id+'\')">'+c.icon+' دعوت به '+c.label+'</button>'}
function partyBtn(id){return grpBtn('party',id)}function guildBtn(id){return grpBtn('guild',id)}
function inviteGrp(k,id){if(!GRP[k]||!currentUser||id===currentUser.id)return;const rp=remotePlayers.get(id); /* v407 invite guards */if(!rp)return toast('این بازیکن دیگر آنلاین نیست.');let g=myGrp(k);if(!g){if(k==='guild')return toast('اول انجمن بساز؛ بعد از بازیکن‌های آنلاین دعوت کن.'); /* v454 social feedback */g=S.party={leaderId:currentUser.id,members:[{id:currentUser.id,name:profileName}]};save()}if(g.leaderId!==currentUser.id)return toast('فقط رهبر '+GRP[k].label+' می‌تواند دعوت کند.');if(g.members.some(m=>m.id===id))return toast('این بازیکن همین حالا عضو است.');if(g.members.length>=GRP[k].cap)return toast(GRP[k].label+' پر است ('+fa(GRP[k].cap)+' نفر).');grpSend(k,'invite',id,k==='guild'?{guildName:g.name}:null);toast(GRP[k].icon+' دعوت '+GRP[k].label+' برای '+rp.name+' فرستاده شد.')}
function createGuild(){if(!currentUser)return toast('برای ساخت انجمن باید آنلاین باشی.');const inp=$('guildNameInput'),name=inp?inp.value.trim().slice(0,24):'';if(name.length<2)return toast('نام انجمن باید دست‌کم ۲ نویسه باشد.');if(myGuild())return toast('همین حالا عضو یک انجمن هستی.');S.guild={name,leaderId:currentUser.id,members:[{id:currentUser.id,name:profileName}]};save();toast('🏰 انجمن «'+name+'» ساخته شد؛ از بازیکن‌های آنلاین دعوت کن.');showOnline()}
function acceptGrp(k){if(!GRP[k])return toast('این دعوت درست نیست.');if(!currentUser)return toast('برای پیوستن باید آنلاین باشی.');const inv=PEND[k];PEND[k]=null;if(!inv)return toast('دعوتی در انتظار نیست؛ شاید منقضی شده است.'); /* v454 social feedback */if(myGrp(k))return toast('همین حالا عضو یک '+GRP[k].label+' هستی.');if(k==='guild'&&String(inv.guildName||'').trim().length<2)return toast('نام انجمن دعوت درست نیست.'); /* v407 accept guards */const base={leaderId:inv.from,members:[{id:inv.from,name:inv.name},{id:currentUser.id,name:profileName}]};S[k]=k==='guild'?{name:inv.guildName,...base}:base;save();grpSend(k,'accept',inv.from);toast(GRP[k].icon+' به '+GRP[k].label+(k==='guild'?' «'+inv.guildName+'»':' '+inv.name)+' پیوستی.');showOnline()}
function declineGrp(k){if(!GRP[k])return toast('این دعوت درست نیست.');const inv=PEND[k]; /* v558 */PEND[k]=null;if(!inv)return toast('دعوتی در انتظار نیست.');grpSend(k,'decline',inv.from);toast('دعوت رد شد.');showOnline()} /* v454 social feedback */
function rosterGrp(k,g){if(!GRP[k]||!g||!Array.isArray(g.members)||!currentUser)return;for(const m of g.members)if(m.id!==currentUser.id) /* v558 roster logged-out guard */grpSend(k,'roster',m.id,{members:g.members,guildName:g.name})}
function leaveGrp(k){if(!GRP[k])return toast('این گروه درست نیست.');if(!currentUser)return toast('برای خروج از '+GRP[k].label+' باید آنلاین و وارد حسابت باشی.');const g=myGrp(k);if(!g)return toast('عضو '+GRP[k].label+' نیستی.'); /* v454 social feedback */ /* v558 leave logged-out guard */if(g.leaderId===currentUser.id){for(const m of g.members)if(m.id!==currentUser.id)grpSend(k,'disband',m.id);toast(GRP[k].icon+' '+GRP[k].label+' منحل شد.')}else{grpSend(k,'leave',g.leaderId);toast(GRP[k].icon+' از '+GRP[k].label+' بیرون آمدی.')}S[k]=null;save();showOnline()}
function leaveParty(){leaveGrp('party')}function leaveGuild(){leaveGrp('guild')}
function kickGrp(k,id){if(!GRP[k])return toast('این گروه درست نیست.');if(!currentUser)return toast('برای بیرون کردن عضو باید آنلاین و وارد حسابت باشی.');const g=myGrp(k);if(!g)return toast('عضو '+GRP[k].label+' نیستی.'); /* v558 kick logged-out guard */if(g.leaderId!==currentUser.id)return toast('فقط رهبر می‌تواند عضو را بیرون کند.');if(id===currentUser.id)return toast('خودت را نمی‌توانی بیرون کنی؛ از '+GRP[k].label+' بیرون بیا.');if(!g.members.some(m=>m.id===id))return toast('این بازیکن عضو '+GRP[k].label+' نیست.'); /* v454 social feedback */g.members=g.members.filter(m=>m.id!==id);grpSend(k,'kick',id);rosterGrp(k,g);save();toast('عضو از '+GRP[k].label+' بیرون شد.');showOnline()}
function kickParty(id){kickGrp('party',id)}function kickGuild(id){kickGrp('guild',id)}
function onGrpMsg(k,pl){/* v385 broadcast auth: valid sender id, kick/disband only from the group leader, leave only from a member, decline only to the inviting leader */if(!pl||!currentUser||pl.to!==currentUser.id||typeof pl.from!=='string'||!/^[A-Za-z0-9-]{8,64}$/.test(pl.from)||pl.from===currentUser.id)return;const g=myGrp(k),c=GRP[k];
if(pl.kind==='invite'){if(g){grpSend(k,'decline',pl.from);return}PEND[k]={from:pl.from,name:nm24(pl.name),lv:Math.max(1,Math.min(100,Math.floor(+pl.lv)||1)),guildName:String(pl.guildName||'انجمن').trim().slice(0,24)};toast(c.icon+' '+PEND[k].name+' تو را به '+c.label+(k==='guild'?' «'+PEND[k].guildName+'»':'')+' دعوت کرد؛ در پنل اجتماع بپذیر یا رد کن.');if(panelKind486==='online'&&!(document.activeElement&&document.activeElement.id==='chatInput'&&document.activeElement.value.trim()))showOnline() /* v491 realtime social refresh never hijacks another panel or wipes typed chat */}
else if(pl.kind==='accept'&&g&&g.leaderId===currentUser.id){if(g.members.length<c.cap&&!g.members.some(m=>m.id===pl.from))g.members.push({id:pl.from,name:nm24(pl.name)});save();rosterGrp(k,g);toast(c.icon+' '+String(pl.name||'بازیکن').slice(0,24)+' به '+c.label+' پیوست.');if(panelKind486==='online'&&!(document.activeElement&&document.activeElement.id==='chatInput'&&document.activeElement.value.trim()))showOnline() /* v491 realtime social refresh never hijacks another panel or wipes typed chat */}
else if(pl.kind==='decline'&&g&&g.leaderId===currentUser.id)toast(c.icon+' دعوت '+c.label+' رد شد.');
else if(pl.kind==='leave'&&g&&g.leaderId===currentUser.id&&g.members.some(m=>m.id===pl.from)){g.members=g.members.filter(m=>m.id!==pl.from);save();rosterGrp(k,g);if(panelKind486==='online'&&!(document.activeElement&&document.activeElement.id==='chatInput'&&document.activeElement.value.trim()))showOnline() /* v491 realtime social refresh never hijacks another panel or wipes typed chat */}
else if(pl.kind==='roster'&&g&&pl.from===g.leaderId){const ng=k==='guild'?sanitizeGuild({name:pl.guildName||g.name,leaderId:g.leaderId,members:pl.members}):sanitizeParty({leaderId:g.leaderId,members:pl.members});if(ng){S[k]=ng;save();if(panelKind486==='online'&&!(document.activeElement&&document.activeElement.id==='chatInput'&&document.activeElement.value.trim()))showOnline() /* v491 realtime social refresh never hijacks another panel or wipes typed chat */}}
else if((pl.kind==='kick'||pl.kind==='disband')&&g&&pl.from===g.leaderId&&g.leaderId!==currentUser.id){S[k]=null;save();toast(pl.kind==='kick'?c.icon+' از '+c.label+' بیرون شدی.':c.icon+' '+c.label+' منحل شد.');if(panelKind486==='online'&&!(document.activeElement&&document.activeElement.id==='chatInput'&&document.activeElement.value.trim()))showOnline() /* v491 realtime social refresh never hijacks another panel or wipes typed chat */}}
function onPartyMsg(pl){onGrpMsg('party',pl)}function onGuildMsg(pl){onGrpMsg('guild',pl)}
function grpRows(k){if(!GRP[k])return'';const g=myGrp(k),c=GRP[k],inv=PEND[k]; /* v558 */let out='';
if(inv)out+=IT+c.icon+' <b>'+escHtml(inv.name)+'</b> — سطح '+fa(inv.lv)+' تو را به '+c.label+(k==='guild'?' «'+escHtml(inv.guildName)+'»':'')+' دعوت کرده است. <button class="btn" onclick="acceptGrp(\''+k+'\')">✅ پذیرفتن</button> <button class="btn" onclick="declineGrp(\''+k+'\')">❌ رد کردن</button></div>';
if(!g)return out+(k==='guild'?IT+'هنوز انجمنی نداری؛ نام انجمنت را بنویس و بساز، بعد از بازیکن‌های آنلاین دعوت کن (حداکثر ۳۰ نفر).</div><div class="row"><input id="guildNameInput" maxlength="24" placeholder="نام انجمن…" class="tin"><button class="btn gold fx" onclick="createGuild()">🏰 ساخت انجمن</button></div>':IT+'هنوز گروهی نداری؛ از بازیکن‌های آنلاین بالا با دکمهٔ «دعوت به گروه» گروه بساز (حداکثر ۵ نفر).</div>');
out+=g.members.map(m=>{const me=currentUser&&m.id===currentUser.id,rp=remotePlayers.get(m.id);return IT+(m.id===g.leaderId?'👑':c.icon)+' <b>'+escHtml(me?profileName:(rp?rp.name:m.name))+'</b>'+(me?' (تو)':'')+' — '+(me?'سطح '+fa(S.lv):rp?'آنلاین — سطح '+fa(rp.lv)+' — '+sceneName(rp.scene):'آفلاین')+(currentUser&&g.leaderId===currentUser.id&&!me?' <button class="btn" onclick="kickGrp(\''+k+'\',\''+m.id+'\')">بیرون کردن</button>':'')+'</div>'}).join('');
out+='<div class="row"><button class="btn" onclick="leaveGrp(\''+k+'\')">'+c.icon+' '+(currentUser&&g.leaderId===currentUser.id?'انحلال '+c.label:'ترک '+c.label)+'</button></div>';return out}
function partyRows(){return grpRows('party')}function guildRows(){return grpRows('guild')}
let _lbSynced='';
function syncProfileLevel(){if(!supabase||!currentUser||!heroExists)return;if(window.__saveRegressionHold1439&&S.lv<window.__saveRegressionHold1439.profileLv)return; /* v1439 never overwrite higher profile level with regressed hero */const uid501=currentUser.id,key=uid501+'|'+S.lv+'|'+S.cls;if(key===_lbSynced)return;_lbSynced=key; /* v501 profile sync keyed by account */
return supabase.from('player_profiles').update({player_level:S.lv,player_class:S.cls,updated_at:new Date().toISOString()}).eq('user_id',uid501)
.then(({error})=>{if(error&&_lbSynced===key)_lbSynced=''},()=>{if(_lbSynced===key)_lbSynced=''})}
function lbRows(list){const medals=['🥇','🥈','🥉'];
return list.map((p,i)=>{const cls=classIdFromValue(p.player_class),mine=currentUser&&p.user_id===currentUser.id;
return '<div class="item"'+(mine?' style="border-color:#ffd75e"':'')+'>'+(medals[i]||fa(i+1)+'.')+' <b>'+escHtml(nm24(p.display_name))+'</b>'+(mine?' (تو)':'')+' — سطح '+fa(Math.max(1,Math.min(100,Math.floor(+p.player_level)||1)))+(cls?' — '+CLASS_STATS[cls].name:'')+'</div>'}).join('')}
window.readRetry1250=function(fn1250){return fn1250()}; /* v1256 no retry loop: root was the missing session token, fixed in sessionToken1256; one honest attempt */
window.sessionToken1256=async function(){const live1258=ses=>ses&&currentUser&&ses.user&&ses.user.id===currentUser.id&&ses.access_token&&(!ses.expires_at||ses.expires_at*1000>Date.now()+5000)?ses.access_token:null;let ses=typeof cachedSession1030==='function'?cachedSession1030():null;let tok=live1258(ses);if(tok)return tok;
 if(ses&&ses.refresh_token&&ses.user&&currentUser&&ses.user.id===currentUser.id){const r=await directRefresh1038(ses);if(!r.error&&r.data&&r.data.session){tok=live1258(r.data.session);if(tok)return tok}}
 /* v1258 live Ren market/mail token missing while Ella leaderboard later worked: SDK session lands behind known-hero entry; wait for it once, adopt+persist, lease-refresh, recheck -- no retry loop on the market/mail request itself */
 try{if(window.__supabaseReady1032)await Promise.race([window.__supabaseReady1032,new Promise(r=>setTimeout(r,6000))])}catch(e){}
 try{if(supabase&&supabase.auth&&supabase.auth.getSession){const r=await Promise.race([supabase.auth.getSession(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('session timeout')),5000))]);const s2=r&&r.data&&r.data.session;if(s2&&s2.user&&currentUser&&s2.user.id===currentUser.id){persistSession1038(s2);tok=live1258(s2);if(tok)return tok}}}catch(e){}
 try{if(typeof refreshSession1030==='function')await Promise.race([refreshSession1030(),new Promise(r=>setTimeout(r,8000))])}catch(e){}
 ses=typeof cachedSession1030==='function'?cachedSession1030():null;tok=live1258(ses);if(tok)return tok;
 throw new Error('session token missing')};
/* v1253 root of market/mail/leaderboard unavailable while login
   and save worked: those panels alone waited on the Supabase SDK
   (CDN module, session adoption), login/save already use direct
   REST. Market/mail/leaderboard now read and act through the
   same direct same-origin REST/RPC with the account-bound cached
   session token -- no SDK wait, no retry loop. */
window.directSelect1253=async function(table,params){
  const tok=await window.sessionToken1256(); /* v1256 memory session + one refresh */
  const r=await fetch1030(SUPABASE_URL+'/rest/v1/'+table+'?'+params,{
    headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+tok,Accept:'application/json'}});
  let j=null,bodyErr=null;try{j=await r.json()}catch(e){bodyErr=e}
  if(bodyErr)throw new Error('timeout: response body incomplete');
  if(!r.ok)throw httpError1099(j,r.status);
  return{data:Array.isArray(j)?j:[],error:null}};
window.backendRpc1253=async function(name,args){
  const tok1259=await window.sessionToken1256(); /* v1259 resolved token actually used by mail/market RPC */
  return typeof directRpc1041==='function'
    ?directRpc1041(name,args||{},tok1259)
    :supabase.rpc(name,args||{})};
window.__backend1253={directRest:true,sdkIndependent:true,market:true,mail:true,leaderboardAtElla:true,extraButton:false,newSql:false};window.__backend1256={memorySession:true,oneDirectRefresh:true,noRetryLoop:true,market:true,mail:true,leaderboard:true,extraButton:false,newSql:false};
let lbCache1250={uid:'',at:0,html:''};async function loadLeaderboard(){const el=$('lbRows');if(!el)return;const tok486=panelToken486('online');if(currentUser&&lbCache1250.uid===currentUser.id&&Date.now()-lbCache1250.at<60000){el.innerHTML=lbCache1250.html;return} /* v1250 leaderboard 60s cache */ /* v486 leaderboard reply only for this social panel/account */
if(!currentUser){el.innerHTML=IT+'برای دیدن رتبه‌بندی باید آنلاین باشی.</div>';return} /* v1253 direct REST, SDK-independent */
syncProfileLevel();
try{const {data,error}=await window.readRetry1250(()=>window.directSelect1253('player_profiles','select=user_id,display_name,player_level,player_class&order=player_level.desc&limit=20'));
if(error)throw error;
const list=(data||[]).filter(p=>p&&p.display_name);
const html1250=list.length?lbRows(list):IT+'هنوز رتبه‌ای ثبت نشده است.</div>';lbCache1250={uid:currentUser.id,at:Date.now(),html:html1250};if(panelCurrent486(tok486)&&el.isConnected)el.innerHTML=html1250;
}catch(e){if(panelCurrent486(tok486)&&el.isConnected)el.innerHTML=(lbCache1250.uid===(currentUser&&currentUser.id)&&lbCache1250.html)?lbCache1250.html:IT+'جدول رتبه‌بندی فعلاً در دسترس نیست؛ کمی بعد دوباره باز کن.</div>'}}
/* v203 ash market */
let mktTab='market',mktBusy=false,mktSeq=0;
const MKT_ITEMS=()=>[['skin','🦴 ماه‌سرا',35],['pot','🧪 غبار‌ملکه',30],...REGION_LOOT.map((m,i)=>['r'+(i+1),m[1]+' '+m[0],m[2]]),...Object.entries((S.loot&&S.loot.named)||{}).filter(([,q])=>q>0).map(([n])=>['named:'+n,'🎁 '+n+' (غنیمت نام‌دار هیولا)',namedLootValue(n)])]; /* v352 named loot tradable */
const mktQty=k=>k==='skin'?S.skin:k==='pot'?S.pot:k&&k.startsWith('named:')?((S.loot&&S.loot.named&&S.loot.named[k.slice(6)])||0):(S.loot&&S.loot[k])||0;
const mktName=k=>{if(k&&k.startsWith('named:'))return '🎁 '+((window.__legacy1246||{})[k.slice(6,86)]||k.slice(6,86))+' (غنیمت نام‌دار هیولا)';const it=MKT_ITEMS().find(v=>v[0]===k);return it?it[1]:'کالا'}; /* v1248 raw item key never shown */
window.__namedMarket352={tradable:true,auction:true,trade:true};
const mktFeePct=()=>{const b=S.ashBond||0;return b>=75?2:b>=30?3:b>=10?4:5};
const mktCap=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v)||0)); /* v386 market/echo row caps */
const mktId=id=>/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id||'')?id:'';
const mktWhen=t=>{const d=new Date(t);return isNaN(d)?'':d.toLocaleString('fa-IR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})};
const mktErr=e=>'بازار موقتاً در دسترس نیست؛ کمی بعد دوباره تلاش کن.';
function mktApply(r){const st=r&&r.state;if(!st)return;/* v382 server-state caps: market reply clamped like restore, loot sanitized */const cap=(v,m)=>isFinite(v)?Math.max(0,Math.min(m,Math.floor(v))):0;S.coins=cap(st.coins,999999999);S.skin=cap(st.skin,999999);S.pot=cap(st.pot,9999);S.ashBond=cap(st.ashBond,100000);if(st.loot&&typeof st.loot==='object')restoreExtraState({loot:st.loot});if(st.updated_at)cloudSaveRevision=st.updated_at;if(legacySave)legacySave.ashCityV150={...(legacySave.ashCityV150||{}),coins:S.coins,skin:S.skin,pot:S.pot,ashBond:S.ashBond,loot:S.loot};hud();save()}
async function mktRpc(name,args,ok){window.__mktCache1250=null;if(mktBusy)return toast('⏳ معامله قبلی هنوز در حال انجام است؛ کمی صبر کن.'); /* v450 market busy feedback */if(!currentUser)return toast('برای بازار خاکستر باید آنلاین و وارد حساب باشی.');const uid502=accountId502();mktBusy=true;/* v1085 root: instant market success toast landed on the tap, then this progress toast overwrote it in the same toast element, so Eron saw in-progress instead of the instant answer; no progress toast ever */try{const{data,error}=await window.backendRpc1253(name,args); /* v1253 market actions direct RPC */if(error)throw error;if(!accountCurrent502(uid502))return;const r=Array.isArray(data)?data[0]:data;mktApply(r);if(r&&r.expired)toast('⏰ این پیمان منقضی شده بود و کالا به فرستنده برگشت.');else if(ok)toast(ok) /* v1086 confirm never repeats instant success */}catch(e){if(accountCurrent502(uid502))toast('🏺 انجام نشد: '+mktErr(e))}finally{mktBusy=false;if(accountCurrent502(uid502)&&panelKind486==='market')showMarket(mktTab)} /* v487/v502 market completion never hijacks another panel or account */}
function mktForm(kind){const opts=MKT_ITEMS().filter(it=>mktQty(it[0])>0).map(it=>'<option value="'+escHtml(it[0])+'">'+escHtml(it[1])+' — داری: '+fa(mktQty(it[0]))+' (مرجع 🪙 '+fa(it[2])+')</option>').join('');
if(!opts)return '<div class="sub">کالای قابل معامله نداری؛ ماه‌سرا، معجون، مواد منطقه‌ها یا غنیمت نام‌دار هیولا را به دست بیاور. 💎 تکه روح به روح قهرمان بسته است و فروخته نمی‌شود.</div>'; /* v354 named loot in market form text, escaped option */
let h='<div class="row"><select id="mItem" class="tin">'+opts+'</select><input id="mQty" class="tin" type="number" min="1" max="999" value="1" aria-label="تعداد"></div>';
if(kind==='trade')h+='<div class="row"><input id="mHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان طرف پیمان"><input id="mPrice" class="tin" type="number" min="1" value="50" aria-label="سکه درخواستی"></div><div class="row"><button class="btn gold" onclick="mktTradeCreate()">🤝 بستن پیمان معامله</button></div>';
else if(kind==='auction')h+='<div class="row"><input id="mPrice" class="tin" type="number" min="1" value="50" aria-label="قیمت شروع"><select id="mHours" class="tin"><option value="1">۱ ساعت</option><option value="6">۶ ساعت</option><option value="12">۱۲ ساعت</option><option value="24" selected>۲۴ ساعت</option><option value="48">۴۸ ساعت</option><option value="72">۷۲ ساعت</option></select></div><div class="row"><button class="btn gold" onclick="mktAuctionCreate()">🔥 روشن کردن حراج شعله</button></div>';
else h+='<div class="row"><input id="mPrice" class="tin" type="number" min="1" value="35" aria-label="قیمت هر واحد"><button class="btn gold fx" onclick="mktList()">🏺 آگهی در بازار خاکستر</button></div>';
return h}
const mktVal=id=>{const e=$(id);return e?e.value:''};
function mktNums(){const q=parseInt(mktVal('mQty'),10),p=parseInt(mktVal('mPrice'),10),item=mktVal('mItem');if(!(q>=1&&q<=999)||!(p>=1&&p<=999999999)||!MKT_ITEMS().some(it=>it[0]===item)||mktQty(item)<q){toast('کالا، تعداد و قیمت را درست وارد کن.');return null}return{item,q,p}} /* v406 market form guards */
function mktList(){const n=mktNums();if(n)mktRpc('etranom_v203_market_list',{p_item_key:n.item,p_quantity:n.q,p_price:n.p},'🏺 آگهی‌ات در بازار خاکستر رن نشست؛ کالا نزد رن امانت است.')}
function mktAuctionCreate(){const n=mktNums();if(n)mktRpc('etranom_v203_auction_create',{p_item_key:n.item,p_quantity:n.q,p_start_price:n.p,p_hours:[1,6,12,24,48,72].includes(parseInt(mktVal('mHours'),10))?parseInt(mktVal('mHours'),10):24},'🔥 حراج شعله روشن شد؛ کالا نزد رن امانت است.')}
function mktTradeCreate(){const n=mktNums(),hero=mktVal('mHero').trim();if(!n)return;if(hero.length<2||hero.length>20)return toast('نام دقیق قهرمان طرف پیمان را بنویس.');if(hero===profileName)return toast('با خودت پیمان معامله نمی‌بندی؛ کالا نزد رن گیر نمی‌کند.'); /* v450 no self-trade escrow */ mktRpc('etranom_v203_trade_create',{p_hero_name:hero,p_item_key:n.item,p_quantity:n.q,p_coins:n.p},'🤝 پیمان معامله بسته شد؛ کالا نزد رن امانت است تا پاسخ بیاید.')}
function mktBid(id){if(!mktId(id))return toast('این حراج دیگر در دفتر رن نیست.'); /* v450 bid feedback */const e=$('bid-'+id),amt=e?parseInt(e.value,10):0;if(!(amt>=1&&amt<=999999999))return toast('مبلغ پیشنهاد را درست وارد کن.');if(amt>S.coins)return toast('سکه‌ات برای این پیشنهاد کافی نیست.'); /* v406 bid guards */mktRpc('etranom_v203_auction_bid',{p_auction_id:id,p_amount:amt},'🔥 پیشنهادت روی شعله نشست؛ سکه‌اش امانت شد.')}
const mktNameCache1250=new Map();async function mktNames(ids){const map={},uniq=[...new Set(ids.filter(Boolean))],missing=uniq.filter(id=>!mktNameCache1250.has(id));uniq.forEach(id=>{if(mktNameCache1250.has(id))map[id]=mktNameCache1250.get(id)});if(missing.length){try{const{data}=await window.directSelect1253('player_profiles','select=user_id,display_name&user_id=in.('+missing.map(encodeURIComponent).join(',')+')');(data||[]).forEach(p=>{mktNameCache1250.set(p.user_id,p.display_name);map[p.user_id]=p.display_name})}catch(e){}}return map} /* v1250 seller names cached per session */
async function showMarket(tab){mktTab=['market','mine','auction','trade','history'].includes(tab)?tab:(['market','mine','auction','trade','history'].includes(mktTab)?mktTab:'market'); /* v406 tab guard */const seq=++mktSeq;
const tabs=[['market','🏺 بازار بازیکنان'],['mine','🧺 فروش من'],['auction','🔥 حراج شعله'],['trade','🤝 پیمان معامله'],['history','📜 تاریخچه']];
const head='<h2>🏺 بازار خاکستر رن</h2><div class="sub">🔥 پیوند خاکستر تو: <b>'+fa(S.ashBond||0)+'</b> — کارمزد فروش تو '+fa(mktFeePct())+'٪ (با ۱۰/۳۰/۷۵ پیوند می‌شود ۴/۳/۲٪) — 🪙 سکه: '+fa(S.coins)+'</div>';
if(!currentUser){openPanel(head+'<div class="item">برای بازار خاکستر باید آنلاین و وارد حساب بازی باشی.</div>'+closeBtn,'market');return} /* v1253 direct REST */
const cache1250=window.__mktCache1250;if(cache1250&&cache1250.uid===currentUser.id&&cache1250.tab===mktTab&&Date.now()-cache1250.at<15000){openPanel(head+cache1250.body+closeBtn,'market');return} /* v1250 market reopen 15s cache, actions invalidate */ openPanel(head+'<div class="item">⏳ رن دفتر بازار را باز می‌کند…</div>'+closeBtn,'market');const tok486=panelToken486('market'); /* v487 market reply identity */
let body='',bodyErr1250=false;
try{
if(mktTab==='market'||mktTab==='mine'){const q1253='select=id,seller_id,item_key,item_id,item_name,quantity,price,unit_price,status,expires_at&status=eq.active&order=created_at.desc&limit=50'+(mktTab==='mine'?'&seller_id=eq.'+encodeURIComponent(currentUser.id):'&expires_at=gt.'+encodeURIComponent(new Date().toISOString())+'&seller_id=neq.'+encodeURIComponent(currentUser.id));
const{data,error}=await window.readRetry1250(()=>window.directSelect1253('market_listings',q1253));if(error)throw error;const rows=data||[];window.__mktRows1050=rows;const names=await mktNames(rows.map(r=>r.seller_id)); /* v1050 row cache: buy/cancel applies coins+item on the tap, server confirms behind it */
body=(mktTab==='mine'?'<h3>🧺 آگهی تازه (کالا نزد رن امانت می‌ماند، ۷ روز)</h3>'+mktForm('mine')+'<h3>آگهی‌های فعال من</h3>':'<div class="sub">قیمت هر واحد است؛ خرید همان لحظه کالا را به کیفت می‌آورد و به هر دو طرف +۱ پیوند خاکستر می‌دهد.</div>');
body+=rows.length?rows.map(r=>{const id=mktId(r.id),unit=mktCap(+r.price||+r.unit_price,999999999),qty=mktCap(r.quantity,999999),total=mktCap(unit*qty,999999999),exp=new Date(r.expires_at)<=new Date();return IT+'<b>'+escHtml(mktName(r.item_key||r.item_id))+'</b> × '+fa(qty)+' — هر واحد 🪙 '+fa(unit)+' — جمع 🪙 '+fa(total)+(mktTab==='market'?'<br>فروشنده: '+escHtml(names[r.seller_id]||'قهرمان خاکستر'):'')+'<br>تا '+mktWhen(r.expires_at)+(exp?' (منقضی شده)':'')+(id?'<div class="row">'+(mktTab==='mine'?'<button class="btn" onclick="mktRpc(\'etranom_v203_market_cancel\',{p_listing_id:\''+id+'\'},\'🧺 آگهی پس گرفته شد و کالا برگشت.\')">پس گرفتن آگهی</button>':'<button class="btn gold" onclick="mktRpc(\'etranom_v203_market_buy\',{p_listing_id:\''+id+'\'},\'🏺 خرید کامل شد؛ +۱ پیوند خاکستر گرفتی.\')">خرید 🪙 '+fa(total)+'</button>')+'</div>':'')+'</div>'}).join(''):'<div class="item">'+(mktTab==='mine'?'آگهی فعالی نداری.':'فعلاً آگهی فعالی در بازار خاکستر نیست.')+'</div>'}
else if(mktTab==='auction'){const{data,error}=await window.readRetry1250(()=>window.directSelect1253('etranom_auction_listings','select=id,seller_id,item_name,item_key,quantity,price,current_bid,highest_bidder,ends_at,sold&sold=eq.false&item_key=not.is.null&order=ends_at.asc&limit=50'));if(error)throw error;const rows=data||[];window.__mktAuctionRows1050=rows;const names=await mktNames(rows.map(r=>r.seller_id));
body='<h3>🔥 حراج تازه (۱ تا ۷۲ ساعت؛ تسویه +۲ پیوند خاکستر)</h3>'+mktForm('auction')+'<h3>شعله‌های روشن</h3>'+(rows.length?rows.map(r=>{const id=mktId(r.id),cur=mktCap(r.current_bid||r.price,999999999),ended=new Date(r.ends_at)<=new Date(),mine=r.seller_id===currentUser.id;return IT+'<b>'+escHtml(mktName(r.item_key))+'</b> × '+fa(Math.max(1,mktCap(r.quantity,999999)))+' — شروع 🪙 '+fa(mktCap(r.price,999999999))+' — پیشنهاد فعلی 🪙 '+fa(cur)+(r.highest_bidder?'':' (هنوز پیشنهادی نیست)')+'<br>فروشنده: '+escHtml(names[r.seller_id]||'قهرمان خاکستر')+' — پایان: '+mktWhen(r.ends_at)+(id?(ended?'<div class="row"><button class="btn gold" onclick="mktRpc(\'etranom_v203_auction_settle\',{p_auction_id:\''+id+'\'},\'🔥 حراج شعله تسویه شد.\')">تسویه حراج</button></div>':mine?'<div class="sub">حراج خودت است؛ روی آن پیشنهاد نمی‌توانی بدهی.</div>':'<div class="row"><input id="bid-'+id+'" class="tin" type="number" min="'+(cur+1)+'" value="'+(cur+1)+'"><button class="btn gold fx" onclick="mktBid(\''+id+'\')">پیشنهاد</button></div>'):'')+'</div>'}).join(''):'<div class="item">فعلاً شعله‌ای روشن نیست؛ اولین حراج را تو روشن کن.</div>')}
else if(mktTab==='trade'){if(typeof proofFlush292==='function')await proofFlush292();const{data,error}=await window.readRetry1250(()=>window.backendRpc1253('etranom_v203_my_trades')); /* v766 unsaved coins flushed before trade state apply */if(error)throw error;const r=(Array.isArray(data)?data[0]:data)||{};window.__mktTrades1050=r;if(accountCurrent502(tok486.user))mktApply(r); /* v502 stale trade state dropped */
const row=(o,incoming)=>{const id=mktId(o.id),a=o.proposer_assets||{},c=mktCap((o.receiver_assets||{}).coins,999999999);return IT+'<b>'+escHtml(o.hero_name||'قهرمان')+'</b> — '+escHtml(mktName(a.item_key))+' × '+fa(mktCap(a.quantity,999999))+' در برابر 🪙 '+fa(c)+'<br>تا '+mktWhen(o.expires_at)+(id?'<div class="row">'+(incoming?'<button class="btn gold" onclick="mktRpc(\'etranom_v203_trade_respond\',{p_offer_id:\''+id+'\',p_accept:true},\'🤝 پیمان پذیرفته شد؛ +۱ پیوند خاکستر گرفتی.\')">پذیرفتن پیمان</button><button class="btn" onclick="mktRpc(\'etranom_v203_trade_respond\',{p_offer_id:\''+id+'\',p_accept:false},\'پیمان رد شد و کالا به فرستنده برگشت.\')">رد کردن</button>':'<button class="btn" onclick="mktRpc(\'etranom_v203_trade_cancel\',{p_offer_id:\''+id+'\'},\'پیمان لغو شد و کالا برگشت.\')">لغو پیمان</button>')+'</div>':'')+'</div>'};
body='<h3>🤝 پیمان تازه (بدون کارمزد؛ ۲۴ ساعت فرصت پاسخ)</h3>'+mktForm('trade')+'<h3>پیمان‌های رسیده به تو</h3>'+((r.incoming||[]).length?r.incoming.map(o=>row(o,true)).join(''):'<div class="item">پیمان رسیده‌ای نداری.</div>')+'<h3>پیمان‌های فرستادهٔ تو</h3>'+((r.outgoing||[]).length?r.outgoing.map(o=>row(o,false)).join(''):'<div class="item">پیمان فرستاده‌ای نداری.</div>')}
else{const{data,error}=await window.readRetry1250(()=>window.directSelect1253('market_transactions','select=id,seller_id,buyer_id,item_key,item_id,item_name,quantity,unit_price,total_price,total_paid,seller_net,created_at&or=(seller_id.eq.'+encodeURIComponent(currentUser.id)+',buyer_id.eq.'+encodeURIComponent(currentUser.id)+')&order=created_at.desc&limit=30'));if(error)throw error;const rows=data||[],names=await mktNames(rows.map(r=>r.seller_id===currentUser.id?r.buyer_id:r.seller_id));
body=rows.length?rows.map(r=>{const sold=r.seller_id===currentUser.id;return IT+(sold?'🧺 فروختی':'🏺 خریدی')+' — <b>'+escHtml(mktName(r.item_key||r.item_id))+'</b> × '+fa(mktCap(r.quantity,999999))+' — جمع 🪙 '+fa(mktCap(r.total_price||r.total_paid,999999999))+(sold?' — دریافتی تو بعد از کارمزد 🪙 '+fa(mktCap(r.seller_net||r.total_price||r.total_paid,999999999)):'')+'<br>طرف معامله: '+escHtml(names[sold?r.buyer_id:r.seller_id]||'قهرمان خاکستر')+' — '+mktWhen(r.created_at)+'</div>'}).join(''):'<div class="item">هنوز معامله‌ای در بازار خاکستر نداشته‌ای.</div>'}
}catch(e){bodyErr1250=true;body='<div class="item">🏺 دفتر بازار باز نشد: '+escHtml(mktErr(e))+'</div>'}
if(seq===mktSeq&&panelCurrent486(tok486)){if(!bodyErr1250)window.__mktCache1250={uid:currentUser.id,tab:mktTab,at:Date.now(),body};openPanel(head+body+closeBtn,'market')}} /* v487 stale market reply dropped after close/panel switch/account change */


let echoBusy=false,echoCache=null;
const ECHO_STANCES={flame:'🔥 شعله (تهاجمی: آسیب +۱۵٪، دفاع −۱۰٪)',stone:'🪨 سنگ (دفاع +۲۰٪، آسیب −۱۰٪)',echo:'🔁 پژواک (پژواک ضربه ۷۵٪، آسیب −۵٪)'};
const echoErr=e=>'نبرد پژواک موقتاً در دسترس نیست؛ کمی بعد دوباره تلاش کن.';
function echoApply(st){if(!st)return;/* v382 server-state caps: echo reply clamped like restore */const cap=(v,m)=>Math.max(0,Math.min(m,Math.floor(v)));if(isFinite(st.coins))S.coins=cap(st.coins,999999999);if(isFinite(st.echoRating))S.echoRating=cap(st.echoRating,10000);for(const k of['echoStreak','echoWins','echoLosses'])if(isFinite(st[k]))S[k]=cap(st[k],1000000);if(st.updated_at)cloudSaveRevision=st.updated_at;if(legacySave)legacySave.ashCityV150={...(legacySave.ashCityV150||{}),coins:S.coins,echoRating:S.echoRating,echoStreak:S.echoStreak,echoWins:S.echoWins,echoLosses:S.echoLosses};hud();save()}
async function echoRpc(name,args,ok){if(echoBusy)return toast('⏳ نبرد پژواک قبلی هنوز در حال انجام است؛ کمی صبر کن.'),null; /* v450 echo busy feedback */if(!supabase||!currentUser)return toast('برای نبرد پژواک باید آنلاین و وارد حساب باشی.'),null;const uid502=accountId502();echoBusy=true;/* v1085 same root for echo: progress toast overwrote the instant success toast */try{const{data,error}=await window.backendRpc1253(name,args); /* v1253 market actions direct RPC */if(error)throw error;if(!accountCurrent502(uid502))return null;const r=Array.isArray(data)?data[0]:data;echoApply(r&&r.state);if(ok)toast(ok);return r}catch(e){if(accountCurrent502(uid502))toast('🌀 انجام نشد: '+echoErr(e));return null}finally{echoBusy=false}} /* v502 stale echo state dropped */
const echoStanceSel=(id,def)=>'<select id="'+id+'" class="tin" aria-label="حالت نبرد">'+Object.entries(ECHO_STANCES).map(([k,v])=>'<option value="'+k+'"'+(k===(def||'flame')?' selected':'')+'>'+v+'</option>').join('')+'</select>';
async function showEcho(){const head='<h2>🌀 نبرد پژواک</h2><div class="sub">با پژواک قهرمان حریف می‌جنگی؛ مرگ و جریمه تجربه ندارد.<br>🏅 امتیاز پژواک: <b>'+fa(S.echoRating||1000)+'</b> — 🔥 زنجیره شعله: '+fa(S.echoStreak||0)+' — برد '+fa(S.echoWins||0)+' / باخت '+fa(S.echoLosses||0)+' — 🪙 '+fa(S.coins)+'</div>';
if(!supabase||!currentUser){openPanel(head+'<div class="item">برای نبرد پژواک باید آنلاین و وارد حساب بازی باشی.</div>'+closeBtn,'echo');return}
openPanel(head+'<div class="item">⏳ در حال خواندن آرنای پژواک…</div>','echo');const tok486=panelToken486('echo'); /* v488 echo reply identity */
let data;try{const r=await supabase.rpc('etranom_v206_list');if(r.error)throw r.error;data=r.data}catch(e){if(panelCurrent486(tok486))openPanel(head+'<div class="item">🌀 '+escHtml(echoErr(e))+'</div>'+closeBtn,'echo');return}
echoCache=data;echoApply(data.state);{const all=[...(data.incoming||[]),...(data.arena||[]),...(data.mine||[])];window.__echoIds=all.map(d=>d&&d.id);all.forEach((d,i)=>{if(d)d._ei=i})} /* v386 duel actions by index, never raw id in onclick */
const rowD=(d,btns)=>IT+'🌀 <b>'+escHtml(d.challenger_name)+'</b>'+(d.opponent_name?' برابر <b>'+escHtml(d.opponent_name)+'</b>':'')+' — شرط 🪙 '+fa(mktCap(d.wager,100000))+' — حالت چالش‌گر: '+escHtml(ECHO_STANCES[d.stance_challenger]||String(d.stance_challenger||'').slice(0,24))+(d.status==='done'?'<br>🏆 برنده: <b>'+escHtml(d.winner_name||'')+'</b> در '+fa(mktCap(d.rounds,1000))+' دور':'')+(btns||'')+'</div>';
let h=head+'<h3>⚔️ چالش تازه</h3><div class="row"><input id="eHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان (خالی = آرنای باز)"><input id="eWager" class="tin" type="number" min="0" max="100000" value="50" aria-label="شرط سکه"></div><div class="row">'+echoStanceSel('eStance')+'<button class="btn gold fx" onclick="echoCreate()">🌀 فرستادن پژواک</button></div><div class="sub">شرطت نزد تالار امانت می‌ماند؛ برنده هر دو شرط منهای ۵٪ مالیات خاکستر را می‌گیرد. چالش ۴۸ ساعت باز است.</div>';
h+='<h3>📥 چالش‌های رسیده به تو</h3>'+((data.incoming||[]).length?data.incoming.map(d=>rowD(d,'<div class="row">'+echoStanceSel('es-'+d._ei)+'<button class="btn gold fx" onclick="echoAcceptIdx('+d._ei+')">🌀 پذیرفتن و جنگیدن</button><button class="btn" onclick="echoDeclineIdx('+d._ei+')">رد</button></div>')).join(''):'<div class="item">چالشی به تو نرسیده است.</div>');
h+='<h3>🏟️ آرنای پژواک (چالش باز)</h3>'+((data.arena||[]).length?data.arena.map(d=>rowD(d,'<div class="row">'+echoStanceSel('es-'+d._ei)+'<button class="btn gold fx" onclick="echoAcceptIdx('+d._ei+')">🌀 جنگیدن با پژواکش</button></div>')).join(''):'<div class="item">فعلاً چالش بازی در آرنا نیست؛ اولین پژواک را تو بفرست.</div>');
h+='<h3>📜 دوئل‌های من</h3>'+((data.mine||[]).length?data.mine.map(d=>rowD(d,(d.status==='open'||d.status==='pending')&&d.challenger_id===currentUser.id?'<div class="row"><button class="btn" onclick="echoCancelIdx('+d._ei+')">پس گرفتن چالش و شرط</button></div>':d.status==='done'?'<div class="row"><button class="btn" onclick="echoLogIdx('+d._ei+')">📜 گزارش نبرد پژواک</button></div>':'<div class="sub">وضعیت: '+escHtml({declined:'رد شد',cancelled:'پس گرفته شد',expired:'منقضی شد',pending:'در انتظار پاسخ',open:'باز در آرنا'}[d.status]||d.status)+'</div>')).join(''):'<div class="item">هنوز دوئلی نداری.</div>');
h+='<h3>🏅 نردبان پژواک</h3>'+((data.ladder||[]).length?data.ladder.map((r,i)=>IT+fa(i+1)+'. <b>'+escHtml(r.name)+'</b> — امتیاز پژواک '+fa(mktCap(r.rating,10000))+' — 🔥 زنجیره '+fa(mktCap(r.streak,1000000))+' — برد '+fa(mktCap(r.wins,1000000))+'</div>').join(''):'<div class="item">هنوز کسی در نردبان پژواک نیست.</div>');
if(panelCurrent486(tok486))openPanel(h+closeBtn,'echo')} /* v488 stale echo reply dropped */
async function echoCreate(){const tok486=panelToken486('echo'); /* v488 echo action completion identity */const hero=($('eHero')||{}).value||'',wager=Math.max(0,Math.min(100000,parseInt(($('eWager')||{}).value,10)||0)),stance=($('eStance')||{}).value||'flame';if(hero.trim().length>20)return toast('نام قهرمان حداکثر ۲۰ نویسه است.');if(hero.trim()&&hero.trim()===profileName)return toast('با پژواک خودت چالش نمی‌بندی؛ شرط نزد تالار گیر نمی‌کند.');if(wager>S.coins)return toast('سکه‌ات برای این شرط کافی نیست.'); /* v450 echo self/wager guards */ const r=await echoRpc('etranom_v206_create',{p_hero_name:hero.trim(),p_wager:wager,p_stance:['flame','stone','echo'].includes(stance)?stance:'flame'} /* v405 echo stance/name guards */,hero.trim()?'🌀 چالش پژواک فرستاده شد؛ شرط نزد تالار امانت است.':'🌀 چالش باز در آرنای پژواک نشست.');if(r&&panelCurrent486(tok486))showEcho()}
function echoIdAt(i){return (window.__echoIds||[])[i]} /* v386 */
function echoAcceptIdx(i){const id=echoIdAt(i);if(id)echoAccept(id,i);else toast('این چالش پژواک دیگر نیست.')} /* v450 echo index feedback */
function echoDeclineIdx(i){const id=echoIdAt(i);if(id)echoDecline(id);else toast('این چالش پژواک دیگر نیست.')}
function echoCancelIdx(i){const id=echoIdAt(i);if(id)echoCancel(id);else toast('این چالش پژواک دیگر نیست.')}
function echoLogIdx(i){const id=echoIdAt(i);if(id)echoLog(id);else toast('گزارش این دوئل دیگر نیست.')}
async function echoAccept(id,ei){const tok486=panelToken486('echo'); /* v488 echo accept identity */const rawStance=(document.getElementById('es-'+ei)||{}).value||'flame',stance=['flame','stone','echo'].includes(rawStance)?rawStance:'flame';const r=await echoRpc('etranom_v206_accept',{p_duel_id:id,p_stance:stance});if(r&&r.duel&&panelCurrent486(tok486)){const d=r.duel;openPanel('<h2>'+(d.you_won?'🏆 پژواکت پیروز شد!':'🌀 پژواکت شکست خورد')+'</h2><div class="item">برنده: <b>'+escHtml(d.winner_name)+'</b> در '+fa(mktCap(d.rounds,1000))+' دور<br>شرط هر طرف: 🪙 '+fa(mktCap(d.wager,100000))+' — جایزه برنده: 🪙 '+fa(mktCap(d.pot,200000))+' (مالیات خاکستر 🪙 '+fa(mktCap(d.tax,100000))+')<br>🏅 تغییر امتیاز پژواک: '+(d.you_won?'+':'−')+fa(mktCap(d.rating_delta,10000))+' — امتیاز تو حالا '+fa(S.echoRating||1000)+'</div><div class="log">'+(d.log||[]).map(escHtml).join('<br>')+'</div><div class="row"><button class="btn gold" onclick="showEcho()">↩️ برگشت به نبرد پژواک</button></div>'+closeBtn,'echo')}else if(r&&panelCurrent486(tok486))showEcho()}
async function echoDecline(id){const tok486=panelToken486('echo');const r=await echoRpc('etranom_v206_decline',{p_duel_id:id},'چالش رد شد و شرط به چالش‌گر برگشت.');if(r&&panelCurrent486(tok486))showEcho()}
async function echoCancel(id){const tok486=panelToken486('echo');const r=await echoRpc('etranom_v206_cancel',{p_duel_id:id},'چالش پس گرفته شد و شرطت برگشت.');if(r&&panelCurrent486(tok486))showEcho()}
function echoLog(id){const d=echoCache&&(echoCache.mine||[]).find(v=>v.id===id);if(!d)return showEcho();openPanel('<h2>📜 گزارش نبرد پژواک</h2><div class="item"><b>'+escHtml(d.challenger_name)+'</b> برابر <b>'+escHtml(d.opponent_name||'')+'</b> — شرط 🪙 '+fa(mktCap(d.wager,100000))+'<br>🏆 برنده: <b>'+escHtml(d.winner_name||'')+'</b> در '+fa(mktCap(d.rounds,1000))+' دور</div><div class="log">'+(d.log||[]).map(escHtml).join('<br>')+'</div><div class="row"><button class="btn gold" onclick="showEcho()">↩️ برگشت</button></div>'+closeBtn,'echo')}

let socialTab1248='online';
function showOnline(tab){try{
if(['online','party','guild','rank','chat'].includes(tab))socialTab1248=tab;
const tabs=[['online','🟢 آنلاین و دوستان'],['party','👥 گروه'],['guild','🏰 انجمن'],['rank','🏆 رتبه‌بندی'],['chat','💬 گفتگو']];
let body='';
if(socialTab1248==='online'){
 const rows=[...remotePlayers.values()].map(rp=>IT+'🟢 <b>'+escHtml(rp.name)+'</b> — سطح '+fa(rp.lv)+' — '+(sceneName(rp.scene)) +friendBtn(rp.id)+partyBtn(rp.id)+guildBtn(rp.id)+'</div>').join('');
 body=(rows||IT+'فعلاً بازیکن دیگری آنلاین نیست.</div>')+'<h3>🤝 دوستان من ('+fa(sanitizeFriends(S.friends).length)+' از ۵۰)</h3>'+friendsRows();
}else if(socialTab1248==='party'){
 body='<h3>👥 گروه من ('+fa((myParty()?myParty().members.length:0))+' از ۵)</h3>'+partyRows();
}else if(socialTab1248==='guild'){
 body='<h3>🏰 انجمن من'+(myGuild()?' «'+escHtml(myGuild().name)+'»':'')+' ('+fa((myGuild()?myGuild().members.length:0))+' از ۳۰)</h3>'+guildRows();
}else if(socialTab1248==='rank'){
 body='<h3>🏆 رتبه‌بندی قهرمان‌ها (۲۰ نفر برتر)</h3><div id="lbRows"><div class="item">در حال بارگذاری رتبه‌بندی…</div></div>';
}else{
 body='<div id="chatLog">'+chatRows()+'</div>'+
 '<div class="row"><input id="chatInput" maxlength="160" placeholder="پیام به همه بازیکن‌های آنلاین…" class="tin" onkeydown="if(event.key===\'Enter\')sendChat()"><button class="btn gold fx" onclick="sendChat()">فرستادن</button></div>';
}
openPanel('<h2>💬 اجتماع و گفتگوی جهانی</h2><div class="sub">تو: <b>'+escHtml(profileName)+'</b> — سطح '+fa(S.lv)+' — الان '+fa(onlineCount())+' بازیکن آنلاین است.</div>'+
'<div class="row">'+tabs.map(t=>'<button class="btn'+(socialTab1248===t[0]?' gold':'')+'" onclick="showOnline(\''+t[0]+'\')">'+t[1]+'</button>').join('')+'</div>'+body+closeBtn,'online'); /* v1248 social tabs, no one-panel clutter */
const el=$('chatLog');if(el)el.scrollTop=el.scrollHeight;
if(socialTab1248==='rank')loadLeaderboard();
}catch(e){toast('💬 پنل اجتماع باز نشد.')}} /* v1248 internal error hidden */
let signOutBusy484=false;
function authSessionKey1070(){return 'sb-'+SUPABASE_PROJECT_REF+'-auth-token'}
function clearLocalSession1070(uid1070){try{const cur1070=cachedSession1030();if(!uid1070||!cur1070||!cur1070.user||cur1070.user.id===uid1070)localStorage.removeItem(authSessionKey1070())}catch(e){}clearTimeout(refreshTimer1069);refreshTimer1069=0;clearTimeout(refreshRearm1056);refreshRearm1056=0;try{releaseRefreshLease1069()}catch(e){}try{releaseAuthLease1064()}catch(e){}try{cancelAuthRetry1050()}catch(e){}try{cancelEntryRetry1050()}catch(e){}} /* v1070 root: instant entry can run before the SDK lands (or its CDN can fail), so sign-out threw on supabase.removeChannel/auth.signOut, the cached session survived the reload and Eron was signed straight back in; local sign-out now always removes this project's exact session, account-bound so a newer account is never signed out by a stale tab */
async function signOutAccount(){
if(signOutBusy484)return;const uid517=window.__signOutOwner517||(currentUser&&currentUser.id);
if(uid517&&(!currentUser||currentUser.id!==uid517))return toast('حساب عوض شد؛ خروج روی حساب تازه اجرا نشد.'); /* v517 sign-out only signs out confirming account */
signOutBusy484=true; /* v484 double-tap sign-out runs once */
try{saveCloudNow({keepalive:true}).catch(()=>{});if(supabase&&presenceChannel)supabase.removeChannel(presenceChannel).catch(()=>{});if(supabase&&supabase.auth)supabase.auth.signOut({scope:'local'}).catch(()=>{})}catch(e){} /* auth1370 sign-out instant: server/local cleanup behind UI, no reload */
memorySession1256=null;clearLocalSession1070(uid517);try{localStorage.removeItem('etranom-last-account-1097');if(uid517)localStorage.setItem('etranom-signed-out-1098',uid517)}catch(e){}
currentUser=null;presenceChannel=null;heroExists=false;authOpen=true;signOutBusy484=false;window.__entered1272=false;window.__accountPending1033=null;enterBusy496=null;enterUser496=null;authFlight1036=null;setAuthBusy(false); /* v1511 sign-out is a real state reset for same-page re-login, not a reload assumption */
try{closePanel()}catch(e){} $('createGate').classList.remove('show');$('authGate').classList.remove('hidden');document.body.classList.remove('auth-checking','auth-pending');authSay('خارج شدی؛ برای ورود دوباره ایمیل و رمز عبور را وارد کن.');setOnlineBadge()}
addEventListener('storage',e1070=>{if(e1070.key!==authSessionKey1070()||signOutBusy484||window.__etranomFreshStart)return;let nextUid1070=null;try{const v1070=e1070.newValue?JSON.parse(e1070.newValue):null;const ses1070=v1070&&(v1070.currentSession||v1070.session||v1070);nextUid1070=ses1070&&ses1070.user&&ses1070.user.id}catch(e){}if(currentUser&&nextUid1070!==currentUser.id){try{flushLocalSave1046(true)}catch(e){}clearTimeout(refreshTimer1069);refreshTimer1069=0;clearTimeout(refreshRearm1056);refreshRearm1056=0;currentUser=null;location.reload()}else if(!currentUser&&nextUid1070&&!authBusy482&&!$('authGate').classList.contains('hidden')){const ses1070=cachedSession1030();if(ses1070)enterCached1030(ses1070).catch(()=>{})}}); /* v1070 signing out (or into another account) in one tab ends this tab's stale session/presence instead of leaving it playing and saving as the old account; token rotation for the same account is ignored */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')trackPresence(true)});
addEventListener('pagehide',()=>{if(currentUser)saveCloudNow({keepalive:true})});document.addEventListener('visibilitychange',()=>{if(document.hidden&&currentUser)saveCloudNow({keepalive:true})});addEventListener('online',()=>{if(currentUser&&window.scheduleCloudSave)window.scheduleCloudSave()}); /* v1049 permanent save: hide/pagehide keepalive cloud, online resumes, local already sync */
async function enterBounded1404(session){while(!window.__wholeContentReady1654){if(window.__wholeContentError1654){document.body.classList.remove('auth-checking');authSay('دانلود کل محتوا کامل نشد: '+window.__wholeContentError1654+' — برای تلاش دوباره صفحه را تازه کن.');return false}await new Promise(r=>setTimeout(r,250))} /* v1666 auto-login bounded by download error */const r1404=await Promise.race([enterGame(session).then(()=>true).catch(()=>false),wait1028(9000).then(()=>false)]);if(!r1404&&!window.__entered1272){document.body.classList.remove('auth-checking');const g1404=$('authGate');if(g1404&&!g1404.classList.contains('hidden'))authSay('ورود خودکار در ۹ ثانیه کامل نشد؛ دوباره وارد شو، قهرمانت سالم است. خودکار هم دوباره تلاش می‌کنم…');scheduleEntryRetry1050(session,null)}return r1404} /* v1404 boot1404 entry itself bounded with exact reason, never a stuck note */
(async function initOnline(){
const wait=ms=>new Promise(r=>setTimeout(r,ms));
try{
window.__entryTiming={boot:Math.round(performance.now())};try{window.__boot1409.initOnlineAt=Math.round(performance.now())}catch(_){}
/* v1032 root of slow/broken entry: cached hero waited for the
   SDK CDN race (up to ~18s) and then getSession (5s) before
   entering. Now the hero on this device enters immediately,
   SDK + account refresh run behind him and never reset him. */
const cached1032=cachedSession1030();
let entered1032=false;
const localHero1041=(S.heroCreated||validHeroName(S.heroName))&&cached1032&&(!S.posUser||S.posUser===cached1032.user.id);
const tokenLive1041=cached1032&&(!cached1032.expires_at||cached1032.expires_at*1000>Date.now()+5000);
if(cached1032&&cached1032.user&&(localHero1041||tokenLive1041)){ /* v1041 root: a saved session with no local hero still waited for the whole SDK CDN race before entry; direct account load enters now, SDK joins behind */
window.__cachedHero1032=cached1032.user.id;
entered1032=await enterBounded1404(cached1032)}
else if(!cached1032){let last1097=null;try{last1097=JSON.parse(localStorage.getItem('etranom-last-account-1097')||'null')}catch(e){}let out1098='';try{out1098=localStorage.getItem('etranom-signed-out-1098')||''}catch(e){}const uid1098=(last1097&&last1097.uid&&(!S.posUser||S.posUser===last1097.uid))?last1097.uid:(S.posUser||'');if(uid1098&&(!S.posUser||S.posUser===uid1098)&&out1098!==uid1098&&(S.heroCreated||validHeroName(S.heroName))){S.posUser=uid1098;{window.__cachedHero1032=uid1098;entered1032=await enterGame({user:{id:uid1098,email:(last1097&&last1097.email)||''}}).then(()=>true).catch(()=>false)}}} /* v1099 hero copy without posUser but with last-account marker enters; tombstone still blocks */ /* v1098 root of still-cannot-enter: the v1097 known-hero marker is only written after a successful v1097 entry, so a phone whose session was evicted before ever entering v1097 had local hero+posUser but no marker and fell to the busy password form; the local save itself now proves the known hero and enters instantly, unless deliberate sign-out tombstoned that uid */ /* v1097 session evicted but hero known on this device: enter at boot, no busy form, server reconciles when a session lands */
else if(cached1032&&cached1032.user&&cached1032.refresh_token){ /* v1041 expired saved session refreshes direct first, never SDK-first */
const ok1041=await Promise.race([refreshSession1030(),wait1028(3200).then(()=>false)]).catch(()=>false);
const ses1041=ok1041?cachedSession1030():null;
if(ses1041&&ses1041.user){window.__cachedHero1032=ses1041.user.id;entered1032=await enterBounded1404(ses1041)}
else refreshSession1030().then(ok1050=>{if(ok1050&&!currentUser&&!authBusy482){const s1050=cachedSession1030();if(s1050)enterGame(s1050).catch(()=>{})}}).catch(()=>{})} /* v1050 a refresh landing after the 3.2s boot race still enters by itself, never a dead form */
window.__supabaseReady1032=wait1028(entered1032?3500:0).then(()=>loadSupabaseClient()).then(c=>{supabase=c;window.__entryTiming.sdk=Math.round(performance.now());return true}).catch(()=>false); /* v1097 SDK joins after entry settles, never competes with sign-in */
if(entered1032){if(cached1032&&cached1032.expires_at&&cached1032.expires_at*1000<=Date.now()+60000)refreshSession1030(); /* v1043 expiring token refreshes direct behind the hero at once; waiting for the SDK left entry/claim on a dead token when the CDN failed */
window.__supabaseReady1032.then(ok1042=>{if(!ok1042)return;try{supabase.auth.onAuthStateChange(()=>{})}catch(e){}}).catch(()=>{});
return} /* v1042 SDK joins behind the hero; entry never waits for it */
/* v1042 root of cannot-enter: with no saved session (or an
   expired one and no local hero) auth-checking hid the whole
   login form until the SDK CDN race AND getSession finished,
   so a slow gateway left Eron with no form at all. The form
   is usable NOW (sign-in is direct REST); SDK session check
   runs behind it and only enters if Eron has not acted. */
document.body.classList.remove('auth-checking');{let _last1332=null;try{_last1332=JSON.parse(localStorage.getItem('etranom-last-account-1097')||'null')}catch(e){}const _em1332=$('authEmail');if(_em1332&&!_em1332.value&&_last1332&&_last1332.email)_em1332.value=_last1332.email; /* v1332 saved-login root1332: inputs had no name attributes so password managers returned an empty form, and no-session boot showed only the generic line with no reason; named username/password fields + last-account email prefilled + exact reason surfaced, password never stored */if(!window.__authEarlyBusy1403)authSay(cached1032?'نشست ذخیره‌شده منقضی شده است؛ رمز عبور را وارد کن تا فوری وارد شوی. قهرمانت سالم است.':(_last1332&&_last1332.email?'نشست ذخیره‌شده روی این دستگاه پیدا نشد؛ ایمیلت آماده است، رمز عبور را وارد کن تا فوری وارد شوی.':'نشست ذخیره‌شده‌ای روی این دستگاه نیست؛ با حساب بازی خودت وارد شو یا حساب تازه بساز.'))} /* v1403 auth1403 exact boot reason, never overwrite an in-flight early grant */try{fetch1030(SUPABASE_URL+'/auth/v1/health',{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}).then(r=>r.text()).catch(()=>{})}catch(e){} /* v1177 warm the same-origin Auth route while typing, grant itself stays single */
window.__supabaseReady1032.then(async ok1042=>{
if(!ok1042||currentUser||authBusy482)return;
try{supabase.auth.onAuthStateChange((ev,session)=>{if(session&&session.user&&(!currentUser||currentUser.id!==session.user.id)&&!authBusy482&&!$('authGate').classList.contains('hidden'))enterGame(session).catch(()=>{})})}catch(e){}
let session=null;
try{const {data}=await Promise.race([supabase.auth.getSession(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('session timeout')),5000))]);session=data&&data.session}catch(e){session=null}
if(!session)session=cachedSession1030();
if(session&&!currentUser&&!authBusy482){
const notExpired=!session.expires_at||session.expires_at*1000>Date.now()-30000;
if(notExpired){await enterGame(session);return}
if(await enterCached1030(session))return;
refreshSession1030().then(ok=>{if(ok&&!currentUser&&!authBusy482){const s2=cachedSession1030();if(s2)enterGame(s2).catch(()=>{})}})}
}).catch(()=>{});
}catch(e){console.warn('[ETRANOM online] init deferred',e);
if(await enterCached1030(cachedSession1030()).catch(()=>false))return;
document.body.classList.remove('auth-checking');authSay('سرور شلوغ است؛ دوباره وارد شو، خودش چند بار تلاش می‌کند.')}
})();
/* v1247 Eron: click minimap closes it, click the small target in the same place reopens; persisted, no movement/panel, no extra button */
(function(){const miniEl=$('mini');if(!miniEl)return;const paintMini1247=()=>{miniEl.classList.toggle('miniClosed1247',!!S.miniClosed1247);miniEl.title=S.miniClosed1247?'باز کردن نقشه کوچک':'بستن نقشه کوچک';miniEl.setAttribute('aria-label',miniEl.title);miniEl.setAttribute('role','button')};window.__paintMini1247=paintMini1247;paintMini1247();miniEl.addEventListener('pointerdown',e=>{e.stopPropagation()});miniEl.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();/* v1598 root: this handler closed the minimap while the v1583 capture handler enlarged it, so one click did both and the big map never showed. One handler only: closed->open, small->big, big->small. */if(S.miniClosed1247){S.miniClosed1247=false;paintMini1247();save()}else{miniEl.classList.toggle('miniBig1583');if(window.__characters1583)window.__characters1583.minimapBig=miniEl.classList.contains('miniBig1583')}miniEl.title=miniEl.classList.contains('miniBig1583')?'کوچک کردن نقشه':'بزرگ کردن نقشه';if(_diag1421.layer!=='minioff'&&!S.miniClosed1247&&typeof drawMini==='function'){drawMini();requestAnimationFrame(drawMini);setTimeout(drawMini,120)} /* v1601 map empty after click: redraw after resize settles */})})();
hud();drawMini();
/* v1222 main-design persistence root: frame loop started before
   deferred modules loaded, so painted plate + medallion monsters
   + cone hero showed for seconds then jumped to separate simple
   design + full bodies. First frame now waits for every deferred
   module, one design and one body path from the first frame. */
/* v1240 URGENT phone stuck on boot gradient + FPS dash: frame waited
   DOMContentLoaded = all 142 deferred scripts (~3.7MB) downloaded AND
   executed; one stalled module on phone = loading forever, HUD alive.
   Frame now starts on DOMContentLoaded OR 2.5s watchdog, whichever first;
   modules keep loading behind playable fallback, boot text shows honest
   progress + script errors, no infinite wait in any gate. */
window.__boot1240={started:false,errors:0,loaded:0,via:'',t0:performance.now()};
addEventListener('error',e1240=>{const t1240=e1240&&e1240.target;if(t1240&&t1240.tagName==='SCRIPT'){window.__boot1240.errors++;window.__boot1240.lastError=String(t1240.src||'').split('/').pop()}},true);
const _startFrame1240=via1240=>{if(window.__boot1240.started)return;window.__boot1240.started=true;window.__boot1240.via=via1240;clearInterval(window.__bootTick1240);scheduleFrame1683()};
window.__bootTick1240=setInterval(()=>{if(window.__boot1240.started)return;let n1240=0;try{n1240=performance.getEntriesByType('resource').filter(r1240=>/\.js(\?|$)/.test(r1240.name)).length}catch(e){}
paintBoot1236('ETRANOM — در حال بارگذاری… '+Math.min(243,window.__boot1240.loaded||n1240)+'/۲۴۳'+(window.__boot1240.errors?' • '+window.__boot1240.errors+' فایل نیامد، حالت سبک':''))},250);
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',()=>_startFrame1240('modules'),{once:true});setTimeout(()=>_startFrame1240('watchdog-0.9s'),900)}
else _startFrame1240('ready');
try{window.__boot1409.mainExecEndAt=Math.round(performance.now())}catch(_){} /* v1406 timing marker */
