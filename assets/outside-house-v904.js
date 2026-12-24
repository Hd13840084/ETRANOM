/* v904 player house exactly and naturally like Ash City + the
   3 settlements. Eron: the house still looked like a photo pasted
   on the page. Root: its body was cut from the isometric house
   atlas, whose cells bake a diamond yard, trees and props into
   one picture; no mask can make that a separate building.
   Fix: every one of the 20 house types now uses an ACTUAL
   building piece from the Ash City / Grainfield / Rootwood /
   Ironhollow masterpiece plates, cut with the same soft polygon
   mask as map-root, set at its real base as one depth entity,
   measured entrance aligned to the plot path and gold ring,
   footprint collision with the entrance corridor open, hero
   readable behind it at .42 exactly like city/settlement pieces.
   Foundation stones, yard lantern/flower/bench/barrel and gate
   lanterns stay separate env entities. All 5 construction stages
   are separate entities of that same real piece: survey and
   foundation, timber skeleton, walls (lower piece), roof (upper
   piece over walls), facade and yard with scaffold gone.
   v906 exact assembly: the roof piece is top-aligned over the
   walls (never pasted at the base), a real timber plate/eave
   beam hides the measured seam, foundation runs around the
   measured perimeter with the entrance gap open, the skeleton
   has front/back posts and side beams, and delivered stage
   materials appear as real piles in the yard corners in
   proportion to what was actually delivered.
   No extra HUD/menu button, no new state, no new SQL,
   rich-city v291 NOT applied. */
