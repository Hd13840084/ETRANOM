/* v1916 Eron hybrid living places, settlements after Ash City:
   Rootwood is now a living animated video map, day and fully lit
   night, video from the first frame, old map photo no longer drawn
   for Rootwood, no photo/video mixture. Day source is the approved
   hybrid Rootwood design generated 2026-12-31 (Vidu Q4, native
   1664x1246 24fps, strong motion: river/waterfall/waterwheel flow,
   chimney smoke, trees/leaves, beehive glow), watermark inpainted
   off the water, ping-pong 10s seamless loop at 15fps, native
   resolution kept (no upscale claim). Night is the same living
   video graded locally (OpenCV) into a lit night: blue-dark grade,
   warm lamp/door/window pools on roads, bridge and well, window
   glow; native generated night still owed when generation quota
   returns. Building boxes/doors/centre re-measured from the video
   frame itself (settlements-half-city BOX.rootwood) and collision
   base contours re-measured (settlements-free FOOT.rootwood);
   collision stays only the visible building base band, door
   corridor open, everything else free, no invisible wall. Depth:
   entity behind a building box is occluded by the video building
   itself, never a rectangular layer (Ash City v1880 pattern).
   Videos lazy-load on first Rootwood entry, never in the unified
   preload manifest, like the city videos. */
