/* v1739 Battle Hall interior approved by Eron 2026-12-29: two-stage
   hall, stage 1 entrance/counter/rank wall, stage 2 back arena.
   Eron live faults fixed: painted people removed from the plate
   (counter woman doubled Kai, carpet man blocked the middle path,
   2 arena figures), plate rebuilt with no people anywhere and
   depth/SAM2.1 occluders retaken on the clean plate so no painted
   figure is redrawn over Kai/hero; arch channel widened (notice
   board solid was mis-measured over the stairs centre and arch
   pillars sealed the stairs to a 56u slot) so stage 2 is easy.
   Whole approved plate (1408x1760, graphics like outside Ash City),
   depth taken like outside: Depth Anything V2 Base depth map +
   SAM2.1 hiera-base-plus masks for counter, rank wall, arch,
   entrance, west benches, east balcony/stairs, 2 training dummies,
   west armour, west shelf (IoU .69-.91). Each object is its own
   feathered occluder crop drawn only over an entity whose feet are
   north of that object's own base and whose x overlaps it, clipped
   to the entity box. Collision = measured visible ground bodies
   only; carpet, arch stairs and arena ring open and passable.
   Braziers/crystal/lanterns alive. Kai behind the west counter and
   talkable across it from the first day (guild v1734 lesson).
   No new SQL, no extra button. */
