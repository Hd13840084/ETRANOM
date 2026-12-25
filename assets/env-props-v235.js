/* v235 detailed sparse environmental props (Eron approved design).
   Replaces v230 simple code shapes + random scatter completely.
   Transparent pixel sprites cropped from the approved design sheet,
   hand-placed clusters, camera-view only, contact+directional shadow,
   y-depth vs hero, footprint-only collision. NPC/cat movement, outside
   plot/gate interaction and FPS adaptation fixes from v230 are preserved. */
const ENV_TYPES={oak:0,pine:1,burnt:2,stone:3,pebbles:4,log:5,stump:6,bush:7,
  flower:8,grass:9,fence:10,lantern:11,bench:12,barrel:13};
const ENV_SIZE={oak:210,pine:205,burnt:205,stone:118,pebbles:86,log:132,stump:104,
  bush:104,flower:92,grass:82,fence:118,lantern:112,bench:112,barrel:88};
const ENV_SOLID={oak:24,pine:22,burnt:24,stone:34,log:38,stump:30,fence:30,
  lantern:16,bench:34,barrel:26};
const envAtlas=(window.__outsideWarmImgs1114&&window.__outsideWarmImgs1114['assets/env-props-detailed-v235.webp'])||loadPlate(new Image(),'assets/env-props-detailed-v235.webp','high'); /* v1114 reuse boot-warmed image, decode shared */ /* v984 fence/bridge rails drawn before collision */
function envProp(type,x,y,s,seed){return{type,x,y,s:s||1,seed:seed||0}}
function envCluster(out,cx,cy,items){for(const[type,dx,dy,s]of items)
  out.push(envProp(type,cx+dx,cy+dy,s||1,(cx+cy+dx*3+dy)%17))}
/* ---- Ash City: hand clusters by walls/buildings, roads & plaza empty ---- */
function envCityProps(){const out=[];
  envCluster(out,285,845,[['oak',0,0,1],['bush',-52,54,.9],['flower',64,66,.9]]);
  envCluster(out,700,405,[['lantern',0,0,1],['bench',160,26,1]]);
  envCluster(out,1190,405,[['bench',0,0,1],['lantern',160,26,1]]);
  envCluster(out,1790,650,[['pine',0,0,1],['stone',-72,58,.95],['grass',58,70,.9]]);
  envCluster(out,315,850,[['bush',0,0,1],['barrel',104,30,1]]);
  envCluster(out,1735,850,[['barrel',0,0,1],['flower',-104,38,.95]]);
  envCluster(out,330,1250,[['fence',0,0,1],['grass',116,42,.9]]);
  envCluster(out,1720,1250,[['lantern',0,0,1],['bench',-132,30,1]]);
  envCluster(out,620,1645,[['flower',0,0,1],['bush',118,28,.9],['pebbles',-104,48,1]]);
  envCluster(out,1430,1645,[['bench',0,0,1],['lantern',132,24,1]]);
  envCluster(out,1024,1435,[['lantern',-330,0,1],['lantern',330,0,1]]);
  /* v565 screenshot-exact fountain ring: four benches diagonal to the
     blue basin, flower planters and lanterns on the stone ring, all
     separate y-sorted entities with footprint collision, ring path
     around the basin stays open (benches outside the basin ellipse). */
  envCluster(out,724,790,[['bench',0,0,1],['flower',-92,36,.9],['lantern',-150,-30,1]]);
  envCluster(out,1324,790,[['bench',0,0,1],['flower',92,36,.9],['lantern',150,-30,1]]);
  envCluster(out,724,1160,[['bench',0,0,1],['flower',-92,36,.9]]);
  envCluster(out,1324,1160,[['bench',0,0,1],['flower',92,36,.9]]);
  envCluster(out,860,640,[['lantern',0,0,1],['flower',64,44,.85]]);
  envCluster(out,1188,640,[['lantern',0,0,1],['flower',-64,44,.85]]);
  /* v566 hedge + flower rows flanking the continuous stone paths,
     never on the path itself, like the approved screenshot. */
  for(const hy of [560,760,1240,1440,1640]){
    envCluster(out,812,hy,[['bush',0,0,.95],['flower',-70,40,.85]]);
    envCluster(out,1236,hy,[['bush',0,0,.95],['flower',70,40,.85]])}
  for(const hx of [560,760,1288,1488]){
    envCluster(out,hx,812,[['bush',0,0,.95],['grass',66,42,.85]]);
    envCluster(out,hx,1236,[['bush',0,0,.95],['grass',-66,42,.85]])}
  /* v609 city gate flanks: lantern+flower depth entities beside every
     gate opening, gate path itself stays open. */
  if(typeof GATES!=='undefined')for(const g of GATES){
    envCluster(out,g.x-190,g.y+70,[['lantern',0,0,1],['flower',-64,44,.85]]);
    envCluster(out,g.x+190,g.y+70,[['lantern',0,0,1],['flower',64,44,.85]])}
  return out}
