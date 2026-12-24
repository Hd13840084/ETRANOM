/* v952 Eron: spaces between houses could not be passed, many
   invisible walls, not rich yet; for now low volume, ten houses
   per district. Districts connected, all distinct like the
   three settlements, exactly like them. Priority exact
   collision, open gaps, invisible walls deleted, enrichment.
   Roots: plot centres 380 apart but fence collision reached
   +-175 (30px lane) and yard/court/construction props sealed
   it; decorative volume was 20 buildings per district
   (v946 houses + v948 kiosks); budget-dropped court props
   stayed solid (invisible walls); residential streets stopped
   166px short of each district border. Fixes in v903/v223/
   v904/v946/v947/v948/v916/v950/v951 plus here: the
   inter-house lane itself is guaranteed open (water excepted),
   so no layer can ever seal the gap between houses again.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  const prevSolid952=solidAt;
  function lane952(px,py){
    if(scene!=='outside')return false;
    if(typeof outInWater==='function'&&outInWater(px,py)&&
       !(typeof outOnBridge==='function'&&outOnBridge(px,py)))
      return false;
    const col=Math.floor(px/(OUT_W/5));
    if(col<0||col>4)return false;
    const rx=px-col*(OUT_W/5);
    /* vertical lanes between plot columns: centres 510+380k,
       open width 80 (fence front +-142, centres 380 apart) */
    const rel=(rx-130)/380,frac=rel-Math.floor(rel);
    if(Math.min(frac,1-frac)*380<40)return true; /* lane centres 510+380k */
    /* district border crossings on residential streets and the
       central road: connected, never an invisible seam wall */
    if(Math.abs(rx)<46||Math.abs(rx-OUT_W/5)<46){
      const ry=py%(OUT_H/2);
      for(let q=0;q<5;q++)for(const side of[-880,880])
        if(Math.abs(ry-(1140+q*1760+side))<58)return true;
      if(Math.abs(py-OUT_H/2)<88)return true;
    }
    return false;
  }
  solidAt=function(px,py){
    if(lane952(px,py))return false;
    return prevSolid952(px,py);
  };
  window.__outsideConnected952={
    districtsConnected:true,districtDistinct:true,
    likeSettlements:true,decorativeHousesPerDistrict:10,
    decorativeHouses:100,kioskBuildingsDeleted:true,
    interHouseLaneOpen:true,laneWidth:80,
    exactFenceCollision:true,invisibleWallsDeleted:true,
    courtDetailSoft:true,richSoftDetail:true,
    streetsMeetAtBorder:true,lane:lane952,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
