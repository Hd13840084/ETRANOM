/* v936 outside performance/visibility root, no new content.
   v934/v935 camera-culled the depth-extra chain and its
   ground strips, but drawOutside also pushes
   envDepthEntities(cam) directly: that list is built with a
   radius up to 980px around the camera centre, so hundreds
   of off-camera env sprites (shadow + rotation + atlas blit
   each) were still drawn every frame outside, stealing the
   frame from bodies. Cull that list to the real camera
   rectangle with a sprite margin; the collision key set
   (keys894) is preserved untouched, and other scenes keep
   their exact old behaviour. The plot entrance path no
   longer erases the main canvas (see v902 maskedPath902).
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  const prevEnv936=typeof envDepthEntities==='function'?
    envDepthEntities:null;
  let stats936={input:0,output:0,envCulled:0};
  if(prevEnv936)envDepthEntities=function(cam){
    const rows=prevEnv936(cam)||[];
    if(scene!=='outside'||!cam)return rows;
    const vw=cam.viewW||1240,vh=cam.viewH||760;
    const x0=cam.x-vw/2-180,x1=cam.x+vw/2+180;
    const y0=cam.y-vh/2-60,y1=cam.y+vh/2+180;
    const kept=rows.filter(e=>e&&
      (e.x===undefined||(e.x>=x0&&e.x<=x1))&&
      e.y>=y0&&e.y<=y1);
    kept.keys894=rows.keys894;
    stats936={input:rows.length,output:kept.length,
      envCulled:rows.length-kept.length};
    return kept;
  };
  window.__outsideLiveFaults936={
    envCameraCull:true,envKeysPreserved:true,
    pathMaskCached:true,mainCanvasEraseDeleted:true,
    stats936:()=>stats936,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