/* ---- Settlements: clusters by houses/fences/water edge, main path empty ---- */
function envSettlementProps(){const st=SETTLEMENTS[scene];if(!st)return[];
  const kind=scene==='grainfield'?['oak','fence','flower']:scene==='rootwood'?
    ['pine','log','bush']:['stone','stump','lantern'];
  const anchors=[[315,455],[1735,455],[315,920],[1735,920],[620,1660],[1430,1660],
    [620,620],[1430,620]];
  const out=[];
  /* v570 settlement centre ring like city screenshot: benches, lanterns
     and flowers around well/fire, path around centre stays open. */
  envCluster(out,st.center[0]-300,st.center[1]-170,[['bench',0,0,1],['flower',-92,36,.9],['lantern',-150,-30,1]]);
  envCluster(out,st.center[0]+300,st.center[1]-170,[['bench',0,0,1],['flower',92,36,.9],['lantern',150,-30,1]]);
  envCluster(out,st.center[0]-300,st.center[1]+200,[['bench',0,0,1],['flower',-92,36,.9]]);
  envCluster(out,st.center[0]+300,st.center[1]+200,[['bench',0,0,1],['flower',92,36,.9]]);
  /* v573 settlements rich like screenshot: hedge/flower rows flank the
     main stone path, gate lanterns, building-front gardens at the sides
     (entrance centre stays open), identity kind per settlement. */
  const hedge=scene==='ironhollow'?'stone':'bush';
  for(const hy of [560,760,1240,1440,1640]){
    if(Math.abs(hy-st.center[1])<260)continue;
    envCluster(out,st.center[0]-212,hy,[[hedge,0,0,.95],['flower',-70,40,.85]]);
    envCluster(out,st.center[0]+212,hy,[[hedge,0,0,.95],['flower',70,40,.85]])}
  envCluster(out,st.gate[0]-170,st.gate[1]+90,[['lantern',0,0,1],['flower',-64,44,.85]]);
  envCluster(out,st.gate[0]+170,st.gate[1]+90,[['lantern',0,0,1],['flower',64,44,.85]]); /* v614 settlement gate benches */ envCluster(out,st.gate[0]-330,st.gate[1]+120,[['bench',0,0,1]]);envCluster(out,st.gate[0]+330,st.gate[1]+120,[['bench',0,0,1]]);
  for(const b of st.buildings){
    envCluster(out,b.fp[0]+40,b.y+150,[['flower',0,0,.9],['barrel',-84,30,.95]]);
    envCluster(out,b.fp[1]-40,b.y+150,[['flower',0,0,.9],[kind[1],84,30,.9]]); /* v610 entrance-side lantern, doorway centre open */ envCluster(out,b.x+230,b.y+120,[['lantern',0,0,.95]])}
  anchors.forEach(([cx,cy],i)=>{
    if(dist(cx,cy,st.center[0],st.center[1])<340)return;
    if(dist(cx,cy,st.gate[0],st.gate[1])<300)return;
    for(const b of st.buildings){const f=b.fp;
      if(cx>f[0]-170&&cx<f[1]+170&&cy>f[2]-80&&cy<b.y+260)return}
    envCluster(out,cx,cy,[[kind[i%3],0,0,1],
      [i%2?'flower':'grass',112,44,.9],[i%2?'pebbles':'bush',-104,52,.9]])});
  return out}
