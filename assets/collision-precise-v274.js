/* v274 precise logical collision (Eron: fountain must be passable around,
   no illogical invisible walls). Foot point only vs real ground footprint:
   fountain basin ellipse, building front-wall band + entrance notch,
   wall line + gate openings/pillars, stall counter, lamp/tree trunks,
   bench/log/fence footprints, NPC feet. Behind buildings/trees is open. */
const COLLISION274={fountain:{x:1024,y:1038,rx:150,ry:70},foot:14};
function colEllipse(px,py,cx,cy,rx,ry){
  return ((px-cx)/rx)**2+((py-cy)/ry)**2<1}
function colSeg(px,py,ax,ay,bx,by){
  const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
  let t=((px-ax)*dx+(py-ay)*dy)/L;t=clamp(t,0,1);
  return dist(px,py,ax+dx*t,ay+dy*t)}
function colInPoly(px,py,poly){let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
    if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))inside=!inside}
  return inside}
function colBuilding(px,py,b){const f=b.fp;
  /* only the front wall / foundation band blocks; roof, sides behind the
     baseline and the yard in front stay walkable, entrance step open */
  if(px<f[0]+16||px>f[1]-16||py<b.y-16||py>b.y+52)return false;
  if(Math.abs(px-b.x)<44&&py>b.y+14)return false;
  return true}
function colProps(px,py){
  if(typeof envAtlas!=='undefined'&&!plateReady(envAtlas))return false; /* v719 undrawn props are not invisible solids */
  const all=typeof envAllProps==='function'?envAllProps():null;
  if(!all)return false;
  for(const p of all){
    if(Math.abs(p.x-px)>110||Math.abs(p.y-py)>80)continue;
    const s=p.s||1;
    if(p.type==='bench'&&colEllipse(px,py,p.x,p.y-4,56*s,18*s))return true; /* v690 footprint matches sprite */
    if(p.type==='log'&&colEllipse(px,py,p.x,p.y-3,52*s,16*s))return true;
    if(p.type==='fence'&&colEllipse(px,py,p.x,p.y-3,54*s,15*s))return true;
    const r={oak:24,pine:22,burnt:24,stone:34,stump:30,lantern:16,
      barrel:26}[p.type]; /* v690 same radii as ENV_SOLID */
    if(r&&dist(px,py,p.x,p.y)<r*s)return true}
  return false}
