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
   v907 progressive exact assembly: delivered materials are
   visibly incorporated course by course (foundation perimeter,
   skeleton posts/beams, wall piece rising from its base, roof
   piece covering from the eave upward, facade/yard details),
   remaining yard piles shrink as they are incorporated, the
   scaffold stays until the facade stage is actually complete,
   and one shared footprint table drives both the drawn piles/
   posts/stones and their collision. No stage pops in as a
   finished photo. No extra HUD/menu button, no new state, no new SQL,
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
  function geom904(t){
    const spec=HOUSE904[t-1]||HOUSE904[0],box=spec[1];
    /* v910 coordinate every house with hero/fence/neighbours:
       fixed width made tall-aspect pieces tower over the plot;
       only tower/castle/fortress/palace types keep extra height */
    const aspect=(box[3]-box[1])/(box[2]-box[0]);
    const maxH910=t===13?430:[15,16,17,19,20].includes(t)?384:344;
    const w=Math.min(spec[3],252,maxH910/aspect),h=w*aspect; /* v952 house body inside plot, 80px lane between houses */
    /* measured entrance of the real piece sits on the plot path */
    return{w,h,cxOff:Math.max(-24,Math.min(24,(.5-spec[2])*w)),entrance:spec[2]}; /* v952 entrance offset never pushes body into lane */
  }
  function foundation904(q,w,cxOff,reveal,plotX967){
    /* v905 foundation follows the measured house body (cxOff), and
       the entrance platform corridor is never paved over with a
       solid-looking stone row: platform + path stay walkable. */
    if(typeof drawEnvSpriteAt!=='function')return;
    const cx=q.x+(cxOff||0);
    const rv=reveal==null?1:Math.max(0,Math.min(1,reveal));
    for(let dx=-w/2+18;dx<w/2;dx+=44){
      if((dx+w/2)/w>rv)continue; /* v907 foundation laid in order */
      if(Math.abs(cx+dx-(plotX967==null?q.x:plotX967))<52||
         Math.abs(cx+dx-(plotX967==null?q.x:plotX967))>132)continue; /* v967 entrance path stays open when placed west/east */
      drawEnvSpriteAt(dx%88?'stone':'pebbles',cx+dx,q.y+42,58,dx);
    }
    /* entrance platform: two low stone cheeks flank the open step */
    if(rv>.12)drawEnvSpriteAt('pebbles',(plotX967==null?q.x:plotX967)-58,q.y+48,54,9051);
    if(rv>.24)drawEnvSpriteAt('pebbles',(plotX967==null?q.x:plotX967)+58,q.y+48,54,9052);
  }
  function garden905(q){
    /* v905 soft garden beds flank the path, never across it;
       flower/grass are ground detail with no invisible wall. */
    if(typeof drawEnvSpriteAt!=='function')return;
    drawEnvSpriteAt('flower',q.x-112,q.y+104,76,9053);
    drawEnvSpriteAt('grass',q.x-118,q.y+132,68,9054); /* v952 soft garden off lane */
    drawEnvSpriteAt('flower',q.x+112,q.y+104,76,9055);
    drawEnvSpriteAt('grass',q.x+118,q.y+132,68,9056);
  }
  function timber904(px,py,w,h,rot){
    if(typeof envAtlas==='undefined'||!plateReady(envAtlas))return;
    x.save();x.translate(px,py);if(rot)x.rotate(rot);
    x.fillStyle='rgba(0,0,0,.28)';
    x.beginPath();x.ellipse(0,4,w*.4,7,0,0,7);x.fill();
    x.drawImage(envAtlas,768+104,256+20,48,216,-w/2,-h,w,h);
    x.restore();
  }
  function deliveredFraction907(b){
    if(typeof houseStageMats!=='function')return 0;
    const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
    const need=mats.reduce((a,m)=>a+m.n,0);
    if(!need)return 0;
    const got=mats.reduce((a,m)=>a+
      Math.min(m.n,(b.delivered||{})[m.key]||0),0);
    const delivered=Math.max(0,Math.min(1,got/need));
    /* v961 Clash build: delivered stock only prepares the site
       (first 35%); the structure itself rises over the stage
       timer, so the countdown is visibly building, not a wait
       in front of an already-finished stage. Piles shrink as
       the timer incorporates them. */
    if(b.readyAt){
      const stage=Math.min(5,b.stage+1);
      const total=Math.round([60,120,180,300,420][stage-1]*
        (1+(Math.max(1,b.type)-1)*.25))*1000;
      const timed=Math.max(0,Math.min(1,
        1-(b.readyAt-Date.now())/total));
      return .35+.65*timed;
    }
    return delivered*.35;
  }
  function pileLayout907(q,b){
    /* v907 one layout for drawing and collision: piles are the
       delivered stock not yet incorporated into the structure,
       so they shrink as the stage visibly rises. Yard corners
       only; entrance path/platform/gate stay open. */
    if(typeof houseStageMats!=='function')return[];
    const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
    const spots=[[-112,72],[112,72],[124,58],[-124,58]]; /* v952 piles inside fence, lane clear */
    const kinds={wood:'log',stone:'stone',iron:'barrel',
      skin:'barrel',shard:'pebbles'};
    const frac=deliveredFraction907(b),out=[];
    mats.forEach((m,i)=>{
      const got=Math.min(m.n,(b.delivered||{})[m.key]||0);
      if(got<=0||frac>=1)return;
      const spot=spots[i%spots.length],mf=got/m.n;
      const base=mf>=.99?3:mf>=.5?2:1;
      const n=Math.max(1,Math.ceil(base*(1-frac)));
      for(let k=0;k<n;k++)out.push({kind:kinds[m.key]||'stone',
        x:q.x+spot[0]+(k-1)*22,y:q.y+spot[1]-k*10,
        size:58+k*12,seed:9060+i*7+k,r:20});
    });
    return out;
  }
  function deliveredPiles906(q,b){
    if(typeof drawEnvSpriteAt!=='function')return;
    for(const p of pileLayout907(q,b))
      drawEnvSpriteAt(p.kind,p.x,p.y,p.size,p.seed);
  }
  function skeletonPosts907(q,w,cxOff,plotX967){
    const cx=q.x+(cxOff||0),posts=[];
    const front=[-w/2+16,w/2-16,-w/4,w/4,0];
    front.forEach((dx,i)=>{
      if(Math.abs(cx+dx-(plotX967==null?q.x:plotX967))<46)return; /* v967 entrance opening on plot path */
      posts.push({x:Math.max((plotX967==null?q.x:plotX967)-132,Math.min((plotX967==null?q.x:plotX967)+132,cx+dx)),y:q.y+36,r:12,at:.08+i*.11,back:false}); /* v967 post inside fence */ /* v952 exact post footprint */
    });
    [-w/2+16,w/2-16].forEach((dx,i)=>posts.push(
      {x:Math.max((plotX967==null?q.x:plotX967)-132,Math.min((plotX967==null?q.x:plotX967)+132,cx+dx)),y:q.y-28,r:12,at:.52+i*.12,back:true}));
    return posts;
  }
  /* v967 footprints are timer- and placement-aware and use the
     plot centre for yard/piles/entrance: only the rising body
     shifts west/east (28px, inside the fence), so drawn posts,
     scaffold, piles, lantern and bench are solid exactly where
     drawn and never block the inter-house lane or gate path */
  window.__constructionFootprints907=function(q,type,stage,delivered,build967){
    const{w,cxOff}=geom904(type);
    const hq={x:q.x+((build967&&build967.place)||0)*28,y:q.y};
    const cx=hq.x+cxOff;
    const b={type,stage,delivered:delivered||{},
      readyAt:build967?build967.readyAt||0:0};
    const frac=deliveredFraction907(b),pts=[];
    for(const p of pileLayout907(q,b))pts.push(p);
    if(stage===0){
      for(const dx of[-w/2,w/2])for(const dy of[-70,30])
        pts.push({x:Math.max(q.x-132,Math.min(q.x+132,cx+dx)),y:q.y+dy,r:11});
      for(const side of[-1,1])for(let dy=-58;dy<=30;dy+=30)
        if((dy+58)/118<=frac&&Math.abs(cx+side*(w/2-6)-q.x)<=132)
          pts.push({x:cx+side*(w/2-6),y:q.y+dy,r:11});
    }
    if(stage>=1){
      const sx=Math.min(132,w/2+10); /* v967 scaffold clamped inside fence */
      pts.push({x:Math.max(q.x-132,cx-sx),y:q.y+18,r:14},
        {x:Math.min(q.x+132,cx+sx),y:q.y+18,r:14});
      for(const p of skeletonPosts907(hq,w,cxOff,q.x))
        if(stage>1||frac>=p.at)pts.push(p);
    }
    if(stage===4){
      if(frac>=.25)pts.push({x:q.x-132,y:q.y+72,r:15}); /* v967 drawn lantern */
      if(frac>=.75)pts.push({x:q.x-118,y:q.y+96,r:22}); /* v967 drawn bench */
    }
    return pts;
  };
  function scaffold904(q,w,h,cxOff,plotX967){
    /* v905 scaffold hugs the measured body sides, inside the plot
       fence; material piles flank the entrance path, never on it. */
    const cx=q.x+(cxOff||0),sx=Math.min(132,w/2+10); /* v967 inside fence/lane */
    for(const side of[-1,1]){
      timber904(Math.max((plotX967==null?q.x:plotX967)-132,Math.min((plotX967==null?q.x:plotX967)+132,cx+side*sx)),q.y+18,34,h+70,0);
      timber904(cx+side*sx*.92,q.y-h*.42,24,150,side<0?.62:-.62);
    }
    timber904(cx,q.y-h-34,w+56,30,Math.PI/2);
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
    /* v977 completed player house is a natural composed city
       building, not a cut picture: plinth, side/front walls,
       timber frame, roof slopes, chimney, windows, arched door,
       step, lanterns and flowers, grounded at its real base. */
    const q0=q;
    if(mine&&typeof S!=='undefined'&&S.houseBuild)
      q={x:q.x+(S.houseBuild.place||0)*28,y:q.y};
    const{w,h,cxOff}=geom904(t),base=q.y+36;
    const behind=hero.y<base-18&&hero.y>base-h*.62&&
      Math.abs(hero.x-(q.x+cxOff))<w*.34; /* v978 occluded only */
    if(window.__drawNaturalBuilding977)
      window.__drawNaturalBuilding977(x,q.x+cxOff,base,
        Math.max(300,w*1.18),h,t,'house',5,1,behind?.68:1 /* v978 no ghost construction */);
    garden905(q0);
    if(dist(hero.x,hero.y,q0.x,q0.y+52)<340)ring904(q0);
    if(dist(hero.x,hero.y,q.x,q.y)<760)
      label(q.x,base-h-14,(mine?'🏠 خانهٔ تو — ':
        '🏡 '+(occ?occ.hero_name+' — ':''))+HOUSE_TYPES[t-1],
        '#ffe9a8',20,true);
  };
  window.__drawHouse903=window.__drawHouse904;
  /* v977 five stages redesigned from zero. At the first moment
     of each stage only that stage's design is shown (faint
     blueprint + growing solid part), never all five together:
     1 foundation, 2 skeleton, 3 walls/windows, 4 roof/door,
     5 facade/yard. After completion the finished natural house
     and yard details above take over exactly. */
  drawConstruction253=function(){
    if(scene!=='outside'||!S.houseBuild||!myPlot()||
       S.houseBuild.complete||!S.houseBuild.type)return;
    const b=S.houseBuild,q0=plotPos(b.district,b.plot),
      q={x:q0.x+(b.place||0)*28,y:q0.y},t=b.type;
    if(dist(hero.x,hero.y,q.x,q.y)>1100)return;
    const st=b.stage,{w,h,cxOff}=geom904(t),base=q.y+36,
      frac907=deliveredFraction907(b);
    const behind=hero.y<base-4&&hero.y>base-h&&
      Math.abs(hero.x-(q.x+cxOff))<w*.46;
    if(window.__drawNaturalBuilding977)
      window.__drawNaturalBuilding977(x,q.x+cxOff,base,
        Math.max(300,w*1.18),h,t,'house',st,frac907,
        behind?.68:1); /* v979 construction opaque unless occluded, no ghost */
    if(st>=1&&st<=3)scaffold904(q,w,h*.86,cxOff,q0.x);
    if(st===4&&frac907>=.60)garden905(q0);
    deliveredPiles906(q0,b);
    if(dist(hero.x,hero.y,q0.x,q0.y+52)<340)ring904(q0);
    label(q.x,base-h-34,'🏗️ '+HOUSE_TYPES[t-1]+
      ' — مرحله '+fa(Math.min(5,st+1))+' از ۵','#ffd75e',20,true);
  };
  window.__houseGeom904=geom904;
  window.__houseSpec904=HOUSE904;
  window.__outsideHouse904={
    actualCitySettlementPieces:false,houseTypes20:true,
    isometricAtlasPhotoDeleted:true,measuredEntranceOnPath:true,
    depthEntity:true,footprintCollision:true,entranceOpen:true,
    heroBehindFade68:true /* v978 */,foundationYardSeparate:true,
    constructionStages5:true,scaffoldGoneFacade:true,
    roofTopAligned906:true,deliveredPiles906:true,
    foundationPerimeter906:true,skeletonFrame906:true,
    progressiveAssembly907:true,remainingPiles907:true,
    placementInsideFence967:true,yardPlotRelative967:true,
    timerFootprints967:true,scaffoldInsideFence967:true,
    scaffoldUntilFacadeComplete907:true,sharedFootprints907:true,
    naturalBuilding977:true,pastedPictureDeleted977:true,
    stageDesignAtStart977:true,onlyCurrentStage977:true,
    facadeAfterCompletion977:true,ringOnlyNear977:true,
    houseScaleCoordinated910:true,lanternScale910:true,extraButton:false,newSql:false,richCityV291Applied:false};
})();