/* ---- Danger regions: natural clusters, gates/boss doors/centre empty ---- */
/* v325: prop palette follows each approved region identity, using the
   existing approved sprite set only. Glass desert / volcano / ice hall
   no longer grow generic oak+flowers; the clock city gets ruin props. */
const ENV_REGION_PALETTE=[
  ['burnt','log','grass','pebbles'],      /* burnt forest */
  ['stump','log','grass','bush'],         /* echo swamp */
  ['pine','stone','pebbles','grass'],     /* cold-iron mountain */
  ['stone','log','pebbles','grass'],      /* salt-storm coast */
  ['stone','stump','pebbles','pebbles'],  /* glass desert */
  ['oak','log','flower','bush'],          /* luminous mushroom forest */
  ['stone','fence','barrel','lantern'],   /* ruined clock city */
  ['burnt','stone','pebbles','pebbles'],  /* earth-heart volcano */
  ['pine','stone','pebbles','pebbles'],   /* eternal-ice hall */
  ['burnt','stone','lantern','pebbles']]; /* sky rift / ash crown */
window.__envRegionPalette325={regions:ENV_REGION_PALETTE.length,
  identityAligned:true};
function envRegionProps(){const i=sceneInfo();if(!i)return[];
  const pal=ENV_REGION_PALETTE[i.r-1]||ENV_REGION_PALETTE[0];
  const zi=i.kind==='hub'?0:i.zi;
  const layout=typeof areaLayout==='function'?areaLayout(i.r,zi):null;
  const segD=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],
    L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,
      ((px-a[0])*dx+(py-a[1])*dy)/L));
    return dist(px,py,a[0]+dx*t,a[1]+dy*t)};
  const out=[];
  for(let gx=0;gx<4;gx++)for(let gy=0;gy<4;gy++){
    const h1=hash(gx*13+i.r*7,gy*17+zi*11),
      h2=hash(gx*29+zi*3,gy*7+i.r*19);
    const cx=330+gx*465+(h1-.5)*180;
    const cy=560+gy*405+(h2-.5)*150;
    if(dist(cx,cy,1024,1013)<360)continue;
    if(dist(cx,cy,1024,300)<300||dist(cx,cy,1024,1780)<300)continue;
    if(dist(cx,cy,1024,470)<300||dist(cx,cy,420,470)<300)continue;
    if(layout&&layout.paths.some(pts=>pts.some((p,pi)=>
      pi+1<pts.length&&segD(cx,cy,p,pts[pi+1])<165)))continue;
    if(h1<.24)continue; /* seeded gaps, not the same lattice holes */
    const mir=(gx+gy+i.r+zi)%2?1:-1,sc=.85+h2*.27,
      rot=(gx+gy+zi)%4;
    envCluster(out,cx,cy,[[pal[rot],0,0,sc],
      [pal[(rot+1)%4],128*mir,46,.95*sc],
      [pal[(rot+2)%4],-112*mir,58,.9*sc],
      [pal[(rot+3)%4],34*mir,76,.85*sc]])}
  /* v574 region entrance + boss-door lanterns and centre ring identity,
     paths and doors stay open, palette follows region identity. */
  envCluster(out,854,360,[['lantern',0,0,1],[pal[3],-70,44,.85]]);
  envCluster(out,1194,360,[['lantern',0,0,1],[pal[2],70,44,.85]]);
  envCluster(out,250,560,[['lantern',0,0,1],[pal[1],80,40,.9]]); /* v611 boss-door right flank */ envCluster(out,590,560,[['lantern',0,0,1],[pal[2],-80,40,.9]]);
  envCluster(out,724,843,[['bench',0,0,1],[pal[2],-92,36,.9]]);
  envCluster(out,1324,843,[['bench',0,0,1],[pal[3],92,36,.9]]);
  /* v613 hub zone-gate flanks, gate openings stay open */
  if(i.kind==='hub'&&typeof ZONE_GATES!=='undefined')for(const g of ZONE_GATES){
    envCluster(out,g[0]-150,g[1]+70,[['lantern',0,0,.95],[pal[2],-60,40,.85]]);
    envCluster(out,g[0]+150,g[1]+70,[['lantern',0,0,.95],[pal[3],60,40,.85]])}
  envCluster(out,724,1213,[[pal[0],0,0,.95],[pal[2],-92,36,.9]]);
  envCluster(out,1324,1213,[[pal[0],0,0,.95],[pal[3],92,36,.9]]);
  return out}
