/* v958: near-solid radius 240->480, because the whole
   depth chain is cached per 160px hero cell; inside one cell
   the hero can close ~226px, so 240px keeping could still
   drop a solid that entered collision range.
   v956 invisible-wall root: frame budgets could drop a
   solid entity near the hero while its collision stayed,
   so the hero hit something unseen. Entities within 240px
   are never budget-dropped in v949/v950/v951.
   v949 live v947 faults: FPS1, crowded, labels over hidden
   bodies, fence perspective, checker ground, giant water,
   stuck-on buildings, cream ellipse. Priority FPS/declutter/
   bodies/ground/buildings; no new content.
   Root: v946+v947+v948 each capped only itself (44+40+36)
   and loaded AFTER the v934 cell cache/camera cull, while
   livingEnts draws every piece:true entity with no camera
   test -- up to ~120 extra sprites plus labels per frame.
   Fix outermost: one global budget for the tagged city-detail
   layers, NPC bodies first, buildings next, solid detail,
   soft detail last; real camera cull for tagged pieces;
   building plates only near (v946/v948), lawn alpha faint,
   water tile half size, yard cream fallbacks deleted, back
   fence narrower for 2.5D perspective, buildings city scale.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  const prevDepth949=window.__depthExtra852;
  let stats949={input:0,tagged:0,output:0,cap:0};
  if(prevDepth949)window.__depthExtra852=function(){
    const out=prevDepth949()||[];
    if(scene!=='outside')return out;
    const zoom=(typeof S!=='undefined'&&
      [.8,1,1.25].includes(S.zoom))?S.zoom:1;
    const viewW=(W<H?880:1240)/zoom;
    const viewH=viewW*H/Math.max(1,W);
    const base=[],tagged=[];
    for(const e of out){
      if(!e||typeof e.f!=='function')continue;
      if(e.prio949===undefined){base.push(e);continue}
      if(Math.abs((e.x||hero.x)-hero.x)>viewW/2+170)continue;
      if(Math.abs(e.y-(hero.y-70))>viewH/2+240)continue;
      tagged.push(e);
    }
    const cap=(typeof perfScale!=='undefined'&&perfScale<.42)?56:
      (typeof perfScale!=='undefined'&&perfScale<.62)?84:112;
    /* v950 candidate pool only; final balanced city frame is
       composed outermost so no category starves another. */
    tagged.sort((a,b)=>a.prio949-b.prio949||
      dist(hero.x,hero.y,a.x||hero.x,a.y)-
      dist(hero.x,hero.y,b.x||hero.x,b.y));
    const kept=tagged.filter((e,i)=>i<cap||
      (e.prio949<=0&&dist(hero.x,hero.y,e.x||hero.x,e.y)<480)); /* v958 solid only */
    stats949={input:out.length,tagged:tagged.length,
      output:base.length+kept.length,cap};
    return base.concat(kept);
  };
  window.__outsideLiveFaults949={
    globalDetailBudget:true,npcBodiesFirst:true,
    buildingsNext:true,softDetailLast:true,
    taggedCameraCull:true,buildingPlateNearOnly:true,
    lawnCheckerFaint:true,waterTileHalf:true,
    creamEllipseDeleted:true,fencePerspective:true,
    buildingCityScale:true,nearSolidNeverDropped956:true,nearSolid480958:true,
    stats949:()=>stats949,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
