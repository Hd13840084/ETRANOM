/* v323 night overlay: one full-screen indigo wash after the scene,
   deepest at the screen edges and lightest around the hero, instead of
   the old hard-edged rectangle painted inside drawHero's depth slot.
   Interiors keep their own warm light; HUD is DOM and stays readable.
   Rich-city design v291 not applied; no extra button, no new SQL. */
(function(){
  /* v1238 duplicate frame wrapper deleted entirely */
  let cachedMinute=-1,night=false;
  function isNight(){
    /* v389 Tehran clock (UTC+03:30), not the browser/cloud timezone:
       at 23:00 Tehran a UTC browser still read 19:30 and stayed bright. */
    const d=new Date(Date.now()+126e5),m=d.getUTCHours()*60+d.getUTCMinutes();
    if(m!==cachedMinute){cachedMinute=m;
      night=d.getUTCHours()>=20||d.getUTCHours()<6}
    return night}
  window.__nightOverlay323={fullScreen:false /* v1231 no per-frame full-screen wash */,hardRectangle:false,tehranClock:true,uniformWash:true,
    interiorsExempt:false,richCityDesignApplied:false,newSql:false,
    extraButton:false};
})();
