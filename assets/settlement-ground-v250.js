/* v250/v284: settlement tile grounds as separate cached tile layers +
   centre, gate and lamp entities. The flat settlement plate is never
   drawn under the separate building sprites, even while the ground
   atlas is still loading; procedural ground fills that interval.
   Also fixes v249 city tile seams: source cells are inset so the magenta
   atlas separators can never bleed into the ground. */
cityTile=function(g,cell,px,py,w,h){
  if(!plateReady(cityGroundAtlas)){ /* v284: ground only, never flat plate */
    g.fillStyle=['#6d6258','#55703f','#7a5b39','#8a7a5c'][cell%4];
    g.fillRect(px-1,py-1,w+2,h+2);return}
  const inset=7; /* crop inside the cell: no magenta separator seam */
  /* v303 mirror alternate grid tiles so neighbouring edges match and
     the 256px tile grid has no straight seam. */
  const fx=Math.abs(Math.round(px/w))%2?-1:1;
  const fy=Math.abs(Math.round(py/h))%2?-1:1;
  g.save();try{g.filter=cell===1?'saturate(1.9) brightness(1.22) contrast(1.04)':cell===2?'saturate(1.75) brightness(1.28) sepia(.28)':'saturate(1.35) brightness(1.24) sepia(.22)'}catch(e){} /* v714 atlas itself is grey/desaturated: grade in cached ground, never grey-green slab */
  g.translate(px+(fx<0?w:0),py+(fy<0?h:0));g.scale(fx,fy);
  g.drawImage(cityGroundAtlas,(cell%4)*384+inset,
    Math.floor(cell/4)*384+inset,384-inset*2,384-inset*2,
    -1,-1,w+2,h+2);g.restore()};
const _drawCityEntity250=drawCityEntity;
drawCityEntity=function(cell,px,py,w,h,rot){
  x.save();x.translate(px,py);if(rot)x.rotate(rot);
  x.fillStyle='rgba(0,0,0,.18)';x.beginPath();
  x.ellipse(8,4,w*.30,10,0,0,7);x.fill(); /* v694 one lighter contact shadow */
  if(!plateReady(cityGroundAtlas)){ /* v284 entity placeholder, no photo */
    /* v593 settlement loading entity tapered, never grey rounded slab */
    /* v621 loading gate/wall/lamp is a stone arch entity, never a grey slab */
    x.fillStyle=cell===10?'#3d2c1c':'#7d7468';
    if(cell===10){x.fillRect(-5,-h,10,h);x.fillStyle='#ffcf7a';x.beginPath();x.ellipse(0,-h+18,17,24,0,0,7);x.fill()}
    else if(cell===6||cell===7){for(const sx of[-1,1]){x.beginPath();x.moveTo(sx*w*.46,0);x.lineTo(sx*w*.38,-h);x.lineTo(sx*w*.16,-h);x.lineTo(sx*w*.20,0);x.closePath();x.fill()}
      x.fillStyle='#2b1d4a';x.beginPath();x.moveTo(-w*.52,-h);x.lineTo(0,-h*1.28);x.lineTo(w*.52,-h);x.lineTo(w*.34,-h*.86);x.lineTo(0,-h*1.08);x.lineTo(-w*.34,-h*.86);x.closePath();x.fill();
      x.strokeStyle='rgba(255,215,94,.9)';x.lineWidth=4;x.beginPath();x.ellipse(0,4,w*.18,10,0,0,7);x.stroke()}
    else{x.beginPath();x.moveTo(-w/2,0);x.lineTo(-w*.44,-h*.72);x.lineTo(w*.44,-h*.72);x.lineTo(w/2,0);x.closePath();x.fill();
      x.fillStyle='rgba(255,242,196,.30)';for(let sx=-w*.36;sx<w*.4;sx+=36){x.beginPath();x.ellipse(sx,-h*.24,14,6,0,0,7);x.fill()}}
    x.restore();return}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  const inset=5;
  x.drawImage(cityGroundAtlas,(cell%4)*384+inset,
    Math.floor(cell/4)*384+inset,384-inset*2,384-inset*2,
    -w/2,-h,w,h);x.restore()};
