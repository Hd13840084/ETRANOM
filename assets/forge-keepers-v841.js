/* v841 forge keepers: Bram (Ash City smith) and Roha (Ironhollow
   smelter) open the same Ash Forge panel from their own dialogue, so
   region recipes, the source pack and locked recipes are visible
   where the keeper stands. Live v838 fault: Roha dialogue showed
   only the 55-coin upgrade and her quest; no recipe/lock was seen.
   Existing panel row only, no extra HUD button, no new SQL. */
(function(){
  const prevServiceBtns841=serviceBtns;
  serviceBtns=function(b){
    let h=prevServiceBtns841(b);
    if(b&&(b.svc==='smith'||b.svc==='smelter'))
      h+='<button class="btn gold" onclick="showCraft()">'+
        '🔥 کورهٔ خاکستر — دستورها و قفل‌ها</button>';
    return h};
  window.__forgeKeepers841={bram:true,roha:true,
    lockedRecipesVisible:true,sourcePackAtForgeTop:true,
    extraHudButton:false,newSql:false,richCityV291Applied:false,
    interiorV721Applied:true};
})();
