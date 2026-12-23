/* v312 unified painted-NPC dispatch.
   Seven region-stage wrappers (v242-v248) used to sit between every
   NPC draw and its painted sheet: a city NPC traversed settlement
   wrappers, and every atlas object was created up front. This single
   registry keeps the exact 26 NPCs, atlas rows, 18-frame timing,
   scale, labels and quest markers, but starts an atlas only when an
   NPC from its own scene is drawn and retains at most the three
   atlases one scene can need. The original grounded NPC renderer
   remains the loading fallback. Rich-city design v291 is not applied;
   no extra button, no new SQL, Eron resources untouched. */
(function(){
  const groups={
    242:{scenes:['city'],rows:{smith:0,inn:1,alch:2,guild:3}},
    243:{scenes:['city'],rows:{clinic:0,ench:1,temple:2,guard:3}},
    244:{scenes:['city','grainfield'],
      rows:{market:0,stable:1,pvp:2,'grain-mill':3}},
    245:{scenes:['grainfield','rootwood'],
      rows:{'grain-bakery':0,'grain-granary':1,'grain-herbhouse':2,
        'root-hunters':3}},
    246:{scenes:['rootwood','ironhollow'],
      rows:{'root-carpenter':0,'root-apiary':1,'iron-mine':2,
        'iron-smelter':3}},
    247:{scenes:['grainfield','rootwood','ironhollow'],
      rows:{'iron-stonecutter':0,'grain-barn':1,'root-sawmill':2,
        'root-herbalist':3}},
    248:{scenes:['ironhollow'],rows:{'iron-hall':0,'iron-cartwright':1}}
  };
  const byId={};
  for(const [version,group] of Object.entries(groups))
    for(const [id,row] of Object.entries(group.rows))
      byId[id]={version:+version,row,scenes:group.scenes};

  const atlases=new Map();
  function atlas(version){
    let img=atlases.get(version);
    if(img){
      atlases.delete(version);
      atlases.set(version,img);
      return img;
    }
    img=loadPlate(new Image(),
      'assets/npc-painted-v'+version+'.webp?v='+BUILD,'high');
    atlases.set(version,img);
    while(atlases.size>3)atlases.delete(atlases.keys().next().value);
    return img;
  }

  const fallback=drawNpc;
  drawNpc=function(n){
    const entry=n&&n.b?byId[n.b.id]:undefined;
    if(!entry||!entry.scenes.includes(scene)){fallback(n);return}
    const img=atlas(entry.version);
    if(!plateReady(img)){fallback(n);return}
    const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
    let idx=entry.row*18;
    if(st.mode==='walk')idx=entry.row*18+3+(Math.floor(st.phase*8)%8);
    else if(st.mode==='talk')
      idx=entry.row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
    else if(st.mode==='work')
      idx=entry.row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
    drawFrame(img,idx,n.x,n.y,128,n.dir,1,0,
      st.mode==='walk'?.014*n.dir:0,
      {cols:18,cell:160,phase:st.phase,moving:st.mode==='walk'});
    label(n.x,n.y-146,n.b.icon+' '+n.b.npc,n.b.acc,19,true);
    /* v318 every NPC named above the body, not only when near */
    const q=S.quests[n.b.id];
    x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillStyle=q&&q.state==='ready'?'#7affa8':'#ffd75e';
    const qm=!q||q.state==='done'?'!':q.state==='ready'?'?':'';
    x.lineWidth=5;x.strokeStyle='rgba(10,8,20,.9)';
    x.strokeText&&x.strokeText(qm,n.x,n.y-172+Math.sin(T*1.6+n.t)*2);
    x.fillText(qm,n.x,n.y-172+Math.sin(T*1.6+n.t)*2);
    /* v318 quest marker centred over head, not floating east */
  };

  window.__npcPaintedUnified312={
    npcSheets:Object.keys(byId).length,
    atlasVersions:Object.keys(groups).map(Number),
    framesPerNpc:18,unifiedDispatch:true,
    maxRetainedAtlases:3,
    report(){return{npcSheets:Object.keys(byId).length,
      retainedAtlases:atlases.size,maxRetainedAtlases:3,
      startedVersions:[...atlases.keys()]}},
    richCityDesignApplied:false,newSql:false,extraButton:false};
  window.__npcPaintedReport=()=>window.__npcPaintedUnified312.report();
})();
