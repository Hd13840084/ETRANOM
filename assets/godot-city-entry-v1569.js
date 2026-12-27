/* v1569 Ash City in Godot inside the previous game: login/signup exactly
   as before; after entry, when the hero is in Ash City the integrated
   Godot city covers the screen. The city preloads hidden and only shows
   when Godot reports ready, so the first frame is never empty green.
   Gate/door travel continues in the same game, account, hero and save. */
(function(){
  var frame=null, shown=false, ready=false, overlay=null, enteredOnce=false, interiorIntent=false;
  var loadStart=Date.now(), retries=0, citySince=0, cityLatched=false, latchGraceUntil=0;
  /* v1569 root of the >5min stuck loading: the ready listener was added
     AFTER the iframe was created, so a fast/cached Godot ready message
     was lost forever and the overlay never lifted. Register first, and
     Godot now repeats ready until acknowledged by visibility. */
  window.__godotReady1569=function(){ ready=true; };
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
    overlay.style.cssText='position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,#3a2560 0%,#1d1433 55%,#100a20 100%);color:#ffe9b8;font:700 22px system-ui,sans-serif;text-align:center';
    overlay.textContent='شهر خاکستر · در حال بارگذاری…';
    document.body.appendChild(overlay);
    return overlay;
  }
  function ensure(){
    if(frame) return frame;
    frame=document.createElement('iframe');
    frame.id='godotCity1569';
    frame.src='/godot-city/?v=1571';
    frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:60;visibility:visible;pointer-events:none;background:#14101f';
    frame.setAttribute('allow','fullscreen');
    document.body.appendChild(frame);
    return frame;
  }
  window.addEventListener('message',function(ev){
    if(ev.origin===location.origin&&ev.data&&ev.data.type==='etranom-godot-ready')ready=true;
  });
  /* iframe is created only on first city entry and stays visible under
     the loading overlay: a visibility:hidden iframe is throttled by the
     browser and its wasm may never finish (stuck-cover root). */
  function tick(){
    migrateEntry();
    try{
      var gateShown=[...document.querySelectorAll('#authGate.show,#createGate.show')].some(function(e){return e.isConnected&&e.offsetParent!==null});
      var inCity = !!window.__entered1272 && typeof scene!=='undefined' && scene==='city' && !gateShown;
      /* latch: once the city has shown, a transient scene/cover flip must
         never bring the loading cover back over it (live v1569 fault) */
      if(inCity&&ready){cityLatched=true;latchGraceUntil=Date.now()+5000;}
      if(!inCity&&cityLatched&&window.__entered1272&&!gateShown&&Date.now()<latchGraceUntil)inCity=true;
      if(!inCity)cityLatched=false;
      var gateOpen=!window.__entered1272&&[...document.querySelectorAll('#authGate:not(.hidden),#createGate.show')].some(function(e){return e.isConnected&&e.offsetParent!==null});
      if(inCity){
        ensure();
        if(ready){
          frame.style.visibility='visible';frame.style.pointerEvents='auto'; ensureOverlay().style.display='none'; cover(false);
          document.body.classList.add('godotCity1569');
          window.__godotCityShown1569=true;
        }else{
          ensureOverlay().style.display='flex'; cover(false);
          /* previous game must not paint the old city underneath at
             single-digit FPS while Godot loads: that starved the wasm
             compile and was the 6-9 FPS root */
          window.__godotCityShown1569=true;
          if(!citySince)citySince=Date.now();
          var waited=Math.round((Date.now()-citySince)/1000);
          overlay.textContent='شهر خاکستر · در حال بارگذاری… '+waited+' ثانیه';
          if(waited>=35&&retries<2){retries++;citySince=Date.now();
            frame.src='/godot-city/?v=1571&r='+retries;}
        }
        shown=true;
      }else{
        if(frame){frame.style.visibility='hidden';frame.style.pointerEvents='none';}
        ensureOverlay().style.display='none';
        document.body.classList.remove('godotCity1569');
        window.__godotCityShown1569=false;
        /* unified loading cover from first paint until entry or login form;
           never an empty green frame */
        cover(!window.__entered1272 && !gateOpen);
        shown=false;
      }
    }catch(e){}
  }
  var style=document.createElement('style');
  style.textContent='body.godotCity1569>*:not(#godotCity1569):not(#godotCityLoading1569){visibility:hidden!important;content-visibility:hidden;pointer-events:none}';
  document.head.appendChild(style);
  function cover(show){
    var c=document.getElementById('bootCover1569');
    if(c) c.style.display=show?'flex':'none';
  }
  tick();
  setInterval(tick,250);
  window.addEventListener('message',function(ev){
    if(ev.origin!==location.origin) return;
    var d=ev.data||{};
    if(d.type==='etranom-godot-ready'){ ready=true; retries=0; tick(); return; }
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
  window.__godotCity1569={tick:tick,isReady:function(){return ready}};
})();
