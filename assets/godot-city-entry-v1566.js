/* v1566 Ash City in Godot inside the previous game: login/signup exactly
   as before; after entry, when the hero is in Ash City the integrated
   Godot city covers the screen. The city preloads hidden and only shows
   when Godot reports ready, so the first frame is never empty green.
   Gate/door travel continues in the same game, account, hero and save. */
(function(){
  var frame=null, shown=false, ready=false, overlay=null;
  function ensureOverlay(){
    if(overlay) return overlay;
    overlay=document.createElement('div');
    overlay.id='godotCityLoading1566';
    overlay.style.cssText='position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,#3a2560 0%,#1d1433 55%,#100a20 100%);color:#ffe9b8;font:700 22px system-ui,sans-serif;text-align:center';
    overlay.textContent='شهر خاکستر · در حال بارگذاری…';
    document.body.appendChild(overlay);
    return overlay;
  }
  function ensure(){
    if(frame) return frame;
    frame=document.createElement('iframe');
    frame.id='godotCity1566';
    frame.src='/godot-city/?v=1566';
    frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:60;display:none;background:#14101f';
    frame.setAttribute('allow','fullscreen');
    document.body.appendChild(frame);
    return frame;
  }
  if(document.body) ensure(); else document.addEventListener('DOMContentLoaded',ensure);
  function tick(){
    try{
      var inCity = !!window.__entered1272 && typeof scene!=='undefined' && scene==='city' && ![...document.querySelectorAll('#authGate.show,#createGate.show')].some(function(e){return e.isConnected&&e.offsetParent!==null});
      if(inCity && !shown){
        ensure();
        if(ready){ frame.style.display='block'; ensureOverlay().style.display='none'; }
        else ensureOverlay().style.display='flex';
        shown=true;
      }else if(inCity && shown && ready && frame.style.display!=='block'){
        frame.style.display='block'; ensureOverlay().style.display='none';
      }else if(!inCity && shown){
        if(frame) frame.style.display='none';
        ensureOverlay().style.display='none';
        shown=false;
      }
    }catch(e){}
  }
  setInterval(tick,250);
  window.addEventListener('message',function(ev){
    if(ev.origin!==location.origin) return;
    var d=ev.data||{};
    if(d.type==='etranom-godot-ready'){ ready=true; tick(); return; }
    if(d.type!=='etranom-godot-travel') return;
    try{
      if(d.scene==='in'){
        var b=ALL_B.find(function(v){return v.id===d.building});
        if(b){ scene='in'; curB=b; hero.x=704; hero.y=1490; hero.face='n';
          if(typeof hud==='function')hud(); if(typeof save==='function')save();
          if(typeof toast==='function')toast(b.icon+' '+b.name); }
      }else if(typeof travelTo==='function'){
        travelTo(d.scene, +d.px||1024, +d.py||1270, 's');
      }
      tick();
    }catch(e){}
  });
  window.__godotCity1566={tick:tick,isReady:function(){return ready}};
})();
