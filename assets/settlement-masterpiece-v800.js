/* v793-v800 settlements masterpiece restored (Eron 01:34 restore
   everything, order city -> Grainfield -> Rootwood -> Ironhollow).
   Root fault: settlement-ground-v250 dark tile atlas + procedural paths
   replaced the bright coherent settlement plates. This composes the
   ACTUAL pieces of each plate as separate depth entities: bright ground
   (paths/grass/flowers/benches/lanterns/fences/fields, entity areas
   filled) + alpha pieces for every building, gate and centre well/fire,
   y-sorted with hero/NPC/cat/remote players. Never one flat photo,
   never dark atlas, no grey rectangles, no duplicate env props.
   Rich-city v291 NOT applied. Interior v721 applied earlier.
   No extra button. No new SQL. */
(function(){
  const PW=1440,PH=1424,SX=2048/PW,SY=2027/PH;
  const DATA={
   grainfield:{ground:'assets/grainfield-ground-masterpiece-v800.webp',
    pieces:'assets/grainfield-pieces-masterpiece-v800.webp',bg:'#79b84a',
    box:{gate:[610,15,835,235],'grain-mill':[245,25,595,505],
     'grain-bakery':[875,145,1245,475],'grain-granary':[105,445,385,765],
     'grain-farmhouse':[1025,465,1375,745],
     'grain-herbhouse':[395,775,655,995],'grain-barn':[945,915,1335,1185],
     center:[635,585,805,765]}},
   rootwood:{ground:'assets/rootwood-ground-masterpiece-v800.webp',
    pieces:'assets/rootwood-pieces-masterpiece-v800.webp',bg:'#5da244',
    box:{'root-hunters':[145,195,545,565],'root-sawmill':[635,85,985,365],
     'root-herbalist':[975,205,1325,505],
     'root-carpenter':[185,605,545,945],'root-apiary':[825,795,1185,1085],
     center:[635,555,805,735],gate:[1125,515,1440,785]}},
   ironhollow:{ground:'assets/ironhollow-ground-masterpiece-v800.webp',
    pieces:'assets/ironhollow-pieces-masterpiece-v800.webp',bg:'#6b5a4a',
    box:{'iron-smelter':[225,105,595,505],'iron-mine':[755,85,1025,305],
     'iron-stonecutter':[1005,235,1375,565],
     'iron-cartwright':[165,795,525,1105],
     'iron-hall':[785,675,1325,1165],center:[635,585,805,765],
     gate:[0,425,225,765]}}};
  const ORDER=['gate','grain-mill','grain-bakery','grain-granary',
   'grain-farmhouse','grain-herbhouse','grain-barn','center',
   'root-hunters','root-sawmill','root-herbalist','root-carpenter',
   'root-apiary','center','gate','iron-smelter','iron-mine',
   'iron-stonecutter','iron-cartwright','iron-hall','center','gate'];
  /* atlas slot = index of the key inside its own settlement box map */
  for(const id in DATA){
    DATA[id].gimg=loadPlate(new Image(),DATA[id].ground,'high');
    DATA[id].pimg=loadPlate(new Image(),DATA[id].pieces,'high');
    DATA[id].keys=Object.keys(DATA[id].box);}
  function slot(id,key){const i=DATA[id].keys.indexOf(key);
    return [(i%4)*560,Math.floor(i/4)*520]}
  function drawPiece(id,key){
    const d=DATA[id];if(!plateReady(d.pimg))return;
    const [x0,y0,x1,y1]=d.box[key],[ax,ay]=slot(id,key);
    const dx=x0*SX,dy=y0*SY,dw=(x1-x0)*SX,dh=(y1-y0)*SY;
    x.save();x.fillStyle='rgba(30,40,20,.18)';x.beginPath();
    x.ellipse(dx+dw/2,dy+dh-4,dw*.40,Math.max(7,dh*.04),0,0,7);
    x.fill();x.restore();
    /* v812 hero readable behind building/gate/centre actual piece */
    const behind=hero.x>dx&&hero.x<dx+dw&&
      hero.y>dy+dh*.30&&hero.y<dy+dh-6;
    x.save();if(behind)x.globalAlpha=.42;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(d.pimg,ax,ay,x1-x0,y1-y0,dx,dy,dw,dh);x.restore();}
  const prevDrawSettlement=drawSettlement;
  drawSettlement=function(cam){
    if(!DATA[scene]){prevDrawSettlement(cam);return}
    const st=SETTLEMENTS[scene],d=DATA[scene];
    plateReady(d.gimg);plateReady(d.pimg);
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    x.fillStyle=d.bg;x.fillRect(vx,vy,cam.viewW,cam.viewH);
    if(plateReady(d.gimg)){
      const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
      const ix1=Math.min(2048,vx+cam.viewW),
            iy1=Math.min(2027,vy+cam.viewH);
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
      if(ix1>ix0&&iy1>iy0)
        x.drawImage(d.gimg,ix0/SX,iy0/SY,(ix1-ix0)/SX,(iy1-iy0)/SY,
          ix0,iy0,ix1-ix0,iy1-iy0);}
    if(near&&!hero.moving){
      let p=[hero.x,hero.y+6];
      if(near.type==='entrance')
        p=[typeof entranceX==='function'?entranceX(near.b):near.b.x,
           near.b.y+42];
      else if(near.type==='center')
        p=[st.center[0],st.center[1]+st.center[2]+35];
      else if(near.type==='returnGate')p=[st.gate[0],st.gate[1]+34];
      else if(near.type==='npc'){
        const n=placeNpcs().find(v=>v.b.id===near.b.id);
        if(n)p=[n.x,n.y+6]}
      if(dist(hero.x,hero.y,p[0],p[1])<340){
        x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
        x.beginPath();x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,
          10+Math.sin(T*5),0,0,7);x.stroke();
        x.strokeStyle='#ffd75e';x.lineWidth=3.4;x.beginPath();
        x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,
          10+Math.sin(T*5),0,0,7);x.stroke();x.restore()}}
    const ents=[];
    for(const key of d.keys){
      const b=d.box[key];
      ents.push({y:b[3]*SY,x:(b[0]+b[2])/2*SX,
        f:()=>drawPiece(scene,key)});}
    if(window.__settlementProps1398)for(const pr of window.__settlementProps1398(scene))ents.push({y:pr[2],x:pr[1],f:()=>window.__drawSettlementProp1398(pr)}); /* v1398 settlements1398 approved section: separate living props depth-sorted with buildings/hero/NPCs */
    for(const n of placeNpcs())
      ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const c of CATS)if(c.scene===scene)
      ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
    for(const rp of remotePlayers.values())if(rp.scene===scene)
      ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,
      f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,
      f:drawCompanion});
    ents.sort((a,b)=>a.y-b.y);
    const vy0=cam.y-cam.viewH/2-380,vy1=cam.y+cam.viewH/2+220;
    const vx0=cam.x-cam.viewW/2-300,vx1=cam.x+cam.viewW/2+300;
    for(const e of ents)
      if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)(window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    for(const b of placeBuildings())
      if(near&&near.type==='entrance'&&near.b.id===b.id)
        label(b.x,b.y+118,b.icon+' '+b.name,b.acc);
    if(near&&near.type==='returnGate')
      label(st.gate[0],st.gate[1]-60,'🏰 برگشت به شهر خاکستر','#ffd75e');
  };
  window.__settlementMasterpiece800={settlements:3,buildings:16,
    separateEntities:true,flatPhoto:false,darkAtlas:false,
    greyRectangles:false,duplicateEnvProps:false,heroReadableBehind:true,
    richCityV291Applied:false,interiorV721Applied:true,
    newSql:false,extraButton:false};
})();