const SETTLE_GROUND={
  grainfield:{base:1,road:2,plaza:2,tint:'rgba(238,190,92,.30)' /* v737 warm dirt, no cold grey */, /* v714 warm dirt plaza/path, no grey X tile */
    field:'rgba(226,190,92,.20)',fieldBox:[120,1420,760,520]},
  rootwood:{base:1,road:2,plaza:2,tint:'rgba(38,92,54,.18)',
    field:'rgba(30,76,44,.22)',fieldBox:[120,120,760,520]},
  ironhollow:{base:2,road:0,plaza:2,tint:'rgba(196,112,62,.16)',
    field:'rgba(84,72,70,.24)',fieldBox:[1180,120,760,520]}};
const settleGroundCache={},settleGroundTextured={};
function settleTile(g,cell,px,py,w,h){cityTile(g,cell,px,py,w,h)}
function settlePath(g,cell,x0,y0,x1,y1,width){
  const len=Math.hypot(x1-x0,y1-y0),ang=Math.atan2(y1-y0,x1-x0);
  g.save();g.translate(x0,y0);g.rotate(ang);
  g.beginPath();for(let tx=0;tx<=len;tx+=64){const yy=-width/2+Math.sin(tx*.018)*10;tx===0?g.moveTo(tx,yy):g.lineTo(tx,yy)}for(let tx=len;tx>=0;tx-=64)g.lineTo(tx,width/2+Math.sin(tx*.018+2)*10);g.closePath();g.clip(); /* v737 wavy path edge, no vertical seam */
  for(let tx=-64;tx<len+64;tx+=192)
    settleTile(g,cell,tx,-width/2-32,192,width+64);
  g.restore();
  /* v303 soft path edge: translucent feather + scattered edge stones,
     no hard dark outline line. */
  g.save();g.translate(x0,y0);g.rotate(ang);
  for(const side of[-1,1]){
    g.strokeStyle='rgba(96,80,58,.20)';g.lineWidth=30;g.lineCap='round';
    g.beginPath();g.moveTo(0,side*width/2);
    for(let tx=0;tx<=len;tx+=96)
      g.lineTo(tx,side*(width/2)+Math.sin(tx*.02+side)*7);
    g.stroke();
    for(let tx=18;tx<len;tx+=54){
      const j=Math.sin(tx*12.9898+side*78.233)*43758.5453;
      const fr=j-Math.floor(j);
      g.fillStyle=fr>.5?'rgba(84,104,63,.30)':'rgba(150,145,130,.28)';
      g.beginPath();g.ellipse(tx,side*(width/2+(fr-.5)*34),
        8+fr*15,4+fr*7,fr*3,0,7);g.fill()}}
  g.restore()}
