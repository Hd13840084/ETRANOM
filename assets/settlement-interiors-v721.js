/* v861 measured interior geometry: plate at y352..1760, per-building furniture footprints/depth crops, keeper/guest on open floor, scale 152. v856 sixteen truly distinct settlement room plates (own architecture/feature/floor per building); v854 full-width wall/floor + hero-ring depth; v853 sixteen distinct tidy interiors: per-building counter/keeper/guest/wall/rug identity + footprint collision. v847 clean extraction of the 16 v721 interiors + v745-v752 approved identity.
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
  const PLATE_Y861=352,PLATE_H861=1408,SCALE861=152;
  const GEO16={
    'grain-mill':{keeper:[.58,.60],guest:[.74,.80],solids:[[.02,.38,.34,.62],[.30,.18,.55,.45],[0,.62,.18,.92],[.62,.34,.76,.52]]},
    'grain-bakery':{keeper:[.52,.56],guest:[.68,.78],solids:[[.34,.12,.66,.42],[.70,.20,.98,.55],[.02,.38,.34,.66],[0,.66,.16,.90]]},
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
    'iron-hall':{keeper:[.72,.76],guest:[.30,.94],exitU:.72,solids:[[.08,.24,.38,.68],[.62,.30,.92,.66],[.20,.62,.62,.88]]},
    'iron-cartwright':{keeper:[.54,.62],guest:[.36,.92],exitU:.68,solids:[[.16,.52,.52,.78],[.58,.36,.96,.76],[.44,.74,.64,.94],[0,.78,.28,1],[.76,.76,1,.98]]}};
  const FLOOR861=[[.03,.58],[.18,.42],[.42,.34],[.70,.34],[.90,.44],[.98,.60],[.98,.95],[.84,1],[.16,1],[.02,.95]];
  const px861=u=>u*1408,py861=v=>PLATE_Y861+v*PLATE_H861;
  function inPoly861(u,v,poly){let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
      if(((yi>v)!==(yj>v))&&(u<(xj-xi)*(v-yi)/(yj-yi)+xi))inside=!inside}
    return inside}
  const sheetCache856={};
  function roomPlate856(b){
    const r=ROOM16[b.id];if(!r)return null;
    if(!sheetCache856[r[0]]){ /* lazy own sheet only, base64 plate */
      const img=new Image();sheetCache856[r[0]]=img;
      const sc=document.createElement('script');
      sc.src='assets/interiors16-v856-'+r[0]+'.js?v=858';sc.onerror=()=>{delete sheetCache856[r[0]]};
      sc.onload=()=>{if(window.__int856&&window.__int856[r[0]])img.src=window.__int856[r[0]]};
      document.head.appendChild(sc);
    }
    const img=sheetCache856[r[0]];
    return plateReady(img)?{img,cell:r[1]}:null;
  }
  const layoutCache721={};
  /* v858 preload every own sheet before entry; never show shared fallback */
  setTimeout(()=>{for(const id in ROOM16)roomPlate856({id})},350);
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
  function guestPos721(b){
    const z=indoorSize(),idx=Math.max(0,ALL_B.findIndex(v=>v.id===b.id));
    const cyc=(T*.085+idx*.19)%1;
    const travel=cyc<.4?ease(cyc/.4):cyc<.58?1:1-ease((cyc-.58)/.42);
    const gb=layout721(b).guest;return{x:gb[0]+(travel-.5)*110,y:gb[1],
      dir:cyc<.5?1:-1,walking:cyc<.4||cyc>=.58,travel,idx};
  }
  function solid721(px,py,b){
    const L=layout721(b||curB),z=L.z,geo=L.geo;
    if(px<54||px>z.w-54||py<PLATE_Y861+300||py>1732)return true;
    if(py>1600&&Math.abs(px-L.exit[0])<72){const g0=guestPos721(b||curB);return dist(px,py,L.keeper[0],L.keeper[1])<34||dist(px,py,g0.x,g0.y)<32} /* v861 exit corridor always open */
    if(py>1640)return true;
    if(geo){
      const u=px/1408,v=(py-PLATE_Y861)/PLATE_H861;
      if(!inPoly861(u,v,FLOOR861)&&py<=1640)return true;
      for(const r of geo.solids){
        const fy=r[3]-(r[3]-r[1])*.42;
        if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true;
      }
    }else if(py<800)return true;
    const g=guestPos721(b||curB);
    return dist(px,py,L.keeper[0],L.keeper[1])<34||dist(px,py,g.x,g.y)<32;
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
  let backKey='',backCanvas=null;
  function drawBack721(b,L){
    const z=L.z,id=L.id;
    const readyKey=b.id+'|'+(roomPlate856(b)?'plate856':plateReady(atlas)?'ready':'wait');
    if(backKey!==readyKey||!backCanvas){
      backCanvas=backCanvas||document.createElement('canvas');
      backCanvas.width=z.w;backCanvas.height=1760;backKey=readyKey;
      const g=backCanvas.getContext('2d'),old=x;
      const plate856=roomPlate856(b);
      if(plate856){ /* v856 own full room plate, stretched to walkable room */
        const cw=plate856.img.naturalWidth/2,ch=plate856.img.naturalHeight/2;
        g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
        g.fillStyle=L.id.deep;g.fillRect(0,0,z.w,1760);g.drawImage(plate856.img,(plate856.cell%2)*cw,Math.floor(plate856.cell/2)*ch,cw,ch,0,PLATE_Y861,z.w,PLATE_H861); /* v861 square plate never stretched, bottom aligns room */
      }
      /* Draw the static room once into its own canvas by temporarily
         pointing the shared context helpers at it. */
      x=g;
      const grd=g.createLinearGradient(0,0,0,1760);
      grd.addColorStop(0,id.deep);grd.addColorStop(.36,id.floor);
      grd.addColorStop(1,id.deep);g.fillStyle=grd;g.fillRect(0,0,z.w,1760);
      if(false){ /* v858 shared fallback deleted; own plate or identity loading only */
        /* v842 tidy floor: plain warm floor, no repeated floor-piece
           tiling with baked counters/circles; wall spans full width
           with a centre piece so no empty gap remains. */
        /* v847 one clean back-wall piece, never three overlapping
           scene chunks (the messy shared look Eron reported) */
        piece721(b.settlement==='rootwood'?'root_tree':L.wallPiece,
          z.cx,660,z.w+80,1,false); /* v854 wall spans whole room, no side void */
        g.save();g.strokeStyle='rgba(40,22,10,.20)';g.lineWidth=4;
        for(let py=760;py<1760;py+=118){g.beginPath();g.moveTo(0,py);g.bezierCurveTo(z.w*.3,py-14,z.w*.7,py+14,z.w,py);g.stroke()}
        for(let px=120;px<z.w;px+=176){g.beginPath();g.moveTo(px,660);g.lineTo(px+(px-z.cx)*.18,1760);g.stroke()}
        g.restore();
        
      }else{
        g.fillStyle=id.deep;g.fillRect(0,0,z.w,610);
        g.strokeStyle='rgba(255,225,170,.16)';g.lineWidth=5;
        for(let py=700;py<1760;py+=130){g.beginPath();g.moveTo(0,py);
          g.bezierCurveTo(z.w*.3,py-18,z.w*.7,py+18,z.w,py);g.stroke()}
      }
      const glow=g.createRadialGradient(z.cx,760,80,z.cx,760,760);
      glow.addColorStop(0,id.glow);glow.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=glow;g.fillRect(0,0,z.w,1760);
      x=old;
    }
    x.drawImage(backCanvas,0,0);
  }

  const depthCache861=new Map();
  function depthPiece861(b,r){
    const plate=roomPlate856(b);if(!plate)return false;
    const key=b.id+'|'+r.join(',');
    let cv=depthCache861.get(key);
    if(!cv){
      const cw=plate.img.naturalWidth/2,ch=plate.img.naturalHeight/2;
      const sx=(plate.cell%2)*cw+r[0]*cw,sy=Math.floor(plate.cell/2)*ch+r[1]*ch;
      const sw=(r[2]-r[0])*cw,sh=(r[3]-r[1])*ch;
      cv=document.createElement('canvas');
      cv.width=Math.max(2,Math.round(sw));cv.height=Math.max(2,Math.round(sh));
      const g=cv.getContext('2d');
      g.drawImage(plate.img,sx,sy,sw,sh,0,0,cv.width,cv.height);
      g.globalCompositeOperation='destination-in';
      const grad=g.createRadialGradient(cv.width/2,cv.height/2,
        Math.min(cv.width,cv.height)*.30,cv.width/2,cv.height/2,
        Math.max(cv.width,cv.height)*.72);
      grad.addColorStop(0,'rgba(0,0,0,1)');
      grad.addColorStop(.86,'rgba(0,0,0,1)');
      grad.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=grad;g.fillRect(0,0,cv.width,cv.height);
      depthCache861.set(key,cv);
    }
    const dx=px861(r[0]),dy=py861(r[1]),dw=(r[2]-r[0])*1408,dh=(r[3]-r[1])*PLATE_H861;
    x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(cv,dx,dy,dw,dh);x.restore();return true;
  }
  let entered861='';
  function ensureOpen861(b){
    if(entered861===b.id)return;entered861=b.id;
    if(!solid721(hero.x,hero.y,b))return;
    for(const [px,py] of [[layout721(b).exit[0],1680],[704,1680],[704,1640],[620,1640],[788,1640],[704,1560],[480,1500],[928,1500],[480,1640],[928,1640]])
      if(!solid721(px,py,b)){hero.x=px;hero.y=py;return}
  }
  const _drawInterior721=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||!b.settlement)return _drawInterior721();
    const L=layout721(b),z=L.z,id=L.id;ensureOpen861(b);
    x.fillStyle='#120d18';x.fillRect(-520,-520,2448,2800);
    drawBack721(b,L);
    const inY=y=>!viewBox||(y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(150))label(z.cx,150,b.icon+' '+b.npc+' — '+b.name,b.acc,24,true);
    const frames=b.frames||null,kRow=frames?(SETTLE_ROW[b.npc]||0):0,base=kRow*19;
    const keeperQ=(T*.22+ALL_B.findIndex(v=>v.id===b.id)*.37)%1;
    const keeperF=keeperQ<.52?seqFrame([base+2,base+1],T*.55,0)
      :seqFrame([base+1,base],T*.40,0);
    const gp=guestPos721(b),guestBase=((kRow+5)%11)*19;
    const guestPhase=gp.travel*110/170;
    const guestF=gp.walking?{idx:guestBase+3+(Math.floor(guestPhase*8)%8)}:{idx:guestBase};
    const ents=[];
    const plate856=!!roomPlate856(b);
    if(!plate856)for(const p of L.props)ents.push({y:p.y,f:()=>piece721(p.piece,p.x,p.y,p.w,1,p.x>z.cx)});
    ents.push({y:L.keeper[1],f:()=>{
      drawFrame(settlementNpcAnim,keeperF.idx,L.keeper[0],L.keeper[1],SCALE861,1,1,0,
        Math.sin(T*.45)*.004,{cols:19,cell:160,sway:Math.sin(T*.55)*.7});
      label(L.keeper[0],L.keeper[1]-164,
        (near&&near.type==='keeper'?'✋ ':'')+b.npc,b.acc,18,true)}});
    if(!plate856)ents.push({y:L.rug.y,f:()=>piece721(id.rug,L.rug.x,L.rug.y,L.rug.w,.92,false)});
    if(!plate856)ents.push({y:L.counter.y,f:()=>piece721(id.counter,L.counter.x,L.counter.y,L.counter.w,1,false)});
    ents.push({y:gp.y,f:()=>{
      drawFrame(npcGrounded,guestF.idx,gp.x,gp.y,SCALE861,gp.dir,1,0,
        gp.walking?.012*gp.dir:0,{cols:19,cell:160,phase:guestPhase,
          moving:gp.walking,sway:gp.walking?Math.sin(guestPhase*Math.PI*2)*gp.dir:0});
      const st=guestErrandState729(b);
      label(gp.x,gp.y-164,(st==='ready'?'✅ ':st==='active'?'📜 ':'')+
        guestOf721(b).name+' — '+guestOf721(b).role,b.acc,17,true)}});
    ents.push({y:hero.y,f:()=>{x.save();x.translate(hero.x,hero.y);x.scale(SCALE861/148,SCALE861/148);x.translate(-hero.x,-hero.y);drawHeroRing();drawHero(heroAlpha);x.restore()}}); /* v858 hero scale matches plate furniture */
    ents.push({y:compPos?compPos.y:hero.y+16,f:drawCompanion});
    if(plate856&&L.geo)for(const r of L.geo.solids)
      ents.push({y:py861(r[3]),f:()=>depthPiece861(b,r)});
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>e.f());
    const pulse=5+Math.sin(T*5)*3;
    x.save();x.strokeStyle=near&&near.type==='exit'?'#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=5;x.shadowColor=b.acc;x.shadowBlur=18;
    x.beginPath();x.ellipse(L.exit[0],1668,76+pulse,23+pulse*.3,0,0,7);x.stroke();
    x.restore();
    if(inY(1612))label(L.exit[0],1612,'⬇️ خروج',b.acc,20,true);
  };
  const _solid721=solidAt;
  solidAt=function(px,py){
    if(scene==='in'&&curB&&curB.settlement)return solid721(px,py,curB);
    return _solid721(px,py);
  };
  const _findNear721=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&curB.settlement&&!entranceAnim){
      const L=layout721(curB),g=guestPos721(curB);
      if(hero.y>1580||dist(hero.x,hero.y,L.exit[0],1660)<210)
        return{type:'exit',tx:L.exit[0],ty:1628,label:'⬇️ خروج از '+curB.name};
      const dk=dist(hero.x,hero.y,L.keeper[0],L.keeper[1]+92);
      const dg=dist(hero.x,hero.y,g.x,g.y);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dk<230&&dk<=dg)return{type:'keeper',tx:L.keeper[0],ty:L.keeper[1]+92,
        label:'✋ صحبت با '+curB.npc};
      if(dg<230)return{type:'guest721',tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guestOf721(curB).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      const far=dk<=dg&&dk<=de?{type:'keeper',tx:L.keeper[0],ty:L.keeper[1]+92,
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
    if(b&&b.settlement)return atlas; /* flat settlement photo never loads */
    return _interiorPhoto721(b);
  };
  const _drawMini721=drawMini;
  drawMini=function(){
    _drawMini721();
    if(scene!=='in'||!curB||!curB.settlement)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),L=layout721(curB),z=L.z,g=guestPos721(curB);
    const X=v=>14+v/z.w*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle=curB.acc;m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    if(L.geo)for(const r of L.geo.solids)m.fillRect(X(px861(r[0])),Y(py861(r[1])),
      X(px861(r[2]))-X(px861(r[0])),Math.max(4,Y(py861(r[3]))-Y(py861(r[1]))));
    if(!roomPlate856(curB))for(const p of L.props){m.beginPath();m.arc(X(p.x),Y(p.y),5,0,7);m.fill()}
    m.fillStyle='rgba(122,90,50,.95)';
    if(!roomPlate856(curB))m.fillRect(X(L.counter.left),Y(L.counter.top),
      X(L.counter.right)-X(L.counter.left),Math.max(7,Y(L.counter.bottom)-Y(L.counter.top)));
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);m.fillStyle=c;m.fillText(t,px,py)};
    if(!roomPlate856(curB))tag(X(z.cx),Y(982)+5,'پیشخوان','#ffd75e');
    tag(X(L.keeper[0]),Y(L.keeper[1])-14,curB.npc,'#ffe9a8');
    tag(X(g.x),Y(g.y)-16,guestOf721(curB).name,'#e6d7ff');
    m.fillStyle='rgba(122,255,168,.9)';
    m.fillRect(X(L.exit[0]-90),Y(1628),X(L.exit[0]+90)-X(L.exit[0]-90),10);
    tag(X(L.exit[0]),Y(1660)-16,'خروج','#9fe8ff');
    m.fillStyle='#ff3b30';m.beginPath();
    m.arc(X(hero.x),Y(hero.y),7,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke();
    m.restore();
  };
  window.__settlementInteriors721={applied:true,cleanExtraction847:true,distinct16v853:true,trulyDistinct16v856:true,rootFix858:true,aspectPreserved858:true,preload858:true,sharedFallbackDeleted858:true,geometry861:true,plateY861:PLATE_Y861,scale861:SCALE861,geo16:GEO16,floor861:FLOOR861,room16:Object.keys(ROOM16).length,fullWallFloor854:true,heroRingDepth854:true,perBuildingCounterKeeperGuest:true,buildings:16,pieces:Object.keys(P).length,
    identities:['grainfield','rootwood','ironhollow'],flatPhotosDeleted:true,
    richCityV291Applied:false,layout:layout721,solid:solid721,guestPos:guestPos721};
})();
