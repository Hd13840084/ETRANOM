/* v945 outside quality/FPS/body/fence/ground + declutter.
   Eron confirmed this stage 2026-12-24 and added: outside is
   crowded and simple; NPCs, buildings and decorative things
   must be exactly like the detailed city, rich but not
   complex, clutter removed, real city details.
   Live v944: FPS1 outside, labels displaced from bodies,
   fence huge/stretched, ground/water checker seams, ghost
   ellipses; hall entry/exit and cloud save were healthy.
   Roots fixed across this stage:
   - Stone tile crop included the green path edge and water
     crop included the grassy shore; both tiled into checker
     bands. Pure crops now, toroidal seamless blend, plain
     repeat (brick-offset only moved the seam).
   - Fence post crop cut mid-post and included rail stubs;
     whole pure post at waist height, wider spacing.
   - Labels walked rows away from heads for anti-overlap and
     edge clamping dragged plates to screen centre; plates
     now stay glued, lower-priority overlaps are hidden.
   - Simple clutter deleted: gathering ellipse, banner
     triangle, accent edge lines/ellipses, floating notes/
     sparkles, simple stand/rug/mat/tabletop replaced with
     real city env pieces; env prop cap 36->24, hall/plot
     yard props smaller and spread, NPC plates at city
     offset/distance. Buildings/NPCs keep real city pieces.
   Here: avenue/street/forecourt/gathering ground strips ran
   gradient + pattern fills over the whole camera every
   frame. They now render once per 1024 cell (1.5x, LRU 8)
   and blit only the camera intersection, exactly like the
   cached city/outside ground. Water still draws after the
   strips and before living entities (v937 order kept).
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  const prevDepth945=window.__depthExtra852;
  const cache945=new Map();
  let stats945={input:0,strips:0,output:0,renders:0,blits:0};
  function stripChunk945(cx,cy,strips){
    const ids=strips.map(e=>Math.round(e.y)).join(',');
    const key=cx+','+cy+'|'+ids;
    let c=cache945.get(key);
    if(c){cache945.delete(key);cache945.set(key,c);return c}
    c=document.createElement('canvas');
    c.width=c.height=1536; /* 1024 cell at 1.5x, like ground */
    const g=c.getContext('2d');
    g.scale(1.5,1.5);g.translate(-cx,-cy);
    g.imageSmoothingEnabled=true;
    g.imageSmoothingQuality='high';
    const prevX=x,prevView=typeof viewBox!=='undefined'?viewBox:null;
    x=g;
    viewBox={x0:cx,y0:cy,x1:cx+1024,y1:cy+1024,top:0,bot:0,z:1};
    try{
      for(const e of strips){
        if(typeof e.gx0==='number'&&
          (e.gx1<cx||e.gx0>cx+1024||e.gy1<cy||e.gy0>cy+1024))
          continue;
        try{e.f()}catch(err){}
      }
    }finally{x=prevX;viewBox=prevView}
    cache945.set(key,c);
    while(cache945.size>8)
      cache945.delete(cache945.keys().next().value);
    stats945.renders++;
    return c;
  }
  if(prevDepth945)window.__depthExtra852=function(){
    const out=prevDepth945()||[];
    if(scene!=='outside')return out;
    const strips=out.filter(e=>e&&e.y<-1e8);
    if(!strips.length)return out;
    const rest=out.filter(e=>!(e&&e.y<-1e8));
    rest.push({y:-1e9-1,x:hero.x,piece:true,f:function(){
      if(typeof viewBox==='undefined'||!viewBox){
        for(const e of strips)try{e.f()}catch(err){}
        return;
      }
      x.save();
      x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality=
        (typeof perfScale!=='undefined'&&perfScale<.82)?
          'medium':'high';
      for(let cx=Math.floor(viewBox.x0/1024)*1024;
          cx<viewBox.x1;cx+=1024)
        for(let cy=Math.floor(viewBox.y0/1024)*1024;
            cy<viewBox.y1;cy+=1024){
          const ix0=Math.max(cx,viewBox.x0);
          const iy0=Math.max(cy,viewBox.y0);
          const ix1=Math.min(cx+1024,viewBox.x1);
          const iy1=Math.min(cy+1024,viewBox.y1);
          if(ix1<=ix0||iy1<=iy0)continue;
          const c=stripChunk945(cx,cy,strips);
          x.drawImage(c,(ix0-cx)*1.5,(iy0-cy)*1.5,
            (ix1-ix0)*1.5,(iy1-iy0)*1.5,
            ix0,iy0,ix1-ix0,iy1-iy0);
          stats945.blits++;
        }
      x.restore();
    }});
    stats945={input:out.length,strips:strips.length,
      output:rest.length,renders:stats945.renders,
      blits:stats945.blits};
    return rest;
  };
  window.__outsideLiveFaults945={
    groundStripChunkCache:true,stripBlitCameraCrop:true,
    pureStoneCrop:true,pureWaterCrop:true,
    seamlessGroundWaterTiles:true,plainRepeatNoOffset:true,
    fenceWholePostCityScale:true,labelsGluedToBodies:true,
    labelOverlapHiddenNotDisplaced:true,
    clutterDeleted:true,realCityEnvPieces:true,
    envPropCap24:true,npcPlateCityOffset:true,
    stats945:()=>stats945,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