(function(){
  if(typeof drawSettlement!=='function')return;
  const prevDrawSettlement1916=drawSettlement;
  const RW=2550,RH=1913,VW=1664,VH=1246,KX=VW/RW,KY=VH/RH;
  const BOX1916={ /* v1950 synced to BOX1950 visible bodies; FOOT1949 depth unchanged */
    'root-hunters':[.100,.025,.345,.230],
    'root-sawmill':[.505,.090,.770,.243],
    'root-carpenter':[.035,.305,.408,.463],
    'root-apiary':[.085,.605,.310,.834],
    'root-herbalist':[.720,.335,.950,.557]};
  const q1916=new URLSearchParams(location.search);
  const on1916=k=>q1916.has(k)&&!['0','false','no',''].includes(String(q1916.get(k)).toLowerCase());
  function dn1916(){
    if(on1916('night'))return'night';
    if(on1916('day'))return'day';
    const h=window.__gameHour1681?window.__gameHour1681()
      :(new Date().getHours()+new Date().getMinutes()/60);
    return(h>=19.5||h<5)?'night':'day';
  }
  const VIDS1916={};
  function video1916(d){
    let r=VIDS1916[d];if(r)return r;
    const v=document.createElement('video');
    v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
    v.preload='auto';v.autoplay=true;
    v.setAttribute('muted','');v.setAttribute('playsinline','');
    v.style.cssText='position:fixed;left:-4px;top:-4px;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:0;display:block';
    (document.body||document.documentElement).appendChild(v);
    r=VIDS1916[d]={v,ready:false,failed:false,retries:0,retryAt:0,key:d};
    const mark=()=>{if(v.videoWidth&&v.readyState>=2){r.ready=true;r.failed=false;v.play().catch(()=>{})}};
    v.addEventListener('loadeddata',mark);
    v.addEventListener('canplay',mark);
    v.addEventListener('playing',mark);
    v.addEventListener('error',()=>{
      r.retries++;r.ready=false;r.failed=true;
      const wait=Math.min(15000,1000*Math.pow(2,Math.min(4,r.retries-1)));
      r.retryAt=Date.now()+wait;
      setTimeout(()=>{if(VIDS1916[d]!==r)return;r.failed=false;
        v.src='assets/rootwood-living-v1916/rootwood-'+d+'.mp4' /* v1920 retry serves stored copy, no lazy network */;v.load()},wait);
    });
    v.src='assets/rootwood-living-v1916/rootwood-'+d+'.mp4?v=1950';
    v.load();v.play().catch(()=>{});
    return r;
  }
  setInterval(()=>{
    for(const k in VIDS1916){
      const v=VIDS1916[k].v;
      if(scene!=='rootwood'||window.__rootwoodDn1916!==k){if(!v.paused)v.pause()}
      else if(VIDS1916[k].ready&&v.paused)v.play().catch(()=>{});
    }
  },1000);
  /* v1917 live-frame fault: hero could walk on the Rootwood river,
     waterfall and pond because settlements-free collision only knew
     building bases. Water polygon measured from the living video
     frame itself (OpenCV blue-water segmentation checked against
     the frame); only the visible water is solid, the stone bridge
     deck corridor stays fully passable, roads/banks/doors free. */
  const WATER1917=[[.670,.090],[.720,.160],[.760,.240],[.740,.320],
    [.660,.400],[.600,.470],[.555,.560],[.575,.680],[.630,.780],
    [.685,.880],[.690,1.000],[.960,1.000],[.950,.860],[.820,.820],
    [.720,.750],[.660,.680],[.630,.560],[.660,.460],[.720,.380],
    [.800,.340],[.830,.260],[.810,.150],[.790,.090]];
  function inWater1917(px,py){
    const nx=px/RW,ny=py/RH;let inside=false;
    for(let i=0,j=WATER1917.length-1;i<WATER1917.length;j=i++){
      const xi=WATER1917[i][0],yi=WATER1917[i][1],
            xj=WATER1917[j][0],yj=WATER1917[j][1];
      if(((yi>ny)!==(yj>ny))&&
         nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)inside=!inside;
    }
    if(inside){
      /* stone bridge deck: segment west bank to east bank */
      const ax=1390,ay=1349,bx=1951,by=1253;
      const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy;
      let t=((px-ax)*dx+(py-ay)*dy)/L2;t=Math.max(0,Math.min(1,t));
      const cx=ax+t*dx,cy=ay+t*dy;
      if(Math.hypot(px-cx,py-cy)<58)return false;
      return true;
    }
    /* greenhouse pond, visible water east of the bridge road */
    return ((nx-.865)/.055)**2+((ny-.625)/.035)**2<1;
  }
  if(typeof solidAt==='function'){
    const prevSolid1917=solidAt;
    solidAt=function(px,py){
      if(scene==='rootwood'&&inWater1917(px,py))return true;
      return prevSolid1917(px,py);
    };
  }
  window.__rootwoodWater1917={riverSolid:true,bridgePassable:true,
    pondSolid:true,roadsFree:true};
  /* v1949 FOOT1949 Rootwood depth realignment: occlusion used the
     model box bottom, not the visible FOOT base contour measured
     on the living frame (overlay checked), so a hero south of the
     visible base but north of the box bottom vanished on open
     ground (sawmill south yard strip up to 115 world px deep,
     apiary/herbalist west corners 86, hunters 58, carpenter 57),
     and at the sawmill waterwheel, whose visible base reaches
     y641 south of the box bottom 574, a hero on the wheel base
     strip was drawn over the visible wheel. Occlusion now ends
     exactly on the interpolated visible FOOT base per building;
     box top still bounds the hidden region. Collision, doors,
     keeper homes and the video itself unchanged. */
  const FOOT1949={
    'root-hunters':[[255,392],[382,430],[510,450],[663,450],[790,430],[892,402]],
    'root-sawmill':[[1288,459],[1428,478],[1556,469],[1658,574],[1759,641],[1836,612],[1964,555]],
    'root-carpenter':[[76,909],[230,947],[408,956],[612,947],[816,956],[1046,937]],
    'root-apiary':[[204,1530],[357,1597],[510,1616],[663,1616],[752,1569]],
    'root-herbalist':[[1836,995],[1964,1062],[2116,1081],[2295,1071],[2422,1033]]};
  function footBase1949(pts,px){
    if(px<pts[0][0]||px>pts[pts.length-1][0])return null;
    for(let i=1;i<pts.length;i++){
      if(px<=pts[i][0]){
        const a=pts[i-1],b=pts[i],t=(px-a[0])/Math.max(1,b[0]-a[0]);
        return a[1]+(b[1]-a[1])*t;
      }
    }
    return pts[pts.length-1][1];
  }
  function occluded1916(e){
    for(const id in BOX1916){
      const b=BOX1916[id],base=footBase1949(FOOT1949[id],e.x);
      if(base!==null&&e.y>b[1]*RH-20&&e.y<base-2)return true;
    }
    return false;
  }
  window.__rootwoodDepth1949={buildings:Object.keys(FOOT1949).length,
    footBase:true,boxBottomOcclusionDeleted:true};
  drawSettlement=function(cam){
    if(scene!=='rootwood'){prevDrawSettlement1916(cam);return}
    const st=SETTLEMENTS.rootwood,d=dn1916();
    window.__rootwoodDn1916=d;
    const rec=video1916(d);
    const vx0=cam.x-cam.viewW/2,vy0=cam.y-cam.viewH/2;
    if(rec.ready&&rec.v.readyState>=2&&rec.v.videoWidth){
      if(rec.v.paused)rec.v.play().catch(()=>{});
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
      /* integer-snapped source crop, direct video draw, video only */
      const sx=Math.max(0,Math.round(vx0*KX)),sy=Math.max(0,Math.round(vy0*KY));
      const sw=Math.min(VW-sx,Math.max(2,Math.round(cam.viewW*KX)));
      const sh=Math.min(VH-sy,Math.max(2,Math.round(cam.viewH*KY)));
      x.drawImage(rec.v,sx,sy,sw,sh,sx/KX,sy/KY,sw/KX,sh/KY);
      window.__rootwoodLiving1916={dn:d,ready:true,videoOnly:true,
        photoFallback:false,native:[VW,VH],fps:15,loopSeconds:10};
    }else{
      x.fillStyle='#141d18';
      x.fillRect(vx0,vy0,cam.viewW,cam.viewH);
      x.fillStyle='#ffe9a8';x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
      x.fillText(rec.failed?'ویدیوی روت‌وود در حال تلاش دوباره است…':'در حال آماده‌سازی ویدیوی روت‌وود…',cam.x,cam.y);
      window.__rootwoodLiving1916={dn:d,ready:false,videoOnly:true,photoFallback:false};
      return;
    }
    const ents=[];
    for(const n of placeNpcs())if(!occluded1916(n))ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const c of CATS)if(c.scene==='rootwood'&&!occluded1916(c))
      ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
    for(const rp of remotePlayers.values())
      if(rp.scene==='rootwood'&&!occluded1916(rp))
        ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    if(!occluded1916(hero)||(typeof entranceAnim!=='undefined'&&entranceAnim))
      ents.push({y:hero.y,x:hero.x,hero:1,
        f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    if(typeof companionInfo==='function'&&companionInfo()){
      const cp=compPos||{x:hero.x,y:hero.y+16};
      if(!occluded1916(cp))ents.push({y:cp.y,x:cp.x,f:drawCompanion});
    }
    ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
    const vy1=cam.y+cam.viewH/2+260,vx1=cam.x+cam.viewW/2+420;
    for(const e of ents)
      if(e.y>vy0-420&&e.y<vy1&&e.x>vx0-420&&e.x<vx1)
        (window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    if(near&&near.type==='entrance'&&near.b)
      label(entranceX(near.b),entranceY(near.b)+16,
        near.b.icon+' '+near.b.name,near.b.acc,20,true);
    if(near&&near.type==='returnGate')
      label(st.gate[0],st.gate[1]-40,'🏰 برگشت به شهر خاکستر','#ffd75e',19,true);
  };
})();