/* ---- Outside city: sparse clusters by roads/water/edges, plots empty ---- */
function envOutsideProps(cx,cy,rad){const out=[],cell=1500;
  /* v575 outside plaza ring like screenshot: benches, lanterns, flowers
     around central fountain, roads and plot entrances stay open. */
  if(dist(cx,cy,OUT_W/2,OUT_H/2)<rad+700){
    envCluster(out,OUT_W/2-430,OUT_H/2-300,[['bench',0,0,1],['flower',-92,36,.9],['lantern',-170,-30,1]]);
    envCluster(out,OUT_W/2+430,OUT_H/2-300,[['bench',0,0,1],['flower',92,36,.9],['lantern',170,-30,1]]);
    envCluster(out,OUT_W/2-430,OUT_H/2+330,[['bench',0,0,1],['flower',-92,36,.9]]);
    envCluster(out,OUT_W/2+430,OUT_H/2+330,[['bench',0,0,1],['flower',92,36,.9]]);
    envCluster(out,OUT_W/2-260,OUT_H/2-520,[['lantern',0,0,1],['bush',-80,40,.95]]);
    envCluster(out,OUT_W/2+260,OUT_H/2-520,[['lantern',0,0,1],['bush',80,40,.95]])}
  /* v612 outside return-gate flanks, road centre stays open */
  if(dist(cx,cy,OUT_W/2,OUT_H-420)<rad+700){
    envCluster(out,OUT_W/2-300,OUT_H-350,[['lantern',0,0,1],['flower',-80,44,.9],['bench',-170,20,1]]);
    envCluster(out,OUT_W/2+300,OUT_H-350,[['lantern',0,0,1],['flower',80,44,.9],['bench',170,20,1]])}
  const x0=Math.floor((cx-rad)/cell),x1=Math.floor((cx+rad)/cell);
  const y0=Math.floor((cy-rad)/cell),y1=Math.floor((cy+rad)/cell);
  for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){
    const h=hash(gx*7+31,gy*11+17);if(h<.28)continue;
    const px=gx*cell+420+h*620,py=gy*cell+430+hash(gy,gx)*600;
    if(px<260||px>OUT_W-260||py<260||py>OUT_H-260)continue;
    if(Math.abs(px-OUT_W/2)<300||Math.abs(py-OUT_H/2)<300)continue;
    if(dist(px,py,OUT_W/2,OUT_H/2)<900)continue;
    if(dist(px,py,OUT_W/2,OUT_H-420)<520)continue;
    if(dist(px,py,OUT_W/2+820,OUT_H-1080)<560)continue; /* v891 carpenter/architect workshop clear */
    {const _dd=typeof outDistrictAt==='function'?outDistrictAt(px,py):0;
     if(_dd){const _r=districtRect(_dd);
       if(dist(px,py,_r.x+2030,_r.y+(_dd===1?820:_dd===7?900:1140))<520)continue}} /* v892 district warden/waystone clear */
    if(typeof outInWater==='function'&&outInWater(px,py))continue;
    const pq=typeof plotAt==='function'?plotAt(px,py):null;
    if(pq&&Math.abs(px-pq.x)<330&&Math.abs(py-pq.y)<310)continue;
    const d=typeof outDistrictAt==='function'?outDistrictAt(px,py):1;
    const tree=d===8?'pine':d===4||d===10?'burnt':'oak';
    envCluster(out,px,py,[[tree,0,0,1],
      [d%3===0?'stone':d%3===1?'bench':'lantern',150,52,.95],
      [d%2?'flower':'grass',-132,64,.9]])}
  return out}
