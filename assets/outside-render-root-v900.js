/* v900 outside-city render root fix, from the v898 live check:
   zoomed broken render, wide cream street, semi-transparent green
   plot over the hero, blurred texture, hero/label invisible, place
   pill stuck on Ash City, small fixed minimap, wrong scale /
   collision / routing, menu not opening.
   Roots fixed in index/outside-rich/map-root: corrupted zoom
   sanitized on restore and in camera, wider outside camera base,
   plot yard/garden/path are ground under living entities (never a
   depth band over hero/label), house/landmark fade behind hero,
   entity + label fault isolation, stale entrance fade/panel/camera
   reset on travel/restore, place pill syncs before quest tracker,
   clearer canvas budget/floor with prompt clarity return, sampled
   routing lookahead. Here: local-district minimap with a visibly
   moving hero dot, menu fallback if menu construction faults, and
   a place/zoom/fade sync guard. No extra button, no new SQL.
   Rich-city v291 NOT applied. */
(function(){
  /* --- local district minimap: whole 20480 land made the dot move
     <1px per 100 steps (fixed). Now the current housing district
     fills the frame; lanes, landmark, common, warden, own plot and
     hero dot are all on the same mapping. Static layer cached per
     district/plot (FPS), only the dot redraws. --- */
  let miniStatic900=null,miniKey900='';
  /* v902 natural minimap: actual city/settlement plate as the
     ground picture, soft lanes over it, never a chart grid */
  const MINI_PLATE902=['rootwood','grainfield','ironhollow',
    'ironhollow','grainfield','ash-city','rootwood','rootwood',
    'ironhollow','ash-city'];
  const miniImgs902={};
  function miniImg902(d){
    const name=MINI_PLATE902[d-1];
    if(!miniImgs902[name]&&typeof loadPlate==='function')
      miniImgs902[name]=loadPlate(new Image(),
        name==='ash-city'?'assets/ash-city-ground-masterpiece-v792.webp'
        :'assets/'+name+'-ground-masterpiece-v800.webp');
    return miniImgs902[name]}
  const prevMini900=typeof drawMini==='function'?drawMini:null;
  function district900(){
    return Math.min(5,Math.floor(hero.x/(OUT_W/5))+1)+
      (hero.y<OUT_H/2?0:5);
  }
  function drawMiniOutside900(){
    const el=document.getElementById('miniCv');if(!el)return;
    if(el.width!==300){el.width=300;el.height=232}
    const wrap=document.getElementById('mini');
    if(wrap){wrap.classList.add('hud');
      wrap.style.display=innerHeight<=500?'none':'block'}
    const d=district900(),r=districtRect(d);
    const q912=typeof window!=='undefined'&&window.__outsideQuarterAt912?
      window.__outsideQuarterAt912(hero.x,hero.y):null;
    const mimg=miniImg902(d),mready=!!(mimg&&typeof plateReady==='function'&&plateReady(mimg));
    const key=d+'|'+(q912?q912.quarter:0)+'|'+(S.plot?S.plot.district+'_'+S.plot.plot:'')+'|'+(mready?1:0);
    const X=v=>14+(v-r.x)/r.w*272,Y=v=>38+(v-r.y)/r.h*184;
    if(key!==miniKey900||!miniStatic900){
      miniKey900=key;
      miniStatic900=miniStatic900||document.createElement('canvas');
      miniStatic900.width=300;miniStatic900.height=232;
      const m=miniStatic900.getContext('2d');
      m.fillStyle='#16241c';m.fillRect(0,0,300,232);
      if(mready){m.save();m.beginPath();m.rect(14,38,272,184);
        m.clip();m.drawImage(mimg,14,38,272,184);m.restore();
        m.fillStyle='rgba(16,28,18,.28)';m.fillRect(14,38,272,184)}
      else{m.fillStyle=(DISTRICTS[d-1]&&DISTRICTS[d-1][1])||'#24402c';
        m.globalAlpha=.8;m.fillRect(14,38,272,184);m.globalAlpha=1}
      m.strokeStyle='rgba(255,233,168,.55)';m.lineWidth=3;
      m.strokeRect(14,38,272,184);
      /* district lanes between plot rows/columns */
      /* soft stone lanes only, translucent over the plate */
      m.strokeStyle='rgba(232,214,170,.38)';m.lineWidth=5;
      m.lineCap='round';
      for(let row=0;row<=10;row++){const y=r.y+260+row*880;
        m.beginPath();m.moveTo(14,Y(y));m.lineTo(286,Y(y));m.stroke()}
      for(let col=0;col<=10;col++){const px=r.x+130+col*380;
        m.beginPath();m.moveTo(X(px),38);m.lineTo(X(px),222);m.stroke()}
      m.strokeStyle='rgba(255,233,168,.85)';m.lineWidth=7;
      m.beginPath();m.moveTo(X(r.x+2030),38);
      m.lineTo(X(r.x+2030),222);m.stroke();
      m.beginPath();m.moveTo(14,Y(r.y+4660));
      m.lineTo(286,Y(r.y+4660));m.stroke();
      const dot=(px,py,c,rad)=>{m.fillStyle=c;m.beginPath();
        m.arc(X(px),Y(py),rad||6,0,7);m.fill()};
      const tag=(px,py,text,color)=>{m.save();
        m.font='900 19px Vazirmatn,Tahoma' /* v909 readable minimap tags */;m.textAlign='center';
        m.direction='rtl';m.lineWidth=5;
        const tw=m.measureText(text).width;
        px=Math.max(tw/2+4,Math.min(296-tw/2,px));
        py=Math.max(52,Math.min(220,py));
        m.strokeStyle='rgba(10,8,20,.92)';m.strokeText(text,px,py);
        m.fillStyle=color||'#ffe9a8';m.fillText(text,px,py);m.restore()};
      /* landmark, common, warden of this district */
      if(typeof outLandmarkSpot669==='function'){
        const ls=outLandmarkSpot669(d);
        dot(ls[0],ls[1],'#ffd75e',7);tag(X(ls[0]),Y(ls[1])-13,'نشانه')}
      /* v912 five quarters like five danger areas: boundary
         lanes + numbered quarter tags on the same mapping */
      m.strokeStyle='rgba(255,215,94,.75)';m.lineWidth=4;
      for(let q=1;q<=5;q++){const qy=r.y+260+q*1760;
        if(q<5){m.beginPath();m.moveTo(14,Y(qy));
          m.lineTo(286,Y(qy));m.stroke()}
        tag(34,Y(r.y+1140+(q-1)*1760)+7,'محله '+fa(q),
          q912&&q912.quarter===q?'#7affa8':'#ffe9a8')}
      dot(r.x+2030,r.y+4660,'#7fd4e8',7);
      tag(X(r.x+2030)+18,Y(r.y+4660)-13,'میدان محله','#9fe8ff');
      dot(r.x+1925,r.y+4625,'#7affa8',6); /* v901 seasonal garden */
      tag(X(r.x+1925)-16,Y(r.y+4625)+24,'باغ','#7affa8');
      const wy=r.y+(d===1?820:d===7?900:1140);
      dot(r.x+2030,wy,'#cbb8ff',6);
      tag(X(r.x+2030),Y(wy)-13,'نگهبان','#e0b3ff');
      if(S.plot&&S.plot.district===d&&typeof plotPos==='function'){
        const pp=plotPos(S.plot.district,S.plot.plot);
        dot(pp.x,pp.y,'#7affa8',8);tag(X(pp.x),Y(pp.y)-14,'خانه تو','#7affa8')}
      /* return gate / plaza direction when in a southern district */
      if(d>5){tag(150,220,'دروازه شهر خاکستر ↓','#ffd75e')}
      m.save();m.direction='rtl';m.textAlign='center';
      let tfs=22; /* v909 readable minimap title */const title='بیرون شهر — منطقه '+fa(d)+' — '+
        DISTRICTS[d-1][0]+(q912?' — محله '+fa(q912.quarter)+
        ' '+q912.name:'');
      m.font='900 '+tfs+'px Vazirmatn,Tahoma';
      while(tfs>15&&m.measureText(title).width>286){
        tfs--;m.font='900 '+tfs+'px Vazirmatn,Tahoma'}
      m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.92)';
      m.strokeText(title,150,24);m.fillStyle='#ffe9a8';
      m.fillText(title,150,24);m.restore();
    }
    const m=el.getContext('2d');
    m.drawImage(miniStatic900,0,0);
    m.fillStyle='#ff5a5a';m.beginPath();
    m.arc(Math.max(23,Math.min(277,X(hero.x))),
      Math.max(47,Math.min(213,Y(hero.y))),9,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=3;m.stroke();
  }
  if(prevMini900)drawMini=function(){
    if(scene==='outside'&&typeof DISTRICTS!=='undefined'&&
       typeof districtRect==='function')return drawMiniOutside900();
    return prevMini900();
  };
  /* --- menu priority: if menu construction faults, the existing
     menu button still opens the essential menu (no extra button).
     Battle panel is untouched. --- */
  document.addEventListener('click',e=>{
    const btn=e.target&&e.target.closest?
      e.target.closest('[data-p="menu"]'):null;
    if(!btn)return;
    setTimeout(()=>{
      try{
        if(panelOpen||battle||authOpen)return;
        openPanel('<h2>☰ منو</h2><div class="item">🧙 '+
          escHtml(profileName)+' — سطح '+fa(S.lv)+' از ۱۰۰<br>🪙 '+
          fa(S.coins)+'</div>'+
          '<div class="row"><button class="btn" onclick="showSkills()">✨ مهارت‌ها</button>'+
          BTN+'showSpec()">🌟 تخصص</button></div>'+
          '<div class="row"><button class="btn" onclick="toggleHeroStyle()">🧑 ظاهر قهرمان</button>'+
          BTN+'cycleZoom()">🔍 زوم: '+fa(S.zoom*100)+'٪</button></div>'+
          '<div class="row"><button class="btn" onclick="toggleSound()">🔊 صدا: '+
          (S.sound?'روشن':'خاموش')+'</button></div>'+
          '<div class="row">'+BTN+'signOutAccount()">↩️ خروج از حساب</button></div>'+
          '<div class="row"><button class="btn" onclick="resetSave()">🗑️ شروع تازه</button></div>'+
          closeBtn);
      }catch(err){}
    },0);
  },true);
  /* --- sync guard: place pill, zoom and hero fade can never stay
     stale after travel/restore/cloud adjustment. --- */
  setInterval(()=>{
    try{
      if(authOpen)return;
      if(![.8,1,1.25].includes(S.zoom))S.zoom=1;
      if(!entranceAnim&&heroAlpha!==1)heroAlpha=1;
      const pill=document.getElementById('placePill');
      if(!pill)return;
      let want;
      if(scene==='in'&&curB)want='📍 '+curB.name;
      else if(scene==='outside'&&typeof DISTRICTS!=='undefined'){
        const d=district900();
        const q912=typeof window!=='undefined'&&
          window.__outsideQuarterAt912?
          window.__outsideQuarterAt912(hero.x,hero.y):null;
        want='📍 🏡 بیرون شهر — منطقه خانه '+fa(d)+' — '+
          DISTRICTS[d-1][0]+(q912?' — محله '+fa(q912.quarter)+
          ' '+q912.name:'');
      }else want='📍 '+sceneName(scene);
      if(pill.textContent!==want)pill.textContent=want;
    }catch(e){}
  },500);
  window.__outsideRenderRoot900={
    zoomSanitized:true,outsideCameraBase:[1040,1400],
    plotGroundUnderHero:true,houseLandmarkFade:true,
    entityIsolation:true,labelFlushFinally:true,
    staleEntranceReset:true,placeSync:true,
    localDistrictMinimap:true,naturalPlateMinimap902:true,menuFallback:true,
    clearerCanvas:true,sampledRouting:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
