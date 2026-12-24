/* v959 fallback if core helpers are absent (tests/partial load) */
if(typeof canonicalPlots959!=='function'){
  var canonicalPlots959=function(d){var out=[];
    for(var q=0;q<5;q++){var c1=(d*3+q*7)%10;
      out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
  var activePlots959=function(d){return canonicalPlots959(d)};
  var emptyPlots959=function(d){return canonicalPlots959(d)
    .filter(function(p){return !(typeof outsidePlots!=='undefined'&&
      outsidePlots.some(function(v){
        return v.district===d&&v.plot===p}))})};
  var quarterPlots959=function(d,q){return canonicalPlots959(d)
    .filter(function(p){return p>(q-1)*20&&p<=q*20})};
  var emptyQuarterPlots959=function(d,q){
    return emptyPlots959(d).filter(function(p){
      return p>(q-1)*20&&p<=q*20})};
}
/* v930 outside-city quarter halls gain a physical daily notice
   board on the avenue side of every one of the 50 hall
   forecourts, exactly like inhabited city/settlement building
   fronts: district-identity timber board with pinned notices,
   separate depth entity, drawn-footprint collision only,
   entrance corridor and paths around the board open, near-hall
   draw only (FPS). The EXISTING interact button opens the
   Tehran-day gathering schedule plus real quarter truth;
   viewing spends and changes nothing. No extra HUD/menu
   button, no new state/SQL, rich-city v291 NOT applied,
   Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const PROGRAM930=[
    'میزبان شمالی گردهمایی را با موضوع امروز آغاز می‌کند.',
    'نوازنده شمال‌شرقی آواز روز محله را می‌نوازد.',
    'قصه‌گوی جنوب‌غربی حکایت روز تهران را می‌گوید.',
    'صنعتگر جنوب‌شرقی مرحله ساخت خانه امروز را نشان می‌دهد.',
    'همسایه‌های نشسته و گردان خبرهای محله را ردوبدل می‌کنند.'];
  function board930(d,q){
    const a=halls.hall(d,q);
    return{district:d,quarter:q,accent:a.accent,
      x:a.x-a.dir*(a.w/2+126),y:a.baseY+138,rx:36,ry:13,
      seed:d*917+q*131};
  }
  function solid930(px,py,d,q){
    const s=board930(d,q);
    const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
    return dx*dx+dy*dy<1;
  }
  function panel930(d,q){
    const a=halls.hall(d,q);
    const lo=(q-1)*20+1,hi=q*20;
    const plots=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occupied=plots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null;
    for(let p=lo;p<=hi;p++)
      if(!occupied.some(v=>v.plot===p)){nearest=p;break}
    const mine=typeof myPlot==='function'?myPlot():null;
    const day=Math.floor((Date.now()+3.5*3600*1000)/86400000);
    const first=(day+d+q)%PROGRAM930.length;
    const rows=PROGRAM930.map((_,i)=>
      '• '+PROGRAM930[(first+i)%PROGRAM930.length]).join('<br>');
    openPanel('<h2>📌 تابلوی اعلان '+a.name+'</h2>'+
      '<div class="sub">برنامه امروز گردهمایی، به ترتیب روز تهران:</div>'+IT+
      rows+'<br>🏛️ '+a.name+' — منطقه خانه '+fa(d)+'، '+
      DISTRICTS[d-1][0]+' — محله '+fa(q)+' از ۵'+
      '<br>خدمت تالار: <b>'+a.service+'</b>'+
      '<br>زمین‌های فعال محله: <b>'+quarterPlots959(d,q).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+
      ' از '+fa(quarterPlots959(d,q).length)+'</b> — خانه: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b>':'<br>همه قطعه‌های محله گرفته شده‌اند.')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>داخل تالار ثبت قطعه‌ها، راهنمای ساخت خانه و '+
      'تابلوی همسایه‌ها هست؛ ساخت خانه پنج مرحله دارد و '+
      'نقشه نزد دارا نجار و مهرا معمار در کارگاه بیرون شهر '+
      'انتخاب می‌شود.</div>'+closeBtn);
  }
  function drawBoard930(s){
    x.save();
    /* grounded contact shadow, only under the real board */
    x.fillStyle='rgba(20,26,12,.28)';
    x.beginPath();x.ellipse(s.x+5,s.y+5,s.rx,s.ry,0,0,7);x.fill();
    /* two timber posts */
    x.strokeStyle='#5d351d';x.lineWidth=8;x.lineCap='round';
    x.beginPath();
    x.moveTo(s.x-27,s.y);x.lineTo(s.x-27,s.y-86);
    x.moveTo(s.x+27,s.y);x.lineTo(s.x+27,s.y-86);x.stroke();
    /* board body with district-identity accent roof */
    x.fillStyle='#7a4a28';x.fillRect(s.x-42,s.y-104,84,66);
    x.fillStyle='#96683c';x.fillRect(s.x-37,s.y-99,74,56);
    x.fillStyle=s.accent||'#ffd75e';
    x.beginPath();
    x.moveTo(s.x-48,s.y-102);x.lineTo(s.x,s.y-124);
    x.lineTo(s.x+48,s.y-102);x.closePath();x.fill();
    /* pinned paper notices, readable shapes not text soup */
    const papers=[[-30,-94],[-4,-96],[20,-92],[-18,-70],[10,-68]];
    papers.forEach((p,i)=>{
      x.save();x.translate(s.x+p[0]+9,s.y+p[1]+11);
      x.rotate((i%2?1:-1)*.06);
      x.fillStyle=i%2?'#fff3cf':'#ffffff';
      x.fillRect(-9,-11,18,22);
      x.strokeStyle='rgba(90,60,30,.55)';x.lineWidth=1.4;
      for(let r=0;r<3;r++){
        x.beginPath();x.moveTo(-6,-5+r*6);
        x.lineTo(6,-5+r*6);x.stroke();
      }
      x.fillStyle=s.accent||'#ffd75e';
      x.beginPath();x.arc(0,-10,2.6,0,7);x.fill();
      x.restore();
    });
    x.restore();
    if(dist(hero.x,hero.y,s.x,s.y)<430&&
       typeof label==='function')
      label(s.x,s.y-140,
        (near&&near.type==='outsideHallNotice930'&&
         near.district===s.district&&near.quarter===s.quarter?
         '✋ ':'')+'📌 تابلوی اعلان تالار','#ffe9c4',17,true);
  }
  const prevDepth930=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth930?prevDepth930():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      const s=board930(a.district,a.quarter);
      out.push({y:s.y,x:s.x,piece:true,
        f:()=>drawBoard930(s)});
    }
    return out;
  };
  const prevSolid930=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid930(px,py,d,qq))return true;
    }
    return prevSolid930(px,py);
  };
  const prevNear930=findNear;
  findNear=function(){
    const prev=prevNear930();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&/^outsideHall(Enter919|Neighbour921|Gathering92[2-8])$/
       .test(prev.type))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const s=board930(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,s.x,s.y);
      if(dd<bd){bd=dd;best=s}
    }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallNotice930',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+56,
      label:'✋ خواندن تابلوی اعلان تالار'};
  };
  const prevInteract930=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallNotice930'&&
       scene==='outside'){
      hero.actionT=.45;
      panel930(near.district,near.quarter);return;
    }
    return prevInteract930();
  };
  window.__outsideHallNotice930={
    districts:10,quartersPerDistrict:5,halls:50,
    noticeBoardsPerHall:1,noticeBoards:50,
    dailySchedule:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    pathsAroundBoardOpen:true,nearOnlyDraw:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,board:board930,
    solid:solid930,panel:panel930};
})();
