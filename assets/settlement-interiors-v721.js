/* v883 live-fault root: GEO16 still used square-plate y352..1760
   coordinates over the full-room 1408x1760 plate, so keeper/guest/
   furniture collision/depth were offset and squashed (spawn on
   furniture, scale/depth wrong). Geometry now uses exact city
   full-room coordinates. Depth crops draw directly from the own
   plate (no first-entry canvas/gradient FPS drop), companion/mount
   stay on open floor, exit wins from y1500. v863 city method.
   Root difference vs city (Eron: city ok, settlements broken):
   drawBack721 drew the own plate then painted an OPAQUE gradient
   + deep band + floor lines OVER it, so the room plate was fully
   covered and only depth crops floated on plain gradient; plate
   was a square sheet cell at y352 with void band above, loaded
   as 2.2MB base64 sheets with shared props/counter/rug fallback,
   FLOOR861 polygon added invisible walls, north bound y652.
   Fix = city method verbatim: each building own plate file
   assets/interiors/<id>.webp 1056x1320 (exact room ratio, cell
   never stretched, top wall extended from own plate), drawn
   once full-room with NOTHING over it, GEO16 solids drive
   collision lower footprint + depth front strip at exact coords
   + minimap, keeper/guest measured open floor, scale 136, exit
   corridor open, spawn relocated, all 16 plates preload, no
   shared template/props/counter/rug, no floor polygon.
   v861 measured interior geometry: plate at y352..1760, per-building furniture footprints/depth crops, keeper/guest on open floor, scale 136. v856 sixteen truly distinct settlement room plates (own architecture/feature/floor per building); v854 full-width wall/floor + hero-ring depth; v853 sixteen distinct tidy interiors: per-building counter/keeper/guest/wall/rug identity + footprint collision. v847 clean extraction of the 16 v721 interiors + v745-v752 approved identity.
   Actual pieces extracted from settlement-interiors-identity-design-v721.webp
   are composed as separate depth entities for all 16 settlement interiors.
   Grainfield warm bakery/granary, Rootwood living tree/herbalist/carpentry,
   Ironhollow forge/crystal/mine rails. Flat settlement interior photos are
   deleted and never loaded. Rich-city v291 remains NOT applied. */
