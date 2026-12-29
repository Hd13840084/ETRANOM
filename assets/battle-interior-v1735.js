/* v1735 Battle Hall interior approved by Eron 2026-12-29: two-stage
   hall, stage 1 entrance/counter/rank wall, stage 2 back arena.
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
  const OBJ1735=[
    ['counter',98,976,448,344,1240],['rankwall',824,681,584,584,1180],
    ['arch',516,612,360,337,840],['entrance',439,1258,541,433,1640],
    ['benchw',4,296,426,392,640],['balconye',1071,392,337,385,720],
    ['dummyw',274,247,222,234,470],['dummye',901,247,217,262,470],
    ['armourw',208,743,217,316,1010],['shelfw',0,921,172,296,1180]];
  const imgs1735={};
  for(const o of OBJ1735){const im=new Image();
    im.src='assets/interiors/battle-depth-'+o[0]+'.webp?v=1735';imgs1735[o[0]]=im}
  /* measured visible ground bodies of THIS plate [u0,v0,u1,v1] */
  const SOLIDS1735=[
    [.07,.62,.25,.75],[.20,.55,.39,.66],   /* counter whole visible body */
    [.60,.40,1,.70],     /* rank wall + armour statues */
    [.15,.42,.30,.60],   /* west armour alcove */
    [0,.52,.12,.69],     /* west shelf */
    [.39,.45,.51,.56],   /* notice board west of stairs */
    [.37,.36,.45,.58],   /* arch west pillar; stairs .45-.55 open */
    [.55,.36,.63,.58],   /* arch east pillar */
    [0,.17,.28,.39],     /* west benches */
    [.76,.22,1,.44],     /* east balcony + stairs */
    [.13,.10,.30,.19],[.70,.10,.87,.19],
    [.19,.15,.35,.29],[.64,.15,.79,.29],   /* training dummies */
    [.39,.11,.48,.18],[.52,.11,.61,.18],
    [.33,.30,.40,.37],[.60,.30,.69,.37],   /* weapon racks */
    [.31,.71,.40,.96],[.60,.71,.69,.96]];  /* entrance pillars; door open */  /* entrance east pillar; door .40-.60 open */
  const ci=window.__cityInteriors862;
  if(ci&&ci.geo11&&ci.geo11.pvp){
    ci.geo11.pvp.keeper=[.20,.614];  /* Kai behind west counter */
    ci.geo11.pvp.guest=[.68,.74];   /* guest by rank wall */
    ci.geo11.pvp.solids=SOLIDS1735;
  }
  if(window.__interiorProps1397)window.__interiorProps1397.pvp=[];
  let glow1735=null;
  function glowAt1735(gx,gy,r,alpha,hue){
    if(viewBox&&(gx<viewBox.x0-r||gx>viewBox.x1+r||gy<viewBox.y0-r||gy>viewBox.y1+r))return;
    if(!glow1735){glow1735=document.createElement('canvas');
      glow1735.width=glow1735.height=128;
      const g=glow1735.getContext('2d');
      const gr=g.createRadialGradient(64,64,2,64,64,64);
      gr.addColorStop(0,'rgba(255,220,150,1)');
      gr.addColorStop(.45,'rgba(255,170,80,.45)');
      gr.addColorStop(1,'rgba(255,140,60,0)');
      g.fillStyle=gr;g.fillRect(0,0,128,128)}
    x.save();x.globalCompositeOperation='lighter';
    x.globalAlpha=alpha;
    if(hue)x.filter='hue-rotate('+hue+'deg)';
    x.drawImage(glow1735,gx-r,gy-r,r*2,r*2);x.restore();
  }
  function living1735(){
    const fl=.10+.035*Math.sin(T*11)+.02*Math.sin(T*23+1.7);
    glowAt1735(330,520,80,fl+.03,0);glowAt1735(1070,520,80,fl,0);
    glowAt1735(390,610,80,fl,0);glowAt1735(1020,610,80,fl+.03,0);
    const bob=Math.sin(T*1.6)*5;
    glowAt1735(704,115+bob,130,.14+.04*Math.sin(T*2.2),235); /* crystal */
    glowAt1735(175,1170,60,fl,235);                          /* counter orb */
    glowAt1735(480,1470,70,fl+.02,0);glowAt1735(930,1470,70,fl+.02,0);
    x.save();x.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){
      const ph=(T*.35+i/14)%1,ang=i*2.399+T*.4;
      const sx=704+Math.cos(ang)*(26+ph*64),sy=130+bob-ph*86;
      x.globalAlpha=(1-ph)*.55;x.fillStyle='#d9b3ff';
      x.beginPath();x.arc(sx,sy,2.2,0,7);x.fill()}
    x.restore();
  }
  function cover1735(ex,ey){
    let any=false;
    for(const o of OBJ1735){
      if(ey>=o[5]-4||ey<=o[2]-40)continue;
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1735[o[0]];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,o[1]),cy0=Math.max(ey-132,o[2]);
      const cx1=Math.min(ex+46,o[1]+o[3]),cy1=Math.min(ey+8,o[2]+o[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      x.drawImage(im,cx0-o[1],cy0-o[2],cx1-cx0,cy1-cy0,cx0,cy0,cx1-cx0,cy1-cy0);
      any=true;
    }
    return any;
  }
  const prevDraw1735=drawInterior;
  drawInterior=function(){
    prevDraw1735();
    if(scene!=='in'||!curB||curB.id!=='pvp')return;
    living1735();
    const L=ci?ci.layout(curB):null;
    if(L)cover1735(L.keeper[0],L.keeper[1]);
    if(ci){const g=ci.guestPos(curB);cover1735(g.x,g.y)}
    const behind=OBJ1735.some(o=>hero.y<o[5]-4&&hero.y>o[2]-40&&
      hero.x>o[1]-46&&hero.x<o[1]+o[3]+46);
    if(behind){
      try{drawHeroRing();drawHero(1)}catch(e){}
      cover1735(hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  /* Kai behind the counter talkable across it from the start:
     front standable points are beyond the plain talk range. */
  const prevFindNear1735=typeof findNear==='function'?findNear:null;
  if(prevFindNear1735)findNear=function(){
    if(scene==='in'&&curB&&curB.id==='pvp'){
      const d1735=Math.hypot(hero.x-282,hero.y-1081);
      const front1735=(hero.x>520&&hero.y>900&&hero.y<1300)||
        (hero.y>1240&&hero.y<1400&&hero.x<600);
      if(front1735&&d1735<460)
        return{type:'keeper',tx:282,ty:1120,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1735();
  };
  window.__battleInterior1735={objects:OBJ1735,solids:SOLIDS1735,
    keeper:[282,1081],guest:[957,1302],depthTaken:true,twoStage:true,
    talkAcrossCounter:true,sam21:true,newSql:false,extraButton:false};
})();
