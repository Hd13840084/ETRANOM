/* v785-v792 Ash City masterpiece restored.
   Root fault: city-ground-r10-v249 replaced the bright coherent city
   Eron approved (screenshot 2026-12-24 00:11, FPS60) with a dark-grey
   atlas + procedural crossroads. This file composes the ACTUAL pieces
   of that city (data:image/gif;base64,R0lGODlhAQABAAAAACw=) as separate depth
   entities: bright ground with continuous light-stone paths, grass,
   flowers, benches, lanterns, hedges and walls; 11 buildings, market
   stalls and the blue fountain sliced with alpha masks, y-sorted with
   hero/NPC/cats/remote players. Never one flat photo over the map,
   never the dark atlas, no grey rectangles, no mirrored plates.
   Rich-city v291 NOT applied. No extra button. No new SQL. */
(function(){
  const ground=loadPlate(new Image(),
    'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
  const pieces=loadPlate(new Image(),
    'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
  plateReady(ground);plateReady(pieces);
  const PW=1388,PH=1361,SX=WORLD.w/PW,SY=WORLD.h/PH;
  /* box = exact slice in the masterpiece; atlas = packed alpha piece */
  const PIECES={
    guild:{box:[315,175,575,390],atlas:[0,35,320,265]},
    pvp:{box:[880,170,1135,390],atlas:[320,24,320,276]},
    smith:{box:[175,330,390,505],atlas:[640,40,320,260]},
    inn:{box:[205,500,405,695],atlas:[966,0,308,300]},
    alch:{box:[785,405,990,615],atlas:[13,300,293,300]},
    ench:{box:[985,355,1088,615],atlas:[420,300,119,300]},
    temple:{box:[930,555,1088,725],atlas:[660,300,279,300]},
    clinic:{box:[360,730,575,930],atlas:[960,302,320,298]},
    stable:{box:[205,870,435,1045],atlas:[0,657,320,243]},
    guard:{box:[740,870,905,1050],atlas:[342,600,275,300]},
    market:{box:[835,675,1040,900],atlas:[663,600,273,300]},
    fountain:{box:[570,540,820,750],atlas:[960,631,320,269]}};
  function drawPiece(p){
    if(!plateReady(pieces))return;
    const [x0,y0,x1,y1]=p.box,[ax,ay,aw,ah]=p.atlas;
    const dx=x0*SX,dy=y0*SY,dw=(x1-x0)*SX,dh=(y1-y0)*SY;
    /* one soft contact shadow at the real base, never a black hole */
    x.save();x.fillStyle='rgba(30,40,20,.20)';x.beginPath();
    x.ellipse(dx+dw/2,dy+dh-4,dw*.42,Math.max(7,dh*.045),0,0,7);
    x.fill();x.restore();
    /* v812 hero readable behind the actual piece: whole building/
       fountain fades only while his feet are inside its footprint
       and above its base, exactly like the region depth cut. */
    const behind=hero.x>dx&&hero.x<dx+dw&&
      hero.y>dy+dh*.30&&hero.y<dy+dh-6;
    x.save();if(behind)x.globalAlpha=.42;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(pieces,ax,ay,aw,ah,dx,dy,dw,dh);x.restore();
  }
  /* plates glued to their body: no screen clamp detaching them,
     never mirrored, readable warm text */
  label=function(px,py,text,acc,size,noStack){
    const _hn1395=(typeof profileName!=='undefined'&&profileName)||
      (typeof S!=='undefined'&&S.heroName)||'قهرمان';
    if(text===_hn1395||text.startsWith(_hn1395+' • سطح '))
      return !window.__heroLabelScreen1332; /* v1395 label1395 live v1394 double hero label first frame: this pre-map-root painter painted the world hero plate AND the index final screen plate (return undefined also triggered the direct plate); hero plate single-stamp from frame one in every loader stage: world swallowed, screen unqueued so index direct plate is sole painter */
    x.save();x.setTransform(DPR,0,0,DPR,0,0);
    const cam=camera();
    const sx=(px-cam.x)*cam.z+W/2,sy=(py-cam.y)*cam.z+H/2;
    if(sx<-140||sx>W+140||sy<-70||sy>H+70){x.restore();return}
    const fs=Math.max(W<H?11:13,Math.min(19,(size||19)*cam.z)); /* v1370 portrait1370 labels smaller in portrait, no Liora/hero/building overlap stack */
    x.font='900 '+fs+'px Vazirmatn,Tahoma';x.direction='rtl';
    const w=x.measureText(text).width+fs*1.05;
    x.fillStyle='rgba(43,28,18,.88)';
    x.beginPath();x.roundRect(sx-w/2,sy-fs*1.02,w,fs*1.36,9);x.fill();
    x.strokeStyle=acc||'#d4af37';x.lineWidth=2;x.stroke();
    x.fillStyle='#fff3d6';x.textAlign='center';x.textBaseline='middle';
    x.lineWidth=4;x.strokeStyle='rgba(20,12,6,.85)';
    x.strokeText(text,sx,sy-fs*.34);x.fillText(text,sx,sy-fs*.34);
    x.restore()};
  drawCity=function(cam){
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    x.fillStyle='#57452f'; /* v1281 live green empty root: base while ground plate decodes is ash earth, never flat green empty */
    x.fillRect(vx,vy,cam.viewW,cam.viewH);
    if(plateReady(ground)){
      const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
      const ix1=Math.min(WORLD.w,vx+cam.viewW),
            iy1=Math.min(WORLD.h,vy+cam.viewH);
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
      if(ix1>ix0&&iy1>iy0)
        x.drawImage(ground,ix0/SX,iy0/SY,(ix1-ix0)/SX,(iy1-iy0)/SY,
          ix0,iy0,ix1-ix0,iy1-iy0);
    }
    for(const g of GATES)drawGateGlow(g);
    if(near&&near.type!=='fountain'&&!hero.moving){
      let p=[hero.x,hero.y+6];
      if(near.type==='entrance')
        p=[typeof entranceX==='function'?entranceX(near.b):near.b.x,
           near.b.y+42];
      else if(near.type==='gate')p=[near.g.x,near.g.y+34];
      else if(near.type==='npc'){
        const n=npcs.find(v=>v.b===near.b);if(n)p=[n.x,n.y+6]}
      if(dist(hero.x,hero.y,p[0],p[1])<320){
        x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
        x.beginPath();x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,
          10+Math.sin(T*5),0,0,7);x.stroke();
        x.strokeStyle='#ffd75e';x.lineWidth=3.4;x.beginPath();
        x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,
          10+Math.sin(T*5),0,0,7);x.stroke();x.restore()}}
    const ents=[];
    for(const b of B){
      const p=PIECES[b.id];if(!p)continue;
      ents.push({y:p.box[3]*SY,x:(p.box[0]+p.box[2])/2*SX,
        f:()=>drawPiece(p)});
    }
    const fp=PIECES.fountain;
    ents.push({y:fp.box[3]*SY,x:FOUNTAIN.x,
      f:()=>{drawPiece(fp);drawFountain()}});
    for(const n of placeNpcs())
      ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const c of CATS)if(c.scene==='city')
      ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
    for(const rp of remotePlayers.values())if(rp.scene==='city')
      ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,
      f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,
      f:drawCompanion});
    ents.sort((a,b)=>a.y-b.y);
    const vy0=cam.y-cam.viewH/2-360,vy1=cam.y+cam.viewH/2+200;
    const vx0=cam.x-cam.viewW/2-280,vx1=cam.x+cam.viewW/2+280;
    for(const e of ents)
      if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)(window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    for(const b of B)
      if(near&&near.type==='entrance'&&near.b===b)
        label(b.x,b.y+118,b.icon+' '+b.name,b.acc);
  };
  window.__cityMasterpiece792={pieces:12,buildings:11,fountain:true,
    separateEntities:true,flatPhoto:false,darkAtlas:false,
    greyRectangles:false,heroReadableBehind:true,richCityV291Applied:false,newSql:false,
    extraButton:false};
})();
