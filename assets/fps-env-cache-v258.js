/* v258 FPS: envPropsAround filtered+sorted the whole scene list on every
   draw and every solidAt collision probe. Cache the capped, y-sorted list
   per scene + 160px cell + radius; it refreshes as the hero crosses a cell,
   so density caps, depth order and footprint collision are unchanged. */
(function(){
  const orig=envPropsAround;
  let key='',cached=[];
  envPropsAround=function(cx,cy,rad){
    const k=scene+'|'+Math.floor(cx/160)+'|'+Math.floor(cy/160)+'|'+rad;
    if(k!==key){key=k;cached=orig(cx,cy,rad)}
    return cached;
  };
})();