const _envCache={};
function envBossRoomProps(){ /* v860 plate is themed truth: duplicate env props over boss plate deleted */
  return[];if(!bossRoom)return[];const pal=ENV_REGION_PALETTE[bossRoom.r-1]||ENV_REGION_PALETTE[0],out=[];
  const s=bossRoom.r*31+bossRoom.zi*17+(bossRoom.kind==='boss'?101:7),
    dx=(s%90)-45,dy=(s%70)-35,rot=s%4;
  envCluster(out,330+dx,760+dy,[[pal[rot],0,0,.95],[pal[(rot+2)%4],110,48,.9],['lantern',-90,30,.95]]);
  envCluster(out,1718-dx,760-dy,[[pal[(rot+1)%4],0,0,.95],[pal[(rot+3)%4],-110,48,.9],['lantern',90,30,.95]]);
  envCluster(out,360-dy,1420+dx,[[pal[(rot+2)%4],0,0,.9],['bench',130,36,.95]]);
  envCluster(out,1688+dy,1420-dx,[[pal[(rot+3)%4],0,0,.9],['bench',-130,36,.95]]);
  return out}
function envAllProps(){if(scene==='outside')return null;
  const key=scene==='bossroom'&&bossRoom?'boss-'+bossRoom.r+'-'+bossRoom.zi+'-'+bossRoom.kind:scene; /* v712 mini/boss props never share cache */
  if(!_envCache[key])_envCache[key]=scene==='city'?envCityProps():
    SETTLEMENTS[scene]?envSettlementProps():scene==='bossroom'?envBossRoomProps():envRegionProps();
  return _envCache[key]}
function envCap(){const base=scene==='city'?72:scene==='outside'?24: /* v945 outside rich but not crowded: sparse real props like city */
  SETTLEMENTS[scene]?64:64; /* v691 drawn props cover collision radius, no invisible bench/tree */
  return perfScale<.42?Math.ceil(base*.45):perfScale<.62?Math.ceil(base*.7):base} /* v941 FPS first */
let _envAroundCache892={key:'',at:0,rows:[]};
function envPropsAround(cx,cy,rad){
  /* v892 outside props are deterministic; cache the sorted/capped set
     for 500ms per camera cell instead of regenerating+sorting it on
     every frame and every collision probe (outside FPS). */
  if(scene==='outside'){
    const key=Math.floor(cx/300)+'_'+Math.floor(cy/300)+'_'+rad+'_'+envCap();
    const now=Date.now();
    if(_envAroundCache892.key===key) /* v941 no TTL: at FPS1 every cache expired every frame */
      return _envAroundCache892.rows;
    const rows=envOutsideProps(cx,cy,rad+320)
      .filter(p=>Math.abs(p.x-cx)<rad&&Math.abs(p.y-cy)<rad)
      .sort((a,b)=>dist(a.x,a.y,hero.x,hero.y)-dist(b.x,b.y,hero.x,hero.y))
      .slice(0,envCap()).sort((a,b)=>a.y-b.y);
    rows.keys894=new Set(rows.map(p=>p.type+'_'+Math.round(p.x)+'_'+Math.round(p.y))); /* v894 drawn key set cached with rows, no Set rebuild per collision probe (FPS) */
    _envAroundCache892={key,at:now,rows};return rows}
  const all=envAllProps();
  if(!all)return[];
  return all.filter(p=>Math.abs(p.x-cx)<rad&&Math.abs(p.y-cy)<rad)
    .sort((a,b)=>dist(a.x,a.y,hero.x,hero.y)-dist(b.x,b.y,hero.x,hero.y))
    .slice(0,envCap()).sort((a,b)=>a.y-b.y)}
