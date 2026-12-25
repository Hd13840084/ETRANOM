/* v229 full-frame animation (Eron approved 2026-12-23): no medallion/circle,
   transparent full-body monster sprites, 16-phase slice-warp in-between motion
   for hero/NPC/monsters at display rate, no live hue filter, FPS stats. */
const monsterVariantAtlases={};
function monsterVariantAtlas(r){if(!monsterVariantAtlases[r])monsterVariantAtlases[r]=loadPlate(new Image(),'assets/monsters-r'+r+'-variant-v229.webp');return monsterVariantAtlases[r]}
/* correct atlas layout: zones 1-4 five cells, zone 5 six cells incl. boss */
function monsterCellRect(cell){const zi=Math.floor(cell/6),mi=cell%6;return{x:mi*200+7,y:zi*200+7,w:186,h:186}}
function drawSpriteBands(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,amp,lean){
  const bands=8,bh=sh/bands,dbh=dh/bands;
  for(let i=0;i<bands;i++){const v=i/(bands-1); /* 0 top .. 1 feet */
    const sway=Math.sin(phase*Math.PI*2+v*2.4)*amp*(1-v*.72);
    const lift=Math.max(0,Math.sin(phase*Math.PI*2+v*1.7))*amp*.34*(v>.72?1:.25);
    x.drawImage(img,sx,sy+i*bh,sw,bh+1,dx+sway+lean*(1-v),dy+i*dbh-lift,dw,dbh+1)}}
/* v1160 monster leg/body gait: two feet alternate stride+lift, stance foot
   planted on ground, hips counter-sway, chest/head lag behind, breathing
   when idle; full-frame body, never a circle picture */
function monsterGait1160(phase,moving,size){
  const a=phase*Math.PI*2;
  const foot=k=>{const p=a+k*Math.PI;return{
    dx:moving?Math.sin(p)*size*.085:0,
    lift:moving?Math.max(0,Math.cos(p))*size*.045:0,
    planted:!moving||Math.cos(p)<=0}};
  return{left:foot(0),right:foot(1),
    hip:moving?Math.sin(a)*size*.018:0,
    chest:moving?-Math.sin(a)*size*.026:Math.sin(phase*Math.PI*2)*size*.006,
    head:moving?-Math.sin(a-.7)*size*.032:Math.sin(phase*Math.PI*2-.7)*size*.008,
    bob:moving?Math.abs(Math.sin(a))*size*.034:0};}
function drawMonsterBands1160(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,lean){
  const bands=12,bh=sh/bands,dbh=dh/bands,g=monsterGait1160(phase,moving,dw);
  for(let i=0;i<bands;i++){const v=i/(bands-1); /* 0 head .. 1 feet */
    const sway=v<.34?g.head*(1-v/.34)+g.chest*(v/.34):
      v<.72?g.chest+(g.hip-g.chest)*((v-.34)/.38):g.hip*(1-(v-.72)/.28);
    if(v>=.72){/* legs: left/right halves stride opposite, stance planted */
      for(const[k,f]of[[0,g.left],[1,g.right]]){
        const legSway=sway+(f.dx-g.hip)*((v-.72)/.28);
        x.drawImage(img,sx+k*sw/2,sy+i*bh,sw/2,bh+1,
          dx+k*dw/2+legSway+lean*(1-v),dy+i*dbh-f.lift*((v-.72)/.28),dw/2,dbh+1);}
    }else x.drawImage(img,sx,sy+i*bh,sw,bh+1,dx+sway+lean*(1-v),dy+i*dbh,dw,dbh+1);}}
function drawMonsterFull(def,px,py,size,dir,phase,state,alert){
  const img=def.variant?monsterVariantAtlas(def.region):def.atlas;
  if(!img||!plateReady(img))return false;
  const rc=monsterCellRect(def.cell),moving=state==='roam'||state==='chase'||state==='return';
  const gait1160=monsterGait1160(phase,moving,size);
  const bob=moving?gait1160.bob:Math.sin(T*2+phase)*size*.012;
  const squash=1+(moving?-Math.cos(phase*Math.PI*4)*.016:Math.sin(T*2+phase)*.006);
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,'+(.58-Math.min(.2,bob/size*2.2))+')';x.beginPath();
  x.ellipse(0,5,size*.38*(2-squash)*(1-bob/size*.5),size*.105,0,0,7);x.fill(); /* v1122 contact shadow shrinks/lightens as the body rises between footfalls, never detached */
  for(const f of[gait1160.left,gait1160.right]){x.fillStyle='rgba(0,0,0,'+(f.planted?.5:.26)+')';x.beginPath();x.ellipse(f.dx,6,size*.13,size*.038,0,0,7);x.fill()} /* v1160 planted foot dark contact, swinging foot light */
  x.scale(1,squash);
  drawMonsterBands1160(img,rc.x,rc.y,rc.w,rc.h,-size/2,-size-bob,size,size,
    phase,moving,(state==='chase'?size*.05:0));
  x.restore();return true}
