/* v935 outside performance/visibility root, no new content.
   v934 camera-culled normal depth entities but kept every
   ground strip (y=-1e9+...) unconditionally: avenues,
   streets, hall forecourts and gathering grounds near the
   980px near-filter still ran their gradient + stone-pattern
   fills every frame even when wholly off camera, stealing
   the frame from bodies. Ground strips now carry their real
   drawn bounds (gx0/gx1/gy0/gy1 from v915/v916/v917/v921)
   and only strips intersecting the camera are drawn. Long
   avenues/streets use their full drawn extent, so a visible
   strip whose centre is off camera is never culled. Strips
   without bounds keep the old behaviour. No extra
   button/state/SQL; rich-city v291 NOT applied; Eron
   resources untouched. */
(function(){
  const prevDepth935=window.__depthExtra852;
  let stats935={input:0,output:0,groundCulled:0};
  window.__depthExtra852=function(){
    const out=prevDepth935?prevDepth935():[];
    if(scene!=='outside')return out;
    const zoom=(typeof S!=='undefined'&&
      [.8,1,1.25].includes(S.zoom))?S.zoom:1;
    const viewW=(W<H?880:1240)/zoom;
    const viewH=viewW*H/Math.max(1,W);
    const vx0=hero.x-viewW/2-40,vx1=hero.x+viewW/2+40;
    const vy0=hero.y-70-viewH/2-40,vy1=hero.y-70+viewH/2+40;
    let culled=0;
    const kept=out.filter(e=>{
      if(!e||e.y>=-1e8)return true;
      if(typeof e.gx0!=='number')return true;
      const visible=e.gx1>=vx0&&e.gx0<=vx1&&
        e.gy1>=vy0&&e.gy0<=vy1;
      if(!visible)culled++;
      return visible;
    });
    stats935={input:out.length,output:kept.length,
      groundCulled:culled};
    return kept;
  };
  window.__outsideLiveFaults935={
    groundBoundsCull:true,longStripExtentKept:true,
    stats935:()=>stats935,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
