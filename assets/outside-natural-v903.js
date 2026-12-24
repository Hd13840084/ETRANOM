/* v903 outside-city exactly and naturally like Ash City + the
   3 settlements: the last procedural bodies are deleted.
   Water is the actual Rootwood pond plate clipped to a natural
   shore (collision shapes unchanged), plot fences/signs are the
   approved env fence/stone sprites used in settlements, and the
   farm is the actual Grainfield garden plate. Ground/roads/yards
   are the v902 actual-plate method at settlement scale. Separate
   depth entities, footprint collision, glued labels, cached
   chunks for FPS. No extra HUD/menu button, no new SQL,
   rich-city v291 NOT applied. */
(function(){
  const rootPlate903=typeof loadPlate==='function'
    ?loadPlate(new Image(),
      'assets/rootwood-ground-masterpiece-v800.webp','high'):null;
  const grainPlate903=typeof loadPlate==='function'
    ?loadPlate(new Image(),
      'assets/grainfield-ground-masterpiece-v800.webp','high'):null;
  let waterTile903=null,farmTile903=null;
  /* v945 toroidal edge blend (same method as v902 ground):
     opposite tile edges become identical, so water/farm repeat
     has no rectangular seam or checker band. Once per tile. */
  function seamless903(c){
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
  function makeTile903(img,crop,w,h){
    if(!img||typeof plateReady!=='function'||!plateReady(img))return null;
    /* v942 water/farm source tile supersampled 2x: the cache
       was 1.5x but this tile itself was 1x, so water stayed
       the blurriest surface outside. World size unchanged. */
    const c=document.createElement('canvas');c.width=w*2;c.height=h*2;
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,crop[0],crop[1],crop[2]-crop[0],crop[3]-crop[1],
      0,0,w*2,h*2);
    seamless903(c); /* v945 no water checker seam */
    return c;
  }
  function water903(){
    if(!waterTile903)
      /* actual Rootwood pond water + lilies, no bridge/person */
      waterTile903=makeTile903(rootPlate903,[95,1160,210,1205],110,50); /* v951 lilies below city scale, never giant */ /* v945 pure pond water: old crop included the grassy shore, tiled into checker bands */
    return waterTile903;
  }
  function fillMirrored903(tile,vx0,vy0,vx1,vy1,tw,th){
    /* v945 seamless tile: plain repeat, no offset seam */
    const x0=Math.floor(vx0/tw),x1=Math.floor(vx1/tw);
    const y0=Math.floor(vy0/th),y1=Math.floor(vy1/th);
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality='high';
    for(let gy=y0;gy<=y1;gy++)
      for(let gx=x0;gx<=x1;gx++)
        x.drawImage(tile,gx*tw,gy*th,tw,th);
    x.restore();
  }
  function blob903(cx,cy,rx,ry,seed,scale){
    x.beginPath();
    const n=30;
    for(let i=0;i<=n;i++){
      const a=i/n*Math.PI*2;
      const wob=1+Math.sin(a*3+seed)*0.018+Math.sin(a*7+seed*2)*0.012;
      const px=cx+Math.cos(a)*rx*wob*scale;
      const py=cy+Math.sin(a)*ry*wob*scale;
      if(i===0)x.moveTo(px,py);
      else{
        const pa=(i-.5)/n*Math.PI*2;
        const pw=1+Math.sin(pa*3+seed)*0.018+Math.sin(pa*7+seed*2)*0.012;
        x.quadraticCurveTo(
          cx+Math.cos(pa)*rx*pw*scale,cy+Math.sin(pa)*ry*pw*scale,px,py);
      }
    }
    x.closePath();
  }
  function shoreDetail903(cx,cy,rx,ry,seed){
    if(typeof drawEnvSpriteAt!=='function')return;
    for(let i=0;i<10;i++){
      const a=i/10*Math.PI*2+seed*.37;
      const px=cx+Math.cos(a)*(rx+34),py=cy+Math.sin(a)*(ry+30);
      /* v943 shore detail is cached per chunk: hero distance must not bake missing props into the cache */
      drawEnvSpriteAt(i%3===0?'stone':i%3===1?'grass':'flower',
        px,py,i%3===0?74:82,seed*10+i);
    }
  }
  drawWater=function(vx0,vy0,vx1,vy1){
    const t=performance.now()/700,tile=water903();
    for(let d=1;d<=10;d++)for(const w of outWater(d)){
      x.save();
      if(w.t==='e'){
        if(w.x+w.rx<vx0||w.x-w.rx>vx1||w.y+w.ry<vy0||w.y-w.ry>vy1){
          x.restore();continue;
        }
        /* sandy/grass shore just outside the collision ellipse */
        blob903(w.x,w.y,w.rx,w.ry,d*1.7,1.025);
        x.fillStyle='#c8b088';x.fill();
        blob903(w.x,w.y,w.rx,w.ry,d*1.7,1.008);
        x.fillStyle='rgba(96,150,74,.85)';x.fill();
        blob903(w.x,w.y,w.rx,w.ry,d*1.7,.985);
        x.clip();
        if(tile){fillMirrored903(tile,w.x-w.rx,w.y-w.ry,
          w.x+w.rx,w.y+w.ry,110,50);x.fillStyle='rgba(46,122,184,.30)';x.fillRect(w.x-w.rx,w.y-w.ry,w.rx*2,w.ry*2)} /* v951 blue wash mutes lily checker */
        else{x.fillStyle='#2e7ab8';
          x.fillRect(w.x-w.rx,w.y-w.ry,w.rx*2,w.ry*2)}
        x.fillStyle='rgba(150,225,255,.16)';
        x.beginPath();x.ellipse(w.x-w.rx*.25,w.y-w.ry*.32,
          w.rx*.52,w.ry*.38,-.12,0,7);x.fill();
        x.restore();x.save();
        shoreDetail903(w.x,w.y,w.rx,w.ry,d);
      }else if(w.t==='r'){
        /* sea: actual pond water to a wavy natural coast */
        x.beginPath();x.moveTo(w.x-58,w.y+w.h);
        for(let py=w.y+w.h;py>w.y-70;py-=72)
          x.lineTo(w.x-58+Math.sin(py*.01)*22,py);
        x.lineTo(w.x+w.w,w.y-70);x.lineTo(w.x+w.w,w.y+w.h);
        x.closePath();x.fillStyle='#dcc492';x.fill();
        x.beginPath();x.moveTo(w.x,w.y+w.h);
        for(let py=w.y+w.h;py>w.y;py-=72)
          x.lineTo(w.x+Math.sin(py*.01)*18,py);
        x.lineTo(w.x+w.w,w.y);x.lineTo(w.x+w.w,w.y+w.h);
        x.closePath();x.clip();
        if(tile){fillMirrored903(tile,Math.max(w.x,vx0),Math.max(w.y,vy0),
          Math.min(w.x+w.w,vx1),Math.min(w.y+w.h,vy1),110,50);x.fillStyle='rgba(46,122,184,.30)';x.fillRect(Math.max(w.x,vx0),Math.max(w.y,vy0),Math.min(w.x+w.w,vx1)-Math.max(w.x,vx0),Math.min(w.y+w.h,vy1)-Math.max(w.y,vy0))} /* v951 sea wash */
        else{x.fillStyle='#2e7ab8';x.fillRect(w.x,w.y,w.w,w.h)}
      }else{
        /* river: shore stroke under actual water pattern, bridge clear */
        x.lineCap='round';x.lineJoin='round';
        x.strokeStyle='#c8b088';x.lineWidth=w.w+34;
        x.beginPath();w.pts.forEach((p,i)=>
          i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
        x.strokeStyle='rgba(96,150,74,.8)';x.lineWidth=w.w+14;
        x.beginPath();w.pts.forEach((p,i)=>
          i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
        if(tile){
          x.strokeStyle=x.createPattern(tile,'repeat');
        }else x.strokeStyle='#2e7ab8';
        x.lineWidth=w.w-14;
        x.beginPath();w.pts.forEach((p,i)=>
          i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
      }
      x.restore();
    }
    /* living sparkle only on real water near the camera */
    for(let i=0;i<28;i++){
      const px=vx0+outHash(i,Math.floor(t))*(vx1-vx0);
      const py=vy0+outHash(Math.floor(t),i)*(vy1-vy0);
      if(outInWater(px,py))outEllipse(px,py,24,5,'rgba(255,255,255,.5)');
    }
  };
  /* v937 continuous fence from the real env piece: the sprite is
     one diagonal isometric segment with a baked shadow; tiling it
     made a disconnected floating zigzag (live v936). Combine its
     own post and rail crops instead: posts on the collision rect,
     rails stretched post-to-post, one soft contact shadow under
     the run. Gate gap stays truly open. */
  function fencePost903(px,py,h){
    if(typeof envAtlas==='undefined'||typeof plateReady!=='function'||
       !plateReady(envAtlas)){
      /* v975 live incomplete fence: env atlas not decoded yet
         meant NO posts/rails at all (invisible fence, hero
         walked through the drawn line). Timber post stands
         until the real env piece arrives. */
      x.save();x.fillStyle='#6b4a2a';
      x.fillRect(px-6,py-h,12,h);
      x.fillStyle='#8a6238';x.fillRect(px-8,py-h-4,16,8);
      x.restore();return true;
    }
    x.save();
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(envAtlas,802,299,34,199,px-7,py-h,14,h); /* v951 post not stretched, city waist scale */
    x.restore();return true;
  }
  function fenceRail903(x0,y0,x1,y1){
    if(typeof envAtlas==='undefined'||typeof plateReady!=='function'||
       !plateReady(envAtlas)){
      x.save();x.strokeStyle='#7a5632';x.lineWidth=9;
      x.lineCap='round';x.beginPath();
      x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();
      x.strokeStyle='rgba(255,220,170,.35)';x.lineWidth=3;
      x.beginPath();x.moveTo(x0,y0-2);x.lineTo(x1,y1-2);
      x.stroke();x.restore();return true;
    }
    const len=Math.hypot(x1-x0,y1-y0);
    x.save();x.translate((x0+x1)/2,(y0+y1)/2);
    x.rotate(Math.atan2(y1-y0,x1-x0));
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(envAtlas,884,352,44,20,-len/2,-5,len,10); /* v945 pure rail wood, thinner city-scale rail */
    x.restore();return true;
  }
  function fenceRun903(x0,y0,x1,y1){
    const len=Math.hypot(x1-x0,y1-y0);
    const n=Math.max(1,Math.round(len/64)); /* v975 complete fence: posts close enough that no gap reads as an opening */
    x.save();x.strokeStyle='rgba(20,26,12,.20)';
    x.lineWidth=10;x.lineCap='round';x.beginPath();
    x.moveTo(x0,y0+5);x.lineTo(x1,y1+5);x.stroke(); /* v941 contact shadow follows run, no floating ellipse */
    x.restore();
    for(let i=0;i<n;i++){
      const ax=x0+(x1-x0)*i/n,ay=y0+(y1-y0)*i/n;
      const bx=x0+(x1-x0)*(i+1)/n,by=y0+(y1-y0)*(i+1)/n;
      fenceRail903(ax,ay-36,bx,by-36);
      fenceRail903(ax,ay-18,bx,by-18); /* v951 rails inside waist-high posts */
    }
    for(let i=0;i<=n;i++)
      fencePost903(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,48); /* v951 fence below hero waist, never huge/stretched */
  }
  window.__drawPlotFence903=function(d,p,q,mine,occ){
    /* one continuous fence on the collision rounded rect:
       corners meet, front gate gap truly open */
    fenceRun903(q.x-118,q.y-158,q.x+118,q.y-158); /* v952 back fence inside plot, inter-house lane open */
    fenceRun903(q.x-118,q.y-158,q.x-142,q.y+172); /* v952 side fence never seals the 80px lane */
    fenceRun903(q.x+118,q.y-158,q.x+142,q.y+172);
    fenceRun903(q.x-142,q.y+172,q.x-64,q.y+172);
    fenceRun903(q.x+64,q.y+172,q.x+142,q.y+172);
    fencePost903(q.x-64,q.y+172,54);
    fencePost903(q.x+64,q.y+172,54); /* v952 gate posts inside fence line */
    /* sign: actual stone + post, label glued above */
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt('stone',q.x+116,q.y+158,54,d*3+p); /* v952 sign inside fence, lane clear */
    fencePost903(q.x+116,q.y+128,44);
    if(window.__plotBand857&&
       (mine||occ||dist(q.x,q.y,hero.x,hero.y)<520))
      label(q.x+116,q.y+62,'قطعه '+fa(p),'#fff2c4',23,true);
  };
  window.__drawFarm903=function(px,py){
    if(!farmTile903)
      /* actual Grainfield cabbage garden + fence, no person/cart */
      farmTile903=makeTile903(grainPlate903,[845,745,1010,905],330,320);
    x.save();
    blob903(px-80,py,560,165,5.1,1);
    x.clip();
    if(farmTile903)fillMirrored903(farmTile903,px-640,py-165,
      px+480,py+165,330,320);
    else{x.fillStyle='rgba(154,168,88,.85)';
      x.fillRect(px-640,py-165,1120,330)}
    x.restore();
    x.save();
    blob903(px-80,py,560,165,5.1,1);
    x.strokeStyle='rgba(96,150,74,.55)';x.lineWidth=16;x.stroke();
    x.restore();
  };

  /* --- v903 house construction: real separate entities, never the
     flat atlas photo (dark background + isometric yard diamond +
     number badge pasted on the plot). The house BODY is cut from
     its atlas cell by flood-removing the dark background, then set
     on the actual yard with foundation stones, base shadow,
     entrance ring and depth at its real base, exactly like a
     city/settlement building piece. All 5 stages are separate
     entities: survey/foundation, skeleton posts/beams, walls,
     roof, facade/yard. --- */
  const HOUSE_BOX903=[
    [42,18,140,112],[42,14,145,112],[50,14,150,108],[50,18,155,112],
    [42,18,150,112],[32,28,155,128],[42,28,155,132],[50,28,160,128],
    [50,38,155,128],[50,38,150,128],[32,28,160,138],[32,28,170,138],
    [50,16,160,138],[50,38,165,132],[42,26,175,142],[22,38,180,148],
    [42,26,165,152],[42,26,170,148],[38,26,175,152],[22,16,185,162]];
  const housePieceCache903=new Map();
  function housePiece903(t,part){
    const key=t+'|'+part;
    if(housePieceCache903.has(key))return housePieceCache903.get(key);
    if(typeof houseAtlas==='undefined'||!plateReady(houseAtlas))return null;
    const box=HOUSE_BOX903[t-1]||HOUSE_BOX903[0];
    const col=(t-1)%5,row=Math.floor((t-1)/5);
    let [x0,y0,x1,y1]=box;
    if(part==='walls')y0=y0+(y1-y0)*.42;
    if(part==='roof')y1=y0+(y1-y0)*.62;
    const w=x1-x0,h=y1-y0;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.drawImage(houseAtlas,col*200+x0,row*200+y0,w,h,0,0,w,h);
    try{ /* flood-remove dark atlas background from the edges */
      const id=g.getImageData(0,0,w,h),d=id.data;
      const dark=i=>d[i]<44&&d[i+1]<44&&d[i+2]<70&&d[i+2]>d[i]+4&&
        Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<26;
      const seen=new Uint8Array(w*h),stack=[];
      for(let xx=0;xx<w;xx++){stack.push(xx,(h-1)*w+xx)}
      for(let yy=0;yy<h;yy++){stack.push(yy*w,yy*w+w-1)}
      while(stack.length){
        const n=stack.pop();
        if(seen[n]||!dark(n*4))continue;
        seen[n]=1;d[n*4+3]=0;
        const nx=n%w,ny=(n/w)|0;
        if(nx>0)stack.push(n-1);
        if(nx<w-1)stack.push(n+1);
        if(ny>0)stack.push(n-w);
        if(ny<h-1)stack.push(n+w);
      }
      g.putImageData(id,0,0);
    }catch(e){}
    /* soft polygon edge like city/settlement pieces */
    g.globalCompositeOperation='destination-in';
    const grad=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.34,
      w/2,h/2,Math.max(w,h)*.74);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.86,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.fillRect(0,0,w,h);
    housePieceCache903.set(key,c);
    return c;
  }
  function houseSize903(t){
    const box=HOUSE_BOX903[t-1]||HOUSE_BOX903[0];
    const w=262+Math.min(19,t-1)*2; /* v903 settlement building scale */
    return{w,h:w*(box[3]-box[1])/(box[2]-box[0])};
  }
  function foundation903(q,w){
    /* actual stone/pebble env pieces along the real base */
    if(typeof drawEnvSpriteAt!=='function')return;
    for(let dx=-w/2+18;dx<w/2;dx+=44)
      drawEnvSpriteAt(dx%88?'stone':'pebbles',q.x+dx,q.y+42,58,dx);
  }
  function timber903(px,py,w,h,rot){
    if(typeof envAtlas==='undefined'||!plateReady(envAtlas))return;
    x.save();x.translate(px,py);if(rot)x.rotate(rot);
    x.fillStyle='rgba(0,0,0,.28)';
    x.beginPath();x.ellipse(0,4,w*.4,7,0,0,7);x.fill();
    /* centre post of the approved fence sprite = real timber */
    x.drawImage(envAtlas,768+104,256+20,48,216,-w/2,-h,w,h);
    x.restore();
  }
  function scaffold903(q,w,h){
    for(const sx of[-178,178]){
      timber903(q.x+sx,q.y+18,34,h+70,0);
      timber903(q.x+sx*.92,q.y-h*.42,24,150,sx<0?.62:-.62);
    }
    timber903(q.x,q.y-h-34,w+70,30,Math.PI/2);
    if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('log',q.x-132,q.y+72,92,3);
      drawEnvSpriteAt('stone',q.x+132,q.y+72,84,5);
      drawEnvSpriteAt('barrel',q.x+158,q.y+58,72,7);
    }
  }
  window.__drawHouse903=function(d,p,q,t,mine,occ){
    const{w,h}=houseSize903(t),base=q.y+36;
    x.save();
    x.fillStyle='rgba(20,26,12,.30)';
    x.beginPath();x.ellipse(q.x+16,base+8,w*.46,20,0,0,7);x.fill();
    x.restore();
    foundation903(q,w);
    const piece=housePiece903(t,'full');
    if(piece){
      x.save();
      if(hero.y<base-4&&hero.y>base-h&&Math.abs(hero.x-q.x)<w*.46)
        x.globalAlpha=.42; /* hero readable behind house, city method */
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high' /* v939 sharp like city */;
      x.drawImage(piece,q.x-w/2,base-h,w,h);
      x.restore();
    }
    x.save();
    x.strokeStyle='rgba(255,215,94,.9)';x.lineWidth=4;
    x.beginPath();x.ellipse(q.x,q.y+52,54,16,0,0,7);x.stroke();
    x.restore();
    if(dist(hero.x,hero.y,q.x,q.y)<760)
      label(q.x,base-h-14,(mine?'🏠 خانهٔ تو — ':
        '🏡 '+(occ?occ.hero_name+' — ':''))+HOUSE_TYPES[t-1],
        '#ffe9a8',20,true);
  };
  /* 5 real stages; replaces procedural polygon construction */
  drawConstruction253=function(){
    if(scene!=='outside'||!S.houseBuild||!myPlot()||
       S.houseBuild.complete||!S.houseBuild.type)return;
    const b=S.houseBuild,q=plotPos(b.district,b.plot),t=b.type;
    if(dist(hero.x,hero.y,q.x,q.y)>1100)return;
    const st=b.stage,{w,h}=houseSize903(t),base=q.y+36;
    x.save();
    x.fillStyle='rgba(20,26,12,.30)';
    x.beginPath();x.ellipse(q.x+14,base+8,w*.48,20,0,0,7);x.fill();
    x.restore();
    if(st===0){ /* stage 1: survey + foundation stones + materials */
      foundation903(q,w);
      for(const dx of[-w/2,w/2])for(const dy of[-70,30])
        timber903(q.x+dx,q.y+dy,22,64,0);
      if(typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('log',q.x-132,q.y+72,92,3);
        drawEnvSpriteAt('stone',q.x+132,q.y+72,84,5);
        drawEnvSpriteAt('pebbles',q.x,q.y+58,76,9);
      }
    }else if(st===1){ /* stage 2: skeleton posts + beams */
      foundation903(q,w);
      for(const dx of[-w/2+16,-w/4,0,w/4,w/2-16])
        timber903(q.x+dx,base,30,h*.82,0);
      timber903(q.x,base-h*.82,w,28,Math.PI/2);
      timber903(q.x-w/4,base-h*.55,22,150,.7);
      timber903(q.x+w/4,base-h*.55,22,150,-.7);
      scaffold903(q,w,h*.82);
    }else if(st===2){ /* stage 3: real walls piece + corner posts */
      foundation903(q,w);
      const walls=housePiece903(t,'walls');
      if(walls){
        const wh=h*.58;
        x.save();
        if(hero.y<base-4&&Math.abs(hero.x-q.x)<w*.46)x.globalAlpha=.55;
        x.drawImage(walls,q.x-w/2,base-wh,w,wh);x.restore();
      }
      for(const dx of[-w/2+14,w/2-14])timber903(q.x+dx,base,28,h*.86,0);
      timber903(q.x,base-h*.86,w,26,Math.PI/2);
      scaffold903(q,w,h*.86);
    }else if(st===3){ /* stage 4: roof piece over walls + scaffold */
      foundation903(q,w);
      const walls=housePiece903(t,'walls'),roof=housePiece903(t,'roof');
      x.save();
      if(hero.y<base-4&&hero.y>base-h&&Math.abs(hero.x-q.x)<w*.46)
        x.globalAlpha=.42;
      if(walls)x.drawImage(walls,q.x-w/2,base-h*.58,w,h*.58);
      if(roof)x.drawImage(roof,q.x-w/2,base-h,w,h*.62);
      x.restore();
      scaffold903(q,w,h);
    }else{ /* stage 5: facade + yard, scaffold gone */
      window.__drawHouse903(b.district,b.plot,q,t,true,null);
      if(typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('lantern',q.x-132,q.y+72,82,4);
        drawEnvSpriteAt('flower',q.x+132,q.y+72,80,6);
        drawEnvSpriteAt('bench',q.x-118,q.y+96,88,8);
      }
    }
    x.save();
    x.strokeStyle='rgba(255,215,94,.85)';x.lineWidth=4;
    x.beginPath();x.ellipse(q.x,q.y+52,54,16,0,0,7);x.stroke();
    x.restore();
    label(q.x,base-h-34,'🏗️ '+HOUSE_TYPES[t-1]+
      ' — مرحله '+fa(Math.min(5,st+1))+' از ۵','#ffd75e',20,true);
  };
  /* minimap title can never stay Ash City in a settlement: exact
     title repainted over the static layer every draw */
  const prevMini903=drawMini;
  drawMini=function(){
    prevMini903();
    try{
      const el=document.getElementById('miniCv');if(!el)return;
      const m=el.getContext('2d');
      let title='شهر خاکستر';
      if(scene==='in'&&curB)title=curB.name;
      else if(SETTLEMENTS[scene])title=SETTLEMENTS[scene].name;
      else if(scene==='outside')title='بیرون شهر';
      else if(scene==='bossroom')title='اتاق باس';
      else if(typeof sceneName==='function')title=sceneName(scene);
      m.save();
      m.fillStyle='#16241c';m.fillRect(4,2,292,34);
      m.direction='rtl';m.textAlign='center';
      let fs=23; /* v909 readable minimap title */m.font='900 '+fs+'px Vazirmatn,Tahoma';
      while(fs>15&&m.measureText(title).width>286){
        fs--;m.font='900 '+fs+'px Vazirmatn,Tahoma';
      }
      m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.92)';
      m.strokeText(title,150,26);
      m.fillStyle='#ffe9a8';m.fillText(title,150,26);
      m.restore();
    }catch(e){}
  };
  window.__outsideNatural903={
    exactLikeCitySettlements:true,actualPondWater:true,
    proceduralWaterDeleted:true,actualEnvFenceSign:true,
    proceduralFenceSignDeleted:true,actualGrainfieldFarm:true,
    proceduralFarmRowsDeleted:true,groundTile180:true,seamlessLawn:true,houseCutBody:true,houseStages5:true,houseDepthCollision:true,houseBaseShadowEntranceYard:true,flatAtlasPhotoDeleted:true,minimapTitleExact:true,scaleHero96Npc108:true,
    laneWidth78:true,mainRoadWidth176:true,softYard:true,
    noPlazaGoldRing:true,depthEntities:true,
    footprintCollision:true,gateOpen:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
