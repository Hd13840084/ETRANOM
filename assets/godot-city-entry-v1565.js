/* v1565 Ash City in Godot inside the previous game: login/signup exactly
   as before; after entry, when the hero is in Ash City the Godot city
   (separate living entities, Eron approved design) covers the screen.
   Walking out a gate or into a building door continues in the same game,
   same account, hero and server save. Returning to Ash City shows it again. */
(function(){
  var frame=null, shown=false;
  function ensure(){
    if(frame) return frame;
    frame=document.createElement('iframe');
    frame.id='godotCity1565';
    frame.src='/godot-city/?v=1565';
    frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:60;display:none;background:#14101f';
    frame.setAttribute('allow','fullscreen');
    document.body.appendChild(frame);
    return frame;
  }
  function tick(){
    try{
      var inCity = !!window.__entered1272 && typeof scene!=='undefined' && scene==='city' && ![...document.querySelectorAll('#authGate.show,#createGate.show')].some(function(e){return e.isConnected&&e.offsetParent!==null});
      if(inCity && !shown){ ensure().style.display='block'; shown=true; }
      if(!inCity && shown && frame){ frame.style.display='none'; shown=false; }
    }catch(e){}
  }
  setInterval(tick,350);
  window.addEventListener('message',function(ev){
    if(ev.origin!==location.origin) return;
    var d=ev.data||{};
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
  window.__godotCity1565={tick:tick};
})();
