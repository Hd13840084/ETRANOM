/* v258 FPS: envPropsAround filtered+sorted the whole scene list on every
   draw and every solidAt collision probe. Cache the capped, y-sorted list
   per scene + 160px cell + radius; it refreshes as the hero crosses a cell,
   so density caps, depth order and footprint collision are unchanged. */
(function(){
  const orig=envPropsAround;
  const cache=new Map();
  envPropsAround=function(cx,cy,rad){
    const k=scene+'|'+Math.floor(cx/160)+'|'+Math.floor(cy/160)+'|'+rad;
    /* v283 multi-key cache: draw radius and collision radius alternate
       every frame and thrashed the single-entry cache */
    let cached=cache.get(k);
    if(cached){cache.delete(k);cache.set(k,cached)} /* v288 LRU refresh */
    if(!cached){cached=orig(cx,cy,rad);
      /* v288: evict oldest cells only; clearing all 65 entries at once
         made the next frames rebuild every nearby prop list. */
      while(cache.size>=96)cache.delete(cache.keys().next().value);
      cache.set(k,cached)}
    return cached;
  };
})();
