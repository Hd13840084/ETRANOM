/* v323 night overlay: one full-screen indigo wash after the scene,
   deepest at the screen edges and lightest around the hero, instead of
   the old hard-edged rectangle painted inside drawHero's depth slot.
   Interiors keep their own warm light; HUD is DOM and stays readable.
   Rich-city design v291 not applied; no extra button, no new SQL. */
(function(){
  const prevFrame=frame;
  let cachedMinute=-1,night=false;
  function isNight(){
    const d=new Date(),m=d.getHours()*60+d.getMinutes();
    if(m!==cachedMinute){cachedMinute=m;
      night=d.getHours()>=20||d.getHours()<6}
    return night}
  frame=function(now){
    prevFrame(now);
    if(authOpen||scene==='in'||!isNight())return;
    x.save();
    x.setTransform(DPR,0,0,DPR,0,0);
    const r=Math.max(W,H)*.72;
    const g=x.createRadialGradient(W/2,H/2,r*.28,W/2,H/2,r);
    g.addColorStop(0,'rgba(16,20,60,.07)');
    g.addColorStop(.65,'rgba(14,18,58,.15)');
    g.addColorStop(1,'rgba(10,13,48,.26)');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    x.restore()};
  window.__nightOverlay323={fullScreen:true,hardRectangle:false,
    interiorsExempt:true,richCityDesignApplied:false,newSql:false,
    extraButton:false};
})();
