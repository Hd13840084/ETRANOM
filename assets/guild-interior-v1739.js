/* v1733 Guild interior approved by Eron 2026-12-29: whole approved
   plate (1408x1760, graphics like outside Ash City, much bigger hall),
   depth taken like outside: Depth Anything V2 Base depth map +
   SAM2.1 hiera-base-plus masks for fireplace, library/stairs/armour,
   round map table, mission board, L counter, 3 round tables,
   entrance arch, east tree (west-tree mask IoU .443 rejected, not
   used). Each object is its own feathered occluder crop drawn only
   over an entity whose feet are north of that object's own base and
   whose x overlaps it, clipped to the entity box: in front of a
   table/counter/board nothing falls over hero, behind it the object
   covers him. Collision = measured visible ground bodies only,
   carpet/aisles/exit lane open and passable. Fire/candles/crystal/
   lanterns alive with flicker/bob/sparkle. Toren behind the L
   counter, guest by the mission board. No new SQL, no extra button. */
(function(){
  const OBJ1733=[
    ['fireplace',21,344,376,337,650],['library',752,0,656,660,640],
    ['maptable',444,488,498,358,800],['board',4,708,465,461,1120],
    ['counter',906,688,502,391,1040],['table1',851,914,294,227,1090],
    ['table2',1016,1024,349,262,1220],['table3',884,1217,316,254,1400],
    ['arch',389,1258,635,433,1640],['treee',752,1018,195,274,1240]];
  const imgs1733={};
  for(const o of OBJ1733){const im=new Image();
    imgs1733[o[0]]=im}
  /* measured visible ground bodies of THIS plate [u0,v0,u1,v1] */
  const SOLIDS1733=[
    [.01,.20,.28,.39],   /* fireplace + mantel whole body */
    [.54,.17,.72,.32],[.72,.10,.88,.36],[.88,0,1,.30],
    [.32,.30,.67,.48],   /* round map table + chairs whole body */
    [.01,.40,.30,.64],   /* mission board, east aisle unsealed */
    [.65,.40,.87,.54],   /* L counter west arm whole body */
    [.84,.48,1,.61],     /* L counter south arm + east shelves */
    [.61,.53,.80,.64],   /* round table 1 + stools */
    [.75,.59,.96,.72],   /* round table 2 + stools */
    [.64,.70,.84,.83],   /* round table 3 + stools */
    [.27,.50,.35,.57],   /* west tree planter */
    [.54,.60,.62,.71],   /* east tree planter */
    [.30,.72,.40,.94],[.60,.72,.70,.94]];  /* arch pillars; door lane open */  /* arch east pillar; door lane .40-.60 open */
  const ci=window.__cityInteriors862;
  if(ci&&ci.geo11&&ci.geo11.guild){
    ci.geo11.guild.keeper=[.87,.537];  /* v1766 Toren feet behind L counter (was .45: big body stood ON counter over painted extra person, both removed/fixed) */
    ci.geo11.guild.guest=[.42,.80]; /* v1837 guest off quest-board painted figures, open carpet floor labelled */   /* guest by mission board */
    ci.geo11.guild.solids=SOLIDS1733;
  }
  if(window.__interiorProps1397)window.__interiorProps1397.guild=[];
  let glow1733=null;const _glowTint1817={}; /* v1817 FPS: hue-rotate canvas filter per glow per frame forced offscreen pass; tinted sprite cached once per hue, same pixels */
  function glowAt1733(gx,gy,r,alpha,hue){
    if(viewBox&&(gx<viewBox.x0-r||gx>viewBox.x1+r||gy<viewBox.y0-r||gy>viewBox.y1+r))return;
    if(!glow1733){glow1733=document.createElement('canvas');
      glow1733.width=glow1733.height=128;
      const g=glow1733.getContext('2d');
      const gr=g.createRadialGradient(64,64,2,64,64,64);
      gr.addColorStop(0,'rgba(255,220,150,1)');
      gr.addColorStop(.45,'rgba(255,170,80,.45)');
      gr.addColorStop(1,'rgba(255,140,60,0)');
      g.fillStyle=gr;g.fillRect(0,0,128,128)}
    x.save();x.globalCompositeOperation='lighter';
    x.globalAlpha=alpha;
    let _gs1817=glow1733;
    if(hue){_gs1817=_glowTint1817[hue];
      if(!_gs1817){_gs1817=document.createElement('canvas');
        _gs1817.width=_gs1817.height=128;
        const _gg1817=_gs1817.getContext('2d');
        _gg1817.filter='hue-rotate('+hue+'deg)';
        _gg1817.drawImage(glow1733,0,0);
        _glowTint1817[hue]=_gs1817}}
    x.drawImage(_gs1817,gx-r,gy-r,r*2,r*2);x.restore();
  }
  function living1733(){
    const fl=.10+.035*Math.sin(T*11)+.02*Math.sin(T*23+1.7);
    glowAt1733(200,540,150,fl+.05,0);                 /* fireplace */
    const bob=Math.sin(T*1.6)*5;
    glowAt1733(704,545+bob,120,.13+.04*Math.sin(T*2.2),235); /* crystal */
    glowAt1733(990,975,62,fl,0);glowAt1733(1220,1105,62,fl+.015,0);
    glowAt1733(1010,1285,62,fl,0);                    /* table candles */
    glowAt1733(480,1470,70,fl+.02,0);glowAt1733(930,1470,70,fl+.02,0);
    /* crystal sparkles, deterministic, no allocation churn */
    x.save();x.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){
      const ph=(T*.35+i/14)%1,ang=i*2.399+T*.4;
      const sx=704+Math.cos(ang)*(26+ph*64),sy=560+bob-ph*86;
      x.globalAlpha=(1-ph)*.55;x.fillStyle='#d9b3ff';
      x.beginPath();x.arc(sx,sy,2.2,0,7);x.fill()}
    x.restore();
  }
  function cover1733(ex,ey){return;/* v1748 photo only, no depth */
    let any=false;
    for(const o of OBJ1733){
      if(ey>=o[5]-4||ey<=o[2]-40)continue;      /* feet south of base = in front */
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1733[o[0]];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,o[1]),cy0=Math.max(ey-132,o[2]);
      const cx1=Math.min(ex+46,o[1]+o[3]),cy1=Math.min(ey+8,o[2]+o[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      x.drawImage(im,cx0-o[1],cy0-o[2],cx1-cx0,cy1-cy0,cx0,cy0,cx1-cx0,cy1-cy0);
      any=true;
    }
    return any;
  }
  const prevDraw1733=drawInterior;
  drawInterior=function(){
    prevDraw1733();
    if(scene!=='in'||!curB||curB.id!=='guild')return;
    living1733();
    const L=ci?ci.layout(curB):null;
    if(L)cover1733(L.keeper[0],L.keeper[1]);
    if(ci){const g=ci.guestPos(curB);cover1733(g.x,g.y)}
    /* hero behind an object: body once here, object over him, and
       the final repaint suppressed so it never paints him back over
       the furniture (same depth rule as outside). */
    const behind=OBJ1733.some(o=>hero.y<o[5]-4&&hero.y>o[2]-40&&
      hero.x>o[1]-46&&hero.x<o[1]+o[3]+46);
    if(behind){
      try{drawHeroRing();drawHero(1)}catch(e){}
      cover1733(hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  /* v1739 Eron: Toren behind the L counter could not be talked to.
     Root: interior talk range is 230, but the closest standable
     point in front of the counter is ~265 (west arm) to ~310
     (south arm) from Toren, so the button stayed far go-to with a
     target inside the counter body. In front of either counter arm
     the keeper talk now wins directly, across the counter. */
  const prevFindNear1739=typeof findNear==='function'?findNear:null;
  if(prevFindNear1739)findNear=function(){
    if(scene==='in'&&curB&&curB.id==='guild'&&hero.y<=1430){
      const d1739=Math.hypot(hero.x-1225,hero.y-945);
      const front1739=(hero.x<1030&&hero.y>640&&hero.y<1010)||
        (hero.y>1010&&hero.y<1240&&hero.x>980);
      if(front1739&&d1739<420)
        return{type:'keeper',tx:1225,ty:1000,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1739();
  };
  window.__guildInterior1733={objects:OBJ1733,solids:SOLIDS1733,
    keeper:[1225,945],guest:[366,1162],depthTaken:false,photoOnly:true,
    talkAcrossCounter1739:true,
    sam21:true,westTreeMaskRejected:true,newSql:false,extraButton:false};
})();