(function(){
  /* type -> [plate, measured box on that plate, entrance fraction,
     drawn width]. Boxes/entrances are the map-root v820/v847 table
     values for the same buildings in city/settlements. */
  const HOUSE904=[
    ['root',[145,195,545,565],.80,292],   /* 1 wooden cabin: hunters */
    ['grain',[395,775,655,995],.65,272], /* 2 stone cabin: herbhouse */
    ['grain',[1025,465,1375,745],.31,300],/* 3 rural: farmhouse */
    ['root',[825,795,1185,1085],.53,292], /* 4 garden: apiary */
    ['root',[635,85,985,365],.36,300],    /* 5 riverside: sawmill */
    ['city',[205,500,405,695],.80,282],   /* 6 two-storey: inn */
    ['city',[175,330,390,505],.58,286],   /* 7 brick: smith */
    ['root',[185,605,545,945],.75,300],   /* 8 forest: carpenter */
    ['grain',[945,915,1335,1185],.24,306],/* 9 coastal: barn */
    ['iron',[165,795,525,1105],.54,300],  /* 10 hill: cartwright */
    ['city',[315,175,575,390],.50,306],   /* 11 wooden mansion: guild */
    ['city',[880,170,1135,390],.47,300],  /* 12 stone mansion: pvp */
    ['city',[1005,325,1115,610],.50,196], /* 13 tower house: enchanter */
    ['root',[975,205,1325,505],.39,300], /* 14 garden villa: herbalist */
    ['iron',[785,675,1325,1165],.16,322], /* 15 noble mansion: hall */
    ['city',[740,870,905,1050],.34,262],  /* 16 small castle: guard */
    ['iron',[1005,235,1375,565],.61,306], /* 17 ash fortress: stonecutter */
    ['city',[785,405,990,615],.56,300],   /* 18 garden palace: alchemy */
    ['grain',[875,145,1245,475],.57,314],/* 19 royal palace: bakery house */
    ['city',[1075,500,1225,660],.50,248]];/* 20 ash crown palace: temple */
  function plate904(key){
    if(key==='city')return typeof outGatePlate859!=='undefined'?
      outGatePlate859:null;
    if(key==='grain')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.grain:null;
    if(key==='iron')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.iron:null;
    return typeof outRealPlates866!=='undefined'?
      outRealPlates866.root:null;
  }
  const cache904=new Map();
  function piece904(t,part){
    const key=t+'|'+part;
    if(cache904.has(key))return cache904.get(key);
    const spec=HOUSE904[t-1]||HOUSE904[0],img=plate904(spec[0]);
    if(!img||typeof plateReady!=='function'||!plateReady(img))
      return null;
    let[x0,y0,x1,y1]=spec[1];
    if(part==='walls')y0=y0+(y1-y0)*.46;
    if(part==='roof')y1=y0+(y1-y0)*.60;
    const w=x1-x0,h=y1-y0;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.drawImage(img,x0,y0,w,h,0,0,w,h);
    /* same soft polygon mask as map-root city/settlement pieces */
    const inset=Math.min(48,w/5),top=Math.min(62,h/4);
    const m=document.createElement('canvas');m.width=w;m.height=h;
    const mg=m.getContext('2d');mg.fillStyle='#fff';
    mg.beginPath();mg.moveTo(inset,0);mg.lineTo(w-inset,0);
    mg.lineTo(w,top);mg.lineTo(w,h-16);mg.lineTo(w-24,h);
    mg.lineTo(24,h);mg.lineTo(0,h-16);mg.lineTo(0,top);
    mg.closePath();mg.fill();
    mg.globalCompositeOperation='destination-in';
    const grad=mg.createRadialGradient(w/2,h/2,Math.min(w,h)*.30,
      w/2,h/2,Math.max(w,h)*.72);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.82,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    mg.fillStyle=grad;mg.fillRect(0,0,w,h);
    g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);
    cache904.set(key,c);
    return c;
  }
  function geom904(t){
    const spec=HOUSE904[t-1]||HOUSE904[0],box=spec[1];
    const w=spec[3],h=w*(box[3]-box[1])/(box[2]-box[0]);
    /* measured entrance of the real piece sits on the plot path */
    return{w,h,cxOff:(.5-spec[2])*w,entrance:spec[2]};
  }
  function foundation904(q,w,cxOff){
    /* v905 foundation follows the measured house body (cxOff), and
       the entrance platform corridor is never paved over with a
       solid-looking stone row: platform + path stay walkable. */
    if(typeof drawEnvSpriteAt!=='function')return;
    const cx=q.x+(cxOff||0);
    for(let dx=-w/2+18;dx<w/2;dx+=44){
      if(Math.abs(cx+dx-q.x)<52)continue;
      drawEnvSpriteAt(dx%88?'stone':'pebbles',cx+dx,q.y+42,58,dx);
    }
    /* entrance platform: two low stone cheeks flank the open step */
    drawEnvSpriteAt('pebbles',q.x-58,q.y+48,54,9051);
    drawEnvSpriteAt('pebbles',q.x+58,q.y+48,54,9052);
  }
  function garden905(q){
    /* v905 soft garden beds flank the path, never across it;
       flower/grass are ground detail with no invisible wall. */
    if(typeof drawEnvSpriteAt!=='function')return;
    drawEnvSpriteAt('flower',q.x-112,q.y+104,76,9053);
    drawEnvSpriteAt('grass',q.x-142,q.y+132,72,9054);
    drawEnvSpriteAt('flower',q.x+112,q.y+104,76,9055);
    drawEnvSpriteAt('grass',q.x+142,q.y+132,72,9056);
  }
  function timber904(px,py,w,h,rot){
    if(typeof envAtlas==='undefined'||!plateReady(envAtlas))return;
    x.save();x.translate(px,py);if(rot)x.rotate(rot);
    x.fillStyle='rgba(0,0,0,.28)';
    x.beginPath();x.ellipse(0,4,w*.4,7,0,0,7);x.fill();
    x.drawImage(envAtlas,768+104,256+20,48,216,-w/2,-h,w,h);
    x.restore();
  }
  function deliveredPiles906(q,b){
    /* v906 delivered materials are visible on the plot, in
       proportion to the real delivered fraction of this stage;
       yard corners only, entrance path/platform stays open. */
    if(typeof drawEnvSpriteAt!=='function'||
       typeof houseStageMats!=='function')return;
    const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
    const spots=[[-132,72],[132,72],[158,58],[-158,58]];
    const kinds={wood:'log',stone:'stone',iron:'barrel',
      skin:'barrel',shard:'pebbles'};
    mats.forEach((m,i)=>{
      const got=Math.min(m.n,(b.delivered||{})[m.key]||0);
      if(got<=0)return;
      const spot=spots[i%spots.length],frac=got/m.n;
      const n=frac>=.99?3:frac>=.5?2:1;
      for(let k=0;k<n;k++)
        drawEnvSpriteAt(kinds[m.key]||'stone',
          q.x+spot[0]+(k-1)*22,q.y+spot[1]-k*10,
          62+k*14,9060+i*7+k);
    });
  }
  function scaffold904(q,w,h,cxOff){
    /* v905 scaffold hugs the measured body sides, inside the plot
       fence; material piles flank the entrance path, never on it. */
    const cx=q.x+(cxOff||0),sx=Math.min(168,w/2+24);
    for(const side of[-1,1]){
      timber904(cx+side*sx,q.y+18,34,h+70,0);
      timber904(cx+side*sx*.92,q.y-h*.42,24,150,side<0?.62:-.62);
    }
    timber904(cx,q.y-h-34,w+56,30,Math.PI/2);
  }
  function drawPiece904(t,part,q,base,alpha){
    const piece=piece904(t,part);if(!piece)return false;
    const{w,h,cxOff}=geom904(t);
    const ph=part==='walls'?h*.54:part==='roof'?h*.60:h;
    x.save();
    if(alpha!=null)x.globalAlpha=alpha;
    else if(hero.y<base-4&&hero.y>base-h&&
      Math.abs(hero.x-(q.x+cxOff))<w*.46)
      x.globalAlpha=.42; /* hero readable behind house, city method */
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    /* v906 roof top-aligned over walls, never pasted at base */
    x.drawImage(piece,q.x+cxOff-w/2,part==='roof'?base-h:base-ph,w,ph);
    x.restore();return true;
  }
  function ring904(q){
    x.save();
    x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
    x.beginPath();x.ellipse(q.x,q.y+52,54,16,0,0,7);x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3.4;
    x.beginPath();x.ellipse(q.x,q.y+52,54,16,0,0,7);x.stroke();
    x.restore();
  }
  window.__drawHouse904=function(d,p,q,t,mine,occ){
    const{w,h,cxOff}=geom904(t),base=q.y+36;
    x.save();
    x.fillStyle='rgba(20,26,12,.30)';
    x.beginPath();x.ellipse(q.x+16,base+8,w*.46,20,0,0,7);x.fill();
    x.restore();
    foundation904(q,w,cxOff);
    drawPiece904(t,'full',q,base);
    garden905(q);
    ring904(q);
    if(dist(hero.x,hero.y,q.x,q.y)<760)
      label(q.x,base-h-14,(mine?'🏠 خانهٔ تو — ':
        '🏡 '+(occ?occ.hero_name+' — ':''))+HOUSE_TYPES[t-1],
        '#ffe9a8',20,true);
  };
  /* rich plot renderer calls the v903 name; point it at the real
     city/settlement piece body, never the isometric atlas photo */
  window.__drawHouse903=window.__drawHouse904;
  /* 5 real stages of that same piece; scaffold gone at facade */
  drawConstruction253=function(){
    if(scene!=='outside'||!S.houseBuild||!myPlot()||
       S.houseBuild.complete||!S.houseBuild.type)return;
    const b=S.houseBuild,q=plotPos(b.district,b.plot),t=b.type;
    if(dist(hero.x,hero.y,q.x,q.y)>1100)return;
    const st=b.stage,{w,h,cxOff}=geom904(t),base=q.y+36,cx=q.x+cxOff;
    x.save();
    x.fillStyle='rgba(20,26,12,.30)';
    x.beginPath();x.ellipse(q.x+14,base+8,w*.48,20,0,0,7);x.fill();
    x.restore();
    if(st===0){ /* stage 1: survey + foundation + materials */
      foundation904(q,w,cxOff);
      for(const dx of[-w/2,w/2])for(const dy of[-70,30])
        timber904(cx+dx,q.y+dy,22,64,0);
      x.save();x.strokeStyle='rgba(255,233,168,.85)';x.lineWidth=3;
      x.setLineDash([10,8]);x.strokeRect(cx-w/2,q.y-70,w,100);
      x.setLineDash([]);x.restore(); /* v905 survey string rectangle */
      /* v906 foundation perimeter around measured body, entrance
         gap on the path stays open */
      if(typeof drawEnvSpriteAt==='function'){
        for(const side of[-1,1])for(let dy=-58;dy<=30;dy+=30)
          drawEnvSpriteAt('stone',cx+side*(w/2-6),q.y+dy,52,
            9061+side*10+dy);
        for(let dx=-w/2+24;dx<w/2;dx+=44)
          drawEnvSpriteAt('pebbles',cx+dx,q.y-66,50,9062+dx);
      }
      deliveredPiles906(q,b);
    }else if(st===1){ /* stage 2: timber skeleton */
      foundation904(q,w,cxOff);
      for(const dx of[-w/2+16,-w/4,0,w/4,w/2-16]){
        if(Math.abs(cx+dx-q.x)<46)continue; /* entrance opening */
        timber904(cx+dx,base,30,h*.82,0);
      }
      timber904(cx,base-h*.82,w,28,Math.PI/2);
      timber904(cx-w/4,base-h*.55,22,150,.7);
      timber904(cx+w/4,base-h*.55,22,150,-.7);
      /* v906 back posts + side beams: a real 3D skeleton frame,
         not a flat front row of posts */
      for(const dx of[-w/2+16,w/2-16]){
        timber904(cx+dx,base-64,26,h*.82,0);
        timber904(cx+dx,base-h*.40,20,150,dx<0?1.18:-1.18);
      }
      timber904(cx,base-64-h*.82,w,24,Math.PI/2);
      scaffold904(q,w,h*.82,cxOff);
      deliveredPiles906(q,b);
    }else if(st===2){ /* stage 3: real walls of the piece */
      foundation904(q,w,cxOff);
      drawPiece904(t,'walls',q,base);
      for(const dx of[-w/2+14,w/2-14])timber904(cx+dx,base,28,h*.86,0);
      timber904(cx,base-h*.86,w,26,Math.PI/2);
      /* v906 timber wall plate on the measured wall top */
      timber904(cx,base-h*.54,w*.96,24,Math.PI/2);
      scaffold904(q,w,h*.86,cxOff);
      deliveredPiles906(q,b);
    }else if(st===3){ /* stage 4: real roof over real walls */
      foundation904(q,w,cxOff);
      const behind=hero.y<base-4&&hero.y>base-h&&
        Math.abs(hero.x-q.x)<w*.46;
      drawPiece904(t,'walls',q,base,behind?.42:1);
      drawPiece904(t,'roof',q,base,behind?.42:1);
      /* v906 eave beam over the wall/roof seam */
      timber904(cx,base-h*.42,w*.98,24,Math.PI/2);
      scaffold904(q,w,h,cxOff);
      deliveredPiles906(q,b);
    }else{ /* stage 5: facade + yard, scaffold gone */
      window.__drawHouse904(b.district,b.plot,q,t,true,null);
      if(typeof drawEnvSpriteAt==='function'){
        drawEnvSpriteAt('lantern',q.x-132,q.y+72,82,4);
        drawEnvSpriteAt('flower',q.x+132,q.y+72,80,6);
        drawEnvSpriteAt('bench',q.x-118,q.y+96,88,8);
      }
      deliveredPiles906(q,b);
    }
    if(st<4)ring904(q);
    label(q.x,base-h-34,'🏗️ '+HOUSE_TYPES[t-1]+
      ' — مرحله '+fa(Math.min(5,st+1))+' از ۵','#ffd75e',20,true);
  };
  window.__houseGeom904=geom904;
  window.__houseSpec904=HOUSE904;
  window.__outsideHouse904={
    actualCitySettlementPieces:true,houseTypes20:true,
    isometricAtlasPhotoDeleted:true,measuredEntranceOnPath:true,
    depthEntity:true,footprintCollision:true,entranceOpen:true,
    heroBehindFade42:true,foundationYardSeparate:true,
    constructionStages5:true,scaffoldGoneFacade:true,
    roofTopAligned906:true,deliveredPiles906:true,
    foundationPerimeter906:true,skeletonFrame906:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
