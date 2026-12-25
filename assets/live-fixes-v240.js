/* v240 live-fault fixes (browser check on old v231, reassessed on v239):
   hero no longer walks on roofs/walls/benches/logs, monster pack guaranteed
   in sight of zone entrance, city ground patches cached for FPS. */
function segDist(px,py,ax,ay,bx,by){
  const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
  let t=((px-ax)*dx+(py-ay)*dy)/L;t=clamp(t,0,1);
  return dist(px,py,ax+dx*t,ay+dy*t)}
const _solidAt240=solidAt;
solidAt=function(px,py){
  if(_solidAt240(px,py))return true;
  if(scene==='city'||SETTLEMENTS[scene]){
    /* building body solid to its baseline; only entrance step stays open */
    for(const b of placeBuildings()){const f=b.fp;
      const entrance=Math.abs(px-b.x)<48&&py>b.y-8;
      if(!entrance&&px>f[0]-16&&px<f[1]+16&&py>b.y-150&&py<b.y+56)
        return true}
    /* bench/log/tree/stone footprint + hero foot radius */
    if(typeof envPropsAround==='function')
      for(const p of envPropsAround(px,py,320)){
        const r={bench:52,log:56,tree:40,oak:40,pine:38,burnt:40,
          stone:50,stump:44,barrel:40,lantern:30,fence:44}[p.type];
        if(r&&dist(px,py,p.x,p.y)<r*p.s)return true}
  }
  if(scene==='city'){
    /* keep feet off the wall itself; gates stay passable */
    let nearGate=false;
    for(const g of GATES)if(dist(px,py,g.x,g.y)<86)nearGate=true;
    if(!nearGate)for(let i=0;i<WALL_POLY.length;i++){
      const a=WALL_POLY[i],b=WALL_POLY[(i+1)%WALL_POLY.length];
      if(segDist(px,py,a[0],a[1],b[0],b[1])<36)return true}
  }
  return false};
/* guaranteed visible monster pack close north of every zone entrance */
const _spawnLiving240=spawnLiving;
spawnLiving=function(r,zi){const list=_spawnLiving240(r,zi);
  if(!list._entrancePack240){list._entrancePack240=true;
    const spots=[]&&((r===1&&zi===4)?[[420,1010],[1024,1090],[1620,990],[1240,1285]]:
      (r===5&&zi===2)?[[820,1450],[960,1420],[1100,1420],[1240,1450]]: /* v1201 entrance pack south of mirror wall, not inside it */
      (r===5&&zi===3)?[[420,900],[850,1620],[1200,1620],[1620,900]]: /* v1202 molten toad in lake, pack on south bank */
      (r===5&&zi===4)?[[820,1450],[960,1420],[1100,1420],[1240,1450]]: /* v1203 entrance pack on open south apron */
      [[820,1300],[960,1240],[1100,1240],[1240,1300]]); /* v1267 entrance pack deleted, spaced homes only */
    spots.forEach(([px,py],i)=>{const e=list[i];if(!e)return;
      e.x=px;e.y=py;e.homeX=px;e.homeY=py;e.state='idle';e.t=3+i;
      e.tx=px;e.ty=py;e.deadUntil=0;e.alert=0;e.pack=9})}
  return list};
