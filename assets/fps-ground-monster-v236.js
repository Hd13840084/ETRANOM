/* v236 FPS + ground contact + monster visibility.
   City FPS cause: every hero/NPC/monster re-rendered 8 band slices per frame
   (dozens of scaled drawImage), labels and large-plate smoothing. Band frames
   are now pre-rendered once per 1/16 gait phase and blitted from cache.
   Monster atlases preload so Region 1 monsters are visible on entry, and a
   pack is guaranteed in sight north of the zone entrance. */
const _bandCache=new Map(),_bandCacheMax=192; /* v288 bounded LRU */
const _drawSpriteBands236=drawSpriteBands;
drawSpriteBands=function(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,amp,lean){
  /* v1047 live v1046 city FPS1-3 avg2-3 root: the 192-entry band
     cache thrashes when every hero/NPC gait frame x 16 phases x
     size misses, so each character allocated a canvas and drew
     8 band slices inside the frame. While struggling, one blit
     of the same real animated frame (legs/arms in the sheet,
     bob/sway/foot shadows unchanged) and no canvas allocation;
     the 8-band in-between returns when FPS is sustained. */
  if(typeof perfScale!=='undefined'&&perfScale<.62){
    const sway1047=Math.sin(phase*Math.PI*2)*amp*.45;
    x.drawImage(img,sx,sy,sw,sh,dx+sway1047+(lean||0)*.5,dy,dw,dh);
    return;
  }
  const ph16=Math.round(((phase%1)+1)%1*16)%16;
  /* v288: source and destination height belong in the key; the old key
     could reuse a frame built for a different sprite rectangle. */
  const key=(img.src||'')+'|'+sx+'|'+sy+'|'+sw+'|'+sh+'|'+
    Math.round(dw)+'|'+Math.round(dh)+'|'+ph16+'|'+
    Math.round(amp*2)+'|'+Math.round(lean*2);
  let cv=_bandCache.get(key);
  if(cv){_bandCache.delete(key);_bandCache.set(key,cv)} /* LRU refresh */
  if(!cv){cv=document.createElement('canvas');
    const pad=Math.ceil(Math.abs(amp)+Math.abs(lean)+6);
    cv.width=Math.ceil(dw)+pad*2;cv.height=Math.ceil(dh)+8;cv._pad=pad;
    const g=cv.getContext('2d'),bands=8,bh=sh/bands,dbh=dh/bands,ph=ph16/16;
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
    for(let i=0;i<bands;i++){const v=i/(bands-1);
      const sway=Math.sin(ph*Math.PI*2+v*2.4)*amp*(1-v*.72);
      const lift=v>.72?0:Math.max(0,Math.sin(ph*Math.PI*2+v*1.7))*amp*.34*.25; /* v259 feet band never lifts off ground */
      g.drawImage(img,sx,sy+i*bh,sw,bh+1,pad+sway+lean*(1-v),i*dbh-lift,dw,dbh+1)}
    while(_bandCache.size>=_bandCacheMax)
      _bandCache.delete(_bandCache.keys().next().value);
    _bandCache.set(key,cv)}
  x.drawImage(cv,dx-cv._pad,dy-4)};
window.__fps1047={bandCacheBypassLow:true,animationKept:true,extraButton:false,newSql:false};
window.__bandCacheReport=()=>({size:_bandCache.size,max:_bandCacheMax,
  keyIncludesSourceRect:true,lru:true});
/* stronger planted-foot contact: darker twin shadows, body sunk to baseline */
const _drawFrame236=drawFrame;
drawFrame=function(img,idx,px,py,h,dir,alpha,bob,tilt,opts){
  const o=opts||{};
  if(o.moving){const ph=o.phase||0;
    for(const k of[0,1]){const a=ph*Math.PI*2+k*Math.PI;
      const lift=Math.max(0,Math.cos(a)),dx=Math.sin(a)*h*.13*(dir<0?-1:1);
      x.fillStyle='rgba(0,0,0,'+(.18-lift*.08)+')';x.beginPath();
      x.ellipse(px+dx+3,py+5,h*(.115+lift*.04),h*(.038+lift*.014),0,0,7);x.fill()}}
  _drawFrame236(img,idx,px,py+3,h,dir,alpha,bob,tilt,o)};
/* preload monster atlases (region 1 first, then the rest idle) */
/* v264: no all-region preload; atlases lazy-load on first draw in their region */
/* guaranteed visible pack north of every zone entrance + boss gate label */
const _spawnLiving236=spawnLiving;
spawnLiving=function(r,zi){const list=_spawnLiving236(r,zi);
  if(!list._entrancePack){list._entrancePack=true;
    const spots=[[740,1140],[900,1060],[1150,1060],[1310,1140]];
    spots.forEach(([px,py],i)=>{const e=list[i];if(!e)return;
      e.x=px;e.y=py;e.homeX=px;e.homeY=py;e.state='roam';e.pack=9;
      e.tx=px;e.ty=py})}
  return list};
window.__fpsReport=function(){const s=window.__fpsStats&&window.__fpsStats();
  return s?('FPS avg '+s.avg+' low '+s.low+' worst '+s.worst+' n '+s.n+' scene '+s.scene):'no samples'};
