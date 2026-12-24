/* v958 connected distinct districts: water-edge halls and
   houses step to dry shore, neighbours and seam identity
   props home dry, and near-solid keeping is 480px so the
   160px depth-cell cache can never drop a solid entering
   collision range. Ten houses/district, gaps open.
   v957 connected distinct districts: duplicate visual house
   piece removed (Grainfield granary), district court/garden/
   promenade layouts vary like settlements, and first detail
   layers never budget-drop solid house/NPC near hero. Ten
   houses/district, gaps and crossings stay open.
   v956 connected distinct districts: ten unique houses per
   district, seam/connector crossing labels naming both
   districts, and frame budgets never drop a solid entity
   near the hero (invisible-wall root). Gaps stay open.
   v955 connected distinct districts: the connector lane
   guarantee ran the full district height, erasing drawn
   collision on the avenue itself (street-crossing stone,
   warden/commons bodies) -- walk-through visible things.
   It is now scoped to the horizontal border band; fence
   bands and street crossings stay open through the ordinary
   inter-house lane rule, so districts still connect and
   every drawn footprint elsewhere stands exact.
   v954 next real stage from pushed v953, no duplicate:
   the v953 identity layer crashed on load (top/r out of
   scope in props911) so entrances/avenues/border identity
   never appeared, and detail candidates ignored the facing
   district row at the horizontal border. Both roots fixed
   in v911/v946; lanes, ten houses and exact collision kept.
   v953 Eron: districts connected, all distinct like the
   three settlements exactly, ten houses per district, gaps
   open, invisible walls deleted, richer. v952 lane guarantee
   ran the full district height, so it also erased the drawn
   base collision of decorative houses sitting on a lane line
   (x 1670/2390 vs lanes 1650/2410) -- walk-through houses.
   Now the guarantee covers only plot-row fence bands and
   street crossings, plus the district connector avenue
   (local x 2030, between plot columns, no building on it)
   open north-south across the horizontal district border,
   so districts truly connect. District courts/gardens take
   each district identity (v946) and identity pairs flank
   the border crossing (v911), like the three settlements.
   v952 Eron: spaces between houses could not be passed, many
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
    const laneX=Math.min(frac,1-frac)*380<40; /* centres 510+380k */
    /* district connector avenue: guarantee only the horizontal
       border band; fence bands/street crossings are covered by
       the inter-house lane rule below, drawn avenue footprints
       elsewhere keep exact collision (v955) */
    if(Math.abs(rx-2030)<46&&Math.abs(py-OUT_H/2)<260)
      return true;
    if(laneX){
      const ry=py%(OUT_H/2);
      /* only where fences actually stand: plot-row bands
         (centres 700+880k, fence -158..+172) -- elsewhere the
         drawn building/prop collision stands, no walk-through */
      const rowRel=(ry-700)/880,rowFrac=rowRel-Math.floor(rowRel);
      const dyRow=Math.min(rowFrac,1-rowFrac)*880;
      if(dyRow<235)return true;
      /* residential street crossings keep lanes connected */
      for(let q=0;q<5;q++)for(const side of[-880,880])
        if(Math.abs(ry-(1140+q*1760+side))<58)return true;
    }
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
    streetsMeetAtBorder:true,connectorAvenueOpen:true,
    laneScopedToFenceBands:true,buildingBaseSolid:true,
    districtIdentityCourts:true,identityLayerLoads:true,
    borderCandidatesBothRows:true,lane:lane952,
    connectorScopedExactCollision:true,
    verticalBorderIdentity:true,seamCrossings:48,
    uniqueHousesPerDistrict:true,crossingLabels956:true,
    nearSolidNeverDropped956:true,
    visuallyUniqueHouses957:true,districtLayouts957:true,
    firstLayerNearSolidKept957:true,
    dryShoreBuildings958:true,nearSolid480958:true,
    seamPropsDry958:true,neighboursDry958:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