function buildSettlementGround(id){
  const st=SETTLEMENTS[id],th=SETTLE_GROUND[id];
  const c=document.createElement('canvas');c.width=2048;c.height=2027;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  g.fillStyle=id==='rootwood'?'#3f6b3a':id==='ironhollow'?'#6b5540':'#7d9448' /* v737 bright warm base */;
  g.fillRect(0,0,2048,2027); /* v290 never a black/transparent ground */
  for(let ty=0;ty<2027;ty+=256)for(let tx=0;tx<2048;tx+=256)
    settleTile(g,th.base,tx,ty,256,256);
  g.fillStyle=th.tint;g.fillRect(0,0,2048,2027);
  /* identity field / grove / slag yard, away from the main paths */
  const fb=th.fieldBox;
  /* v577 identity field feathered oval, never a hard rounded rectangle */
  {const fcx=fb[0]+fb[2]/2,fcy=fb[1]+fb[3]/2;
  const fg=g.createRadialGradient(fcx,fcy,80,fcx,fcy,fb[2]*.58);
  fg.addColorStop(0,th.field);fg.addColorStop(.78,th.field);
  fg.addColorStop(1,'rgba(0,0,0,0)');
  g.save();g.translate(fcx,fcy);g.scale(1,fb[3]/fb[2]);
  g.fillStyle=fg;g.beginPath();g.arc(0,0,fb[2]*.58,0,7);g.fill();g.restore();
  g.save();g.beginPath();
  g.ellipse(fcx,fcy,fb[2]*.52,fb[3]*.52,0,0,7);g.clip();}
  g.strokeStyle=id==='ironhollow'?'rgba(52,44,42,.35)':
    id==='rootwood'?'rgba(24,58,34,.40)':'rgba(150,112,42,.38)';
  g.lineWidth=7;
  for(let i=-8;i<22;i++){g.beginPath();
    g.moveTo(fb[0]+i*58,fb[1]+fb[3]+30);
    g.lineTo(fb[0]+i*58+190,fb[1]-30);g.stroke()}
  g.restore();
  /* roads: gate -> centre -> every building entrance, one network */
  settlePath(g,th.road,st.gate[0],st.gate[1],st.center[0],st.center[1],190);
  for(const b of st.buildings){
    {const gr=g.createRadialGradient(b.x,b.y+16,24,b.x,b.y+16,190);
    gr.addColorStop(0,'rgba(96,80,58,.34)');
    gr.addColorStop(.65,'rgba(96,80,58,.16)');
    gr.addColorStop(1,'rgba(96,80,58,0)');
    g.save();g.fillStyle=gr;g.translate(b.x,b.y+16);g.scale(1,.46);
    g.beginPath();g.arc(0,0,230,0,7);g.fill();g.restore()} /* v309 soft dirt apron, no rectangular grey seam */
    settlePath(g,th.road,st.center[0],st.center[1],typeof entranceX==='function'?entranceX(b):b.x,b.y+58,132) /* v738 path reaches real door */}
  /* v319 circular plaza disc with feathered rim, never a square
     tile block / dead rectangular layer on the grass */
  g.save();g.beginPath();
  g.ellipse(st.center[0],st.center[1]+30,320,250,0,0,7);g.clip();
  for(let ty=st.center[1]-256;ty<st.center[1]+320;ty+=256)
    for(let tx=st.center[0]-384;tx<st.center[0]+384;tx+=256)
      settleTile(g,th.plaza,tx,ty,256,256);
  g.restore();
  for(let i=0;i<240;i++){const a=i*2.399963,rr=1+((i*37)%23-11)/90;
    const px=st.center[0]+Math.cos(a)*320*rr,
      py=st.center[1]+30+Math.sin(a)*250*rr;
    g.fillStyle=i%2?'rgba(84,104,63,.30)':'rgba(150,145,130,.26)';
    g.beginPath();g.ellipse(px,py,8+(i%17),4+(i%9),a,0,7);g.fill()}
  settleGroundCache[id]=c;settleGroundTextured[id]=plateReady(cityGroundAtlas);
  const skeys=Object.keys(settleGroundCache);
  while(skeys.length>2){const old=skeys.shift();if(old!==id){
    delete settleGroundCache[old];delete settleGroundTextured[old]}}
  return c} /* v287 current + previous settlement ground only */
function drawSettlementCentre(st){
  if(scene==='ironhollow'){
    x.save();x.translate(st.center[0],st.center[1]+70);
    x.fillStyle='rgba(0,0,0,.5)';x.beginPath();
    x.ellipse(6,8,118,30,0,0,7);x.fill();
    x.strokeStyle='#5d5148';x.lineWidth=17;x.beginPath();
    x.ellipse(0,0,104,34,0,0,7);x.stroke();
    x.strokeStyle='#6b4a2c';x.lineWidth=15;x.lineCap='round';
    for(const a of[-.5,.15,.75]){x.beginPath();
      x.moveTo(Math.cos(a)*-72,Math.sin(a)*-18);
      x.lineTo(Math.cos(a)*72,Math.sin(a)*18);x.stroke()}
    for(let i=0;i<3;i++){
      const fx=(i-1)*34,fh=86+Math.sin(T*7+i*2.1)*16-i*10;
      const gr=x.createRadialGradient(fx,-fh*.45,4,fx,-fh*.45,58);
      gr.addColorStop(0,'rgba(255,220,120,.95)');
      gr.addColorStop(.45,'rgba(255,128,42,.75)');
      gr.addColorStop(1,'rgba(255,80,20,0)');
      x.fillStyle=gr;x.beginPath();
      x.ellipse(fx,-fh*.45,34,fh*.58,Math.sin(T*5+i)*.12,0,7);x.fill()}
    x.restore();return}
  drawCityEntity(8,st.center[0],st.center[1]+105,300,275,0)}
