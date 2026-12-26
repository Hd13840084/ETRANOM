/* v862 Ash City interiors measured geometry, same root as v861.
   Root fault (live v860): the whole interior photo was drawn flat
   under duplicate soft-masked pieces of the SAME photo, collision
   was generic ellipses, keeper/guest stood at generic indoorSize
   spots, so hero walked on walls/tables/shelves/beds and keeper/
   guest were labels on furniture. Fix: each building's own plate
   (1056x1320, exact room ratio 1408x1760, never stretched) drawn
   once; GEO11 measured furniture rectangles of THIS plate drive
   collision (lower footprint), depth (front strip of the actual
   plate redrawn at exact coordinates, sorted by baseline) and
   minimap. Keeper/guest stand on measured open floor per building,
   scale 152 like settlement interiors, labels above heads, exit
   corridor always open, spawn relocated off furniture. All eleven
   plates preload before entry; no duplicate pieces, no generic
   props, no extra button. Rich-city v291 NOT applied. No new SQL. */
(function(){
  const SCALE862=152;
  /* plate-normalized [u,v]; solids [u0,v0,u1,v1] visible furniture */
  const GEO11={
    guild:{keeper:[.50,.34],guest:[.50,.74],solids:[[.16,.10,.84,.27],[.04,.30,.30,.72],[.70,.30,.96,.72],[.04,.78,.34,.96],[.66,.78,.96,.96]]},
    pvp:{keeper:[.50,.32],guest:[.40,.80],solids:[[.28,.06,.72,.24],[.02,.24,.24,.76],[.76,.24,.98,.76],[.04,.80,.36,.94],[.64,.80,.96,.94]]},
    stable:{keeper:[.50,.48],guest:[.50,.82],solids:[[.34,.02,.66,.15],[0,.18,.35,.86],[.65,.18,1,.86]]},
    smith:{keeper:[.38,.60],guest:[.52,.84],solids:[[.30,.03,.58,.30],[0,.30,.27,.78],[.66,.34,.98,.72],[.66,.78,.92,.96]]},
    inn:{keeper:[.50,.80],guest:[.36,.68],solids:[[0,.02,1,.23],[.04,.28,.44,.56],[.58,.34,.97,.74],[.06,.76,.30,.94],[.72,.80,.96,.95]]},
    alch:{keeper:[.52,.64],guest:[.36,.82],solids:[[0,.02,.29,.44],[.71,.02,1,.62],[.37,.23,.62,.44],[.07,.21,.33,.37],[.02,.58,.24,.84]]},
    clinic:{keeper:[.50,.70],guest:[.38,.84],solids:[[0,.07,.42,.38],[.48,.03,.97,.24],[.62,.30,.93,.68],[0,.48,.29,.66],[.33,.50,.53,.65],[.54,.64,.66,.82]]}, /* v871 clinic plant pot solid */
    ench:{keeper:[.50,.34],guest:[.40,.80],solids:[[.27,.09,.73,.28],[0,.04,.25,.56],[.75,.04,1,.56],[.05,.62,.29,.83],[.71,.62,.95,.83]]},
    temple:{keeper:[.50,.40],guest:[.40,.80],solids:[[.33,.03,.67,.30],[0,.24,.29,.86],[.71,.24,1,.86]]},
    guard:{keeper:[.50,.72],guest:[.36,.84],solids:[[0,.04,.33,.48],[.65,.15,.98,.44],[.35,.43,.65,.62],[.70,.62,.98,.86],[0,.78,.29,.96]]},
    market:{keeper:[.50,.84] /* v1367 ren-frame1367 live v1366 Ren top clipped: keeper south in frame, label margin below */,guest:[.46,.90] /* v1382 darya1382 live v1381 on arch/door edge: centre-south open floor */ /* v1380 darya1380 live v1379 guest on crate edge: east/south onto open floor */ /* v1368 darya-frame1368 live v1367 Darya label top-left covering FPS: guest east/south, label centred below HUD */ /* v1363 darya-frame1363 live v1362 Darya half-cut no label: guest north/east in frame, label above head inside view */ /* v1362 darya-frame1362 */ /* v1332 Darya grounded1332: guest feet on open floor south of crates, never floating on crates */,solids:[[.02,.13,.34,.42],[.66,.13,.98,.42],[.02,.48,.36,.80],[.64,.48,.98,.80],[.36,.50,.64,.76] /* v1363 barrel1363 live v1362 ring/feet overlap barrel+crate edge: side crate/barrel footprint to .80 and centre widened .36-.64, aisle floor clear */ /* v1362 crate1362 live v1361 hero south edge on fruit crate after reload: visual crate front extends to .76, footprint beyond old .71 south edge */]}};
  const px862=u=>u*1408,py862=v=>v*1760;
  const layoutCache862={};
  /* v1397 interiors section (approved 2026-12-26 13:54): separate
     living entities per building from the approved building-kit
     atlas, depth-sorted with hero/NPCs, exact ellipse collision,
     warm lantern glow. Never whole design image over the room,
     no English captions. Positions on open floor edges, clear of
     keeper/guest/exit corridor. [sprite,x,y,width,rx,ry] */
  const PROPS1397={
    market:[['crates',196,1510,72,36,17],['barrel',1212,1510,62,30,15],['lantern',196,1240,34,15,10],['planter',1212,1240,76,38,17]],
    inn:[['bench',220,1510,92,46,15],['lantern',1188,1510,34,15,10],['planter',196,1240,76,38,17],['barrel',1212,1240,62,30,15]],
    smith:[['barrel',196,1510,62,30,15],['crates',1212,1510,72,36,17],['lantern',196,1240,34,15,10],['sign',1212,1240,58,15,10]],
    guild:[['sign',196,1510,58,15,10],['bench',1188,1510,92,46,15],['lantern',196,1240,34,15,10],['lantern',1212,1240,34,15,10]],
    pvp:[['fence',220,1510,96,48,15],['fence',1188,1510,96,48,15],['lantern',196,1240,34,15,10],['barrel',1212,1240,62,30,15]],
    stable:[['barrel',196,1510,62,30,15],['crates',1212,1510,72,36,17],['planter',196,1240,76,38,17],['fence',1188,1240,96,48,15]],
    alch:[['planter',196,1510,76,38,17],['barrel',1212,1510,62,30,15],['lantern',196,1240,34,15,10],['crates',1212,1240,72,36,17]],
    clinic:[['planter',196,1510,76,38,17],['bench',1188,1510,92,46,15],['lantern',196,1240,34,15,10],['planter',1212,1240,76,38,17]],
    ench:[['lantern',196,1510,34,15,10],['lantern',1212,1510,34,15,10],['sign',196,1240,58,15,10],['planter',1212,1240,76,38,17]],
    temple:[['lantern',196,1510,34,15,10],['lantern',1212,1510,34,15,10],['planter',196,1240,76,38,17],['planter',1212,1240,76,38,17]],
    guard:[['fence',220,1510,96,48,15],['barrel',1212,1510,62,30,15],['lantern',196,1240,34,15,10],['sign',1212,1240,58,15,10]]};
  const SPR1397={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]};
  const atlas1397=new Image();atlas1397.src='assets/world-kit-v1392.webp?v=1392' /* v1398 fps1398 same atlas URL as world-ash, one download not two */;
  let glow1397=null;
  function drawProp1397(pr){
    if(!atlas1397.complete||!atlas1397.naturalWidth)return;
    const sp=SPR1397[pr[0]];if(!sp)return;
    const w=pr[3],h=w*sp[3]/sp[2];
    x.fillStyle='rgba(0,0,0,.28)';x.beginPath();
    x.ellipse(pr[1],pr[2]+3,w*.36,8,0,0,7);x.fill();
    x.save();x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(atlas1397,sp[0]+3,sp[1]+3,sp[2]-6,sp[3]-6,pr[1]-w/2,pr[2]-h,w,h);
    x.restore();
    if(pr[0]==='lantern'){
      if(!glow1397){glow1397=document.createElement('canvas');
        glow1397.width=glow1397.height=128;
        const g=glow1397.getContext('2d');
        const gr=g.createRadialGradient(64,64,4,64,64,64);
        gr.addColorStop(0,'rgba(255,205,110,1)');
        gr.addColorStop(1,'rgba(255,205,110,0)');
        g.fillStyle=gr;g.fillRect(0,0,128,128)}
      x.save();x.globalCompositeOperation='lighter';
      x.globalAlpha=.16+.06*Math.sin(T*11+pr[1]);
      x.drawImage(glow1397,pr[1]-74,pr[2]-86-74,148,148);x.restore()}}
  window.__interiorProps1397=PROPS1397;
  const scale862=b=>b&&b.id==='clinic'?140:SCALE862; /* v871 clinic scale matches furniture */
  function layout862(b){
    if(layoutCache862[b.id])return layoutCache862[b.id];
    const g=GEO11[b.id],z=indoorSize();
    const L={g,z,keeper:[px862(g.keeper[0]),py862(g.keeper[1])],
      guest:[px862(g.guest[0]),py862(g.guest[1])],exit:[z.cx,1668]};
    layoutCache862[b.id]=L;return L;
  }
  /* preload all eleven own plates before entry, never a fallback */
  /* v1286 live market vanished ~8s + FPS1-4 root: all 11 interior plates (3MB+) decoded at once at 8s, stalling/evicting the live scene. Only the entered/approached building warms (warmNear), temple included. */
  function guestPos862(b){
    const L=layout862(b),idx=Math.max(0,B.indexOf(b));
    const cyc=(T*.16+idx*.19)%1; /* v1377 guest ~44px/s, not 23px/s slide */
    const travel=cyc<.4?ease(cyc/.4):cyc<.58?1:1-ease((cyc-.58)/.42);
    return{x:L.guest[0]+(travel-.5)*48, /* v1382 route short, stays centre open floor */ /* v1380 guest route shortened, stays off crate and clear of keeper */y:L.guest[1]+Math.sin(travel*Math.PI)*(10+idx*2), /* v1377 guest arc distinct per building */
      dir:cyc<.5?1:-1,walking:cyc<.4||cyc>=.58,travel,idx,phase:(travel*110)/132};
  }
  function solid862(px,py,b){
    const L=layout862(b||curB),z=L.z;
    if(px<54||px>z.w-54||py<260||py>1732)return true;
    if(py>1600&&Math.abs(px-L.exit[0])<46){ /* v1400 collision1400 live v1399 ring overlapped wooden door edge inside arch: corridor 72->46 so footprint probes keep ring inside opening, pillars solid below */
      const g0=guestPos862(b||curB);
      return dist(px,py,L.keeper[0],L.keeper[1])<52 /* v1397 NPC collision = body+feet, was 92 invisible wall */ /* v1346 head overlap1346: keeper radius92, hero head never behind Ren sprite */ /* v1343 keeper collision1343 */||
        dist(px,py,g0.x,g0.y)<46 /* v1398 collision1398 guest body+feet like keeper, was 84 invisible wall */}
    if(py>1510&&Math.abs(px-L.exit[0])<96) /* v1396 collision1396 exit-lane bypass began at y1410 inside side crate/planter fronts+margin, ring entered furniture; lane opens south of every front */ /* v1392 collision1392 live v1389 ring/coat/rifle overlapped planter/crate/wall, hero stood on low wall: exit-lane bypass began inside centre-stall front (1338) so hero walked onto the stall; lane now starts south of every furniture front, ring margin kept */ /* v1362 crate1362 exit lane starts south of visual crate front, solids block crate top */{const g1=guestPos862(b||curB);return dist(px,py,L.keeper[0],L.keeper[1])<52 /* v1397 NPC collision = body+feet, was 92 invisible wall */ /* v1346 head overlap1346: keeper radius92, hero head never behind Ren sprite */ /* v1343 keeper collision1343 */||dist(px,py,g1.x,g1.y)<46 /* v1346 guest collision1346 */} /* v1332 exit north lane open: ArrowUp from exit always displaces/stride, furniture solids never block corridor */
    if(py>1640)return true;
    if(py>1580&&(Math.abs(px-(L.exit[0]-82))<34||Math.abs(px-(L.exit[0]+82))<34))return true; /* v1400 gate pillars exact solid, centre lane open */
    const u=px/1408,v=py/1760;
    for(const r of L.g.solids){
      const fy=r[1]; /* v1361 stall1361 live v1360 hero torso on fruit bowls legs over crate: top 22% of stall rect was walkable/savable, whole visible furniture rect solid now, path south of stall stays open */
      if(u>r[0]-.055&&u<r[2]+.055&&v>fy-.01&&v<r[3]+.055) /* v1367 crate-push1367 live v1366 ring overlaps crate corner: margin .04->.055 */return true; /* v1365 crate-margin1365 live v1364 ring overlaps crate edge: furniture solid expanded by ring radius, feet+ring stay on open floor, exit lane exception above kept */
    }
    for(const pr of PROPS1397[(b||curB).id]||[]){
      const ex=(px-pr[1])/(pr[4]+16),ey=(py-pr[2])/(pr[5]+12);
      if(ex*ex+ey*ey<1)return true} /* v1397 exact ellipse = visible prop body + feet */
    const g=guestPos862(b||curB);
    return dist(px,py,L.keeper[0],L.keeper[1])<52 /* v1397 NPC collision = body+feet, was 92 invisible wall */ /* v1346 head overlap1346: keeper radius92, hero head never behind Ren sprite */ /* v1343 keeper collision1343 */||
      dist(px,py,g.x,g.y)<46 /* v1398 collision1398 guest body+feet like keeper, was 84 invisible wall */;
  }
  let backKey862='',backCanvas862=null;
  function drawBack862(b,L){
    const z=L.z,im=interiorPhoto(b);
    const key=b.id+'|'+(plateReady(im)?(im.currentSrc||im.src||'ready'):'wait'); /* v1396 interior1396 live v1395 giant dark panel/purple strands first frame+reload: reused backdrop canvas kept the previous building extended mirrored layer because only the key changed; ext layer is invalidated with the plate below */
    if(backKey862!==key||!backCanvas862){
      backCanvas862=backCanvas862||document.createElement('canvas');
      backCanvas862.width=z.w;backCanvas862.height=1760;
      backCanvas862.__ext1386=null;backCanvas862.__pad1386=0;
      backKey862=key;
      const g=backCanvas862.getContext('2d');
      g.fillStyle='#1c1410';g.fillRect(0,0,z.w,1760);
      if(plateReady(im)){ /* own plate exact ratio, drawn once */
        g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
        g.drawImage(im,0,0,z.w,1760);
      }
    }
    /* v1243 camera crop only + backdrop margins: no full-room
       blit, no dark edge bands, FPS */
    const vb=typeof viewBox!=='undefined'&&viewBox?viewBox:
      {x0:0,y0:0,x1:z.w,y1:1760};
    /* v1381 fps1381 live v1380 FPS 60-74 -> 35-48 + dark side strips: full-viewBox fillRect every frame removed; only margins outside plate bounds painted, stretched plate edge (scene colour, no dark bars), nothing when plate covers view */
    /* v1382 strips1382 live v1381 dark vertical side strips: margins are stretched plate edge (scene colour), never solid dark bars; 4 cheap blits, no full fill */
    /* v1386 fps1386 live v1384 FPS26 avg22 (v1382 mid60s): per-frame
       createLinearGradient + huge margin fillRects were the regression.
       Extended backdrop is built ONCE with mirrored plate edges (real
       scene pixels, no stretched smear), then one crop blit per frame. */
    if(!backCanvas862.__ext1386&&plateReady(im)){
      const pad=320,ec=document.createElement('canvas'); /* v1389 fps1389 smaller extended backdrop, less memory/blit */
      ec.width=(z.w+pad*2)/2;ec.height=(1760+pad*2)/2; /* v1392 fps1392 extended backdrop half-scale: 4.9Mpx->1.2Mpx blit source, hero/NPC stay sharp separate sprites */
      const eg=ec.getContext('2d');
      for(const mx of[-1,0,1])for(const my of[-1,0,1]){
        eg.save();eg.scale(.5,.5);eg.translate(pad+mx*z.w+(mx?z.w:0),pad+my*1760+(my?1760:0));
        eg.scale(mx?-1:1,my?-1:1);eg.drawImage(backCanvas862,0,0);eg.restore()}
      backCanvas862.__ext1386=ec;backCanvas862.__pad1386=pad}
    const ext1386=backCanvas862.__ext1386,pad1386=backCanvas862.__pad1386||0;
    /* v1396 fps1396+interior1396: direct 1:1 plate crop inside the
       room (sharp, one blit); warm fill + mirrored edge strips only
       for viewBox margins outside the room, never a full-viewBox
       fill + half-scale extended blit every frame (FPS + purple
       mirrored strands over the room). */
    const ix0=Math.max(0,vb.x0),iy0=Math.max(0,vb.y0);
    const ix1=Math.min(z.w,vb.x1),iy1=Math.min(1760,vb.y1);
    x.fillStyle='#2a1c12';
    if(vb.x0<0)x.fillRect(vb.x0-2,vb.y0-2,-vb.x0+2,vb.y1-vb.y0+4);
    if(vb.x1>z.w)x.fillRect(z.w,vb.y0-2,vb.x1-z.w+2,vb.y1-vb.y0+4);
    if(vb.y0<0)x.fillRect(ix0,vb.y0-2,ix1-ix0,-vb.y0+2);
    /* v1398 strip1398 live v1397 brown bottom strip: flat fill below room; mirror floor strip instead, flat only beyond 420px pad */
    if(vb.y1>1760){const sh=Math.min(420,vb.y1-1760);x.save();x.translate(0,1760);x.scale(1,-1);x.drawImage(backCanvas862,ix0,1760-sh,ix1-ix0,sh,ix0,-sh,ix1-ix0,sh);x.restore();
      if(vb.y1>2180)x.fillRect(ix0,2180,ix1-ix0,vb.y1-2180+2)}
    if(vb.y0<0){const sh=Math.min(420,-vb.y0);x.save();x.scale(1,-1);x.drawImage(backCanvas862,ix0,0,ix1-ix0,sh,ix0,-sh,ix1-ix0,sh);x.restore()}
    if(ix1>ix0&&iy1>iy0){x.save();x.imageSmoothingEnabled=false;
      x.drawImage(backCanvas862,ix0,iy0,ix1-ix0,iy1-iy0,ix0,iy0,ix1-ix0,iy1-iy0);
      x.restore()}
    if(ext1386){x.save();x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality='medium';
      if(vb.x0<0){const sw=Math.min(pad1386,-vb.x0);
        x.drawImage(ext1386,(pad1386-sw)/2,(Math.max(-pad1386,vb.y0)+pad1386)/2,sw/2,(Math.min(1760+pad1386,vb.y1)-Math.max(-pad1386,vb.y0))/2,-sw,Math.max(-pad1386,vb.y0),sw,Math.min(1760+pad1386,vb.y1)-Math.max(-pad1386,vb.y0))}
      if(vb.x1>z.w){const sw=Math.min(pad1386,vb.x1-z.w);
        x.drawImage(ext1386,(pad1386+z.w)/2,(Math.max(-pad1386,vb.y0)+pad1386)/2,sw/2,(Math.min(1760+pad1386,vb.y1)-Math.max(-pad1386,vb.y0))/2,z.w,Math.max(-pad1386,vb.y0),sw,Math.min(1760+pad1386,vb.y1)-Math.max(-pad1386,vb.y0))}
      x.restore()}
  }
  /* v1396 depth-piece function deleted with its call (panel/strands root) */
  let entered862='';
  function ensureOpen862(b){
    const _crate1364=b.id==='market'&&layout862(b).g.solids.some(r=>hero.x>px862(r[0])-112&&hero.x<px862(r[2])+112&&hero.y>py862(r[1])-20&&hero.y<py862(r[3])+112 /* v1367 crate-push1367 expanded footprint 88->112 */); /* v1364 crate-clear1365 live v1363 ring left on crate/cloak overlap: expanded footprint pushes aisle even when feet technically open */ if(entered862===b.id&&!solid862(hero.x,hero.y,b)&&!_crate1364)return;entered862=b.id; /* v1347 spawn overlap1347: saved place already overlapping Ren resolved every entry, nudged south to open place, head never in Ren robe */
    const L=layout862(b),g=guestPos862(b);
    /* v1322 live v1321 interior exit bodiless shadows root: first interior draw teleported hero to bottom-edge 704,1680 even from exact saved place, body under bottom HUD/shadow-only at exit; exact open place kept, relocation only when solid/out-of-bounds, spawn at exit 1560 with body+label+gun visible, stride north open */
    if(hero.x>=60&&hero.x<=1348&&hero.y>=280&&hero.y<=1700&&!solid862(hero.x,hero.y,b)&&!_crate1364)return;
    if(hero.x>=60&&hero.x<=1348&&hero.y>=280&&hero.y<=1700){ /* v1332 reload exact1332: walked interior coords kept, solid overlap nudges to nearest open step, never entrance reset */
      if(b.id==='market')for(const[dx,dy]of[[384,224],[-384,224],[384,288],[-384,288],[0,416]] /* v1367 crate-push1367 aisle beyond crate corner */) /* v1363 aisle1363 live v1362 ring on barrel edge: aisle push beyond side barrel, ring on open floor */ /* v1362 aisle1362 crate overlap pushed south-east/west aisle beyond visual crate, ArrowUp stride lane open, ring on floor */
        if(!solid862(hero.x+dx,hero.y+dy,b)){hero.x+=dx;hero.y+=dy;return}
      for(let d=16;d<=640;d+=16)for(const[dx,dy]of[[0,d],[d,d],[-d,d],[0,-d],[d,0],[-d,0]]) /* v1361 push-south1361 saved overlap inside stall pushed south past crate front first, search 640 not 240 (stall depth 370) */
        if(!solid862(hero.x+dx,hero.y+dy,b)){hero.x+=dx;hero.y+=dy;return}}
    for(const [px,py] of [[704,1560],[574,1540],[834,1540],[704,1460],[480,1500],[928,1500],[574,1620],[834,1620]])
      if(!solid862(px,py,b)&&dist(px,py,L.keeper[0],L.keeper[1])>115&&dist(px,py,g.x,g.y)>115){hero.x=px;hero.y=py;hero.face='n';return}
    hero.x=704;hero.y=1560;hero.face='n';
  } /* v890 spawn at exit, never overlapping keeper/guest labels */
  const prevDrawInterior862=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||b.settlement||!GEO11[b.id])return prevDrawInterior862();
    const L=layout862(b),z=L.z;ensureOpen862(b);
    drawBack862(b,L); /* v1243 no huge dark fill */
    const inY=y=>!viewBox||(y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(120))label(z.cx,120,b.icon+' '+b.npc+' — '+b.name,b.acc,24,true);
    const row=B.indexOf(b),base=row*19;
    const keeperQ=(T*.22+row*.37)%1;
    const keeperF=keeperQ<.52?seqFrame([base+2,base+1],T*.55,0)
      :seqFrame([base+1,base],T*.40,0);
    const gp=guestPos862(b),guestBase=((row+5)%11)*19;
    const guestPhase=gp.travel*110/170;
    const guestF=gp.walking
      ?{idx:guestBase+3+(Math.floor(guestPhase*8)%8)}:{idx:guestBase};
    const ents=[];let keeperBody1398=false,guestBody1398=false; /* v1398 npc1398 label only after body drew */
    ents.push({y:L.keeper[1],f:()=>{ /* v1332 Ren keeper body1332: mature detailed NPC body final draw in city interiors, never label-only/unseen keeper; attached contact shadow in mature draw */
      keeperBody1398=!!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(L.keeper[0],L.keeper[1],b.id,'',1,false));
      if(!keeperBody1398&&window.__drawInteriorNpcEarly1400)keeperBody1398=!!window.__drawInteriorNpcEarly1400(L.keeper[0],L.keeper[1],b.id,1,false); /* v1400 npc1400 correct 4x3 cell before danger module, no giant crop/label-only */
      if(!keeperBody1398)keeperBody1398=drawFrame(npcGrounded,keeperF.idx,L.keeper[0],L.keeper[1],
        scale862(b),1,1,0,Math.sin(T*.45)*.004,
        {cols:19,cell:160,sway:Math.sin(T*.55)*.7})===true;}});
    ents.push({y:gp.y,f:()=>{ /* v1332 guest detailed body1332: Darya mature detailed body, attached shadow, label glued */
      const st=guestErrandState729(b);
      guestBody1398=!!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(gp.x,gp.y,'guest','',gp.dir,gp.walking));
      if(!guestBody1398&&window.__drawInteriorNpcEarly1400)guestBody1398=!!window.__drawInteriorNpcEarly1400(gp.x,gp.y,'guest',gp.dir,gp.walking);
      if(!guestBody1398)guestBody1398=drawFrame(npcGrounded,guestF.idx,gp.x,gp.y,scale862(b),gp.dir,1,0,
        gp.walking?.012*gp.dir:0,
        {cols:19,cell:160,phase:guestPhase,moving:gp.walking,
         sway:gp.walking?Math.sin(guestPhase*Math.PI*2)*gp.dir:0})===true;}});
    window.__heroDepth1373=L.g.solids.some(r=>hero.x>px862(r[0])-40&&hero.x<px862(r[2])+40&&hero.y>py862(r[1])&&hero.y<py862(r[3])+64); /* v1389 crate1389 live v1386 hero over crate: depth-sort before front piece until feet clear south edge+64 */ /* v1363 depth1373 live v1360 hero over stall: behind-stall hero depth-sorts before stall front piece, index repaint never over fruit box */
    ents.push({y:hero.y,f:()=>{x.save();
      x.translate(hero.x,hero.y);
      x.scale(1,1) /* v1373 hero/NPC same interior scale */ /* v1322 interior hero scale 88/96 exact repaint scale, single stable body */ /* v1320 interior hero scale 96/96: single detailed walking body matches keeper, never giant pillar/double */;
      x.translate(-hero.x,-hero.y);
      if(window.__heroDepth1373){x.globalAlpha=.55;try{drawHeroRing();drawHero(1)}finally{x.globalAlpha=1}} /* v1396 interior1396 hero+ring ghost as one unit behind furniture, label never covered */
      /* v1323 single interior hero draw1332: hero painted once by index repaint over foreground at exact 76/96; entity-pass second draw removed (double body/gun edges, double FPS cost, flicker) */x.restore()}});
    ents.push({y:compPos?compPos.y:hero.y+16,f:drawCompanion});
    /* v1396 interior1396 live v1395 giant dark panel/purple strands:
       radial-masked rectangular furniture depth piece redrawn over
       hero/NPCs (same root as city clip-rect panel v1395). Deleted;
       ghost hero above is the depth cue, no panel/strands, FPS saved. */
    for(const pr of PROPS1397[b.id]||[])
      ents.push({y:pr[2],f:()=>drawProp1397(pr)}); /* v1397 depth-sorted separate interior entities */
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    /* v1364 npc-label1365 live v1363 Ren/Darya labels absent: direct unconditional plates after foreground, bypass label dedupe/cull, glued above heads */
    for(const [nx,ny,nt,body1398] of [[L.keeper[0]+((window.__npcHeadShift1386||{})[b.id]||0),L.keeper[1]-118, /* v1374 ren-label1374 live v1373 Ren label detached high: plate centre 18px above 104px head */b.npc,keeperBody1398],[gp.x+((window.__npcHeadShift1386||{}).guest||0),gp.y-118,guestOf721(b).name,guestBody1398]]){if(!body1398)continue; /* v1398 npc1398 no label without body */
      const _stamp1369=window.__npcLabelStamp1369||(window.__npcLabelStamp1369={});if(_stamp1369[nt]===T)continue;_stamp1369[nt]=T; /* v1369 npc-label1369 single frame stamp same as hero, never double plate */
      x.save();x.font='800 11px Vazirmatn,Tahoma' /* v1380 npc-label1380 live v1379 NPC plates much bigger than hero: down toward hero size */;const _nwKey1396=nt+'|'+((document.fonts&&document.fonts.check&&document.fonts.check('800 11px Vazirmatn','رن'))?'F':'f');const _nw=(window.__npcLabelW1380||(window.__npcLabelW1380={}))[_nwKey1396]||(window.__npcLabelW1380[_nwKey1396]=Math.max(34,x.measureText(nt).width+16)); /* v1396 label1396 Ren plate showed only one letter: width cached pre-font/too narrow; font-state key + minimum plate width, full name always fits */ /* v1365 npc-label1365 FPS: plate width cached, no measureText per frame at FPS3-5 */
      x.fillStyle='rgba(26,18,48,.9)';x.strokeStyle=b.acc||'#d4af37';x.lineWidth=2;
      const _cx=viewBox?Math.max(viewBox.x0+_nw/2+8,Math.min(viewBox.x1-_nw/2-8,nx)):nx,_cy=viewBox?Math.max(viewBox.y0+48,Math.min(viewBox.y1-31,ny)):ny; /* v1368 darya-label1368 live v1367 label top-left covering FPS: NPC plates clamped below HUD band, centred on head */ /* v1367 ren-frame1367 label top margin 23->31 */ /* v1365 label-clamp1365 live v1364 Darya label clipped top-left, central label clipped: plates clamped inside viewBox, never cut */
      x.beginPath();x.roundRect(_cx-_nw/2,_cy-11,_nw,22,8);x.fill();x.stroke();
      x.fillStyle='#ffe9a8';x.textAlign='center';x.textBaseline='middle';x.fillText(nt,_cx,_cy+1);x.restore()} /* v1286 market interior persists: keeper/guest/companion fault never erases the room */
    const pulse=5+Math.sin(T*5)*3;
    x.save();
    x.strokeStyle=near&&near.type==='exit'
      ?'#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=3; /* v1348 FPS1348: shadowBlur every frame costly at FPS6, removed */
    x.restore(); /* v1382 exit-ring1382 live v1381 faint second empty ring on steps: world exit ring deleted, interact button is sole exit sign, hero ring sole ring */
    /* v1332 one exit sign1332: interact button is the single exit sign, world exit label removed (double signs) */
  };
  const prevSolid862=solidAt;
  solidAt=function(px,py){
    if(scene!=='in')entered862=''; /* v871 spawn relocation every entry */
    if(scene==='in'&&curB&&!curB.settlement&&GEO11[curB.id])
      return solid862(px,py,curB);
    return prevSolid862(px,py);
  };
  const prevFindNear862=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&!curB.settlement&&GEO11[curB.id]&&
       !entranceAnim){
      const L=layout862(curB),g=guestPos862(curB);
      if(hero.y>1580||dist(hero.x,hero.y,L.exit[0],1660)<210)
        return{type:'exit',tx:L.exit[0],ty:1628,
          label:'⬇️ خروج از '+curB.name};
      const dk=dist(hero.x,hero.y,L.keeper[0],L.keeper[1]+92);
      const dg=dist(hero.x,hero.y,g.x,g.y);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dk<230&&dk<=dg)return{type:'keeper',tx:L.keeper[0],
        ty:L.keeper[1]+92,label:'✋ صحبت با '+curB.npc};
      if(dg<230)return{type:'guest721',tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guestOf721(curB).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      const far=dk<=dg&&dk<=de
        ?{type:'keeper',tx:L.keeper[0],ty:L.keeper[1]+92,
          label:'🚶 رفتن پیش '+curB.npc}
        :dg<=de?{type:'guest721',tx:g.x,ty:g.y+56,
          label:'🚶 رفتن پیش '+guestOf721(curB).name}
        :{type:'exit',tx:L.exit[0],ty:1628,
          label:'🚶 رفتن به خروج '+curB.name};
      far.far=true;return far;
    }
    return prevFindNear862();
  };
  const prevDrawMini862=drawMini;
  drawMini=function(){
    prevDrawMini862();
    if(scene!=='in'||!curB||curB.settlement||!GEO11[curB.id])return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),L=layout862(curB),z=L.z,g=guestPos862(curB);
    const X=v=>14+v/z.w*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle=curB.acc;m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    for(const r of L.g.solids)m.fillRect(X(px862(r[0])),Y(py862(r[1])),
      X(px862(r[2]))-X(px862(r[0])),
      Math.max(4,Y(py862(r[3]))-Y(py862(r[1]))));
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);
      m.fillStyle=c;m.fillText(t,px,py)};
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
  window.__cityInteriors862={buildings:Object.keys(GEO11).length,
    geometry862:true,geo11:GEO11,scale862:SCALE862,
    duplicatePiecesDeleted:true,flatPhotoOnly:false,
    genericProps:false,richCityV291Applied:false,newSql:false,
    extraButton:false,layout:layout862,solid:solid862,
    guestPos:guestPos862};
})();
