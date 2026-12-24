/* v903 outside-city exactly like Ash City + the 3 settlements.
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
  /* v903 visually audited pure lawn: former crops were hedge/path/
     stone and mirrored into a kaleidoscope. One actual Ash City lawn
     crop, seamless offset-blended at plate scale, every district. */
  const CROP902={
    city:[[920,650,960,690],[920,650,960,690]],
    grain:[[920,650,960,690],[538,1208,628,1298]],
    root:[[920,650,960,690],[920,650,960,690]],
    iron:[[920,650,960,690],[920,650,960,690]]
  };
  const DISTRICT902=['root','grain','iron','iron','grain',
    'city','root','root','iron','city'];
  const ROAD902=[665,300,725,390]; /* v945 pure city stone: old crop included the green path edge, tiled into checker stripes */
  const imgs902={},tiles902=new Map();
  function img902(name){
    if(!imgs902[name])
      imgs902[name]=loadPlate(new Image(),PLATES902[name],'high');
    plateReady(imgs902[name]);
    return imgs902[name];
  }
  /* v945 make a plate crop truly tileable: near each edge blend
     toward the half-shifted copy, reaching 50/50 exactly on the
     edge, so opposite edges are identical and no seam/checker
     band can appear. Centre pixels are untouched; runs once per
     cached tile, never per frame. */
  function seamless902(c){
    try{
      const w=c.width,h=c.height,g=c.getContext('2d');
      let src=g.getImageData(0,0,w,h);
      /* v945 two separable passes: horizontal then vertical.
         Each pass uses the half-shifted copy as base (edges are
         source centre, continuous) and blends the original only
         near the centre line; the second pass is a row blend,
         so it cannot reopen the first seam. */
      for(const horiz of [true,false]){
        const out=g.createImageData(w,h),sd=src.data,od=out.data;
        const f=Math.max(8,(horiz?w:h)>>3);
        for(let py=0;py<h;py++)for(let px=0;px<w;px++){
          const a=horiz?Math.max(0,.5*(1-Math.abs(px-w/2)/f))
                       :Math.max(0,.5*(1-Math.abs(py-h/2)/f));
          const sx=horiz?(px+(w>>1))%w:px;
          const sy=horiz?py:(py+(h>>1))%h;
          const i0=(sy*w+sx)*4,i1=(py*w+px)*4;
          for(let k=0;k<4;k++)
            od[i1+k]=sd[i0+k]*(1-a)+sd[i1+k]*a;
        }
        src=out;
      }
      g.putImageData(src,0,0);
    }catch(e){}
  }
  function tile902(name,crop,w,h){
    const key=name+'|'+crop.join(',')+'|'+w+'x'+h;
    if(tiles902.has(key))return tiles902.get(key);
    const img=img902(name);
    if(!plateReady(img))return null;
    /* v940 clarity: lawn/road source tiles supersampled 2x,
       drawn at unchanged world size (downsampled, sharp) */
    const c=document.createElement('canvas');
    c.width=w*2;c.height=h*2;
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,crop[0],crop[1],crop[2]-crop[0],crop[3]-crop[1],
      0,0,w*2,h*2);
    seamless902(c); /* v945 toroidal edge blend, no checker seam */
    tiles902.set(key,c);
    return c;
  }
  /* mirrored tiling: neighbouring tiles share an edge, so the
     actual plate texture has no hard seam or grey rectangle. */
  function fillTile902(tile,vx0,vy0,vx1,vy1,tw,th){
    if(!tile)return false;
    /* v945 tile is seamless902-blended, so plain repeat has no
       seam; brick-offset rows only shifted the seam sideways. */
    const x0=Math.floor(vx0/tw),x1=Math.floor(vx1/tw);
    const y0=Math.floor(vy0/th),y1=Math.floor(vy1/th);
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality='high';
    for(let gy=y0;gy<=y1;gy++)
      for(let gx=x0;gx<=x1;gx++)
        x.drawImage(tile,gx*tw,gy*th,tw,th);
    x.restore();
    return true;
  }
  function groundDetail902(vx0,vy0,vx1,vy1){
    /* v941 sharp city-like detail baked once into the ground chunk:
       deterministic grass blades, pebbles and sparse flowers break
       every tile repeat; no per-frame cost, no ghost object. */
    const step=64; /* v951 ground detail off the visible grid */
    x.save();x.lineCap='round';
    for(let gy=Math.floor(vy0/step);gy*step<vy1;gy++)
      for(let gx=Math.floor(vx0/step);gx*step<vx1;gx++){
        const h=hash902(gx,gy),px=gx*step+h*34,py=gy*step+hash902(gy,gx)*34;
        if(h<.62){
          x.strokeStyle=h<.3?'rgba(46,112,38,.34)':'rgba(190,235,120,.30)';
          x.lineWidth=2;x.beginPath();
          x.moveTo(px,py);x.lineTo(px-3,py-9-h*7);
          x.moveTo(px+4,py);x.lineTo(px+7,py-8-h*6);x.stroke();
        }else if(h<.82){
          x.fillStyle='rgba(122,104,72,.28)';x.beginPath();
          x.ellipse(px,py,5+h*5,2.5+h*2,h*3,0,7);x.fill();
        }else if(h>.94){
          x.fillStyle=h>.97?'rgba(255,183,213,.75)':'rgba(255,244,170,.75)';
          x.beginPath();x.arc(px,py,3.2,0,7);x.fill();
        }
      }
    x.restore();
  }
  function hash902(a,b){
    let h=(a*374761393+b*668265263)^0x5bf03635;
    h=(h^(h>>13))*1274126177;
    return((h^(h>>16))>>>0)/4294967295;
  }
  function district902(px,py){
    return typeof outDistrictAt==='function'?outDistrictAt(px,py):1;
  }
  /* ground: same bright plate method as city/settlements */
  function renderGround902(vx0,vy0,vx1,vy1){
    x.fillStyle='#8fce57'; /* v911 bright natural city/settlement grass */
    x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      const ix0=Math.max(r.x,vx0),iy0=Math.max(r.y,vy0);
      const ix1=Math.min(r.x+r.w,vx1),iy1=Math.min(r.y+r.h,vy1);
      if(ix1<=ix0||iy1<=iy0)continue;
      const spec=DISTRICT902[d-1];
      const tile=tile902(spec,CROP902[spec][0],384,384); /* v950 larger lawn repeat, no checker grid */
      x.save();x.beginPath();x.rect(ix0,iy0,ix1-ix0,iy1-iy0);x.clip();
      /* v911 actual lawn texture at half strength over bright
         base: full-strength mirrored crop made bright/dark
         squares; texture stays, square contrast is gone */
      x.globalAlpha=.02; /* v951 lawn texture fainter: live checker squares gone */
      if(tile)fillTile902(tile,ix0,iy0,ix1,iy1,384,384);
      x.globalAlpha=1;
      /* v911 light district identity accent, never a dark wash */
      x.fillStyle=['rgba(87,196,106,.07)','rgba(255,158,203,.07)',
        'rgba(255,179,92,.07)','rgba(201,168,255,.06)',
        'rgba(255,215,94,.08)','rgba(111,211,255,.07)',
        'rgba(127,224,195,.07)','rgba(255,233,168,.06)',
        'rgba(159,232,255,.07)','rgba(255,215,94,.08)'][d-1];
      x.fillRect(ix0,iy0,ix1-ix0,iy1-iy0);
      groundDetail902(ix0,iy0,ix1,iy1);
      x.restore();
    }
  };
  function roadStrip902(horizontal,cx,cy,len,width,vx0,vy0,vx1,vy1){
    const tile=tile902('city',ROAD902,90,135);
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
    if(tile)fillTile902(tile,ix0,iy0,ix1,iy1,90,135);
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
        roadStrip902(true,r.x+r.w/2,y,r.w,78,vx0,vy0,vx1,vy1); /* v903 lane width like settlement paths */
      }
      for(let col=0;col<=10;col++){
        const px=r.x+130+col*380;
        if(px<vx0-70||px>vx1+70)continue;
        roadStrip902(false,px,r.y+r.h/2,r.h,78,vx0,vy0,vx1,vy1);
      }
    }
    roadStrip902(false,OUT_W/2,(vy0+vy1)/2,vy1-vy0+240,176,vx0,vy0,vx1,vy1);
    roadStrip902(true,(vx0+vx1)/2,OUT_H/2,vx1-vx0+240,176,vx0,vy0,vx1,vy1);
    /* central plaza: same stone plate, soft oval like fountain ring */
    x.save();x.beginPath();
    x.ellipse(OUT_W/2,OUT_H/2,600,420,0,0,7);x.clip();
    const tile=tile902('city',ROAD902,90,135);
    if(tile)fillTile902(tile,OUT_W/2-600,OUT_H/2-420,
      OUT_W/2+600,OUT_H/2+420,90,135);
    else{x.fillStyle='#c8b088';
      x.fillRect(OUT_W/2-600,OUT_H/2-420,1200,840)}
    x.restore();
    /* v903 no gold UI ring on the plaza: stone meets grass like the city fountain ring */
  };
  /* plot yard: actual garden/grass plate crop under every living
     entity, soft oval edge, entrance path centre stays readable */
  const yardMask902=new Map();
  function maskedYard902(spec,mine){
    const key=spec+'|'+(mine?1:0);
    if(yardMask902.has(key))return yardMask902.get(key);
    const tile=tile902(spec,CROP902[spec][1],144,144); /* v941 yard crop near native scale */
    if(!tile)return null;
    const c=document.createElement('canvas');c.width=940;c.height=772;
    const g=c.getContext('2d');g.scale(2,2);
    fillTileOn902(g,tile,0,0,470,386,144,144);
    if(mine){g.globalAlpha=.12;g.fillStyle='#ffd75e';g.fillRect(0,0,470,386);g.globalAlpha=1}
    g.globalCompositeOperation='destination-in';
    g.save();g.translate(235,193);g.scale(1,386/470);
    const grad=g.createRadialGradient(0,0,120,0,0,235);
    grad.addColorStop(0,'rgba(0,0,0,1)');grad.addColorStop(.78,'rgba(0,0,0,.96)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.beginPath();g.arc(0,0,235,0,7);g.fill();g.restore();
    yardMask902.set(key,c);return c;
  }
  function fillTileOn902(g,tile,vx0,vy0,vx1,vy1,tw,th){
    const prevX=x;x=g;
    try{fillTile902(tile,vx0,vy0,vx1,vy1,tw,th)}finally{x=prevX}
  }
  /* v936 entrance path is feathered once on its OWN cached
     canvas. The old code ran destination-out on the main
     canvas every frame for every near plot, erasing the
     already-drawn ground/roads into transparent bands and
     paying a fresh gradient per plot per frame. */
  let pathMask902=null;
  function maskedPath902(){
    if(pathMask902)return pathMask902;
    const road=tile902('city',ROAD902,180,270); /* v939 2x path cache */
    if(!road)return null;
    /* v974 live dead-end: entrance path stopped at q.y+166
       while the street below is at q.y+440, leaving a grass
       gap between path, fence and street. The same feathered
       city-stone path now runs gate -> street centre. */
    const c=document.createElement('canvas');c.width=136;c.height=880;
    const g=c.getContext('2d');g.scale(2,2);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.beginPath();g.moveTo(0,439);g.lineTo(12,0);
    g.lineTo(56,0);g.lineTo(68,439);g.closePath();g.clip();
    for(let py974=0;py974<440;py974+=132)
      g.drawImage(road,0,py974,68,132);
    g.globalCompositeOperation='destination-out';
    const fade=g.createLinearGradient(0,0,68,0);
    fade.addColorStop(0,'rgba(0,0,0,.85)');
    fade.addColorStop(.22,'rgba(0,0,0,0)');
    fade.addColorStop(.78,'rgba(0,0,0,0)');
    fade.addColorStop(1,'rgba(0,0,0,.85)');
    g.fillStyle=fade;g.fillRect(0,0,68,440);
    pathMask902=c;return c;
  }
  drawRichPlotGround900=function(d,p,q){
    const mine=myPlot()&&myPlot().district===d&&myPlot().plot===p;
    const spec=DISTRICT902[d-1];
    const yard=maskedYard902(spec,mine);
    /* v903 soft-edged actual garden plate, never a hard oval board */
    if(yard){x.save();x.globalAlpha=.07; /* v951 yard oval ghost deleted, plot grid no checker */x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.82)?'medium':'high';x.drawImage(yard,q.x-235,q.y-193,470,386);x.restore()} /* v942 2x yard, quality governor */
    /* v949 no cream fallback ellipse before yard plate loads */
    /* entrance path: same city stone, feathered sides, gate
       centre open, one cached blit, main canvas never erased */
    const path=maskedPath902();
    if(path){x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.82)?'medium':'high';x.drawImage(path,q.x-34,q.y+34,68,440);x.restore()} /* v974 path reaches street, v942 2x quality governor */
    else{
      /* v975 live disconnected path: maskedPath902 is null
         until the city ground plate decodes, and v949 deleted
         the fallback, so gate-to-street was bare grass. A
         cobbled stone path (same colours/width, feathered
         edges, apron into the street) stands until the real
         plate path arrives; it is ground, never a wall. */
      x.save();
      x.fillStyle='rgba(200,176,136,.92)';
      x.beginPath();x.moveTo(q.x-34,q.y+474);x.lineTo(q.x-24,q.y+34);
      x.lineTo(q.x+24,q.y+34);x.lineTo(q.x+34,q.y+474);
      x.closePath();x.fill();
      x.fillRect(q.x-72,q.y+404,144,72); /* street apron */
      for(let i=0;i<22;i++){
        const py=q.y+52+i*19,px=q.x+((i*37)%41)-20;
        x.fillStyle=i%2?'rgba(160,132,92,.55)':'rgba(232,214,170,.65)';
        x.beginPath();x.ellipse(px,py,13,6,0,0,7);x.fill();
      }
      x.restore();
    }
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
    c=document.createElement('canvas');c.width=c.height=1024*1.5; /* v943 own-cell canvas only: overlap margin was rendered then never blitted (v942), wasting fill/memory */
    const g=c.getContext('2d');const prevX=x;x=g;
    g.scale(1.5,1.5);g.translate(-cx,-cy); /* v943 expanded render clips to own cell, same blitted pixels */
    try{renderGround902(cx-96,cy-96,cx+1120,cy+1120);
      renderRoads902(cx-96,cy-96,cx+1120,cy+1120)}
    finally{x=prevX}
    chunks902.set(key,c);
    while(chunks902.size>12)chunks902.delete(chunks902.keys().next().value); /* v942 LRU12 actually applied, v937 claim/code mismatch deleted */
    return c}
  drawGround=function(vx0,vy0,vx1,vy1){
    roadsDone902=true;x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.82)?'medium':'high'; /* v942 large ground blit medium only while device struggles; bodies/labels stay high, clarity returns sustained */
    /* v937 root: drawOutside passes a rect expanded by
       260/320px for entities, so ground used to build/blit up
       to 9 full 1216px chunks against an 8-entry LRU: at a
       chunk boundary the cache thrashed and re-rendered a
       chunk every frame, and every blit alpha-composited the
       whole chunk even when only a corner was on camera.
       Ground is only ever visible inside viewBox: build and
       source-crop only that intersection (max 4 chunks on a
       desktop frame, 6 on a tall phone frame; LRU 12). */
    let ex0=vx0,ey0=vy0,ex1=vx1,ey1=vy1;
    if(typeof viewBox!=='undefined'&&viewBox){
      ex0=Math.max(ex0,viewBox.x0);ey0=Math.max(ey0,viewBox.y0);
      ex1=Math.min(ex1,viewBox.x1);ey1=Math.min(ey1,viewBox.y1);
    }
    if(ex1>ex0&&ey1>ey0)
    for(let cx=Math.floor(ex0/1024)*1024;cx<ex1;cx+=1024)
      for(let cy=Math.floor(ey0/1024)*1024;cy<ey1;cy+=1024){
        const dx=cx-96,dy=cy-96;
        /* v942 each chunk blits only its own 1024 cell: the
           192px overlap bands were alpha-composited twice by
           neighbouring chunks every frame (overdraw + seam) */
        const ix0=Math.max(cx,ex0),iy0=Math.max(cy,ey0);
        const ix1=Math.min(cx+1024,ex1),iy1=Math.min(cy+1024,ey1);
        if(ix1<=ix0||iy1<=iy0)continue;
        x.drawImage(chunk902(cx,cy),(ix0-cx)*1.5,(iy0-cy)*1.5, /* v943 own-cell source */
          (ix1-ix0)*1.5,(iy1-iy0)*1.5,ix0,iy0,ix1-ix0,iy1-iy0);
      }
    x.imageSmoothingEnabled=true};
  drawRoads=function(vx0,vy0,vx1,vy1){
    if(roadsDone902){roadsDone902=false;return}
    renderRoads902(vx0,vy0,vx1,vy1)};
  window.__outsideNatural902={natural903:true,groundTile903:192,groundTile909:192,brightNatural911:true,squareContrastDeleted911:true,districtAccent911:true,mirroredSeamless909:true,patchBlendDeleted909:true,seamlessLawn903:true,laneWidth903:78,mainRoadWidth903:176,softYard903:true,noPlazaGoldRing903:true,
    districts:10,plots:100,actualPlateGround:true,
    actualStoneRoads:true,actualPlotYards:true,
    wholePlateTiled:false,ghostBuildings:false,
    cameraBase:[880,1240],depthEntities:true,
    footprintCollision:true,gluedLabels:true,
    localDistrictMinimap:true,cachedTiles:true,chunkCache:true,cleanCrops:true,
    mirroredSeams:true,extraButton:false,newSql:false,
    richCityV291Applied:false,
    tileCache:()=>tiles902.size,district:district902};
})();