const _solidAt274=solidAt;
solidAt=function(px,py){
  if(scene==='outside'||scene==='bossroom')return _solidAt274(px,py);
  if(scene==='in'){const z=indoorSize();
    if(px<64||px>z.w-64||py<292||py>1696)return true;
    if(py>1606&&Math.abs(px-z.cx)>66)return true;
    if(px>z.cx-z.w*.28&&px<z.cx+z.w*.28&&py>1018&&py<1128)return true; /* v688 counter scales: settlement side gaps open */
    /* v843 fixed interior prop circles deleted: they blocked empty
       floor where no drawn prop stood (invisible walls). Counter,
       keeper, guest and walls remain the real interior bodies. */
    const gp=z.guest,gc=(T*.085+B.indexOf(curB)*.19)%1,
      gt=gc<.4?gc/.4:gc<.58?1:1-(gc-.58)/.42,
      ge=gt*gt*(3-2*Math.min(1,Math.max(0,gt))),
      gx=gp[0]+(ge-.5)*132;
    return dist(px,py,z.keeper[0],z.keeper[1])<22||dist(px,py,gx,gp[1])<21} /* v689 guest body solid */
  const info=sceneInfo();
  if(info){
    if(px<96||px>1952||py<96||py>1931)return true;
    /* v829 plate is ground truth: only real centre fire + boss-door
       pillars solid; undrawn landmark/companion/lamps/props/gate
       pillars deleted (invisible walls). */
    if(colEllipse(px,py,1024,940,95,48))return true;
    /* v843 visible region pieces are real bodies: tent footprint and
       tall landmark trunk solid, arch doorway stays open. Boxes are
       the same DEPTH pieces region-masterpiece draws. */
    const SX843=2048/1440,SY843=2027/1424;
    /* v859 collision reads the SAME measured DEPTH table that
       draws the pieces; no second hardcoded tent/landmark table */
    const pieces843=(window.__regionDepth852||{})[info.kind]||[];
    for(const q of pieces843){
      const cx=(q[0]+q[2])/2*SX843,w=(q[2]-q[0])*SX843;
      if(q[5]==='tent'&&colEllipse(px,py,cx,q[4]-26,w*.36,54))return true;
      if(q[5]==='tall'&&colEllipse(px,py,cx,q[4]-20,w*.16,44))return true}
    /* v852 arch pillars from the SAME measured DEPTH table that draws
       them: solid side columns at the real base, doorway opening
       (centre 34% of piece width, same as draw mask) stays open.
       No invisible wall on grass, no walking through a drawn pillar. */
    const depth852=window.__regionDepth852;
    if(depth852)for(const q of depth852[info.kind]||[]){
      if(q[5]!=='arch')continue;
      const dx=q[0]*SX843,dw=(q[2]-q[0])*SX843,base=q[4];
      if(py<base-120||py>base+20)continue; /* v859 pillar footprint at drawn base only */
      const cx=dx+dw/2,halfDoor=dw*.17;
      /* v857 only drawn pillar columns solid, not whole arch width */
      if(Math.abs(px-(dx+dw*.10))<34||Math.abs(px-(dx+dw*.90))<34)return true}
    if(info.kind==='zone'){ /* boss-door pillars solid */
      for(const g of[[1024,410],...(info.zi===5?[[420,470]]:[])]) /* v859 mini door on north arch base */
        for(const s of[-82,82])
          if(dist(px,py,g[0]+s,g[1]+16)<24)return true}
    for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true; /* v673 guard body */
    return false}
  if(SETTLEMENTS[scene]){const st=SETTLEMENTS[scene];
    if(px<96||px>1952||py<96||py>1931)return true;
    for(const b of placeBuildings())if(colBuilding(px,py,b))return true;
    for(const s of[-82,82])
      if(dist(px,py,st.gate[0]+s,st.gate[1]+16)<24)return true;
    for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true;
    if(colEllipse(px,py,st.center[0],st.center[1]+30,134,60) /* v389 basin + hero footprint: body cannot stand in the water, ring around stays open */)return true; /* v318 exact well basin ellipse; ring around passable */
    /* v692 old-plate SETTLEMENT_SOLIDS deleted: no invisible walls where no entity stands */
    return colProps(px,py)}
  if(scene!=='city')return _solidAt274(px,py);
  /* Ash City */
  for(const v of WALL_POLY)if(dist(px,py,v[0],v[1]+20)<38)return true; /* v319 towers solid even beside a gate */
  const nearGate=GATES.some(g=>dist(px,py,g.x,g.y)<64);
  if(!nearGate){
    if(!colInPoly(px,py,WALL_POLY))return true;
    for(let i=0;i<WALL_POLY.length;i++){
      const a=WALL_POLY[i],b=WALL_POLY[(i+1)%WALL_POLY.length];
      if(colSeg(px,py,a[0],a[1],b[0],b[1])<20)return true}
    for(const v of WALL_POLY)if(dist(px,py,v[0],v[1]+20)<34)return true}
  for(const g of GATES){const side=g.id==='west'||g.id==='east';
    for(const s of[-82,82]){
      const gx=side?g.x:g.x+s,gy=side?g.y+s:g.y+16;
      if(dist(px,py,gx,gy)<25)return true}}
  for(const b of B)if(colBuilding(px,py,b))return true;
  const F=COLLISION274.fountain;
  if(colEllipse(px,py,F.x,F.y,F.rx,F.ry))return true;
  /* market stall counter/base only, not its whole sprite */
  if(px>1442&&px<1598&&py>1366&&py<1426)return true;
  for(const lp of[[860,700],[1188,700],[860,1300],[1188,1300],
      [700,1030],[1348,1030]])
    if(dist(px,py,lp[0],lp[1])<13)return true;
  for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true;
  return colProps(px,py)};
/* sub-step movement: smooth tangential slide, no tunnelling at low FPS */
const _moveHero274=moveHero;
moveHero=function(dt){const n=(typeof perfScale!=='undefined'&&perfScale<.35)?1:(typeof perfScale!=='undefined'&&perfScale<.62)?2:4; /* v1210 live FPS4-7 root: 4 collision substeps x 6 sim steps ran base move+updateLiving+boss 24x per rendered frame; at 1/24 sim step hero moves ~15px, inside footprint probes, so severe pressure needs one substep */for(let i=0;i<n;i++)_moveHero274(dt/n)};
window.__collision274=COLLISION274;
