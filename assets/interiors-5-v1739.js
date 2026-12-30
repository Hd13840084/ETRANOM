/* v1739 five Ash City interiors approved by Eron 2026-12-29:
   Mira stable, Bram smithy, Ella inn, Liora alchemy, Nara clinic.
   Whole approved plates (1408x1760, graphics like outside, no
   painted people), depth taken like outside: Depth Anything V2
   Base depth map + SAM2.1 hiera-base-plus per-object masks.
   Each object is its own feathered occluder crop drawn only over
   an entity whose feet are north of that object's own base and
   whose x overlaps it, clipped to the entity box: hero in front
   is never covered, hero behind is hidden by the object (2.5D).
   Collision = measured visible ground bodies only; carpets,
   aisles and entrances open and passable, no invisible wall,
   hero never stands on furniture. Keeper behind the counter and
   talkable across it from the first day (guild v1734 lesson).
   Fire/candles/crystals/water alive. No new SQL, no extra button. */
(function(){
  const CFG1739={
    stable:{keeper:[1120,820],guest:[620,1150],talk:[740,1020,680,1180,520],
      obj:[['stalls',0,0,491,1196,1150],['cart',582,0,354,296,300],['counter',868,571,540,522,1080],['saddle',835,461,156,192,620],['trough',994,1182,327,337,1520],['barrels',1137,921,271,323,1220],['entrance',0,1162,788,481,1600],['hay',1159,0,249,206,180]],
      solids:[[0.0,0.0,0.36,0.65],[0.41,0.01,0.64,0.17],[0.6,0.32,1,0.62],[0.59,0.24,0.7,0.36],[0.71,0.69,0.95,0.87],[0.84,0.53,1,0.7],[0.84,0.0,1,0.11],[0.17,0.68,0.24,0.9],[0.41,0.72,0.48,0.93],[0.54,0.74,0.7,0.86]],
      glow:[[1010,470,70,0],[920,820,60,0],[1180,1030,80,235],[1130,1370,90,235],[240,1430,70,235],[800,1580,70,235]]},
    smith:{keeper:[180,760],guest:[704,1000],talk:[520,720,580,1080,560],
      obj:[['counter',0,584,513,509,1050],['forge',323,124,443,550,620],['anvil',571,529,195,220,730],['grind',857,564,387,302,870],['racks',994,254,414,420,620],['armour',769,708,635,681,1350],['entrance',219,1155,679,605,1700],['ingots',747,337,277,186,500]],
      solids:[[0,0.32,0.37,0.6],[0.21,0.1,0.54,0.35],[0.42,0.3,0.54,0.42],[0.62,0.32,0.85,0.5],[0.72,0.15,1,0.35],[0.7,0.4,1,0.77],[0.54,0.19,0.68,0.29],[0.18,0.72,0.31,0.95],[0.52,0.82,0.58,0.97]],
      glow:[[540,430,150,0],[470,680,60,0],[220,430,70,0],[960,450,90,235],[1350,600,90,235],[1240,1160,60,0]]},
    inn:{keeper:[1050,500],guest:[704,1150],talk:[720,1320,730,920,560],
      obj:[['bar',708,364,630,385,730],['shelves',543,41,861,488,450],['stairs',202,41,388,791,760],['cauldron',422,344,228,254,560],['fireplace',0,591,304,433,980],['lounge',54,708,602,529,1200],['table1',917,729,470,467,1120],['table2',758,1004,650,412,1400],['table3',956,1272,452,357,1600],['entrance',169,1148,575,523,1620],['bench',692,1286,250,185,1420]],
      solids:[[0.5,0.22,0.95,0.42],[0.4,0.05,1,0.26],[0.13,0.04,0.4,0.43],[0.32,0.22,0.44,0.32],[0,0.35,0.21,0.56],[0.08,0.43,0.4,0.68],[0.67,0.43,1,0.64],[0.58,0.58,1,0.8],[0.72,0.74,1,0.91],[0.49,0.73,0.67,0.81],[0.17,0.67,0.28,0.92],[0.4,0.73,0.47,0.93],[0.47,0.82,0.72,0.92]],
      glow:[[140,850,110,0],[530,480,90,0],[1060,300,100,235],[1120,880,60,0],[980,1120,60,0],[1180,1400,60,0],[340,940,60,0]]},
    alch:{keeper:[1080,420],guest:[760,1080],talk:[520,1080,620,1020,620],
      obj:[['counter',609,131,799,749,860],['shelves',873,0,535,461,420],['lab',125,502,492,598,1080],['garden',0,928,661,777,1640],['entrance',703,1189,618,550,1700],['crystal',609,14,239,247,220],['bookshelf',0,591,139,447,1020]],
      solids:[[0.43,0.1,0.62,0.22],[0.55,0.18,0.75,0.32],[0.68,0.28,0.88,0.42],[0.8,0.36,1,0.49],[0.64,0.0,1,0.24],[0.09,0.32,0.44,0.61],[0,0.56,0.45,0.93],[0.51,0.67,0.6,0.97],[0.82,0.7,0.92,0.97],[0.43,0.02,0.57,0.13],[0,0.36,0.1,0.58]],
      glow:[[700,130,90,235],[240,700,70,0],[380,760,80,120],[300,1420,90,235],[1200,560,70,235],[900,300,60,0]]},
    clinic:{keeper:[300,950],guest:[780,1020],talk:[560,780,830,1280,560],
      obj:[['counter',0,749,551,592,1300],['herbshelf',0,399,403,619,980],['fountain',329,0,481,385,380],['beds',598,358,810,488,860],['exam',15,220,388,275,470],['shelfe',1198,509,210,715,1180],['entrance',252,1100,855,639,1660],['cabinet',1055,110,332,261,300]],
      solids:[[0,0.43,0.4,0.74],[0,0.26,0.26,0.56],[0.26,0.0,0.57,0.22],[0.45,0.22,1,0.49],[0.04,0.13,0.28,0.27],[0.84,0.32,1,0.67],[0.77,0.05,1,0.17],[0.34,0.64,0.43,0.94],[0.63,0.68,0.72,0.94],[0,0.74,0.34,0.92],[0.72,0.78,1,0.92]],
      glow:[[580,190,140,90],[1010,170,80,235],[470,820,60,0],[260,560,60,235],[1240,780,60,0],[480,900,50,0]]},
  };
  const imgs1739={};
  for(const bid in CFG1739){imgs1739[bid]={};
    for(const o of CFG1739[bid].obj){const im=new Image();
      
      imgs1739[bid][o[0]]=im}}
  const ci=window.__cityInteriors862;
  if(ci&&ci.geo11)for(const bid in CFG1739){
    if(!ci.geo11[bid])continue;
    ci.geo11[bid].keeper=[CFG1739[bid].keeper[0]/1408,CFG1739[bid].keeper[1]/1760];
    ci.geo11[bid].guest=[CFG1739[bid].guest[0]/1408,CFG1739[bid].guest[1]/1760];
    ci.geo11[bid].solids=CFG1739[bid].solids;
  }
  if(window.__interiorProps1397)
    for(const bid in CFG1739)window.__interiorProps1397[bid]=[];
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
  function flame1739(fx,fy,sc,seed){
    const f=1+Math.sin(T*13+seed)*.18+Math.sin(T*29+seed*2)*.07;
    x.save();x.translate(fx+Math.sin(T*9+seed)*3,fy);x.scale(sc,sc*f);
    x.globalCompositeOperation='lighter';
    x.fillStyle='rgba(255,122,40,.75)';x.beginPath();
    x.moveTo(0,-46);x.quadraticCurveTo(24,-8,15,20);
    x.quadraticCurveTo(0,34,-15,20);
    x.quadraticCurveTo(-24,-8,0,-46);x.fill();
    x.fillStyle='rgba(255,224,120,.9)';x.beginPath();
    x.ellipse(0,9,9,18,0,0,7);x.fill();
    x.restore();
  }
  function living1739(cfg){
    const fl=.10+.035*Math.sin(T*11)+.02*Math.sin(T*23+1.7);
    for(const g of cfg.glow){
      glowAt1739(g[0],g[1]+(g[3]?Math.sin(T*1.6+g[0])*.012*g[2]:0),
        g[2],fl+.02,g[3]);
      if(!g[3]&&g[2]>=80)flame1739(g[0],g[1]+18,g[2]/130,g[0]*.01);
    }
  }
  function cover1739(bid,cfg,ex,ey){return;/* v1748 photo only, no depth */
    let any=false;
    for(const o of cfg.obj){
      if(ey>=o[5]-4||ey<=o[2]-40)continue;
      if(ex<o[1]-46||ex>o[1]+o[3]+46)continue;
      const im=imgs1739[bid][o[0]];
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
    if(scene!=='in'||!curB||!CFG1739[curB.id])return;
    const bid=curB.id,cfg=CFG1739[bid];
    living1739(cfg);
    const L=ci?ci.layout(curB):null;
    if(L)cover1739(bid,cfg,L.keeper[0],L.keeper[1]);
    if(ci){const g=ci.guestPos(curB);cover1739(bid,cfg,g.x,g.y)}
    const behind=cfg.obj.some(o=>hero.y<o[5]-4&&hero.y>o[2]-40&&
      hero.x>o[1]-46&&hero.x<o[1]+o[3]+46);
    if(behind){
      try{drawHeroRing();drawHero(1)}catch(e){}
      cover1739(bid,cfg,hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  /* keeper behind the counter talkable across it from the start */
  const prevFindNear1739=typeof findNear==='function'?findNear:null;
  if(prevFindNear1739)findNear=function(){
    if(scene==='in'&&curB&&CFG1739[curB.id]){
      const cfg=CFG1739[curB.id],t=cfg.talk;
      const d=Math.hypot(hero.x-cfg.keeper[0],hero.y-cfg.keeper[1]);
      if(hero.x>t[0]&&hero.x<t[1]&&hero.y>t[2]&&hero.y<t[3]&&d<t[4])
        return{type:'keeper',tx:cfg.keeper[0],ty:cfg.keeper[1]+40,
          label:'✋ صحبت با '+curB.npc};
    }
    return prevFindNear1739();
  };
  window.__interiors5v1739={cfg:CFG1739,depthTaken:false,photoOnly:true,
    talkAcrossCounter:true,sam21:true,noPaintedPeople:true,
    newSql:false,extraButton:false};
})();
