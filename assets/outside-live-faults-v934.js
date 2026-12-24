/* v934 live-fault root fixes from the v933 outside check.
   Live: FPS ~2 standing/walking at the gathering, hero and
   NPC bodies vanishing behind fences, fence pieces large /
   repeated / floating over the lower scene, mirrored banded
   grass, huge turquoise ring over the plaza.
   Roots found in code, no new content:
   1) Only the v905/v918 caches handed out copies; the whole
      v911-v931 wrapper chain above them still rebuilt every
      frame (each layer scanning its prop tables and every
      hall), and the v929 guard kept entities up to 1050x820px
      away -- roughly triple the camera area -- so hundreds of
      off-camera env sprites were drawn every frame.
   2) The plot front fence band is a cached canvas (v905):
      the hero-inside-yard fade was baked at render time and
      was not in the cache key, so a band cached while the
      hero was outside stayed opaque and swallowed the hero
      and neighbours behind the fence.
   3) Collision probes ran the whole v911-v932 solidAt chain
      (dozens of prop-table scans) for every sim step; only
      the pre-v905 part was memoised.
   Fix here, outermost: whole depth chain cached per 160px
   hero cell (copy handed out, never the cache itself),
   tight camera cull, live front/back fence-band fade applied
   at blit time, and a short-lived memo over the full solidAt
   chain. Plaza/junction accent ellipse rings and full-width
   avenue/street overdraw are removed/clipped in v915/v916;
   lawn texture alpha lowered in v902; label cap tightened in
   map-root. No extra button/state/SQL; rich-city v291 NOT
   applied; Eron resources untouched. */
(function(){
  /* --- whole depth chain: cell cache + camera cull --- */
  const prevDepth934=window.__depthExtra852;
  let cache934=null,key934='',at934=0;
  let stats934={input:0,output:0,rebuilds:0};
  function houseSig934(){
    return typeof S!=='undefined'&&S.houseBuild?
      S.houseBuild.stage+'|'+
      JSON.stringify(S.houseBuild.delivered||{}):'';
  }
  window.__depthExtra852=function(){
    if(scene!=='outside'||!prevDepth934)
      return prevDepth934?prevDepth934():[];
    const key=Math.floor(hero.x/160)+'|'+
      Math.floor(hero.y/160)+'|'+W+'x'+H+'|'+
      (typeof S!=='undefined'?S.zoom:1)+'|'+
      (typeof perfScale!=='undefined'&&perfScale<.62?'low':'hi')+'|'+
      (typeof outsidePlots!=='undefined'?outsidePlots.length:0)+
      '|'+houseSig934(); /* v942 viewport/zoom/perf in key: a cache culled for a small/zoomed view never hides NPC bodies after resize/zoom-out */
    const now=Date.now();
    if(cache934&&key===key934) /* v941 cell-keyed, no 400ms expiry at FPS1 */
      return cache934.slice();
    const out=prevDepth934()||[];
    /* camera exactly as index camera(): base 880/1240, centre
       hero.y-70. Keep a margin for tall pieces and labels;
       ground strips (y=-1e9+...) always stay, their own draw
       is camera-clipped in v915/v916/v917/v921. */
    const zoom=(typeof S!=='undefined'&&
      [.8,1,1.25].includes(S.zoom))?S.zoom:1;
    const viewW=(W<H?880:1240)/zoom;
    const viewH=viewW*H/Math.max(1,W);
    const kept=[],seen=new Set();
    for(const e of out){
      if(!e||typeof e.f!=='function'||seen.has(e))continue;
      seen.add(e);
      if(e.y<-1e8){kept.push(e);continue}
      if(Math.abs((e.x||hero.x)-hero.x)>viewW/2+190)continue;
      if(Math.abs(e.y-(hero.y-70))>viewH/2+260)continue;
      kept.push(e);
    }
    cache934=kept;key934=key;at934=now;
    stats934={input:out.length,output:kept.length,
      rebuilds:stats934.rebuilds+1};
    return kept.slice();
  };
  /* --- live fence-band fade: never baked into the plot cache --- */
  if(typeof drawRichPlotBand855==='function'){
    const prevBand934=drawRichPlotBand855;
    drawRichPlotBand855=function(d,p,q,front){
      const behindFront=front===true&&
        Math.abs(hero.x-q.x)<260&&
        hero.y>q.y-170&&hero.y<q.y+182;
      const behindBack=front===false&&
        Math.abs(hero.x-q.x)<240&&
        hero.y>q.y-340&&hero.y<q.y-110;
      if(!behindFront&&!behindBack)
        return prevBand934(d,p,q,front);
      x.save();
      x.globalAlpha=behindFront?.08:.22; /* v937 hero body always readable behind fence */
      try{prevBand934(d,p,q,front)}finally{x.restore()}
    };
  }
  /* --- full solidAt chain memo: sim steps/cats/routing --- */
  const prevSolid934=solidAt;
  const solidMemo934=new Map();
  solidAt=function(px,py){
    if(scene!=='outside')return prevSolid934(px,py);
    const bucket=Math.floor((typeof T!=='undefined'?T:0)/2);
    const key=bucket+'|'+Math.round(px/4)+'|'+
      Math.round(py/4)+'|'+
      (typeof outsidePlots!=='undefined'?outsidePlots.length:0)+
      '|'+houseSig934();
    const hit=solidMemo934.get(key);
    if(hit!==undefined)return hit;
    const result=prevSolid934(px,py);
    if(solidMemo934.size>900)solidMemo934.clear();
    solidMemo934.set(key,result);
    return result;
  };
  window.__outsideLiveFaults934={
    depthChainCellCache:true,depthCacheCopy:true,
    cameraCull:true,groundStripsKept:true,
    liveFenceBandFade:true,solidChainMemo:true,
    stats934:()=>stats934,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