function drawEnvSpriteAt(type,px,py,size,seed){
  const idx=ENV_TYPES[type];if(idx===undefined||!plateReady(envAtlas))return false;
  const _th=Math.floor(((Date.now()+126e5)%864e5)/36e5),night=_th>=20||_th<6; /* v942 no Date allocation per prop per frame */
  const sway=['oak','pine','burnt','bush','flower','grass'].includes(type)?
    Math.sin(T*1.5+(seed||0))*0.012:0;
  x.save();x.translate(px,py);
  /* dirt/stone base + contact shadow + directional shadow to lower-right */
  /* v303 one grounded contact shadow (the old dirt+directional+contact
     stack read as a floating dark slab under benches/props). */
  x.fillStyle='rgba(0,0,0,.20)';x.beginPath(); /* v911 soft shadow under real prop only */
  x.ellipse(5,5,size*.31,size*.074,0,0,7);x.fill();
  if(type==='lantern'&&night){
    /* v991 soft-edged halo: one cached radial-gradient sprite
       blitted, never hard-edged alpha circles, no per-frame
       gradient allocation */
    if(!window.__lampHalo991&&typeof document!=='undefined'){
      const hc=document.createElement('canvas');
      hc.width=hc.height=128;
      const hg=hc.getContext('2d');
      const gr=hg.createRadialGradient(64,64,4,64,64,64);
      gr.addColorStop(0,'rgba(255,214,130,.50)');
      gr.addColorStop(.45,'rgba(255,196,96,.16)');
      gr.addColorStop(.72,'rgba(255,192,88,.05)');
      gr.addColorStop(1,'rgba(255,190,80,0)');
      hg.fillStyle=gr;hg.fillRect(0,0,128,128);
      window.__lampHalo991=hc;
    }
    if(window.__lampHalo991){
      const hr=size*.72; /* v1008 round lamp light, no rectangular wash */
      x.drawImage(window.__lampHalo991,-hr,-size*.78-hr,hr*2,hr*2);
    }}
  /* v908 hero readable behind bush/tree/lantern/bench exactly
     like city/settlement building pieces: a prop standing in
     front of the hero fades, never swallows the hero body */
  if(!window.__cacheRender943&&typeof hero!=='undefined'&&hero.y<py-2&& /* v943 hero fade is live, never baked into a static cache */
     hero.y>py-size*.95&&Math.abs(hero.x-px)<size*.40)
    x.globalAlpha=.12; /* v937 hero/NPC readable behind fence/prop */
  x.rotate(sway);
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.82)?'medium':'high'; /* v942 env atlas downsample medium while struggling; bodies stay high */
  /* v941 bench/log/trunk in water deleted; bridge fence exempt */
  if(scene==='outside'&&['bench','log','stump','barrel'].includes(type)&&
     typeof outInWater==='function'&&outInWater(px,py)){x.restore();return false}
  x.drawImage(envAtlas,(idx%7)*256,Math.floor(idx/7)*256,256,256,
    -size/2,-size*.945,size,size); /* v941 alpha bbox bottom 242/256 = feet exactly on py */
  x.restore();return true}
function drawEnvProp(p){drawEnvSpriteAt(p.type,p.x,p.y,(ENV_SIZE[p.type]||100)*p.s,p.seed)}
/* v289: props are independent y-sorted entities in each scene renderer,
   not painted around the hero. This gives correct depth against buildings,
   NPCs, monsters, gates and houses, and lets the camera frame (not only a
   small hero radius) decide which sparse props are visible. */
function envDepthEntities(cam){
  if(scene==='in')return[]; /* v604 boss-room props are depth entities */
  const rad=Math.min(980,Math.max(cam.viewW||760,cam.viewH||760)/2+280);
  return envPropsAround(cam.x,cam.y,rad)
    .map(p=>({y:p.y,x:p.x,f:()=>drawEnvProp(p)}))}
window.__envDepth289={independentEntities:true,heroPaintedProps:false,
  scenes:['city','settlements','regions','outside','bossroom','interiors'],densityCapsKept:true};
/* v323: night tint moved out of drawHero. It used to paint a hard-edged
   1800x1400 rectangle around the hero inside the depth sort, tinting
   only entities drawn before the hero. Full-screen overlay now. */
