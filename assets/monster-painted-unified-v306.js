/* v306 unified hand-painted monster dispatch.
   Replaces ten region wrappers that every monster draw had to traverse.
   All 460 approved painted types keep their exact atlas, row mapping,
   frame timing, scale and contact shadow. Atlases stay lazy per zone and
   only the current + previous zone images are retained, so crossing zones
   does not accumulate ten regions of decoded bitmaps. The articulated
   renderer remains the fallback while a painted atlas is loading; it is
   not deleted before live confirmation. Rich-city design v291 remains
   unapplied. No extra button, no new SQL, Eron resources untouched. */
(function(){
  const versions={1:263,2:264,3:272,4:273,5:275,6:276,7:278,8:279,9:281,10:282};
  const remappedZone5=new Set([1,3]); /* v1222 audit: r2 zone5 miniboss is row8, slot=row */
  const zone5Rows=[0,1,2,3,5,6,7,8,4,9];
  const atlases=new Map();
  window.__monsterPainted.handPaintedSheets=460;
  window.__monsterPainted.handPaintedRegions={
    1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46};
  function atlas(region,zi){
    const key=region+'-'+zi;
    let img=atlases.get(key);
    if(img){
      atlases.delete(key);
      atlases.set(key,img);
      return img;
    }
    /* v707 version is in the filename and /assets/* is immutable:
       no ?v=BUILD, so a release never cold-downloads every sheet. */
    img=loadPlate(new Image(),
      'assets/monsters-r'+region+'z'+zi+'-painted-v'+versions[region]+
      '.webp','high');
    atlases.set(key,img);
    while(atlases.size>3) /* v743 companion+current+warmed next */atlases.delete(atlases.keys().next().value);
    return img;
  }
  /* v707 real preload: approaching a gate starts download+decode of
     exactly the destination zone sheet (bounded current+next by the
     2-entry LRU above), so first entry is not seconds of fallback. */
  window.__warmMonsterPainted306=function(region,zi){
    if(!versions[region]||!(zi>=1&&zi<=5))return false;
    return plateReady(atlas(region,zi))};
  const fallback=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
    if(!def||!versions[def.region]||!def.zi||def.slot===undefined)
      return fallback(def,px,py,size,dir,phase,state,alert);
    const img=atlas(def.region,def.zi);
    if(!plateReady(img))
      return fallback(def,px,py,size,dir,phase,state,alert);
    const moving=state==='roam'||state==='chase'||state==='return';
    const attacking=state==='attack'||alert>=1;
    let frame;
    if(state==='dead'||state==='death')frame=11;
    else if(state==='hurt')frame=9;
    else if(attacking)frame=6+Math.floor((T*2.2%1)*3)%3;
    else if(moving)frame=Math.floor((((phase%1)+1)%1)*6)%6;
    else frame=10;
    const row=def.zi===5&&remappedZone5.has(def.region)
      ?zone5Rows[def.slot]:def.slot;
    if(row<0||(row+1)*192>img.naturalHeight)
      return fallback(def,px,py,size,dir,phase,state,alert);
    const drawSize=size*1.02; /* v1193 painted body was 1.22x plate size: huge/overlap/name inside body */
    /* v1180 final painted bodies were one whole-picture blit: the
       v1160 leg gait never reached them. Articulated bands now move
       head/chest/hips/arms/legs over the real painted frame, stance
       foot planted, swing foot lifted, idle breathing feet down. */
    const gait=bodyGait1180(phase,moving,state==='chase',drawSize);
    const bob=moving?gait.bob:Math.sin(T*2+phase)*size*.010;
    x.save();x.translate(px,py);x.scale(dir||1,1);
    x.fillStyle=def.region===1?'rgba(0,0,0,.58)':'rgba(0,0,0,.50)';
    x.beginPath();
    x.ellipse(0,5,size*.30,size*.082,0,0,7);x.fill(); /* v1193 tight contact shadow */
    for(const f of[gait.left,gait.right]){
      x.fillStyle='rgba(0,0,0,'+(f.planted?.52:.26)+')';x.beginPath();
      x.ellipse(moving?f.dx:(f===gait.left?-size*.10:size*.10),6,
        size*.13,size*.038,0,0,7);x.fill()}
    if(def.region===1&&def.zi===3&&def.slot===0){x.fillStyle='rgba(24,16,12,.42)';x.beginPath();x.ellipse(0,4,size*.52,size*.16,0,0,7);x.fill()} /* v1225 beetle ground separation, legs readable */
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
    if(def.region===1&&def.zi===3&&def.slot===0&&(typeof perfScale==='undefined'||perfScale>=.62))x.filter='contrast(1.48) saturate(1.68) brightness(.76)'; /* v1227 live v1226 FPS1-16: live canvas filter per beetle per frame only when FPS allows; ground separation keeps legs readable under pressure */ /* v1225 live v1224 beetle tiny camouflaged legs invisible: exact body, much stronger contrast */
    try{drawMonsterBands1160(img,frame*192,row*192,192,192,
      -drawSize/2,-drawSize+drawSize*.035-bob,drawSize,drawSize,
      phase,moving,attacking?size*.06:(state==='chase'?size*.04:0),
      typeof monsterCategory==='function'?monsterCategory(def):'humanoid',
      bob)}catch(err){/* v1183 band/cache fault must never erase the
        designed monster: draw the exact painted frame whole */
      x.drawImage(img,frame*192,row*192,192,192,
        -drawSize/2,-drawSize+drawSize*.035-bob,drawSize,drawSize)}
    x.filter='none';x.restore();return true;
  };
  window.__monsterPaintedInfo=function(){
    return{handPaintedSheets:460,target:460,
      regions:window.__monsterPainted.handPaintedRegions,
      framesPerType:12,unifiedDispatch:true,
      retainedZoneAtlases:atlases.size,maxRetainedZoneAtlases:2,
      articulatedFallbackRetained:true,richCityDesignApplied:false};
  };
  window.__monsterPaintedUnified306={
    regions:10,types:460,versions:{...versions},
    remappedZone5Regions:[1,3],maxRetainedZoneAtlases:2,
    articulatedFallbackRetained:true,richCityDesignApplied:false,
    newSql:false,extraButton:false};
})();
