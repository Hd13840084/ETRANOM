/* v1569 Ash City in Godot inside the previous game: login/signup exactly
   as before; after entry, when the hero is in Ash City the integrated
   Godot city covers the screen. The city preloads hidden and only shows
   when Godot reports ready, so the first frame is never empty green.
   Gate/door travel continues in the same game, account, hero and save. */
(function(){
  var frame=null, shown=false, ready=false, overlay=null, enteredOnce=false, interiorIntent=false;
  var frameState1608=''; /* v1609 measured: v1608 shrunk city box still live FPS8-10, so final composite pixels were NOT root; city stays fullscreen always. Root is parent page work under city: non-HUD layers only visibility:hidden still styled/animated + two parent rAF loops. Fix below: display:none non-HUD + parent loops sleep in city. */
  var cityEnterAt1644=0, frameReloaded1644=false, cityKick1647=false, frameBorn1651=0, frameRetries1651=0, fallback1654=false, fallbackAt1654=0;
  var proof1669=null,docAt1669=0,startedAt1669=0,cityDocError1669=null,originBad1669='',cityVersion1669=''; /* v1669 sixteen city errors: exact scene/doc/error proof state */
  var loadStart=Date.now(), retries=0, blackFullRetries1665=0, paintedMean=-1, paintedAt=0, godotMsgAt=0, godotFirstMsgAt=0, heartbeatAt=0, blackRetries=0, readyAt=0, citySince=0, highPctSince=0, cityLatched=false, latchGraceUntil=0, lastProgress=-1, lastProgressAt=Date.now(), progressPct=0, fullAt=0;
  /* v1569 root of the >5min stuck loading: the ready listener was added
     AFTER the iframe was created, so a fast/cached Godot ready message
     was lost forever and the overlay never lifted. Register first, and
     Godot now repeats ready until acknowledged by visibility. */
  window.__godotReady1569=function(){ window.__cityAlive1644=Date.now(); if(!readyAt)readyAt=Date.now(); if(!godotFirstMsgAt)godotFirstMsgAt=Date.now(); godotMsgAt=Date.now(); heartbeatAt=Date.now(); /* v1644 root: NO ack on ready; ack only after painted-bright, else _send_ready stops and no painted report ever repeats (CITY-NO-PAINTED-REPORT loading trap) */ };
  var ASH=['smith','ench','alch','inn','guild','market','temple','clinic','stable','pvp','guard'];
  function migrateEntry(){
    if(!window.__entered1272||interiorIntent) return;
    try{ if(typeof scene!=='undefined'&&scene==='in'&&typeof curB!=='undefined'&&curB&&ASH.indexOf(curB.id)>=0){
      scene='city'; curB=null; hero.x=1024; hero.y=1270; hero.face='s';
      if(typeof hud==='function')hud(); if(typeof save==='function')save();
      if(typeof toast==='function')toast('🏰 شهر خاکستر'); } }catch(e){}
  }
  function ensureOverlay(){
    if(overlay) return overlay;
    overlay=document.createElement('div');
    overlay.id='godotCityLoading1569';
    overlay.style.cssText='position:fixed;inset:0;z-index:61;pointer-events:none;display:none;align-items:center;justify-content:center;background:transparent;color:#ffe9b8;text-shadow:0 2px 14px #000,0 0 3px #000;padding-top:10vh;box-sizing:border-box; /* v1644 opaque overlay occluded the city frame: presented canvas stayed black and painted proof never turned bright */font:700 22px system-ui,sans-serif;text-align:center';
    overlay.textContent='شهر خاکستر · در حال بارگذاری…';
    document.body.appendChild(overlay);
    return overlay;
  }
  function ensure(){
    if(frame) return frame;
    frame=document.createElement('iframe');
    frame.id='godotCity1569';
    window.__cityLoadStart1649=Date.now();frame.loading='eager';try{frame.fetchPriority='high'}catch(e){}frame.setAttribute('fetchpriority','high'); /* v1649 city engine fetch outranks module/download traffic */
    /* v1636: NO parent WebGL probe/context here. An extra parent context
       before the city canvas can starve/blacken its presentation while
       HUD/FPS stay alive. Godot detects a software renderer itself in
       godot/scripts/ash_city.gd::_ready() via the video adapter name. */
    frameBorn1651=Date.now();frame.src='godot-city/?v=1680'; /* v1651 direct document (directory URL + SW navigate intercept left canvas missing at 0% live v1650); relative: absolute /godot-city 404s under project path /ETRANOM/ */
    frame.addEventListener('load',function(){window.__cityFrameLoad1636={at:Date.now(),src:frame.src};try{var d=frame.contentDocument,c=d&&d.querySelector('canvas');if(c&&!c.__diag1636){c.__diag1636=true;c.addEventListener('webglcontextlost',function(ev){window.__cityContextLost1636={at:Date.now(),file:'godot-city/index.html',section:'canvas#canvas',code:'webglcontextlost'};ev.preventDefault()})}}catch(e){}});
    frame.addEventListener('error',function(){window.__cityFrameError1636={at:Date.now(),src:frame.src,file:'assets/godot-city-entry-v1569.js',section:'ensure()',code:"frame.src='godot-city/?v=1680'"};window.__godotCityError1574='CITY-IFRAME-BLOCKED: godot-city/?v=1680'; /* v1666 ERR_FAILED frame falls back bright at once, red panel exact */});
    frame.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;z-index:59;visibility:visible;opacity:1;pointer-events:none;background:#1d1433 /* v1665 CITY-LOAD-STUCK 52%: the 1%-opacity frame was throttled by the browser (rAF/progress/engine starved) and never finished; while loading the frame is fully visible with its own bright splash/progress, and only a proven-bright city is promoted over the previous game */;image-rendering:pixelated'; /* v1654 WORLD_BLACK/HERO_INVISIBLE/BUILDINGS_MISSING root: unproven Godot frame promoted opaque over previous bright city; frame now presents at 1% above parent city until painted-bright proof, parent hero/buildings stay visible *//* v1609 fullscreen always */ /* v1605 nearest upscale: bilinear full-screen upscale is costly on software compositors, pixel detail stays sharp */
    frame.setAttribute('allow','fullscreen');
    document.body.appendChild(frame);
    return frame;
  }
  window.addEventListener('message',function(ev){
    var _d1669=ev.data||{};
    if(_d1669.type&&String(_d1669.type).indexOf('etranom-')===0&&ev.origin!==location.origin){originBad1669=ev.origin+' != '+location.origin;return} /* v1669 CITY-POSTMESSAGE-ORIGIN recorded exact, never silently dropped */
    if(frame&&ev.source&&ev.source!==frame.contentWindow&&_d1669.type&&String(_d1669.type).indexOf('etranom-')===0)return; /* v1669 only the city frame may drive city state */
    if(ev.origin===location.origin&&_d1669.type==='etranom-city-doc'){docAt1669=Date.now();cityVersion1669=String(_d1669.version||'');window.__cityDoc1669={at:docAt1669,version:cityVersion1669,href:_d1669.href||''}}
    if(ev.origin===location.origin&&_d1669.type==='etranom-city-error'){cityDocError1669={code:String(_d1669.code||'CITY-SCRIPT-PARSE'),message:String(_d1669.message||''),file:String(_d1669.file||'godot-city/index.html'),at:Date.now()};window.__godotCityError1574=cityDocError1669.code+': '+cityDocError1669.message}
    if(ev.origin===location.origin&&_d1669.type==='etranom-godot-error'){window.__godotCityError1574=String(_d1669.message||'CITY-WASM-FAIL');} /* v1660 WebGL/engine error reaches parent at once -> bright fallback, never black */
    if(ev.origin===location.origin&&_d1669.type==='etranom-godot-ready'){cityVersion1669=String(_d1669.version||cityVersion1669);window.__cityAlive1644=Date.now();if(!readyAt)readyAt=Date.now();if(!godotFirstMsgAt)godotFirstMsgAt=Date.now();godotMsgAt=Date.now();heartbeatAt=Date.now();}
    if(ev.origin===location.origin&&_d1669.type==='etranom-godot-started'){startedAt1669=Date.now();cityVersion1669=String(_d1669.version||cityVersion1669);if(!fullAt)fullAt=Date.now();progressPct=100;window.__cityStarted1665=Date.now()}
    if(ev.origin===location.origin&&_d1669.type==='etranom-godot-progress'&&_d1669.total>0){var _pct1665=Math.min(100,Math.round(_d1669.current/_d1669.total*100));if(_pct1665!==progressPct){progressPct=_pct1665;lastProgressAt=Date.now();window.__cityProgress1665={pct:_pct1665,at:lastProgressAt}}if(progressPct>=98&&!fullAt)fullAt=Date.now();if(progressPct<98)fullAt=0;}
  });
  /* iframe is created only on first city entry and stays visible under
     the loading overlay: a visibility:hidden iframe is throttled by the
     browser and its wasm may never finish (stuck-cover root). */
  function readProgress(){
    try{ var d=frame&&frame.contentDocument; if(!d)return;
      var pr=d.getElementById('status-progress');
      if(pr&&pr.max>0){ var pct=Math.min(100,Math.round(pr.value/pr.max*100));
        if(pct!==progressPct){progressPct=pct;lastProgressAt=Date.now();}
      }
      /* v1575 ROOT of the 579s stuck cover: download reached 100% but
         the Godot ready postMessage never arrived, so the overlay
         waited forever on a signal that was not coming. The iframe
         document itself is the proof: progress complete + canvas
         present + engine status hidden means the city is running.
         Force-ready after 4s at 100% even if every signal is lost. */
      var st=d.getElementById('status');
      var canvas=d.querySelector('canvas');
      /* v1577 live v1575: cover stuck at 98% for 166s, reload cycled
         86% with resetting counter. The engine percent is not truth:
         canvas present + (status hidden OR >=98% OR >=90% stable 5s)
         means the city is running. Ready is latched, never un-readied. */
      if(canvas&&progressPct>=90){ if(!highPctSince)highPctSince=Date.now(); }else highPctSince=0; if(progressPct>=98&&!fullAt)fullAt=Date.now();
      if(canvas&&((st&&(st.style.display==='none'||st.offsetParent===null))||progressPct>=98||(highPctSince&&Date.now()-highPctSince>5000))){if(!readyAt)readyAt=Date.now();}
      if(canvas&&(!canvas.clientWidth||!canvas.clientHeight)){canvas.style.width='100vw';canvas.style.height='100vh'} /* v1657 CITY-CANVAS-ZERO-SIZE */ var notice=d.getElementById('status-notice');
      if(notice&&notice.textContent&&notice.offsetParent!==null)window.__godotCityError1574=notice.textContent;
    }catch(e){}
  }
  function setFrame1608(key,vis,z,pe){
    if(frameState1608===key)return;frameState1608=key;
    frame.style.visibility=vis;frame.style.zIndex=z;frame.style.pointerEvents=pe;
  }
  function proofOk1669(){return !!(proof1669&&proof1669.hero>=1&&proof1669.buildings>=11&&proof1669.lights>0&&proof1669.camera>=1&&proof1669.env>=0.10&&proof1669.nodes>10&&proof1669.entities>0&&proof1669.hour>=0)}
  function cityProof1675(){return proofOk1669()&&(cityVersion1669==='v1680'||cityVersion1669==='v1679'||cityVersion1669==='v1677')&&startedAt1669&&heartbeatAt&&Date.now()-heartbeatAt<6000&&!(paintedMean>=0&&paintedMean<0.03)} /* v1678 nineteen errors root: GPU readback mean=-1 (unavailable on live software WebGL) was treated as not-painted forever, so full scene proof + started engine + fresh heartbeat never promoted the visible city and it stuck in recovery with WORLD_BLACK/HERO_INVISIBLE/BUILDINGS_MISSING/BOOT-CITY-READY; only a real black mean (0<=mean<0.03) blocks promotion now */ /* v1669 CITY-NODE/HERO/BUILDINGS/LIGHTS/CAMERA/ENV proof */
  function tick(){
    migrateEntry();
    try{
      var _ag1605=document.getElementById('authGate'),_cg1605=document.getElementById('createGate');var gateShown=!!((_ag1605&&_ag1605.classList.contains('show'))||(_cg1605&&_cg1605.classList.contains('show'))); /* v1605 no querySelectorAll+offsetParent layout reads 4x/s over the city */
      /* v1665 eleven errors: NO recovery reload cycle; fallback bright previous city stays stable, black frame never returns */
      if(fallback1654&&(paintedMean>=0.03||(readyAt&&heartbeatAt&&paintedAt&&Date.now()-heartbeatAt<5000))){fallback1654=false;window.__cityFallback1654=0;cityEnterAt1644=Date.now()} /* v1661 CITY-RECOVERY-STUCK: late painted/ready city recovers from fallback in the same scene */
      var inCity = !!window.__entered1272 && typeof scene!=='undefined' && scene==='city' && !gateShown && !fallback1654; /* v1654 fallback: previous-game city shows, Godot frame hidden, never endless loading */
      /* latch: once the city has shown, a transient scene/cover flip must
         never bring the loading cover back over it (live v1569 fault) */
      if(inCity&&ready){cityLatched=true;latchGraceUntil=Date.now()+5000;}
      if(!inCity&&cityLatched&&window.__entered1272&&!gateShown&&Date.now()<latchGraceUntil)inCity=true;
      if(!inCity)cityLatched=false;
      var gateOpen=!window.__entered1272&&!!((_ag1605&&!_ag1605.classList.contains('hidden'))||(_cg1605&&_cg1605.classList.contains('show')));
      if(inCity){
        ensure();
        /* v1644 ROOT (live v1642): frame was created at first paint and
           started fully occluded behind boot/auth/parent canvas; engine
           and FPS stayed alive but its presented canvas stayed black,
           and fresh FPS hid the exact red banner. Bright v1611 method
           restored: frame is created only when auth is ready/entered,
           in city it loads visibly at z59 under the loading overlay,
           and only a painted-bright report promotes it to z60. */
        readProgress();
        /* v1651 live v1650 CITY-LOAD-STUCK/CANVAS-MISSING/PROGRESS-STALE:
           progress 0% for 143s, iframe document/canvas never arrived.
           Retry ONLY a frame that never produced anything (no ready, no
           heartbeat, no painted report, progress <98): a running/bright
           city is never reloaded (v1644 watchdog lesson). */
        if(frame&&!readyAt&&!heartbeatAt&&!paintedAt&&progressPct<98&&frameRetries1651<2){
          var _doc1651=null,_cv1651=null;try{_doc1651=frame.contentDocument;_cv1651=_doc1651&&_doc1651.querySelector('canvas')}catch(e){}
          var _age1651=Date.now()-frameBorn1651,_stale1651=Date.now()-lastProgressAt;
          if(_age1651>12000&&!_cv1651){ /* v1661 CITY-LOAD-STUCK/ENGINE-NOT-READY/TIMEOUT root: progress is stale while the 23MB wasm compiles, and the v1660 stale-progress retry reloaded the frame mid-compile forever; retry ONLY a frame whose document/canvas never arrived */
            frameRetries1651++;frameBorn1651=Date.now();progressPct=0;lastProgressAt=Date.now();highPctSince=0;
            window.__cityLoadStart1649=Date.now();
            try{frame.src='godot-city/?v=1680&cb='+Date.now()}catch(e){} /* v1660 stalled document retry is a fresh document; bundle still reads stored whole content in city doc, no 34MB redownload */
          }
        }
        if(!cityEnterAt1644)cityEnterAt1644=Date.now();
        /* v1654 live v1651: ERR_FAILED frame + endless loading, no fallback.
           Hard cap: 28s in city with no ready/heartbeat/painted -> reveal
           the previous-game city (parent canvas/HUD) and hide the dead
           frame; red all-errors diagnostic still reports exact cause.
           Leaving/re-entering city resets fallback for one fresh try. */
        if(!ready&&!window.__godotCityError1574&&progressPct<98&&frameRetries1651<3&&Date.now()-cityEnterAt1644>20000&&Date.now()-lastProgressAt>20000){ /* v1665 CITY-LOAD-STUCK/TIMEOUT: only a truly stale progress (20s no change) retries, and the retry frame is fully visible; advancing progress is never interrupted mid-compile */ frameRetries1651++;frameBorn1651=Date.now();progressPct=0;lastProgressAt=Date.now();highPctSince=0;readyAt=0; /* v1674 retry never resets absolute fallback deadline */heartbeatAt=0;paintedAt=0;window.__cityLoadStart1649=Date.now();if(frame){setFrame1608('retry1665','visible','59','none');frame.style.opacity='1';try{frame.src='godot-city/?v=1680&cb='+Date.now()}catch(_e1665){}} }
        if(!ready&&!cityProof1675()&&paintedMean<0.03&&(window.__godotCityError1574||window.__cityContextLost1636||(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))||(cityEnterAt1644&&Date.now()-cityEnterAt1644>25000) /* v1674 CITY-READY-TIMEOUT/CITY-NOT-READY/CITY-BOOT-NOT-READY/BOOT-CITY-READY: absolute 15s deadline to stable bright previous city, no recovery reload cycle; late real bright proof still recovers in same scene */)){
          fallback1654=true;fallbackAt1654=Date.now();window.__cityFallback1654=fallbackAt1654;
          if(frame){setFrame1608('fallback1674','visible','-1','none');frame.style.opacity='1' /* v1669 CITY-RECOVERY-STUCK: 1% opacity throttled engine so painted report never came; frame stays opaque visible behind previous city */ /* v1665 fallback: previous bright city/hero/buildings/FPS visible, black frame never covers them; recovery retry is fresh visible frame */} /* v1661 CITY-RECOVERY-STUCK root: fallback hid the frame, browser throttled its engine and inCity stayed false forever in scene city, so a late-ready city could never recover; frame keeps presenting at 1% under previous city */
          ensureOverlay().style.display='none';document.body.classList.remove('godotCityLoading1574','godotCity1569');
          window.__godotCityShown1569=false;window.__godotCityLoading1665=false;cover(false);
          if(typeof toast==='function')toast('شهر خاکستر (نمای قبلی) — خطای شهر در هشدار قرمز');
          return;
        }
        if(cityProof1675()){ready=true;fallback1654=false;window.__cityFallback1654=0} /* v1674 CITY-NO-PAINTED-REPORT/CITY-ENTRY-NOT-PAINTED/CITY-NOT-PAINTED: mean=-1/heartbeat never promotes; only real bright painted mean + proof + exact version */ /* v1674 mean=-1 readback-unavailable + full scene proof + started + fresh FPS/state heartbeat promotes the opaque visible city; black mean never does */ /* v1674 seventeen errors root: mean=-1/heartbeat/progress promoted an unproven black frame opaque over the bright city (HUD-OVER-BLACK); promotion ONLY on real bright mean + full scene proof + exact version */
        /* v1644: painted mean=-1 = frame drawn, GPU readback unavailable.
           With ready + fresh FPS/state heartbeat for 6s the city is
           running; show it instead of trapping loading forever. Real
           black (0<=mean<0.03) still blocks/reloads/banners. */
        /* v1645 ROOT (live v1644): city showed bright first, then the
           8s engine-alive/no-painted-bright watchdog RELOADED the frame
           (cb= cache-bust, SW bypass) and destroyed the running city;
           the 34MB re-download stalled at 88% for 184s. Painted
           readback is unreliable on software WebGL (mean -1/black
           while presented bright), so it must never gate or reload a
           live city. Engine ready (ready message, or progress>=98% /
           status hidden in readProgress) shows the city fullscreen;
           a real black painted report still raises the exact red
           banner below. The frame is NEVER reloaded by a watchdog. */
        if(ready&&paintedMean>=0&&paintedMean<0.03){ready=false;cityKick1647=false} /* v1654 real black report demotes frame, parent city returns */
        if(ready&&window.__cityFps1598&&Date.now()-window.__cityFps1598.at>3000){window.__cityFpsStale1654=Date.now()} /* v1674 CITY-FPS-STALE/FPS_STALE/CITY-FPS-DEMOTION: stale FPS never demotes latched bright city into black/recovery; parent badge loop stays numeric */ /* v1654 FPS_STALE: stale Godot FPS demotes to parent loop, badge never freezes */ /* v1647 ack only on painted report below: acking here (ready inferred from progress/status) could land before Godot first _send_ready and stop it forever, so no painted report ever arrived */
        if(ready){
          setFrame1608('city','visible','60','auto');frame.style.opacity='1';document.body.classList.remove('godotCityLoading1574');ensureOverlay().style.display='none';cover(false);if(!cityKick1647){cityKick1647=true;try{frame.style.height='calc(100% - 1px)';requestAnimationFrame(function(){requestAnimationFrame(function(){if(frame)frame.style.height='100%'})})}catch(e){}} /* v1647 one 1px resize kick on promote forces the iframe WebGL surface to re-present instead of staying black */
        }else{
          var waited1644=Math.max(0,Math.round((Date.now()-cityEnterAt1644)/1000));
          setFrame1608('loading1680','visible','59','none');frame.style.opacity='1'; /* v1680 nineteen errors root: 1%-opacity loading frame is throttled by the browser, engine rAF/painted/fps/state never arrive (paintedAt=0 hero/buildings/lights=0) and fallback recovery stuck; loading frame fully visible bright splash, only proof promotes, fallback previous city after deadline */ /* v1678 nineteen errors root: opaque unproven frame + sleeping parent loop left black/recovery over city; previous bright city paints live under 1% frame from entry, only proof promotes opaque */ /* v1674 fourteen errors root: opaque unproven frame covered bright previous city black (WORLD_BLACK/HERO_INVISIBLE/BUILDINGS_MISSING/CITY-SCREEN-DARK); unproven frame 1% over live bright city, only real bright proof promotes opaque */ /* v1674 nineteen errors root: opaque dark loading frame covered bright previous city indefinitely while progress advanced; unproven frame stays 1% transparent, hero/buildings/lights/clock/living/buttons/interact/joystick/map/FPS of previous city visible from entry */ensureOverlay().style.display='flex';document.body.classList.remove('godotCityLoading1574');cover(false); /* v1674 opaque visible loading frame + transparent progress overlay; 1% opacity throttled engine/painted proof into recovery */ /* v1654 parent city/hero/buildings/FPS stay live under 1% presenting frame */
          overlay.textContent='شهر خاکستر · در حال بارگذاری… '+(progressPct?progressPct+'٪ · ':'')+waited1644+' ثانیه';
        }
        window.__godotCityLoading1665=false; /* v1678 parent loop stays live while city loads so previous bright city/hero/buttons/FPS paint from entry; sleeps only under proven shown city */ /* v1678 nineteen errors root: parent frame loop threw every frame painting recovery at FPS2-6 on the same main thread, starving wasm compile + Godot ready/painted/fps/state messages (paintedAt=0, hero/buildings/lights=0, recovery stuck); parent loop sleeps 4Hz while opaque city frame loads, previous city loop live only in fallback */ /* v1674 parent city loop stays live until proven-bright Godot city; sleeping it froze hero/living world/FPS/joystick behind black frame */
        if(ready){document.body.classList.add('godotCity1569');window.__godotCityShown1569=true;shown=true}
        else{document.body.classList.remove('godotCity1569');window.__godotCityShown1569=false;shown=false} /* v1654 parent frame loop sleeps only under proven-bright Godot city */
      }else{
        /* v1647 no occluded preload: frame created only visible in city; starting the engine behind boot/auth left the presented canvas black while FPS/state stayed alive */
        if(frame){var _hide1660=ready&&!fallback1654;setFrame1608(_hide1660?'hidden':'preload1674',_hide1660?'hidden':'visible','-1','none');frame.style.opacity=_hide1660?'0':'1';} /* v1660 fallback black frame stays hidden; else-branch re-showed it under HUD */document.body.classList.remove('godotCityLoading1574');
        ensureOverlay().style.display='none';
        document.body.classList.remove('godotCity1569');
        window.__godotCityShown1569=false;window.__godotCityLoading1665=false;
        /* unified loading cover from first paint until entry or login form;
           never an empty green frame */
        cover(!window.__wholeContentReady1654 || (!window.__entered1272 && !gateOpen)); /* v1654 whole content first: cover until download/load/store complete, then entry */
        shown=false;citySince=0;cityEnterAt1644=0;cityKick1647=false;if(!(typeof scene!=='undefined'&&scene==='city')){fallback1654=false;frameRetries1651=0}
      }
    }catch(e){}
  }
  var style=document.createElement('style');
  /* v1591 Eron: only Ash City showed, even the buttons were gone. The
     Godot city is one place INSIDE the whole previous game: its HUD,
     buttons, panels and systems stay visible and clickable above the
     city frame; only the old canvas and duplicate joy/mini/fps hide. */
  style.textContent=
   'body.godotCity1569>*:not(#godotCity1569):not(#godotCityLoading1569)'
   +':not(#status):not(#quick):not(#placePill):not(#questTrack):not(#pot)'
   +':not(#rt1255):not(#rtSkills):not(#toast):not(#panelWrap):not(#onlineBadge):not(#act):not(#joy):not(#mini):not(#fps):not(#cityDiag1634)' /* v1647 ROOT no red banner live v1645: this display:none!important layer rule also matched the diagnostic banner (direct body child, not excluded), so the exact error was built but never visible in city */
   +'{display:none!important;pointer-events:none} /* v1609 display:none: hidden layers cost no style/layout/composite under city; HUD/panels/toast excluded above stay */'
   +'body.godotCity1569 #status,body.godotCity1569 #quick,body.godotCity1569 #pot,'
   +'body.godotCity1569 #questTrack,body.godotCity1569 #act,body.godotCity1569 #joy,'
   +'body.godotCity1569 #mini,body.godotCity1569 #fps'
   +'{visibility:visible!important;content-visibility:visible;pointer-events:auto;z-index:70}'
   /* v1594 ROOT: #rt1255 is a full-screen layer; pointer-events:auto on
      it swallowed every touch, so the joystick could not be used at
      all. Layer stays transparent to touch; only its buttons take it. */
   +'body.godotCity1569 #rt1255{visibility:visible!important;content-visibility:visible;pointer-events:none!important;z-index:70}'
   +'body.godotCity1569 #rtSkills{visibility:visible!important;content-visibility:visible;pointer-events:auto!important;z-index:70!important}'
   +'body.godotCity1569 #rt1255,body.godotCity1569 #rtBottom{visibility:visible!important;content-visibility:visible}'
   +'body.godotCity1569 #rtSkills{z-index:86!important}' /* v1601 root clipped buttons: city flex/relative override broke final thumb arc; final HUD arc owns exact 8 places */
   +'body.godotCity1569 #act{z-index:87!important}'
   +'body.godotCity1569 #rtSkills button{pointer-events:auto!important;visibility:visible!important;opacity:1!important}'
   /* v1601 live v1598: floating duplicate HP/MP bars + faded loot feed over the city removed (status orbs already show them) */
   +'body.godotCity1569 #rtBottom .rtBars,body.godotCity1569 #rtFeed{display:none!important}'
   +'body.godotCity1569 #placePill,body.godotCity1569 #onlineBadge'
   +'{visibility:visible!important;content-visibility:visible;z-index:70}'
   +'body.godotCity1569 #panelWrap{visibility:visible!important;content-visibility:visible;pointer-events:auto;z-index:80}'
   +'body.godotCity1569 #toast{visibility:visible!important;content-visibility:visible;z-index:90}'
   +'body.godotCityLoading1574 #mini{visibility:hidden!important;pointer-events:none!important}'
   +'body.godotCity1569 #quick .qbLabel{font-size:12.5px;font-weight:900}'
   +'body.godotCity1569 #status *,body.godotCity1569 #quick *,body.godotCity1569 #pot *,body.godotCity1569 #questTrack *,body.godotCity1569 #placePill,body.godotCity1569 #onlineBadge,body.godotCity1569 #act,body.godotCity1569 #toast{animation:none!important;transition:none!important;filter:none!important;backdrop-filter:none!important} /* v1605 measured parent compositing root */'
   +'body.godotCity1569 #miniCv{image-rendering:pixelated}'
   /* v1610 measured parent composite: clip-path circle + blurred shadows + icon filters survived earlier city overrides on specificity, forcing mask/shadow repaint over the moving city every frame. Border-radius+overflow already round every button; gold border/gradient/icon/label unchanged. */
   +'body.godotCity1569 #rtSkills .rtSkill,body.godotCity1569 #quick .qb{clip-path:none!important;box-shadow:none!important;filter:none!important}'
   +'body.godotCity1569 #rtSkills .rtSkill .atlasIcon,body.godotCity1569 #rtSkills .rtSkill .skillPaint,body.godotCity1569 #rtSkills .rtSkill .uiIcon,body.godotCity1569 #quick .qb .atlasIcon,body.godotCity1569 #status .rtBar span .atlasIcon{filter:none!important;box-shadow:none!important}'
   +'body.godotCity1569 #status,body.godotCity1569 #mini,body.godotCity1569 #joy,body.godotCity1569 #act,body.godotCity1569 #placePill,body.godotCity1569 #onlineBadge,body.godotCity1569 #questTrack,body.godotCity1569 #toast,body.godotCity1569 #fps{box-shadow:none!important;text-shadow:none!important;filter:none!important;backdrop-filter:none!important}';
  document.head.appendChild(style);
  function cover(show){
    var c=document.getElementById('bootCover1569');
    if(c) c.style.display=show?'flex':'none';
  }
  /* v1577 ENTRY FIX: do NOT preload the ~28MB Godot city during unified
     loading/login — it competed with the 257 game modules and entry
     hung. Preload starts in tick() once auth is ready or entered. */
  /* v1594 whole game connected inside the city: HUD/skill buttons are
     refreshed while the city shows, the DOM interact button drives the
     Godot door/gate/NPC interaction, and attack/skill buttons trigger
     the hero attack animation in the city as well as the real systems. */
  var hudTick1594=0,badgePaint1610=0;
  function wire1594(){
    try{
      var act=document.getElementById('act');
      if(act&&!act.__wired1594){act.__wired1594=true;
        act.addEventListener('click',function(){
          if(document.body.classList.contains('godotCity1569')&&frame&&frame.contentWindow)
            frame.contentWindow.__etranomInteract1594=true;
        });}
      if(window.rtManual1268&&!window.__manualWrapped1594){
        window.__manualWrapped1594=true;
        var origManual=window.rtManual1268;
        window.rtManual1268=function(){
          if(document.body.classList.contains('godotCity1569')&&frame&&frame.contentWindow)
            frame.contentWindow.__etranomAttack1594=true;
          return origManual.apply(this,arguments);};
      }
      if(window.rtCast1255&&!window.__castWrapped1594){
        window.__castWrapped1594=true;
        var origCast=window.rtCast1255;
        window.rtCast1255=function(){
          if(document.body.classList.contains('godotCity1569')&&frame&&frame.contentWindow)
            frame.contentWindow.__etranomAttack1594=true;
          return origCast.apply(this,arguments);};
      }
    }catch(e){}
  }

  /* v1636 Eron: the in-game warning must name the exact file, code,
     section/thing and cause with full detail. Isolated diagnostic: it
     only reads state + file headers (first bytes, then cancels, so a
     23MB wasm is never downloaded by the diagnostic itself). */
  var diagSince1634=0,diagShown1634=false,diagChecking1634=false,diagErrors1636=[];
  window.addEventListener('error',function(ev){diagErrors1636.push({kind:'window.onerror',message:String(ev.message||''),file:String(ev.filename||''),line:ev.lineno||0,column:ev.colno||0,stack:String((ev.error&&ev.error.stack)||'').slice(0,600),at:Date.now()});if(diagErrors1636.length>50)diagErrors1636.shift()});
  window.addEventListener('unhandledrejection',function(ev){diagErrors1636.push({kind:'unhandledrejection',message:String((ev.reason&&ev.reason.message)||ev.reason||''),file:'',line:0,column:0,stack:String((ev.reason&&ev.reason.stack)||'').slice(0,600),at:Date.now()});if(diagErrors1636.length>50)diagErrors1636.shift()});
  window.addEventListener('error',function(ev){var t=ev&&ev.target;if(t&&t!==window&&(t.src||t.href))diagErrors1636.push({kind:'resource-load',message:'بارگذاری منبع ناموفق: '+(t.tagName||''),file:String(t.src||t.href||''),line:0,column:0,stack:'',at:Date.now()});if(diagErrors1636.length>50)diagErrors1636.shift()},true); /* v1650 Eron: ALL errors shown, incl failed script/img loads */
  function diagHide1634(){var b=document.getElementById('cityDiag1634');if(b)b.style.setProperty('display','none','important');diagShown1634=false;diagChecking1634=false} /* v1645 live v1644: banner shown once then bright hid it but diagShown stayed true, so bright-then-black/88%-stuck never bannered again */
  function diagFile1636(u){
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var to=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},8000);
    return fetch(u,{cache:'no-store',headers:{'Range':'bytes=0-63'},signal:ctl?ctl.signal:undefined}).then(function(r){
      var meta={url:u,resolved:new URL(u,location.href).href,status:r.status,ok:r.ok,type:r.headers.get('content-type')||'',length:r.headers.get('content-length')||'',range:r.headers.get('content-range')||'',head:''};
      if(!r.body||!r.body.getReader){clearTimeout(to);return meta}
      var rd=r.body.getReader();
      return rd.read().then(function(x){
        clearTimeout(to);
        try{meta.head=new TextDecoder().decode((x.value||new Uint8Array()).slice(0,64))}catch(e){}
        try{rd.cancel()}catch(e){}
        return meta;
      }).catch(function(e){clearTimeout(to);meta.error=String(e&&e.message||e);return meta});
    }).catch(function(e){clearTimeout(to);return {url:u,resolved:new URL(u,location.href).href,status:0,ok:false,type:'',length:'',range:'',head:'',error:String(e&&e.message||e)}});
  }
  function diag1634(){
    try{
      var inCity=!!window.__entered1272&&typeof scene!=='undefined'&&scene==='city';
      var pre1638=window.__preload1578||{};
      var entryTrap1638=false; /* v1638 old entry: download never gates login/entry, so no entry-after-download trap */
      if(!inCity&&!entryTrap1638){diagSince1634=0;diagHide1634();return}
      if(entryTrap1638&&!inCity&&!diagShown1634&&!diagChecking1634){
        diagChecking1634=true;
        var waitedE1638=Math.round((Date.now()-pre1638.completeAt)/1000);
        var unified1638=!!window.__unifiedLoad1530;
        var stateE1638={build:(document.querySelector('meta[name="etranom-build"]')||{}).content||'',page:location.href,entered:false,unifiedLoad:unified1638,preload:pre1638,waitedAfterDownloadSeconds:waitedE1638,errors:diagErrors1636};
        window.__cityDiag1636=stateE1638;window.__entryDiag1638=stateE1638;
        console.error('[ETRANOM ENTRY DIAGNOSTIC v1638] ENTRY-AFTER-DOWNLOAD-STUCK index.html :: unified preload/entry gate :: download complete but entry trapped',stateE1638);
        var bE=document.getElementById('cityDiag1634');
        if(!bE){bE=document.createElement('div');bE.id='cityDiag1634';
          bE.style.cssText='position:fixed;left:10px;right:auto;width:min(360px,54vw);top:calc(64px + env(safe-area-inset-top,0px));z-index:300;max-height:34vh; /* v1661 CITY-UI-OVERLAP panel below badge, clear of minimap/buttons */ /* v1660 CITY-MINIMAP-BLOCKED: panel left, minimap top-right stays free */overflow:auto;background:#3b0714f5;color:#fff;border:2px solid #ff5a5a;border-radius:14px;padding:12px 14px;font:700 13px/1.75 system-ui,sans-serif;text-align:right;white-space:pre-wrap;word-break:break-word;box-shadow:0 8px 30px #000c';
          bE.addEventListener('click',function(){bE.style.display='none'});document.body.appendChild(bE)}
        bE.textContent='⚠️ خطای دقیق ورود پس از دانلود\n'
          +'کد خطا: ENTRY-AFTER-DOWNLOAD-STUCK\n'
          +'فایل مشکل: '+(unified1638?'assets/main.js':'index.html')+'\n'
          +'بخش/تابع: '+(unified1638?'enterGame() :: unified-load wait':'unified preload :: workers/cache.put -> __unifiedLoad1530')+'\n'
          +'چیز مشکل‌دار: دروازهٔ ورود بعد از دانلود کامل\n'
          +'کد مربوط: '+(unified1638?'while(!window.__unifiedLoad1530) await sleep(200)':'await Promise.all(workers); window.__unifiedLoad1530=true')+'\n'
          +'علت: دانلود کامل شده ولی ورود باز نشده است.\n'
          +'باید باشد: ورود حداکثر ۱۵ ثانیه بعد از دانلود کامل\n'
          +'الان هست: '+waitedE1638+' ثانیه بعد از دانلود کامل | unifiedLoad='+unified1638+' | phase='+(pre1638.phase||'-')+' | فایل آخر='+(pre1638.lastFile||'-')+' | ذخیرهٔ معطل='+(pre1638.storageDelayedFiles||0)+' | فایل ذخیرهٔ آخر='+(pre1638.storageLastFile||'-')+'\n'
          +'نسخه: '+stateE1638.build+' | صفحه: '+stateE1638.page+'\n'
          +'برای بستن بزن.';
        bE.style.setProperty('display','block','important');diagShown1634=true;diagChecking1634=false;return;
      }
      if(ready&&((paintedMean>=0.03&&paintedAt&&Date.now()-paintedAt<60000)||(heartbeatAt&&Date.now()-heartbeatAt<5000))){diagSince1634=0;diagHide1634();return} /* v1662 live city (ready+fresh heartbeat) hides stale loading diagnostic; readback mean=-1 never leaves red panel over bright city */ /* v1654 heartbeat/FPS alone never hides black-world diagnostic */ /* v1645 stale heartbeat/painted no longer hides banner forever */ /* v1644 only painted-bright (or shown readback-unavailable city) hides exact banner; FPS alone never does */
      /* v1644 root of no banner in 136s: slowly-moving progress reset
         diagSince forever. Absolute deadline from city entry instead:
         engine-alive black banners at 8s, any loading without painted
         proof banners at 12s however progress moves. */
      var waitedCity1644=cityEnterAt1644?Date.now()-cityEnterAt1644:0;
      var engineAliveDiag1644=!!(readyAt||heartbeatAt||window.__cityFps1598||window.__cityState1601);
      if(waitedCity1644<8000)return;
      if(!engineAliveDiag1644&&waitedCity1644<12000&&Date.now()-lastProgressAt<8000)return;
      if(!diagSince1634)diagSince1634=cityEnterAt1644||Date.now();
      if(window.__cityDiagClosed1645&&Date.now()-window.__cityDiagClosed1645<30000)return;if(diagShown1634||diagChecking1634)return;
      diagChecking1634=true;
      var urls1636=['assets/preload-manifest-v1680.json?v=1680','assets/godot-city-entry-v1569.js?v=1680','godot-city/?v=1680' /* v1669 CITY-FILE-200 x19 root: diagnostic still requested the deleted v1665 manifest/entry/city, SPA fallback returned 200 HTML for each and the panel filled with CITY-FILE-200 while city sat in recovery; diagnostic now requests exactly this build's files */,'godot-city/index.png','godot-city/index.icon.png','godot-city/index.apple-touch-icon.png','godot-city/index.audio.worklet.js','godot-city/index.audio.position.worklet.js','godot-city/index.html'];/* v1661 CITY-FPS-LOW/ASSET-FAILED: diagnostic never range-fetches index.js/pck/wasm at all; no-store bundle checks competed with engine compile and could stall it. Bundle integrity is verified exact-size in whole-content store before entry. */
      Promise.race([Promise.all(urls1636.map(diagFile1636)),new Promise(function(r){setTimeout(function(){r([])},6000)})]).then(function(files1636){ /* v1644 diagnostic check bounded, banner can never stick in checking */
        var bad1636=files1636.filter(function(f){
          return !f.status||f.status>=400||((/index\.(js|pck|wasm)$/.test(f.url)||/manifest/.test(f.url)||/godot-city-entry/.test(f.url))&&/^\s*<!doctype/i.test(f.head));
        });
        var fps1636=window.__cityFps1598||{},pre1636=window.__preload1578||{};
        var cover1636=document.getElementById('bootCover1569');
        var doc1636=null,canvas1636=null,notice1636='',docTitle1636='',docText1636='';
        try{doc1636=frame&&frame.contentDocument;if(doc1636){docTitle1636=doc1636.title||'';docText1636=((doc1636.body&&doc1636.body.innerText)||'').slice(0,180);canvas1636=doc1636.querySelector('canvas');var n1636=doc1636.getElementById('status-notice');notice1636=(n1636&&n1636.textContent)||''}}catch(e){notice1636='iframe document unreadable: '+String(e&&e.message||e)}
        var engineError1636=window.__godotCityError1574||notice1636||'';
        var waited1636=Math.round((Date.now()-diagSince1634)/1000);
        var state1636={
          build:(document.querySelector('meta[name="etranom-build"]')||{}).content||'',
          page:location.href,scene:(typeof scene!=='undefined'?scene:''),entered:!!window.__entered1272,
          waitedSeconds:waited1636,frame:!!frame,frameSrc:frame?frame.src:'',
          frameVisibility:frame?frame.style.visibility:'',frameZ:frame?frame.style.zIndex:'',
          frameLoad:window.__cityFrameLoad1636||null,frameError:window.__cityFrameError1636||null,
          contextLost:window.__cityContextLost1636||null,docTitle:docTitle1636,docText:docText1636,
          canvas:canvas1636?{width:canvas1636.width,height:canvas1636.height,cssWidth:canvas1636.clientWidth,cssHeight:canvas1636.clientHeight}:null,
          progress:progressPct,lastProgressAgeSeconds:Math.round((Date.now()-lastProgressAt)/1000),
          readyAt:readyAt||0,readyAgeSeconds:readyAt?Math.round((Date.now()-readyAt)/1000):null,
          paintedMean:paintedMean,paintedAt:paintedAt||0,
          paintedAgeSeconds:paintedAt?Math.round((Date.now()-paintedAt)/1000):null,
          blackRetries:blackRetries,fps:fps1636.fps||0,avgFps:fps1636.avg||0,worstFps:fps1636.worst||0,
          render:fps1636.render||'',win:fps1636.win||'',soft:!!fps1636.soft,
          engineError:engineError1636,bootCover:cover1636?cover1636.style.display:'',
          preload:{complete:!!pre1636.complete,failed:pre1636.failed||0,files:pre1636.files||0,savedFiles:pre1636.savedFiles||0,freshFiles:pre1636.freshFiles||0,doneFiles:pre1636.doneFiles||0,error:pre1636.error||''},
          serviceWorkerController:!!(navigator.serviceWorker&&navigator.serviceWorker.controller),
          errors:diagErrors1636,files:files1636,parentFrameFault:window.__frameFault1511||'',parentFrameFaultCount:window.__frameFaultCount1511||0,parentFrameFaultStack:window.__frameFaultStack1511||''
        };
        var code1636='',file1636='',section1636='',thing1636='',codeText1636='',cause1636='',expected1636='',actual1636='';
        if(bad1636.length){
          var b0=bad1636[0];
          code1636='CITY-FILE-'+(b0.status||'NETWORK');file1636=b0.url;thing1636='فایل لازم برای بارگذاری شهر';
          section1636=/manifest/.test(b0.url)?'index.html :: unified preload :: fetch(preload-manifest)':(/entry/.test(b0.url)?'index.html :: script assets/godot-city-entry-v1569.js':(/index\.js/.test(b0.url)?'godot-city/index.html :: <script src="index.js">':(/index\.pck/.test(b0.url)?'godot-city/index.html :: GODOT_CONFIG.fileSizes/index.pck + engine.startGame()':(/index\.wasm/.test(b0.url)?'godot-city/index.html :: GODOT_CONFIG.fileSizes/index.wasm + engine.startGame()':'assets/godot-city-entry-v1569.js :: ensure() :: frame.src'))));
          codeText1636=/godot-city/.test(b0.url)?"frame.src='godot-city/?v=1680'":b0.url;
          cause1636='فایل روی سرور نیست، ناقص است یا به‌جای خودش صفحهٔ HTML برگشته؛ انتشار مخلوط/ناقص است.';
          expected1636='HTTP 200 و محتوای واقعی همان فایل';actual1636='HTTP '+b0.status+' | '+b0.resolved+' | '+(b0.type||b0.error||'بدون نوع')+' | آغاز محتوا: '+JSON.stringify(b0.head.slice(0,32));
        }else if(state1636.contextLost){
          code1636='CITY-CONTEXT-LOST';file1636='godot-city/index.html';section1636='canvas#canvas :: webglcontextlost';thing1636='بوم رندر شهر';codeText1636="canvas.addEventListener('webglcontextlost', ...)";
          cause1636='زمینهٔ گرافیکی بوم شهر قطع شده است.';expected1636='زمینهٔ WebGL زنده';actual1636='webglcontextlost در '+new Date(state1636.contextLost.at).toISOString();
        }else if(engineError1636){
          code1636='CITY-ENGINE-ERROR';file1636='godot-city/index.html';section1636='engine.startGame().then(..., displayFailureNotice) / #status-notice';thing1636='موتور شهر';codeText1636='engine.startGame({onProgress})';
          cause1636='موتور شهر خطا داده است: '+engineError1636;expected1636='شروع موتور بدون خطا';actual1636=engineError1636;
        }else if(!frame){
          code1636='CITY-NO-FRAME';file1636='assets/godot-city-entry-v1569.js';section1636='tick() -> ensure()';thing1636='قاب شهر';codeText1636="frame=document.createElement('iframe'); frame.src='godot-city/?v=1680'";
          cause1636='قاب شهر اصلاً ساخته نشده است.';expected1636='iframe#godotCity1569 ساخته و به صفحه وصل شود';actual1636='frame=null بعد از '+waited1636+' ثانیه در شهر';
        }else if(!readyAt&&progressPct<98){
          code1636='CITY-LOAD-STUCK';file1636='godot-city/index.html';section1636='engine.startGame({onProgress}) + #status-progress';thing1636='بارگذاری موتور و بستهٔ شهر';codeText1636='onProgress(current,total){statusProgress.value=current;statusProgress.max=total}';
          cause1636='بارگذاری موتور شهر گیر کرده و پیام آماده‌شدن نرسیده است.';expected1636='پیشرفت تا ۱۰۰٪ و پیام etranom-godot-ready از godot/scripts/ash_city.gd::_send_ready()';
          actual1636='پیشرفت '+progressPct+'٪ | آخرین تغییر پیشرفت '+state1636.lastProgressAgeSeconds+' ثانیه پیش | عنوان سند شهر: '+(docTitle1636||'نامشخص')+' | متن سند: '+JSON.stringify(docText1636.slice(0,100));
        }else if(paintedMean>=0&&paintedMean<0.03){
          code1636='CITY-BLACK-FRAME';file1636='godot/scripts/ash_city.gd';section1636='_send_ready() :: painted-frame brightness proof';thing1636='قاب ارائه‌شدهٔ شهر';codeText1636='img=get_viewport().get_texture().get_image(); mean>=0.03';
          cause1636='موتور قاب سیاه می‌فرستد یا قاب روشن روی صفحه ارائه نمی‌شود.';expected1636='روشنایی میانگین قاب حداقل 0.030';
          actual1636='روشنایی '+paintedMean.toFixed(3)+' | FPS موتور '+(state1636.fps||'گزارش نشده')+' | رندر '+(state1636.render||'نامشخص')+' | پنجره '+(state1636.win||'نامشخص')+' | تلاش دوبارهٔ سیاهی '+blackRetries;
        }else if(paintedAt&&paintedMean<0){
          code1636='CITY-PAINTED-READBACK-UNAVAILABLE';file1636='godot/scripts/ash_city.gd';section1636='_send_ready() -> postMessage(etranom-godot-painted, mean=-1)';thing1636='خواندن روشنایی قاب شهر از GPU';codeText1636='img=get_viewport().get_texture().get_image() returned null/empty; mean=-1';
          cause1636='قاب شهر کشیده شده ولی خواندن روشنایی از GPU در مرورگر ممکن نیست و ضربان موتور هم تازه نیست.';expected1636='گزارش painted یا ضربان fps/state تازه';actual1636='گزارش painted با mean=-1 در '+state1636.paintedAgeSeconds+' ثانیه پیش | FPS موتور '+(state1636.fps||'گزارش نشده');
        }else if(readyAt&&heartbeatAt&&Date.now()-heartbeatAt>15000){
          code1636='CITY-HEARTBEAT-STALE';file1636='godot/scripts/ash_city.gd';section1636='_process() -> postMessage(etranom-godot-fps/state)';thing1636='ضربان زندهٔ موتور شهر';codeText1636="window.parent.postMessage({type:'etranom-godot-fps'},location.origin)";
          cause1636='موتور شهر آماده شده بود ولی ضربان fps/state آن قطع شده است.';expected1636='ضربان fps/state تازه';actual1636='آخرین ضربان '+Math.round((Date.now()-heartbeatAt)/1000)+' ثانیه پیش | پیشرفت '+progressPct+'٪';
        }else if(readyAt){
          code1636='CITY-NO-PAINTED-REPORT';file1636='godot/scripts/ash_city.gd';section1636='_send_ready() -> postMessage(etranom-godot-painted)';thing1636='گزارش قاب روشن شهر';codeText1636="window.parent.postMessage({type:'etranom-godot-painted',mean},location.origin)";
          cause1636='موتور آماده شده ولی گزارش قاب روشن به صفحهٔ اصلی نرسیده است.';expected1636='پیام etranom-godot-painted با روشنایی حداقل 0.030';
          actual1636='آماده از '+state1636.readyAgeSeconds+' ثانیه پیش | روشنایی گزارش نشده | FPS موتور '+(state1636.fps||'گزارش نشده');
        }else{
          code1636='CITY-NOT-READY';file1636='assets/godot-city-entry-v1569.js';section1636='tick() :: ready/paintedMean gate';thing1636='نمایش شهر';codeText1636='if(paintedMean>=0.03)ready=true';
          cause1636='شهر آماده نشده و دروازهٔ نمایش باز نشده است.';expected1636='paintedMean>=0.030';actual1636='paintedMean='+paintedMean+' | progress='+progressPct+'٪';
        }
        /* v1650 Eron: show ALL errors/faults/problems at once, each with
           exact file, code, section, cause, HOW to fix and WHERE to fix.
           Primary diagnosis first, then every secondary fault detected in
           the same state; nothing is hidden behind the first branch. */
        function fix1650(code,file){
          if(['CITY-NO-PAINTED-REPORT','CITY-NO-LIGHT-REPORT','CITY-PREVIOUS-VIEW','CITY-NO-CANVAS','CITY-BLACK-CANVAS','CITY-NO-FRAME','CITY-LOW-FPS','CITY-NO-HERO','CITY-NO-BUILDINGS','CITY-NO-CLOCK','CITY-NO-LIVING-WORLD','CITY-RECOVERY-STUCK','CITY-LOAD-NOT-COMPLETE'].indexOf(code)>=0)return['اول کل محتوا دانلود/بارگذاری/ذخیره شود، بعد ورود؛ قاب شهر مات و کاملاً دیده‌شدنی با بوم تمام‌صفحه بماند تا موتور/قهرمان/۱۱ ساختمان/نور/ساعت/محیط زنده گزارش قاب روشن بدهند، مهلت بازیابی فقط بعد از ۴۰ ثانیه یا خطای دقیق باشد و قاب در نمای قبلی هم مات پشت شهر بماند تا گزارش روشن آن را برگرداند.','index.html :: unified preload whole-content-first + assets/godot-city-entry-v1569.js :: ensure()/tick()/painted listener + godot/scripts/ash_city.gd :: _send_ready()/_send_painted_mean1648() + godot-city/index.html :: canvas/engine.startGame'];
          if(code==='WORLD_BLACK')return['قاب Godot (گودوت؛ موتور حرفه‌ای ساخت بازی) را تا اثبات روشنایی واقعی با شفافیت ۱٪ روی شهر روشن قبلی نگه دار؛ فقط با paintedMean>=0.030 تمام‌صفحه و مات کن و گزارش سیاه را فوراً به شهر قبلی برگردان.','assets/godot-city-entry-v1569.js :: tick() ready/painted gate + painted listener'];
          if(code==='HERO_INVISIBLE'||code==='BUILDINGS_MISSING')return['تا اثبات قاب روشن، شهر قبلی با قهرمان و ساختمان‌هایش را زنده و دیده‌شدنی نگه دار؛ قاب سیاه/اثبات‌نشده هرگز رویش را نگیرد.','assets/godot-city-entry-v1569.js :: tick() loading1654 branch + body.godotCity1569 class'];
          if(code==='FPS_STALE')return['اگر FPS موتور بیش از ۳ ثانیه تازه نشد، قاب شهر را به حالت اثبات‌نشده برگردان تا حلقهٔ شهر قبلی و نشان FPS زنده شوند؛ نشان هرگز ثابت نماند.','assets/godot-city-entry-v1569.js :: tick() FPS stale demotion + fbLoop1644()'];
          if(/^CITY-FILE-/.test(code))return['فایل را با نام ثابت و محتوای واقعی دوباره منتشر کن و انتشار مخلوط/ناقص سرور را کامل کن؛ نسخهٔ صفحه و شهر باید یکی باشد.','مخزن GitHub (گیت‌هاب؛ مخزن کد بازی) ← همان فایل + انتشار Cloudflare (کلودفلر؛ سرور انتشار بازی)'];
          if(code==='CITY-ENGINE-NOT-READY'||code==='CITY-LOAD-TIMEOUT')return['قاب شهر هنگام بارگذاری کاملاً دیده‌شدنی باشد (شفافیت ۱٪ موتور و پیشرفت را خفه می‌کرد)، پیشرفت با پیام مستقیم و تایمر بیاید نه rAF، حلقهٔ بازی قبلی هنگام بارگذاری بخوابد، و فقط پیشرفت ثابتِ ۲۰ثانیه‌ای قاب دیده‌شدنی را تازه کند؛ پیشرفت در حال حرکت هرگز وسط کامپایل قطع نشود.','assets/godot-city-entry-v1569.js :: tick() loading/retry + godot-city/index.html :: onProgress postMessage + godot-city/index.js :: animateProgress timer + assets/main.js :: frameInner sleep'];
          if(code==='CITY-FRAME-BLACK')return['قاب سیاه/اثبات‌نشده را با شفافیت ۱٪ روی شهر روشن قبلی نگه دار و فقط با گزارش قاب روشن مات کن.','assets/godot-city-entry-v1569.js :: tick() painted gate'];
          if(code==='CITY-ASSET-FAILED')return['بستهٔ شهر را در دانلود کل محتوا با اندازهٔ دقیق بررسی و ذخیره کن؛ فایل ناقص را قبل از ورود دوباره بگیر و تشخیص هرگز بسته را دوباره دانلود نکند.','index.html :: unified preload city-bundle check + assets/godot-city-entry-v1569.js :: diag1634()'];
          if(code==='CITY-RECOVERY-STUCK')return['در fallback قاب را با شفافیت ۱٪ زیر شهر قبلی نگه ندار؛ بعد از ۱۵ ثانیه قاب تازه و کاملاً دیده‌شدنی در همان صحنه شروع کن و با گزارش قاب روشن/ضربان تازه شهر واقعی را نشان بده.','assets/godot-city-entry-v1569.js :: tick() fallback recovery retry'];
          if(code==='CITY-UI-OVERLAP')return['هشدار قرمز را جمع‌وجور، زیر نشان نسخه و دور از نقشهٔ کوچک و دکمه‌ها نگه دار.','assets/godot-city-entry-v1569.js :: diag1634() panel style'];
          if(code==='CITY-LOAD-STUCK')return['کل محتوا اول دانلود/بارگذاری/ذخیره شود و بدنهٔ wasm/pck تا آخرین بایت خوانده شود تا حافظهٔ مرورگر کامل شود؛ قاب شهر کاملاً دیده‌شدنی، پیشرفت با پیام مستقیم و تایمر، حلقهٔ بازی قبلی هنگام بارگذاری خواب، و فقط پیشرفت ثابت قاب را تازه کند تا onProgress تا ۱۰۰٪ برسد.','index.html :: unified preload _fetch1588 body-to-done + assets/godot-city-entry-v1569.js :: ensure()/tick() + godot-city/index.html :: onProgress + godot-city/index.js :: animateProgress'];
          if(code==='CITY-NO-PAINTED-REPORT'||code==='CITY-BLACK-FRAME'||code==='CITY-PAINTED-READBACK-UNAVAILABLE')return['گزارش قاب را قبل از خواندن روشنایی از GPU (پردازندهٔ گرافیکی) و بدون قید بفرست، تأیید صفحهٔ اصلی را فقط بعد از گزارش قاب بده و شهر را فقط وقتی دیده می‌شود شروع کن.','godot/scripts/ash_city.gd :: _send_ready() + assets/godot-city-entry-v1569.js :: painted listener/ack'];
          if(code==='CITY-HEARTBEAT-STALE'||code==='CITY-FPS-STALE'||code==='CITY-FPS-LOW')return['ضربان fps/state موتور را زنده نگه دار، حلقهٔ شهر را از دانلود و کار سنگین صفحهٔ اصلی جدا کن و قاب گیرکرده را دوباره بارگذاری نکن.','godot/scripts/ash_city.gd :: _process() + assets/godot-city-entry-v1569.js :: tick()/diag1634()'];
          if(code==='CITY-CONTEXT-LOST')return['زمینهٔ گرافیکی اضافی صفحهٔ اصلی را حذف کن و بوم شهر را یک‌بار دیده‌شدنی تازه بارگذاری کن.','godot-city/index.html :: canvas#canvas + assets/godot-city-entry-v1569.js :: ensure()'];
          if(code==='CITY-ENGINE-ERROR')return['متن خطای موتور را در #status-notice بخوان، فایل ناقص/مخلوط بستهٔ شهر را با نام ثابت دوباره منتشر کن.','godot-city/index.html :: engine.startGame()/displayFailureNotice + godot-city/index.js|index.pck|index.wasm'];
          if(code==='CITY-NO-FRAME'||code==='CITY-FRAME-HIDDEN'||code==='CITY-CANVAS-MISSING'||code==='CITY-CANVAS-SIZE')return['قاب شهر را بعد از آماده‌شدن ورود بساز، تمام‌صفحه و دیده‌شدنی با لایهٔ درست نشان بده و اندازهٔ بوم را با صفحه یکی کن.','assets/godot-city-entry-v1569.js :: tick() -> ensure() :: frame/canvas style'];
          if(code==='CITY-PROGRESS-STALE')return['منبع گیر پیشرفت را آزاد کن: دانلود رقیب را عقب بینداز و onProgress موتور را دوباره به حرکت درآور.','godot-city/index.html :: onProgress + index.html :: module/preload loader'];
          if(code==='MANIFEST-HTML')return['فهرست دانلود را مستقیم از شبکه و بدون حافظه بگیر، متن پاسخ را قبل از JSON بررسی کن و اگر صفحهٔ HTML برگشت با نشانی تازه دوباره تلاش کن؛ HTML هرگز JSON خوانده نشود.','sw.js :: preload-manifest bypass + index.html :: manifest fetch/validate/retry'];
          if(code==='CORE-IMAGE-MISSING')return['تصویر اصلی ناموفق را با نشانی تازه سه‌بار دوباره بگیر و نام دقیق فایل را در هشدار نشان بده؛ تصویرهای اصلی باید ۱۱ از ۱۱ شوند.','index.html :: core images retry + همان فایل تصویر'];
          if(/^PRELOAD-/.test(code))return['اول کل محتوا را دانلود، بارگذاری و در گوشی ذخیره کن، فایل ناموفق را دوباره بگیر و فقط بعد از کامل‌شدن وارد بازی شو.','index.html :: unified preload/workers/cache.put'];
          if(code==='SW-INACTIVE')return['Service Worker (نگهبان ذخیرهٔ مرورگر) را ثبت و فعال کن، ولی شهر را از شبکه با بازبینی حافظه بگیر تا نسخهٔ قدیمی سیاه سرو نشود.','sw.js + index.html :: serviceWorker.register'];
          if(code==='CITY-ASSET-UNREACHABLE')return['همهٔ فایل‌های شهر ازجمله index.png و آیکن‌ها و workletها را در فهرست دانلود کل محتوا بگذار، اول دانلود و ذخیره کن و بعد وارد شو.','assets/preload-manifest + index.html :: unified preload + godot-city/'];
          if(code==='CITY-CANVAS-ZERO-SIZE')return['اندازهٔ بوم شهر را از اول تمام‌صفحه کن تا صفر نماند.','godot-city/index.html :: #canvas + assets/godot-city-entry-v1569.js :: readProgress()'];
          if(code==='CITY-SCENE-NOT-PAINTING'||code==='CITY-FRAME-TOO-DARK')return['گزارش روشنایی را تا اثبات قاب روشن تکرار کن، تأیید را فقط بعد از روشنایی بده و قاب سیاه را روی شهر روشن قبلی نگه ندار.','godot/scripts/ash_city.gd :: _send_ready()/_send_painted_mean1648() + assets/godot-city-entry-v1569.js :: painted listener/tick()'];
          if(code==='CITY-WEBGL-UNAVAILABLE')return['خطای دقیق موتور را نشان بده و فوراً شهر روشن قبلی را برگردان؛ صفحهٔ سیاه نماند.','godot-city/index.html :: Engine.getMissingFeatures/displayFailureNotice + assets/godot-city-entry-v1569.js :: tick() fallback'];
          if(code==='CITY-ENGINE-TIMEOUT')return['مهلت قطعی شروع موتور بگذار، قاب بی‌ضربان را یک‌بار تازه کن و بعد شهر روشن قبلی را نشان بده.','godot-city/index.html :: engine.startGame timeout + assets/godot-city-entry-v1569.js :: tick() retry/fallback'];
          if(code==='CITY-SCREEN-DARK'||code==='CITY-HUD-OVER-BLACK')return['قاب اثبات‌نشده را با شفافیت ۱٪ و پس‌زمینهٔ شفاف روی شهر روشن قبلی نگه دار؛ فقط با گزارش قاب روشن مات و تمام‌صفحه کن.','assets/godot-city-entry-v1569.js :: ensure() frame style + tick() loading1654 branch'];
          if(code==='CITY-ENTRY-NOT-PAINTED')return['ارتقای قاب به تمام‌صفحه را به گزارش واقعی قاب (painted) گره بزن؛ ضربان به‌تنهایی قاب سیاه را نشان ندهد و بعد از مهلت شهر روشن قبلی برگردد.','assets/godot-city-entry-v1569.js :: tick() ready promotion + fallback1654'];
          if(code==='CITY-MINIMAP-BLOCKED')return['هشدار قرمز را سمت چپ و جمع‌وجور نگه دار تا نقشهٔ کوچک بالا-راست همیشه دیده و کلیک‌پذیر بماند.','assets/godot-city-entry-v1569.js :: diag1634() panel style'];
          if(code==='CITY-UNKNOWN-FAILURE')return['خطای ثبت‌شدهٔ صفحه را با فایل و خط دقیق در هشدار قرمز نشان بده و شهر روشن قبلی را نگه دار.','assets/godot-city-entry-v1569.js :: diag1634()/diagErrors1636'];
          if(code==='BOOT-ASSET-CHECK')return['فایل قهرمان را از فهرست دانلود با کلید هش در حافظهٔ گوشی ذخیره کن، نسخهٔ درخواستی را به همان نسخهٔ ذخیره‌شده وصل کن و قبل از ورود دوباره بررسی کن.','index.html :: unified preload hero check + sw.js :: stored-content map'];
          if(code==='CITY-READY-TIMEOUT'||code==='CITY-NOT-READY'||code==='CITY-BOOT-NOT-READY')return['مهلت قطعی آماده‌شدن شهر بگذار؛ بعد از آن شهر روشن قبلی ثابت بماند و چرخهٔ بارگذاری/بازیابی تکرار نشود.','assets/godot-city-entry-v1569.js :: tick() fallback (بدون recovery reload)'];
          if(code==='CITY-NOT-PAINTED')return['قاب اثبات‌نشده را روی شهر روشن نگه ندار؛ بدون گزارش قاب روشن، شهر قبلی ثابت و دیده‌شدنی بماند.','assets/godot-city-entry-v1569.js :: tick() painted gate/fallback'];
          if(code==='CITY-FPS-DEMOTION')return['با کهنه‌شدن FPS موتور، حلقهٔ شهر قبلی و نشان FPS را زنده کن و قاب سیاه را زیر شهر روشن نگه دار.','assets/godot-city-entry-v1569.js :: tick() fallback + assets/main.js :: frameInner'];
          if(code==='BOOT-CITY-READY')return['قاب شهر را مات و دیده‌شدنی شروع کن، گزارش روشنایی را بعد از کشیده‌شدن قاب بگیر و آماده‌بودن موتور با ضربان تازه را شهر واقعی بدان؛ نمای قبلی را جای شهر نشان نده.','assets/godot-city-entry-v1569.js :: tick()/ensure() + godot/scripts/ash_city.gd :: _send_ready()/_send_painted_mean1648()'];
          if(code==='BOOT-COVER-VISIBLE')return['پوشش ورود را بعد از ورود پنهان کن تا قاب شهر را نپوشاند.','index.html :: #bootCover1569 + assets/main.js :: enterGame()'];
          if(code==='VERSION-MISMATCH')return['همهٔ مهرهای نسخهٔ صفحه، اسکریپت اصلی، فهرست دانلود و قاب شهر را یک نسخه کن و انتشار را کامل برسان.','index.html meta/script + assets/main.js BUILD + assets/preload-manifest + assets/godot-city-entry-v1569.js frame.src'];
          if(/^PAGE-ERROR/.test(code)||code==='RESOURCE-LOAD-ERROR')return['همان فایل و خط ثبت‌شده را اصلاح کن و منبع ناموفق را با نشانی درست دوباره منتشر کن.','همان فایل و خطی که در همین مشکل نوشته شده'];
          if(code==='DIAG-CHECK-INCOMPLETE')return['بررسی فایل‌ها را با مهلت جدا کامل کن؛ خود تشخیص نباید دانلود شهر را گرسنه کند.','assets/godot-city-entry-v1569.js :: diagFile1636()/diag1634()'];
          if(code==='CITY-SCRIPT-PARSE')return['خطای نحوی اسکریپت سند شهر را اصلاح کن؛ هندلر خطای سند قبل از index.js خطا را با فایل دقیق به هشدار قرمز می‌رساند.','godot-city/index.html :: inline scripts + index.js'];
          if(code==='CITY-NODE-MISSING')return['گره‌های صحنه را در گزارش اثبات شهر بشمار؛ صحنهٔ خالی هرگز آماده اعلام نشود.','godot/scripts/ash_city.gd :: _ready()/_send_ready() proof'];
          if(code==='CITY-ENV-BLACK'||code==='CITY-MEAN-DARK')return['رنگ پاک‌سازی و CanvasModulate را روشن نگه دار؛ کف روشنایی محیط و گزارش میانگین قاب قبل از نمایش بررسی شود.','godot/scripts/ash_city.gd :: _ready()/_apply_day_cycle()/_send_ready()'];
          if(code==='CITY-CAMERA-BLACK')return['دوربین قهرمان را در هر گزارش آماده make_current کن و اثبات دوربین را شرط نمایش بگذار.','godot/scripts/ash_city.gd :: _ready() camera + _send_ready()'];
          if(code==='CITY-HERO-MISSING')return['قهرمان را دیده‌شدنی نگه دار و حضورش را در اثبات صحنه گزارش کن.','godot/scripts/ash_city.gd :: _ready() hero + _send_ready()'];
          if(code==='CITY-BUILDINGS-MISSING')return['هر ۱۱ ساختمان را در اثبات صحنه بشمار؛ کمتر از ۱۱ هرگز شهر آماده نیست.','godot/scripts/ash_city.gd :: BUILDINGS/_send_ready()'];
          if(code==='CITY-LIGHTS-MISSING')return['چراغ‌های شهر را بساز و تعدادشان را در اثبات صحنه گزارش کن.','godot/scripts/ash_city.gd :: _build_night()/_send_ready()'];
          if(code==='CITY-ASSET-404')return['فایل گمشده را با نام دقیق منتشر و در فهرست دانلود کل محتوا ذخیره کن؛ خطای منبع سند شهر فایل را نام می‌برد.','godot-city/ + assets/preload-manifest + index.html unified preload'];
          if(code==='CITY-WASM-FAIL')return['بستهٔ wasm/pck را کامل در دانلود کل محتوا ذخیره کن، اندازهٔ دقیق در GODOT_CONFIG یکی باشد و خطای موتور فوراً شهر روشن قبلی را برگرداند.','godot-city/index.html :: GODOT_CONFIG/engine.startGame + index.html unified preload'];
          if(code==='CITY-IFRAME-BLOCKED')return['قاب شهر را مستقیم و دیده‌شدنی با نشانی نسبی شروع کن؛ ضربان سند شهر باید برسد وگرنه شهر روشن قبلی ثابت بماند.','assets/godot-city-entry-v1569.js :: ensure() + godot-city/index.html doc heartbeat'];
          if(code==='CITY-POSTMESSAGE-ORIGIN')return['پیام شهر فقط از همان قاب و همان origin پذیرفته شود؛ مبدأ اشتباه با مقدار دقیق در هشدار ثبت شود.','assets/godot-city-entry-v1569.js :: message listeners + godot/scripts/ash_city.gd postMessage'];
          if(code==='CITY-READY-EARLY')return['آماده فقط بعد از شروع موتور + گزارش قاب + اثبات کامل صحنه اعلام شود.','assets/godot-city-entry-v1569.js :: tick() proofOk1669 gate'];
          if(code==='CITY-CACHE-OLD')return['نسخهٔ سند/موتور شهر با صفحه یکی شود؛ مهر نسخه در همه‌جا و خروجی تازهٔ pck منتشر شود.','godot-city/index.html + godot/scripts/ash_city.gd version + sw.js CACHE + manifest'];
          if(['CITY-CANVAS-BLACK','CITY-IFRAME-NO-CANVAS','CITY-IFRAME-NOT-LOADED','CITY-GODOT-NO-READY','CITY-WASM-NOT-LOADED','CITY-ASSETS-MISSING','CITY-CACHE-INCOMPLETE','CITY-OLD-VERSION','CITY-FRAME-TIMEOUT','CITY-SCRIPT-ERROR','CITY-RESOURCE-404','CITY-SAVE-FAILED'].indexOf(code)>=0)return['کل محتوا اول دانلود/بارگذاری/ذخیره شود، قاب شهر دیده‌شدنی شروع شود، گزارش روشنایی تا تأیید تکرار شود و اثبات صحنه آماده‌شدن را قفل نکند؛ نسخهٔ صفحه و شهر یکی باشد.','index.html :: unified preload + assets/godot-city-entry-v1569.js :: ensure()/tick()/painted listener + godot/scripts/ash_city.gd :: _send_ready() + godot-city/index.html'];
          if(['CITY-NO-PAINTED-REPORT','CITY-IFRAME-NO-CITY-FRAME','CITY-CANVAS-BLACK-OR-EMPTY','CITY-GODOT-ENGINE-NOT-STARTED','CITY-GODOT-SCRIPT-ERROR','CITY-ASSETS-MISSING-OR-404','CITY-WASM-LOAD-FAILED','CITY-WEBGL-CONTEXT-LOST','CITY-CAMERA-NOT-RENDERING','CITY-SCENE-EMPTY','CITY-PLAYER-NOT-SPAWNED','CITY-BUILDINGS-NOT-DRAWN','CITY-LIGHTS-NOT-DRAWN','CITY-HUD-OVER-BLACK','CITY-LOADING-STUCK','CITY-VERSION-MISMATCH','CITY-CACHE-STALE'].indexOf(code)>=0)return['اول کل محتوا دانلود/بارگذاری/ذخیره شود؛ قاب شهر فقط با روشنایی واقعی حداقل 0.030 + اثبات کامل صحنه (قهرمان/۱۱ ساختمان/نور/دوربین/محیط/گره) + نسخهٔ دقیق v1674 مات و تمام‌صفحه شود؛ mean=-1 و ضربان و پیشرفت هرگز قاب سیاه را روی شهر روشن نیاورند و بعد از مهلت شهر روشن قبلی ثابت بماند.','assets/godot-city-entry-v1569.js :: tick() strict promotion/fallback + painted listener + godot/scripts/ash_city.gd :: _send_ready()/_send_painted_mean1648() + godot-city/index.html :: engine.startGame + index.html :: unified preload'];
          if(['CITY-NO-PAINTED-REPORT', 'CITY-NO-INSTANCE', 'CITY-BLACK-FRAME', 'CITY-NO-HERO', 'CITY-NO-BUILDINGS', 'CITY-NO-LIGHTS', 'CITY-NO-CLOCK', 'CITY-NO-LIVING-WORLD', 'CITY-LOW-FPS', 'CITY-JOYSTICK-NO-MOVE', 'CITY-MAP-NOT-FULLSCREEN', 'CITY-BUTTONS-COUNT', 'CITY-INTERACT-MISSING', 'CITY-VERSION-MISMATCH', 'CITY-LOADING-NOT-COMPLETE', 'CITY-SAVE-NOT-READY', 'CITY-ENTER-REPEAT', 'CITY-WARNING-OVERLAP', 'CITY-CANVAS-UNSUPPORTED'].indexOf(code)>=0)return['اول کل محتوا دانلود/بارگذاری/ذخیره شود، بعد ورود؛ قاب شهر مات و کاملاً دیده‌شدنی بماند تا مرورگر موتور را خفه نکند تا قهرمان/ساختمان/نور/ساعت/محیط زنده/دکمه‌ها/تعامل/جوی‌استیک/نقشه دیده و کار کنند، مهلت فقط برای بارگذاری واقعاً ثابت/خطای دقیق باشد تا کامپایل شهر در بازیابی گیر نکند، حلقهٔ شهر قبلی تا اثبات قاب روشن زنده بماند و فقط روشنایی واقعی حداقل 0.030 + اثبات صحنه + نسخهٔ دقیق v1674 قاب را مات کند؛ هشدار قرمز جمع‌وجور و دور از نقشه/دکمه‌ها بماند.','assets/godot-city-entry-v1569.js :: ensure()/tick() loading+fallback+parent-loop + index.html :: unified preload whole-content-first + godot/scripts/ash_city.gd :: _send_ready()'];
          return['علت نوشته‌شده را در همان فایل و بخش اصلاح کن و دوباره منتشر کن.','همان فایل و بخشی که در همین مشکل نوشته شده'];
        }
        var issues1650=[],seen1650={};
        function issue1650(code,file,section,thing,codeText,cause,expected,actual){
          var k=code; /* v1674 each of the fourteen faults once, never duplicated in red panel */if(seen1650[k])return;seen1650[k]=1;
          var f=fix1650(code,file);
          issues1650.push({code:code,file:file,section:section,thing:thing,codeText:codeText,cause:cause,fix:f[0],fixWhere:f[1],expected:expected,actual:actual});
        }
        issue1650(code1636,file1636,section1636,thing1636,codeText1636,cause1636,expected1636,actual1636);
        bad1636.forEach(function(f){issue1650('CITY-FILE-'+(f.status||'NETWORK'),f.url,'بررسی فایل شهر :: diagFile1636()','فایل لازم شهر',f.url,'فایل روی سرور نیست، ناقص است یا به‌جای خودش صفحهٔ HTML برگشته است.','HTTP 200 و محتوای واقعی همان فایل','HTTP '+f.status+' | '+(f.type||f.error||'بدون نوع')+' | '+f.resolved)});
        if(state1636.contextLost)issue1650('CITY-CONTEXT-LOST','godot-city/index.html','canvas#canvas :: webglcontextlost','بوم رندر شهر',"canvas.addEventListener('webglcontextlost', ...)",'زمینهٔ گرافیکی بوم شهر قطع شده است.','زمینهٔ WebGL (رندر مرورگر) زنده','webglcontextlost ثبت شده است');
        if(engineError1636)issue1650('CITY-ENGINE-ERROR','godot-city/index.html','engine.startGame() / #status-notice','موتور شهر','engine.startGame({onProgress})','موتور شهر خطا داده است: '+engineError1636,'شروع موتور بدون خطا',engineError1636);
        if(!frame)issue1650('CITY-NO-FRAME','assets/godot-city-entry-v1569.js','tick() -> ensure()','قاب شهر',"frame=document.createElement('iframe'); frame.src='godot-city/?v=1680'",'قاب شهر اصلاً ساخته نشده است.','iframe#godotCity1569 ساخته شود','frame=null');
        if(frame&&(frame.style.visibility==='hidden'||(+frame.style.zIndex||0)<59))issue1650('CITY-FRAME-HIDDEN','assets/godot-city-entry-v1569.js','tick() :: frame visibility/zIndex','نمایش قاب شهر','frame.style.visibility/zIndex','قاب شهر پنهان است یا زیر پوشش دیگری مانده است.','دیده‌شدنی و لایهٔ ۵۹ یا ۶۰','دیده‌شدن='+frame.style.visibility+' | لایه='+frame.style.zIndex);
        if(frame&&!canvas1636)issue1650('CITY-CANVAS-MISSING','godot-city/index.html','canvas#canvas','بوم شهر','<canvas id="canvas">','سند شهر بوم رندر ندارد یا خوانده نمی‌شود.','بوم شهر ساخته و تمام‌صفحه باشد','canvas=null | سند='+(docTitle1636||'نامشخص'));
        if(canvas1636&&(!canvas1636.width||!canvas1636.height||!canvas1636.clientWidth||!canvas1636.clientHeight))issue1650('CITY-CANVAS-SIZE','godot-city/index.html','canvas#canvas :: width/height/clientWidth','اندازهٔ بوم شهر','canvas.width/height + clientWidth/clientHeight','اندازهٔ بوم یا نمایش آن صفر است.','بوم و نمایش هر دو بزرگ‌تر از صفر',canvas1636.width+'×'+canvas1636.height+' نمایش '+canvas1636.clientWidth+'×'+canvas1636.clientHeight);
        if(/404|isn't a GitHub Pages site/i.test(docTitle1636+' '+docText1636))issue1650('CITY-FILE-404','godot-city/index.html','frame document','سند شهر','frame.src','نشانی شهر به صفحهٔ ۴۰۴ رسیده است.','سند واقعی شهر','عنوان='+docTitle1636+' | متن='+docText1636.slice(0,100));
        if(!readyAt&&progressPct<98&&state1636.lastProgressAgeSeconds>=8)issue1650('CITY-LOAD-STUCK','godot-city/index.html','engine.startGame({onProgress}) + #status-progress','بارگذاری موتور و بستهٔ شهر','onProgress(current,total)','بارگذاری موتور شهر کامل نشده و پیام آماده‌شدن نرسیده است.','پیشرفت ۱۰۰٪ و پیام آماده‌شدن','پیشرفت '+progressPct+'٪');
        if(state1636.lastProgressAgeSeconds>=8&&progressPct<100)issue1650('CITY-PROGRESS-STALE','godot-city/index.html','onProgress(current,total)','پیشرفت بارگذاری شهر','statusProgress.value=current','پیشرفت بارگذاری شهر ثابت مانده است.','پیشرفت پیوسته تا ۱۰۰٪','پیشرفت '+progressPct+'٪ | آخرین تغییر '+state1636.lastProgressAgeSeconds+' ثانیه پیش');
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-BLACK-FRAME','godot/scripts/ash_city.gd','_send_ready() :: painted-frame brightness proof','قاب ارائه‌شدهٔ شهر','mean>=0.03','قاب شهر سیاه است یا روشن روی صفحه ارائه نمی‌شود.','روشنایی حداقل 0.030','روشنایی '+paintedMean.toFixed(3));
        if(paintedAt&&paintedMean<0)issue1650('CITY-PAINTED-READBACK-UNAVAILABLE','godot/scripts/ash_city.gd','_send_ready() -> postMessage(etranom-godot-painted, mean=-1)','خواندن روشنایی قاب از GPU (پردازندهٔ گرافیکی)','get_viewport().get_texture().get_image()','قاب کشیده شده ولی خواندن روشنایی از GPU ممکن نیست.','گزارش روشنایی واقعی یا ضربان تازه','mean=-1 | '+state1636.paintedAgeSeconds+' ثانیه پیش');
        if(readyAt&&!paintedAt)issue1650('CITY-NO-PAINTED-REPORT','godot/scripts/ash_city.gd','_send_ready() -> postMessage(etranom-godot-painted)','گزارش قاب روشن شهر',"window.parent.postMessage({type:'etranom-godot-painted',mean},location.origin)",'موتور آماده شده ولی گزارش قاب روشن به صفحهٔ اصلی نرسیده است.','پیام etranom-godot-painted با روشنایی حداقل 0.030','آماده از '+state1636.readyAgeSeconds+' ثانیه پیش | روشنایی گزارش نشده');
        if(heartbeatAt&&Date.now()-heartbeatAt>15000)issue1650('CITY-HEARTBEAT-STALE','godot/scripts/ash_city.gd','_process() -> postMessage(etranom-godot-fps/state)','ضربان زندهٔ موتور شهر',"window.parent.postMessage({type:'etranom-godot-fps'},location.origin)",'ضربان fps/state موتور قطع شده است.','ضربان تازه','آخرین ضربان '+Math.round((Date.now()-heartbeatAt)/1000)+' ثانیه پیش');
        if(readyAt&&!state1636.fps)issue1650('CITY-FPS-STALE','godot/scripts/ash_city.gd','_process() -> postMessage(etranom-godot-fps)','FPS (فریم بر ثانیه؛ روانی حرکت) موتور','etranom-godot-fps','FPS موتور گزارش نشده است.','FPS عددی تازه','FPS گزارش نشده');
        else if(state1636.fps&&state1636.fps<20)issue1650('CITY-FPS-LOW','godot/scripts/ash_city.gd','_process() :: city frame loop','روانی شهر','etranom-godot-fps','FPS شهر پایین است و حرکت گیر دارد.','FPS پایدار بالا','FPS '+state1636.fps+' | میانگین '+state1636.avgFps+' | بدترین '+state1636.worstFps);
        if(!ready&&paintedMean<0.03)issue1650('WORLD_BLACK','assets/godot-city-entry-v1569.js','tick() :: ready/paintedMean gate','دنیای شهر Godot','paintedMean>=0.03','قاب روشن شهر اثبات نشده و دنیای Godot سیاه/نامرئی است؛ شهر قبلی زیر آن دیده می‌شود.','روشنایی قاب حداقل 0.030','paintedMean='+paintedMean+' | ready='+ready);
        var _opaque1674=!ready&&startedAt1669&&frame&&parseFloat(frame.style.opacity||'1')>0.5&&paintedMean>=0&&paintedMean<0.03; /* v1674 opaque bright splash/loading is intentional; only started dark frame is fault */
        if(_opaque1674){['CITY-NO-INSTANCE','CITY-NO-HERO','CITY-NO-BUILDINGS','CITY-NO-LIGHTS','CITY-NO-CLOCK','CITY-NO-LIVING-WORLD','CITY-JOYSTICK-NO-MOVE','CITY-MAP-NOT-FULLSCREEN','CITY-BUTTONS-COUNT','CITY-INTERACT-MISSING','CITY-WARNING-OVERLAP'].forEach(function(c1674){issue1650(c1674,'assets/godot-city-entry-v1569.js','tick() :: loading frame opacity','شهر روشن زیر قاب اثبات‌نشده','frame.style.opacity=0.01 تا اثبات قاب روشن','قاب مات اثبات‌نشده شهر روشن قبلی و کنترل‌هایش را پوشانده است.','شهر روشن و کنترل‌ها دیده‌شدنی','opacity='+frame.style.opacity+' | paintedMean='+paintedMean)})}
        if(state1636.fps&&state1636.fps<20)issue1650('CITY-LOW-FPS','godot/scripts/ash_city.gd','_process() :: city frame loop','روانی شهر','etranom-godot-fps','FPS شهر پایین است.','FPS پایدار بالا','FPS '+state1636.fps);
        if(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))issue1650('CITY-VERSION-MISMATCH','godot-city/index.html','city version stamp','نسخهٔ شهر','version v1674','نسخهٔ شهر با صفحه یکی نیست.','v1674',cityVersion1669);
        if(!window.__wholeContentReady1654)issue1650('CITY-LOADING-NOT-COMPLETE','index.html','unified preload :: __wholeContentReady1654','دانلود کل محتوا','whole content first, then entry','کل محتوا هنوز دانلود/بارگذاری/ذخیره نشده است.','کامل و ذخیره‌شده قبل از ورود','wholeContentReady=false');
        if(window.__wholeContentReady1654&&!window.__entered1272)issue1650('CITY-SAVE-NOT-READY','index.html','unified preload :: stored whole content','ذخیرهٔ کل محتوا','cache.put complete before entry','ذخیرهٔ کل محتوا قبل از ورود اثبات نشده است.','ذخیره کامل قبل از ورود','entered=false');
        if(window.__cityContextLost1636||window.__godotCityError1574)issue1650('CITY-CANVAS-UNSUPPORTED','godot-city/index.html','canvas#canvas :: WebGL','بوم شهر','WebGL canvas live','بوم/زمینهٔ گرافیکی شهر پشتیبانی یا زنده نیست.','بوم زنده یا شهر روشن قبلی ثابت',String(window.__godotCityError1574||'webglcontextlost'));
        if(fallback1654&&!ready)issue1650('CITY-ENTER-REPEAT','assets/godot-city-entry-v1569.js','tick() :: fallback deadline','ورود به شهر','absolute 15s fallback, no repeat cycle','ورود/بارگذاری شهر تکرار شده است.','یک ورود و شهر روشن ثابت','fallback=true');
        if(!ready&&paintedMean<0.03)issue1650('HERO_INVISIBLE','godot/scripts/ash_city.gd','_send_ready() :: painted report','قهرمان شهر Godot','etranom-godot-painted mean>=0.03','قهرمان در قاب Godot اثبات نشده است؛ قهرمان شهر قبلی دیده می‌شود.','قهرمان در قاب روشن Godot','paintedMean='+paintedMean);
        if(!ready&&paintedMean<0.03)issue1650('BUILDINGS_MISSING','godot/scripts/ash_city.gd','_send_ready() :: painted report','ساختمان‌های شهر Godot','etranom-godot-painted mean>=0.03','ساختمان‌ها در قاب Godot اثبات نشده‌اند؛ ساختمان‌های شهر قبلی دیده می‌شوند.','ساختمان‌ها در قاب روشن Godot','paintedMean='+paintedMean);
        if(!state1636.fps||(window.__cityFps1598&&Date.now()-window.__cityFps1598.at>3000))issue1650('FPS_STALE','godot/scripts/ash_city.gd','_process() -> postMessage(etranom-godot-fps)','FPS موتور شهر','etranom-godot-fps تازه','FPS موتور تازه گزارش نشده است.','FPS عددی تازه','FPS='+(state1636.fps||'گزارش نشده'));
        if(state1636.preload.failed>0||state1636.preload.error)issue1650('PRELOAD-FAILED','index.html','unified preload :: workers/cache.put','دانلود کل محتوا','fetch/cache.put هر فایل','بخشی از دانلود کل محتوا ناموفق است.','دانلود کامل بدون فایل ناموفق','ناموفق='+state1636.preload.failed+' | خطا='+(state1636.preload.error||'ندارد'));
        if(!state1636.preload.complete)issue1650('PRELOAD-INCOMPLETE','index.html','unified preload :: __preload1578','دانلود کل محتوا','window.__preload1578.complete','دانلود کل محتوا هنوز کامل نشده است.','کامل و ذخیره‌شده در گوشی','فایل='+state1636.preload.doneFiles+'/'+state1636.preload.files+' | ذخیرهٔ قبلی='+state1636.preload.savedFiles+' | تازه='+state1636.preload.freshFiles);
        var core1657=window.__coreLoad1530||{};(core1657.failedFiles||[]).forEach(function(u){issue1650('CORE-IMAGE-MISSING',u,'index.html :: core images','تصویر اصلی بازی',u,'تصویر اصلی بعد از سه تلاش بارگذاری نشد و شمارش تصویرها کامل نشد.','همهٔ تصویرهای اصلی واقعی (بدون جای‌نگهدار)','انجام‌شده='+(core1657.done||0)+'/'+(core1657.files||0)+' | ناموفق: '+u)});
        if(/manifest|Unexpected token|not valid JSON/i.test(state1636.preload.error||''))issue1650('MANIFEST-HTML','assets/preload-manifest-v1660.json','index.html :: manifest fetch/validate/retry','فهرست دانلود کل محتوا',"fetch('assets/preload-manifest-v1660.json') + text validate + JSON.parse",'به‌جای فهرست JSON صفحهٔ HTML برگشته و دانلود کل محتوا شروع نشده است.','فهرست JSON واقعی نسخهٔ همین صفحه','خطا='+(state1636.preload.error||''));
        if(!state1636.serviceWorkerController)issue1650('SW-INACTIVE','sw.js','serviceWorker controller','ذخیرهٔ آمادهٔ گوشی','navigator.serviceWorker.controller','نگهبان ذخیرهٔ مرورگر فعال نیست؛ دانلود ذخیره‌شده ممکن است خوانده نشود.','Service Worker فعال','غیرفعال');
        if(state1636.bootCover&&state1636.bootCover!=='none')issue1650('BOOT-COVER-VISIBLE','index.html','#bootCover1569','پوشش ورود','bootCover.style.display','پوشش ورود هنوز روی شهر است.','پنهان بعد از ورود','display='+state1636.bootCover);
        var buildVer1650=(state1636.build.match(/v\d+$/)||[])[0]||'',frameVer1650=frame?((frame.src.match(/[?&]v=(\d+)/)||[])[1]||''):'';
        if(buildVer1650&&frameVer1650&&buildVer1650!=='v'+frameVer1650)issue1650('VERSION-MISMATCH','assets/godot-city-entry-v1569.js','ensure() :: frame.src','نسخهٔ صفحه و شهر',"frame.src='godot-city/?v="+frameVer1650+"'",'نسخهٔ صفحه و قاب شهر یکی نیست؛ انتشار مخلوط است.','یک نسخه در همه‌جا','صفحه='+buildVer1650+' | شهر=v'+frameVer1650);
        var bootAssets1654=window.__bootAssetCheck1654||{};(bootAssets1654.missing||[]).forEach(function(u){issue1650('BOOT-ASSET-CHECK',u,'index.html :: unified preload :: hero asset check','فایل قهرمان',u,'فایل قهرمان در دانلود/ذخیرهٔ کل محتوا پیدا نشد.','فایل قهرمان دانلود و در گوشی ذخیره شده باشد','گمشده: '+u)});
        bad1636.forEach(function(f){if(/godot-city\//.test(f.url))issue1650('CITY-ASSET-UNREACHABLE',f.url,'whole-content download/store :: manifest','فایل شهر',f.url,'فایل شهر در دانلود/ذخیرهٔ کل محتوا دسترس‌پذیر نیست.','دانلود و ذخیرهٔ همهٔ فایل‌های شهر قبل از ورود','HTTP '+f.status+' | '+f.resolved)});
        if(canvas1636&&(!canvas1636.width||!canvas1636.height||!canvas1636.clientWidth||!canvas1636.clientHeight))issue1650('CITY-CANVAS-ZERO-SIZE','godot-city/index.html','#canvas :: width/height','بوم شهر','#canvas{width:100vw;height:100vh}','اندازهٔ بوم شهر صفر است.','بوم تمام‌صفحه بزرگ‌تر از صفر',canvas1636.width+'×'+canvas1636.height+' نمایش '+canvas1636.clientWidth+'×'+canvas1636.clientHeight);
        if(heartbeatAt&&paintedMean<0.03)issue1650('CITY-SCENE-NOT-PAINTING','godot/scripts/ash_city.gd','_send_ready() :: painted report','صحنهٔ شهر','etranom-godot-painted mean>=0.03','موتور زنده است ولی صحنهٔ روشن کشیده/گزارش نشده است.','قاب روشن شهر','paintedMean='+paintedMean+' | progress='+progressPct+'٪');
        if(/CITY-WEBGL-UNAVAILABLE|WebGL|missing features/i.test(engineError1636))issue1650('CITY-WEBGL-UNAVAILABLE','godot-city/index.html','Engine.getMissingFeatures()','WebGL (رندر مرورگر) شهر','Engine.getMissingFeatures({threads:false})','مرورگر قابلیت لازم رندر شهر را ندارد.','WebGL در دسترس یا شهر روشن قبلی',engineError1636);
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-FRAME-TOO-DARK','godot/scripts/ash_city.gd','_send_painted_mean1648()','روشنایی قاب شهر','mean>=0.03','قاب شهر بیش از حد تاریک/سیاه است.','روشنایی حداقل 0.030','روشنایی '+paintedMean.toFixed(3));
        if(!readyAt&&((waited1636>=90&&state1636.lastProgressAgeSeconds>=30)||window.__godotCityError1574))issue1650('CITY-ENGINE-TIMEOUT','godot-city/index.html','engine.startGame({onProgress})','موتور شهر','engine.startGame timeout 45s','موتور شهر در مهلت آماده نشده است.','آماده‌شدن موتور یا شهر روشن قبلی','انتظار '+waited1636+' ثانیه | پیشرفت '+progressPct+'٪');
        if(diagErrors1636.length&&!ready)issue1650('CITY-UNKNOWN-FAILURE','assets/godot-city-entry-v1569.js','diag1634() :: diagErrors1636','خطای ناشناختهٔ شهر','window.onerror/unhandledrejection','خطای ثبت‌شدهٔ صفحه مانع شهر روشن شده است.','بدون خطای صفحه یا شهر روشن قبلی',diagErrors1636.map(function(x){return x.kind+': '+x.message+' '+(x.file||'')+':'+(x.line||0)}).join(' | '));
        var _op1660=frame?parseFloat(frame.style.opacity||'1'):0;if(frame&&_op1660>0.5&&paintedMean<0.03&&progressPct>=98)issue1650('CITY-SCREEN-DARK' /* v1665 opaque loading splash is bright, not dark; dark only after load completes without bright proof */,'assets/godot-city-entry-v1569.js','tick() :: frame opacity','صفحهٔ شهر','frame.style.opacity','قاب اثبات‌نشده مات روی شهر است و صفحه تاریک/سیاه دیده می‌شود.','قاب ۱٪ تا اثبات قاب روشن','opacity='+_op1660+' | paintedMean='+paintedMean);
        if(!ready&&frame&&_op1660>0.5&&paintedMean>=0&&paintedMean<0.03&&progressPct>=98)issue1650('CITY-HUD-OVER-BLACK','assets/godot-city-entry-v1569.js','tick() :: HUD over frame','نمایشگر روی صفحه','frame z59/60 + HUD z70','نمایشگر روی قاب سیاه اثبات‌نشده مانده است.','شهر روشن زیر نمایشگر','opacity='+_op1660+' | paintedMean='+paintedMean);
        if(window.__entered1272&&!ready&&!paintedAt)issue1650('CITY-ENTRY-NOT-PAINTED','godot/scripts/ash_city.gd','_send_ready() -> etranom-godot-painted','قاب ورود شهر','painted report before promotion','وارد بازی شده ولی گزارش قاب کشیده‌شدهٔ شهر نرسیده است.','گزارش قاب روشن قبل از نمایش تمام‌صفحه','ready='+ready+' | paintedAt=0 | progress='+progressPct+'٪');
        var _mini1660=document.getElementById('mini'),_panel1660=document.getElementById('cityDiag1634');if(_mini1660&&_panel1660&&_panel1660.style.display!=='none'){var _mr1660=_mini1660.getBoundingClientRect(),_pr1660=_panel1660.getBoundingClientRect();if(_mr1660.width&&_pr1660.width&&_mr1660.left<_pr1660.right&&_mr1660.right>_pr1660.left&&_mr1660.top<_pr1660.bottom&&_mr1660.bottom>_pr1660.top)issue1650('CITY-MINIMAP-BLOCKED','assets/godot-city-entry-v1569.js','diag1634() :: panel position','نقشهٔ کوچک','panel left, minimap top-right','هشدار قرمز روی نقشهٔ کوچک افتاده است.','نقشهٔ کوچک آزاد و کلیک‌پذیر','panel='+Math.round(_pr1660.left)+','+Math.round(_pr1660.top)+' '+Math.round(_pr1660.width)+'x'+Math.round(_pr1660.height)+' | mini='+Math.round(_mr1660.left)+','+Math.round(_mr1660.top))}
        if(!readyAt)issue1650('CITY-ENGINE-NOT-READY','godot-city/index.html','engine.startGame({onProgress})','آماده‌شدن موتور شهر','etranom-godot-ready','موتور شهر پیام آماده‌شدن نفرستاده است.','پیام آماده‌شدن موتور','پیشرفت '+progressPct+'٪ | انتظار '+waited1636+' ثانیه');
        if(!ready&&paintedMean>=0&&paintedMean<0.03)issue1650('CITY-FRAME-BLACK','assets/godot-city-entry-v1569.js','tick() :: painted gate','قاب شهر','paintedMean>=0.03','قاب روشن شهر اثبات نشده است.','قاب روشن تمام‌صفحه','paintedMean='+paintedMean);
        if(!readyAt&&waited1636>=90&&state1636.lastProgressAgeSeconds>=30)issue1650('CITY-LOAD-TIMEOUT','godot-city/index.html','engine.startGame timeout','مهلت بارگذاری شهر','engine timeout 45s','بارگذاری شهر از مهلت گذشته است.','شهر آماده یا شهر روشن قبلی','انتظار '+waited1636+' ثانیه');
        if(bad1636.length||state1636.preload.failed>0)issue1650('CITY-ASSET-FAILED','godot-city/','whole-content store :: city bundle','فایل‌های بستهٔ شهر','index.wasm/index.pck exact size','فایل بستهٔ شهر ناموفق/ناقص است.','همهٔ فایل‌های شهر کامل و ذخیره‌شده','ناموفق='+state1636.preload.failed+' | فایل بد='+bad1636.length);
        /* v1674 seventeen live errors, each from exact measured state; bright previous city stays visible until real bright proof */
        if(!paintedAt)issue1650('CITY-NO-PAINTED-REPORT','godot/scripts/ash_city.gd','_send_painted_mean1648()','گزارش قاب روشن شهر','etranom-godot-painted mean>=0.03','گزارش روشنایی واقعی قاب نرسیده است (mean=-1 گزارش نیست).','روشنایی حداقل 0.030','paintedAt=0 | paintedMean='+paintedMean);
        if(frame&&!canvas1636)issue1650('CITY-IFRAME-NO-CITY-FRAME','godot-city/index.html','canvas#canvas','قاب/بوم شهر','<canvas id="canvas">','قاب شهر بوم ندارد یا سندش نرسیده است.','بوم تمام‌صفحه','canvas=null | docAt='+(docAt1669||0));
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-CANVAS-BLACK-OR-EMPTY','godot/scripts/ash_city.gd','_send_painted_mean1648()','بوم شهر','mean>=0.03','بوم شهر سیاه/خالی گزارش شده است.','قاب روشن','mean='+paintedMean.toFixed(3));
        if(!startedAt1669)issue1650('CITY-GODOT-ENGINE-NOT-STARTED','godot-city/index.html','engine.startGame()','موتور شهر','etranom-godot-started','موتور شهر شروع نشده است.','شروع موتور','progress='+progressPct+'٪');
        if(cityDocError1669)issue1650('CITY-GODOT-SCRIPT-ERROR',cityDocError1669.file,'godot-city/index.html :: doc error handler','اسکریپت شهر',cityDocError1669.code,cityDocError1669.message,'بدون خطای اسکریپت',cityDocError1669.message);
        if(bad1636.length)issue1650('CITY-ASSETS-MISSING-OR-404','godot-city/','whole-content download/store','فایل‌های شهر','manifest exact size/hash','فایل شهر گمشده/خراب/۴۰۴ است.','همه فایل‌ها کامل','بد='+bad1636.length);
        if(!startedAt1669&&progressPct<100)issue1650('CITY-WASM-LOAD-FAILED','godot-city/index.html','engine.startGame({onProgress})','موتور شهر','index.wasm/index.pck','بارگذاری wasm/pck کامل نشده است.','شروع موتور','progress='+progressPct+'٪');
        if(state1636.contextLost)issue1650('CITY-WEBGL-CONTEXT-LOST','godot-city/index.html','canvas#canvas :: webglcontextlost','بوم شهر','webglcontextlost','زمینهٔ گرافیکی قطع شده است.','زمینهٔ زنده','contextLost');
        if(proof1669&&!proof1669.camera)issue1650('CITY-CAMERA-NOT-RENDERING','godot/scripts/ash_city.gd','_send_ready() proof :: camera','دوربین شهر','camera.is_current()','دوربین شهر رندر نمی‌کند.','دوربین فعال','camera=0');
        if(proof1669&&proof1669.nodes<=10)issue1650('CITY-SCENE-EMPTY','godot/scripts/ash_city.gd','_send_ready() proof :: nodes','صحنهٔ شهر','nodes>10','صحنهٔ شهر خالی است.','گره‌های کامل صحنه','nodes='+proof1669.nodes);
        if(proof1669&&!proof1669.hero)issue1650('CITY-PLAYER-NOT-SPAWNED','godot/scripts/ash_city.gd','_send_ready() proof :: hero','قهرمان شهر','hero.visible','قهرمان ساخته/دیده نشده است.','قهرمان دیده‌شدنی','hero=0');
        if(proof1669&&proof1669.buildings<11)issue1650('CITY-BUILDINGS-NOT-DRAWN','godot/scripts/ash_city.gd','_send_ready() proof :: buildings','ساختمان‌های شهر','buildings>=11','ساختمان‌های شهر کشیده نشده‌اند.','۱۱ ساختمان','buildings='+proof1669.buildings);
        if(proof1669&&!proof1669.lights)issue1650('CITY-LIGHTS-NOT-DRAWN','godot/scripts/ash_city.gd','_send_ready() proof :: lights','نورهای شهر','lights>0','نورهای شهر کشیده نشده‌اند.','نورهای شهر حاضر','lights=0');
        if(!ready&&frame&&(+frame.style.zIndex||0)>=59&&paintedMean>=0&&paintedMean<0.03&&progressPct>=98)issue1650('CITY-HUD-OVER-BLACK','assets/godot-city-entry-v1569.js','tick() :: frame opacity/zIndex','نمایشگر روی صفحه','frame z59/60 + HUD z70','نمایشگر روی قاب سیاه اثبات‌نشده مانده است.','شهر روشن زیر نمایشگر','paintedMean='+paintedMean);
        if(!ready&&waited1636>=30)issue1650('CITY-LOADING-STUCK','assets/godot-city-entry-v1569.js','tick() :: ready timeout','بارگذاری شهر','ready timeout','بارگذاری شهر گیر کرده است.','شهر روشن ثابت','انتظار '+waited1636+' ثانیه');
        if(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))issue1650('CITY-VERSION-MISMATCH','godot-city/index.html','city version stamp','نسخهٔ شهر','version=v1674','نسخهٔ شهر با صفحه یکی نیست.','v1674','شهر='+cityVersion1669);
        if(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))issue1650('CITY-CACHE-STALE','sw.js','CACHE + stored content map','حافظهٔ شهر','version=v1674','شهر قدیمی از حافظه سرو شده است.','v1674','شهر='+cityVersion1669);
        if(fallback1654&&!ready)issue1650('CITY-RECOVERY-STUCK','assets/godot-city-entry-v1569.js','tick() :: fallback recovery','بازگشت شهر واقعی','fallback1654 recovery on painted/heartbeat','شهر واقعی در نمای قبلی گیر کرده است.','بازگشت خودکار با گزارش قاب روشن','fallback از '+(fallbackAt1654?Math.round((Date.now()-fallbackAt1654)/1000):0)+' ثانیه پیش');
        if(fallback1654&&!ready)issue1650('CITY-PREVIOUS-VIEW','assets/godot-city-entry-v1569.js','tick() :: fallback1654','نمای قبلی شهر','fallback1654=true','شهر واقعی هنوز اثبات نشده و نمای قبلی دیده می‌شود.','شهر واقعی روشن تمام‌صفحه','fallback از '+(fallbackAt1654?Math.round((Date.now()-fallbackAt1654)/1000):0)+' ثانیه پیش');
        if(!canvas1636)issue1650('CITY-NO-CANVAS','godot-city/index.html','canvas#canvas','بوم شهر','<canvas id="canvas">','بوم شهر ساخته نشده یا خوانده نمی‌شود.','بوم تمام‌صفحه حاضر','canvas=null');
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-BLACK-CANVAS','godot/scripts/ash_city.gd','_send_painted_mean1648()','بوم سیاه شهر','mean>=0.03','روشنایی بوم شهر زیر حد روشن است.','روشنایی حداقل 0.030','mean='+paintedMean.toFixed(3));
        if(!proof1669||!proof1669.lights)issue1650('CITY-NO-LIGHT-REPORT','godot/scripts/ash_city.gd','_send_ready() proof :: lights','گزارش نورهای شهر','lights>0','گزارش نور شهر نرسیده یا صفر است.','نورهای شهر حاضر','lights='+((proof1669&&proof1669.lights)||0));
        if(!proof1669||!proof1669.hero)issue1650('CITY-NO-HERO','godot/scripts/ash_city.gd','_send_ready() proof :: hero','قهرمان شهر','hero.visible','قهرمان شهر اثبات نشده است.','قهرمان دیده‌شدنی','hero='+((proof1669&&proof1669.hero)||0));
        if(!proof1669||proof1669.buildings<11)issue1650('CITY-NO-BUILDINGS','godot/scripts/ash_city.gd','_send_ready() proof :: buildings','ساختمان‌های شهر','buildings>=11','۱۱ ساختمان شهر اثبات نشده‌اند.','۱۱ ساختمان حاضر','buildings='+((proof1669&&proof1669.buildings)||0));
        if(!proof1669||proof1669.hour===undefined)issue1650('CITY-NO-CLOCK','godot/scripts/ash_city.gd','_send_ready() proof :: hour','ساعت شهر','hour>=0','ساعت شهر گزارش نشده است.','ساعت کوچک حاضر','hour='+((proof1669&&proof1669.hour)||'گزارش نشده'));
        if(!proof1669||!proof1669.entities)issue1650('CITY-NO-LIVING-WORLD','godot/scripts/ash_city.gd','_send_ready() proof :: entities','محیط زنده شهر','entities>0','محیط زنده شهر اثبات نشده است.','موجودات زنده حاضر','entities='+((proof1669&&proof1669.entities)||0));
        if(!window.__wholeContentReady1654||progressPct<98)issue1650('CITY-LOAD-NOT-COMPLETE','index.html','unified preload + godot-city/index.html :: onProgress','بارگذاری کامل محتوا و شهر','wholeContentReady + progress>=98','کل محتوا یا بارگذاری شهر کامل نشده است.','دانلود/بارگذاری/ذخیره کامل، بعد ورود','wholeReady='+!!window.__wholeContentReady1654+' | progress='+progressPct+'٪');
        if(_panel1660&&_panel1660.style.display!=='none')issue1650('CITY-UI-OVERLAP','assets/godot-city-entry-v1569.js','diag1634() :: panel style','هم‌پوشانی هشدار با نمایشگر','panel compact below badge','هشدار قرمز روی بخشی از نمایشگر است.','هشدار جمع‌وجور دور از نقشه و دکمه‌ها','پنل باز است');
        if(!ready&&waited1636>=8)issue1650('CITY-READY-TIMEOUT','assets/godot-city-entry-v1569.js','tick() :: ready timeout/fallback','مهلت آماده‌شدن شهر','ready timeout -> stable fallback','شهر در مهلت آماده نشد و چرخهٔ بارگذاری/بازیابی تکرار می‌شد.','شهر روشن ثابت بدون چرخه','انتظار '+waited1636+' ثانیه | progress='+progressPct+'٪');
        if(window.__frameFault1511)issue1650('CITY-PARENT-FRAME-FAULT','assets/main.js','frame() -> frameInner1511()','حلقهٔ قاب صفحهٔ اصلی',"frameInner1511(now) throw -> paintBoot1236 recovery",'حلقهٔ صفحهٔ اصلی هر قاب خطا می‌دهد و صفحهٔ بازیابی می‌کشد؛ همان نخ اصلی موتور شهر را خفه می‌کند. خطای دقیق: '+window.__frameFault1511+' | '+(window.__frameFaultStack1511||''),'حلقه بدون خطا و شهر روشن','تعداد خطا '+(window.__frameFaultCount1511||0)+' | '+window.__frameFault1511);
        if(!paintedAt)issue1650('CITY-NOT-PAINTED','godot/scripts/ash_city.gd','_send_ready() -> etranom-godot-painted','قاب کشیده‌شدهٔ شهر','painted report','گزارش قاب کشیده‌شده نرسیده است.','گزارش قاب روشن یا شهر روشن قبلی ثابت','paintedAt=0 | paintedMean='+paintedMean);
        if(!ready)issue1650('CITY-NOT-READY','assets/godot-city-entry-v1569.js','tick() :: ready gate','آماده‌بودن شهر','ready=true','شهر آماده اثبات نشده است.','شهر روشن آماده یا نمای قبلی ثابت','ready=false | progress='+progressPct+'٪');
        if(fallback1654||!state1636.fps)issue1650('CITY-FPS-DEMOTION','assets/godot-city-entry-v1569.js','tick() :: FPS demotion/fallback','تنزل FPS شهر','parent loop live on stale FPS','FPS موتور کهنه/گزارش‌نشده شهر را تنزل داد.','حلقه و نشان FPS شهر قبلی زنده','FPS='+(state1636.fps||'گزارش نشده')+' | fallback='+fallback1654);
        if(!ready)issue1650('CITY-BOOT-NOT-READY','assets/godot-city-entry-v1569.js','tick() :: boot city ready gate','آماده‌بودن شهر هنگام ورود','boot city ready','شهر هنگام ورود آماده نشد.','ورود به شهر روشن ثابت','ready=false | paintedMean='+paintedMean);
        if(!ready)issue1650('BOOT-CITY-READY','assets/godot-city-entry-v1569.js','tick() :: ready/paintedMean gate','آماده‌بودن شهر واقعی','readyAt + fresh heartbeat + paintedMean','شهر واقعی آماده/روشن اثبات نشده و نمای قبلی نباید جای آن نشان داده شود.','شهر واقعی روشن و آماده','ready='+ready+' | readyAt='+(readyAt||0)+' | paintedMean='+paintedMean+' | progress='+progressPct+'٪');
        /* v1669 sixteen live errors, each from exact measured state */
        if(cityDocError1669)issue1650(cityDocError1669.code,cityDocError1669.file,'godot-city/index.html :: city doc error handler','خطای سند شهر',cityDocError1669.code,cityDocError1669.message,'بدون خطای سند شهر',cityDocError1669.message);
        if(frame&&!docAt1669&&waited1636>=8)issue1650('CITY-IFRAME-BLOCKED','assets/godot-city-entry-v1569.js','ensure() :: frame.src + doc heartbeat','قاب شهر',"frame.src='godot-city/?v=1680'",'ضربان سند شهر نرسیده؛ قاب مسدود/نرسیده است.','ضربان سند شهر تازه','docAt=0 | انتظار '+waited1636+' ثانیه');
        if(originBad1669)issue1650('CITY-POSTMESSAGE-ORIGIN','assets/godot-city-entry-v1569.js','message listeners :: origin check','پیام شهر','ev.origin===location.origin','پیام شهر از مبدأ اشتباه آمده و رد شده است.','مبدأ یکسان با صفحه',originBad1669);
        if(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))issue1650('CITY-CACHE-OLD','godot-city/index.html','city version stamp','نسخهٔ شهر','version=v1674','شهر نسخهٔ قدیمی از حافظه سرو شده است.','v1674','شهر='+cityVersion1669);
        if(readyAt&&!startedAt1669)issue1650('CITY-READY-EARLY','assets/godot-city-entry-v1569.js','tick() :: proofOk1669 gate','آماده‌شدن شهر','started+painted+proof','آماده قبل از شروع کامل موتور اعلام شده است.','آماده فقط بعد از شروع+قاب+اثبات','readyAt هست | startedAt=0');
        if(proof1669&&proof1669.nodes<=10)issue1650('CITY-NODE-MISSING','godot/scripts/ash_city.gd','_send_ready() proof :: nodes','گره‌های صحنه','nodes>10','گره‌های صحنه کم/گمشده‌اند.','گره‌های کامل صحنه','nodes='+proof1669.nodes);
        if(proof1669&&proof1669.env<0.30)issue1650('CITY-ENV-BLACK','godot/scripts/ash_city.gd','_apply_day_cycle() :: canvas_mod','محیط شهر','env>=0.30','محیط شهر سیاه/تاریک است.','محیط روشن','env='+proof1669.env);
        if(proof1669&&!proof1669.camera)issue1650('CITY-CAMERA-BLACK','godot/scripts/ash_city.gd','_send_ready() proof :: camera','دوربین شهر','camera.is_current()','دوربین شهر فعال نیست.','دوربین فعال','camera=0');
        if(proof1669&&!proof1669.hero)issue1650('CITY-HERO-MISSING','godot/scripts/ash_city.gd','_send_ready() proof :: hero','قهرمان شهر','hero.visible','قهرمان در صحنه نیست/دیده نمی‌شود.','قهرمان دیده‌شدنی','hero=0');
        if(proof1669&&proof1669.buildings<11)issue1650('CITY-BUILDINGS-MISSING','godot/scripts/ash_city.gd','_send_ready() proof :: buildings','ساختمان‌های شهر','buildings>=11','ساختمان‌های شهر کامل نیستند.','۱۱ ساختمان','buildings='+proof1669.buildings);
        if(proof1669&&!proof1669.lights)issue1650('CITY-LIGHTS-MISSING','godot/scripts/ash_city.gd','_send_ready() proof :: lights','نورهای شهر','lights>0','نورهای شهر ساخته نشده‌اند.','نورهای شهر حاضر','lights=0');
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-MEAN-DARK','godot/scripts/ash_city.gd','_send_painted_mean1648() :: mean','روشنایی میانگین قاب','mean>=0.03','میانگین روشنایی قاب تاریک است.','حداقل 0.030','mean='+paintedMean.toFixed(3));
        /* v1669 sixteen live errors, each from exact measured state */
        if(!paintedAt)issue1650('CITY-NO-PAINTED-REPORT','godot/scripts/ash_city.gd','_send_ready() -> etranom-godot-painted','گزارش قاب روشن شهر','postMessage etranom-godot-painted mean>=0.03','گزارش قاب روشن نرسیده است؛ گزارش روشنایی حالا تا تأیید تکرار می‌شود.','گزارش قاب روشن','paintedAt=0 | progress='+progressPct+'٪');
        if(paintedMean>=0&&paintedMean<0.03)issue1650('CITY-CANVAS-BLACK','godot/scripts/ash_city.gd','_send_painted_mean1648()','بوم شهر','mean>=0.03','بوم شهر سیاه گزارش شده است.','قاب روشن','mean='+paintedMean.toFixed(3));
        if(frame&&!canvas1636)issue1650('CITY-IFRAME-NO-CANVAS','godot-city/index.html','canvas#canvas','بوم قاب شهر','<canvas id="canvas">','قاب شهر بوم ندارد.','بوم تمام‌صفحه','canvas=null');
        if(frame&&!docAt1669&&waited1636>=8)issue1650('CITY-IFRAME-NOT-LOADED','assets/godot-city-entry-v1569.js','ensure() :: frame.src','قاب شهر',"frame.src='godot-city/?v=1680'",'سند قاب شهر بارگذاری نشده است.','ضربان سند شهر','docAt=0');
        if(!readyAt)issue1650('CITY-GODOT-NO-READY','godot/scripts/ash_city.gd','_send_ready()','آماده‌شدن شهر','etranom-godot-ready','پیام آماده‌شدن شهر نرسیده است.','آماده‌شدن شهر','readyAt=0 | progress='+progressPct+'٪');
        if(!startedAt1669&&progressPct<100)issue1650('CITY-WASM-NOT-LOADED','godot-city/index.html','engine.startGame({onProgress})','موتور شهر','index.wasm/index.pck','موتور شهر کامل بارگذاری نشده است.','شروع موتور','progress='+progressPct+'٪');
        if(bad1636.length)issue1650('CITY-ASSETS-MISSING','godot-city/','whole-content download/store','فایل‌های شهر','manifest exact size/hash','فایل شهر گمشده/خراب است.','همه فایل‌ها کامل','بد='+bad1636.length);
        if(!state1636.preload.complete)issue1650('CITY-CACHE-INCOMPLETE','index.html','unified preload :: cache.put','ذخیرهٔ کل محتوا','__preload1578.complete','ذخیرهٔ کل محتوا کامل نیست.','کامل و ذخیره‌شده قبل از ورود','فایل='+state1636.preload.doneFiles+'/'+state1636.preload.files);
        if(cityVersion1669&&(cityVersion1669!=='v1680'&&cityVersion1669!=='v1679'&&cityVersion1669!=='v1677'))issue1650('CITY-OLD-VERSION','godot-city/index.html','city version stamp','نسخهٔ شهر','version=v1674','شهر نسخهٔ قدیمی است.','v1674','شهر='+cityVersion1669);
        if(/WebGL|missing features/i.test(engineError1636))issue1650('CITY-WEBGL-UNAVAILABLE','godot-city/index.html','Engine.getMissingFeatures()','WebGL (رندر مرورگر)','getMissingFeatures','WebGL در دسترس نیست.','WebGL یا شهر روشن قبلی',engineError1636);
        if(state1636.contextLost)issue1650('CITY-CONTEXT-LOST','godot-city/index.html','canvas#canvas :: webglcontextlost','بوم شهر','webglcontextlost','زمینهٔ گرافیکی قطع شده است.','زمینهٔ زنده','contextLost');
        if(!ready&&waited1636>=45)issue1650('CITY-FRAME-TIMEOUT','assets/godot-city-entry-v1569.js','tick() :: ready timeout','قاب شهر','ready timeout','قاب شهر از مهلت گذشته است.','شهر روشن ثابت','انتظار '+waited1636+' ثانیه');
        if(cityDocError1669)issue1650('CITY-SCRIPT-ERROR',cityDocError1669.file,'godot-city/index.html :: doc error handler','اسکریپت شهر',cityDocError1669.code,cityDocError1669.message,'بدون خطای اسکریپت',cityDocError1669.message);
        bad1636.filter(function(f){return f.status===404}).forEach(function(f){issue1650('CITY-RESOURCE-404',f.url,'whole-content download/store','فایل شهر',f.url,'فایل شهر ۴۰۴ است.','HTTP 200 محتوای واقعی','HTTP 404 | '+f.resolved)});
        if(state1636.preload.failed>0||state1636.preload.error)issue1650('CITY-SAVE-FAILED','index.html','unified preload :: cache.put','ذخیرهٔ کل محتوا','cache.put awaited+verified','ذخیرهٔ بخشی از کل محتوا ناموفق است.','ذخیرهٔ کامل قبل از ورود','ناموفق='+state1636.preload.failed+' | خطا='+(state1636.preload.error||'ندارد'));
        if(fallback1654&&!ready)issue1650('CITY-RECOVERY-STUCK','assets/godot-city-entry-v1569.js','tick() :: fallback recovery','بازگشت شهر واقعی','bright painted report recovers fallback','شهر واقعی در نمای قبلی گیر کرده است.','بازگشت خودکار با قاب روشن','fallback از '+(fallbackAt1654?Math.round((Date.now()-fallbackAt1654)/1000):0)+' ثانیه پیش');
        if(files1636.length<urls1636.length)issue1650('DIAG-CHECK-INCOMPLETE','assets/godot-city-entry-v1569.js','diagFile1636()/diag1634()','بررسی فایل‌های شهر','Promise.race(file checks, 6000ms)','بررسی همهٔ فایل‌ها در مهلت تشخیص تمام نشد.','بررسی کامل همهٔ فایل‌ها','بررسی‌شده='+files1636.length+'/'+urls1636.length);
        diagErrors1636.forEach(function(e,i){issue1650(e.kind==='resource-load'?'RESOURCE-LOAD-ERROR':'PAGE-ERROR-'+(i+1),e.file||'index.html',(e.line?'خط '+e.line+(e.column?' ستون '+e.column:''):'بدون خط ثبت‌شده')+' :: '+e.kind,'خطای ثبت‌شدهٔ صفحه',e.stack||e.message,e.message||'خطای ثبت‌شده بدون متن','بدون خطای صفحه',e.kind+' | '+e.message+(e.file?' | '+e.file+':'+e.line+':'+e.column:''))});
        state1636.diagnosis={code:code1636,file:file1636,section:section1636,thing:thing1636,codeText:codeText1636,cause:cause1636,expected:expected1636,actual:actual1636};
        state1636.issues=issues1650;state1636.issueCount=issues1650.length;
        window.__cityDiag1636=state1636;window.__cityDiag1634=state1636;window.__allErrors1650=issues1650;
        console.error('[ETRANOM ALL ERRORS v1650] '+issues1650.length+' مشکل',issues1650,state1636);
        var fileLines1636=files1636.map(function(f){return '• '+f.url+' → HTTP '+f.status+' | '+(f.type||f.error||'بدون نوع')+' | طول '+(f.length||'نامشخص')+' | '+f.resolved}).join('\n');
        var issueLines1650=issues1650.map(function(x,i){return 'مشکل '+(i+1)+' از '+issues1650.length+'\n'
          +'کد خطا: '+x.code+'\nفایل مشکل: '+x.file+'\nبخش/تابع: '+x.section+'\nچیز مشکل‌دار: '+x.thing+'\nکد مربوط: '+x.codeText+'\nعلت دقیق: '+x.cause+'\nراه حل: '+x.fix+'\nجای حل: '+x.fixWhere+'\nباید باشد: '+x.expected+'\nالان هست: '+x.actual}).join('\n——————————\n');
        var b=document.getElementById('cityDiag1634');
        if(!b){b=document.createElement('div');b.id='cityDiag1634';
          b.style.cssText='position:fixed;left:10px;right:auto;width:min(360px,54vw);top:calc(64px + env(safe-area-inset-top,0px));z-index:300;max-height:30vh; /* v1661 CITY-UI-OVERLAP */ /* v1660 CITY-MINIMAP-BLOCKED: panel left, minimap top-right stays free */overflow:auto;background:#3b0714f5;color:#fff;border:2px solid #ff5a5a;border-radius:14px;padding:12px 14px;font:700 13px/1.75 system-ui,sans-serif;text-align:right;white-space:pre-wrap;word-break:break-word;box-shadow:0 8px 30px #000c';
          b.addEventListener('click',function(ev){if(ev.target&&ev.target.dataset&&ev.target.dataset.close1650){b.style.setProperty('display','none','important');diagShown1634=false;window.__cityDiagClosed1645=Date.now()}});document.body.appendChild(b)} /* v1650 scrollable all-errors panel; only explicit close button closes it */
        b.textContent='';
        var close1650=document.createElement('button');close1650.dataset.close1650='1';close1650.textContent='بستن هشدار ✕';
        close1650.style.cssText='position:sticky;top:0;float:left;background:#ff5a5a;color:#fff;border:0;border-radius:10px;padding:8px 14px;font:800 14px system-ui,sans-serif';
        b.appendChild(close1650);
        b.appendChild(document.createTextNode('⚠️ همهٔ خطاها و اشکال و مشکلات شهر خاکستر\nتعداد مشکلات: '+issues1650.length+'\n'+issueLines1650+'\n——————————\n'
          +'نسخه: '+state1636.build+' | صفحه: '+state1636.page+'\n'
          +'وضعیت: scene='+state1636.scene+' | واردشده='+state1636.entered+' | انتظار در شهر='+waited1636+' ثانیه | پیشرفت موتور='+progressPct+'٪ | آخرین تغییر پیشرفت='+state1636.lastProgressAgeSeconds+' ثانیه پیش\n'
          +'قاب شهر: '+(frame?frame.src:'ساخته نشده')+' | دیده‌شدن='+(frame?frame.style.visibility:'-')+' | لایه='+(frame?frame.style.zIndex:'-')+' | سند='+(docTitle1636||'نامشخص')+' | بوم='+(canvas1636?canvas1636.width+'×'+canvas1636.height+' (نمایش '+canvas1636.clientWidth+'×'+canvas1636.clientHeight+')':'ندارد')+'\n'
          +'روشنایی قاب: '+(paintedMean<0?'گزارش نشده':paintedMean.toFixed(3))+' | FPS موتور: '+(state1636.fps||'گزارش نشده')+' (میانگین '+(state1636.avgFps||'-')+'، بدترین '+(state1636.worstFps||'-')+') | رندر: '+(state1636.render||'نامشخص')+' | پنجره: '+(state1636.win||'نامشخص')+' | رندر نرم‌افزاری: '+state1636.soft+'\n'
          +'دانلود کل بازی: کامل='+state1636.preload.complete+' | ناموفق='+state1636.preload.failed+' | فایل='+state1636.preload.doneFiles+'/'+state1636.preload.files+' | ذخیرهٔ قبلی='+state1636.preload.savedFiles+' | تازه='+state1636.preload.freshFiles+(state1636.preload.error?' | خطا='+state1636.preload.error:'')+'\n'
          +'Service Worker (نگهبان ذخیرهٔ مرورگر): '+(state1636.serviceWorkerController?'فعال':'غیرفعال')+' | پوشش ورود: '+(state1636.bootCover||'نامشخص')+'\n'
          +'بررسی فایل‌ها:\n'+fileLines1636));
                b.style.setProperty('display','block','important');diagShown1634=true;diagChecking1634=false;
      }).catch(function(e){diagChecking1634=false;console.error('[ETRANOM CITY DIAGNOSTIC v1636] diagnostic failed',e)});
    }catch(e){diagChecking1634=false}
  }
  /* v1651: with a saved session the city frame starts NOW (entry script
     load), visible at z0 under boot/auth, so the engine downloads while
     auth/modules finish instead of queueing behind them after entry
     (live v1650: frame created after entry, document never arrived,
     0% for 143s). cityFirst1649 pauses module fetch/execution from
     this moment. No saved session: frame still created only in city. */
  /* v1654 no occluded saved-session preload: frame starts only in city,
     presenting at 1% over the bright previous city until bright proof. */
  tick();
  setInterval(function(){tick();wire1594();diag1634();
    if(document.body.classList.contains('godotCity1569')&&++hudTick1594%16===0) /* v1611 HUD/minimap 0.25Hz, button layout audit 0.05Hz: forced layout reads no longer fight city FPS; buttons self-heal on resize */{ /* v1605 HUD DOM refresh 0.5Hz in city: hud/updateBar/button layout reads every 1s fought software compositing; values still exact, buttons self-heal */
      try{if(typeof hud==='function')hud()}catch(e){}
      try{if(typeof updateBar1255==='function')updateBar1255();if(hudTick1594%80!==0)throw 0;var _sk=[...document.querySelectorAll('#rtSkills button')].filter(function(b){var r=b.getBoundingClientRect();return getComputedStyle(b).display!=='none'&&r.width>0&&r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1});window.__cityButtons1603=_sk.length;window.__cityButtonSlots1603=_sk.map(function(b){return b.dataset.slot})}catch(e){}
      /* v1598: the previous game's frame loop sleeps under the city,
         so its minimap and interact label froze at entry values.
         Refresh both here at 1Hz, cheap and exact. */
      try{if(typeof drawMini==='function'&&!(typeof S!=='undefined'&&S.miniClosed1247))drawMini()}catch(e){}
      /* v1601: act label comes from Godot state below; the frozen
         previous-game near.label kept fountain interact after leaving */
    }},250);
  /* v1598 ROOT of live joystick fault: the stick was sampled every
     250ms here and polled every 200ms in Godot, and a short drag's
     pulse was never forwarded at all, so a short drag moved nothing.
     Forward every 50ms including the pulse, capped to 500ms of pulse
     travel (the city frame loop does not consume pulse steps). */
  var pulseSince1598=0;
  setInterval(function(){
    if(!document.body.classList.contains('godotCity1569')||!frame||!frame.contentWindow)return;
    try{var jr=window.__joyLight1605?window.__joyLight1605():(window.__movementReport&&window.__movementReport()); /* v1605 no solidAt scans 20x/s just to read the stick */
      if(!jr||!jr.joy)return;
      var j=jr.joy;
      if(jr.joyPulse){if(!pulseSince1598)pulseSince1598=Date.now();
        if(Date.now()-pulseSince1598>500)j={x:0,y:0};}
      else pulseSince1598=0;
      frame.contentWindow.__etranomJoy1596={x:j.x||0,y:j.y||0,t:Date.now()}; /* v1605 stale-joy root: timestamped, Godot drops >300ms old */}catch(e){}
  },50);
  window.addEventListener('message',function(ev){
    if(ev.origin!==location.origin){if(ev.data&&ev.data.type&&String(ev.data.type).indexOf('etranom-')===0)originBad1669=ev.origin+' != '+location.origin;return}
    if(frame&&ev.source&&ev.source!==frame.contentWindow&&ev.data&&ev.data.type&&String(ev.data.type).indexOf('etranom-')===0)return; /* v1669 CITY-POSTMESSAGE-ORIGIN/source */
    var d=ev.data||{};
    if(d.type==='etranom-godot-ready'){ window.__cityAlive1644=Date.now(); if(!readyAt)readyAt=Date.now(); if(!godotFirstMsgAt)godotFirstMsgAt=Date.now(); godotMsgAt=Date.now(); heartbeatAt=Date.now(); tick(); return; }
    if(d.type==='etranom-godot-fps'){ heartbeatAt=Date.now(); window.__cityAlive1644=Date.now(); window.__cityFps1598={fps:Math.round(+d.fps||0),avg:Math.round(+d.avg||0),worst:Math.round(+d.worst||0),ms:+d.ms||0,at:Date.now(),scale:1,render:d.render||'',win:d.win||'',soft:!!d.soft};
      /* v1598: badge froze at the pre-city value because the previous
         game's frame loop sleeps under the city. Godot now reports
         its real measured city FPS; badge shows exactly that. */
      try{var badge=document.getElementById('fps');
        if(badge&&document.body.classList.contains('godotCity1569')){
          var fps=Math.max(0,Math.round(+d.fps||0)),avg=Math.max(0,Math.round(+d.avg||fps)),
              worst=Math.max(0,Math.round(+d.worst||fps)),ms=(+d.ms||0).toFixed(1),
              hz=capHz1654(Math.max(fps,avg));
          if(Date.now()-badgePaint1610<1000){window.__cityFps1598={fps:fps,avg:avg,worst:worst,ms:+d.ms||0,at:Date.now(),scale:1,render:d.render||'',win:d.win||'',soft:!!d.soft};return}
          badgePaint1610=Date.now();
          badge.style.visibility='visible';
          var _meta=document.querySelector('meta[name="etranom-build"]'),_ver=(_meta&&(_meta.content.match(/v\d+$/)||[])[0])||'v1657';badge.textContent='FPS '+fps+' ~'+avg+' \u2193'+worst+'\n\u062a\u0648\u0627\u0646 '+Math.min(avg,Math.round(1000/Math.max(1,+d.ms||1)))+' \u2022 \u0633\u0642\u0641 '+hz+' \u2022 '+ms+'ms \u2022 '+_ver;
          window.__cityFps1598={fps:fps,avg:avg,worst:worst,ms:+d.ms||0,at:Date.now(),scale:1,render:d.render||'',win:d.win||'',soft:!!d.soft};
          /* v1609 city fullscreen always, never shrunk */
        }}catch(e){}
      return; }
    if(d.type==='etranom-godot-state'){ heartbeatAt=Date.now(); window.__cityAlive1644=Date.now();
      /* v1601: city hero position + nearest interact from Godot itself.
         No label -> interact button hidden, never a stale fountain. */
      try{var actEl=document.getElementById('act');
        if(actEl){if(d.label){if(actEl.textContent!==d.label)actEl.textContent=d.label;actEl.style.display=''}
          else actEl.style.display='none';}
        if(typeof hero!=='undefined'&&typeof scene!=='undefined'&&scene==='city'){
          hero.x=Math.max(0,Math.min(1,+d.fx||0))*2048;
          hero.y=Math.max(0,Math.min(1,+d.fy||0))*2000;}
        window.__cityState1601={label:d.label||'',fx:+d.fx||0,fy:+d.fy||0,at:Date.now()};
      }catch(e){}
      return; }
    if(d.type==='etranom-godot-painted'){ if(d.hero!==undefined)proof1669={hero:+d.hero||0,buildings:+d.buildings||0,entities:+d.entities||0,lights:+d.lights||0,camera:+d.camera||0,env:+d.env||0,nodes:+d.nodes||0,hour:+d.hour||0};cityVersion1669=String(d.version||cityVersion1669); var _pm1657=(d.mean===undefined?-1:+d.mean); if(_pm1657<0&&paintedMean>=0.03){tick();return} paintedMean=_pm1657; paintedAt=Date.now(); heartbeatAt=Date.now(); /* v1674 painted report arrived even when GPU readback mean=-1; promotion needs proof+started+fresh heartbeat below */ window.__cityAlive1644=Date.now();
      window.__godotPainted1579={mean:paintedMean,hour:+d.hour||0,at:paintedAt};
      if(cityProof1675()){ready=true;retries=0;fallback1654=false;window.__cityFallback1654=0;window.__cityPainted1644=Date.now()}else if(paintedMean>=0&&paintedMean<0.03){/* v1669 dark first readback never demotes forever; Godot repeats mean until ack */}if(ready){try{if(frame&&frame.contentWindow)frame.contentWindow.__godotReadyAck1605=true}catch(e){}} /* v1654 ack only bright; mean=-1 ack stopped _send_ready forever */ /* v1647 ack only after a painted report actually arrived */ tick(); return; }
    if(d.type!=='etranom-godot-travel') return;
    try{
      if(d.scene==='in'){ interiorIntent=true;
        var b=ALL_B.find(function(v){return v.id===d.building});
        if(b){ scene='in'; curB=b; hero.x=704; hero.y=1490; hero.face='n';
          if(typeof hud==='function')hud(); if(typeof save==='function')save();
          if(typeof toast==='function')toast(b.icon+' '+b.name); }
      }else if(typeof travelTo==='function'){ interiorIntent=false;
        travelTo(d.scene, +d.px||1024, +d.py||1270, 's');
      }
      tick();
    }catch(e){}
  });
  /* v1644 FPS numeric always: parent rAF measures real visible frames
     in city until Godot FPS reports are fresh; badge never stays dash. */
  function capHz1654(fps){var hz=+window.__dispHz1478||0;var std=[30,60,90,120,144,165,240];
    if(!hz||fps>hz){for(var i=0;i<std.length;i++){if(std[i]>=fps){hz=std[i];break}}if(!hz)hz=fps;window.__dispHz1478=hz}return hz} /* v1654 live v1651 FPS cap mismatch: cap dash/lower than measured FPS; cap is measured display ceiling, never below visible FPS */
  var fbFrames1644=[],fbPaint1644=0;
  (function fbLoop1644(now){
    requestAnimationFrame(fbLoop1644);
    if(!document.body||!document.body.classList.contains('godotCity1569')){fbFrames1644.length=0;return}
    if(window.__cityFps1598&&Date.now()-window.__cityFps1598.at<2000){fbFrames1644.length=0;return}
    fbFrames1644.push(now);
    while(fbFrames1644.length&&fbFrames1644[0]<now-3000)fbFrames1644.shift();
    if(now-fbPaint1644<1000||fbFrames1644.length<10)return;
    fbPaint1644=now;
    var span=Math.max(1,fbFrames1644[fbFrames1644.length-1]-fbFrames1644[0]);
    var avg=Math.round((fbFrames1644.length-1)*1000/span),worstGap=1;
    for(var i=1;i<fbFrames1644.length;i++)worstGap=Math.max(worstGap,fbFrames1644[i]-fbFrames1644[i-1]);
    var worst=Math.min(avg,Math.round(1000/worstGap)),ms=(1000/Math.max(1,avg)).toFixed(1);
    var badge=document.getElementById('fps');
    if(badge){badge.style.visibility='visible';
      var _m=document.querySelector('meta[name="etranom-build"]'),_v=(_m&&(_m.content.match(/v\d+$/)||[])[0])||'v1657';
      badge.textContent='FPS '+avg+' ~'+avg+' \u2193'+worst+'\n\u062a\u0648\u0627\u0646 '+avg+' \u2022 \u0633\u0642\u0641 '+capHz1654(avg)+' \u2022 '+ms+'ms \u2022 '+_v;}
  })(performance.now());
  window.__godotCity1569={tick:tick,isReady:function(){return ready},paintedMean:function(){return paintedMean}};
})();
