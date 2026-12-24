/* v919 outside-city live-fault fixes + real entry into all 50
   quarter service halls, exactly like Ash City and the 3
   settlements. Live v918: walking FPS ~8, kaleidoscope grass
   seams, duplicated stretched mirrored heart/hall signs,
   disconnected floating fence, no visible bridge at the river
   path end, hall building not seen, compressed minimap tags,
   clipped quest tracker. Roots fixed in their modules: stone
   strips/plazas/forecourt are one cached mirrored pattern fill
   (not hundreds of transformed drawImage calls per frame),
   depth props draw only within camera range, lawn texture is
   faint at a larger tile, yard alpha soft, labels deduped per
   frame + width-capped + short + near-only, fence segments meet
   at corners on the collision rect with a truly open gate,
   bridge deck/approaches always drawn on both banks, minimap
   decluttered and larger, tracker shows full progress text.
   Here: the EXISTING interact button at a hall entrance ring
   walks the hero inside (same entrance animation as city /
   settlement buildings, no extra HUD/menu button). Inside is a
   real walkable living room: own interior plate drawn once
   full-room (never stretched, camera-cropped), measured
   furniture lower-footprint collision + front-strip depth from
   the same plate, the quarter keeper alive behind the counter
   (talk opens the hall service panel), a named guest strolling,
   companion, exit ring back to the same hall ring outside,
   minimap with furniture/keeper/guest/exit/hero. Plate loads
   only for the entered hall (FPS). No new state/SQL; rich-city
   v291 NOT applied; Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  const keepers=window.__outsideQuarterKeepers914;
  if(!halls)return;
  /* interior plate per district identity, quarter rotates the
     room so neighbouring halls differ; geometry families are
     the measured city/settlement interior layouts. */
  const PLATES919=[
    ['root-hunters','grain-farmhouse','inn','root-apiary','guild'],
    ['grain-herbhouse','root-apiary','inn','grain-bakery','temple'],
    ['iron-smelter','iron-mine','iron-stonecutter','iron-hall','smith'],
    ['iron-hall','temple','guild','ench','iron-stonecutter'],
    ['grain-granary','grain-bakery','grain-farmhouse','grain-mill','grain-barn'],
    ['market','inn','stable','guild','pvp'],
    ['grain-mill','root-sawmill','grain-barn','root-carpenter','inn'],
    ['guard','iron-hall','guild','pvp','temple'],
    ['ench','alch','temple','root-herbalist','guild'],
    ['guild','temple','inn','market','pvp']];
  const GEO919={
    hall:{keeper:[.50,.38],guest:[.38,.78],
      solids:[[.16,.10,.84,.27],[.04,.30,.30,.72],[.70,.30,.96,.72],[.04,.78,.34,.96],[.66,.78,.96,.96]]},
    home:{keeper:[.46,.60],guest:[.34,.84],
      solids:[[.08,.20,.36,.52],[.72,.08,.96,.48],[.58,.48,.96,.78],[0,.62,.24,.88]]},
    work:{keeper:[.40,.62],guest:[.56,.84],
      solids:[[.30,.03,.58,.30],[0,.30,.27,.78],[.66,.34,.98,.72],[.66,.78,.92,.96]]},
    inn:{keeper:[.50,.80],guest:[.36,.68],
      solids:[[0,.02,1,.23],[.04,.28,.44,.56],[.58,.34,.97,.74],[.06,.76,.30,.94],[.72,.80,.96,.95]]},
    temple:{keeper:[.50,.40],guest:[.40,.80],
      solids:[[.33,.03,.67,.30],[0,.24,.29,.86],[.71,.24,1,.86]]}};
  const FAMILY919={guild:'hall','iron-hall':'hall',pvp:'hall',
    guard:'hall',temple:'temple',ench:'temple',inn:'inn',
    market:'inn',stable:'work',smith:'work','iron-smelter':'work',
    'iron-mine':'work','iron-stonecutter':'work',
    'root-sawmill':'work','root-carpenter':'work',
    'grain-mill':'work','grain-granary':'work','grain-barn':'work'};
  const GUESTS919=['رها','کیان','مهر','سارا','آریا','نیلوفر',
    'پارسا','ترانه','بهار','سام','دریا','فرهاد','یاسمن',
    'امیدرضا','شیرین','کوروش','لیلا','رستم','آناهیتا','بهمن'];
  const px919=u=>u*1408,py919=v=>v*1760;
  function plateId919(d,q){return PLATES919[d-1][q-1]}
  function layout919(d,q){
    const fam=FAMILY919[plateId919(d,q)]||'home',g=GEO919[fam];
    const kx=px919(g.keeper[0])+((d*5+q)%5-2)*22;
    const gx=px919(g.guest[0])+((d+q)%3-1)*36;
    return{fam,geo:g,keeper:[kx,py919(g.keeper[1])],
      guest:[gx,py919(g.guest[1])],exit:[704,1668]};
  }
  function keeperName919(d,q){
    return keepers&&keepers.people?keepers.people[d-1][q-1][0]+
      ' — '+keepers.people[d-1][q-1][1]:'نگهبان محله '+fa(q);
  }
  function building919(d,q){
    const a=halls.hall(d,q),L=layout919(d,q);
    if(typeof INDOOR!=='undefined')
      INDOOR['outside-hall-'+d+'-'+q]={keeper:L.keeper,guest:L.guest};
    return{id:'outside-hall-'+d+'-'+q,name:a.name,
      npc:keeperName919(d,q),icon:'🏛️',acc:a.accent,
      sec:[a.service,'خدمت محله','همسایه‌ها'],
      x:a.ring.x,y:a.ring.y-34,returnScene:'outside',
      outsideHall919:true,district:d,quarter:q,
      plate919:plateId919(d,q),service:a.service};
  }
  const plateCache919={};
  function plate919(d,q){
    const id=plateId919(d,q);
    if(!plateCache919[id]&&typeof loadPlate==='function')
      plateCache919[id]=loadPlate(new Image(),
        'assets/interiors/'+id+'.webp','high');
    const im=plateCache919[id];
    return im&&typeof plateReady==='function'&&plateReady(im)?im:null;
  }
  function guest919(d,q){
    const name=GUESTS919[((d-1)*5+(q-1))%GUESTS919.length];
    return{name,role:'همسایه محله '+fa(q)};
  }
  function guestPos919(d,q){
    const L=layout919(d,q);
    const cyc=(T*.085+(d*5+q)*.19)%1;
    const travel=cyc<.4?ease(cyc/.4):cyc<.58?1:1-ease((cyc-.58)/.42);
    return{x:L.guest[0]+(travel-.5)*110,y:L.guest[1],
      dir:cyc<.5?1:-1,walking:cyc<.4||cyc>=.58,travel};
  }
  function solid919(px,py,d,q){
    const L=layout919(d,q);
    if(px<92||px>1316||py<330||py>1710)return true; /* v929 never through hall wall into black void */
    const g=guestPos919(d,q);
    if(py>1600&&Math.abs(px-L.exit[0])<72)
      return dist(px,py,L.keeper[0],L.keeper[1])<34||
        dist(px,py,g.x,g.y)<32;
    if(py>1640)return true;
    const u=px/1408,v=py/1760;
    for(const r of L.geo.solids){
      const fy=r[3]-(r[3]-r[1])*.42;
      if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true;
    }
    return dist(px,py,L.keeper[0],L.keeper[1])<34||
      dist(px,py,g.x,g.y)<32;
  }
  function enterHall919(d,q){
    const b=building919(d,q),a=halls.hall(d,q);
    if(scene!=='outside'||dist(hero.x,hero.y,a.ring.x,a.ring.y)>260){
      if(scene==='outside')moveTarget={x:a.ring.x,y:a.ring.y+70};
      return toast('نزدیک حلقه طلایی ورودی '+a.name+' برو و همان‌جا تعامل کن.');
    }
    plate919(d,q);
    if(typeof closePanel==='function')closePanel();
    hero.actionT=.45;
    entranceAnim={b,mode:'enter',t:0,fromX:hero.x,fromY:hero.y};
  }
  function guestPanel919(d,q){
    const g=guest919(d,q),a=halls.hall(d,q);
    openPanel('<h2>🧑 '+g.name+' — '+g.role+'</h2>'+
      '<div class="sub">«برای '+a.service+' به '+a.name+
      ' آمده‌ام؛ نگهبانش '+keeperName919(d,q)+
      ' است و خدمت محله همین‌جا انجام می‌شود.»</div>'+
      IT+'🏛️ '+a.name+' — منطقه خانه '+fa(d)+'، '+
      DISTRICTS[d-1][0]+' — محله '+fa(q)+' از ۵</div>'+closeBtn);
  }
  const prevSolid919=solidAt;
  solidAt=function(px,py){
    if(scene==='in'&&curB&&curB.outsideHall919)
      return solid919(px,py,curB.district,curB.quarter);
    return prevSolid919(px,py);
  };
  const prevNear919=findNear;
  findNear=function(){
    if(scene==='in'&&curB&&curB.outsideHall919&&!entranceAnim){
      const d=curB.district,q=curB.quarter,L=layout919(d,q);
      if(hero.y>1640) /* v919 keeper talk wins near exit */
        return{type:'exit',tx:L.exit[0],ty:1628,
          label:'⬇️ خروج از '+curB.name+' به خیابان محله'};
      const g=guestPos919(d,q);
      const dk=dist(hero.x,hero.y,L.keeper[0],L.keeper[1]);
      const dg=dist(hero.x,hero.y,g.x,g.y);
      const de=dist(hero.x,hero.y,L.exit[0],1660);
      if(dk<230&&dk<=dg)return{type:'outsideHallKeeper919',
        tx:L.keeper[0],ty:L.keeper[1]+64,
        label:'✋ صحبت با '+curB.npc+' — خدمت تالار'};
      if(dg<230)return{type:'outsideHallGuest919',
        tx:g.x,ty:g.y+56,
        label:'✋ صحبت با '+guest919(d,q).name};
      if(de<300)return{type:'exit',tx:L.exit[0],ty:1628,
        label:'⬇️ خروج از '+curB.name};
      const far=dk<=dg&&dk<=de?
        {type:'outsideHallKeeper919',tx:L.keeper[0],
         ty:L.keeper[1]+64,label:'🚶 رفتن پیش نگهبان تالار'}:
        dg<=de?{type:'outsideHallGuest919',tx:g.x,ty:g.y+56,
         label:'🚶 رفتن پیش همسایه'}:
        {type:'exit',tx:L.exit[0],ty:1628,
         label:'🚶 رفتن به خروج تالار'};
      far.far=true;return far;
    }
    const prev=prevNear919();
    if(prev&&prev.type==='outsideQuarterHall917'){
      plate919(prev.district,prev.quarter); /* warm entered plate */
      return{...prev,type:'outsideHallEnter919',
        label:'⬆️ ورود به '+halls.hall(prev.district,prev.quarter).name};
    }
    return prev;
  };
  const prevInteract919=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallEnter919'){
      enterHall919(near.district,near.quarter);return;
    }
    if(near&&near.type==='outsideHallKeeper919'&&!near.far&&
       curB&&curB.outsideHall919){
      hero.actionT=.45;halls.panel(curB.district,curB.quarter);return;
    }
    if(near&&near.type==='outsideHallGuest919'&&!near.far&&
       curB&&curB.outsideHall919){
      hero.actionT=.45;guestPanel919(curB.district,curB.quarter);return;
    }
    return prevInteract919();
  };
  let entered919='';
  function ensureOpen919(b){
    const key=b.district+'-'+b.quarter;
    if(entered919===key)return;entered919=key;
    const L=layout919(b.district,b.quarter);
    const g=guestPos919(b.district,b.quarter);
    for(const [px,py] of [[704,1680],[574,1660],[834,1660],
        [454,1620],[954,1620],[704,1580]])
      if(!solid919(px,py,b.district,b.quarter)&&
         dist(px,py,L.keeper[0],L.keeper[1])>115&&
         dist(px,py,g.x,g.y)>115){hero.x=px;hero.y=py;return}
  }
  const prevDrawInterior919=drawInterior;
  drawInterior=function(){
    const b=curB;
    if(!b||!b.outsideHall919)return prevDrawInterior919();
    const d=b.district,q=b.quarter,L=layout919(d,q);
    ensureOpen919(b);
    const im=plate919(d,q);
    x.fillStyle='#120d18';x.fillRect(-520,-520,2448,2800);
    if(im){
      const vb=typeof viewBox!=='undefined'&&viewBox?
        viewBox:{x0:0,y0:0,x1:1408,y1:1760};
      const sx=Math.max(0,vb.x0),sy=Math.max(0,vb.y0);
      const sw=Math.min(1408,vb.x1)-sx,sh=Math.min(1760,vb.y1)-sy;
      if(sw>0&&sh>0){
        x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high' /* v939 sharp like city */;
        x.drawImage(im,sx/1408*im.naturalWidth,
          sy/1760*im.naturalHeight,sw/1408*im.naturalWidth,
          sh/1760*im.naturalHeight,sx,sy,sw,sh);
      }
    }else if(typeof drawInteriorRoom603==='function')
      drawInteriorRoom603(b,{w:1408,h:1760,cx:704});
    const inY=y=>typeof viewBox==='undefined'||!viewBox||
      (y>viewBox.y0-80&&y<viewBox.y1+80);
    if(inY(120))label(704,120,'🏛️ '+b.name+' — '+b.service,
      '#ffe9a8',23,true);
    const row=((d-1)*5+(q-1))%10,base=row*19;
    const keeperQ=(T*.22+(d*5+q)*.37)%1;
    const keeperF=keeperQ<.52?
      seqFrame([base+2,base+1],T*.55,0):
      seqFrame([base+1,base],T*.40,0);
    const gp=guestPos919(d,q),guestBase=((row+5)%10)*19;
    const guestPhase=gp.travel*110/170;
    const ents=[];
    ents.push({y:L.keeper[1],f:()=>{
      drawFrame(settlementNpcAnim,keeperF.idx,
        L.keeper[0],L.keeper[1],136,1,1,0,
        Math.sin(T*.45)*.004,
        {cols:19,cell:160,sway:Math.sin(T*.55)*.7});
      label(L.keeper[0],L.keeper[1]-150,
        (near&&near.type==='outsideHallKeeper919'?'✋ ':'')+
        b.npc,'#ffe9a8',18,true)}});
    ents.push({y:gp.y,f:()=>{
      drawFrame(npcGrounded,
        gp.walking?guestBase+3+(Math.floor(guestPhase*8)%8):guestBase,
        gp.x,gp.y,136,gp.dir,1,0,
        gp.walking?.012*gp.dir:0,
        {cols:19,cell:160,phase:guestPhase,moving:gp.walking,
         sway:gp.walking?Math.sin(guestPhase*Math.PI*2)*gp.dir:0});
      const g=guest919(d,q);
      label(gp.x,gp.y-150,
        (near&&near.type==='outsideHallGuest919'?'✋ ':'')+
        g.name+' — '+g.role,'#e6d7ff',17,true)}});
    ents.push({y:hero.y,f:()=>{
      x.save();x.translate(hero.x,hero.y);
      x.scale(136/96,136/96);x.translate(-hero.x,-hero.y);
      drawHeroRing();drawHero(heroAlpha);x.restore()}});
    ents.push({y:typeof compPos!=='undefined'&&compPos?
      compPos.y:hero.y+16,f:()=>{
        if(typeof compPos!=='undefined'&&compPos&&
           solid919(compPos.x,compPos.y,d,q)){
          compPos.x=hero.x;compPos.y=hero.y+16}
        drawCompanion()}});
    if(im)for(const r of L.geo.solids)
      ents.push({y:py919(r[3]),f:()=>{
        const fy=r[3]-(r[3]-r[1])*.42;
        x.save();x.imageSmoothingEnabled=true;
        x.imageSmoothingQuality='high' /* v939 sharp like city */;
        x.drawImage(im,r[0]*im.naturalWidth,fy*im.naturalHeight,
          (r[2]-r[0])*im.naturalWidth,(r[3]-fy)*im.naturalHeight,
          px919(r[0]),py919(fy),(r[2]-r[0])*1408,(r[3]-fy)*1760);
        x.restore()}});
    /* v921 interior depth providers (v920 stations/resident)
       join the SAME sorted entity list as keeper/guest/hero/
       furniture front strips, so nothing is painted under
       the room plate or over the hero out of depth order */
    if(window.__outsideHallInteriorEnts919)
      for(const provide of window.__outsideHallInteriorEnts919)
        ents.push(...provide(d,q));
    ents.sort((a,b2)=>a.y-b2.y).forEach(e=>e.f());
    const pulse=5+Math.sin(T*5)*3;
    x.save();x.strokeStyle=near&&near.type==='exit'?
      '#ffe27a':'rgba(255,215,94,.62)';
    x.lineWidth=5;x.shadowColor='#ffd75e';x.shadowBlur=18;
    x.beginPath();x.ellipse(L.exit[0],1668,76+pulse,23+pulse*.3,0,0,7);
    x.stroke();x.restore();
    if(inY(1612))label(L.exit[0],1612,'⬇️ خروج به خیابان محله',
      '#ffe9a8',20,true);
  };
  const prevDrawMini919=drawMini;
  drawMini=function(){
    prevDrawMini919();
    if(scene!=='in'||!curB||!curB.outsideHall919)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    const L=layout919(curB.district,curB.quarter);
    const X=v=>14+v/1408*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(20,16,24,.92)';m.fillRect(8,30,284,202);
    m.strokeStyle='#ffd75e';m.lineWidth=3;m.strokeRect(8,30,284,202);
    m.fillStyle='rgba(255,207,122,.95)';
    for(const r of L.geo.solids)
      m.fillRect(X(px919(r[0])),Y(py919(r[1])),
        X(px919(r[2]))-X(px919(r[0])),
        Math.max(4,Y(py919(r[3]))-Y(py919(r[1]))));
    m.font='900 19px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);
      m.fillStyle=c;m.fillText(t,px,py)};
    tag(X(L.keeper[0]),Y(L.keeper[1])-14,'نگهبان','#ffd75e');
    const g=guestPos919(curB.district,curB.quarter);
    m.fillStyle='#e6d7ff';m.beginPath();
    m.arc(X(g.x),Y(g.y),6,0,7);m.fill(); /* v933 dot, no overlap */
    m.fillStyle='rgba(122,255,168,.9)';
    m.fillRect(X(L.exit[0]-90),Y(1628),
      X(L.exit[0]+90)-X(L.exit[0]-90),10);
    tag(X(L.exit[0]),Y(1660)-16,'خروج','#9fe8ff');
    m.fillStyle='#ff3b30';m.beginPath();
    m.arc(X(hero.x),Y(hero.y),7,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke();
    m.restore();
  };
  window.__outsideHallInteriors919={
    districts:10,quartersPerDistrict:5,halls:50,
    physicalEntry:true,livingInterior:true,keeperInside:true,
    guestInside:true,servicePanelInside:true,exitToRing:true,
    footprintCollision:true,frontStripDepth:true,minimap:true,
    patternStoneFps:true,nearOnlyDepth:true,grassSeamless:true,
    signsDeduped:true,signsShort:true,fenceContinuous:true,
    bridgeAlwaysVisible:true,minimapDecluttered:true,
    trackerFullText:true,extraButton:false,newSql:false,
    richCityV291Applied:false,building:building919,
    layout:layout919,solid:solid919,enter:enterHall919,
    guest:guest919,guestPos:guestPos919, /* v975 clean hall near/solid */
    plateId:plateId919};
})();
