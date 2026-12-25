/* v894 outside-city superb completion: the player's finished house
   is a real walkable interior, not only a panel. Entry is physical
   at the gold ring in front of the own house (existing interact
   button, no extra HUD/menu button); the room plate follows the
   house tier (farmhouse -> hunters -> inn -> guild -> temple),
   drawn once full-room with measured furniture solids driving
   lower-footprint collision, direct front-strip depth crops and
   the minimap (exact city/settlement interior method, scale 152,
   exit corridor open, spawn at the exit). Hearth and storage are
   physical interact points inside; their panel shows the real
   Ash Home state (level, ember, storage, trophies, garden/rest,
   next house and its five stage materials, yard identity and
   directions) and opens the existing Ash Home actions. Dock,
   harbour and every district landmark gain near-only bench/
   barrel/lantern/flower/stone depth detail with footprint
   collision, paths and entrances open. No fake buy/spend, no new
   state, no new SQL. Rich-city v291 NOT applied. */
(function(){
  const ID894='outside-own-house';
  /* tier -> own room plate + measured geometry of THAT plate */
  const GEO894={
    'grain-farmhouse':{keeper:[.45,.60],guest:[.36,.84],
      solids:[[.08,.20,.36,.52],[.72,.08,.96,.48],[.58,.48,.96,.78],[0,.62,.24,.88]]},
    'root-hunters':{keeper:[.46,.64],guest:[.32,.86],
      solids:[[.36,.16,.68,.52],[.68,.34,.94,.56],[.58,.56,.92,.82],[.16,.56,.34,.76]]},
    inn:{keeper:[.50,.80],guest:[.36,.68],
      solids:[[0,.02,1,.23],[.04,.28,.44,.56],[.58,.34,.97,.74],[.06,.76,.30,.94],[.72,.80,.96,.95]]},
    guild:{keeper:[.50,.34],guest:[.50,.74],
      solids:[[.16,.10,.84,.27],[.04,.30,.30,.72],[.70,.30,.96,.72],[.04,.78,.34,.96],[.66,.78,.96,.96]]},
    temple:{keeper:[.50,.40],guest:[.40,.80],
      solids:[[.33,.03,.67,.30],[0,.24,.29,.86],[.71,.24,1,.86]]}};
  const plateFor894=t=>t>=20?'temple':t>=16?'guild':t>=11?'inn':
    t>=6?'root-hunters':'grain-farmhouse';
  const px894=u=>u*1408,py894=v=>v*1760;
  function layout894(type){
    const plate=plateFor894(type||1),g=GEO894[plate];
    return{plate,geo:g,keeper:[px894(g.keeper[0]),py894(g.keeper[1])],
      storage:[px894(g.guest[0]),py894(g.guest[1])],exit:[704,1668]};
  }
  function own894(){
    const m=typeof myPlot==='function'?myPlot():null;
    if(!m||!(m.type>0))return null;
    if(S.houseBuild&&!S.houseBuild.complete&&S.houseBuild.type)
      return null; /* construction replaces finished house */
    return m;
  }
  function building894(){
    const m=own894();if(!m)return null;
    const q=plotPos(m.district,m.plot),L=layout894(m.type);
    if(typeof INDOOR!=='undefined')
      INDOOR[ID894]={keeper:L.keeper,guest:L.storage};
    return{id:ID894,name:'خانه تو — '+HOUSE_TYPES[m.type-1],
      npc:'آتشدان خانه خاکستر',icon:'🏠',acc:'#ffd75e',
      sec:['آتشدان','انبار روح','تالار غنیمت','باغچه و استراحت'],
      x:q.x,y:q.y+8,returnScene:'outside',outsideHouse894:true,
      district:m.district,plot:m.plot,type:m.type,plate894:L.plate};
  }
  const plateCache894={};
  function plate894(type){
    const id=plateFor894(type||1);
    if(!plateCache894[id]&&typeof loadPlate==='function')
      plateCache894[id]=loadPlate(new Image(),
        'assets/interiors/'+id+'.webp','high');
    const im=plateCache894[id];
    return im&&typeof plateReady==='function'&&plateReady(im)?im:null;
  }
  /* preload only the own tier plate, after entry FPS settles */
  if(typeof setTimeout==='function')setTimeout(()=>{
    const m=own894();if(m)plate894(m.type)},8000);
  function compass894(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel894(kind){
    const m=own894();if(!m)return;
    const h=S.ashHome||null,q=plotPos(m.district,m.plot);
    const storage=h&&h.storage?Object.keys(h.storage)
      .filter(k=>(h.storage[k]||0)>0):[];
    const trophies=h&&h.trophies?Object.keys(h.trophies)
      .filter(k=>h.trophies[k]):[];
    const esc=typeof escHtml==='function'?escHtml:s=>s;
    let out='<h2>🏠 '+HOUSE_TYPES[m.type-1]+' تو</h2>'+
      '<div class="sub">'+DISTRICTS[m.district-1][0]+' — قطعه '+
      plotFa959(m.district,m.plot)+' — یکی از ۱۰ زمین فعال منطقه؛ '+(kind==='storage'?
        'انبار روح و تالار غنیمت همین‌جا در خانه‌ات است.':
        'آتشدان خانه خاکستر همین‌جا در خانه‌ات روشن است.')+
      ' حیاط از بیرون با حصار، دروازه، مسیر سنگی، چراغ‌های دروازه، نیمکت، بشکه و باغچه دیده می‌شود.</div>';
    out+=IT+'🔥 خانه خاکستر: '+(h?
      'سطح <b>'+fa(h.lv||1)+'</b> — اخگر آتشدان <b>'+
      fa(h.ember||0)+'</b> — انبار روح <b>'+fa(h.used||0)+' از '+
      fa(h.capacity||0)+'</b> ('+fa(storage.length)+' گونه کالا) — '+
      'تالار غنیمت <b>'+fa(trophies.length)+'</b> غنیمت نصب‌شده':
      'هنوز بنیان نگرفته؛ از خانه خاکستر بنیانش بگیر')+
      '<br>🌱 باغچه و استراحت روزانه، خوراندن اخگر و جابه‌جایی انبار در همان خانه خاکستر انجام می‌شود؛ اینجا چیزی خودکار خرج نمی‌شود.</div>';
    if(m.type<20){
      out+=IT+'ساختمان بعدی: <b>'+HOUSE_TYPES[m.type]+'</b>'+
        (typeof houseLevel==='function'?
          ' — سطح لازم '+fa(houseLevel(m.type+1)):'')+
        '؛ نقشه فقط پیش دارا نجار و مهرا معمار شرق دروازه برگشت انتخاب می‌شود و پنج مرحله‌اش مواد جدا دارد'+
        (typeof houseMatsText253==='function'&&
         typeof houseStageName253==='function'?':<br>'+
          [1,2,3,4,5].map(s=>'مرحله '+fa(s)+' '+
            houseStageName253(s)+': '+
            houseMatsText253(m.type+1,s)).join('<br>'):'')+'</div>';
    }else out+=IT+'👑 قصر تاج خاکستر؛ بالاتر از این نیست.</div>';
    out+=IT+'از خانه‌ات کارگاه نجار و معمار: '+
      compass894(OUT_W/2+820,OUT_H-1080)+'؛ میدان مرکزی و بازارچه: '+
      compass894(OUT_W/2,OUT_H/2)+'؛ دروازه برگشت به شهر خاکستر: '+
      compass894(OUT_W/2,OUT_H-420)+'.</div>';
    out+='<div class="row"><button class="btn gold" '+
      'onclick="showAshHome()">🔥 خانه خاکستر — آتشدان، انبار، باغ و استراحت</button></div>';
    openPanel(out+closeBtn);
  }
  function enterOwnHouse894(){
    const b=building894();
    if(!b)return toast('خانه ساخته‌شده‌ای نداری؛ اول قطعه بگیر و پیش دارا و مهرا در پنج مرحله بساز.');
    const q=plotPos(b.district,b.plot);
    if(scene!=='outside'||dist(hero.x,hero.y,q.x,q.y+42)>260){
      if(scene==='outside')moveTarget={x:q.x,y:q.y+96};
      return toast('نزدیک حلقه طلایی ورودی خانه‌ات برو و همان‌جا تعامل کن.');
    }
    plate894(b.type); /* warm own plate only */
    if(typeof closePanel==='function')closePanel();
    hero.actionT=.45;
    entranceAnim={b,mode:'enter',t:0,fromX:hero.x,fromY:hero.y};
  }
  if(typeof window!=='undefined')
    window.enterOwnHouse894=enterOwnHouse894;
  function solid894(px,py){
    const m=own894(),L=layout894(m?m.type:1);
    if(px<54||px>1354||py<260||py>1732)return true;
    if(py>1600&&Math.abs(px-L.exit[0])<72)return false;
    if(py>1640)return true;
    const u=px/1408,v=py/1760;
    for(const r of L.geo.solids){
      const fy=r[3]-(r[3]-r[1])*.42;
      if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true;
    }
    return false;
  }
  /* dock / harbour / landmark near detail: separate depth entities,
     footprint collision only, paths and entrances stay open */
  const DETAIL_TYPES894=[['bench','lantern'],['flower','lantern'],
    ['barrel','lantern'],['stone','lantern'],['barrel','bench'],
    ['bench','barrel'],['bench','lantern'],['stone','lantern'],
    ['flower','lantern'],['lantern','flower']];
  const DETAIL_R894={bench:30,barrel:22,lantern:15,stone:22,flower:12};
  let detailCache894=null;
  function detail894(){
    if(detailCache894)return detailCache894; /* v905 no rebuild per collision probe/frame */
    const out=[];
    for(let d=1;d<=10;d++){
      const spot=typeof outLandmarkSpot669==='function'?
        outLandmarkSpot669(d):null;
      if(!spot)continue;
      DETAIL_TYPES894[d-1].forEach((type,i)=>{
        out.push({d,type,x:spot[0]+(i?-430:430),y:spot[1]+215,
          size:type==='bench'?92:type==='barrel'?76:86,
          r:DETAIL_R894[type],seed:d*17+i*7});
      });
    }
    detailCache894=out;return out;
  }
  const prevDepth894=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth894?prevDepth894():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of detail894())
        if(Math.abs(hero.x-p.x)<1500&&Math.abs(hero.y-p.y)<1500)
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid894=solidAt;
  solidAt=function(px,py){
    if(scene==='in'&&curB&&curB.id===ID894)
      return solid894(px,py);
    if(scene==='outside')
      for(const p of detail894())
        if(Math.abs(px-p.x)<60&&Math.abs(py-p.y)<60&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid894(px,py);
  };
  const prevNear894=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&curB.id===ID894&&!entranceAnim){
      const L=layout894(curB.type);
      if(hero.y>1580||dist(hero.x,hero.y,L.exit[0],1660)<210)
        return{type:'exit',tx:L.exit[0],ty:1628,
          label:'⬇️ خروج از خانه‌ات به حیاط'};
      const dh=dist(hero.x,hero.y,L.keeper[0],L.keeper[1]+72);
      const ds=dist(hero.x,hero.y,L.storage[0],L.storage[1]);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dh<230&&dh<=ds)return{type:'outsideHearth894',
        tx:L.keeper[0],ty:L.keeper[1]+72,
        label:'🔥 آتشدان خانه خاکستر'};
      if(ds<230)return{type:'outsideStorage894',
        tx:L.storage[0],ty:L.storage[1],
        label:'📦 انبار روح و تالار غنیمت'};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از خانه‌ات به حیاط'};
      const far=dh<=ds&&dh<=de?
        {type:'outsideHearth894',tx:L.keeper[0],ty:L.keeper[1]+72,
         label:'🚶 رفتن پیش آتشدان'}:
        ds<=de?{type:'outsideStorage894',tx:L.storage[0],
         ty:L.storage[1],label:'🚶 رفتن پیش انبار روح'}:
        {type:'exit',tx:L.exit[0],ty:1628,
         label:'🚶 رفتن به خروج خانه'};
      far.far=true;return far;
    }
    if(scene==='outside'&&!entranceAnim){
      const m=own894();
      if(m){
        const q=plotPos(m.district,m.plot);
        if(hero.y>=q.y-20&&dist(hero.x,hero.y,q.x,q.y+42)<175)
          return{type:'outsideHouse894',x:q.x,y:q.y+42,
            label:'⬆️ ورود به خانه‌ات — '+HOUSE_TYPES[m.type-1]};
      }
    }
    return prevNear894();
  };
  const prevInteract894=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHouse894'){
      enterOwnHouse894();return;
    }
    if(near&&near.type==='outsideHearth894'&&!near.far){
      hero.actionT=.45;panel894('hearth');return;
    }
    if(near&&near.type==='outsideStorage894'&&!near.far){
      hero.actionT=.45;panel894('storage');return;
    }
    return prevInteract894();
  };
  /* root fix: the act button captured the ORIGINAL interact at
     parse time, so every later physical wrapper (job tower,
     workshop, own house) only worked from the keyboard. Rebind
     the same button once to the current interact; no extra
     button, no double fire. */
  if(typeof document!=='undefined'&&document.getElementById){
    const act894=document.getElementById('act');
    if(act894&&act894.cloneNode&&act894.parentNode){
      const fresh894=act894.cloneNode(true);
      act894.parentNode.replaceChild(fresh894,act894);
      fresh894.addEventListener('click',()=>interact());
    }
  }
  const prevDrawInterior894=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||b.id!==ID894)return prevDrawInterior894();
    const L=layout894(b.type),im=plate894(b.type);
    {const vb0=typeof viewBox!=='undefined'&&viewBox?viewBox:
      {x0:0,y0:0,x1:1408,y1:1760};
     x.fillStyle='#241a12';
     x.fillRect(vb0.x0,vb0.y0,vb0.x1-vb0.x0,vb0.y1-vb0.y0);
     if(im){x.imageSmoothingEnabled=true;
       x.imageSmoothingQuality='medium';
       x.drawImage(im,vb0.x0-8,vb0.y0-8,vb0.x1-vb0.x0+16,
         vb0.y1-vb0.y0+16)}} /* v1243 backdrop margins, no dark bands */
    if(im){
      /* direct camera crop of the own plate, no full-room canvas
         copy per frame (FPS), never stretched */
      const vb=typeof viewBox!=='undefined'&&viewBox?
        viewBox:{x0:0,y0:0,x1:1408,y1:1760};
      const sx=Math.max(0,vb.x0),sy=Math.max(0,vb.y0);
      const sw=Math.min(1408,vb.x1)-sx,sh=Math.min(1760,vb.y1)-sy;
      if(sw>0&&sh>0){
        x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high' /* v939 sharp like city */;
        x.drawImage(im,sx/1408*im.naturalWidth,
          sy/1760*im.naturalHeight,sw/1408*im.naturalWidth,
          sh/1760*im.naturalHeight,sx,sy,sw,sh);
      }
    }else if(typeof drawInteriorRoom603==='function')
      drawInteriorRoom603(b,{w:1408,h:1760,cx:704});
    const inY=y=>typeof viewBox==='undefined'||!viewBox||
      (y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(120))label(704,120,'🏠 '+b.name+' — '+
      DISTRICTS[b.district-1][0]+'، قطعه '+plotFa959(b.district,b.plot),
      '#ffe9a8',24,true);
    const ents=[];
    /* hearth glow: light only, no solid shape over the plate */
    ents.push({y:L.keeper[1],f:()=>{
      const pulse=.16+Math.sin(T*5)*.04;
      x.save();x.fillStyle='rgba(255,150,60,'+pulse+')';
      x.beginPath();x.ellipse(L.keeper[0],L.keeper[1]-40,120,64,0,0,7);
      x.fill();x.restore();
      label(L.keeper[0],L.keeper[1]-150,
        (near&&near.type==='outsideHearth894'?'✋ ':'')+
        '🔥 آتشدان خانه خاکستر','#ffd75e',18,true)}});
    ents.push({y:L.storage[1],f:()=>
      label(L.storage[0],L.storage[1]-150,
        (near&&near.type==='outsideStorage894'?'✋ ':'')+
        '📦 انبار روح و تالار غنیمت','#e6d7ff',18,true)});
    ents.push({y:hero.y,f:()=>{
      x.save();x.translate(hero.x,hero.y);
      x.scale(152/96,152/96);x.translate(-hero.x,-hero.y);
      drawHeroRing();drawHero(heroAlpha);x.restore()}});
    ents.push({y:typeof compPos!=='undefined'&&compPos?
      compPos.y:hero.y+16,f:()=>{
        if(typeof compPos!=='undefined'&&compPos&&
           solid894(compPos.x,compPos.y)){
          compPos.x=hero.x;compPos.y=hero.y+16}
        drawCompanion()}});
    if(im)for(const r of L.geo.solids)
      ents.push({y:py894(r[3]),f:()=>{
        /* front strip of the SAME plate at exact coordinates,
           direct crop, depth-sorted by furniture baseline */
        const fy=r[3]-(r[3]-r[1])*.42;
        x.save();x.imageSmoothingEnabled=true;
        x.imageSmoothingQuality='high' /* v939 sharp like city */;
        x.drawImage(im,r[0]*im.naturalWidth,fy*im.naturalHeight,
          (r[2]-r[0])*im.naturalWidth,(r[3]-fy)*im.naturalHeight,
          px894(r[0]),py894(fy),(r[2]-r[0])*1408,(r[3]-fy)*1760);
        x.restore()}});
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>e.f());
    const pulse=5+Math.sin(T*5)*3;
    x.save();x.strokeStyle=near&&near.type==='exit'?
      '#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=5;x.shadowColor='#ffd75e';x.shadowBlur=18;
    x.beginPath();x.ellipse(L.exit[0],1668,76+pulse,23+pulse*.3,0,0,7);
    x.stroke();x.restore();
    if(inY(1612))label(L.exit[0],1612,'⬇️ خروج به حیاط',
      '#ffe9a8',20,true);
  };
  const prevDrawMini894=drawMini;
  drawMini=function(){
    prevDrawMini894();
    if(scene!=='in'||!curB||curB.id!==ID894)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),L=layout894(curB.type);
    const X=v=>14+v/1408*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle='#ffd75e';m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    for(const r of L.geo.solids)
      m.fillRect(X(px894(r[0])),Y(py894(r[1])),
        X(px894(r[2]))-X(px894(r[0])),
        Math.max(4,Y(py894(r[3]))-Y(py894(r[1]))));
    m.font='900 19px Vazirmatn,Tahoma' /* v909 readable minimap tags */;m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);
      m.fillStyle=c;m.fillText(t,px,py)};
    tag(X(L.keeper[0]),Y(L.keeper[1])-14,'آتشدان','#ffd75e');
    tag(X(L.storage[0]),Y(L.storage[1])-16,'انبار','#e6d7ff');
    m.fillStyle='rgba(122,255,168,.9)';
    m.fillRect(X(L.exit[0]-90),Y(1628),
      X(L.exit[0]+90)-X(L.exit[0]-90),10);
    tag(X(L.exit[0]),Y(1660)-16,'خروج','#9fe8ff');
    m.fillStyle='#ff3b30';m.beginPath();
    m.arc(X(hero.x),Y(hero.y),7,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke();
    m.restore();
  };
  window.__outsideHouse894={physicalInterior:true,tierPlates:5,
    hearth:true,storage:true,trophy:true,gardenRest:true,
    yardGateLanterns:true,landmarkDetail:20,dockDetail:true,
    depthEntity:true,footprintCollision:true,exitCorridorOpen:true,
    scale:152,actButtonRebound:true,fakeBuy:false,
    extraButton:false,newSql:false,richCityV291Applied:false,
    layout:layout894,solid:solid894,detail:detail894,
    enter:enterOwnHouse894,panel:panel894};
})();
