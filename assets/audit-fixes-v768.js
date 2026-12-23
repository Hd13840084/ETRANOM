/* v761-v768 audit P0/P1 root fixes. No extra button, no new SQL,
   rich-city v291 NOT applied, Eron resources untouched. */
(function(){
  /* v761 label camera cached per frame: plates share the scene camera,
     camera smoothing no longer depends on label count. */
  const _camera768=camera;let _camCache=null,_camAt=0;
  camera=function(){const now=performance.now();
    if(_camCache&&now-_camAt<8)return _camCache;
    _camCache=_camera768();_camAt=now;return _camCache};
  /* v762 entrance scored, not first-match hijack: keeper at body wins,
     entrance only in the door mouth, nearest building. */
  const _findNear768=findNear;
  findNear=function(){
    let r=_findNear768();
    if(scene!=='in'&&!entranceAnim&&typeof placeBuildings==='function'){
      let best=null,bd=1e9;
      for(const b of placeBuildings()){
        const ex=typeof entranceX==='function'?entranceX(b):b.x;
        if(Math.abs(hero.x-ex)<85&&hero.y>=b.y-15&&hero.y<b.y+130){
          const d=dist(hero.x,hero.y,ex,b.y+34);
          if(d<bd){bd=d;best=b}}}
      if(best){
        const npcNear=r&&(r.type==='npc'||r.type==='guest721')&&
          dist(hero.x,hero.y,r.x||hero.x,r.y||hero.y)<105&&bd>=55; /* v801 door mouth: entrance wins over keeper talk */
        if(!npcNear)r={type:'entrance',b:best,label:'⬆️ ورود به '+best.name};
      }else if(r&&r.type==='entrance'&&bd===1e9){
        /* outside door mouth: entrance no longer hijacks keeper talk */
        const b=r.b,ex=typeof entranceX==='function'?entranceX(b):b.x;
        if(Math.abs(hero.x-ex)>=85||hero.y<b.y-15)r=null;
      }
    }
    /* v763 destination warming runs for final-wrapper gates too */
    if(r&&typeof warmNear==='function'){
      const key=r.type+'|'+(r.dest||'')+'|'+(r.r||'')+'|'+(r.zi||'')+'|'+(r.g?r.g.id:'');
      if(window.__warmKey768!==key){window.__warmKey768=key;
        try{warmNear(r)}catch(e){}}
    }
    return r;
  };
  /* v764 defeated boss never resurrects: cooldown room is inert */
  if(typeof updateBossRoom==='function'){
    const _ubr768=updateBossRoom;
    updateBossRoom=function(dt){
      if(scene==='bossroom'&&bossRoom&&
        typeof bossRoomReady==='function'&&
        !bossRoomReady(bossRoom.r,bossRoom.zi,bossRoom.kind))return;
      _ubr768(dt)};
  }
  /* v765 victory panel not auto-closed by boss-exit timer */
  const _travel768=travelTo;
  travelTo=function(next,px,py,face){
    if(scene==='bossroom'&&panelOpen&&next!=='bossroom'&&!battle){
      setTimeout(()=>{if(scene==='bossroom'&&!panelOpen&&!battle)
        _travel768(next,px,py,face)},700);return}
    _travel768(next,px,py,face)};
  window.__auditFixes768={entranceScored:true,keeperTalkWins:true,
    warmFinalGates:true,bossNoResurrect:true,victoryPanelKept:true,
    labelCameraCached:true,richCityV291Applied:false,
    newSql:false,extraButton:false};
})();
