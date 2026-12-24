/* v958: quota near-solid radius 480px, cell-cache safe.
   v956: quota never drops a solid entity within 240px of
   the hero (invisible wall root); balanced frame otherwise.
   v950 outside city composition exactly like the city:
   rich, detailed, not crowded. v949 gave the three new
   city-detail layers one global budget, but priority order
   alone could still fill a frame with one category (many
   NPC labels, many buildings, or soft props) and starve the
   others, so the scene read crowded yet simple. This final
   composition keeps a balanced city frame: living bodies,
   grounded buildings, solid court detail and soft garden
   detail each keep a reserved share, then any unused share
   is filled by nearest priority so sparse places stay rich.
   Only the nearest decorative building/kiosk carries the
   gold entrance ring and name plate, exactly like focusing
   one city building instead of ringing every facade.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  const prevDepth950=window.__depthExtra852;
  let stats950={input:0,tagged:0,output:0,total:0,counts:{}};
  if(prevDepth950)window.__depthExtra852=function(){
    const out=prevDepth950()||[];
    if(scene!=='outside')return out;
    const base=[],tagged=[];
    for(const e of out){
      if(!e||typeof e.f!=='function')continue;
      if(e.prio949===undefined)base.push(e);
      else tagged.push(e);
    }
    tagged.sort((a,b)=>a.prio949-b.prio949||
      dist(hero.x,hero.y,a.x||hero.x,a.y)-
      dist(hero.x,hero.y,b.x||hero.x,b.y));
    const low=typeof perfScale!=='undefined'&&perfScale<.42;
    const mid=!low&&typeof perfScale!=='undefined'&&perfScale<.62;
    const quota=low?{'-1':10,'0':4,'1':4,'2':10}:
      mid?{'-1':12,'0':6,'1':6,'2':14}:
      {'-1':14,'0':8,'1':6,'2':20}; /* v952 richer soft detail, same frame total, gaps open */
    const total=low?28:mid?38:48;
    const kept=[],used=new Set(),counts={};
    for(const e of tagged)
      if(e.prio949<=0&&dist(hero.x,hero.y,e.x||hero.x,e.y)<480){ /* v958 solid only */
        kept.push(e);used.add(e);
        const k=String(e.prio949);
        counts[k]=(counts[k]||0)+1;
      }
    for(const e of tagged){
      if(used.has(e))continue;
      const k=String(e.prio949);
      if((counts[k]||0)>=(quota[k]||0))continue;
      kept.push(e);used.add(e);counts[k]=(counts[k]||0)+1;
      if(kept.length>=total)break;
    }
    if(kept.length<total)for(const e of tagged){
      if(used.has(e))continue;
      kept.push(e);used.add(e);
      const k=String(e.prio949);counts[k]=(counts[k]||0)+1;
      if(kept.length>=total)break;
    }
    let nearest=null,nd=340;
    for(const e of kept){
      if(e.prio949!==0)continue;
      const d=dist(hero.x,hero.y,e.x||hero.x,e.y);
      if(d<nd){nd=d;nearest={x:e.x,y:e.y}}
    }
    window.__nearestDecor950=nearest;
    stats950={input:out.length,tagged:tagged.length,
      output:base.length+kept.length,total,counts};
    return base.concat(kept);
  };
  window.__outsideCityComposition950={
    balancedCityFrame:true,npcBodiesReserved:true,
    buildingsReserved:true,solidDetailReserved:true,
    softDetailReserved:true,unusedShareFilled:true,
    nearestBuildingRingOnly:true,
    nearestBuildingPlateOnly:true,
    contactShadowGrounded:true,lawnCheckerFainter:true,
    nearSolidNeverDropped956:true,nearSolid480958:true,
    yardGhostFainter:true,stats950:()=>stats950,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
