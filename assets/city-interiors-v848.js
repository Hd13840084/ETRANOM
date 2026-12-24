/* v848 Ash City interiors as separate living entities.
   Root fault: each city room was one flat interior photo with the
   same generic crate/barrel/plant/table props drawn over it, while
   collision was one fixed counter band in the room centre even when
   the keeper stood elsewhere (invisible wall + walking through the
   photographed furniture). Fix: the ACTUAL pieces of each building's
   own interior picture are extracted with soft masks and composed
   as separate depth entities (back wall, left/right furniture,
   identity feature, real counter, lower props) around a clean
   room plate at their exact original coordinates, so the room
   stays rich and seamless while counter/furniture are real depth
   entities the hero walks behind. Collision reads the same layout
   table: entity footprints only, keeper/guest feet, walls and the
   exit corridor. No flat-photo-only room, no generic props,
   no section labels, one exit ring, anime v207 at scale 148.
   Rich-city v291 NOT applied. No extra button. No new SQL. */
(function(){
  /* crop = [x,y,w,h] fractions of assets/interiors/<id>.webp;
     featureSolid=false means rug/arena/carpet/aisle you walk on. */
  const ROOM={
    guild:{floor:'#5b4632',deep:'#2a1d16',glow:'rgba(255,205,110,.18)',
      wall:[0,0,1,.28],left:[.01,.34,.30,.42],right:[.69,.34,.30,.42],
      feature:[.35,.34,.30,.48],featureSolid:false,
      counter:[.22,.06,.56,.24],counterX:704,
      lowL:[.02,.76,.28,.22],lowR:[.70,.76,.28,.22]},
    pvp:{floor:'#5a4a42',deep:'#281a20',glow:'rgba(255,150,130,.16)',
      wall:[0,0,1,.27],left:[.02,.27,.27,.43],right:[.71,.27,.27,.43],
      feature:[.30,.36,.40,.40],featureSolid:false,
      counter:[.28,.05,.44,.22],counterX:704,
      lowL:[.02,.74,.27,.23],lowR:[.71,.74,.27,.23]},
    stable:{floor:'#7a6238',deep:'#382a18',glow:'rgba(255,215,140,.18)',
      wall:[0,0,1,.24],left:[.01,.20,.34,.55],right:[.65,.20,.34,.55],
      feature:[.36,.25,.28,.58],featureSolid:false,
      counter:[.34,.82,.32,.16],counterX:704,
      lowL:[.02,.78,.28,.20],lowR:[.70,.78,.28,.20]},
    smith:{floor:'#5c5148',deep:'#241c18',glow:'rgba(255,140,70,.20)',
      wall:[0,0,1,.30],left:[.01,.30,.30,.48],right:[.69,.30,.30,.48],
      feature:[.36,.08,.28,.34],featureSolid:true,
      counter:[.24,.72,.52,.24],counterX:704,
      lowL:[.02,.78,.27,.20],lowR:[.71,.78,.27,.20]},
    inn:{floor:'#6d4b2c',deep:'#2e1e12',glow:'rgba(255,190,100,.20)',
      wall:[0,0,1,.30],left:[.01,.25,.34,.52],right:[.64,.28,.34,.50],
      feature:[.30,.48,.34,.34],featureSolid:true,
      counter:[.55,.48,.38,.30],counterX:930,
      lowL:[.02,.78,.28,.20],lowR:[.70,.78,.28,.20]},
    alch:{floor:'#46584e',deep:'#1c2a24',glow:'rgba(120,255,190,.16)',
      wall:[0,0,1,.28],left:[.01,.24,.30,.50],right:[.69,.24,.30,.50],
      feature:[.36,.24,.28,.36],featureSolid:true,
      counter:[.22,.72,.56,.24],counterX:704,
      lowL:[.02,.76,.27,.21],lowR:[.71,.76,.27,.21]},
    clinic:{floor:'#8a7a5c',deep:'#4a3e2c',glow:'rgba(190,255,210,.18)',
      wall:[0,0,1,.28],left:[.01,.22,.34,.50],right:[.65,.22,.34,.50],
      feature:[.34,.44,.32,.34],featureSolid:true,
      counter:[.58,.58,.36,.28],counterX:920,
      lowL:[.02,.78,.28,.20],lowR:[.70,.78,.28,.20]},
    ench:{floor:'#40304e',deep:'#1a1226',glow:'rgba(190,140,255,.20)',
      wall:[0,0,1,.28],left:[.01,.24,.30,.50],right:[.69,.24,.30,.50],
      feature:[.32,.32,.36,.40],featureSolid:false,
      counter:[.24,.08,.52,.22],counterX:704,
      lowL:[.02,.76,.27,.21],lowR:[.71,.76,.27,.21]},
    temple:{floor:'#5c3a30',deep:'#2a1410',glow:'rgba(255,150,70,.22)',
      wall:[0,0,1,.28],left:[.01,.28,.30,.48],right:[.69,.28,.30,.48],
      feature:[.38,.30,.24,.52],featureSolid:false,
      counter:[.36,.04,.28,.26],counterX:704,
      lowL:[.02,.78,.27,.20],lowR:[.71,.78,.27,.20]},
    guard:{floor:'#55504a',deep:'#26221e',glow:'rgba(170,200,255,.14)',
      wall:[0,0,1,.27],left:[.01,.24,.31,.48],right:[.68,.24,.31,.48],
      feature:[.34,.36,.32,.36],featureSolid:true,
      counter:[.62,.34,.34,.34],counterX:930,
      lowL:[.02,.76,.28,.21],lowR:[.70,.76,.28,.21]},
    market:{floor:'#7a6a4a',deep:'#3a2e1c',glow:'rgba(255,225,140,.18)',
      wall:[0,0,1,.26],left:[.01,.24,.32,.48],right:[.67,.24,.32,.48],
      feature:[.34,.52,.32,.34],featureSolid:true,
      counter:[.30,.30,.40,.30],counterX:704,
      lowL:[.02,.78,.28,.20],lowR:[.70,.78,.28,.20]}};
  const layoutCache848={};
  function layout848(b){
    if(layoutCache848[b.id])return layoutCache848[b.id];
    const r=ROOM[b.id],z=indoorSize();
    /* exact original coordinates: crop fraction -> room pixels */
    const ent=name=>{const c=r[name];return{piece:name,
      x:(c[0]+c[2]/2)*z.w,y:(c[1]+c[3])*1760,w:c[2]*z.w,
      top:c[1]*1760}};
    const props=['left','right','lowL','lowR'].map(ent);
    if(r.featureSolid)props.push(ent('feature'));
    const counter=ent('counter');
    const L={r,z,props,counter,keeper:z.keeper,guest:z.guest,
      exit:[z.cx,1668]};
    layoutCache848[b.id]=L;return L;
  }
  function guestPos848(b){
    const L=layout848(b),idx=Math.max(0,B.indexOf(b));
    const cyc=(T*.085+idx*.19)%1;
    const travel=cyc<.4?ease(cyc/.4):cyc<.58?1:1-ease((cyc-.58)/.42);
    return{x:L.guest[0]+(travel-.5)*132,y:L.guest[1],
      dir:cyc<.5?1:-1,walking:cyc<.4||cyc>=.58,travel,idx};
  }
  function solid848(px,py,b){
    const L=layout848(b||curB),z=L.z;
    if(px<64||px>z.w-64||py<300||py>1696)return true;
    if(py>1606&&Math.abs(px-z.cx)>66)return true;
    if(Math.abs(px-L.counter.x)<L.counter.w*.34&&
       py>L.counter.y-64&&py<L.counter.y+6)return true;
    for(const p of L.props)
      if(((px-p.x)/(p.w*.30))**2+((py-p.y+8)/42)**2<1)return true;
    const g=guestPos848(b||curB);
    return dist(px,py,L.keeper[0],L.keeper[1])<22||
      dist(px,py,g.x,g.y)<21;
  }
  const pieceCache848=new Map();
  function piece848(b,name){
    const key=b.id+'|'+name;
    if(pieceCache848.has(key))return pieceCache848.get(key);
    const im=interiorPhoto(b);
    if(!plateReady(im))return null;
    const c=ROOM[b.id][name];
    const sx=c[0]*im.naturalWidth,sy=c[1]*im.naturalHeight;
    const sw=c[2]*im.naturalWidth,sh=c[3]*im.naturalHeight;
    const cv=document.createElement('canvas');
    cv.width=Math.round(sw);cv.height=Math.round(sh);
    const g=cv.getContext('2d');
    g.drawImage(im,sx,sy,sw,sh,0,0,cv.width,cv.height);
    /* soft mask: no rectangular seam, no white fringe */
    g.globalCompositeOperation='destination-in';
    const grad=g.createRadialGradient(cv.width/2,cv.height/2,
      Math.min(cv.width,cv.height)*.34,cv.width/2,cv.height/2,
      Math.max(cv.width,cv.height)*.74);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(name==='wall'?.90:.84,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.fillRect(0,0,cv.width,cv.height);
    const out={canvas:cv,ratio:sh/sw};
    pieceCache848.set(key,out);return out;
  }
  function drawPiece848(b,name,cx,baseline,w,shadow){
    const p=piece848(b,name);if(!p)return false;
    const h=w*p.ratio;
    if(shadow){x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
      x.ellipse(cx,baseline+8,w*.34,16,0,0,7);x.fill()}
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(p.canvas,cx-w/2,baseline-h,w,h);
    return true;
  }
  let backKey848='',backCanvas848=null;
  function drawBack848(b,L){
    const z=L.z,r=L.r,im=interiorPhoto(b);
    const key=b.id+'|'+(plateReady(im)?'ready':'wait');
    if(backKey848!==key||!backCanvas848){
      backCanvas848=backCanvas848||document.createElement('canvas');
      backCanvas848.width=z.w;backCanvas848.height=1760;
      backKey848=key;
      const g=backCanvas848.getContext('2d');
      const grd=g.createLinearGradient(0,0,0,1760);
      grd.addColorStop(0,r.deep);grd.addColorStop(.36,r.floor);
      grd.addColorStop(1,r.deep);g.fillStyle=grd;
      g.fillRect(0,0,z.w,1760);
      if(plateReady(im)){
        g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
        g.drawImage(im,0,0,z.w,1760);
      }
      const glow=g.createRadialGradient(z.cx,780,80,z.cx,780,780);
      glow.addColorStop(0,r.glow);glow.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=glow;g.fillRect(0,0,z.w,1760);
    }
    x.drawImage(backCanvas848,0,0);
  }
  const prevDrawInterior848=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||b.settlement||!ROOM[b.id])return prevDrawInterior848();
    const L=layout848(b),z=L.z;
    x.fillStyle='#120d18';x.fillRect(-520,-520,2448,2800);
    drawBack848(b,L);
    const inY=y=>!viewBox||(y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(150))label(z.cx,150,b.icon+' '+b.npc+' — '+b.name,b.acc,24,true);
    const row=B.indexOf(b),base=row*19;
    const keeperQ=(T*.22+row*.37)%1;
    const keeperF=keeperQ<.52?seqFrame([base+2,base+1],T*.55,0)
      :seqFrame([base+1,base],T*.40,0);
    const gp=guestPos848(b),guestBase=((row+5)%11)*19;
    const guestPhase=gp.travel*132/170;
    const guestF=gp.walking
      ?{idx:guestBase+3+(Math.floor(guestPhase*8)%8)}:{idx:guestBase};
    const ents=[];
    for(const p of L.props)
      ents.push({y:p.y,f:()=>drawPiece848(b,p.piece,p.x,p.y,p.w,false)});
    ents.push({y:L.keeper[1],f:()=>{
      drawFrame(npcGrounded,keeperF.idx,L.keeper[0],L.keeper[1],148,
        1,1,0,Math.sin(T*.45)*.004,
        {cols:19,cell:160,sway:Math.sin(T*.55)*.7});
      label(L.keeper[0],L.keeper[1]-140,
        (near&&near.type==='keeper'?'✋ ':'')+b.npc,b.acc,18,true)}});
    ents.push({y:L.counter.y,f:()=>
      drawPiece848(b,'counter',L.counter.x,L.counter.y,L.counter.w,false)});
    ents.push({y:gp.y,f:()=>{
      drawFrame(npcGrounded,guestF.idx,gp.x,gp.y,148,gp.dir,1,0,
        gp.walking?.012*gp.dir:0,
        {cols:19,cell:160,phase:guestPhase,moving:gp.walking,
         sway:gp.walking?Math.sin(guestPhase*Math.PI*2)*gp.dir:0});
      const st=guestErrandState729(b);
      label(gp.x,gp.y-140,
        (st==='ready'?'✅ ':st==='active'?'📜 ':'')+
        guestOf721(b).name+' — '+guestOf721(b).role,b.acc,17,true)}});
    ents.push({y:hero.y,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    ents.push({y:compPos?compPos.y:hero.y+16,f:drawCompanion});
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>e.f());
    const pulse=5+Math.sin(T*5)*3;
    x.save();
    x.strokeStyle=near&&near.type==='exit'
      ?'#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=5;x.shadowColor=b.acc;x.shadowBlur=18;
    x.beginPath();x.ellipse(z.cx,1668,76+pulse,23+pulse*.3,0,0,7);
    x.stroke();x.restore();
    if(inY(1612))label(z.cx,1612,'⬇️ خروج',b.acc,20,true);
  };
  const prevSolid848=solidAt;
  solidAt=function(px,py){
    if(scene==='in'&&curB&&!curB.settlement&&ROOM[curB.id])
      return solid848(px,py,curB);
    return prevSolid848(px,py);
  };
  const prevFindNear848=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&!curB.settlement&&ROOM[curB.id]&&
       !entranceAnim){
      const L=layout848(curB),g=guestPos848(curB);
      if(hero.y>1500||dist(hero.x,hero.y,L.exit[0],1660)<220)
        return{type:'exit',tx:L.exit[0],ty:1628,
          label:'⬇️ خروج از '+curB.name};
      const dk=dist(hero.x,hero.y,L.keeper[0],L.keeper[1]);
      const dg=dist(hero.x,hero.y,g.x,g.y);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dk<250&&dk<=dg)return{type:'keeper',tx:L.keeper[0],
        ty:L.keeper[1]+64,label:'✋ صحبت با '+curB.npc};
      if(dg<230)return{type:'guest721',tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guestOf721(curB).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      const far=dk<=dg&&dk<=de
        ?{type:'keeper',tx:L.keeper[0],ty:L.keeper[1]+64,
          label:'🚶 رفتن پیش '+curB.npc}
        :dg<=de?{type:'guest721',tx:g.x,ty:g.y+56,
          label:'🚶 رفتن پیش '+guestOf721(curB).name}
        :{type:'exit',tx:L.exit[0],ty:1628,
          label:'🚶 رفتن به خروج '+curB.name};
      far.far=true;return far;
    }
    return prevFindNear848();
  };
  const prevDrawMini848=drawMini;
  drawMini=function(){
    prevDrawMini848();
    if(scene!=='in'||!curB||curB.settlement||!ROOM[curB.id])return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),L=layout848(curB),z=L.z,g=guestPos848(curB);
    const X=v=>14+v/z.w*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle=curB.acc;m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    for(const p of L.props){m.beginPath();
      m.arc(X(p.x),Y(p.y),5,0,7);m.fill()}
    m.fillStyle='rgba(122,90,50,.95)';
    m.fillRect(X(L.counter.x-L.counter.w/2),Y(L.counter.top),
      X(L.counter.x+L.counter.w/2)-X(L.counter.x-L.counter.w/2),
      Math.max(7,Y(L.counter.y)-Y(L.counter.top)));
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);
      m.fillStyle=c;m.fillText(t,px,py)};
    tag(X(L.counter.x),Y(L.counter.y)+5,'پیشخوان','#ffd75e');
    tag(X(L.keeper[0]),Y(L.keeper[1])-14,curB.npc,'#ffe9a8');
    tag(X(g.x),Y(g.y)-16,guestOf721(curB).name,'#e6d7ff');
    m.fillStyle='rgba(122,255,168,.9)';
    m.fillRect(X(z.cx-90),Y(1628),X(z.cx+90)-X(z.cx-90),10);
    tag(X(z.cx),Y(1660)-16,'خروج','#9fe8ff');
    m.fillStyle='#ff3b30';m.beginPath();
    m.arc(X(hero.x),Y(hero.y),7,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke();
    m.restore();
  };
  window.__cityInteriors848={buildings:Object.keys(ROOM).length,
    separateEntities:true,actualPieces:true,exactCoordinates:true,
    flatPhotoOnly:false,
    genericProps:false,oneLayoutTable:true,animeV207Scale148:true,
    richCityV291Applied:false,newSql:false,extraButton:false,
    layout:layout848,solid:solid848,guestPos:guestPos848};
})();
