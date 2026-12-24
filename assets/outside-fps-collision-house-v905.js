/* v905 live v904 priorities: FPS 3-5 while standing, garden-bed /
   entrance-platform / path collision, house construction.
   House natural/scale/depth were confirmed; the frame was not.
   Roots: every frame redrew each visible plot fence (18 env
   sprites) + house + yard twice (back/front bands), landmark and
   farm/water tile fills, construction scaffold, and rebuilt the
   depth-extra entity arrays through nine wrappers; collision
   probes regenerated env props and scanned the whole wrapper
   chain for hero sim steps, cats and routing.
   Fix: static plot bands, landmarks, water chunks and the
   construction stage render once into cached canvases and blit
   1:1 (labels stay live, hero-behind fade is part of the key);
   depth-extra/env entity lists are memoised per camera cell;
   collision answers are memoised per 125ms bucket. Entrance
   platform + stone path + gate are one open corridor to the
   measured door, garden beds flanking the path are soft ground,
   and construction posts/scaffold/material piles are exact
   footprints that never seal the entrance. v906: construction
   cache key includes delivered materials, the live label shows
   delivered progress, and from the walls stage the threshold
   itself is solid so the hero stops at the platform instead
   of walking into the unfinished body. v907 collision reads
   the same shared footprint table that draws the progressive
   assembly, so a pile/post/stone is solid exactly where seen
   and incorporated material leaves no invisible wall.
   No extra button,
   no new state, no new SQL, rich-city v291 NOT applied. */
