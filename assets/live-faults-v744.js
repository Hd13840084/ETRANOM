/* v737-v744 live v736 root fixes + region audit P0/P1.
   Screenshot standard: warm bright ground, readable plates, entrance/exit
   priority, interior minimap layout, FPS without blur. v291/v721 NOT applied. */
(function(){
  /* v737 canvas clarity: budget floor raised in index; labels never mirrored,
     min readable size, warm plate, rtl direction explicit. */
  const _label744=label;
  label=function(px,py,text,acc,size,noStack){
    const _hn1395=(typeof profileName!=='undefined'&&profileName)||
      (typeof S!=='undefined'&&S.heroName)||'قهرمان';
    if(text===_hn1395||text.startsWith(_hn1395+' • سطح '))
      return !window.__heroLabelScreen1332; /* v1395 label1395 live v1394 double hero label first frame: this pre-map-root painter painted the world hero plate AND the index final screen plate (return undefined also triggered the direct plate); hero plate single-stamp from frame one in every loader stage: world swallowed, screen unqueued so index direct plate is sole painter */
    x.save();x.setTransform(DPR,0,0,DPR,0,0);
    const cam=camera();const sx=(px-cam.x)*cam.z+W/2,sy=(py-cam.y)*cam.z+H/2;
    if(sx<-160||sx>W+160||sy<-80||sy>H+80){x.restore();return}
    const fs=Math.max(15,Math.min(21,(size||20)*cam.z));
    x.font='900 '+fs+'px Vazirmatn,Tahoma';x.direction='rtl';
    const w=x.measureText(text).width+fs*1.1;
    const cx=Math.max(w/2+6,Math.min(W-w/2-6,sx));
    const cy=Math.max(fs+8,Math.min(H-8,sy));
    if(Math.abs(cx-sx)>150||Math.abs(cy-sy)>90){x.restore();return}
    x.fillStyle='rgba(43,28,18,.92)';
    x.beginPath();x.roundRect(cx-w/2,cy-fs*1.05,w,fs*1.42,9);x.fill();
    x.strokeStyle=acc||'#d4af37';x.lineWidth=2;x.stroke();
    x.fillStyle='#fff3d6';x.textAlign='center';x.textBaseline='middle';
    x.lineWidth=4;x.strokeStyle='rgba(20,12,6,.9)';
    x.strokeText(text,cx,cy-fs*.34);x.fillText(text,cx,cy-fs*.34);
    x.restore()};
  /* v738 entrance wins at the door over keeper standing beside it;
     mini-boss door wins over next-area gate when nearer/south. */
  const _findNear744=findNear;
  findNear=function(){
    if(scene!=='in'&&!entranceAnim){
      for(const b of placeBuildings()){
        const ex=typeof entranceX==='function'?entranceX(b):b.x;
        if(hero.y>=b.y-30&&dist(hero.x,hero.y,ex,b.y+34)<165)
          return{type:'entrance',b,label:'⬆️ ورود به '+b.name};
      }
      const i=typeof sceneInfo==='function'?sceneInfo():null;
      if(i&&i.kind==='zone'&&typeof BOSS_ROOM_POS!=='undefined'){
        const md=dist(hero.x,hero.y,BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1]);
        const gd=dist(hero.x,hero.y,1024,300);
        if(md<240&&md<=gd+90)
          return{type:'bossGate',r:i.r,zi:i.zi,kind:'mini',
            x:BOSS_ROOM_POS.mini[0],y:BOSS_ROOM_POS.mini[1],
            label:'🚪 اتاق مینی‌باس — '+REGIONS[i.r-1].zones[i.zi-1]};
        if(i.zi===5&&dist(hero.x,hero.y,420,470)<240)
          return{type:'bossGate',r:i.r,zi:5,kind:'boss',x:420,y:470,
            label:'👑 تالار باس منطقه — '+REGIONS[i.r-1].name};
      }
    }
    if(scene==='in'&&curB){
      const z=indoorSize();
      /* v739 exit stable: south half / near door always exit, label never
         flips to keeper/guest while standing on the mat. */
      if(hero.y>1300||dist(hero.x,hero.y,z.cx,1660)<300)
        return{type:'exit',tx:z.cx,ty:1628,label:'⬇️ خروج از '+curB.name};
    }
    return _findNear744();
  };
  /* v740 interior minimap: counter, props, keeper, guest name, exit mat. */
  const _drawMini744=drawMini;
  drawMini=function(){
    _drawMini744();
    if(scene!=='in'||!curB)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d'),z=indoorSize();
    const X=v=>14+v/z.w*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.fillStyle='rgba(255,207,122,.9)';
    for(const [kind,fx,fy] of [['crate',.13,760],['barrel',.88,820],
      ['plant',.16,1430],['table',.84,1450],['plant',.90,520],['crate',.10,1180]]){
      m.beginPath();m.arc(X(z.w*fx),Y(fy),5,0,7);m.fill()}
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=5;
    m.strokeStyle='rgba(10,8,20,.95)';
    const tag=(px,py,t,c)=>{m.strokeText(t,px,py);m.fillStyle=c||'#ffe9a8';m.fillText(t,px,py)};
    tag(X(z.cx),Y(1073)+5,'پیشخوان','#ffd75e');
    tag(X(z.guest[0]),Y(z.guest[1])-16,guestOf721(curB).name,'#e6d7ff');
    m.fillStyle='rgba(122,255,168,.85)';
    m.fillRect(X(z.cx-90),Y(1628),X(z.cx+90)-X(z.cx-90),10);
    tag(X(z.cx),Y(1660)-16,'خروج','#9fe8ff');
    m.restore();
  };
  /* v741 boss victory: keep bossRoom until travel fires (no null crash),
     exit paired south of the door used. */
  if(typeof battleVictoryHooks==='function'){
    const _bv744=battleVictoryHooks;
    battleVictoryHooks=function(mob,ee){
      const br=mob&&mob.bossRoom?{...mob.bossRoom}:null;
      _bv744(mob,ee);
      if(br&&scene==='bossroom'&&!bossRoom)
        bossRoom={...br,def:bossRoomDef(br.r,br.zi,br.kind),defeated1251:true, /* v1524 never resurrect alive boss */
          x:1024,y:620,phase:0,state:'roam',t:0,alert:0};
    };
  }
  if(typeof exitBossRoom==='function'){
    const _exit744=exitBossRoom;
    exitBossRoom=function(emergency){
      const br=bossRoom?{r:bossRoom.r,zi:bossRoom.zi,kind:bossRoom.kind}:null;
      _exit744(emergency);
      if(br&&scene==='z'+br.r+'_'+br.zi){
        hero.x=br.kind==='boss'?420:1024;hero.y=640;hero.face='s';
      }
    };
  }
  /* v742 warming: zone gates warm destination sheet explicitly;
     battle sprite uses immutable URL (index), retry separator fixed. */
  const _warmNear744=warmNear;
  warmNear=function(n){
    _warmNear744(n);
    if(!n||typeof window.__warmMonsterPainted306!=='function')return;
    if(n.type==='zoneGate')window.__warmMonsterPainted306(n.r,n.zi);
    else if(n.type==='zoneNext'){
      if(n.zi<5)window.__warmMonsterPainted306(n.r,n.zi+1);
      else if(n.r<10)window.__warmMonsterPainted306(n.r+1,1);
    }else if(n.type==='bossGate')window.__warmMonsterPainted306(n.r,n.zi);
  };
  window.__liveFaults744={warmGround:true,clearCanvas:true,readablePlates:true,
    entrancePriority:true,stableExit:true,interiorMinimap:true,
    bossVictorySafe:true,miniDoorPriority:true,warmDestination:true,
    richCityV291Applied:false,interiorDesignV721Applied:false,
    newSql:false,extraButton:false};
})();