const _solidAt235=solidAt;
solidAt=function(px,py){if(_solidAt235(px,py))return true;
  if(scene==='in'){ /* v605 interior prop footprints only; counter/keeper/exit paths stay open */
    const z=indoorSize();for(const [fx,fy,r] of [[.13,760,46],[.88,820,34],[.16,1430,34],[.84,1450,62],[.90,520,34],[.10,1180,46]])
      if(dist(px,py,z.w*fx,fy)<r)return true;return false}
  /* v290: direct footprint scan; envPropsAround sorted/sliced on every
     collision probe and was a major low-FPS cost. Outside props are
     generated around the probe without sorting. */
  let props;
  if(scene==='outside'){
    /* v905 collision FPS: deterministic outside props cached per
       300px cell; regenerating clusters on every probe (hero sim
       steps + cats + routing) was a standing-FPS cost. */
    const key=Math.floor(px/300)+'_'+Math.floor(py/300);
    const now=Date.now();
    if(!window.__envProbe905||window.__envProbe905.key!==key||
       false) /* v941 probe cache keyed by cell only */
      window.__envProbe905={key,at:now,rows:envOutsideProps(px,py,520)};
    props=window.__envProbe905.rows;
  }else props=envAllProps();
  if(!props)return false;
  /* v857 undrawn capped props are never invisible solids.
     v892 stable prop keys: regenerated prop objects never matched the
     drawn Set by identity, so outside prop collision silently never
     fired; keys make drawn==solid exact again. */
  if(scene==='outside'||scene==='bossroom'){
    const drawnRows=envPropsAround(hero.x,hero.y,980);
    const drawn=drawnRows.keys894||new Set(drawnRows
      .map(p=>p.type+'_'+Math.round(p.x)+'_'+Math.round(p.y))); /* v894 cached drawn keys */
    props=props.filter(p=>drawn.has(p.type+'_'+Math.round(p.x)+'_'+Math.round(p.y)))}
  for(const p of props){
    if(Math.abs(p.x-px)>90||Math.abs(p.y-py)>90)continue;
    const r=ENV_SOLID[p.type];
    if(r&&dist(px,py,p.x,p.y)<r*p.s)return true}
  return false};
/* Preserved v230 fixes: NPCs really walk, cats wander, outside interaction */
const _npcState235=npcState;
npcState=function(n){const st=_npcState235(n);
  if(st.mode==='walk')return st;
  const cyc=((T*.55+n.t)%10+10)%10;
  if(cyc<6){const q=cyc<3?cyc/3:1-(cyc-3)/3,walked=q*n.range*2;
    return{mode:'walk',x:n.home-n.range+walked,y:n.homeY+Math.sin(q*Math.PI)*4,
      dir:cyc<3?1:-1,phase:walked/170}}
  return st};
/* v680 dead city-only cat override deleted: index updateCat moves city + settlement cats in their own scene with footprint collision. */
const _findNear235=findNear;
findNear=function(){if(scene==='outside'){
    for(const n of placeNpcs())if(dist(hero.x,hero.y,n.x,n.y)<190)
      return{type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc}; /* v697 stall keeper talkable before plot/gate */
    const gd=dist(hero.x,hero.y,OUT_W/2,OUT_H-420);
    const pq=plotAt(hero.x,hero.y);
    if(pq&&pq.d<360&&pq.d<=gd)return{type:'plot',district:pq.district,plot:pq.plot,
      x:pq.x,y:pq.y,label:'🏡 '+DISTRICTS[pq.district-1][0]+' — قطعه '+plotFa959(pq.district,pq.plot)};
    if(gd<420)return{type:'outsideGate',x:OUT_W/2,y:OUT_H-420,label:'🏰 برگشت به شهر خاکستر'};
    if(pq)return{type:'plot',far:true,tx:pq.x,ty:pq.y+120,
      label:'🚶 رفتن به قطعه '+plotFa959(pq.district,pq.plot)+' — '+DISTRICTS[pq.district-1][0]}}
  return _findNear235()};
/* v555 second FPS adapt interval removed: it realloc'd the canvas every 900ms and thrashed frames; frame adapt with cooldown remains */

window.__envHeroFade908={propFade42:true,heroReadableBehindProp:true,extraButton:false,newSql:false,richCityV291Applied:false};