(function(){
  const OBJ1739=[
    ['counter',92,976,454,351,1240],['rankwall',824,681,584,598,1180],
    ['arch',516,612,393,337,840],['entrance',444,1258,536,433,1640],
    ['benchw',15,303,399,385,640],['balconye',1071,392,337,392,720],
    ['dummyw',274,248,222,261,470],['dummye',901,247,211,262,470],
    ['armourw',208,743,228,323,1010],['shelfw',0,921,172,303,1180]];
  const imgs1739={};
  for(const o of OBJ1739){const im=new Image();
    imgs1739[o[0]]=im}
  /* measured visible ground bodies of THIS plate [u0,v0,u1,v1] */
  const SOLIDS1739=[
    [.07,.62,.25,.75],[.20,.55,.39,.66],   /* counter whole visible body */
    [.60,.40,1,.70],     /* rank wall + armour statues */
    [.15,.42,.30,.60],   /* west armour alcove */
    [0,.52,.12,.69],     /* west shelf */
    [.30,.47,.40,.55],   /* notice board west of stairs, off the stairs */
    [.37,.36,.41,.58],   /* arch west pillar; stairs .41-.59 wide open */
    [.59,.36,.63,.58],   /* arch east pillar */
    [0,.17,.28,.39],     /* west benches */
    [.76,.22,1,.44],     /* east balcony + stairs */
    [.13,.10,.30,.19],[.70,.10,.87,.19],
    [.19,.15,.35,.29],[.64,.15,.79,.29],   /* training dummies */
    [.39,.11,.48,.18],[.52,.11,.61,.18],
    [.33,.30,.40,.37],[.60,.30,.69,.37],   /* weapon racks */
    [.31,.71,.40,.96],[.60,.71,.69,.96],  /* entrance pillars; door open */
    [.365,.56,.41,.605],[.59,.56,.635,.605], /* crystal pots at stair foot */
    [.815,.38,.85,.425]]; /* barrel east of arena stairs */
  const ci=window.__cityInteriors862;
  if(ci&&ci.geo11&&ci.geo11.pvp){
    ci.geo11.pvp.keeper=[.20,.614];  /* Kai behind west counter */
    ci.geo11.pvp.guest=[.78,.82]; /* v1837 live v1835 Kian not seen: [.62,.80] was inside entrance-pillar solid [.60,.71,.69,.96] and depth-covered; open south-east floor in entry view */   /* v1835 live v1834 Kian not seen inside: guest on open south-east floor in entry view, distinct from Kai counter, entrance lane clear */ /* guest by rank wall */
    ci.geo11.pvp.solids=SOLIDS1739;
  }
  if(window.__interiorProps1397)window.__interiorProps1397.pvp=[];
  let glow1739=null;const _glowTint1817={}; /* v1817 FPS: hue-rotate canvas filter per glow per frame forced offscreen pass; tinted sprite cached once per hue, same pixels */
  function glowAt1739(gx,gy,r,alpha,hue){
    if(viewBox&&(gx<viewBox.x0-r||gx>viewBox.x1+r||gy<viewBox.y0-r||gy>viewBox.y1+r))return;
    if(!glow1739){glow1739=document.createElement('canvas');
      glow1739.width=glow1739.height=128;
      const g=glow1739.getContext('2d');
      const gr=g.createRadialGradient(64,64,2,64,64,64);
      gr.addColorStop(0,'rgba(255,220,150,1)');
      gr.addColorStop(.45,'rgba(255,170,80,.45)');
      gr.addColorStop(1,'rgba(255,140,60,0)');
      g.fillStyle=gr;g.fillRect(0,0,128,128)}
    x.save();x.globalCompositeOperation='lighter';
    x.globalAlpha=alpha;
    let _gs1817=glow1739;
    if(hue){_gs1817=_glowTint1817[hue];
      if(!_gs1817){_gs1817=document.createElement('canvas');
        _gs1817.width=_gs1817.height=128;
        const _gg1817=_gs1817.getContext('2d');
        _gg1817.filter='hue-rotate('+hue+'deg)';
        _gg1817.drawImage(glow1739,0,0);
        _glowTint1817[hue]=_gs1817}}
    x.drawImage(_gs1817,gx-r,gy-r,r*2,r*2);x.restore();
  }
  function living1739(){
    const fl=.10+.035*Math.sin(T*11)+.02*Math.sin(T*23+1.7);
    glowAt1739(330,520,80,fl+.03,0);glowAt1739(1070,520,80,fl,0);
    glowAt1739(390,610,80,fl,0);glowAt1739(1020,610,80,fl+.03,0);
    const bob=Math.sin(T*1.6)*5;
    glowAt1739(704,115+bob,130,.14+.04*Math.sin(T*2.2),235); /* crystal */
    glowAt1739(175,1170,60,fl,235);                          /* counter orb */
    glowAt1739(480,1470,70,fl+.02,0);glowAt1739(930,1470,70,fl+.02,0);
    x.save();x.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){
      const ph=(T*.35+i/14)%1,ang=i*2.399+T*.4;
      const sx=704+Math.cos(ang)*(26+ph*64),sy=130+bob-ph*86;
      x.globalAlpha=(1-ph)*.55;x.fillStyle='#d9b3ff';
      x.beginPath();x.arc(sx,sy,2.2,0,7);x.fill()}
    x.restore();
  }
  function cover1739(ex,ey){return;/* v1748 photo only, no depth */
    let any=false;
    for(const o of OBJ1739){
      /* counter is diagonal: front edge line (130,1240)-(546,1050);
         hero in front (south/east of the line) is never covered */
      if(o[0]==='counter'&&ey>=1240-(ex-130)*0.457-4)continue;
      if(ey>=o[5]-4||ey<=o[2]-40)continue;
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1739[o[0]];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,o[1]),cy0=Math.max(ey-132,o[2]);
      const cx1=Math.min(ex+46,o[1]+o[3]),cy1=Math.min(ey+8,o[2]+o[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      x.drawImage(im,cx0-o[1],cy0-o[2],cx1-cx0,cy1-cy0,cx0,cy0,cx1-cx0,cy1-cy0);
      any=true;
    }
    return any;
  }
  const prevDraw1739=drawInterior;
  drawInterior=function(){
    prevDraw1739();
    if(scene!=='in'||!curB||curB.id!=='pvp')return;
    living1739();
    const L=ci?ci.layout(curB):null;
    if(L)cover1739(L.keeper[0],L.keeper[1]);
    if(ci){const g=ci.guestPos(curB);cover1739(g.x,g.y)}
    const behind=OBJ1739.some(o=>hero.y<o[5]-4&&hero.y>o[2]-40&&
      hero.x>o[1]-46&&hero.x<o[1]+o[3]+46&&
      !(o[0]==='counter'&&hero.y>=1240-(hero.x-130)*0.457-4));
    if(behind){
      try{drawHeroRing();drawHero(1)}catch(e){}
      cover1739(hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  /* Kai behind the counter talkable across it from the start:
     front standable points are beyond the plain talk range. */
  const prevFindNear1739=typeof findNear==='function'?findNear:null;
  if(prevFindNear1739)findNear=function(){
    if(scene==='in'&&curB&&curB.id==='pvp'){
      const d1739=Math.hypot(hero.x-282,hero.y-1081);
      const front1739=(hero.x>520&&hero.x<660&&hero.y>980&&hero.y<1250)||
        (hero.y>1240&&hero.y<1360&&hero.x>140&&hero.x<560);
      if(front1739&&d1739<380)
        return{type:'keeper',tx:282,ty:1120,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1739();
  };
  window.__battleInterior1739={objects:OBJ1739,solids:SOLIDS1739,
    keeper:[282,1081],guest:[957,1302],depthTaken:false,photoOnly:true,twoStage:true,
    talkAcrossCounter:true,sam21:true,noPaintedPeople:true,wideArchChannel:true,counterFrontNoCover:true,talkOnlyAtCounter:true,newSql:false,extraButton:false};
})();
