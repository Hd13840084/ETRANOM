/* v1796 ash-temper edge actually burns down in live in-map combat.
   Root verified in code: «آب‌دادن خاکستر» (ash-wear-v211) sells a
   temporary +3 attack edge "for N rounds" (temper, cap 500), and
   heroStats adds +3 while temper>0. The only place temper ever
   decreased was the old card battle in main.js
   (wearTick(a); if(w.temper>0)w.temper--). Live Albion-like
   in-map combat (danger-separate damageFoe1255) calls wearTick
   on every landed hit but nothing there — or anywhere else in
   the repo — decrements temper. So in the real battle the
   temporary edge was permanent: temper once, +3 forever, the
   panel's "for N rounds" was false, and re-tempering only
   stacked toward a cap that never drained.
   Fix, ETRANOM-distinct: wrap wearTick original exactly once;
   outside card battle (live map combat) each landed hit burns
   exactly one temper round, floored at 0, saved like the wear
   itself. Inside card battle nothing changes — main.js already
   decrements there, so no double burn. Panel, prices, wear
   rates and the +3 edge are untouched. Any fault falls back to
   the original wearTick untouched.
   No new HUD/menu button, loop, SQL, gradient or blur. */
(function(){
'use strict';
/* pure: burn one temper round on a wear state, floor 0;
   returns rounds actually burned (0 or 1) */
function temperStep1796(w){
 if(!w||typeof w!=='object')return 0;
 const t=Math.floor(+w.temper);
 if(!isFinite(t)||t<=0){if(w.temper!==0&&isFinite(t))w.temper=0;
  return 0}
 w.temper=Math.min(500,t)-1;
 return 1;
}
try{
 if(typeof wearTick==='function'){
  const prevWearTick1796=wearTick;
  wearTick=function(action){
   const out=prevWearTick1796.apply(this,arguments);
   try{
    const inCard=(typeof battle!=='undefined'&&!!battle);
    if(!inCard&&typeof wearState==='function'){
     if(temperStep1796(wearState())&&
        typeof save==='function')save();
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__temperLive1796={
  temperStep:temperStep1796,
  extraButton:false,newSql:false};
}catch(e){}
})();
