/* v902 outside-city exactly like Ash City + the 3 settlements.
   Black-screen root first (index): entry waits for deferred world
   scripts, finishEnter always releases auth-pending, and a scene
   draw fault can never leave only the FPS pill on black.
   Here the outside land uses the SAME method as city/settlements:
   actual masterpiece plate crops for ground, continuous stone
   roads and plot yards (never a whole plate tiled, so no ghost
   buildings/walls), separate depth entities for plots/houses/
   landmarks/NPCs/hero, footprint collision, glued labels and the
   local-district minimap. Camera scale is the city/settlement
   880/1240 base in index. Ground/road/yard tiles are cached once
   and mirrored at seams (FPS); only the camera chunk is drawn.
   No extra HUD/menu button, no new SQL, rich-city v291 NOT applied. */
(function(){
  const PLATES902={
    city:'assets/ash-city-ground-masterpiece-v792.webp',
    grain:'assets/grainfield-ground-masterpiece-v800.webp',
    root:'assets/rootwood-ground-masterpiece-v800.webp',
    iron:'assets/ironhollow-ground-masterpiece-v800.webp'
  };
  /* district -> [plate, grass crop, yard crop]; crops are actual
     grass/garden/stone areas of the approved plates, no building,
     wall, gate or person is tiled over the housing land. */
  /* Clean lawn/cobble crops only, visually audited: no person,
     building, fence, hive, barrel, sunflower or stump is tiled
     over the land (the first v902 crops had those ghosts and a
     collision mismatch, exactly what Eron rejects). */
  const CROP902={
    city:[[544,326,634,416],[544,326,634,416]],
    grain:[[84,174,174,264],[538,1208,628,1298]],
    root:[[495,615,575,695],[635,875,715,955]],
    iron:[[564,1036,654,1126],[428,584,518,674]]
  };
  const DISTRICT902=['root','grain','iron','iron','grain',
    'city','root','root','iron','city'];
  const ROAD902=[680,280,740,370]; /* actual city stone path */
  const imgs902={},tiles902=new Map();
  function img902(name){
    if(!imgs902[name])
      imgs902[name]=loadPlate(new Image(),PLATES902[name],'high');
    plateReady(imgs902[name]);
    return imgs902[name];
  }
  function tile902(name,crop,w,h){
    const key=name+'|'+crop.join(',')+'|'+w+'x'+h;
    if(tiles902.has(key))return tiles902.get(key);
    const img=img902(name);
    if(!plateReady(img))return null;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,crop[0],crop[1],crop[2]-crop[0],crop[3]-crop[1],
      0,0,w,h);
    tiles902.set(key,c);
    return c;
  }
  /* mirrored tiling: neighbouring tiles share an edge, so the
     actual plate texture has no hard seam or grey rectangle. */
  function fillTile902(tile,vx0,vy0,vx1,vy1,tw,th){
    if(!tile)return false;
    const x0=Math.floor(vx0/tw),x1=Math.floor(vx1/tw);
    const y0=Math.floor(vy0/th),y1=Math.floor(vy1/th);
    for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){
      x.save();
      x.translate(gx*tw+(gx%2?tw:0),gy*th+(gy%2?th:0));
      x.scale(gx%2?-1:1,gy%2?-1:1);
      x.drawImage(tile,0,0,tw,th);
      x.restore();
    }
    return true;
  }
  function district902(px,py){
    return typeof outDistrictAt==='function'?outDistrictAt(px,py):1;
  }
  /* ground: same bright plate method as city/settlements */
  function renderGround902(vx0,vy0,vx1,vy1){
    x.fillStyle='#79b84a'; /* city/settlement loading grass */
    x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      const ix0=Math.max(r.x,vx0),iy0=Math.max(r.y,vy0);
      const ix1=Math.min(r.x+r.w,vx1),iy1=Math.min(r.y+r.h,vy1);
      if(ix1<=ix0||iy1<=iy0)continue;
      const spec=DISTRICT902[d-1];
      const tile=tile902(spec,CROP902[spec][0],180,180);
      x.save();x.beginPath();x.rect(ix0,iy0,ix1-ix0,iy1-iy0);x.clip();
      if(tile)fillTile902(tile,ix0,iy0,ix1,iy1,180,180);
      /* no district tint wash: city/settlements show the plate
         itself, so outside does too */
      x.restore();
    }
  };
  function roadStrip902(horizontal,cx,cy,len,width,vx0,vy0,vx1,vy1){
    const tile=tile902('city',ROAD902,120,180);
    /* FPS: fill only the visible segment, never the whole
       4096/10000-long district lane behind the clip */
    const rx0=horizontal?cx-len/2:cx-width/2;
    const ry0=horizontal?cy-width/2:cy-len/2;
    const rx1=horizontal?cx+len/2:cx+width/2;
    const ry1=horizontal?cy+width/2:cy+len/2;
    const ix0=Math.max(rx0,vx0),iy0=Math.max(ry0,vy0);
    const ix1=Math.min(rx1,vx1),iy1=Math.min(ry1,vy1);
    if(ix1<=ix0||iy1<=iy0)return;
    x.save();x.beginPath();x.rect(ix0,iy0,ix1-ix0,iy1-iy0);x.clip();
    if(tile)fillTile902(tile,ix0,iy0,ix1,iy1,120,180);
    else{x.fillStyle='#c8b088';x.fillRect(ix0,iy0,ix1-ix0,iy1-iy0)}
    x.restore();
  }
  /* roads: continuous light stone like the city/settlement paths,
     lane centres and plot gates stay exactly where collision is */
  function renderRoads902(vx0,vy0,vx1,vy1){
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
      for(let row=0;row<=10;row++){
        const y=r.y+260+row*880;
        if(y<vy0-70||y>vy1+70)continue;
        roadStrip902(true,r.x+r.w/2,y,r.w,92,vx0,vy0,vx1,vy1);
      }
      for(let col=0;col<=10;col++){
        const px=r.x+130+col*380;
        if(px<vx0-70||px>vx1+70)continue;
        roadStrip902(false,px,r.y+r.h/2,r.h,92,vx0,vy0,vx1,vy1);
      }
    }
    roadStrip902(false,OUT_W/2,(vy0+vy1)/2,vy1-vy0+240,210,vx0,vy0,vx1,vy1);
    roadStrip902(true,(vx0+vx1)/2,OUT_H/2,vx1-vx0+240,210,vx0,vy0,vx1,vy1);
    /* central plaza: same stone plate, soft oval like fountain ring */
    x.save();x.beginPath();
    x.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);x.clip();
    const tile=tile902('city',ROAD902,120,180);
    if(tile)fillTile902(tile,OUT_W/2-640,OUT_H/2-450,
      OUT_W/2+640,OUT_H/2+450,120,180);
    else{x.fillStyle='#c8b088';
      x.fillRect(OUT_W/2-640,OUT_H/2-450,1280,900)}
    x.restore();
    x.strokeStyle='rgba(255,215,94,.55)';x.lineWidth=5;
    x.beginPath();x.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);x.stroke();
  };
  /* plot yard: actual garden/grass plate crop under every living
     entity, soft oval edge, entrance path centre stays readable */
  drawRichPlotGround900=function(d,p,q){
    const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
    const spec=DISTRICT902[d-1];
    const tile=tile902(spec,CROP902[spec][1],180,180);
    x.save();x.beginPath();
    x.ellipse(q.x,q.y,235,193,0,0,7);x.clip();
    if(tile)fillTile902(tile,q.x-235,q.y-193,q.x+235,q.y+193,180,180);
    else{x.fillStyle=mine?'rgba(255,215,94,.30)':'rgba(214,178,110,.34)';
      x.fillRect(q.x-235,q.y-193,470,386)}
    if(mine){x.globalAlpha=.16;x.fillStyle='#ffd75e';
      x.fillRect(q.x-235,q.y-193,470,386)}
    x.restore();
    /* entrance path: same city stone, gate centre open */
    const road=tile902('city',ROAD902,120,180);
    x.save();x.beginPath();
    x.moveTo(q.x-34,q.y+165);x.lineTo(q.x-22,q.y+34);
    x.lineTo(q.x+22,q.y+34);x.lineTo(q.x+34,q.y+165);
    x.closePath();x.clip();
    if(road)x.drawImage(road,q.x-34,q.y+34,68,132);
    else{x.fillStyle='#c8b088';x.fillRect(q.x-34,q.y+34,68,132)}
    x.restore();
  };
  /* FPS exactly like cached city/settlement ground: ground+roads
     render once per 1024 chunk (LRU 8) and blit 1:1; the v838
     chunk wrapper was bypassed when v902 replaced the globals.
     Cache key carries plate readiness so a chunk drawn before a
     plate arrives never freezes the fallback colour. */
  const chunks902=new Map();let roadsDone902=false;
  function readySig902(){
    return Object.keys(PLATES902).map(k=>
      imgs902[k]&&plateReady(imgs902[k])?'1':'0').join('')}
  function chunk902(cx,cy){
    const key=cx+','+cy+'|'+readySig902();
    let c=chunks902.get(key);
    if(c){chunks902.delete(key);chunks902.set(key,c);return c}
    c=document.createElement('canvas');c.width=c.height=1024+192;
    const g=c.getContext('2d');const prevX=x;x=g;
    g.translate(-(cx-96),-(cy-96));
    try{renderGround902(cx-96,cy-96,cx+1120,cy+1120);
      renderRoads902(cx-96,cy-96,cx+1120,cy+1120)}
    finally{x=prevX}
    chunks902.set(key,c);
    while(chunks902.size>8)chunks902.delete(chunks902.keys().next().value);
    return c}
  drawGround=function(vx0,vy0,vx1,vy1){
    roadsDone902=true;x.imageSmoothingEnabled=false;
    for(let cx=Math.floor(vx0/1024)*1024;cx<vx1;cx+=1024)
      for(let cy=Math.floor(vy0/1024)*1024;cy<vy1;cy+=1024)
        x.drawImage(chunk902(cx,cy),cx-96,cy-96);
    x.imageSmoothingEnabled=true};
  drawRoads=function(vx0,vy0,vx1,vy1){
    if(roadsDone902){roadsDone902=false;return}
    renderRoads902(vx0,vy0,vx1,vy1)};
  window.__outsideNatural902={
    districts:10,plots:1000,actualPlateGround:true,
    actualStoneRoads:true,actualPlotYards:true,
    wholePlateTiled:false,ghostBuildings:false,
    cameraBase:[880,1240],depthEntities:true,
    footprintCollision:true,gluedLabels:true,
    localDistrictMinimap:true,cachedTiles:true,chunkCache:true,cleanCrops:true,
    mirroredSeams:true,extraButton:false,newSql:false,
    richCityV291Applied:false,
    tileCache:()=>tiles902.size,district:district902};
})();
