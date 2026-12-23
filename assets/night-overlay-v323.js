/* v323 night overlay: one full-screen indigo wash after the scene,
   deepest at the screen edges and lightest around the hero, instead of
   the old hard-edged rectangle painted inside drawHero's depth slot.
   Interiors keep their own warm light; HUD is DOM and stays readable.
   Rich-city design v291 not applied; no extra button, no new SQL. */
(function(){
  const prevFrame=frame;
  let cachedMinute=-1,night=false;
  function isNight(){
    /* v389 Tehran clock (UTC+03:30), not the browser/cloud timezone:
       at 23:00 Tehran a UTC browser still read 19:30 and stayed bright. */
    const d=new Date(Date.now()+126e5),m=d.getUTCHours()*60+d.getUTCMinutes();
    if(m!==cachedMinute){cachedMinute=m;
      night=d.getUTCHours()>=20||d.getUTCHours()<6}
    return night}
  frame=function(now){
    prevFrame(now);
    if(authOpen||scene==='in'||!isNight())return;
    x.save();
    x.setTransform(DPR,0,0,DPR,0,0);
    /* v389 one uniform night wash; the old radial light centre read
       as a translucent patch and made 23:00 look half-bright. */
    x.fillStyle='rgba(10,14,54,.46)'; /* v464 real Tehran night, not twilight */x.fillRect(0,0,W,H);
    x.restore()};
  window.__nightOverlay323={fullScreen:true,hardRectangle:false,tehranClock:true,uniformWash:true,
    interiorsExempt:true,richCityDesignApplied:false,newSql:false,
    extraButton:false};
})();