(function(){
  const atlas=loadPlate(new Image(),'assets/settlement-interiors-v721.webp','high');
  const P={
    grain_wall_l:[770,516,330,390],grain_wall_r:[1104,516,332,390],
    grain_oven:[1351,0,285,440],grain_counter:[672,1304,512,319],
    grain_shelf:[1679,516,277,365],grain_wheat:[1440,516,235,370],
    grain_rug:[919,1947,325,230],grain_crates:[324,1947,287,240],
    grain_barrels:[615,1947,300,240],grain_floor:[835,950,360,328],
    root_wall_l:[1640,0,357,430],root_tree:[0,0,471,512],
    root_shelf:[475,0,247,500],root_counter:[1188,1304,445,315],
    root_workbench:[0,1304,345,320],root_plants:[474,1628,297,290],
    root_rug:[1473,1628,310,250],root_mushroom:[0,950,295,350],
    root_lantern:[299,950,230,350],root_floor:[1199,950,360,328],
    iron_wall_l:[0,516,354,430],iron_wall_r:[358,516,408,430],
    iron_forge:[726,0,338,490],iron_counter:[0,1628,470,315],
    iron_shelf:[1068,0,279,470],iron_cart:[349,1304,319,320],
    iron_crystal:[533,950,298,330],iron_anvil:[1179,1628,290,270],
    iron_rug:[0,1947,320,250],iron_floor:[1563,950,360,328],
    iron_rails:[775,1628,400,280]};
  const ID={
    grainfield:{key:'grain',floor:'#8a6238',deep:'#4a301c',glow:'rgba(255,190,90,.20)',
      wall:['grain_wall_l','grain_wall_r'],feature:'grain_oven',shelf:'grain_shelf',
      counter:'grain_counter',rug:'grain_rug',floorPiece:'grain_floor',
      props:['grain_wheat','grain_crates','grain_barrels','grain_shelf']},
    rootwood:{key:'root',floor:'#5d6b35',deep:'#24351f',glow:'rgba(140,255,150,.16)',
      wall:['root_wall_l','root_tree'],feature:'root_tree',shelf:'root_shelf',
      counter:'root_counter',rug:'root_rug',floorPiece:'root_floor',
      props:['root_plants','root_workbench','root_mushroom','root_lantern']},
    ironhollow:{key:'iron',floor:'#55483f',deep:'#241d24',glow:'rgba(255,130,60,.18)',
      wall:['iron_wall_l','iron_wall_r'],feature:'iron_forge',shelf:'iron_shelf',
      counter:'iron_counter',rug:'iron_rug',floorPiece:'iron_floor',
      props:['iron_cart','iron_crystal','iron_anvil','iron_rails']}};
  const SPECIFIC={
    'grain-mill':'grain_wheat','grain-bakery':'grain_oven',
    'grain-granary':'grain_crates','grain-farmhouse':'grain_barrels',
    'grain-herbhouse':'grain_wheat','grain-barn':'grain_barrels',
    'root-hunters':'root_workbench','root-sawmill':'root_workbench',
    'root-carpenter':'root_workbench','root-apiary':'root_lantern',
    'root-herbalist':'root_mushroom','iron-smelter':'iron_forge',
    'iron-mine':'iron_cart','iron-stonecutter':'iron_anvil',
    'iron-hall':'iron_shelf','iron-cartwright':'iron_cart'};
  const LAYOUT16={
    'grain-mill':[['grain_wheat',300,760,360],['grain_crates',1120,740,320],['grain_barrels',215,1180,300]],
    'grain-bakery':[['grain_oven',320,780,380],['grain_shelf',1100,740,320],['grain_crates',1210,1180,300]],
    'grain-granary':[['grain_crates',300,760,350],['grain_barrels',1110,760,330],['grain_wheat',215,1190,300]],
    'grain-farmhouse':[['grain_barrels',1120,760,340],['grain_shelf',300,740,320],['grain_crates',215,1180,300]],
    'grain-herbhouse':[['grain_wheat',1120,760,340],['grain_shelf',300,740,320],['grain_barrels',1210,1180,300]],
    'grain-barn':[['grain_barrels',300,780,360],['grain_wheat',1120,760,330],['grain_crates',1210,1190,300]],
    'root-hunters':[['root_workbench',310,760,370],['root_lantern',1110,750,300],['root_mushroom',215,1180,300]],
    'root-sawmill':[['root_workbench',1110,760,370],['root_plants',310,750,320],['root_lantern',1210,1180,290]],
    'root-carpenter':[['root_workbench',704,720,390],['root_shelf',250,780,300],['root_plants',1160,780,310]],
    'root-apiary':[['root_lantern',310,760,320],['root_plants',1110,760,330],['root_mushroom',1210,1180,300]],
    'root-herbalist':[['root_mushroom',320,770,350],['root_shelf',1100,750,320],['root_plants',215,1180,310]],
    'iron-smelter':[['iron_forge',320,790,390],['iron_anvil',1110,760,320],['iron_crystal',1210,1180,300]],
    'iron-mine':[['iron_cart',330,770,380],['iron_crystal',1110,760,330],['iron_rails',704,1240,520]],
    'iron-stonecutter':[['iron_anvil',320,770,360],['iron_shelf',1110,750,320],['iron_crystal',215,1180,300]],
    'iron-hall':[['iron_shelf',300,760,340],['iron_cart',1120,770,350],['iron_anvil',1210,1180,300]],
    'iron-cartwright':[['iron_cart',1110,780,390],['iron_anvil',310,760,330],['iron_rails',704,1240,520]]};

  /* v856 ROOM16: every building has its OWN room plate cell — own
     architecture, identity feature, floor and palette. No shared
     settlement template, counter, rug or wall. Sheets a-d, 2x2 cells. */
  const ROOM16={
    'grain-mill':['a',0],'grain-bakery':['a',1],'grain-granary':['a',2],'grain-farmhouse':['a',3],
    'grain-herbhouse':['b',0],'grain-barn':['b',1],'root-hunters':['b',2],'root-sawmill':['b',3],
    'root-carpenter':['c',0],'root-apiary':['c',1],'root-herbalist':['c',2],'iron-smelter':['c',3],
    'iron-mine':['d',0],'iron-stonecutter':['d',1],'iron-hall':['d',2],'iron-cartwright':['d',3]};
  /* centre furniture footprints drawn in each plate (x,y,w,h) */
  const CENTRE16={
    'grain-farmhouse':[880,1240,430,300],'root-hunters':[430,1180,560,330],
    'iron-stonecutter':[500,1120,360,260],'iron-hall':[90,1080,520,420],
    'iron-smelter':[930,1120,300,300],'root-herbalist':[850,1160,380,320]};

  /* v861 measured geometry in plate-normalized coordinates.
     keeper/guest stand on open floor; solids are the visible
     furniture rectangles of THIS building's own plate. Collision
     uses each rectangle's lower footprint, depth redraw uses its
     front strip, so hero/NPC go behind furniture instead of over
     a flat stretched photo. */
  const PLATE_Y861=0,PLATE_H861=1760,SCALE861=148; /* v1174 near city 152 (was 136: hero/keeper/guest read small vs furniture); v902 exact city geometry */
  const GEO16={
    'grain-mill':{keeper:[.58,.60],guest:[.74,.80],solids:[[.02,.38,.34,.62],[.30,.18,.55,.45],[0,.62,.18,.92],[.62,.34,.76,.52]]},
    'grain-bakery':{keeper:[.52,.56],guest:[.82,.84] /* v1534 guest off stool */,solids:[[.34,.12,.66,.42],[.70,.20,.98,.55],[.02,.38,.34,.66],[0,.66,.16,.90],[.40,.56,.64,.78],[.62,.70,.74,.86]]}, /* v871 bakery centre table + stool are solid, spawn never on shelf/table */
    'grain-granary':{keeper:[.58,.64],guest:[.38,.82],solids:[[.38,.10,.78,.48],[.76,.42,.96,.62],[.18,.42,.38,.66],[0,.72,.20,.96],[.78,.78,.96,.98]]},
    'grain-farmhouse':{keeper:[.45,.60],guest:[.36,.84],solids:[[.08,.20,.36,.52],[.72,.08,.96,.48],[.58,.48,.96,.78],[0,.62,.24,.88]]},
    'grain-herbhouse':{keeper:[.52,.64],guest:[.40,.86],solids:[[.08,.42,.42,.68],[.64,.44,.94,.72],[0,.62,.24,.92]]},
    'grain-barn':{keeper:[.50,.66],guest:[.68,.84],solids:[[.28,.18,.88,.52],[0,.48,.24,.78],[.78,.56,1,.86],[.12,.84,.38,1]]},
    'root-hunters':{keeper:[.46,.64],guest:[.32,.86],solids:[[.36,.16,.68,.52],[.68,.34,.94,.56],[.58,.56,.92,.82],[.16,.56,.34,.76]]},
    'root-sawmill':{keeper:[.48,.62],guest:[.40,.86],solids:[[.52,.16,.84,.48],[.08,.48,.34,.76],[.72,.56,1,.86],[.84,.38,1,.62],[.76,.84,.94,1]]},
    'root-carpenter':{keeper:[.58,.80],guest:[.36,.90],solids:[[.10,.44,.48,.72],[.68,.24,.94,.66],[.48,.56,.66,.78],[.72,.76,.96,.98]]},
    'root-apiary':{keeper:[.52,.76],guest:[.42,.90],solids:[[.04,.28,.62,.68],[.70,.44,.94,.72],[.76,.66,.96,.88],[.56,.78,.82,.98],[.16,.72,.34,.94]]},
    'root-herbalist':{keeper:[.52,.84],guest:[.32,.92],solids:[[0,.28,.34,.78],[.36,.52,.58,.76],[.62,.48,.94,.76],[.62,.68,.82,.90]]},
    'iron-smelter':{keeper:[.50,.76],guest:[.32,.90],solids:[[.08,.24,.42,.66],[.58,.56,.82,.80],[.76,.44,1,.68],[.72,.72,1,.96],[0,.72,.24,.96]]},
    'iron-mine':{keeper:[.64,.76],guest:[.48,.92],solids:[[.22,.62,.42,.82],[0,.36,.22,.92],[.78,.30,1,.92],[.62,.48,.82,.68]]},
    'iron-stonecutter':{keeper:[.44,.58],guest:[.22,.90],exitU:.30,solids:[[.52,.22,.84,.68],[.12,.52,.42,.76],[.34,.72,.62,.94],[.58,.84,.82,1],[.76,.76,.96,.98]]},
    'iron-hall':{keeper:[.72,.76],guest:[.38,.90] /* v890 guest off exit/keeper column */,exitU:.72, /* v883 guest was south of the exit wall inside the table footprint */solids:[[.08,.24,.38,.68],[.62,.30,.92,.66],[.20,.62,.62,.88]]},
    'iron-cartwright':{keeper:[.54,.62],guest:[.36,.92],exitU:.68,solids:[[.16,.52,.52,.78],[.58,.36,.96,.76],[.44,.74,.64,.94],[0,.78,.28,1],[.76,.76,1,.98]]}};
  const FLOOR861=[[.03,.58],[.18,.42],[.42,.34],[.70,.34],[.90,.44],[.98,.60],[.98,.95],[.84,1],[.16,1],[.02,.95]];
  const px861=u=>u*1408,py861=v=>PLATE_Y861+v*PLATE_H861;
  function inPoly861(u,v,poly){let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
      if(((yi>v)!==(yj>v))&&(u<(xj-xi)*(v-yi)/(yj-yi)+xi))inside=!inside}
    return inside}
  const plateCache863={},plateOrder1512=[];
  function roomImg1174(b){
    if(!ROOM16[b.id])return null;
    if(!plateCache863[b.id])
      plateCache863[b.id]=loadPlate(new Image(),
        'assets/interiors/'+b.id+'.webp','high');
    /* v1512 decoded-plate budget: 16 plates x ~5.3MiB decoded were
       retained forever; keep only the 4 most recent rooms and
       release evicted decodes. */
    const _i1512=plateOrder1512.indexOf(b.id);
    if(_i1512>=0)plateOrder1512.splice(_i1512,1);
    plateOrder1512.push(b.id);
    while(plateOrder1512.length>4){
      const _old1512=plateOrder1512.shift();
      if(_old1512!==b.id&&plateCache863[_old1512]){
        try{plateCache863[_old1512].src=''}catch(e){}
        delete plateCache863[_old1512];}}
    return plateCache863[b.id];
  }
  function roomPlate863(b){
    const img=roomImg1174(b);
    return img&&plateReady(img)?img:null;
  }
  const layoutCache721={};
  /* v858 preload every own sheet before entry; never show shared fallback */
  /* v1174 paced preload: one own plate per 400ms from 3s (was all
     sixteen at 16s, so a first entry before that drew a dark void
     while the plate loaded; entrance warm also returned the shared
     atlas, never the own plate). */
  /* v1512 NO unconditional preload: this started all 16 settlement
     interior plates 3-9s after entry (~85MiB decoded, retained
     forever) regardless of scene/FPS — the exact post-entry lag /
     black-screen timeline on phone. A room plate now loads only
     when that room is actually drawn/approached (roomPlate863),
     like city interiors since v848. */
  function layout721(b){
    if(layoutCache721[b.id])return layoutCache721[b.id];
    const id=ID[b.settlement],z=indoorSize();
    const rows=LAYOUT16[b.id]||[[id.feature,320,770,380],[id.shelf,1100,750,320]];
    const props=rows.map(r=>({piece:r[0],x:r[1],y:r[2],w:r[3],
      r:Math.min(74,r[3]*.20)}));
    /* v853 every building its own tidy identity: counter place/width,
       keeper behind that counter, guest opposite the feature piece,
       alternate real wall piece and rug place differ per building,
       while side gaps and the exit path always stay open. */
    let h853=0;for(const ch of b.id)h853=(h853*31+ch.charCodeAt(0))>>>0;
    const counterX=z.cx+((h853%5)-2)*46;
    const counterW=560+(h853%3)*60;
    const guestX=rows[0][1]<z.cx?1085:325;
    const L={id,z,flip:false,featureX:rows[0][1],shelfX:1100,
      specific:rows[0][0],props,hash853:h853,
      wallPiece:(h853&1)?id.wall[1]:id.wall[0],
      rug:{x:z.cx+(((h853>>>4)%5)-2)*70,y:1305+((h853>>>7)%3)*55,w:430},
      counter:{x:counterX,y:1035,w:counterW,h:400,
        left:counterX-counterW*.42,right:counterX+counterW*.42,
        top:945,bottom:1035},
      keeper:[px861((GEO16[b.id]||{keeper:[.5,.62]}).keeper[0]),
        py861((GEO16[b.id]||{keeper:[.5,.62]}).keeper[1])],
      guest:[px861((GEO16[b.id]||{guest:[.36,.88]}).guest[0]),
        py861((GEO16[b.id]||{guest:[.36,.88]}).guest[1])],
      geo:GEO16[b.id]||null,exit:[px861((GEO16[b.id]||{}).exitU||.5),1668]};
    layoutCache721[b.id]=L;return L;
  }
  /* v1243 item12 alive interiors: keeper works a safe loop around
     his own station and the guest walks a wider two-axis loop.
     Route amplitude is measured once per building against THIS
     room's furniture footprints, so neither ever stands on a
     table/shelf or blocks the exit corridor. */
  function furnitureSolid1243(px,py,b){
    const L=layout721(b),geo=L.geo;
    if(px<70||px>1338||py<290||py>1640)return true;
    if(py>1620&&Math.abs(px-L.exit[0])<84)return true; /* door itself only */
    if(geo){const u=px/1408,v=py/1760;
      for(const r of geo.solids){if(u>r[0]+.02&&u<r[2]-.02&&v>r[1]+.02&&v<r[3]+.02)return true} /* v1534 NPC routes avoid whole drawn furniture, not only footprint */}
    return false}
  const routeCache1243={};
  function route1243(b,who,base,maxX,maxY){
    const key=b.id+'|'+who;
    if(routeCache1243[key])return routeCache1243[key];
    let best=[0,0];
    for(const ax of[maxX,maxX*.75,maxX*.5,maxX*.3,0])
      for(const ay of[maxY,maxY*.6,maxY*.3,0]){
        let ok=true;
        for(let k=0;k<32&&ok;k++){const a=k/32*Math.PI*2;
          if(furnitureSolid1243(base[0]+Math.cos(a)*ax,
             base[1]+Math.sin(a)*ay,b))ok=false}
        if(ok&&(ax+ay)>(best[0]+best[1]))best=[ax,ay]}
    routeCache1243[key]=best;return best}
  function keeperPos1243(b){
    const L=layout721(b),idx=Math.max(0,ALL_B.findIndex(v=>v.id===b.id));
    const amp=route1243(b,'keeper',L.keeper,84,36);
    const a=T*.42+idx*.9;
    const vx=-Math.sin(a)*amp[0];
    return{x:L.keeper[0]+Math.cos(a)*amp[0],
      y:L.keeper[1]+Math.sin(a)*amp[1],
      dir:vx>=0?1:-1,walking:Math.abs(vx)>14,phase:a*amp[0]/170,idx,amp}}
  function guestPos721(b){
    const idx=Math.max(0,ALL_B.findIndex(v=>v.id===b.id));
    const gb=layout721(b).guest;
    const amp=route1243(b,'guest',gb,150,54);
    const a=T*.30+idx*1.37;
    const vx=-Math.sin(a)*amp[0];
    return{x:gb[0]+Math.cos(a)*amp[0],y:gb[1]+Math.sin(a)*amp[1],
      dir:vx>=0?1:-1,walking:Math.abs(vx)>14,
      travel:(Math.cos(a)+1)/2,phase:a*amp[0]/170,idx,amp};
  }
  function solid721(px,py,b){
    const L=layout721(b||curB),z=L.z,geo=L.geo;
    if(px<54||px>z.w-54||py<260||py>1732)return true; /* v883 exact city bound */
    if(py>1600&&Math.abs(px-L.exit[0])<72){const g0=guestPos721(b||curB),k0=keeperPos1243(b||curB);return dist(px,py,k0.x,k0.y)<34||dist(px,py,g0.x,g0.y)<32} /* v861 exit corridor always open */
    if(py>1640)return true;
    if(geo){
      const u=px/1408,v=(py-PLATE_Y861)/PLATE_H861;
      for(const r of geo.solids){
        /* v1739 whole visible body solid like city interiors:
           footprint-only let hero stand on counters/furniture */
        if(u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)return true;
      }
    }else if(py<800)return true;
    const g=guestPos721(b||curB),k=keeperPos1243(b||curB);
    return dist(px,py,k.x,k.y)<34||dist(px,py,g.x,g.y)<32;
  }
  const cleanCache721=new Map();
  function cleanPiece721(name){
    if(cleanCache721.has(name))return cleanCache721.get(name);
    const p=P[name];if(!p||!plateReady(atlas))return null;
    /* v854 full-width wall/floor + hero-ring depth; v853 sixteen distinct tidy interiors: per-building counter/keeper/guest/wall/rug identity + footprint collision. v847 clean extraction: atlas islands are scene chunks with
       baked floor/characters/rings. Crop the object itself, drop
       the baked floor band and side characters, feather the edge
       so no white fringe or rectangular seam reaches the room. */
    const wall=name.includes('_wall')||name==='root_tree';
    const counter=name.includes('_counter');
    const rails=name==='iron_rails';
    const fx=wall?0:counter?.10:rails?.04:.14;
    const fy=wall?0:counter?.10:rails?.18:.04;
    const fw=wall?1:counter?.80:rails?.92:.72;
    const fh=wall?.66:counter?.72:rails?.62:.80;
    const sx=p[0]+p[2]*fx,sy=p[1]+p[3]*fy,sw=p[2]*fw,sh=p[3]*fh;
    const c=document.createElement('canvas');
    c.width=Math.round(sw);c.height=Math.round(sh);
    const g=c.getContext('2d');
    g.drawImage(atlas,sx,sy,sw,sh,0,0,c.width,c.height);
    g.globalCompositeOperation='destination-in';
    const grad=g.createRadialGradient(c.width/2,c.height/2,
      Math.min(c.width,c.height)*.34,c.width/2,c.height/2,
      Math.max(c.width,c.height)*.74);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.84,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);
    const out={canvas:c,ratio:sh/sw};
    cleanCache721.set(name,out);return out;}
  function piece721(name,cx,baseline,w,alpha,flip){
    const clean=cleanPiece721(name);if(!clean)return false;
    const h=w*clean.ratio;
    x.save();x.globalAlpha=alpha==null?1:alpha;
    if(flip){x.translate(cx*2,0);x.scale(-1,1)}
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(clean.canvas,cx-w/2,baseline-h,w,h);
    x.restore();return true;
  }
  /* v1174 living feature per building: own glow origin + particle
     kind, so every room breathes differently (oven/forge embers,
     herb sparkles, apiary gold motes, mine crystal glints...). */
  const LIVE1174={
    'grain-mill':[.18,.42,'255,214,140','dust'],'grain-bakery':[.50,.34,'255,150,60','ember'],
    'grain-granary':[.55,.30,'255,220,150','dust'],'grain-farmhouse':[.30,.38,'255,160,80','ember'],
    'grain-herbhouse':[.75,.45,'150,255,170','spark'],'grain-barn':[.50,.35,'255,215,150','dust'],
    'root-hunters':[.52,.40,'255,160,80','ember'],'root-sawmill':[.68,.42,'255,220,160','dust'],
    'root-carpenter':[.62,.30,'190,255,190','spark'],'root-apiary':[.30,.35,'255,205,80','spark'],
    'root-herbalist':[.50,.62,'170,255,220','spark'],'iron-smelter':[.25,.55,'255,130,50','ember'],
    'iron-mine':[.15,.75,'150,220,255','spark'],'iron-stonecutter':[.55,.45,'230,235,255','dust'],
    'iron-hall':[.62,.62,'255,170,90','ember'],'iron-cartwright':[.50,.40,'255,190,100','ember']};
  const backCache1174={};
  function backdrop1174(b,im){
    if(backCache1174[b.id])return backCache1174[b.id];
    const c=document.createElement('canvas');c.width=352;c.height=440;
    const g=c.getContext('2d');
    g.filter='blur(18px) brightness(.55) saturate(1.15)';
    g.drawImage(im,-40,-50,432,540);
    backCache1174[b.id]=c;return c;
  }
  function drawBack721(b,L){
    const z=L.z,im=roomPlate863(b),id=L.id;
    if(im){ /* v1243 backdrop covers the whole camera view (no
       dark edge bands) and the plate blits only the camera crop
       (FPS), exact pixels over it, nothing over the plate */
      const vb=typeof viewBox!=='undefined'&&viewBox?viewBox:
        {x0:0,y0:0,x1:z.w,y1:1760};
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
      x.drawImage(backdrop1174(b,im),vb.x0-8,vb.y0-8,
        vb.x1-vb.x0+16,vb.y1-vb.y0+16);
      const sx=Math.max(0,vb.x0),sy=Math.max(0,vb.y0);
      const sw=Math.min(z.w,vb.x1)-sx,sh=Math.min(1760,vb.y1)-sy;
      x.imageSmoothingQuality='high';
      if(sw>0&&sh>0)x.drawImage(im,sx/z.w*im.naturalWidth,
        sy/1760*im.naturalHeight,sw/z.w*im.naturalWidth,
        sh/1760*im.naturalHeight,sx,sy,sw,sh);
    }else{ /* plate still loading: own settlement floor/wall tones,
       never a black void */
      const gr=x.createLinearGradient(0,0,0,1760);
      gr.addColorStop(0,id.deep);gr.addColorStop(.55,id.floor);gr.addColorStop(1,id.deep);
      const vb2=typeof viewBox!=='undefined'&&viewBox?viewBox:
        {x0:0,y0:0,x1:z.w,y1:1760};
      x.fillStyle=gr;x.fillRect(vb2.x0,vb2.y0,vb2.x1-vb2.x0,vb2.y1-vb2.y0);
      x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=3;
      for(let yy=760;yy<1760;yy+=92){x.beginPath();x.moveTo(0,yy);x.lineTo(z.w,yy+40);x.stroke()}
    }
  }
  function drawLive1174(b){
    const lv=LIVE1174[b.id];if(!lv)return;
    const cx=lv[0]*1408,cy=lv[1]*1760,rgb=lv[2],kind=lv[3];
    const flick=.82+Math.sin(T*7+b.id.length)*.10+Math.sin(T*13.7)*.08;
    const gr=x.createRadialGradient(cx,cy,10,cx,cy,300*flick);
    gr.addColorStop(0,'rgba('+rgb+','+(kind==='ember'?.30:.20)+')');
    gr.addColorStop(1,'rgba('+rgb+',0)');
    x.save();x.globalCompositeOperation='lighter';x.fillStyle=gr;
    x.beginPath();x.arc(cx,cy,300*flick,0,7);x.fill();
    const n1243=(typeof perfScale!=='undefined'&&perfScale<.72)?6:14;for(let i=0;i<n1243;i++){ /* v1243 living glow adapts, FPS */
      const seed=(i*73+b.id.charCodeAt(2)*17)%97/97;
      const ph=(T*(kind==='ember'?.14:.07)+seed)%1;
      const px=cx+Math.sin(seed*40+T*(kind==='spark'?1.6:.7)+i)*120*(0.4+ph);
      const py=cy+60-ph*(kind==='ember'?300:220);
      const a=(1-ph)*.75;
      x.fillStyle='rgba('+rgb+','+a+')';
      x.beginPath();x.arc(px,py,kind==='dust'?2.4:3.2,0,7);x.fill();
    }
    x.restore();
  }

  function depthPiece861(b,r){
    const plate=roomPlate863(b);if(!plate)return false;
    /* v883 exact crop of the same plate at exact room coordinates:
       identical pixels, no canvas/radial-mask creation on entry */
    x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(plate,r[0]*plate.naturalWidth,r[1]*plate.naturalHeight,
      (r[2]-r[0])*plate.naturalWidth,(r[3]-r[1])*plate.naturalHeight,
      px861(r[0]),py861(r[1]),(r[2]-r[0])*1408,(r[3]-r[1])*1760);
    x.restore();return true;
  }
  let entered861='';
  function ensureOpen861(b){
    if(entered861===b.id)return;entered861=b.id;
    const L=layout721(b),g=guestPos721(b),kp0=keeperPos1243(b),ex=L.exit[0];
    for(const [px,py] of [[ex,1680],[ex-130,1660],[ex+130,1660],[ex-250,1620],[ex+250,1620],[704,1680],[480,1620],[928,1620],[704,1560]])
      if(!solid721(px,py,b)&&dist(px,py,kp0.x,kp0.y)>115&&dist(px,py,g.x,g.y)>115){hero.x=px;hero.y=py;return}
  } /* v890 spawn at own exit, never overlapping keeper/guest labels */
  const _drawInterior721=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||!b.settlement)return _drawInterior721();
    const L=layout721(b),z=L.z,id=L.id;ensureOpen861(b);
    drawBack721(b,L); /* v1243 no huge dark fill (FPS + edge bands) */
    const inY=y=>!viewBox||(y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(120))label(z.cx,120,b.icon+' '+b.npc+' — '+b.name,b.acc,24,true);
    const frames=b.frames||null,kRow=frames?(SETTLE_ROW[b.npc]||0):0,base=kRow*19;
    const kp=keeperPos1243(b);
    const keeperQ=(T*.22+ALL_B.findIndex(v=>v.id===b.id)*.37)%1;
    const keeperF=kp.walking?{idx:base+3+(Math.floor(Math.abs(kp.phase)*8)%8)}
      :keeperQ<.52?seqFrame([base+2,base+1],T*.55,0)
      :seqFrame([base+1,base],T*.40,0);
    const gp=guestPos721(b),guestBase=((kRow+5)%11)*19;
    const guestPhase=gp.phase;
    const guestF=gp.walking?{idx:guestBase+3+(Math.floor(guestPhase*8)%8)}:{idx:guestBase};
    const ents=[];
    ents.push({y:kp.y,f:()=>{ /* v1401 npc1401 settlement old 19x160 + unconditional label deleted; mature/early correct 4x3 cell, label only with body */
      const body=(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(kp.x,kp.y,b.id,'',kp.dir,kp.walking,kp.phase))||
        (window.__drawInteriorNpcEarly1400&&window.__drawInteriorNpcEarly1400(kp.x,kp.y,'settle:'+kRow,kp.dir,kp.walking,kp.phase));
      if(body)label(kp.x,kp.y-118,
        (near&&near.type==='keeper'?'✋ ':'')+b.npc,b.acc,18,true)}});
    ents.push({y:gp.y,f:()=>{
      const body=(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(gp.x,gp.y,'guest','',gp.dir,gp.walking,gp.phase))||
        (window.__drawInteriorNpcEarly1400&&window.__drawInteriorNpcEarly1400(gp.x,gp.y,'guest',gp.dir,gp.walking,gp.phase));
      const st=guestErrandState729(b);
      if(body)label(gp.x,gp.y-118,(st==='ready'?'✅ ':st==='active'?'📜 ':'')+
        guestOf721(b).name+' — '+guestOf721(b).role,b.acc,17,true)}});
    ents.push({y:hero.y,f:()=>{x.save();x.translate(hero.x,hero.y);x.scale(SCALE861/96,SCALE861/96);x.translate(-hero.x,-hero.y);drawHeroRing();drawHero(heroAlpha);x.restore()}}); /* v858 hero scale matches plate furniture */
    ents.push({y:compPos?compPos.y:hero.y+16,f:()=>{
      /* v883 companion/mount never stand on furniture/wall: if their
         follow target is solid, flip follow side; if both sides are
         solid, park them on the hero's open floor point */
      const dir0=hero.dir||1;
      const openSide=d=>!solid721(hero.x-d*64,hero.y+16,b)&&
        !solid721(hero.x+d*82,hero.y+22,b);
      if(!openSide(dir0)&&openSide(-dir0))hero.dir=-dir0;
      else if(!openSide(dir0)){
        if(typeof compPos!=='undefined'&&compPos){compPos.x=hero.x;compPos.y=hero.y+16}
        if(typeof mountPos!=='undefined'&&mountPos){mountPos.x=hero.x;mountPos.y=hero.y+22}
      }
      drawCompanion();hero.dir=dir0;
      if(typeof compPos!=='undefined'&&compPos&&solid721(compPos.x,compPos.y,b)){
        compPos.x=hero.x;compPos.y=hero.y+16}
      if(typeof mountPos!=='undefined'&&mountPos&&solid721(mountPos.x,mountPos.y,b)){
        mountPos.x=hero.x;mountPos.y=hero.y+22}
    }});
    /* v1739 remaining interiors have own SAM2.1 occluders;
       rectangular plate crops would double-draw furniture */
    if(L.geo&&!(window.__interiorsRemaining1739&&
        window.__interiorsRemaining1739.ids.includes(b.id)))
      for(const r of L.geo.solids)
        ents.push({y:py861(r[3]),f:()=>depthPiece861(b,r)});
    const lv1174=LIVE1174[b.id];
    if(lv1174)ents.push({y:lv1174[1]*1760+120,f:()=>drawLive1174(b)});
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    const pulse=5+Math.sin(T*5)*3;
    x.save();x.strokeStyle=near&&near.type==='exit'?'#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=5;x.shadowColor=b.acc;x.shadowBlur=18;
    x.beginPath();x.ellipse(L.exit[0],1668,76+pulse,23+pulse*.3,0,0,7);x.stroke();
    x.restore();
    if(inY(1612))label(L.exit[0],1612,'⬇️ خروج',b.acc,20,true);
  };
  const _solid721=solidAt;
  solidAt=function(px,py){
    if(scene!=='in')entered861=''; /* v871 spawn relocation every entry, not only first */
    if(scene==='in'&&curB&&curB.settlement)return solid721(px,py,curB);
    return _solid721(px,py);
  };
  const _findNear721=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&curB.settlement&&!entranceAnim){
      const L=layout721(curB),g=guestPos721(curB),kp=keeperPos1243(curB);
      if((hero.y>1580&&Math.abs(hero.x-L.exit[0])<240)||dist(hero.x,hero.y,L.exit[0],1660)<210) /* v1174 south keeper/guest talk wins over exit (was exit anywhere y>1500); exit still wins at its own door */
        return{type:'exit',tx:L.exit[0],ty:1628,label:'⬇️ خروج از '+curB.name};
      const dk=dist(hero.x,hero.y,kp.x,kp.y+92);
      const dg=dist(hero.x,hero.y,g.x,g.y);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dk<230&&dk<=dg)return{type:'keeper',tx:kp.x,ty:kp.y+92,
        label:'✋ صحبت با '+curB.npc};
      if(dg<230)return{type:'guest721',tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guestOf721(curB).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      const far=dk<=dg&&dk<=de?{type:'keeper',tx:kp.x,ty:kp.y+92,
          label:'🚶 رفتن پیش '+curB.npc}
        :dg<=de?{type:'guest721',tx:g.x,ty:g.y+56,
          label:'🚶 رفتن پیش '+guestOf721(curB).name}
        :{type:'exit',tx:L.exit[0],ty:1628,label:'🚶 رفتن به خروج '+curB.name};
      far.far=true;return far;
    }
    return _findNear721();
  };
  const _interiorPhoto721=interiorPhoto;
  interiorPhoto=function(b){
    if(b&&b.settlement)return roomImg1174(b); /* v1174 entrance warm loads the OWN plate (was shared atlas, so first entry was a dark void) */
    return _interiorPhoto721(b);
  };
  const _drawMini721=drawMini;
  drawMini=function(){
    _drawMini721();
    if(scene!=='in'||!curB||!curB.settlement)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),L=layout721(curB),z=L.z,g=guestPos721(curB),kp=keeperPos1243(curB);
    const X=v=>14+v/z.w*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle=curB.acc;m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    if(L.geo)for(const r of L.geo.solids)m.fillRect(X(px861(r[0])),Y(py861(r[1])),
      X(px861(r[2]))-X(px861(r[0])),Math.max(4,Y(py861(r[3]))-Y(py861(r[1]))));
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);m.fillStyle=c;m.fillText(t,px,py)};
    tag(X(kp.x),Y(kp.y)-14,curB.npc,'#ffe9a8');
    tag(X(g.x),Y(g.y)-16,guestOf721(curB).name,'#e6d7ff');
    m.fillStyle='rgba(122,255,168,.9)';
    m.fillRect(X(L.exit[0]-90),Y(1628),X(L.exit[0]+90)-X(L.exit[0]-90),10);
    tag(X(L.exit[0]),Y(1660)-16,'خروج','#9fe8ff');
    m.fillStyle='#ff3b30';m.beginPath();
    m.arc(X(hero.x),Y(hero.y),7,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke();
    m.restore();
  };
  window.__settlementInteriors721={applied:true,living1174:Object.keys(LIVE1174).length,ownPlateWarm1174:true,pacedPreload1174:true,backdrop1174:true,cleanExtraction847:true,distinct16v853:true,trulyDistinct16v856:true,rootFix858:true,aspectPreserved858:true,preload858:true,sharedFallbackDeleted858:true,geometry861:true,fullRoomGeometry883:true,directDepth883:true,animalOpenFloor883:true,fastExit883:true,cityMethod863:true,ownPlate863:true,gradientCoverDeleted863:true,plateY861:PLATE_Y861,scale861:SCALE861,geo16:GEO16,floor861:FLOOR861,room16:Object.keys(ROOM16).length,fullWallFloor854:true,heroRingDepth854:true,perBuildingCounterKeeperGuest:true,buildings:16,pieces:Object.keys(P).length,
    identities:['grainfield','rootwood','ironhollow'],flatPhotosDeleted:true,
    richCityV291Applied:false,layout:layout721,solid:solid721,guestPos:guestPos721,keeperPos:keeperPos1243,aliveRoutes1243:true,ownPlateFirstFrame1243:true,edgeBackdrop1243:true};
})();
