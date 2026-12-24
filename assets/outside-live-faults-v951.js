/* v958: near-solid radius 480px (160px cell cache safe),
   and a water-base entity within 480px is still drawn, so
   no remaining shore solid can be hit unseen; far water
   bases still never float.
   v956: base cap never drops a solid entity within 240px
   of the hero (invisible wall root).
   v951 live v950 faults, Eron confirmed this stage:
   FPS 3-5, NPC bodies unseen, building floating on water,
   giant cream ellipse, checker ground, stretched fence,
   hall entry broken. Outside exactly like the detailed
   city: rich and full of detail, never crowded or simple.
   Roots: v949/v950 budgeted only the tagged v946-v948
   layers; the untagged base chain (gathering, hearts,
   keepers, halls, avenues, streets, workshop, commons)
   still drew without any global cap, so the frame stayed
   heavy and bodies were buried under base clutter.
   Decorative buildings/kiosks/hosts were never tested
   against water, so a base on the river/sea floated.
   Hall entry lost findNear to gathering/decorative
   neighbours: v917 only wins over an allowlist and the
   v948 layer has no type guard, so near the ring the
   existing interact button talked instead of entering.
   Fix outermost, no new content: one true global scene
   budget (ground strips exempt, tagged city frame kept,
   base nearest-capped), water bases dropped, hall ring
   wins findNear inside 240px and the existing interact
   chain enters through v919. Forecourt ellipse, fence,
   water and ground scale are fixed in v917/v903/v902.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  const prevDepth951=window.__depthExtra852;
  let stats951={input:0,base:0,tagged:0,output:0,baseCap:0,
    waterDropped:0};
  let cache951=null,key951='';
  function perfBucket951(){
    if(typeof perfScale==='undefined')return'hi';
    return perfScale<.42?'low':perfScale<.62?'mid':'hi';
  }
  if(prevDepth951)window.__depthExtra852=function(){
    if(scene!=='outside')return prevDepth951()||[];
    const key=Math.floor(hero.x/160)+'|'+
      Math.floor(hero.y/160)+'|'+W+'x'+H+'|'+ /* v952 no 500ms expiry: at low FPS it rebuilt whole chain every frame */
      (typeof S!=='undefined'?S.zoom:1)+'|'+
      perfBucket951()+'|'+
      (typeof outsidePlots!=='undefined'?
        outsidePlots.length:0);
    if(cache951&&key===key951)return cache951.slice();
    const out=prevDepth951()||[];
    const ground=[],base=[],tagged=[];
    let waterDropped=0;
    for(const e of out){
      if(!e||typeof e.f!=='function')continue;
      if(e.y<-1e8){ground.push(e);continue}
      if(typeof outInWater==='function'&&
         typeof e.x==='number'&&outInWater(e.x,e.y)&&
         dist(hero.x,hero.y,e.x,e.y)>=480){ /* v958 near shore solid visible */
        waterDropped++;continue; /* v951 nothing floats */
      }
      if(e.prio949===undefined)base.push(e);
      else tagged.push(e);
    }
    const bucket=perfBucket951();
    const baseCap=bucket==='low'?36:bucket==='mid'?52:72;
    base.sort((a,b)=>
      dist(hero.x,hero.y,a.x||hero.x,a.y)-
      dist(hero.x,hero.y,b.x||hero.x,b.y));
    const keptBase=base.filter((e,i)=>i<baseCap||
      dist(hero.x,hero.y,e.x||hero.x,e.y)<480); /* v958 */
    const result=ground.concat(keptBase,tagged);
    stats951={input:out.length,base:keptBase.length,
      tagged:tagged.length,output:result.length,baseCap,
      waterDropped};
    cache951=result;key951=key;
    return result.slice();
  };
  /* hall entrance ring wins the EXISTING interact button */
  const halls951=window.__outsideQuarterHalls917;
  if(halls951&&halls951.halls&&typeof findNear==='function'){
    const prevNear951=findNear;
    findNear=function(){
      if(scene==='outside'&&!entranceAnim){
        let best=null,bd=240;
        for(const a of halls951.halls){
          const dd=dist(hero.x,hero.y,a.ring.x,a.ring.y);
          if(dd<bd){bd=dd;best=a}
        }
        if(best)return{type:'outsideHallEnter919',
          district:best.district,quarter:best.quarter,
          x:best.ring.x,y:best.ring.y,
          label:'⬆️ ورود به '+best.name};
      }
      return prevNear951();
    };
  }
  window.__outsideLiveFaults951={
    trueGlobalSceneBudget:true,baseNearestCapped:true,
    taggedCityFrameKept:true,groundStripsExempt:true,
    waterBasesDropped:true,hallRingWinsInteract:true,
    hallEntryExistingButton:true,
    forecourtEllipseDeleted:true,fenceCityScale:true,
    waterLilyCityScale:true,groundCheckerFainter:true,
    nearSolidNeverDropped956:true,nearSolid480958:true,
    waterNearSolidVisible958:true,stats951:()=>stats951,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
