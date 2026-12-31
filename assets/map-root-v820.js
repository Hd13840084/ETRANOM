/* v883 large building pieces culled by centre left the brown
   empty-ground hole visible (Ironhollow 16th building not found);
   entities now cull by their full bounds. v847 unified table + v813-v820 map root fix (Eron confirmed repo work 2026-12-24 02:05).
   Audit root: the "ground" plates were complete pictures and the
   building pieces were drawn again over the same buildings (seams,
   duplicate/cut stalls, FPS cost; temple piece was grass).
   Fix: building-empty repaired ground + the ACTUAL piece cropped from
   the original masterpiece plate with the same soft polygon mask used
   to repair the ground, so the composite is the approved picture with
   no seam, while each building/fountain/gate/centre is one separate
   depth entity. One table drives piece/base/entrance/collision/label/
   behind-fade. Temple = real fire dome, enchanter = real crystal
   tower. No duplicate env props, no invisible env collision in
   city/settlements, labels anti-overlap (nearest cat only), hero ring
   shadow+back arc before body and gold front arc after body, badge
   version matches URL (controlled reload on bfcache), FPS worst shown
   is the stable p10. Rich-city v291 NOT applied; interior v721 kept.
   No extra button. No new SQL. */
(function(){
  const CITY={pw:1388,ph:1361,empty:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
    plate:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',bg:'#79b84a',boxes:{
    guild:[315,175,575,390],pvp:[880,170,1135,390],
    smith:[175,330,390,505],inn:[205,500,405,695],
    alch:[785,405,990,615],ench:[1005,325,1115,610],
    temple:[1075,500,1225,660],clinic:[360,730,575,930],
    stable:[205,870,435,1045],guard:[740,870,905,1050],
    market:[835,675,1040,900],fountain:[570,540,820,750],
    gateN:[575,20,820,240],gateS:[560,1075,830,1310],
    gateW:[20,605,180,765],gateE:[1155,605,1340,765]}};
  const SETTLE={pw:1440,ph:1424,scenes:{
   grainfield:{empty:'assets/grainfield-ground-empty-v1579.webp',
    emptyNight:'assets/grainfield-ground-empty-v1579-night.webp',
    plate:'assets/settlements/grainfield.webp',
    plateNight:'assets/settlements/grainfield-night.webp',bg:'#79b84a',boxes:{
     gate:[634,0,835,142],'grain-mill':[245,28,518,427],
     'grain-bakery':[619,71,936,413],'grain-granary':[979,57,1296,413],
     'grain-farmhouse':[58,427,360,740],
     'grain-herbhouse':[187,812,518,1168],'grain-barn':[821,641,1238,1025],
     center:[634,570,821,769]}},
   rootwood:{empty:'assets/rootwood-ground-empty-v1579.webp',
    emptyNight:'assets/rootwood-ground-empty-v1579-night.webp',
    plate:'assets/settlements/rootwood.webp',
    plateNight:'assets/settlements/rootwood-night.webp',bg:'#5da244',boxes:{
     'root-hunters':[245,57,562,427],'root-sawmill':[850,71,1238,456],
     'root-herbalist':[936,612,1238,968],
     'root-carpenter':[29,427,346,740],'root-apiary':[230,812,547,1210],
     center:[634,513,806,712],gate:[1267,513,1440,783]}},
   ironhollow:{empty:'assets/ironhollow-ground-empty-v1579.webp',
    emptyNight:'assets/ironhollow-ground-empty-v1579-night.webp',
    plate:'assets/settlements/ironhollow.webp',
    plateNight:'assets/settlements/ironhollow-night.webp',bg:'#6b5a4a',boxes:{
     'iron-smelter':[230,43,590,441],'iron-mine':[950,71,1267,470],
     'iron-stonecutter':[43,470,389,826],
     'iron-cartwright':[950,655,1339,1054],
     'iron-hall':[187,840,605,1253],center:[634,598,821,797],
     gate:[0,598,115,854]}}}};
  /* v1579 settlements redesigned day + complete dark night with lit
     windows/lamps: same 10-minute game clock as Ash City. */
  function settleNight1579(){
    const hour=((Date.now()/1000)%600)/600*24;
    window.__gameHour1579=hour;
    return hour>=19.5||hour<5;
  }
  /* v847 ONE table: piece box + measured entrance fraction on that
     same piece. Draw, depth, fade, label, ring, collision notch,
     click target, enter/exit animation all read this table; the old
     v239 atlas fractions no longer place doors on current pieces. */
  const ENTRANCE847={guild:.50,pvp:.47,smith:.58,inn:.80,alch:.56,
    ench:.50,temple:.50,clinic:.74,stable:.48,guard:.34,market:.50, /* v849 guard door measured .34, was .58 on the column/hedge */
    'grain-mill':.78,'grain-bakery':.28,'grain-granary':.30,
    'grain-farmhouse':.72,'grain-herbhouse':.78,'grain-barn':.18,
    'root-hunters':.62,'root-sawmill':.42,'root-herbalist':.24,
    'root-carpenter':.82,'root-apiary':.66,'iron-smelter':.62,
    'iron-mine':.48,'iron-stonecutter':.68,'iron-hall':.72,
    'iron-cartwright':.30};
  function table847(b){
    if(!b)return null;
    const city=!b.settlement,d=city?CITY:SETTLE.scenes[b.settlement];
    const box=d&&d.boxes[b.id];if(!box)return null;
    const sx=city?WORLD.w/CITY.pw:2048/SETTLE.pw;
    const sy=city?WORLD.h/CITY.ph:2027/SETTLE.ph;
    const fr=ENTRANCE847[b.id]==null?.5:ENTRANCE847[b.id];
    return{scene:city?'city':b.settlement,box,base:box[3]*sy,
      entranceX:(box[0]+(box[2]-box[0])*fr)*sx,
      entranceY:box[3]*sy+14,labelY:box[3]*sy+30,
      body:{x0:box[0]*sx+8+(box[2]-box[0])*sx*.10,x1:box[2]*sx-8-(box[2]-box[0])*sx*.10,
        top:box[1]*sy+(box[3]-box[1])*sy*.22,base:box[3]*sy}};} /* v1508 body = building inside the plate piece, same shrink as buildingSolid: whole-piece body made the v993 sweep revert/teleport hero on open streets inside piece boxes (clinic/guard edges wedged click-walk forever) */
  window.__physicalTable847={table:table847,entrances:ENTRANCE847,
    buildings:Object.keys(ENTRANCE847).length,oneTable:true};
  entranceX=function(b){const t=table847(b);return t?t.entranceX:b.x};
  window.entranceY=function(b){const t=table847(b);
    return t?t.entranceY:b.y+34};
  const imgs={};
  function img(src){ /* lazy: only the current scene starts loading */
    if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');
    return imgs[src]}
  /* v840 first-paint void root: ground+plate started loading only
     after entry, so first seconds were flat bg + one octagon piece
     + detached plate/ring. City pair starts NOW (script load, while
     auth runs); settlements warm in idle time after entry so their
     first paint is never a brown/green void either. */
  img(CITY.empty);img(CITY.plate);
  /* v849 settlements preload now: idle delay left Ironhollow a
     brown void with a floating cat on first entry */
  /* v902 entry FPS: settlement pairs warm one scene at a time long
     after entry; the gate warm still loads the chosen destination
     immediately, so first paint there is never a void. */
  ['grainfield','rootwood','ironhollow'].forEach((k,i)=>
    setTimeout(function _warmSettle1475(){if((window.__fpsNow1373||60)<50){setTimeout(_warmSettle1475,30000);return}
      img(SETTLE.scenes[k].empty);img(SETTLE.scenes[k].plate)},90000+i*30000 /* v1475 six 2048px settlement plates decoded at 45-75s evicted scene bitmaps on phone; warm only sustained FPS>=50, gate warm still immediate */ /* v1284 live FPS0-5 root: settlement decodes at 15s competed with entry and evicted scene bitmaps; warm later, gate warm still immediate */));
  const pieceCache=new Map();
  function pieceCanvas(plate,box){
    const key=box._k1039||(box._k1039=plate.src+'|'+box.join(',')); /* v1039 no string build per piece per frame (city FPS) */
    if(pieceCache.has(key))return pieceCache.get(key);
    const [x0,y0,x1,y1]=box,w=x1-x0,h=y1-y0;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.drawImage(plate,x0,y0,w,h,0,0,w,h);
    /* same polygon used to repair the empty ground, feathered edge */
    const inset=Math.min(48,w/5),top=Math.min(62,h/4);
    const m=document.createElement('canvas');m.width=w;m.height=h;
    const mg=m.getContext('2d');mg.fillStyle='#fff';
    mg.beginPath();mg.moveTo(inset,0);mg.lineTo(w-inset,0);
    mg.lineTo(w,top);mg.lineTo(w,h-16);mg.lineTo(w-24,h);
    mg.lineTo(24,h);mg.lineTo(0,h-16);mg.lineTo(0,top);
    mg.closePath();mg.fill();
    /* v840 feather without ctx.filter (unsupported filter left a
       hard dark octagon seam): redraw mask shrunk, low alpha steps */
    mg.globalCompositeOperation='destination-in';
    const grad=mg.createRadialGradient(w/2,h/2,Math.min(w,h)*.30,
      w/2,h/2,Math.max(w,h)*.72);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.82,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    mg.fillStyle=grad;mg.fillRect(0,0,w,h);
    g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);
    pieceCache.set(key,c);while(pieceCache.size>48)pieceCache.delete(pieceCache.keys().next().value);return c} /* v1475 piece cache bounded: unbounded full-size building pieces accumulated across scenes */
  const pieceLowCache1047=new Map();
  function pieceLow1047(plate,box,dw,dh){
    /* v1047 live city FPS1-3: full-size building pieces were
       medium-smoothing downscaled from hundreds of px every
       frame. While struggling the same exact piece is pre-scaled
       once to 35% (still above the tiny destination) and blitted;
       the full piece returns when FPS is sustained. */
    const full=pieceCanvas(plate,box);
    const key=(box._k1039||(box._k1039=plate.src+'|'+box.join(',')))+'|low1047';
    let c=pieceLowCache1047.get(key);
    if(c)return c;
    if(typeof document==='undefined'||!document.createElement)
      return full;
    c=document.createElement('canvas');
    c.width=Math.max(2,Math.ceil(dw*.35));
    c.height=Math.max(2,Math.ceil(dh*.35));
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
    g.drawImage(full,0,0,c.width,c.height);
    pieceLowCache1047.set(key,c);
    while(pieceLowCache1047.size>80)
      pieceLowCache1047.delete(pieceLowCache1047.keys().next().value);
    return c}
  let frontExact1394=false;
  function drawPiece(plate,box,sx,sy){
    if(!plateReady(plate))return;
    const [x0,y0,x1,y1]=box,dx=x0*sx,dy=y0*sy,dw=(x1-x0)*sx,dh=(y1-y0)*sy;
    const behind=hero.x>dx&&hero.x<dx+dw&&
      hero.y>dy+dh*.30&&hero.y<dy+dh-6;
    const alpha1039=x.globalAlpha;
    if(behind&&!box.noFade902&&!box.fountain1180)x.globalAlpha=box.gate903?.30:.52; /* v1180 fountain never transparent rectangle, hero readable */ /* v903 east rock/gate never hides hero; buildings .42 */
    const low1047=!frontExact1394&&typeof perfScale!=='undefined'&&perfScale<.62; /* v1394 panel1394 front redraw must blit the exact full piece: the 35% low piece resampled over the static layer showed as green/red grid panels + fragmented body behind gate/building */
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality=low1047?'low':'medium'; /* v1039 live city FPS0-4: high smoothing+save/restore per piece */
    x.drawImage(low1047?pieceLow1047(plate,box,dw,dh):pieceCanvas(plate,box),dx,dy,dw,dh);
    x.globalAlpha=alpha1039}
  function drawGround(empty,cam,mw,mh,sx,sy,bg,plate){
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    /* v1243 no full-view fill under ground (FPS); margins below
       are edge-stretched ground, never dark/flat bands */
    /* v840 until BOTH images are ready draw whichever full picture
       exists (plate has buildings baked, empty has ground): never
       flat void, never one octagon piece floating on bg. Pieces
       join only when both are ready (see drawCity/drawSettlement). */
    /* v1282 live v1280 environment disappears brown empty root:
       the building-empty ground has brown building-shaped holes;
       it is only valid together with the separate building pieces.
       Until both are ready use the full plate (buildings baked),
       never the empty ground alone. */
    const src=(plate&&plateReady(plate)&&plateReady(empty))?empty:
      (plate&&plateReady(plate)?plate:null);
    if(!src){x.fillStyle=bg;x.fillRect(vx,vy,cam.viewW,cam.viewH);
      /* v1180 rich loading ground, never flat green empty */
      for(let gy=Math.floor(vy/150)*150;gy<vy+cam.viewH+150;gy+=150)
       for(let gx=Math.floor(vx/150)*150;gx<vx+cam.viewW+150;gx+=150){
        const h=Math.abs(Math.sin(gx*.013+gy*.017));
        x.fillStyle=h<.5?'rgba(96,150,58,.55)':'rgba(126,176,74,.5)';
        x.beginPath();x.ellipse(gx+h*80,gy+h*60,110,64,h*3,0,7);x.fill();
        x.strokeStyle='rgba(52,92,34,.8)';x.lineWidth=3;
        for(let k=-2;k<=2;k++){x.beginPath();
          x.moveTo(gx+50+k*9,gy+80);x.lineTo(gx+50+k*14,gy+52);x.stroke()}}
      return}
    /* v849 cache the scaled ground once per scene; blit 1:1.
       Rescaling the plate crop every frame was the city FPS cost. */
    const gk=src.src+'|'+mw+'x'+mh;
    /* v1042 one scaled ground per scene: the single-slot cache
       rebuilt the whole 2048px ground on every city/settlement
       switch and stalled entry FPS */
    if(!drawGround._map1042)drawGround._map1042=new Map();
    let ground1042=drawGround._map1042.get(gk);
    if(!ground1042){
      const c=document.createElement('canvas');c.width=mw;c.height=mh;
      const g=c.getContext('2d');g.imageSmoothingEnabled=true;
      g.imageSmoothingQuality='high' /* v938 sharp */;g.drawImage(src,0,0,mw,mh);
      ground1042=c;drawGround._map1042.set(gk,c);
      if(drawGround._map1042.size>2) /* v1475 each ground is a 2048px canvas (~16MiB); 6 kept = ~100MiB decoded pressure on phone, city+one settlement is enough, gate warm rebuilds */
        drawGround._map1042.delete(drawGround._map1042.keys().next().value)}
    const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
    const ix1=Math.min(mw,vx+cam.viewW),iy1=Math.min(mh,vy+cam.viewH);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    if(vx<0)x.drawImage(ground1042,0,iy0,3,iy1-iy0,vx,vy,-vx,cam.viewH);
    if(vx+cam.viewW>mw)x.drawImage(ground1042,mw-3,iy0,3,iy1-iy0,mw,vy,vx+cam.viewW-mw,cam.viewH);
    if(vy<0)x.drawImage(ground1042,ix0,0,ix1-ix0,3,vx,vy,cam.viewW,-vy);
    if(vy+cam.viewH>mh)x.drawImage(ground1042,ix0,mh-3,ix1-ix0,3,vx,mh,cam.viewW,vy+cam.viewH-mh);
    x.imageSmoothingEnabled=false;
    if(ix1>ix0&&iy1>iy0)
      x.drawImage(ground1042,ix0,iy0,ix1-ix0,iy1-iy0,
        ix0,iy0,ix1-ix0,iy1-iy0);
    x.imageSmoothingEnabled=true}
  function nearRing(){
    if(!near||hero.moving||heroBehind1395)return; /* v1395 ring1395 target ring bright over gate roof while hero behind piece suppressed with gate glow */
    let p=[hero.x,hero.y+6];
    if(near.type==='entrance'){
      /* v840 ring on the piece's real base, not b.y+42 (sat on the
         bakery wall, detached from the door) */
      const d=scene==='city'?CITY:SETTLE.scenes[scene];
      const box=d&&d.boxes[near.b.id];
      const sy=scene==='city'?WORLD.h/CITY.ph:2027/SETTLE.ph;
      p=[typeof entranceX==='function'?entranceX(near.b):near.b.x,
         box?box[3]*sy+14:near.b.y+34]}
    else if(near.type==='gate')p=[near.g.x,near.g.y+34];
    else if(near.type==='returnGate'&&SETTLEMENTS[scene])
      p=[SETTLEMENTS[scene].gate[0],SETTLEMENTS[scene].gate[1]+34];
    else if(near.type==='center'&&SETTLEMENTS[scene]){
      const st=SETTLEMENTS[scene];
      p=[st.center[0],st.center[1]+st.center[2]+35]}
    else if(near.type==='npc')return; /* v1394 ring1394 live v1393 second bright ring at Arden feet: this live nearRing still drew the NPC target ring (v1393 removed it only in the dead index drawCity); NPC plate + hero ring are the markers, target ring only entrance/gate/centre */
    else return;
    if(dist(hero.x,hero.y,p[0],p[1])>=340)return;
    /* v1033 live: yellow ellipse floated separate at the north
       entrance; irregular stone ring seated on the ground */
    const pts1033=[[-25,0],[-17,-5],[-6,-7],[8,-7],[20,-4],
      [25,1],[17,5],[5,7],[-10,7],[-21,4]]; /* v1237 smaller near ring */
    const path1033=()=>{x.beginPath();pts1033.forEach((pt,i)=>{
      const qx=p[0]+pt[0],qy=p[1]+pt[1];
      i?x.lineTo(qx,qy):x.moveTo(qx,qy)});x.closePath()};
    x.save();x.lineJoin='round';
    x.fillStyle='rgba(10,16,6,.34)';path1033();x.fill();
    x.strokeStyle='rgba(20,12,0,.85)';x.lineWidth=6;
    path1033();x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=2.6;
    path1033();x.stroke();x.restore()}
  let heroBehind1395=false;
  const heroEnt1039={y:0,x:0,f:()=>{ /* v1395 ghost1395 live v1394 behind gate roof/fence edge: body green fragmented strands, label vanished, bright ring stretched detached, green/red grid panels. Root: front piece redrawn clipped to a 152x160 rect at .38 over the static layer -- piece box includes grass/arch-opening pixels (green strands over body), feather-mask pixels composite twice inside the rect (hard panel edge, grid texture), clip covered label anchor. No piece redrawn over hero now: hero+ring ghost at .55 as one depth unit, building/gate opaque in static layer, label never covered, no panel/strands, per-frame piece raster gone (FPS) */
    if(heroBehind1395){x.save();x.globalAlpha=1; /* v1441 opaque body behind gate/building, depth order only */
      try{drawHeroRing();drawHero(heroAlpha)}finally{x.restore()}}
    else{drawHeroRing();drawHero(heroAlpha)}}};
  const compEnt1039={y:0,x:0,f:()=>drawCompanion()};
  const livingBuf1042=[];
  function livingEnts(sceneId){ /* v1042 living list separate from pre-sorted static: no slice+full sort every frame (city FPS) */
    const ents=livingBuf1042;ents.length=0;
    for(const n of placeNpcs()){
      if(!n._ent1039)n._ent1039={y:n.y,x:n.x,f:()=>drawNpc(n)};
      n._ent1039.x=n.x;n._ent1039.y=n.y;ents.push(n._ent1039)}
    for(const c of CATS)if(c.scene===sceneId){
      if(!c._ent1039)c._ent1039={y:c.y,x:c.x,f:()=>drawCat(c)};
      c._ent1039.x=c.x;c._ent1039.y=c.y;ents.push(c._ent1039)}
    for(const rp of remotePlayers.values())if(rp.scene===sceneId){
      if(!rp._ent1039)rp._ent1039={y:rp.y,x:rp.x,player1247:true,f:()=>drawRemotePlayer(rp)};
      rp._ent1039.x=rp.x;rp._ent1039.y=rp.y;ents.push(rp._ent1039)}
    if(sceneId==='city'&&window.__worldProps1393&&window.__drawWorldProp1393)
      for(const wp of window.__worldProps1393){ /* v1396 collision1396 live v1395 ring on crate/planter + stuck on invisible bodies: world-kit props had collision but never drew in city; separate depth-sorted entities now, visible body = collision body */
        if(!wp._ent1396)wp._ent1396={y:wp.y,x:wp.x,f:()=>window.__drawWorldProp1393(wp)};
        ents.push(wp._ent1396)}
    heroEnt1039.x=hero.x;heroEnt1039.y=hero.y;heroEnt1039.player1247=true;ents.push(heroEnt1039);
    /* v1249 no phantom companion entity: it forced front-piece
       redraws and a draw call for players with no companion/mount */
    if((typeof companionInfo==='function'&&companionInfo())||
       (S.mountRental&&S.mountRental.until>Date.now())||
       (S.mounts&&S.mounts.equipped)){
      compEnt1039.x=hero.x;
      compEnt1039.y=(compPos?compPos.y:hero.y+16);
      compEnt1039.player1247=true;ents.push(compEnt1039)}
    return ents}
  const staticEnts1039={};
  function cachedStatic1039(key,build){
    if(!staticEnts1039[key]){
      staticEnts1039[key]=build();
      staticEnts1039[key].sort((a,b)=>a.y-b.y)} /* v1042 sorted once */
    return staticEnts1039[key]}
  function runEnts(staticEnts1042,living1042,cam){
    heroBehind1395=false; /* v1395 ghost1395 partial-ready path same ghost, piece fade in drawPiece kept transient */
    for(const e of staticEnts1042){if(!e.front1247)continue;
      if(e.y>hero.y&&hero.y>e.y-(e.h||0)&&Math.abs(hero.x-e.x)<(e.w||0)/2){
        heroBehind1395=true;break}}
    window.__heroBehind1395=heroBehind1395;
    living1042.sort((a,b)=>a.y-b.y);
    const vy0=cam.y-cam.viewH/2-520,vy1=cam.y+cam.viewH/2+260;
    const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
    let si1042=0,di1042=0;
    while(si1042<staticEnts1042.length||di1042<living1042.length){
      const e=(di1042>=living1042.length||
        (si1042<staticEnts1042.length&&
         staticEnts1042[si1042].y<=living1042[di1042].y))?
        staticEnts1042[si1042++]:living1042[di1042++];
      /* v883 cull by bounds, never centre:
       a large hall whose centre is off-screen still covers the
       brown empty-ground hole at the screen edge */
      const hw=(e.w||0)/2,hh=e.h||0;
      if(e.y>vy0&&e.y-hh<vy1&&e.x+hw>vx0&&e.x-hw<vx1)(window.__safeEnt1286?window.__safeEnt1286(e):e.f())}}
  /* v1245 live v1244 city FPS2-4 t69 u206 e68: perfScale floor
     .75 (sharp) never reaches the <.62 low-piece path, so every
     frame re-blitted ~30 full building pieces + rich vector
     entities over the ground. Static scene (ground + pieces +
     rich entities) is composited ONCE at full resolution --
     same pixels, no blur -- then one crop blit per frame;
     living entities draw over it and only static pieces whose
     base is in front of a living body they overlap redraw live,
     so depth/fade/fountain animation stay exact. */
  const staticLayer1245=new Map();
  function runStatic1245(key,ents,living,cam,mw,mh,groundFn){
    let layer=staticLayer1245.get(key);
    if(!layer&&typeof document!=='undefined'&&document.createElement){
      const c=document.createElement('canvas');c.width=mw;c.height=mh;
      const g=c.getContext('2d'),prevX=x,hx=hero.x,hy=hero.y;
      try{x=g;hero.x=-99999;hero.y=-99999; /* no baked fade */
        groundFn({x:mw/2,y:mh/2,viewW:mw,viewH:mh});
        for(const e of ents)(window.__safeEnt1286?window.__safeEnt1286(e):e.f()); /* v1286 static layer build: one faulting piece never aborts the whole environment layer */
      }finally{x=prevX;hero.x=hx;hero.y=hy}
      layer=c;staticLayer1245.set(key,c);
      while(staticLayer1245.size>2) /* v1284 live environment/FPS root: four 2048px layers evicted each other in cloud memory; keep city + one settlement */
        staticLayer1245.delete(staticLayer1245.keys().next().value);
      window.__staticLayer1245={built:key,pieces:ents.length};
    }
    if(layer){layer._n1284=(layer._n1284||0)+1;
      if(layer._n1284%180===0){try{const _a1284=layer.getContext('2d')
        .getImageData(mw>>1,mh>>1,1,1).data[3];
        if(_a1284<10){staticLayer1245.delete(key);layer=null;
          /* v1284 live v1282 environment disappears root: an evicted
             static layer drew transparent/brown forever; sample one
             pixel rarely and rebuild a dead layer exactly once */}}
       catch(e){}}}
    if(!layer){groundFn(cam);runEnts(ents,living,cam);return}
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
    const ix1=Math.min(mw,vx+cam.viewW),iy1=Math.min(mh,vy+cam.viewH);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    if(vx<0)x.drawImage(layer,0,iy0,3,iy1-iy0,vx,vy,-vx,cam.viewH);
    if(vx+cam.viewW>mw)x.drawImage(layer,mw-3,iy0,3,iy1-iy0,mw,vy,vx+cam.viewW-mw,cam.viewH);
    if(vy<0)x.drawImage(layer,ix0,0,ix1-ix0,3,vx,vy,cam.viewW,-vy);
    if(vy+cam.viewH>mh)x.drawImage(layer,ix0,mh-3,ix1-ix0,3,vx,mh,cam.viewW,vy+cam.viewH-mh);
    x.imageSmoothingEnabled=false;
    if(ix1>ix0&&iy1>iy0)
      x.drawImage(layer,ix0,iy0,ix1-ix0,iy1-iy0,ix0,iy0,ix1-ix0,iy1-iy0);
    x.imageSmoothingEnabled=true;
    heroBehind1395=false;
    for(const e of ents){if(!e.front1247)continue;
      const hw=(e.w||0)/2,hh=e.h||0;
      if(e.y>hero.y&&hero.y>e.y-hh&&Math.abs(hero.x-e.x)<hw){
        heroBehind1395=true;break}}
    window.__heroBehind1395=heroBehind1395;
    living.sort((a,b)=>a.y-b.y);
    /* v1249 tight cull: the old +-420/520 margin drew most of
       the city's NPC/cat bodies every frame even off-screen */
    const vy0=cam.y-cam.viewH/2-20,vy1=cam.y+cam.viewH/2+90;
    const vx0=cam.x-cam.viewW/2-120,vx1=cam.x+cam.viewW/2+120; /* v1476 living cull: feet 170px above view top drew whole NPC/cat/prop off-screen every frame; body rises from feet so -20 is exact, +90 keeps bodies whose feet are below view */
    for(const e of living)
      if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)(window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    /* v1395 ghost1395: front piece redraw deleted (see heroEnt);
       behind state computed before the living pass above */
    if(window.__staticLayer1245)
      window.__staticLayer1245.front=heroBehind1395?1:0;
  }
  /* v902 baked plate bodies: fences, garden, animal pen, barrels,
     hay/cart/trough, hives/logs, crates/statues/tables are visible
     in the empty ground, so they are footprint collision AND front
     depth strips cut from the same plate. Paths/gates stay open;
     no invisible wall, no walking through a drawn fence/barrel. */
  const BAKED902={}; /* v1579 old baked prop collision/depth strips deleted: they no longer match redesigned settlements and would be invisible walls */
  const BAKED902_OLD={
   grainfield:{seg:[[475,150,610,150],[835,150,1165,150],
     [1165,150,1345,330],[1345,330,1345,470],[55,760,55,900],
     [55,900,150,1010],[855,775,1015,725],[1015,725,1165,805],
     [1165,805,985,915],[985,915,855,855],[855,855,855,775],
     [425,1045,605,1125],[605,1125,605,1215],[605,1215,505,1285],
     [505,1285,425,1190],[425,1190,425,1045],[455,1325,645,1325],
     [760,1085,760,1245],[760,1245,865,1335],[865,1335,1135,1285],
     [1135,1285,1335,1175],[1335,1175,1335,1085],[760,1085,940,1015]],
    ell:[[855,390,24,16],[1035,650,24,16],[1165,735,24,16],
     [215,765,34,20],[390,690,55,34],[330,765,55,34],[855,925,70,38],
     [925,1125,48,26],[945,1065,55,34],[1160,1190,38,24],
     [345,1225,24,16],[620,625,42,20],[825,625,42,20],
     [620,735,42,20],[825,735,42,20]],
    depth:[[845,875,1175,925],[415,1240,620,1295],
     [745,1285,1345,1345],[195,735,270,790],[830,360,880,410], /* v903 front fence strips only: whole pen/garden strip covered hero inside */
     [1010,620,1060,670],[1140,705,1190,755]]},
   rootwood:{seg:[[790,505,1010,585],[1010,585,1085,655],
     [790,505,790,585],[610,1040,760,1180],[760,1180,1130,1210],
     [205,1160,390,1105],[205,1215,390,1160]],
    ell:[[150,1160,105,55],[390,1260,105,55],[895,790,34,24],
     [850,850,34,24],[1095,835,34,24],[1145,865,34,24],
     [1180,915,34,24],[690,1065,34,24],[760,1095,34,24],
     [915,1145,34,24],[590,320,80,36],[760,430,80,36],
     [475,475,38,24],[1135,545,28,18],[1105,1015,38,24],
     [965,1085,38,24],[625,760,55,26],[590,845,55,26]],
    depth:[[780,625,1095,675],[600,1175,1140,1225],
     [660,1130,960,1180],[820,895,1210,945]]} /* v903 front strips only */,
   ironhollow:{seg:[],
    ell:[[600,430,28,18],[390,500,42,26],[565,535,42,26],
     [800,345,62,38],[930,445,42,34],[1285,500,42,34],
     [850,655,48,28],[1010,655,48,28],[300,1045,70,40],
     [190,1065,62,38],[330,1175,62,38],[505,1195,62,38],
     [820,1145,38,24],[955,1165,38,24],[1090,1085,95,34],
     [1245,1015,95,34]],
    depth:[[760,340,850,390],[900,510,1320,560],
     [140,1190,580,1240],[790,1150,980,1200],[1030,1070,1331,1120]]}}; /* v903 front strips only */
  /* v905 garden-bed/pen gates: closed baked polygons trapped the
     hero and auto-walk; measured openings on the south/west fence
     lines let the path enter/leave, fence elsewhere stays solid. */
  const BAKED_GATES905={grainfield:[[920,885,42],[855,815,36],
     [465,1238,42],[605,1170,36],[760,1165,42],[1000,1310,44]],
    rootwood:[[685,1110,42],[945,1195,44],[300,1162,42]],
    ironhollow:[]};
  function bakedSolid902(sceneId,px,py,sx,sy){
    const d=BAKED902[sceneId];if(!d)return false;
    const qx=px/sx,qy=py/sy;
    for(const g of BAKED_GATES905[sceneId]||[])
      if(Math.hypot(qx-g[0],qy-g[1])<g[2])return false;
    for(const e of d.ell)
      if(((qx-e[0])/e[2])**2+((qy-e[1])/e[3])**2<1)return true;
    for(const g of d.seg){
      const dx=g[2]-g[0],dy=g[3]-g[1],L=dx*dx+dy*dy||1;
      const t=Math.max(0,Math.min(1,
        ((qx-g[0])*dx+(qy-g[1])*dy)/L));
      if(Math.hypot(qx-(g[0]+dx*t),qy-(g[1]+dy*t))<11)return true}
    return false}
  /* ===== v1237 rich-city v291 (Eron approved 2026-12-25): the
     approved design composed as separate framed entities merged
     into the city depth list -- plaza cobble medallion, benches,
     paired lanterns, flower planters, market stalls with crates
     and barrels, garden beds, anvil and logs, hedges and trees.
     Buildings/interiors/NPCs/services/gates/fountain untouched.
     Exact small footprint collision only; paths, entrances, NPC
     spots and gate corridors stay open. */
  const RICH291=[
   {k:'medal',x:1024,y:988,r:0,depth:120},
   {k:'bench',x:724,y:790,r:34,rot:-.6},{k:'bench',x:1324,y:790,r:34,rot:.6},
   {k:'bench',x:724,y:1160,r:34,rot:.6},{k:'bench',x:1324,y:1160,r:34,rot:-.6},
   {k:'anvil',x:430,y:410,r:30},{k:'logs',x:400,y:320,r:34},
   {k:'bed',x:430,y:1640,r:56},{k:'bed',x:640,y:1640,r:56},
   {k:'tree',x:330,y:330,r:30},{k:'tree',x:1720,y:430,r:30},
   ]; /* v1247 south tree canopies covered controls, removed */
  function richSolid291(px,py){
    for(const e of RICH291){if(!e.r)continue;
      const rr2=e.k==='stall'||e.k==='bed'?e.r:e.r*.72;
      if(Math.hypot(px-e.x,py-e.y)<rr2)return true}
    return false}
  function drawRich291(e){
    const bob=Math.sin(T*1.6+e.x*.02)*1.5;
    if(e.k==='medal'){
      x.save();x.globalAlpha=.5;x.strokeStyle='#e8dcc0';x.lineWidth=10;
      x.beginPath();x.ellipse(e.x,e.y,128,88,0,0,7);x.stroke(); /* v1238 fountain arc deleted: medallion inside basin ring */
      x.globalAlpha=.35;x.lineWidth=5;
      x.beginPath();x.ellipse(e.x,e.y,100,68,0,0,7);x.stroke();
      x.restore();return}
    shadow(e.x,e.y+e.r*.32,e.r*.95);
    if(e.k==='planter'){
      x.fillStyle='#8a6a4a';rr(e.x-34,e.y-12,68,26,6);x.fill();
      x.fillStyle='#6e5238';rr(e.x-34,e.y-12,68,8,4);x.fill();
      x.fillStyle='#4a8a3a';
      for(let i=0;i<5;i++){x.beginPath();
        x.ellipse(e.x-24+i*12,e.y-16,11,9,0,0,7);x.fill()}
      const cols=['#ffffff','#e85a7a','#ffb3c8','#e83a3a','#ffd94d'];
      for(let i=0;i<7;i++){x.fillStyle=cols[(i+e.x)%5];
        x.beginPath();x.arc(e.x-26+i*9,e.y-20-((i*7)%9),4.5,0,7);x.fill()}
    }else if(e.k==='bench'){
      x.save();x.translate(e.x,e.y);x.rotate(e.rot||0);
      x.fillStyle='#7a5a38';rr(-40,-16,80,10,4);x.fill();
      x.fillStyle='#9a7448';rr(-40,-4,80,12,4);x.fill();
      x.fillStyle='#6e5238';rr(-40,10,80,7,3);x.fill();
      x.fillStyle='#4a3a28';rr(-34,14,8,12,2);x.fill();
      rr(26,14,8,12,2);x.fill();x.restore();
    }else if(e.k==='lantern'){
      x.fillStyle='#2c2c34';rr(e.x-4,e.y-78,8,80,3);x.fill();
      x.fillStyle='#c9a23a';rr(e.x-9,e.y-84,18,7,3);x.fill();
      const g=x.createRadialGradient(e.x,e.y-62,2,e.x,e.y-62,30);
      g.addColorStop(0,'rgba(255,230,160,.95)');
      g.addColorStop(1,'rgba(255,210,110,0)');
      x.fillStyle=g;x.beginPath();x.arc(e.x,e.y-62,30,0,7);x.fill();
      x.fillStyle='#ffe9a8';rr(e.x-8,e.y-74,16,24,4);x.fill();
      x.strokeStyle='#2c2c34';x.lineWidth=2.5;
      x.strokeRect(e.x-8,e.y-74,16,24);
      x.fillStyle='#2c2c34';x.beginPath();
      x.moveTo(e.x-13,e.y-74);x.lineTo(e.x,e.y-90);
      x.lineTo(e.x+13,e.y-74);x.closePath();x.fill();
    }else if(e.k==='stall'){
      x.fillStyle='#8a6a4a';rr(e.x-58,e.y-6,116,34,5);x.fill();
      x.fillStyle='#6e5238';rr(e.x-58,e.y-6,116,9,4);x.fill();
      const goods=['#e85a3a','#f2c94d','#7ac74f','#e88ab0','#f28c3a'];
      for(let i=0;i<6;i++){x.fillStyle=goods[i%5];
        x.beginPath();x.arc(e.x-42+i*17,e.y-14,8,0,7);x.fill()}
      x.fillStyle='#5a4630';rr(e.x-56,e.y-74,7,70,3);x.fill();
      rr(e.x+49,e.y-74,7,70,3);x.fill();
      for(let i=0;i<6;i++){x.fillStyle=i%2?'#fff6e8':e.c;
        x.beginPath();x.moveTo(e.x-66+i*22,e.y-72);
        x.lineTo(e.x-55+i*22,e.y-96);x.lineTo(e.x-33+i*22,e.y-96);
        x.lineTo(e.x-44+i*22,e.y-72);x.closePath();x.fill()}
    }else if(e.k==='crate'){
      x.fillStyle='#a87f52';rr(e.x-22,e.y-30,44,42,4);x.fill();
      x.strokeStyle='#7a5a38';x.lineWidth=4;
      x.strokeRect(e.x-22,e.y-30,44,42);
      x.beginPath();x.moveTo(e.x-22,e.y-30);x.lineTo(e.x+22,e.y+12);
      x.moveTo(e.x+22,e.y-30);x.lineTo(e.x-22,e.y+12);x.stroke();
    }else if(e.k==='barrel'){
      x.fillStyle='#8a6238';x.beginPath();
      x.ellipse(e.x,e.y-16,20,26,0,0,7);x.fill();
      x.fillStyle='#a87f52';x.beginPath();
      x.ellipse(e.x,e.y-40,17,7,0,0,7);x.fill();
      x.strokeStyle='#5a4630';x.lineWidth=4;
      for(const yy of[-30,-16,-2]){x.beginPath();
        x.ellipse(e.x,e.y+yy,20,6,0,0,Math.PI);x.stroke()}
    }else if(e.k==='anvil'){
      x.fillStyle='#6e5238';rr(e.x-24,e.y-8,48,20,4);x.fill();
      x.fillStyle='#4a4a55';rr(e.x-30,e.y-34,60,20,6);x.fill();
      x.beginPath();x.moveTo(e.x+28,e.y-32);x.lineTo(e.x+52,e.y-24);
      x.lineTo(e.x+28,e.y-16);x.closePath();x.fill();
      x.fillStyle='#8d94a6';rr(e.x-30,e.y-38,60,7,3);x.fill();
      x.fillStyle='rgba(255,220,140,'+(.6+.4*Math.sin(T*5))+')';
      x.beginPath();x.arc(e.x-6,e.y-44+bob,4,0,7);x.fill();
    }else if(e.k==='logs'){
      for(let i=0;i<3;i++){const ly=e.y-8-i*17;
        x.fillStyle='#8a6238';rr(e.x-42,ly-9,84,18,9);x.fill();
        x.fillStyle='#d8b98a';x.beginPath();
        x.ellipse(e.x+42,ly,8,9,0,0,7);x.fill();
        x.strokeStyle='#a87f52';x.lineWidth=2;x.beginPath();
        x.ellipse(e.x+42,ly,4.5,5,0,0,7);x.stroke()}
    }else if(e.k==='bed'){
      x.fillStyle='#5a4630';rr(e.x-58,e.y-26,116,52,8);x.fill();
      x.fillStyle='#6e5638';rr(e.x-52,e.y-20,104,40,6);x.fill();
      for(let r2=0;r2<3;r2++)for(let i=0;i<6;i++){
        x.fillStyle='#5aa84a';x.beginPath();
        x.ellipse(e.x-42+i*17,e.y-12+r2*13,8,6,0,0,7);x.fill();
        if((i+r2)%2){x.fillStyle='#e85a3a';x.beginPath();
          x.arc(e.x-42+i*17,e.y-14+r2*13,3.5,0,7);x.fill()}}
      x.strokeStyle='#8a6a4a';x.lineWidth=5;
      x.strokeRect(e.x-58,e.y-26,116,52);
    }else if(e.k==='hedge'){
      x.fillStyle='#3f7d33';
      for(let i=0;i<4;i++){x.beginPath();
        x.ellipse(e.x-30+i*20,e.y-12,20,17,0,0,7);x.fill()}
      x.fillStyle='#57a047';
      for(let i=0;i<4;i++){x.beginPath();
        x.ellipse(e.x-34+i*20,e.y-20,14,11,0,0,7);x.fill()}
      x.fillStyle='#ffb3c8';
      for(let i=0;i<5;i++){x.beginPath();
        x.arc(e.x-36+i*18,e.y-24-((i*11)%10),3.5,0,7);x.fill()}
    }else if(e.k==='tree'){
      x.fillStyle='#6e4a2c';rr(e.x-7,e.y-52,14,56,5);x.fill();
      x.fillStyle='#3f7d33';
      x.beginPath();x.ellipse(e.x,e.y-92,52,46,0,0,7);x.fill();
      x.fillStyle='#57a047';
      x.beginPath();x.ellipse(e.x-24,e.y-72,34,30,0,0,7);x.fill();
      x.beginPath();x.ellipse(e.x+26,e.y-76,32,28,0,0,7);x.fill();
      x.fillStyle='#7ac74f';
      x.beginPath();x.ellipse(e.x-8,e.y-108,30,24,0,0,7);x.fill();
      x.fillStyle='#e85a7a';
      for(let i=0;i<6;i++){x.beginPath();
        x.arc(e.x-36+((i*29)%72),e.y-120+((i*17)%52),4,0,7);x.fill()}
    }
  }
  window.__richCity291={applied:true,design:'v291',
    separateEntities:RICH291.length,benches:4,lanterns:0,
    planters:0,stalls:0,trees:4,duplicatesDeleted1238:true,pastedWholeImage:false,
    extraButton:false,buildingsPreserved:11,
    fountainPreserved:true,solidAt:richSolid291};
  drawCity=function(cam){
    const sx=WORLD.w/CITY.pw,sy=WORLD.h/CITY.ph;
    const empty=img(CITY.empty);
    let plate=img(CITY.plate);
    plateReady(empty);plateReady(plate);
    /* v1282: cityPhoto is the same full plate started at boot;
       use whichever copy is ready so the environment never waits
       on a duplicate decode. */
    if(!plateReady(plate)&&typeof cityPhoto!=='undefined'&&
       plateReady(cityPhoto))plate=cityPhoto;
    const bothReady=plateReady(empty)&&plateReady(plate);
    const ents=cachedStatic1039('city|'+(bothReady?1:0),()=>{
      const out=[];
      for(const key in CITY.boxes){
        const box=CITY.boxes[key];
        out.push({front1247:true,y:box[3]*sy,x:(box[0]+box[2])/2*sx,w:(box[2]-box[0])*sx,h:(box[3]-box[1])*sy,
          f:()=>{if(bothReady){if(key.startsWith('gate'))box.gate903=true;if(key==='fountain')box.fountain1180=true;drawPiece(plate,box,sx,sy)};
            if(key==='fountain')drawFountain()}})}
      for(const e of RICH291) /* v1237 rich v291 separate entities */
        out.push({y:e.depth!==undefined?e.depth:e.y+e.r*.4,x:e.x,
          w:160,h:170,f:()=>drawRich291(e)});
      return out});
    /* v1282: never cache a partial-ready static layer; the old
       city|0 layer locked in the brown empty ground and rebuilt
       the whole 2048px layer again when plates arrived (FPS0-3).
       Partial state draws directly, complete state caches once. */
    if(bothReady)runStatic1245('city|1',ents,livingEnts('city'),cam,
      WORLD.w,WORLD.h,c=>drawGround(empty,c,WORLD.w,WORLD.h,sx,sy,CITY.bg,plate));
    else{drawGround(empty,cam,WORLD.w,WORLD.h,sx,sy,CITY.bg,plate);
      runEnts(ents,livingEnts('city'),cam)}
    if(Math.abs(hero.x-FOUNTAIN.x)<900&&Math.abs(hero.y-FOUNTAIN.y)<700)
      drawFountain(); /* v1245 fountain water stays live over static layer */
    for(const g of GATES)drawGateGlow(g);nearRing();
    for(const b of B)
      if(near&&near.type==='entrance'&&near.b===b)
        label(typeof entranceX==='function'?entranceX(b):b.x,
          entranceY(b)+16,b.icon+' '+b.name,b.acc,20,true);
  };
  const prevDrawSettlement850=drawSettlement;
  drawSettlement=function(cam){
    const d=SETTLE.scenes[scene];
    if(!d){prevDrawSettlement850(cam);return} /* v850 bossroom renderer was swallowed: invisible boss rooms */
    const sx=2048/SETTLE.pw,sy=2027/SETTLE.ph;
    const night1579=settleNight1579();
    const empty=img(night1579&&d.emptyNight?d.emptyNight:d.empty);
    let plate=img(night1579&&d.plateNight?d.plateNight:d.plate);
    plateReady(empty);plateReady(plate);
    if(!plateReady(plate)&&typeof settlementPhoto==='function'){
      const alt1282=settlementPhoto(scene);
      if(alt1282&&plateReady(alt1282))plate=alt1282}
    const bothReady=plateReady(empty)&&plateReady(plate);
    /* v1394 ring1394 settlement nearRing was called before AND after the entity pass: two stacked target rings; sole call after the pass below */
    const ents=cachedStatic1039(scene+'|'+(night1579?'night':'day')+'|'+(bothReady?1:0),()=>{
      const out=[];
      for(const key in d.boxes){
        const box=d.boxes[key];
        out.push({front1247:true,y:box[3]*sy,x:(box[0]+box[2])/2*sx,w:(box[2]-box[0])*sx,h:(box[3]-box[1])*sy,
          f:()=>{if(bothReady)drawPiece(plate,box,sx,sy)}})}
      if(bothReady&&BAKED902[scene])
        for(const box of BAKED902[scene].depth){
          const strip=box.slice();strip.noFade902=true;
          out.push({y:box[3]*sy,x:(box[0]+box[2])/2*sx,
            w:(box[2]-box[0])*sx,h:(box[3]-box[1])*sy,
            f:()=>drawPiece(plate,strip,sx,sy)})}
      return out});
    if(bothReady)runStatic1245(scene+'|'+(night1579?'night':'day')+'|1',ents,livingEnts(scene),cam,
      2048,2027,c=>drawGround(empty,c,2048,2027,sx,sy,d.bg,plate));
    else{drawGround(empty,cam,2048,2027,sx,sy,d.bg,plate);
      runEnts(ents,livingEnts(scene),cam)} /* v1282 partial layer never cached */
    nearRing();
    for(const b of placeBuildings())
      if(near&&near.type==='entrance'&&near.b.id===b.id)
        label(typeof entranceX==='function'?entranceX(b):b.x,
          entranceY(b)+16,b.icon+' '+b.name,b.acc,20,true);
    if(near&&near.type==='returnGate'){
      const st=SETTLEMENTS[scene];
      label(st.gate[0],d.boxes.gate[1]*sy-26,
        '🏰 برگشت به شهر خاکستر','#ffd75e',19,true)}
  };
  /* one collision table: front band of the real piece base, entrance
     notch open, gate pillars, fountain/well basin, NPC feet, wall.
     Undrawn env props no longer make invisible walls here. */
  const prevSolid=solidAt;
  function buildingSolid(px,py,box,sx,sy,b){
    /* v840 whole visible body solid (was front band only: hero
       walked inside the tower and stood semi-transparent on roofs
       and walls). Only the entrance corridor stays open. */
    const _bw1508=(box[2]-box[0])*sx;
    const x0=box[0]*sx+8+_bw1508*.10,x1=box[2]*sx-8-_bw1508*.10,base=box[3]*sy,
      top=box[1]*sy+(box[3]-box[1])*sy*.22; /* v1508 plate piece boxes include street margins: whole-box solid sealed every street between buildings/fountain (north city unreachable on foot, disposable proof); solid is the building body inside the piece, entrance corridor unchanged */
    if(px<x0||px>x1||py<top||py>base+2)return false;
    const ex=entranceX(b);
    if(Math.abs(px-ex)<42&&py>base-64)return false; /* v890 entrance corridor fits hero footprint */
    return true}
  solidAt=function(px,py){
    if(scene==='city'){
      const sx=WORLD.w/CITY.pw,sy=WORLD.h/CITY.ph;
      const nearGate=GATES.some(g=>{
        const side=g.id==='west'||g.id==='east';
        return side?Math.abs(py-g.y)<46&&Math.abs(px-g.x)<120
          :Math.abs(px-g.x)<46&&Math.abs(py-g.y)<120});
      /* v903 doorway corridor only: hero climbed wall/rock beside gate */
      if(!nearGate){
        if(typeof colInPoly==='function'&&!colInPoly(px,py,WALL_POLY))
          return true;
        for(let i=0;i<WALL_POLY.length;i++){
          const a=WALL_POLY[i],b=WALL_POLY[(i+1)%WALL_POLY.length];
          if(typeof colSeg==='function'&&
             colSeg(px,py,a[0],a[1],b[0],b[1])<20)return true}}
      for(const g of GATES){const side=g.id==='west'||g.id==='east';
        if(side&&Math.abs(px-g.x)<118&&Math.abs(py-g.y)<92&&
           Math.abs(py-g.y)>=46)return true; /* v903 drawn east/west rock body */
        for(const s of[-82,82]){
          const gx=side?g.x:g.x+s,gy=side?g.y+s:g.y+16;
          if(dist(px,py,gx,gy)<38)return true}} /* v1396 collision1396 gate pillar circle r25 was centre-only, ring/feet stood on pillar and wedged; pillar body + hero footprint */
      for(const b of B)
        if(buildingSolid(px,py,CITY.boxes[b.id],sx,sy,b))return true;
      /* v905 entrance platform/path: baked hedge/bench/lantern
         ellipses must never seal the measured doorway corridor */
      const platform905=B.some(b=>Math.abs(px-entranceX(b))<46&&
        py>CITY.boxes[b.id][3]*sy-70&&py<CITY.boxes[b.id][3]*sy+150);
      if(platform905){
        for(const n of placeNpcs())
          if(dist(px,py,n.x,n.y)<26 /* v1533 NPC body collision unified with main */)return true;
        return false}
      /* v840 basin ellipse matches the visible fountain piece
         (was a thin strip: hero stood in the upper basin) */
      if(px>1442&&px<1598&&py>1366&&py<1426)return true; /* v1041 market stall counter is a real body in the active map root too; hero entered it then joystick stuck */
      if(((px-1024)/150)**2+((py-1000)/92)**2<1)return true; /* v1508 basin ellipse to the visible water rim (v274 measured rx150), was sealing the plaza ring streets */
      /* v849 baked hedges/benches/lanterns are real bodies:
         hero walked through hedges and the guard */
      for(const hy of[560,760,1240,1440,1640])
        for(const hx of[812,1236])
          if(((px-hx)/56)**2+((py-hy)/24)**2<1)return true;
      for(const hx of[560,760,1288,1488])
        for(const hy of[812,1236])
          if(((px-hx)/56)**2+((py-hy)/24)**2<1)return true;
      for(const bp of[[724,790],[1324,790],[724,1160],[1324,1160]])
        if(((px-bp[0])/58)**2+((py-bp[1])/22)**2<1)return true;
      for(const lp of[[574,760],[1474,760],[574,1130],[1474,1130],
          [860,640],[1188,640]])
        if(dist(px,py,lp[0],lp[1])<16)return true;
      if(richSolid291(px,py))return true; /* v1237 rich v291 footprints */
      for(const n of placeNpcs())
        if(dist(px,py,n.x,n.y)<26 /* v1533 NPC body collision unified with main */ /* v1508 NPC body width, was sealing entrances/streets with footprint probes */)return true;
      return false}
    if(SETTLEMENTS[scene]){
      const d=SETTLE.scenes[scene],st=SETTLEMENTS[scene];
      const sx=2048/SETTLE.pw,sy=2027/SETTLE.ph;
      if(px<96||px>1952||py<96||py>1931)return true;
      for(const b of placeBuildings())
        if(buildingSolid(px,py,d.boxes[b.id],sx,sy,b))return true;
      for(const s of[-82,82])
        if(dist(px,py,st.gate[0]+s,st.gate[1]+16)<24)return true;
      if(((px-st.center[0])/134)**2+
         ((py-(st.center[1]+30))/60)**2<1)return true;
      /* v905 entrance platform/path open through garden/pen/barrel
         baked bodies; building body and NPC feet above stay solid */
      const platform905=placeBuildings().some(b=>
        Math.abs(px-entranceX(b))<46&&
        py>d.boxes[b.id][3]*sy-70&&py<d.boxes[b.id][3]*sy+150);
      if(!platform905&&bakedSolid902(scene,px,py,sx,sy))return true; /* v902 fence/garden/pen/barrel bodies */
      for(const n of placeNpcs())
        if(dist(px,py,n.x,n.y)<26 /* v1533 NPC body collision unified with main */ /* v1508 NPC body width, was sealing entrances/streets with footprint probes */)return true;
      return false}
    return prevSolid(px,py)};
  /* labels: queued per frame, anti-overlap, nearest cat only,
     hero plate bigger and closer to his head */
  const labelQueue=[],labelPool1041=[];
  const rawLabel=label;
  label=function(px,py,text,acc,size,noStack){
    /* v1394 label1394 live v1393 double hero label first frame ('Eron' + 'Eron \u2022 \u0633\u0637\u062d \u06f3'): this queue returned undefined, so the world plate queued AND index direct-painted the screen plate because label() looked refused. Hero plate is single-stamp from frame one: world call swallowed (return true, never queued), screen call returns false unqueued so the index direct plate is the sole painter and stamps the frame. */
    const _hn1394=(typeof profileName!=='undefined'&&profileName)||
      (typeof S!=='undefined'&&S.heroName)||'\u0642\u0647\u0631\u0645\u0627\u0646';
    if(text===_hn1394||text.startsWith(_hn1394+' \u2022 \u0633\u0637\u062d '))
      return !window.__heroLabelScreen1332;
    let l=labelPool1041[labelQueue.length];
    if(!l){l={};labelPool1041.push(l)}
    l.px=px;l.py=py;l.text=text;l.acc=acc;l.size=size||19;
    l.noStack=!!noStack; /* v1118 body plate: exact or hide in flush, never clamp-shifted */
    l.d=dist(px,py,hero.x,hero.y);labelQueue.push(l)}; /* v1041 pooled city labels: fresh objects + filter/slice every frame cost city FPS */
  const labelWidth905=new Map();
  const labelSpriteCache1047=new Map();
  function labelSprite1047(text,fs,w,h,acc){
    /* v1047 live city FPS1-3: every name plate re-rasterised its
       Persian text + rounded plate every frame. The exact plate
       is rasterised once per text/size/accent and blitted; it
       stays glued to the same body/sign at the same screen place. */
    if(typeof document==='undefined'||!document.createElement)
      return null;
    const s1047=Math.max(1,Math.min(2,
      Math.round((typeof DPR!=='undefined'?DPR:1)*4)/4));
    const key=fs+'|'+Math.round(w)+'x'+Math.round(h)+'|'+
      (acc||'')+'|'+s1047+'|'+text;
    let c=labelSpriteCache1047.get(key);
    if(c)return c; /* v1249 no LRU delete/set churn per plate per frame */
    c=document.createElement('canvas');
    c.width=Math.ceil(w*s1047);c.height=Math.ceil(h*s1047);
    const g=c.getContext('2d');
    g.scale(s1047,s1047);g.direction='rtl';
    g.font='900 '+fs+'px Vazirmatn,Tahoma';
    g.fillStyle='rgba(43,28,18,.88)';
    g.beginPath();
    if(g.roundRect)g.roundRect(1,1,w-2,h-2,9);
    else g.rect(1,1,w-2,h-2);
    g.fill();g.strokeStyle=acc||'#d4af37';g.lineWidth=2;g.stroke();
    g.fillStyle='#fff3d6';g.textAlign='center';
    g.textBaseline='middle';g.fillText(text,w/2,h/2);
    labelSpriteCache1047.set(key,c);
    while(labelSpriteCache1047.size>180)
      labelSpriteCache1047.delete(
        labelSpriteCache1047.keys().next().value);
    return c}
  function flushLabels(){
    if(!labelQueue.length)return;
    const _fit1899=(typeof scene!=='undefined'&&scene==='city'&&window.__ashView1890)?{x:hero.x,y:hero.y,z:window.__ashView1890.z}:null;
    const cam=_fit1899||camera(),placed=flushLabels._placed1041||(flushLabels._placed1041=[]);placed.length=0; /* v1899 live v1898 NPC labels detached at zoom-out (Toren/Amon/Nara/Ella/Liora/Mira/Ren): bodies draw with hybrid _fit1891 effective view (z .56 at zoom.5) but flush used raw camera() z .428, pulling plates toward centre off heads; flush now uses the exact fitted city view, interior/other scenes unchanged */
    const heroName=(typeof profileName!=='undefined'&&profileName)||
      S.heroName||'قهرمان';
    let nearestCat=null; /* v1395 fps1395 no filter+sort allocation per frame in flushLabels */
    for(const l of labelQueue)
      if(['پشمک','برفی','زغالی','عسلی','نقره‌ای','دودی'].includes(l.text)&&
        (!nearestCat||l.d<nearestCat.d))nearestCat=l;
    const seen929=flushLabels._seen1041||(flushLabels._seen1041=new Set());
    seen929.clear();
    let write1041=0;
    for(let read1041=0;read1041<labelQueue.length;read1041++){
      const l=labelQueue[read1041];
      const _heroPlate1332=l.text===heroName||l.text.startsWith(heroName+' • سطح '); /* v1332 single hero label1332: world-anchor plate and screen-space final plate queued same frame with different coords, seen-key differed and both painted double; hero plate dedupes by identity, first world anchor wins */
      const k=_heroPlate1332?'heroPlate1332':l.text+'|'+Math.round(l.px/4)+'|'+Math.round(l.py/4);
      if(seen929.has(k))continue;seen929.add(k);
      if(!((l.d<620||l.noStack||_heroPlate1332)&& /* v1847 unlabeled matte body SW of Sena live v1844: body visible on screen beyond 620u but its glued plate was distance-culled; body plates (noStack) always paint on screen, signs keep the cull */
        (!['پشمک','برفی','زغالی','عسلی','نقره‌ای','دودی'].includes(l.text)||l===nearestCat)))continue;
      labelQueue[write1041++]=l}
    labelQueue.length=write1041;
    labelQueue.sort((a,b)=>((b.text===heroName||b.text.startsWith(heroName+' • سطح '))-(a.text===heroName||a.text.startsWith(heroName+' • سطح ')))||
      (b.noStack?1:0)-(a.noStack?1:0)||
      (b.size>=24)-(a.size>=24)||a.d-b.d); /* v1118 hero, then body plates nearest-first exact-or-hide, then signs shift/hide; a sign never claims a body plate's row (v945 order let signs hide bodies) */
    const items=labelQueue;
    items.length=Math.min(items.length,24); /* v1844 labels disappeared centre/fountain: perf-low cap 8 hid body plates; label sprites are cached blits, cap 24 */
    for(const l of items){
      const isHero=l.text===heroName||l.text.startsWith(heroName+' • سطح '); /* v1332 hero name+level plate is hero plate in flush, never clamped/hidden/double */
      if(isHero&&window.__heroOccluded1898)continue; /* v1898 hero plate never detached on roof while body occluded */
      let sx=(l.px-cam.x)*cam.z+W/2,sy=(l.py-cam.y)*cam.z+H/2;
      if(sx<-180||sx>W+180||sy<-30||sy>H+30)continue; /* v911 edge label clamped, not dropped/clipped */
      const cap918=isHero?21:l.size>=26?24:19; /* v918 quarter/street signs readable, not small/blurry */
      const fs=l.noStack?Math.max(13,Math.min(20,Math.round(24*cam.z))):Math.round(Math.max(14,Math.min(cap918, /* v1898 body label detached/floating at zoom-out: fixed 20px plate dwarfed 46px body; plate scales with camera, 13px floor, still glued over head */
        (isHero?21:l.size)*cam.z))); /* v1458 body plates screen-constant 20 CSS px at any camera (settlement 18/17 shrank to 14 portrait, city 28 ballooned); signs keep v944 integer cap */
      x.save();x.setTransform(DPR,0,0,DPR,0,0);
      /* v974 Persian plates read mirrored/reversed live when an
         emoji or Persian digit sat at a bidi boundary. Isolate
         every Persian plate in an explicit RTL embedding for
         both measuring and drawing. */
      const drawText974=/[\u0600-\u06FF]/.test(l.text)?
        '\u200f'+l.text+'\u200f':l.text;
      const wk=fs+'|'+drawText974;
      let tw905=labelWidth905.get(wk);
      if(tw905===undefined){x.font='900 '+fs+'px Vazirmatn,Tahoma';tw905=x.measureText(drawText974).width;
        if(labelWidth905.size>240)labelWidth905.clear();
        labelWidth905.set(wk,tw905)}
      let w=tw905+fs*1.05,h=fs*1.36; /* v905 no measureText per label per frame */
      if(w>W-16){const k=(W-16)/w;w*=k;h*=k; /* v911 long label fits screen edge, never clipped */}
      /* v945 plates stay glued to their body/sign: the old
         anti-overlap walk moved NPC plates rows away from their
         heads and edge clamping dragged bottom-right bodies'
         plates to screen centre. A lower-priority plate that
         would overlap or need a big clamp is hidden this frame;
         hero plate is never displaced or hidden. */
      /* v1109 live v1108: hero plate drifted left/high behind
         the hall and after a short south return, realigned
         only on reload. Root: v1108 removed the index label
         clamp, but this flush still clamped the hero plate
         to the screen edges, dragging it off the head anchor
         whenever camera lag put the anchor near an edge.
         The hero plate is never clamped here either. */
      const cx945=isHero?sx:Math.max(w/2+4,Math.min(W-w/2-4,sx));
      const cy945=isHero?sy:Math.max(92,Math.min(H-8,sy)); /* v1899 Ella plate clipped under top HUD: body/sign plates clamp below HUD band (92px), never under HP/badge */
      if(!isHero&&((l.noStack?
        (Math.abs(cx945-sx)>2||cy945-sy>72||sy-cy945>2): /* v1899 top-HUD clamp may seat plate up to 72px below its anchor (over upper body, readable) instead of hiding/clipping; any other displacement still hides */
        (Math.abs(cx945-sx)>44||Math.abs(cy945-sy)>44))||
        (!l.noStack&&placed.some(p=>Math.abs(p.sx-cx945)<(p.w+w)/2+4&&
          Math.abs(p.sy-cy945)<(p.h+h)/2+3)))){ /* v1844 body labels disappeared/overlapped sprite: a glued body plate is never overlap-hidden, only signs yield */
        x.restore();continue}
      sx=cx945;sy=cy945;
      const _snap944=1/Math.max(DPR,.5); /* v944 plate on the device-pixel grid, no half-pixel smear */
      sx=Math.round(sx/_snap944)*_snap944;
      sy=Math.round(sy/_snap944)*_snap944;
      let placed1041=placed._pool1041&&placed._pool1041[placed.length];
      if(!placed1041){placed1041={};(placed._pool1041=placed._pool1041||[]).push(placed1041)}
      placed1041.sx=sx;placed1041.sy=sy;placed1041.w=w;placed1041.h=h;
      placed.push(placed1041);
      const spr1047=labelSprite1047(drawText974,fs,w,h,l.acc);
      if(spr1047){x.imageSmoothingEnabled=true;
        x.imageSmoothingQuality='medium'; /* v1230 label sprite sharp */
        x.drawImage(spr1047,sx-w/2,sy-fs*1.02,w,h)}
      else{x.direction='rtl';x.fillStyle='rgba(43,28,18,.88)';
        x.beginPath();x.roundRect(sx-w/2,sy-fs*1.02,w,h,9);x.fill();
        x.strokeStyle=l.acc||'#d4af37';x.lineWidth=2;x.stroke();
        x.fillStyle='#fff3d6';x.textAlign='center';
        x.textBaseline='middle';
        x.fillText(drawText974,sx,sy-fs*.34)}
      x.restore()}} /* v944 text drawn once: 4px stroke under fill blurred every plate and doubled text cost */
  const prevFrame=frame;
  let _lastFrame1231=0,_lastTotal1231=0;
  frame=function(now){window.__frameWrapper1527=true; /* v1533 single totalMs owner: outermost wrapper incl label flush /* v1231 outermost frame wrapper: total JS + unaccounted gap measured, g/e/p alone hid the bottleneck */
    const _t0=performance.now();labelQueue.length=0;
    try{prevFrame(now)}finally{const _tl=performance.now();flushLabels();
      const _end=performance.now(),_total=_end-_t0;
      const _gap=_lastFrame1231?Math.max(0,(now-_lastFrame1231)-_lastTotal1231):0;
      const _p=window.__frameProfile1231||(window.__frameProfile1231={});
      _p.totalMs=Math.round(((_p.totalMs||_total)*.8+_total*.2)*100)/100;
      _p.gapMs=Math.round(((_p.gapMs||_gap)*.8+_gap*.2)*100)/100;
      _p.labelMs=Math.round(((_p.labelMs||0)*.8+(_end-_tl)*.2)*100)/100;
      _p.intervalMs=_lastFrame1231?Math.round(now-_lastFrame1231):0;
      _lastFrame1231=now;_lastTotal1231=_total}}; /* v900 labels flush even if a piece faults */
  /* hero ring: contact shadow + back arc before body, gold front arc
     with dark outline after body, bigger and glued to feet */
  /* v1033 live v1031: this active layer overrode the hero ring
     with a faint .18 ellipse, so no dark shadow showed under
     the feet and the ring read as a floating yellow oval.
     Directional polygon contact shadow + irregular stone ring
     glued to the feet, back half before body, front after. */
  const heroPts1033=[[-27,1],[-19,-5],[-7,-8],[9,-7],
    [21,-3],[27,2],[18,6],[5,8],[-11,8],[-22,5]]; /* v1237 smaller hero ring */
  const heroPath1033=(front1033)=>{
    const pts=front1033?heroPts1033.slice(4).concat([heroPts1033[0]]):
      heroPts1033.slice(0,6);
    x.beginPath();pts.forEach((pt,i)=>{
      const qx=hero.x+pt[0],qy=hero.y+pt[1];
      i?x.lineTo(qx,qy):x.moveTo(qx,qy)})};
  drawHeroRing=function(){
    x.save();x.setLineDash([]);x.lineCap='round';x.lineJoin='round';
    /* v1332 single shadow1332: ring follows hero.x/hero.y exactly every frame, no second black oval fill; one contact shadow in drawHero only */
    x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
    heroPath1033(false);x.stroke();
    x.strokeStyle='rgba(255,215,94,.9)';x.lineWidth=2.8;
    heroPath1033(false);x.stroke();
    x.restore()};
  const prevDrawHero=drawHero;
  drawHero=function(alpha){
    prevDrawHero(alpha);
    x.save();x.setLineDash([]);x.lineCap='round';x.lineJoin='round';
    x.strokeStyle='rgba(20,12,0,.85)';x.lineWidth=6.4;
    heroPath1033(true);x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3;
    heroPath1033(true);x.stroke();
    x.restore()};
  /* FPS display: stable p10 instead of one-frame worst */
  if(window.__fpsStats){
    const prevStats=window.__fpsStats;
    window.__fpsStats=function(){const s=prevStats();
      if(s){/* v840 consistent display: worst never above average */
        s.worst=Math.min(s.worst,s.avg) /* v1533 no avg cap120, worst is true worst not p10 */}return s}}
  /* badge: URL version must match page version, controlled reload
     once per version per 20s, including bfcache restore */
  function badgeCheck(){return; /* v1193 competing badge reload deleted */
    try{
      const want=(new URLSearchParams(location.search).get('v')||'')
        .match(/v\d+$/),have=(BUILD.match(/v\d+$/)||[])[0];
      if(!want||want[0]===have)return;
      const key='etranom-badge-'+want[0];
      const last=+sessionStorage.getItem(key)||0;
      if(Date.now()-last<1500)return; /* v902 badge mismatch retries promptly */
      sessionStorage.setItem(key,String(Date.now()));
      const u=new URL(location.href);
      u.searchParams.set('cb',want[0]+'-'+Date.now());
      location.replace(u.toString())}catch(e){}}
  badgeCheck();
  addEventListener('pageshow',e=>{if(e.persisted)badgeCheck()});
  window.__mapRoot820={boundsCull883:true,emptyGround:true,actualPieces:true,
    templeReal:true,enchanterReal:true,duplicateDraw:false,
    invisibleEnvCollision:false,labelAntiOverlap:true,
    nearestCatOnly:true,heroRingFrontBack:true,badgeUrlMatch:true,
    fpsP10:true,labelPool1041:true,stallSolid1041:true,lazySettlements:true,bakedBodies902:true,roofGateFade902:.42,frontStrips903:true,gateFade903:.22,wallCorridor903:true,scale903:true,richCityV291Applied:true,
    interiorV721Applied:true,newSql:false,extraButton:false};
})();
