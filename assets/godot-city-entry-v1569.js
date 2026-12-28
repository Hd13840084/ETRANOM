/* v1569 Ash City in Godot inside the previous game: login/signup exactly
   as before; after entry, when the hero is in Ash City the integrated
   Godot city covers the screen. The city preloads hidden and only shows
   when Godot reports ready, so the first frame is never empty green.
   Gate/door travel continues in the same game, account, hero and save. */
(function(){
  var frame=null, shown=false, ready=false, overlay=null, enteredOnce=false, interiorIntent=false;
  var frameState1608=''; /* v1609 measured: v1608 shrunk city box still live FPS8-10, so final composite pixels were NOT root; city stays fullscreen always. Root is parent page work under city: non-HUD layers only visibility:hidden still styled/animated + two parent rAF loops. Fix below: display:none non-HUD + parent loops sleep in city. */
  var loadStart=Date.now(), retries=0, paintedMean=-1, paintedAt=0, blackRetries=0, readyAt=0, citySince=0, highPctSince=0, cityLatched=false, latchGraceUntil=0, lastProgress=-1, lastProgressAt=Date.now(), progressPct=0, fullAt=0;
  /* v1569 root of the >5min stuck loading: the ready listener was added
     AFTER the iframe was created, so a fast/cached Godot ready message
     was lost forever and the overlay never lifted. Register first, and
     Godot now repeats ready until acknowledged by visibility. */
  window.__godotReady1569=function(){ if(!readyAt)readyAt=Date.now(); try{if(frame&&frame.contentWindow)frame.contentWindow.__godotReadyAck1605=true}catch(e){} };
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
    overlay.style.cssText='position:fixed;inset:0;z-index:61;pointer-events:none;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,#3a2560 0%,#1d1433 55%,#100a20 100%);color:#ffe9b8;font:700 22px system-ui,sans-serif;text-align:center';
    overlay.textContent='شهر خاکستر · در حال بارگذاری…';
    document.body.appendChild(overlay);
    return overlay;
  }
  function ensure(){
    if(frame) return frame;
    frame=document.createElement('iframe');
    frame.id='godotCity1569';
    var soft1605=false;try{var _c1605=document.createElement('canvas'),_gl1605=_c1605.getContext('webgl2')||_c1605.getContext('webgl'),_ex1605=_gl1605&&_gl1605.getExtension('WEBGL_debug_renderer_info'),_rn1605=_ex1605?String(_gl1605.getParameter(_ex1605.UNMASKED_RENDERER_WEBGL)):'';
    soft1605=/swiftshader|llvmpipe|software|angle \(google/i.test(_rn1605);window.__softwareRenderer1605=soft1605;window.__renderer1605=_rn1605}catch(e){}
    frame.src='godot-city/?v=1635' /* v1635 relative: absolute /godot-city 404s under project path /ETRANOM/ */+(soft1605?'&soft=1':'') /* v1605 measured live FPS3-8: software WebGL gets a lower initial fill cap, real GPUs keep the sharp cap */;
    frame.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;border:0;z-index:0;visibility:visible;pointer-events:none;background:#14101f;image-rendering:pixelated';/* v1609 fullscreen always */ /* v1605 nearest upscale: bilinear full-screen upscale is costly on software compositors, pixel detail stays sharp */
    frame.setAttribute('allow','fullscreen');
    document.body.appendChild(frame);
    return frame;
  }
  window.addEventListener('message',function(ev){
    if(ev.origin===location.origin&&ev.data&&ev.data.type==='etranom-godot-ready'){if(!readyAt)readyAt=Date.now();try{if(frame&&frame.contentWindow)frame.contentWindow.__godotReadyAck1605=true}catch(e){}}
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
      if(canvas&&progressPct>=90){ if(!highPctSince)highPctSince=Date.now(); }else highPctSince=0;
      if(canvas&&((st&&(st.style.display==='none'||st.offsetParent===null))||progressPct>=98||(highPctSince&&Date.now()-highPctSince>5000))){if(!readyAt)readyAt=Date.now();}
      var notice=d.getElementById('status-notice');
      if(notice&&notice.textContent&&notice.offsetParent!==null)window.__godotCityError1574=notice.textContent;
    }catch(e){}
  }
  function setFrame1608(key,vis,z,pe){
    if(frameState1608===key)return;frameState1608=key;
    frame.style.visibility=vis;frame.style.zIndex=z;frame.style.pointerEvents=pe;
  }
  function tick(){
    migrateEntry();
    try{
      var _ag1605=document.getElementById('authGate'),_cg1605=document.getElementById('createGate');var gateShown=!!((_ag1605&&_ag1605.classList.contains('show'))||(_cg1605&&_cg1605.classList.contains('show'))); /* v1605 no querySelectorAll+offsetParent layout reads 4x/s over the city */
      var inCity = !!window.__entered1272 && typeof scene!=='undefined' && scene==='city' && !gateShown;
      /* latch: once the city has shown, a transient scene/cover flip must
         never bring the loading cover back over it (live v1569 fault) */
      if(inCity&&ready){cityLatched=true;latchGraceUntil=Date.now()+5000;}
      if(!inCity&&cityLatched&&window.__entered1272&&!gateShown&&Date.now()<latchGraceUntil)inCity=true;
      if(!inCity)cityLatched=false;
      var gateOpen=!window.__entered1272&&!!((_ag1605&&!_ag1605.classList.contains('hidden'))||(_cg1605&&_cg1605.classList.contains('show')));
      if(inCity){
        ensure();
        /* v1579 black-canvas watchdog (live v1575: 100% then black page):
           the city frame only covers the screen after Godot reports a
           painted frame with real brightness. Ready-but-black for 8s ->
           one automatic reload retry; still black -> previous game city
           stays playable, never a black trap. */
        if(readyAt&&paintedMean<0.03&&Date.now()-readyAt>8000&&blackRetries<1){
          blackRetries++;readyAt=0;paintedMean=-1;
          window.__godotCityBlack1579={retry:blackRetries,at:Date.now()};
          if(frame)frame.src='godot-city/?v=1635' /* v1635 relative: absolute /godot-city 404s under project path /ETRANOM/ */+(window.__softwareRenderer1605?'&soft=1':'')+'&cb='+Date.now();
        }
        if(paintedMean>=0.03)ready=true;
        if(ready){
          setFrame1608('city','visible','60','auto');document.body.classList.remove('godotCityLoading1574'); ensureOverlay().style.display='none'; cover(false);
          document.body.classList.add('godotCity1569');
          window.__godotCityShown1569=true;
        }else{
          readProgress();cover(false);
          if(!citySince)citySince=Date.now();
          var waited=Math.round((Date.now()-citySince)/1000);
          if(waited>=15){
            /* v1577 ENTRY FIX (Eron: entry/loading broken): never trap
               the player behind the city loading cover. After 15s the
               previous game city is playable again (main frame paints,
               overlay gone) while Godot keeps loading behind it; the
               moment it is ready the redesigned city takes over. */
            setFrame1608('behind','visible','0','none');
            ensureOverlay().style.display='none';document.body.classList.remove('godotCityLoading1574');
            document.body.classList.remove('godotCity1569');
            window.__godotCityShown1569=false;
          }else{
            setFrame1608('loading','visible','59','none');ensureOverlay().style.display='flex';document.body.classList.add('godotCityLoading1574');
            window.__godotCityShown1569=true;
            overlay.textContent='شهر خاکستر · در حال بارگذاری… '+(progressPct?progressPct+'٪ · ':'')+waited+' ثانیه';
          }
          /* v1575 ROOT of the 316s hang: this used to reset frame.src
             every 35s, restarting the ~31MB wasm+pck download before it
             could ever finish on a slow link. Never restart while the
             download progresses; one retry only after 90s with zero
             progress, and the preload below starts at page load so most
             of the download overlaps unified loading and login. */
          /* v1577: download is NEVER restarted and the counter NEVER
             resets while in the city — the 86%/98% reset cycle is gone.
             The 15s playable fallback above keeps entry working while
             the city finishes behind it. */
        }
        shown=true;
      }else{
        if(window.__authReady1098||window.__entered1272)ensure();
        if(frame){setFrame1608(ready?'hidden':'preload',ready?'hidden':'visible','0','none');}document.body.classList.remove('godotCityLoading1574');
        ensureOverlay().style.display='none';
        document.body.classList.remove('godotCity1569');
        window.__godotCityShown1569=false;
        /* unified loading cover from first paint until entry or login form;
           never an empty green frame */
        cover(!window.__entered1272 && !gateOpen);
        shown=false;citySince=0;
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
   +':not(#rt1255):not(#rtSkills):not(#toast):not(#panelWrap):not(#onlineBadge):not(#act):not(#joy):not(#mini):not(#fps)'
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

  /* v1634 Eron: if the city is black or never loads, the game itself
     must say exactly why. Isolated diagnostic: it only reads state and
     file headers, never changes city/entry/design behaviour. */
  var diagSince1634=0,diagShown1634=false,diagChecking1634=false;
  function diagHide1634(){var b=document.getElementById('cityDiag1634');if(b)b.style.display='none'}
  function diag1634(){
    try{
      var inCity=!!window.__entered1272&&typeof scene!=='undefined'&&scene==='city';
      if(!inCity){diagSince1634=0;diagHide1634();return}
      if(paintedMean>=0.03){diagHide1634();return}
      if(!diagSince1634)diagSince1634=Date.now();
      if(Date.now()-diagSince1634<12000||diagShown1634||diagChecking1634)return;
      diagChecking1634=true;
      var urls1634=['assets/preload-manifest-v1635.json?v=1635','godot-city/?v=1635','godot-city/index.js','godot-city/index.pck','godot-city/index.wasm'];
      Promise.all(urls1634.map(function(u){
        return fetch(u,{cache:'no-store',headers:{'Range':'bytes=0-63'}}).then(function(r){
          return r.text().then(function(t){return {url:u,status:r.status,type:r.headers.get('content-type')||'',head:t.slice(0,32)}})
        }).catch(function(e){return {url:u,status:0,type:'',head:'',error:String(e&&e.message||e)}})
      })).then(function(files1634){
        var bad1634=files1634.filter(function(f){
          return !f.status||f.status>=400||((/index\.(js|pck|wasm)$/.test(f.url)||/manifest/.test(f.url))&&/^\s*<!doctype/i.test(f.head));
        });
        var fps1634=window.__cityFps1598||{},pre1634=window.__preload1578||{};
        var cover1634=document.getElementById('bootCover1569');
        var state1634={
          build:(document.querySelector('meta[name="etranom-build"]')||{}).content||'',
          scene:(typeof scene!=='undefined'?scene:''),entered:!!window.__entered1272,
          frame:!!frame,frameSrc:frame?frame.src:'',frameVisibility:frame?frame.style.visibility:'',
          frameZ:frame?frame.style.zIndex:'',progress:progressPct,readyAt:readyAt||0,
          paintedMean:paintedMean,paintedAt:paintedAt||0,fps:fps1634.fps||0,render:fps1634.render||'',
          engineError:window.__godotCityError1574||'',bootCover:cover1634?cover1634.style.display:'',
          preloadComplete:!!pre1634.complete,preloadFailed:pre1634.failed||0,
          serviceWorker:!!(navigator.serviceWorker&&navigator.serviceWorker.controller),files:files1634
        };
        var cause1634='';
        if(bad1634.length)cause1634='فایل شهر روی سرور کامل نیست یا انتشار ناقص است: '+bad1634.map(function(f){return f.url+' ['+f.status+' '+(f.type||f.error||'')+']'}).join('، ');
        else if(state1634.engineError)cause1634='خطای موتور شهر: '+state1634.engineError;
        else if(!frame)cause1634='قاب شهر اصلاً ساخته نشده است.';
        else if(!readyAt&&progressPct<98)cause1634='بارگذاری موتور شهر در '+progressPct+'٪ گیر کرده و آماده نشده است.';
        else if(paintedMean>=0&&paintedMean<0.03)cause1634='موتور شهر قاب سیاه می‌فرستد؛ روشنایی قاب '+paintedMean.toFixed(3)+' است.'+(state1634.fps?' موتور زنده است و FPS آن '+state1634.fps+' است، پس مشکل ارائهٔ بوم شهر است.':'');
        else if(readyAt)cause1634='موتور آماده شده ولی قاب روشن شهر گزارش نشده است؛ مشکل ارائهٔ بوم شهر است.'+(state1634.fps?' FPS موتور '+state1634.fps+' است.':'');
        else cause1634='شهر آماده نشده و علت از وضعیت زیر مشخص است.';
        state1634.cause=cause1634;window.__cityDiag1634=state1634;
        console.error('[ETRANOM CITY DIAGNOSTIC v1634] '+cause1634,state1634);
        var b=document.getElementById('cityDiag1634');
        if(!b){b=document.createElement('div');b.id='cityDiag1634';
          b.style.cssText='position:fixed;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top,0px));z-index:300;background:#3b0714f2;color:#fff;border:2px solid #ff5a5a;border-radius:14px;padding:12px 14px;font:700 14px/1.8 system-ui,sans-serif;text-align:right;box-shadow:0 8px 30px #000c';
          b.addEventListener('click',function(){b.style.display='none'});document.body.appendChild(b)}
        b.textContent='⚠️ خطای شهر خاکستر: '+cause1634+' | نسخه '+state1634.build+' | پیشرفت '+progressPct+'٪ | روشنایی '+(paintedMean<0?'گزارش نشده':paintedMean.toFixed(3))+' | FPS '+(state1634.fps||'گزارش نشده')+' | برای بستن بزن.';
        b.style.display='block';diagShown1634=true;diagChecking1634=false;
      }).catch(function(e){diagChecking1634=false;console.error('[ETRANOM CITY DIAGNOSTIC v1634] diagnostic failed',e)});
    }catch(e){diagChecking1634=false}
  }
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
    if(ev.origin!==location.origin) return;
    var d=ev.data||{};
    if(d.type==='etranom-godot-ready'){ if(!readyAt)readyAt=Date.now(); tick(); return; }
    if(d.type==='etranom-godot-fps'){
      /* v1598: badge froze at the pre-city value because the previous
         game's frame loop sleeps under the city. Godot now reports
         its real measured city FPS; badge shows exactly that. */
      try{var badge=document.getElementById('fps');
        if(badge&&document.body.classList.contains('godotCity1569')){
          var fps=Math.max(0,Math.round(+d.fps||0)),avg=Math.max(0,Math.round(+d.avg||fps)),
              worst=Math.max(0,Math.round(+d.worst||fps)),ms=(+d.ms||0).toFixed(1),
              hz=window.__dispHz1478||'—';
          if(Date.now()-badgePaint1610<1000){window.__cityFps1598={fps:fps,avg:avg,worst:worst,ms:+d.ms||0,at:Date.now(),scale:1,render:d.render||'',win:d.win||'',soft:!!d.soft};return}
          badgePaint1610=Date.now();
          badge.style.visibility='visible';
          var _meta=document.querySelector('meta[name="etranom-build"]'),_ver=(_meta&&(_meta.content.match(/v\d+$/)||[])[0])||'v1635';badge.textContent='FPS '+fps+' ~'+avg+' \u2193'+worst+'\n\u062a\u0648\u0627\u0646 '+Math.min(avg,Math.round(1000/Math.max(1,+d.ms||1)))+' \u2022 \u0633\u0642\u0641 '+hz+' \u2022 '+ms+'ms \u2022 '+_ver;
          window.__cityFps1598={fps:fps,avg:avg,worst:worst,ms:+d.ms||0,at:Date.now(),scale:1,render:d.render||'',win:d.win||'',soft:!!d.soft};
          /* v1609 city fullscreen always, never shrunk */
        }}catch(e){}
      return; }
    if(d.type==='etranom-godot-state'){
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
    if(d.type==='etranom-godot-painted'){ paintedMean=+d.mean||0; paintedAt=Date.now();
      window.__godotPainted1579={mean:paintedMean,hour:+d.hour||0,at:paintedAt};
      if(paintedMean>=0.03){ready=true;retries=0} tick(); return; }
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
  window.__godotCity1569={tick:tick,isReady:function(){return ready},paintedMean:function(){return paintedMean}};
})();
