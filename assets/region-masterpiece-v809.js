/* v809 danger regions masterpiece restored (Eron 01:34 restore
   everything exactly and much better; order city -> settlements ->
   10 regions x 5 areas -> outside housing -> content).
   Root fault: region-ground-v251 replaced the actual masterpiece
   plate of every hub/zone (assets/regions/r*.webp, z*-*.webp:
   themed gates, tents, centre fire, paths, lanterns, landmarks)
   with a dark-grey tile atlas + procedural paths + duplicate gate
   arches, lamps, centre landmark and env props drawn over it.
   This composes the ACTUAL plate as the exact ground and keeps
   only living separate entities y-sorted on it: hero, companion,
   hub guard, remote players, living monsters, lairs and the boss
   doors. No grey rectangles, no duplicate props, no flat-photo
   claim: gates/tents/centre are the plate's own pieces at their
   exact coordinates, living things are separate depth entities.
   Rich-city v291 NOT applied. Interior v721 applied earlier.
   No extra button. No new SQL. */
(function(){
  const PW=1440,PH=1424,SX=2048/PW,SY=2027/PH;
  const BG=['#2a1c14','#1d2e26','#39434e','#5c5142','#6b5436',
    '#1b2f28','#3d382e','#331712','#54687c','#2e1f38'];
  /* v838 cached ground: plate scaled ONCE to world size offscreen,
     per frame only the camera region blits 1:1 (no rescale/smoothing
     cost each frame). LRU 3 plates (hub+zone+boss), ~16MB max. */
  const groundCache=new Map();
  function cachedGround(img,scale1229){
    /* v1229 live v1228 FPS3-10: backing ~0.48px/world px, yet the
       2048 ground crop was resampled every frame. Half-res cache
       matches the backing scale while struggling; full cache
       returns when the backing can actually show it. */
    const sc1229=scale1229||1,key1229=(img.src||'')+'|'+sc1229;
    let c=groundCache.get(key1229);
    if(c){groundCache.delete(key1229);groundCache.set(key1229,c);return c}
    c=document.createElement('canvas');
    c.width=Math.round(2048*sc1229);c.height=Math.round(2027*sc1229);
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,0,0,c.width,c.height);
    groundCache.set(key1229,c);
    while(groundCache.size>4)
      groundCache.delete(groundCache.keys().next().value);
    return c;
  }
  function groundScale1229(cam){
    const bpw=(cam.z||1)*((typeof DPR!=='undefined'&&DPR)||1);
    return 1} /* v1232 live v1231 centre platform/cliff soft painterly + e spikes: scale bucket flips rebuilt the 2048 ground cache and .75 stretch softened centre; ground cache always full-res sharp, one key per plate */
  function drawPlateGround(img,bg,cam){
    const _gt1229=performance.now();
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    if(!plateReady(img)){x.fillStyle=bg;
      x.fillRect(vx,vy,cam.viewW,cam.viewH);return}
    /* v1243 live dark right edge band: margins are the plate's
       own edge pixels stretched, never a dark flat band; no
       full-view fill under the plate (FPS) */
    const _cg1243=cachedGround(img,1);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    if(vx<0)x.drawImage(_cg1243,0,Math.max(0,vy),3,Math.min(2027,vy+cam.viewH)-Math.max(0,vy),vx,vy,-vx,cam.viewH);
    if(vx+cam.viewW>2048)x.drawImage(_cg1243,2045,Math.max(0,vy),3,Math.min(2027,vy+cam.viewH)-Math.max(0,vy),2048,vy,vx+cam.viewW-2048,cam.viewH);
    if(vy<0)x.drawImage(_cg1243,Math.max(0,vx),0,Math.min(2048,vx+cam.viewW)-Math.max(0,vx),3,vx,vy,cam.viewW,-vy);
    if(vy+cam.viewH>2027)x.drawImage(_cg1243,Math.max(0,vx),2024,Math.min(2048,vx+cam.viewW)-Math.max(0,vx),3,vx,2027,cam.viewW,vy+cam.viewH-2027);
    const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
    const ix1=Math.min(2048,vx+cam.viewW),
          iy1=Math.min(2027,vy+cam.viewH);
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high'; /* v1232 centre platform/cliff sharp resample of full cache */
    const gs1229=groundScale1229(cam);
    if(ix1>ix0&&iy1>iy0)
      x.drawImage(cachedGround(img,gs1229),ix0*gs1229,iy0*gs1229,
        (ix1-ix0)*gs1229,(iy1-iy0)*gs1229,ix0,iy0,ix1-ix0,iy1-iy0);
    x.imageSmoothingEnabled=true;
    const fp1229=window.__frameProfile1229||
      (window.__frameProfile1229={groundMs:0,entsMs:0,platesMs:0,ents:0});
    fp1229.groundMs=Math.round((fp1229.groundMs*.8+
      (performance.now()-_gt1229)*.2)*100)/100;
    fp1229.groundScale=groundScale1229(cam);
  }
  function gateGlow(gates){
    const ds=gates.map(g=>dist(hero.x,hero.y,g.x,g.y));
    const mn=Math.min(...ds);
    gates.forEach((g,gi)=>{const d=ds[gi];if(d>620)return;
      /* v855 no fake light-pool ellipse over the actual plate */
      if(d<430&&d===mn)label(g.x,g.y-150,g.t,'#ffd75e',20)});
  }
  function nearRing(){
    if(near&&near.x!==undefined&&!hero.moving&&dist(hero.x,hero.y,near.x,near.y)<340){ /* v1231 stray yellow ring: near ring only inside interact range, never floating on a distant trunk */
      x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
      x.beginPath();x.ellipse(near.x,
        near.type==='mob'?near.y+8:near.y+34,
        25+Math.sin(T*5)*2,8+Math.sin(T*5)*1,0,0,7);x.stroke();
      x.strokeStyle=near.type==='mob'?'#ff5a5a':'#ffd75e';x.lineWidth=3.4;
      x.beginPath();x.ellipse(near.x,
        near.type==='mob'?near.y+8:near.y+34,
        25+Math.sin(T*5)*2,8+Math.sin(T*5)*1,0,0,7);x.stroke();
      x.restore()}
  }
  /* v811 depth cut: gates/tents/centre landmark are the plate's own
     actual pieces, redrawn over living entities only while the hero
     stands behind their base, so he passes BEHIND the arch/tent
     instead of walking over a flat painting. The slice is identical
     to the ground beneath it, so no seam/rectangle can appear; the
     arch mask keeps the doorway opening clear, and the piece fades
     while the hero is inside its footprint so he stays readable. */
  /* v859 measured plate pieces: one table for draw depth, arch
     pillars, tent/landmark footprints and centre-fire depth.
     Boxes hug the drawn gates/tents/landmarks on the hub/zone
     plates (gate bases = ZONE_GATES/boss-door bases), no generic
     half-map rectangles redrawing paths over living entities. */
  const DEPTH={
    hub:[[150,120,455,430,500,'arch'],[985,120,1290,430,500,'arch'],
      [35,650,360,1010,1080,'arch'],[1080,650,1405,1010,1080,'arch'],
      [555,0,885,300,320,'arch'],[500,1030,940,1424,1840,'arch'],
      [390,430,650,650,900,'tent'],[800,700,1040,920,1240,'tent'],
      [850,450,1080,660,940,'tent'],[620,560,820,720,940,'tall']],
    zone:[[555,0,885,300,320,'arch'],[500,1030,940,1424,1840,'arch'],
      [60,820,360,1080,1460,'tent'],[1060,860,1360,1160,1560,'tent'],
      [590,430,850,720,1010,'tall'],[180,180,460,430,600,'tall'],
      [980,180,1260,430,600,'tall']]};
  /* v839 per-plate pieces as sorted depth entities: each piece is
     blitted 1:1 from the SAME cached ground canvas (identical
     pixels, no rescale seam/blur, no per-frame smoothing cost) at
     its real base y, so ANY living entity behind the base (hero,
     monster, NPC, remote player, companion) passes behind the
     arch/tent and any in front stays in front. Before, pieces keyed
     only on the hero and rescaled from the raw plate each frame. */
  function depthEnts(img,kind,cam){
    if(!plateReady(img))return[];
    /* v1230 FPS: spawn list once per frame, not once per depth piece */
    const _mm1230=/^z([1-9]|10)_([1-5])$/.exec(scene||'');
    const _mobs1230=_mm1230&&typeof spawnLiving==='function'?
      spawnLiving(+_mm1230[1],+_mm1230[2]):null;
    const out=[],vx0=cam.x-cam.viewW/2-80,vx1=cam.x+cam.viewW/2+80,
      vy0=cam.y-cam.viewH/2-80,vy1=cam.y+cam.viewH/2+80;
    for(const p of DEPTH[kind]){
      const dx=p[0]*SX,dy=p[1]*SY,dw=(p[2]-p[0])*SX,dh=(p[3]-p[1])*SY;
      if(dx+dw<vx0||dx>vx1||dy+dh<vy0||dy>vy1)continue;
      out.push({y:p[4],x:dx+dw/2,piece:true,f:()=>{
      /* v1227 live v1226 FPS1-16 root: every depth piece clipped
         and re-blitted its slice over identical ground pixels
         every frame (several screenfuls of overdraw). The slice
         only matters while a living body stands behind its base;
         otherwise the ground already shows exactly those pixels. */
      const behind1227=(bx,by)=>bx>dx-70&&bx<dx+dw+70&&by>dy-40&&by<p[4];
      let need1227=behind1227(hero.x,hero.y);
      if(!need1227&&_mobs1230){
        for(const e1227 of _mobs1230)
          if(!e1227.deadUntil&&behind1227(e1227.x,e1227.y)){need1227=true;break}}
      if(!need1227&&typeof remotePlayers!=='undefined')
        for(const rp1227 of remotePlayers.values())
          if(rp1227.scene===scene&&behind1227(rp1227.x,rp1227.y)){need1227=true;break}
      if(!need1227)return;
      const inside=hero.x>dx&&hero.x<dx+dw&&hero.y>dy&&hero.y<p[4];
      x.save();x.globalAlpha=inside?.48:1;
      x.beginPath();
      if(p[5]==='arch'){
        x.moveTo(dx,dy+dh);x.lineTo(dx,dy+dh*.34);
        x.quadraticCurveTo(dx+dw/2,dy-dh*.16,dx+dw,dy+dh*.34);
        x.lineTo(dx+dw,dy+dh);x.closePath();
        const ow=dw*.34,ox=dx+(dw-ow)/2,oy=dy+dh*.40;
        x.moveTo(ox,dy+dh);x.lineTo(ox,oy+ow*.4);
        x.quadraticCurveTo(dx+dw/2,oy-ow*.34,ox+ow,oy+ow*.4);
        x.lineTo(ox+ow,dy+dh);x.closePath();
        x.clip('evenodd');
      }else{
        const inset=dw*(p[5]==='tall'?.30:.16);
        x.moveTo(dx,dy+dh);x.lineTo(dx+inset,dy);
        x.lineTo(dx+dw-inset,dy);x.lineTo(dx+dw,dy+dh);
        x.closePath();x.clip();
      }
      x.imageSmoothingEnabled=false;
      const gs1229=groundScale1229(cam);
      x.drawImage(cachedGround(img,gs1229),dx*gs1229,dy*gs1229,
        dw*gs1229,dh*gs1229,dx,dy,dw,dh);
      x.restore();
      }});
    }
    return out;
  }
  window.__regionDepth852=DEPTH; /* v852 one measured plate table: draw + arch pillar collision */
  function livingEnts(ents,cam){
    if(window.__depthExtra852)ents.push(...window.__depthExtra852());
    for(const n of placeNpcs())
      ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const rp of remotePlayers.values())if(rp.scene===scene)
      ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,
      f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,
      f:drawCompanion});
    ents.sort((a,b)=>a.y-b.y);
    const vy0=cam.y-cam.viewH/2-360,vy1=cam.y+cam.viewH/2+200;
    const vx0=cam.x-cam.viewW/2-280,vx1=cam.x+cam.viewW/2+280;
    window.__plateQueue1196=[]; /* v1225 live v1224 plates covered/clipped: queue was never wired into scene draw */
    const _et1229=performance.now();let _en1229=0;
    for(const e of ents)
      if(e.piece||(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)){(window.__safeEnt1286?window.__safeEnt1286(e):e.f());_en1229++} /* v1286 danger environment persists: one faulting entity never kills the scene */
    const _pt1229=performance.now();
    if(window.__flushMonsterPlates1196)window.__flushMonsterPlates1196(); /* plates after every depth entity, never covered */
    const fp1229=window.__frameProfile1229||
      (window.__frameProfile1229={groundMs:0,entsMs:0,platesMs:0,ents:0});
    fp1229.entsMs=Math.round((fp1229.entsMs*.8+(_pt1229-_et1229)*.2)*100)/100;
    fp1229.platesMs=Math.round((fp1229.platesMs*.8+
      (performance.now()-_pt1229)*.2)*100)/100;
    fp1229.ents=_en1229;
  }
  drawRegionScene=function(cam){
    const i=sceneInfo();if(!i)return;
    const R=REGIONS[i.r-1];
    drawPlateGround(regionPlateFor(scene,'high'),BG[i.r-1],cam);
    const gates=i.kind==='hub'
      ?[...ZONE_GATES.map((g,zi)=>({x:g[0],y:g[1],
          t:'⬆️ '+fa(zi+1)+'. '+R.zones[zi]})),
        {x:1024,y:1780,t:i.r===1?'🏰 شهر خاکستر':'⬅️ منطقه '+fa(i.r-1)}]
      :[{x:1024,y:1780,t:'⬇️ مرکز منطقه '+fa(i.r)},
        {x:1024,y:300,t:i.zi<5?'⬆️ محدوده '+fa(i.zi+1):
          i.r<10?'➡️ منطقه '+fa(i.r+1):'👑 پایان'}];
    gateGlow(gates);nearRing();
    const ents=[];
    if(i.kind==='zone'){
      ents.push({y:BOSS_ROOM_POS.mini[1],x:BOSS_ROOM_POS.mini[0],
        f:()=>drawBossGateDoor(BOSS_ROOM_POS.mini[0],
          BOSS_ROOM_POS.mini[1],'🚪 اتاق مینی‌باس','#c07aff')});
      if(i.zi===5)ents.push({y:470,x:420,
        f:()=>drawBossGateDoor(420,470,'👑 تالار باس منطقه','#ffcf4d')});
      const mobs1223=spawnLiving(i.r,i.zi); /* v1223 FPS: spawn list once per frame */
      for(const e of mobs1223)if(!e.deadUntil||(e.deadAt&&Date.now()-e.deadAt<12000)) /* v1516 corpse lingers */
        ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
      const seen=new Set();
      for(const e of mobs1223){
        if(e.pack<0||seen.has(e.pack))continue;seen.add(e.pack);
        if(dist(e.homeX,e.homeY,hero.x,hero.y)>900)continue;
        const hx=e.homeX,hy=e.homeY;
        ents.push({y:hy-2,x:hx,f:()=>{
          if(dist(e.homeX,e.homeY,hero.x,hero.y)>=430)return; /* v1231 live stray yellow ring mid burnt-tree trunk persisting reload: lair ring only when close, same gate as its label */
          /* v1238 huge lair/fire/empty ring deleted, label only */
          if(dist(e.homeX,e.homeY,hero.x,hero.y)<430)label(hx,hy-58,'لانه هیولاها','#ffd75e',17) /* v860 lair label near only */}})}
    }
    livingEnts(ents.concat(
      depthEnts(regionPlateFor(scene,'high'),i.kind,cam)),cam);
    label(1024,i.kind==='hub'?790:790,
      (i.kind==='hub'?'🏛️ مرکز منطقه ':'🏛️ ')+
      (i.kind==='hub'?R.name:R.zones[i.zi-1]),'#ffe9a8',21,true);
  };
  const prevDrawSettlement=drawSettlement;
  drawSettlement=function(cam){
    if(scene!=='bossroom'||!bossRoom){
      prevDrawSettlement(cam);return}
    const b=bossRoom,R=REGIONS[b.r-1];
    drawPlateGround(regionPlateFor('z'+b.r+'_'+b.zi,'high'),
      BG[b.r-1],cam);
    /* v860 no procedural arena ellipse over the actual plate */
    label(1024,408,(b.kind==='boss'?'👑 تالار باس منطقه':
      '🚪 اتاق مینی‌باس')+' — '+b.def.name,'#ffe9a8',34,true);
    label(1024,458,R.icon+' '+R.name+' — '+R.zones[b.zi-1],
      '#cbb8ff',24,true);
    nearRing();
    const ents=[
      {y:1740,x:1024,f:()=>drawBossGateDoor(1024,1740,
        b.defeated1251?'⬇️ برگشت':'🏃 خروج اضطراری',b.defeated1251?'#9fe8a8':'#ff8a8a')}];
    if(!b.defeated1251)ents.push({y:b.y,x:b.x,f:()=>drawLivingMonster({def:b.def, /* v1251 defeated boss absent */
        slot:b.kind==='boss'?9:8,x:b.x,y:b.y,dir:b.dir||1,
        state:b.moving1180?'chase':'idle',phase:b.phase,
        alert:b.alert,atkT:0})});
    livingEnts(ents.concat(depthEnts(
      regionPlateFor('z'+b.r+'_'+b.zi,'high'),'zone',cam),
      typeof envDepthEntities==='function'?envDepthEntities(cam):[]),cam); /* v851 boss props drawn, collision matches */
  };
  /* v1243 live hero overlaps tree/root: collision now matches
     the painted plate pieces themselves (arch/root pillars,
     tent bodies, tall trunk bases, centre fire basin), opening
     centres and paths around stay open. */
  function plateSolid1243(px,py,sceneName){
    const kind=/^z/.test(sceneName||scene||'')?'zone':'hub';
    for(const p of DEPTH[kind]){
      const dx=p[0]*SX,dy=p[1]*SY,dw=(p[2]-p[0])*SX,dh=(p[3]-p[1])*SY;
      const base=p[4];
      if(p[5]==='arch'){
        const pw=dw*.24;
        if(py>base-dh*.38&&py<base+6&&
           ((px>dx&&px<dx+pw)||(px>dx+dw-pw&&px<dx+dw)))return true;
      }else if(p[5]==='tent'){
        if(px>dx+dw*.16&&px<dx+dw*.84&&
           py>base-dh*.34&&py<base+6)return true;
      }else{ /* tall: trunk/landmark base only, walk behind/around */
        if(Math.abs(px-(dx+dw/2))<dw*.13&&
           py>base-dh*.30&&py<base+6)return true;
      }
    }
    const fx=1024,fy=kind==='hub'?933:911;
    if(((px-fx)/104)**2+((py-fy)/58)**2<1)return true;
    return false}
  window.__plateSolid1243=plateSolid1243;
  const prevSolid809=solidAt;
  solidAt=function(px,py){
    if(typeof scene==='string'&&/^r([1-9]|10)$/.test(scene)&&
       plateSolid1243(px,py,scene))return true;
    return prevSolid809(px,py)};
  window.__regionMasterpiece809={regions:10,hubs:10,areas:50,
    bossRooms:60,exactPlateGround:true,separateLivingEntities:true,
    darkAtlas:false,greyRectangles:false,duplicateEnvProps:false,
    depthCutGatesTents:true,depthPiecesHub:10,depthPiecesZone:7,measuredPieces859:true,centreFirePiece859:true,
    depthPiecesSortedEntities:true,depthPieceCachedBlit:true,archPillarTable852:true,extraDepthEntities852:true,
    doorwayOpeningClear:true,heroReadableBehind:true,
    richCityV291Applied:false,interiorV721Applied:true,
    newSql:false,extraButton:false};
})();
