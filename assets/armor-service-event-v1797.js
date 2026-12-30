/* v1797 Bram's armor service finally emits its quest event
   (items/materials/drops/quests stage).
   Root verified in code: every paid city/settlement service in
   main.js svc() emits its real service event on success —
   stable->mount, smith->smith, inn->rest, alch/market->potion,
   clinic->heal, ench->ench, temple->bless, sell->sell, and the
   settlement armor services (Nima carpenter, Boran stone)
   emit event('armor'). The one exception was the Ash City
   smith's own armor service, svc('armor') «محکم کردن زره» at
   Bram: it took 50 coins and raised defBonus but emitted
   nothing. So an active armor quest or guest errand (event
   'armor') and the achievement event counter never advanced
   from the city smith, while the same work at a settlement
   completed them — the player paid, got the defense, and the
   quest stayed active with no explanation.
   Fix, ETRANOM-distinct: wrap svc original exactly once; only
   for k==='armor', and only when the service actually happened
   (coins or defBonus really changed — cap guard and failed
   payment change nothing), emit event('armor') once, exactly
   like the settlement armor services. Prices, +1 defense, cap
   5000, toasts and every other service are untouched; no
   double event for carpenter/stone (different k, they emit
   themselves). Any fault falls back to the original svc.
   No new HUD/menu button, loop, SQL, gradient or blur. */
(function(){
'use strict';
/* pure: did the armor service really happen between snapshots? */
function armorHappened1797(before,after){
 if(!before||!after)return false;
 return before.coins!==after.coins||
  before.defBonus!==after.defBonus;
}
function snap1797(){
 try{
  if(typeof S==='undefined'||!S)return null;
  return{coins:+S.coins||0,defBonus:+S.defBonus||0};
 }catch(e){return null}
}
try{
 if(typeof svc==='function'){
  const prevSvc1797=svc;
  svc=function(k,price){
   const before=k==='armor'?snap1797():null;
   const out=prevSvc1797.apply(this,arguments);
   try{
    if(k==='armor'&&armorHappened1797(before,snap1797())&&
       typeof event==='function')event('armor');
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__armorServiceEvent1797={
  armorHappened:armorHappened1797,
  extraButton:false,newSql:false};
}catch(e){}
})();