drawMonsterSprite=function(def,px,py,size){
  return drawMonsterFull(def,px,py,size*1.18,1,T*.55,'idle',0)};
drawLivingMonster=function(e){
  const boss=e.slot>=8,size=(boss?196:148)+(e.slot%4)*9;
  const moving=e.state==='roam'||e.state==='chase'||e.state==='return';
  const lunge=e.atkT>0?Math.sin((.45-e.atkT)/.45*Math.PI)*26:0;
  const ok=drawMonsterFull(e.def,e.x+(e.dir||1)*lunge,e.y,size,e.dir||1,
    e.phase+(moving?0:T*.16),e.state,e.alert);
  if(!ok)label(e.x,e.y-60,e.def.name,'#ffb3b3',17,true); /* v341 loading shows named monster, not generic wolf */
  if(e.alert>0&&e.alert<1)label(e.x,e.y-size-16,'❗','#ffd75e',26,true);
  else if(e.alert>=1)label(e.x,e.y-size-16,'⚔️','#ff5a5a',24,true);
  else if(e.state==='sleep')label(e.x,e.y-size-12,'💤','#cbb8ff',20,true);
  else if(e.state==='eat')label(e.x,e.y-size-12,'🌿','#9fe8a8',18,true);
  if(dist(e.x,e.y,hero.x,hero.y)<460)label(e.x,e.y-size+6,e.def.name,'#ffb3b3',17)};
/* Hero/NPC: 16 sub-phases per gait cycle, band in-between, feet stay planted */
const _drawFrame229=drawFrame;
drawFrame=function(img,idx,px,py,h,dir,alpha,bob,tilt,opts){
  const o=opts||{};
  if(!o.moving||!plateReady(img)){_drawFrame229(img,idx,px,py,h,dir,alpha,bob,tilt,o);return}
  const cell=o.cell||200,cols=o.cols||8,ph=o.phase||0;
  const feet=[0,1].map(k=>{const a=ph*Math.PI*2+k*Math.PI;
    return{dx:Math.sin(a)*h*.13*(dir<0?-1:1),lift:Math.max(0,Math.cos(a))}});
  x.save();
  for(const f of feet){x.fillStyle='rgba(0,0,0,'+(.55-f.lift*.24)+')';x.beginPath();
    x.ellipse(px+f.dx+3,py+4,h*(.105+f.lift*.04),h*(.034+f.lift*.014),0,0,7);x.fill()}
  x.globalAlpha=(alpha===undefined?1:alpha);
  x.translate(px+(o.sway||0),py-(bob||0)+h*.02+2);if(tilt)x.rotate(tilt);
  x.scale((dir<0?-1:1)*(o.sx||1),o.sy||1);
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.62)?'medium':'high' /* v938 sharp */; /* v1047 live city FPS1-3 avg2-3: body blit medium while struggling, sharp returns sustained */
  const ix=2,iy=3,sw=cell-2*ix,sh=cell-2*iy;
  const band1122=(id,a)=>{if(a<=0)return;x.globalAlpha=(alpha===undefined?1:alpha)*a;
    const sx=(id%cols)*cell+ix,sy=Math.floor(id/cols)*cell+iy;
    drawSpriteBands(img,sx,sy,sw,sh,-h/2+h*ix/cell,-h+h*iy/cell,h*sw/cell,h*sh/cell,
      ph,h*.016,0)};
  const mix1122=Math.max(0,Math.min(1,o.mix||0));
  band1122(idx,1-mix1122);
  if(o.next!==undefined&&mix1122>0)band1122(o.next,mix1122); /* v1122 arm/leg in-between at frame change, no pop, no full ghost */
  x.restore();x.globalAlpha=1};
/* FPS stats: average, stable low (p10), worst drop, per scene */
const fpsSamples=[];let fpsLastT=performance.now();
const _frame229=frame;
frame=function(now){const dt=now-fpsLastT;fpsLastT=now;
  if(dt>0&&dt<1000){fpsSamples.push({t:now,dt,scene});
    /* v288: batch-trim instead of shifting a 900-item array every frame */
    if(fpsSamples.length>900)fpsSamples.splice(0,fpsSamples.length-600)}
  _frame229(now)};
function fpsStats(){const s=fpsSamples.filter(v=>v.t>performance.now()-10000).slice(-600); /* v802 recent 10s only, no misleading startup average */if(!s.length)return null;
  const dts=s.map(v=>v.dt).sort((a,b)=>a-b),avg=dts.reduce((a,b)=>a+b,0)/dts.length;
  return{avg:Math.round(1000/avg),low:Math.round(1000/dts[Math.floor(dts.length*.9)]),
    worst:Math.round(1000/dts[dts.length-1]),n:s.length,scene}}
window.__fpsStats=fpsStats;