(function(){
  const cache905=new Map();
  function readySig905(){
    const imgs=[typeof envAtlas!=='undefined'?envAtlas:null,
      typeof outGatePlate859!=='undefined'?outGatePlate859:null,
      typeof outLandmarkPlates865!=='undefined'?
        outLandmarkPlates865.grain:null,
      typeof outLandmarkPlates865!=='undefined'?
        outLandmarkPlates865.iron:null,
      typeof outRealPlates866!=='undefined'?outRealPlates866.root:null,
      typeof outRealPlates866!=='undefined'?outRealPlates866.swamp:null,
      typeof outRealPlates866!=='undefined'?outRealPlates866.sky:null];
    return imgs.map(i=>i&&typeof plateReady==='function'&&
      plateReady(i)?'1':'0').join('');
  }
  function night905(){
    const h=new Date(Date.now()+126e5).getUTCHours();
    return h>=20||h<6?'n':'d';
  }
  function cached905(key,w,h,render){
    let c=cache905.get(key);
    if(c){cache905.delete(key);cache905.set(key,c);return c}
    /* v940 clarity: static bands were the last 1x world-pixel
       caches, upscaled through camera zoom + retina DPR and
       blitted with smoothing off. Supersample plot/construction
       2x, landmark/water 1.5x; world geometry unchanged. */
    const ss905=key.startsWith('plot|')||key.startsWith('build|')?2:1.5;
    c=document.createElement('canvas');
    c.width=Math.round(w*ss905);c.height=Math.round(h*ss905);
    c.__ss905=ss905;c.__w905=w;c.__h905=h;
    const g=c.getContext('2d'),prevX=x,prevLabel=label;
    g.scale(ss905,ss905);
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    x=g;label=function(){}; /* labels stay live, never baked */
    window.__cacheRender943=true; /* v943 hero-relative fade never baked */
    try{render(g)}finally{x=prevX;label=prevLabel;
      window.__cacheRender943=false}
    cache905.set(key,c);
    /* v943 per-kind budgets: one shared 28-entry cache let water/
       landmark evict visible plot fences/houses, re-rendering
       ~70 fence sprites per plot per frame while walking. */
    const kind905=key.split('|')[0];
    const cap905=kind905==='plot'?36:kind905==='water'?8:
      kind905==='land'?3:kind905==='build'?2:28;
    let same905=[...cache905.keys()].filter(k=>
      k.startsWith(kind905+'|'));
    while(same905.length>cap905){
      cache905.delete(same905.shift());}
    return c;
  }
  /* v937 root: cached plot/landmark/water/construction canvases
     are mostly transparent and were blitted whole every frame
     (560x760 per plot, 1900x1250 landmark, 1216x1216 water)
     even when only a corner was on camera. Source-crop every
     cached blit to the real camera rect; pixels on screen are
     identical, off-camera alpha work is deleted. */
  function blitVisible905(c,dx,dy,clip942){ /* v942 optional own-cell clip */
    const ss905=c.__ss905||1;
    let ex0=dx,ey0=dy,ex1=dx+(c.__w905||c.width),
      ey1=dy+(c.__h905||c.height);
    if(typeof viewBox!=='undefined'&&viewBox){
      ex0=Math.max(ex0,viewBox.x0);ey0=Math.max(ey0,viewBox.y0);
      ex1=Math.min(ex1,viewBox.x1);ey1=Math.min(ey1,viewBox.y1);
    }
    if(clip942){ /* v942 water chunk: own 1024 cell only,
       192px overlap never alpha-composited twice */
      ex0=Math.max(ex0,clip942[0]);ey0=Math.max(ey0,clip942[1]);
      ex1=Math.min(ex1,clip942[0]+1024);
      ey1=Math.min(ey1,clip942[1]+1024);
    }
    if(ex1<=ex0||ey1<=ey0)return false;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.82)?'medium':'high'; /* v942 large static blits medium while struggling, high returns sustained */
    x.drawImage(c,(ex0-dx)*ss905,(ey0-dy)*ss905,
      (ex1-ex0)*ss905,(ey1-ey0)*ss905,
      ex0,ey0,ex1-ex0,ey1-ey0);
    return true;
  }
  function plotState905(d,p){
    const occ=typeof outOcc892==='function'?outOcc892(d,p):null;
    const mine=!!(myPlot()&&myPlot().district===d&&myPlot().plot===p);
    const type=(occ||mine)?((mine?myPlot().type:occ.house_type)||0):0;
    const building=mine&&S.houseBuild&&!S.houseBuild.complete&&
      S.houseBuild.type?S.houseBuild.stage:-1;
    return{occ,mine,type,building,
      place:mine&&S.houseBuild?S.houseBuild.place||0:0}; /* v965 */
  }
  function behind905(q,type){
    if(!type||typeof window.__houseGeom904!=='function')return 0;
    const g=window.__houseGeom904(type);
    return hero.y<q.y+32&&hero.y>q.y+36-g.h&&
      Math.abs(hero.x-(q.x+g.cxOff))<g.w*.46?1:0;
  }
  function plotLabels905(d,p,q,st,front){
    if(front===true){
      if((st.mine||st.occ||dist(q.x,q.y,hero.x,hero.y)<520))
        label(q.x+134,q.y+62,'قطعه '+fa(p),'#fff2c4',19,true);
      return;
    }
    if(st.type>0&&st.building<0&&dist(hero.x,hero.y,q.x,q.y)<760){
      const g=typeof window.__houseGeom904==='function'?
        window.__houseGeom904(st.type):{h:260};
      label(q.x,q.y+22-g.h,(st.mine?'🏠 خانهٔ تو — ':
        '🏡 '+(st.occ?st.occ.hero_name+' — ':''))+
        HOUSE_TYPES[st.type-1],'#ffe9a8',20,true);
    }else if(st.building<0&&front==='far'&&
      (st.mine||dist(q.x,q.y,hero.x,hero.y)<520))
      label(q.x,q.y-18,'قطعه '+fa(p)+' — زمین خالی',
        'rgba(255,242,196,.95)',20,true);
    if(front==='far'&&(st.mine||st.occ||
      dist(q.x,q.y,hero.x,hero.y)<520))
      label(q.x+134,q.y+62,'قطعه '+fa(p),'#fff2c4',19,true);
  }
  /* --- plot bands: fence/house/yard render once, blit per frame --- */
  const prevBand905=typeof drawRichPlotBand855==='function'?
    drawRichPlotBand855:null;
  const prevPlot905=typeof drawRichPlot==='function'?drawRichPlot:null;
  function drawPlotCached905(d,p,q,front,render){
    const st=plotState905(d,p);
    const key='plot|'+d+'|'+p+'|'+front+'|'+st.type+'|'+
      (st.mine?1:0)+'|'+(st.occ?st.occ.hero_name||'':'')+'|'+
      st.building+'|'+st.place+'|'+readySig905()+'|'+night905()+'|'+
      behind905({x:q.x+st.place*28,y:q.y},st.type); /* v965 placement in cache key: rearrange really moves the drawn house */
    /* v943 tight band canvas: back clip is 520x460, front
       520x220, far 520x680. The old 560x760 mostly-transparent
       canvas doubled alpha overdraw and cache memory. */
    const bx=q.x-260,by=front===true?q.y+40:q.y-420;
    const bw=520,bh=front===true?220:front===false?460:680;
    const c=cached905(key,bw,bh,g=>{
      g.translate(-bx,-by);render();
    });
    blitVisible905(c,bx,by); /* v937 camera-cropped */
    plotLabels905(d,p,q,st,front);
  }
  if(prevBand905)drawRichPlotBand855=function(d,p,q,front){
    drawPlotCached905(d,p,q,front,()=>prevBand905(d,p,q,front));
  };
  if(prevPlot905)drawRichPlot=function(d,p,q){
    drawPlotCached905(d,p,q,'far',()=>prevPlot905(d,p,q));
  };
  /* --- landmark piece + farm render once per district --- */
  const LAND_LABEL905={1:'⚓ اسکله دریاچه',2:'🌸 باغ شکوفه',
    3:'⛏️ معدن آهن سرد',4:'🗿 خرابه و غار',5:'🌾 انبار مزرعه',
    6:'⛵ بندر و قایق‌ها',7:'🌾 آسیاب رود',8:'🗼 برج دیده‌بانی',
    9:'🔮 بلورهای آسمانی',10:'👑 تاج خاکستر'};
  const prevLandmark905=typeof drawLandmark==='function'?
    drawLandmark:null;
  if(prevLandmark905)drawLandmark=function(d){
    const spot=outLandmarkSpot669(d);
    const behind=hero.y<spot[1]+140&&hero.y>spot[1]-700&&
      Math.abs(hero.x-spot[0])<620?1:0;
    const key='land|'+d+'|'+readySig905()+'|'+night905()+'|'+behind;
    const c=cached905(key,1900,1250,g=>{
      g.translate(-(spot[0]-950),-(spot[1]-850));
      prevLandmark905(d);
    });
    blitVisible905(c,spot[0]-950,spot[1]-850); /* v937 */
    if(dist(hero.x,hero.y,spot[0],spot[1])<980)
      label(spot[0],spot[1]-560,LAND_LABEL905[d],'#ffe9a8',24,true);
    return{x:spot[0],y:spot[1]};
  };
  /* --- water: shore + tile fill cached per 1024 chunk --- */
  const prevWater905=typeof drawWater==='function'?drawWater:null;
  if(prevWater905)drawWater=function(vx0,vy0,vx1,vy1){
    const bucket=Math.floor(Date.now()/30000);
    /* v937 water chunks only where the camera can see them */
    if(typeof viewBox!=='undefined'&&viewBox){
      vx0=Math.max(vx0,viewBox.x0);vy0=Math.max(vy0,viewBox.y0);
      vx1=Math.min(vx1,viewBox.x1);vy1=Math.min(vy1,viewBox.y1);
    }
    for(let cx=Math.floor(vx0/1024)*1024;cx<vx1;cx+=1024)
      for(let cy=Math.floor(vy0/1024)*1024;cy<vy1;cy+=1024){
        const key='water|'+cx+'|'+cy+'|'+readySig905()+'|'+bucket;
        const c=cached905(key,1024,1024,g=>{ /* v943 own-cell canvas, margin rendered-then-discarded deleted */
          g.translate(-cx,-cy);
          prevWater905(cx-96,cy-96,cx+1120,cy+1120);
        });
        blitVisible905(c,cx,cy,[cx,cy]); /* v942 camera + own-cell cropped */
      }
  };
  /* --- construction stage render once, label live --- */
  const prevConstruction905=typeof drawConstruction253==='function'?
    drawConstruction253:null;
  if(prevConstruction905)drawConstruction253=function(){
    if(scene!=='outside'||!S.houseBuild||!myPlot()||
       S.houseBuild.complete||!S.houseBuild.type)return;
    const b=S.houseBuild,q=plotPos(b.district,b.plot);
    if(dist(hero.x,hero.y,q.x,q.y)>1100)return;
    const deliveredSig906=Object.keys(b.delivered||{}).sort()
      .map(k=>k+':'+b.delivered[k]).join(',');
    /* v965 cache key carries placement + Clash timer progress:
       without them the rising stage and west/east rearrangement
       stayed frozen in the first cached canvas */
    const total965=Math.round([60,120,180,300,420]
      [Math.min(5,b.stage+1)-1]*(1+(Math.max(1,b.type)-1)*.25))*1000;
    const frac965=b.readyAt?.35+.65*Math.max(0,Math.min(1,
      1-(b.readyAt-Date.now())/total965)):0;
    const key='build|'+b.district+'|'+b.plot+'|'+b.type+'|'+b.stage+
      '|'+deliveredSig906+'|'+(b.place||0)+'|'+
      Math.floor(frac965*20)+
      '|'+readySig905()+'|'+night905()+'|'+
      behind905({x:q.x+(b.place||0)*28,y:q.y},b.type);
    const c=cached905(key,700,820,g=>{
      g.translate(-(q.x-350),-(q.y-560));
      prevConstruction905();
    });
    blitVisible905(c,q.x-350,q.y-560); /* v937 camera-cropped */
    const g=typeof window.__houseGeom904==='function'?
      window.__houseGeom904(b.type):{h:260};
    let progress906='';
    if(typeof houseStageMats==='function'){
      const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
      const need=mats.reduce((a,m)=>a+m.n,0);
      const got=mats.reduce((a,m)=>a+
        Math.min(m.n,(b.delivered||{})[m.key]||0),0);
      if(need>0)progress906=' — مواد '+fa(got)+' از '+fa(need);
    }
    if(!window.__outsideResetClashLabel965) /* v965 one label */
      label(q.x,q.y+2-g.h,'🏗️ '+HOUSE_TYPES[b.type-1]+
        ' — مرحله '+fa(Math.min(5,b.stage+1))+' از ۵'+progress906,
        '#ffd75e',20,true);
  };
  /* --- depth-extra + env entity lists memoised per camera cell --- */
  const prevDepth905=window.__depthExtra852;
  let depthMemo905={key:'',at:0,rows:[]};
  if(prevDepth905)window.__depthExtra852=function(){
    const key=scene+'|'+Math.floor(hero.x/300)+'|'+
      Math.floor(hero.y/300)+'|'+W+'x'+H+'|'+
      (typeof S!=='undefined'?S.zoom:1)+'|'+
      (typeof perfScale!=='undefined'&&perfScale<.62?'low':'hi'); /* v942 zoom/viewport/perf bucket in depth key: bodies never culled by a stale small-viewport cache */
    const now=Date.now();
    /* v933 ROOT: upper depth wrappers push into the returned
       array. Handing out the cached array itself made every
       rebuild append another copy of fence/hall/ring/props,
       stacking translucent pieces opaque over bodies/hero and
       collapsing FPS. Always hand out a copy. */
    if(depthMemo905.key===key) /* v941 no TTL expiry */
      return depthMemo905.rows.slice();
    const rows=prevDepth905()||[];
    depthMemo905={key,at:now,rows};
    return rows.slice();
  };
  const prevEnv905=typeof envDepthEntities==='function'?
    envDepthEntities:null;
  let envMemo905={key:'',at:0,rows:[]};
  if(prevEnv905)envDepthEntities=function(cam){
    const key=scene+'|'+Math.floor(cam.x/300)+'|'+
      Math.floor(cam.y/300)+'|'+
      (perfScale<.42?'a':perfScale<.62?'b':'c'); /* v942 env key bucketed: exact perfScale rebuilt the list on every adapt step */
    const now=Date.now();
    /* v933 same cache-mutation root for env rows; keep the
       collision key set attached to the copy. */
    if(envMemo905.key===key){ /* v941 no TTL expiry */
      const hit905=envMemo905.rows.slice();
      hit905.keys894=envMemo905.rows.keys894;return hit905}
    const rows=prevEnv905(cam)||[];
    envMemo905={key,at:now,rows};
    const copy905=rows.slice();copy905.keys894=rows.keys894;
    return copy905;
  };
  /* --- collision: open platform/path/garden, exact construction,
     memoised answers for sim steps + cats + routing probes --- */
  const prevSolid905=solidAt;
  const solidMemo905=new Map();
  function constructionSolid905(px,py,q,type,stage){
    if(typeof window.__constructionFootprints907==='function')
      return window.__constructionFootprints907(q,type,stage,
        S.houseBuild?S.houseBuild.delivered:null,S.houseBuild||null) /* v967 timer/placement footprints */
        .some(p=>dist(px,py,p.x,p.y)<p.r);
    if(typeof window.__houseGeom904!=='function')return false;
    const g=window.__houseGeom904(type),cx=q.x+g.cxOff;
    const sx=Math.min(132,g.w/2+10); /* v952 scaffold inside fence */
    const pts=[[cx-sx,q.y+18,14],[cx+sx,q.y+18,14]];
    return pts.some(p=>dist(px,py,p[0],p[1])<p[2]);
  }
  solidAt=function(px,py){
    const bucket=Math.floor(T/2);
    const deliveredKey907=S.houseBuild?
      Object.keys(S.houseBuild.delivered||{}).sort()
        .map(k=>k+':'+S.houseBuild.delivered[k]).join(','):'';
    const memoKey=scene+'|'+bucket+'|'+Math.round(px/4)+'|'+
      Math.round(py/4)+'|'+(S.houseBuild?S.houseBuild.stage:-1)+
      '|'+deliveredKey907;
    const hit=solidMemo905.get(memoKey);
    if(hit!==undefined)return hit;
    let result=null;
    if(scene==='outside'&&typeof plotAt==='function'){
      const pq=plotAt(px,py);
      if(pq&&Math.abs(px-pq.x)<=190&&Math.abs(py-pq.y)<=190){
        const st=plotState905(pq.district,pq.plot);
        const fx=px-pq.x,fy=py-pq.y;
        if(st.building>=2&&Math.abs(fx)<46&&fy>=-2&&fy<34){
          result=true; /* v906 walls-stage threshold solid: hero
            stops at the platform, never inside the unfinished body */
        }else if((st.type>0||st.building>=0)&&Math.abs(fx)<46&&
           fy>=-2&&fy<=182){
          /* entrance platform + stone path + gate: one open
             corridor to the measured door; only a person blocks */
          result=placeNpcs().some(n=>dist(px,py,n.x,n.y)<24);
        }else if(st.type>0&&fy>=74&&fy<=154&&
           Math.abs(fx)>=50&&Math.abs(fx)<=154&&
           dist(px,py,pq.x-138,pq.y+112)>=18&&
           dist(px,py,pq.x+112,pq.y+132)>=16){
          result=false; /* soft garden bed flanking the path */
        }else if(st.building>=0&&
           constructionSolid905(px,py,pq,S.houseBuild.type,
             S.houseBuild.stage)){
          result=true; /* exact post/scaffold/material footprint */
        }
      }
    }
    if(result===null)result=prevSolid905(px,py);
    if(solidMemo905.size>700)solidMemo905.clear();
    solidMemo905.set(memoKey,result);
    return result;
  };
  window.__outsideFpsCollisionHouse905={
    standingFpsRoot:true,plotBandCache:true,landmarkCache:true,
    waterChunkCache:true,constructionCache:true,
    depthExtraMemo:true,envEntityMemo:true,solidMemo:true,
    visiblePlotsOnly:true,entrancePlatformOpen:true,
    stonePathGateOpen:true,gardenBedSoft:true,
    constructionFootprintsExact:true,entranceOpeningKept:true,
    deliveredCacheKey906:true,deliveredLabel906:true,
    constructionThreshold906:true,sharedFootprints907:true,
    progressiveCollision907:true,
    labelsLive:true,heroBehindFadeKeyed:true,
    extraButton:false,newSql:false,richCityV291Applied:false,
    cacheSize:()=>cache905.size};
})();
