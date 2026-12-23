/* v550-v557 live-fault fixes from the v533 browser check.
   v550 badge visible during auth-checking; returnIT chat crash fixed;
   window.currentUser root fix (let globals are not on window) for mail,
   admin, achievements and deep sync.
   v551 panel fits viewport, sticky close, no interact behind panel.
   v552 gentler joystick, click retargets free ground, stronger key tap.
   v553 NPC/building/hero/guest plates anchored, not on roofs.
   v554 interior minimap schematic + hero dot, well tag, duplicate Varo.
   v555 FPS adapt cooldown, no canvas realloc thrash, clearer canvas.
   v556 Tehran night inside buildings too. v557 audible music after resume.
   Rich-city design v291 NOT applied; no extra button; no new SQL;
   Eron resources untouched. */
window.__liveFaults557={badgeFirst:true,chatReturnItFixed:true,
  windowCurrentUserFixed:true,panelFits:true,stickyClose:true,
  joystickGentle:true,clickFreeTarget:true,platesAnchored:true,
  interiorMinimap:true,fpsCooldown:true,interiorNight:true,
  audioAudible:true,richCityDesignApplied:false,newSql:false,
  extraButton:false};

/* v681-v687 living-place paths: an NPC stroll is a real ground segment.
   The old deterministic horizontal walk could cross a building front,
   well/fountain basin, stall counter, gate pillar, prop, water or plot
   fence. Cache the longest safe contiguous segment around each home at
   its final stroll baseline, with every NPC body temporarily hidden so
   a keeper never blocks their own path, then clamp the deterministic
   state into that segment. No per-frame collision scan: one bounded
   cache entry per NPC/scene/baseline. */
const _npcSafeCache681=new Map();
function npcSafeSegment681(n,y){
  const key=[scene,n.b&&n.b.id,n.home,Math.round(y),n.range].join('|');
  if(_npcSafeCache681.has(key))return _npcSafeCache681.get(key);
  const bodies=typeof placeNpcs==='function'?placeNpcs():[];
  const saved=bodies.map(v=>[v,v.x,v.y]);
  for(const v of bodies){v.x=-99999;v.y=-99999}
  let seg=null;
  try{
    const free=px=>typeof solidAt!=='function'||!solidAt(px,y);
    let anchor=n.home;
    if(!free(anchor)){
      let best=1e18;
      for(let d=8;d<=n.range+96;d+=8)for(const s of[-1,1]){
        const px=n.home+s*d;
        if(free(px)&&d<best){best=d;anchor=px}}
    }
    let lo=anchor,hi=anchor;
    while(lo>n.home-n.range&&free(lo-8))lo-=8;
    while(hi<n.home+n.range&&free(hi+8))hi+=8;
    seg={lo:Math.max(n.home-n.range,lo),hi:Math.min(n.home+n.range,hi),anchor};
    /* v719 keeper never stands in the measured doorway: keep the
       stroll segment on one side of the entrance mouth. */
    if(n.b&&typeof entranceX==='function'){const ex=entranceX(n.b);
      if(seg.lo<ex-84&&seg.hi>ex+84){
        if(n.home<=ex)seg.hi=ex-84;else seg.lo=ex+84}
      else if(seg.lo>=ex-84&&seg.lo<ex+84&&seg.hi>ex+84)seg.lo=ex+84;
      else if(seg.hi<=ex+84&&seg.hi>ex-84&&seg.lo<ex-84)seg.hi=ex-84}
    if(seg.hi<seg.lo)seg={lo:anchor,hi:anchor,anchor};
  }finally{
    for(const [v,vx,vy] of saved){v.x=vx;v.y=vy}
  }
  if(_npcSafeCache681.size>160)_npcSafeCache681.clear();
  _npcSafeCache681.set(key,seg);return seg;
}
const _npcState681=npcState;
npcState=function(n){
  const st=_npcState681(n);
  if(!n||n.scene!==scene||scene==='in')return st;
  const seg=npcSafeSegment681(n,st.y);
  st.x=Math.max(seg.lo,Math.min(seg.hi,st.x));
  return st;
};
window.__livingPaths687={settlementCatsMove:true,cityCatsOnly:true,
  npcStrollSafeSegment:true,npcPathCacheBounded:true,
  richCityDesignApplied:false,newSql:false,extraButton:false};
