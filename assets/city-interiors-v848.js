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
    guild:{keeper:[.50,.34],guest:[.70,.74] /* v1844 Kian guest on open east floor, visible in entry view, separate from Toren keeper and Kai outside */,solids:[[.16,.10,.84,.27],[.04,.30,.30,.72],[.70,.30,.96,.72],[.04,.78,.34,.96],[.66,.78,.96,.96],[.40,.50,.60,.63] /* v1844 guild round table exact visible body solid, hero never stands on it, west/east aisles open */]},
    pvp:{keeper:[.50,.32],guest:[.40,.80],solids:[[.28,.06,.72,.24],[.02,.24,.24,.76],[.76,.24,.98,.76],[.04,.80,.36,.94],[.64,.80,.96,.94]]},
    stable:{keeper:[.50,.48],guest:[.50,.82],solids:[[.34,.02,.66,.15],[0,.18,.35,.86],[.65,.18,1,.86]]},
    smith:{keeper:[.38,.60],guest:[.52,.84],solids:[[.30,.03,.58,.30],[0,.30,.27,.78],[.66,.34,.98,.72],[.66,.78,.92,.96]]},
    inn:{keeper:[.62,.80] /* v1515 Ella east of exit lane */,guest:[.36,.68],solids:[[0,.02,1,.23],[.04,.28,.44,.56],[.58,.34,.97,.74],[.06,.76,.30,.94],[.72,.80,.96,.95]]},
    alch:{keeper:[.64,.64] /* v1515 Liora east of exit lane */,guest:[.36,.82],solids:[[0,.02,.29,.44],[.71,.02,1,.62],[.37,.23,.62,.44],[.07,.21,.33,.37],[.02,.58,.24,.84]]},
    clinic:{keeper:[.38,.70] /* v1515 Nara west of exit lane */,guest:[.38,.84],solids:[[0,.07,.42,.38],[.48,.03,.97,.24],[.62,.30,.93,.68],[0,.48,.29,.66],[.35,.50,.53,.64],[.56,.70,.64,.81]]}, /* v871 clinic plant pot solid */
    ench:{keeper:[.50,.34],guest:[.40,.80],solids:[[.29,.09,.71,.28],[0,.04,.23,.56],[.77,.04,1,.56],[.05,.62,.29,.83],[.71,.62,.95,.83]]},
    temple:{keeper:[.50,.40],guest:[.40,.80],solids:[[.35,.03,.65,.30],[0,.24,.29,.86],[.71,.24,1,.86]]},
    guard:{keeper:[.62,.72] /* v1515 Arden east of exit carpet, lane clear */,guest:[.36,.84],solids:[[0,.04,.31,.48],[.65,.15,.98,.44],[.37,.50,.63,.68],[.70,.62,.98,.86],[0,.78,.29,.96]]},
    market:{keeper:[.60,.84] /* v1520 Ren clear of hero landing/ring */ /* v1515 Ren south: path south of centre stall open, lane centre clear */ /* v1509 Ren east of the exit/landing lane: keeper column x704 sealed joystick-north from the landing */ /* v1367 ren-frame1367 live v1366 Ren top clipped: keeper south in frame, label margin below */,guest:[.284,.847] /* v1561 Darya on open west-aisle floor, clear of arch frame/door */ /* v1534 Darya on open south floor, was on gate-crate/stall counter edge */ /* v1520 Darya clear of landing */ /* v1509 Darya west clear of the landing lane */ /* v1382 darya1382 live v1381 on arch/door edge: centre-south open floor */ /* v1380 darya1380 live v1379 guest on crate edge: east/south onto open floor */ /* v1368 darya-frame1368 live v1367 Darya label top-left covering FPS: guest east/south, label centred below HUD */ /* v1363 darya-frame1363 live v1362 Darya half-cut no label: guest north/east in frame, label above head inside view */ /* v1362 darya-frame1362 */ /* v1332 Darya grounded1332: guest feet on open floor south of crates, never floating on crates */,solids:[[.17,.04,.44,.29],[.015,.10,.215,.38],[.68,.08,.94,.37],[0,.36,.23,.60],[.16,.57,.26,.66],[.16,.33,.44,.57],[.40,.27,.615,.43],[.69,.33,1,.61],[0,.58,.26,.87],[.315,.52,.635,.81],[.71,.58,1,.88],[.28,.86,.355,.96],[.64,.87,.72,.95]] /* v1510 market stalls re-measured from the plate (NW blue, W fruit, NE green, bakery+crates, yellow, scales table, meat, teal, centre fruit, SE blue, gate flowerpots/crates): old 5 coarse rects + .055 margin sealed the room band-to-band, so they could never be movement collision; these keep west/east aisles footprint-wide */}};
  const px862=u=>u*1408,py862=v=>v*1760;
  const layoutCache862={};
  /* v1397 interiors section (approved 2026-12-26 13:54): separate
     living entities per building from the approved building-kit
     atlas, depth-sorted with hero/NPCs, exact ellipse collision,
     warm lantern glow. Never whole design image over the room,
     no English captions. Positions on open floor edges, clear of
     keeper/guest/exit corridor. [sprite,x,y,width,rx,ry] */
  const PROPS1397={ /* v1401 collision1401 props on open south aisle floor beside carpet, not plate bottom crates/walls */
    market:[['crates',352,1548,72,36,17],['barrel',1056,1548,62,30,15]] /* v1510 market props on the drawn bottom crate stacks: at (430/978,1510) the now-solid crates/barrel sealed both aisle mouths (live wedge beside crates west of fruit stall) */,
    inn:[['bench',430,1510,92,46,15],['lantern',978,1510,34,15,10]],
    smith:[['barrel',430,1510,62,30,15],['crates',978,1510,72,36,17]],
    guild:[['sign',430,1510,58,15,10],['bench',978,1510,92,46,15]],
    pvp:[['fence',430,1510,96,48,15],['fence',978,1510,96,48,15]],
    stable:[['barrel',430,1510,62,30,15],['crates',978,1510,72,36,17]],
    alch:[['planter',430,1510,76,38,17],['barrel',978,1510,62,30,15]],
    clinic:[['planter',430,1510,76,38,17],['bench',978,1510,92,46,15]],
    ench:[['lantern',430,1510,34,15,10],['sign',978,1510,58,15,10]],
    temple:[['lantern',430,1510,34,15,10],['planter',978,1510,76,38,17]],
    guard:[['fence',430,1510,96,48,15],['barrel',978,1510,62,30,15]]};
  const SPR1397={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]};
  const atlas1397=new Image();atlas1397.src='assets/world-kit-v1401.webp?v=1401' /* v1398 fps1398 same atlas URL as world-ash, one download not two */;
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
        glow1397.width=glow1397.height=64;
        const g=glow1397.getContext('2d');
        const gr=g.createRadialGradient(32,32,2,32,32,32) /* v1823 glow source halved */;
        gr.addColorStop(0,'rgba(255,205,110,1)');
        gr.addColorStop(1,'rgba(255,205,110,0)');
        g.fillStyle=gr;g.fillRect(0,0,64,64)}
      x.save();x.globalCompositeOperation='source-over'; /* v1822 lantern glow standard blend, same sprite/alpha */
      x.globalAlpha=.16+.06*Math.sin(T*11+pr[1]);
      x.drawImage(glow1397,pr[1]-74,pr[2]-86-74,148,148);x.restore()}}
  window.__interiorProps1397=PROPS1397;
  const scale862=b=>b&&b.id==='clinic'?140:SCALE862; /* v871 clinic scale matches furniture */
  function layout862(b){
    if(layoutCache862[b.id])return layoutCache862[b.id];
    const g=GEO11[b.id],z=indoorSize();
    const L={g,z,keeper:[px862(g.keeper[0]),py862(g.keeper[1])],
      guest:[px862(g.guest[0]),py862(g.guest[1])],exit:[(window.__interiorExitX1739&&window.__interiorExitX1739[b.id])||z.cx,1668]}; /* v1739 exit at real door */
    layoutCache862[b.id]=L;return L;
  }
  /* preload all eleven own plates before entry, never a fallback */
  /* v1286 live market vanished ~8s + FPS1-4 root: all 11 interior plates (3MB+) decoded at once at 8s, stalling/evicting the live scene. Only the entered/approached building warms (warmNear), temple included. */
  function guestPos862(b){
    const L=layout862(b),idx=Math.max(0,B.indexOf(b));
    const cyc=(T*.30+idx*.19)%1; /* v1821 live v1820: Sara still read static 7-10s; errand cycle 3.3s, wider walk, short pause only */
    const travel=cyc<.42?ease(cyc/.42):cyc<.54?1:1-ease((cyc-.54)/.46);
    return{x:L.guest[0]+(travel-.5)*124,y:L.guest[1]+Math.sin(travel*Math.PI)*(18+idx*2), /* v1377 guest arc distinct per building */
      dir:cyc<.5?1:-1,walking:cyc<.42||cyc>=.54,travel,idx,phase:(travel*110)/132};
  }
  function solid862(px,py,b,furn1510){ /* v1510 furn1510 = furniture/props/bands only, keeper/guest bodies stay the drawn r34 in v1440 */
    const L=layout862(b||curB),z=L.z;
    if(px<54||px>z.w-54||py<260||py>1732)return true;
    /* v1401 collision1401 live v1400 hero/ring on east structure:
       wide y>1510 bypass skipped solids; plate bottom crate/wall
       bands had no solid. Lane = real doorway only; bottom bands
       and gate pillars solid, centre carpet/exit open. */
    if(py>1600&&Math.abs(px-L.exit[0])<70){ /* v1510 lane = v1440 exit corridor width */
      if(furn1510)return false;
      const g0=guestPos862(b||curB);
      return dist(px,py,L.keeper[0],L.keeper[1])<30||
        dist(px,py,g0.x,g0.y)<28}
    /* v1757 lower side removed: bottom floor open, no invisible wall */
    /* v1740 Eron: invisible bottom bands removed, paths fully open */
    /* v1740 invisible arch-pillar rects removed; pillar bases are in solids */
    const u=px/1408,v=py/1760;
    for(const r of L.g.solids){
      /* v1510 whole drawn furniture rect solid, margin only a front lip: the old .055 (77px) margin double-counted the footprint probes (+-24/+-12) and sealed every aisle between stalls; footprint keeps feet+ring off the furniture */
      if(u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)return true;
    }
    for(const pr of PROPS1397[(b||curB).id]||[]){
      /* v1515 live guardhouse hero stood ON crate/fence: base ellipse ry15
         left drawn body (h~81-105) walkable. Tall ellipse over drawn body;
         market props sit on plate crates already solid, keep base ellipse
         so aisle mouths stay open (v1510). */
      const sp=SPR1397[pr[0]],ph=sp?pr[3]*sp[3]/sp[2]:40;
      const cy=pr[2],ry=pr[5]+4; /* v1740 prop collision = visible base only */
      const ex=(px-pr[1])/(pr[4]*0.7+4),ey=(py-cy)/ry;
      if(ex*ex+ey*ey<1)return true}
    if(furn1510)return false;
    const g=guestPos862(b||curB);
    return dist(px,py,L.keeper[0],L.keeper[1])<30 /* v1397 NPC collision = body+feet, was 92 invisible wall */ /* v1346 head overlap1346: keeper radius92, hero head never behind Ren sprite */ /* v1343 keeper collision1343 */||
      dist(px,py,g.x,g.y)<28 /* v1398 collision1398 guest body+feet like keeper, was 84 invisible wall */;
  }
  /* v1401 strip1401+fps1401 live v1400 brown strip every frame +
     FPS avg16: backdrop was a 1408x1760 intermediate canvas (plate
     upscaled, then crop-blitted) plus a 9-copy mirrored ext canvas
     built on first frame, and margins flat-filled #2a1c12. Now the
     plate itself (1056x1320) is crop-blitted directly, margins are
     mirrored real plate pixels on every side, no flat fill, no ext
     canvas, no intermediate upscale. */
  function paintBack862(b,L){
    const z=L.z,im=interiorPhoto(b);
    const vb=typeof viewBox!=='undefined'&&viewBox?viewBox:
      {x0:0,y0:0,x1:z.w,y1:1760};
    if(!plateReady(im)){
      x.fillStyle='#241811';
      x.fillRect(vb.x0-2,vb.y0-2,vb.x1-vb.x0+4,vb.y1-vb.y0+4);
      return}
    const kx=im.naturalWidth/z.w,ky=im.naturalHeight/1760;
    const ix0=Math.max(0,vb.x0),iy0=Math.max(0,vb.y0);
    const ix1=Math.min(z.w,vb.x1),iy1=Math.min(1760,vb.y1);
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=(window.__fpsNow1373||60)>=25?'medium':'low'; /* v1562 backdrop rebuild resample capped medium, same spike root as city plate */ /* v1414 fps1414 collapse resample low, clarity returns sustained */
    if(ix1>ix0&&iy1>iy0)
      x.drawImage(im,ix0*kx,iy0*ky,(ix1-ix0)*kx,(iy1-iy0)*ky,
        ix0,iy0,ix1-ix0,iy1-iy0);
    /* mirrored real pixels beyond every room edge, never flat strip */
    if(vb.y1>1760){const sh=Math.min(560,vb.y1-1760);
      /* v1827 live v1826 market lower-edge vertical stretch strip near
         exit: 26 floor rows stretched over up to 560 margin. Bottom
         floor rows now mirror at natural scale, no stretch, seam exact. */
      x.save();x.translate(0,3520);x.scale(1,-1);
      x.drawImage(im,ix0*kx,(1760-sh)*ky,(ix1-ix0)*kx,sh*ky,ix0,1760-sh,ix1-ix0,sh);
      x.restore()}
    if(vb.y0<0){const sh=Math.min(560,-vb.y0);
      /* v1827 top edge mirrors at natural scale too, never stretched */
      x.save();x.scale(1,-1);
      x.drawImage(im,ix0*kx,0,(ix1-ix0)*kx,sh*ky,ix0,0,ix1-ix0,sh);
      x.restore()}
    if(vb.x0<0){const sw=Math.min(560,-vb.x0);
      x.save();x.translate(0,0);x.scale(-1,1);
      x.drawImage(im,0,iy0*ky,sw*kx,(iy1-iy0)*ky,0,iy0,sw,iy1-iy0); /* v1515 left mirror dest -sw flipped onto plate 0..sw = repeated seam strip; dest 0 flips to -sw..0 */
      x.restore()}
    if(vb.x1>z.w){const sw=Math.min(560,vb.x1-z.w);
      x.save();x.translate(z.w*2,0);x.scale(-1,1);
      x.drawImage(im,(z.w-sw)*kx,iy0*ky,sw*kx,(iy1-iy0)*ky,
        z.w-sw,iy0,sw,iy1-iy0);x.restore()}
    /* v1862 live v1861 map fragments bottom corners inside: side mirrors covered only the plate row band and bottom mirror only the plate column band, leaving the four corner quadrants unpainted stale fragments; corners now mirror the plate corner crop both ways */
    for(const [cx1862,cy1862] of [[vb.x0,vb.y0],[z.w,vb.y0],[vb.x0,1760],[z.w,1760]]){
      const cw1862=cx1862<z.w/2?Math.min(560,-vb.x0):Math.min(560,vb.x1-z.w);
      const ch1862=cy1862<880?Math.min(560,-vb.y0):Math.min(560,vb.y1-1760);
      if(cw1862>0&&ch1862>0){x.save();
        x.translate(cx1862<z.w/2?0:z.w*2,cy1862<880?0:3520);
        x.scale(-1,-1); /* v1899 live v1898 clinic dark bottom corners: corner mirror y-scale was +1 for bottom corners (translate3520 scale+1 painted at y5280, offscreen), so bottom corners never painted; mirror is -1/-1 on both axes for every corner, top corners unchanged in result */
        x.drawImage(im,(cx1862<z.w/2?0:z.w-cw1862)*kx,(cy1862<880?0:1760-ch1862)*ky,cw1862*kx,ch1862*ky,
          cx1862<z.w/2?0:z.w-cw1862,cy1862<880?0:1760-ch1862,cw1862,ch1862);
        x.restore()}}
    x.restore();
  }
  /* v1414 fps1414 live v1413 interior avg12-13 worst8 after45s:
     JS frame measured 0.93ms in harness (249 modules executed);
     raster root = full-screen plate+margins resampled with
     smoothing every frame. Static backdrop now renders once per
     exact camera/building/backing size and blits 1:1 with no
     smoothing; any camera move repaints exactly as before. */
  let _backCache1414=null,_backKey1414='',_backVb1420=null;
  function drawBack862(b,L){
    const im=interiorPhoto(b);
    if(!plateReady(im)||typeof cv==='undefined')return paintBack862(b,L);
    const vb=typeof viewBox!=='undefined'&&viewBox?viewBox:null;
    if(!vb)return paintBack862(b,L);
    /* v1420 fps1420 v1419 key quantized x0/y0 by 2 but left x1/y1
       at 1px, so micro camera drift still rebuilt the full
       backdrop+margins resample. Overscan cache like plate:
       paint view+48 backing px margin, blit shifted by exact
       delta, rebuild only past 32px drift. Identical pixels. */
    const PAD1420=192; /* v1814 FPS: overscan 192 like city plate, backdrop strip rebuilds half as often while walking, identical pixels */
    const scx1420=cv.width/Math.max(1,vb.x1-vb.x0);
    const scy1420=cv.height/Math.max(1,vb.y1-vb.y0);
    const dx1420=_backVb1420?(vb.x0-_backVb1420.x0)*scx1420:0;
    const dy1420=_backVb1420?(vb.y0-_backVb1420.y0)*scy1420:0;
    const key=b.id+'|'+Math.round(vb.x1-vb.x0)+'|'+Math.round(vb.y1-vb.y0)+'|'+cv.width+'x'+cv.height;
    if(key!==_backKey1414||Math.abs(dx1420)>176||Math.abs(dy1420)>176){ /* v1564 drift threshold inside overscan */
      const _same1562=key===_backKey1414&&_backCache1414&&_backVb1420;
      _backKey1414=key;_backVb1420={x0:vb.x0,y0:vb.y0};
      if(!_backCache1414)_backCache1414=document.createElement('canvas');
      if(_backCache1414.width!==cv.width+PAD1420*2)_backCache1414.width=cv.width+PAD1420*2;
      if(_backCache1414.height!==cv.height+PAD1420*2)_backCache1414.height=cv.height+PAD1420*2;
      const g=_backCache1414.getContext('2d');
      g.setTransform(1,0,0,1,0,0);
      /* v1562 same lag root as city plate: same-key drift shifts
         cached backdrop 1:1 and repaints only exposed strips. */
      let _clip1562=null;
      if(_same1562&&(dx1420||dy1420)){
        const _sx1562=Math.round(dx1420),_sy1562=Math.round(dy1420),_W1562=_backCache1414.width,_H1562=_backCache1414.height;
        g.globalCompositeOperation='copy';g.drawImage(_backCache1414,-_sx1562,-_sy1562);g.globalCompositeOperation='source-over';
        _clip1562=[];
        if(_sx1562>0)_clip1562.push([_W1562-_sx1562,0,_sx1562,_H1562]);else if(_sx1562<0)_clip1562.push([0,0,-_sx1562,_H1562]);
        if(_sy1562>0)_clip1562.push([0,_H1562-_sy1562,_W1562,_sy1562]);else if(_sy1562<0)_clip1562.push([0,0,_W1562,-_sy1562]);
      }else g.clearRect(0,0,_backCache1414.width,_backCache1414.height);
      try{const m1420=x.getTransform();g.save();if(_clip1562){g.beginPath();for(const r1562 of _clip1562)g.rect(r1562[0],r1562[1],r1562[2],r1562[3]);g.clip()}g.setTransform(m1420.a,m1420.b,m1420.c,m1420.d,m1420.e+PAD1420,m1420.f+PAD1420)}catch(e){}
      const mainCtx1414=x;x=g;
      const mx1420=PAD1420/scx1420,my1420=PAD1420/scy1420,oldVb1420=viewBox;
      viewBox={x0:vb.x0-mx1420,y0:vb.y0-my1420,x1:vb.x1+mx1420,y1:vb.y1+my1420,top:vb.top,bot:vb.bot,z:vb.z};
      try{paintBack862(b,L)}finally{x=mainCtx1414;viewBox=oldVb1420;try{g.restore()}catch(e){}}
      window.__backCache1414={key,builds:(window.__backCache1414?.builds||0)+1,hits:window.__backCache1414?.hits||0,strips:(window.__backCache1414?.strips||0)+(_clip1562?1:0)};
    }else if(window.__backCache1414)window.__backCache1414.hits++;
    x.save();x.setTransform(1,0,0,1,0,0);
    x.imageSmoothingEnabled=false;
    x.drawImage(_backCache1414,PAD1420+Math.round((vb.x0-_backVb1420.x0)*scx1420),PAD1420+Math.round((vb.y0-_backVb1420.y0)*scy1420),cv.width,cv.height,0,0,cv.width,cv.height);x.restore(); /* v1737 blit offset rounded to match strip-shift rounding; fractional offset left a 1px horizontal seam */
  }
  /* v1396 depth-piece function deleted with its call (panel/strands root) */
  let entered862='';
  function ensureOpen862(b){
    const _crate1364=b.id==='market'&&layout862(b).g.solids.some(r=>hero.x>px862(r[0])-112&&hero.x<px862(r[2])+112&&hero.y>py862(r[1])-20&&hero.y<py862(r[3])+112 /* v1367 crate-push1367 expanded footprint 88->112 */); /* v1364 crate-clear1365 live v1363 ring left on crate/cloak overlap: expanded footprint pushes aisle even when feet technically open */ if(entered862===b.id)return;entered862=b.id; /* v1509 market-steps root: this spawn-relocation ran every draw and pushed the walking hero south whenever the centre entered solid862 (Ren r52 column north of the landing, gate pillars east/west, crate margin) — joystick north/east/west from the market landing oscillated and click-north wedged 25s in disposable proof, although movement collision itself was open. Relocation is entry-only now; walking collision is solidAt. */ /* v1347 spawn overlap1347: saved place already overlapping Ren resolved every entry, nudged south to open place, head never in Ren robe */
    const L=layout862(b),g=guestPos862(b);
    if(b.id==='market'&&hero.y>=1520&&Math.abs(hero.x-704)<210){hero.x=704;hero.y=1490;hero.face='n';return} /* v1561 saved hero on market arch/door frame moves to open floor on entry */
    /* v1322 live v1321 interior exit bodiless shadows root: first interior draw teleported hero to bottom-edge 704,1680 even from exact saved place, body under bottom HUD/shadow-only at exit; exact open place kept, relocation only when solid/out-of-bounds, spawn at exit 1560 with body+label+gun visible, stride north open */
    if(hero.x>=60&&hero.x<=1348&&hero.y>=280&&hero.y<=1700&&!solid862(hero.x,hero.y,b)&&!_crate1364)return;
    if(hero.x>=60&&hero.x<=1348&&hero.y>=280&&hero.y<=1700){ /* v1332 reload exact1332: walked interior coords kept, solid overlap nudges to nearest open step, never entrance reset */
      if(b.id==='market')for(const[dx,dy]of[[384,224],[-384,224],[384,288],[-384,288],[0,416]] /* v1367 crate-push1367 aisle beyond crate corner */) /* v1363 aisle1363 live v1362 ring on barrel edge: aisle push beyond side barrel, ring on open floor */ /* v1362 aisle1362 crate overlap pushed south-east/west aisle beyond visual crate, ArrowUp stride lane open, ring on floor */
        if(!solid862(hero.x+dx,hero.y+dy,b)){hero.x+=dx;hero.y+=dy;return}
      for(let d=16;d<=640;d+=16)for(const[dx,dy]of[[0,d],[d,d],[-d,d],[0,-d],[d,0],[-d,0]]) /* v1361 push-south1361 saved overlap inside stall pushed south past crate front first, search 640 not 240 (stall depth 370) */
        if(!solid862(hero.x+dx,hero.y+dy,b)){hero.x+=dx;hero.y+=dy;return}}
    for(const [px,py] of [[704,1490] /* v1560 entry landing on open floor north of arch, never on arch edge */,[574,1540],[834,1540],[704,1460],[480,1500],[928,1500],[574,1620],[834,1620]])
      if(!solid862(px,py,b)&&dist(px,py,L.keeper[0],L.keeper[1])>115&&dist(px,py,g.x,g.y)>115){hero.x=px;hero.y=py;hero.face='n';return}
    hero.x=704;hero.y=1490;hero.face='n';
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
    try{const _ks1833=window.__npcMotion1809&&window.__npcMotion1809.insideStateFor&&window.__npcMotion1809.insideStateFor(b.id);if(_ks1833){L.keeper[0]=_ks1833.x;L.keeper[1]=_ks1833.y}}catch(e){} /* v1833 keeper cycle position synced before depth sort/label, Kai inside visible in cycle not stale counter spot */
    const ents=[];let keeperBody1398=false,guestBody1398=false; /* v1398 npc1398 label only after body drew */
    ents.push({y:L.keeper[1],f:()=>{ /* v1332 Ren keeper body1332: mature detailed NPC body final draw in city interiors, never label-only/unseen keeper; attached contact shadow in mature draw */
      keeperBody1398=!!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(L.keeper[0],L.keeper[1],b.id,'',1,false));
      if(!keeperBody1398&&window.__drawInteriorNpcEarly1400)keeperBody1398=!!window.__drawInteriorNpcEarly1400(L.keeper[0],L.keeper[1],b.id,1,false); /* v1400 npc1400 correct 4x3 cell before danger module, no giant crop/label-only */
      /* v1401 npc1401 old fallback deleted: label only with real body */}});
    ents.push({y:gp.y,f:()=>{ /* v1332 guest detailed body1332: Darya mature detailed body, attached shadow, label glued */
      const st=guestErrandState729(b);
      try{if(window.__gait1775)window.__gait1775.before('guest:'+b.id,gp.x,gp.y,false)}catch(e){} /* v1820 guest footprints under body */
      const _bob1820=gp.walking?-Math.abs(Math.sin(gp.phase*6.28))*3:Math.sin(T*2.2+gp.idx)*1.6; /* v1820 alive walk bob / breathing, feet shadow stays planted */
      guestBody1398=!!(window.__drawMatureInteriorNpc1297&&window.__drawMatureInteriorNpc1297(gp.x,gp.y+_bob1820,'guest','',gp.dir,gp.walking));
      if(!guestBody1398&&window.__drawInteriorNpcEarly1400)guestBody1398=!!window.__drawInteriorNpcEarly1400(gp.x,gp.y+_bob1820,'guest',gp.dir,gp.walking,gp.phase);
      /* v1401 npc1401 old fallback deleted */}});
    window.__heroDepth1373=L.g.solids.some(r=>hero.x>px862(r[0])-40&&hero.x<px862(r[2])+40&&hero.y>py862(r[1])&&hero.y<py862(r[3])+64); /* v1389 crate1389 live v1386 hero over crate: depth-sort before front piece until feet clear south edge+64 */ /* v1363 depth1373 live v1360 hero over stall: behind-stall hero depth-sorts before stall front piece, index repaint never over fruit box */
    ents.push({y:hero.y,f:()=>{x.save();
      x.translate(hero.x,hero.y);
      x.scale(1,1) /* v1373 hero/NPC same interior scale */ /* v1322 interior hero scale 88/96 exact repaint scale, single stable body */ /* v1320 interior hero scale 96/96: single detailed walking body matches keeper, never giant pillar/double */;
      x.translate(-hero.x,-hero.y);
      if(window.__heroDepth1373){x.globalAlpha=1;try{drawHeroRing();drawHero(1)}finally{x.globalAlpha=1}} /* v1441 hero opaque behind furniture too, depth order only, never ghost fade */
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
    const _plates1833=[[L.keeper[0]+((window.__npcHeadShift1386||{})[b.id]||0),L.keeper[1]-118, /* v1374 ren-label1374 live v1373 Ren label detached high: plate centre 18px above 104px head */b.npc,keeperBody1398],[gp.x+((window.__npcHeadShift1386||{}).guest||0),gp.y-118,guestOf721(b).name,guestBody1398]];if(Math.abs(_plates1833[0][0]-_plates1833[1][0])<210&&Math.abs(_plates1833[0][1]-_plates1833[1][1])<44)_plates1833[1][1]=_plates1833[0][1]-44; /* v1833 keeper/guest plates never overlap */
    for(const [nx,ny,nt,body1398] of _plates1833){if(!body1398)continue; /* v1398 npc1398 no label without body */
      const _stamp1369=window.__npcLabelStamp1369||(window.__npcLabelStamp1369={});const _sk1837=b.id+'|'+nt;if(_stamp1369[_sk1837]===T)continue;_stamp1369[_sk1837]=T; /* v1837 plate stamp per building+identity, same-name guest elsewhere never suppresses body label */ /* v1369 npc-label1369 single frame stamp same as hero, never double plate */
      x.save();const _z1458=(typeof camera==='function'?camera().z:1)||1,_fs1458=Math.round((innerWidth<innerHeight?16:15) /* v1839 live v1837 keeper/guest/Kian labels tiny absent *//_z1458*10)/10 /* v1834 keeper/guest plate readable, glued above head */ /* v1461 proportional keeper/guest plate */; /* v1458 root: this direct keeper/guest plate was 11 world px, never reached by v1457 main-label counter-scale: 16 CSS/8.3 backing landscape, 7.3 CSS portrait, tiny live v1457. Counter-scale to 20 CSS px like hero plate. */ x.font='900 '+_fs1458+'px Vazirmatn,Tahoma';const _nwKey1396=nt+'|'+_fs1458+'|'+((document.fonts&&document.fonts.check&&document.fonts.check('900 '+_fs1458+'px Vazirmatn','رن'))?'F':'f');const _nw=(window.__npcLabelW1380||(window.__npcLabelW1380={}))[_nwKey1396]||(window.__npcLabelW1380[_nwKey1396]=Math.max(_fs1458*3,x.measureText(nt).width+_fs1458*1.05)); /* v1396 label1396 Ren plate showed only one letter: width cached pre-font/too narrow; font-state key + minimum plate width, full name always fits */ /* v1365 npc-label1365 FPS: plate width cached, no measureText per frame at FPS3-5 */
      x.fillStyle='rgba(26,18,48,.9)';x.strokeStyle=b.acc||'#d4af37';x.lineWidth=2;
      /* v1819 live v1818: keeper/guest plate clamped to view top
         while the body was north of the view = floating Sara/Bram
         label + shadow ellipse, no body. Plate is glued to the
         body or hidden this frame, never clamp-displaced. */
      if(viewBox&&(ny<viewBox.y0-4||ny+118>viewBox.y1+160||nx<viewBox.x0-_nw/2||nx>viewBox.x1+_nw/2))continue;
      const _cx=nx,_cy=ny;
      x.beginPath();x.roundRect(_cx-_nw/2,_cy-_fs1458*.75,_nw,_fs1458*1.5,_fs1458*.4);x.fill();x.stroke(); /* v1458 plate scales with counter-scaled font */
      x.fillStyle='#ffe9a8';x.textAlign='center';x.textBaseline='middle';try{const _tr1839=x.getTransform&&x.getTransform();if(_tr1839&&_tr1839.a<0){x.translate(2*_cx,0);x.scale(-1,1)}}catch(_){} /* v1839 guest label reversed under flipped transform */ x.fillText(nt,_cx,_cy+1);x.restore()} /* v1286 market interior persists: keeper/guest/companion fault never erases the room */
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
      if(dk<215&&dk<=dg)return{type:'keeper',b:curB,x:L.keeper[0],y:L.keeper[1],tx:L.keeper[0], /* v1835 identity carried */ /* v1820 talk near only */
        ty:L.keeper[1]+92,label:'✋ صحبت با '+curB.npc};
      if(dg<200)return{type:'guest721',tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guestOf721(curB).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      return null; /* v1814 live v1813: far go-to Sara/Bram replaced the
         exit button deep inside; talk near only, exit is its own
         always-available separate button */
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
    extraButton:false,layout:layout862,solid:solid862,solidFurn:(px,py,b)=>solid862(px,py,b,true), /* v1510 movement furniture collision export */
    guestPos:guestPos862};
})();
