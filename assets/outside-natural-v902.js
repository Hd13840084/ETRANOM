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
  const DISTRICT902=[
    ['root',[520,430,610,520],[760,760,920,900]],
    ['grain',[790,285,880,375],[850,760,1010,900]],
    ['iron',[520,430,610,520],[520,430,680,570]],
    ['iron',[430,560,520,650],[430,560,590,700]],
    ['grain',[790,285,880,375],[850,760,1010,900]],
    ['city',[520,430,610,520],[430,930,590,1070]],
    ['root',[520,430,610,520],[760,760,920,900]],
    ['root',[430,560,520,650],[760,760,920,900]],
    ['iron',[520,430,610,520],[520,430,680,570]],
    ['city',[520,430,610,520],[430,930,590,1070]]
  ];
  const ROAD902=[665,260,725,440]; /* actual city stone path */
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
  drawGround=function(vx0,vy0,vx1,vy1){
    x.fillStyle='#79b84a'; /* city/settlement loading grass */
    x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      const ix0=Math.max(r.x,vx0),iy0=Math.max(r.y,vy0);
      const ix1=Math.min(r.x+r.w,vx1),iy1=Math.min(r.y+r.h,vy1);
      if(ix1<=ix0||iy1<=iy0)continue;
      const spec=DISTRICT902[d-1];
      const tile=tile902(spec[0],spec[1],360,360);
      x.save();x.beginPath();x.rect(ix0,iy0,ix1-ix0,iy1-iy0);x.clip();
      if(tile)fillTile902(tile,ix0,iy0,ix1,iy1,360,360);
      /* district identity tint only; texture stays the real plate */
      x.globalAlpha=.14;x.fillStyle=OUT_PAL[d-1].g;
      x.fillRect(ix0,iy0,ix1-ix0,iy1-iy0);
      x.restore();
    }
  };
  function roadStrip902(horizontal,cx,cy,len,width){
    const tile=tile902('city',ROAD902,180,180);
    x.save();
    if(horizontal){
      x.beginPath();x.rect(cx-len/2,cy-width/2,len,width);x.clip();
      if(tile)fillTile902(tile,cx-len/2,cy-width/2,
        cx+len/2,cy+width/2,180,180);
      else{x.fillStyle='#c8b088';
        x.fillRect(cx-len/2,cy-width/2,len,width)}
    }else{
      x.beginPath();x.rect(cx-width/2,cy-len/2,width,len);x.clip();
      if(tile)fillTile902(tile,cx-width/2,cy-len/2,
        cx+width/2,cy+len/2,180,180);
      else{x.fillStyle='#c8b088';
        x.fillRect(cx-width/2,cy-len/2,width,len)}
    }
    x.restore();
  }
  /* roads: continuous light stone like the city/settlement paths,
     lane centres and plot gates stay exactly where collision is */
  drawRoads=function(vx0,vy0,vx1,vy1){
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(r.x+r.w<vx0||r.x>vx1||r.y+r.h<vy0||r.y>vy1)continue;
      for(let row=0;row<=10;row++){
        const y=r.y+260+row*880;
        if(y<vy0-70||y>vy1+70)continue;
        roadStrip902(true,r.x+r.w/2,y,r.w,92);
      }
      for(let col=0;col<=10;col++){
        const px=r.x+130+col*380;
        if(px<vx0-70||px>vx1+70)continue;
        roadStrip902(false,px,r.y+r.h/2,r.h,92);
      }
    }
    roadStrip902(false,OUT_W/2,(vy0+vy1)/2,vy1-vy0+240,210);
    roadStrip902(true,(vx0+vx1)/2,OUT_H/2,vx1-vx0+240,210);
    /* central plaza: same stone plate, soft oval like fountain ring */
    x.save();x.beginPath();
    x.ellipse(OUT_W/2,OUT_H/2,640,450,0,0,7);x.clip();
    const tile=tile902('city',ROAD902,180,180);
    if(tile)fillTile902(tile,OUT_W/2-640,OUT_H/2-450,
      OUT_W/2+640,OUT_H/2+450,180,180);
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
    const tile=tile902(spec[0],spec[2],330,330);
    x.save();x.beginPath();
    x.ellipse(q.x,q.y,235,193,0,0,7);x.clip();
    if(tile)x.drawImage(tile,q.x-165,q.y-165,330,330);
    else{x.fillStyle=mine?'rgba(255,215,94,.30)':'rgba(214,178,110,.34)';
      x.fillRect(q.x-235,q.y-193,470,386)}
    if(mine){x.globalAlpha=.16;x.fillStyle='#ffd75e';
      x.fillRect(q.x-235,q.y-193,470,386)}
    x.restore();
    /* entrance path: same city stone, gate centre open */
    const road=tile902('city',ROAD902,68,132);
    x.save();x.beginPath();
    x.moveTo(q.x-34,q.y+165);x.lineTo(q.x-22,q.y+34);
    x.lineTo(q.x+22,q.y+34);x.lineTo(q.x+34,q.y+165);
    x.closePath();x.clip();
    if(road)x.drawImage(road,q.x-34,q.y+34,68,132);
    else{x.fillStyle='#c8b088';x.fillRect(q.x-34,q.y+34,68,132)}
    x.restore();
  };
  window.__outsideNatural902={
    districts:10,plots:1000,actualPlateGround:true,
    actualStoneRoads:true,actualPlotYards:true,
    wholePlateTiled:false,ghostBuildings:false,
    cameraBase:[880,1240],depthEntities:true,
    footprintCollision:true,gluedLabels:true,
    localDistrictMinimap:true,cachedTiles:true,
    mirroredSeams:true,extraButton:false,newSql:false,
    richCityV291Applied:false,
    tileCache:()=>tiles902.size,district:district902};
})();