const _drawSettlement250=drawSettlement;
drawSettlement=function(cam){
  if(scene==='bossroom'||!SETTLEMENTS[scene]){
    _drawSettlement250(cam);return} /* v284: no flat-plate fallback */
  const st=SETTLEMENTS[scene];
  if(!settleGroundCache[scene]||(!settleGroundTextured[scene]&&plateReady(cityGroundAtlas)))buildSettlementGround(scene);
  else{const c=settleGroundCache[scene],t=settleGroundTextured[scene];
    delete settleGroundCache[scene];delete settleGroundTextured[scene];
    settleGroundCache[scene]=c;settleGroundTextured[scene]=t} /* v710 LRU */
  x.fillStyle='#141d18';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  const sgx0=Math.max(0,cam.x-cam.viewW/2-40),sgy0=Math.max(0,cam.y-cam.viewH/2-40);
  const sgx1=Math.min(2048,cam.x+cam.viewW/2+40),sgy1=Math.min(2027,cam.y+cam.viewH/2+40);
  if(sgx1>sgx0&&sgy1>sgy0)x.drawImage(settleGroundCache[scene],sgx0,sgy0,sgx1-sgx0,sgy1-sgy0,sgx0,sgy0,sgx1-sgx0,sgy1-sgy0); /* v283 camera region only */
  if(near){let p=[hero.x,hero.y+6];
    if(near.type==='entrance')p=[typeof entranceX==='function'?entranceX(near.b):near.b.x,near.b.y+42];
    else if(near.type==='center')p=[st.center[0],st.center[1]+st.center[2]+35];
    else if(near.type==='returnGate')p=[st.gate[0],st.gate[1]+34];
    else if(near.type==='npc'){const n=placeNpcs().find(v=>v.b.id===near.b.id);
      if(n)p=[n.x,n.y+6]}
    x.strokeStyle='#ffd75e';x.lineWidth=3.5;x.setLineDash([9,7]);x.beginPath(); /* v318 dashed interact ring, never a second hero ring */
    x.ellipse(p[0],p[1],46+Math.sin(T*5)*5,16+Math.sin(T*5)*2,0,0,7);
    x.stroke();x.setLineDash([]);
    if(near.type==='returnGate')
      label(st.gate[0],st.gate[1]-150,'🏰 برگشت به شهر خاکستر','#ffd75e')}
drawHeroRing();
  const ents=[];
  const gateSide=st.gate[0]<300||st.gate[0]>1748;
  ents.push({y:st.gate[1]+40,x:st.gate[0],
    f:()=>drawCityEntity(gateSide?7:6,st.gate[0],st.gate[1]+40,
      gateSide?250:320,gateSide?260:290,0)});
  ents.push({y:st.center[1]+105,x:st.center[0],
    f:()=>drawSettlementCentre(st)});
  for(const lp of[[st.center[0]-330,st.center[1]+40],
      [st.center[0]+330,st.center[1]+40],
      [st.gate[0]+(gateSide?170:-190),st.gate[1]+90]])
    ents.push({y:lp[1],x:lp[0],f:()=>drawCityEntity(10,lp[0],lp[1],76,180,0)});
  for(const b of placeBuildings()){
    ents.push({y:b.y,x:b.x,
      f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b.id===b.id)});
    ents.push({y:b.y+64,x:b.x, /* v706 depth at sprite base, front yard stays in front */
      f:()=>drawBuildingFront(b,null,2048,2027)})}
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const c of CATS)if(c.scene===scene)ents.push({y:c.y,x:c.x,f:()=>drawCat(c)}); /* v672 settlement cat */
  for(const rp of remotePlayers.values())if(rp.scene===scene)
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.push(...envDepthEntities(cam)); /* v289 */
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+190;
  const vx0=cam.x-cam.viewW/2-240,vx1=cam.x+cam.viewW/2+240;
  for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f()};
