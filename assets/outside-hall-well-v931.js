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
/* v931 outside-city quarter halls gain a physical district-identity
   well opposite the v930 notice board on every one of the 50 hall
   forecourts, exactly like inhabited city/settlement building
   fronts: stone basin with animated living water, timber posts,
   accent roof, rope and bucket, separate depth entity,
   drawn-footprint collision only (basin), entrance corridor and
   paths around the well open, near-hall draw only (FPS). The
   EXISTING interact button opens the Tehran-day water rota plus
   real quarter truth; viewing spends and changes nothing.
   No extra HUD/menu button, no new state/SQL, rich-city v291
   NOT applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const ROTA931=[
    'نوبت صبح آب باغچه‌های جلوی خانه‌هاست.',
    'نوبت نیمروز آب ظرف حیوان‌های همسایه‌هاست.',
    'نوبت عصر شستن پیش‌حیاط تالار و خیابان محله است.',
    'نوبت غروب پر کردن بشکه‌های آب خانه‌هاست.',
    'نوبت شب آرام نگه داشتن چاه و چراغ کنار آن است.'];
  function well931(d,q){
    const a=halls.hall(d,q);
    return{district:d,quarter:q,accent:a.accent,
      x:a.x+a.dir*(a.w/2+126),y:a.baseY+138,rx:56,ry:21, /* v933 well body readable */
      seed:d*1031+q*149};
  }
  function solid931(px,py,d,q){
    const s=well931(d,q);
    const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
    return dx*dx+dy*dy<1;
  }
  function panel931(d,q){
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
    const first=(day+d*2+q)%ROTA931.length;
    const rows=ROTA931.map((_,i)=>
      '• '+ROTA931[(first+i)%ROTA931.length]).join('<br>');
    openPanel('<h2>💧 چاه '+a.name+'</h2>'+
      '<div class="sub">نوبت آب امروز محله، به ترتیب روز تهران:</div>'+IT+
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
      '<br>روبروی چاه تابلوی اعلان تالار و برنامه گردهمایی '+
      'هست؛ داخل تالار ثبت قطعه‌ها، راهنمای ساخت خانه و '+
      'تابلوی همسایه‌ها هست.</div>'+closeBtn);
  }
  function drawWell931(s){
    const t=typeof T!=='undefined'?T:0;
    x.save();
    /* grounded contact shadow, only under the real basin */
    x.fillStyle='rgba(20,26,12,.28)';
    x.beginPath();x.ellipse(s.x+5,s.y+6,s.rx+8,s.ry+4,0,0,7);x.fill();
    /* stone basin body */
    x.fillStyle='#8d8578';
    x.beginPath();x.ellipse(s.x,s.y,s.rx,s.ry+9,0,0,7);x.fill();
    x.fillStyle='#a79c8b';
    x.beginPath();x.ellipse(s.x,s.y-7,s.rx,s.ry+5,0,0,7);x.fill();
    /* living animated water, ripple phase per well */
    const rip=Math.sin(t*2.2+s.seed)*2.2;
    x.fillStyle='#3f9fd8';
    x.beginPath();
    x.ellipse(s.x,s.y-9,s.rx-11+rip*.4,s.ry-3,0,0,7);x.fill();
    x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;
    x.beginPath();
    x.ellipse(s.x,s.y-9,(s.rx-20)+rip,(s.ry-8)+rip*.3,0,0,7);
    x.stroke();
    x.beginPath();
    x.ellipse(s.x,s.y-9,(s.rx-30)-rip,(s.ry-11)-rip*.2,0,0,7);
    x.stroke();
    /* timber posts, crossbar, accent roof */
    x.strokeStyle='#5d351d';x.lineWidth=8;x.lineCap='round';
    x.beginPath();
    x.moveTo(s.x-38,s.y-4);x.lineTo(s.x-38,s.y-104);
    x.moveTo(s.x+38,s.y-4);x.lineTo(s.x+38,s.y-104);
    x.moveTo(s.x-42,s.y-96);x.lineTo(s.x+42,s.y-96);x.stroke();
    x.fillStyle=s.accent||'#ffd75e';
    x.beginPath();
    x.moveTo(s.x-54,s.y-102);x.lineTo(s.x,s.y-130);
    x.lineTo(s.x+54,s.y-102);x.closePath();x.fill();
    /* rope and bucket swaying over the water */
    const sway=Math.sin(t*1.4+s.seed)*4;
    x.strokeStyle='#caa46a';x.lineWidth=2.5;
    x.beginPath();x.moveTo(s.x,s.y-96);
    x.lineTo(s.x+sway,s.y-52);x.stroke();
    x.fillStyle='#7a4a28';
    x.beginPath();
    x.moveTo(s.x+sway-11,s.y-52);x.lineTo(s.x+sway+11,s.y-52);
    x.lineTo(s.x+sway+8,s.y-34);x.lineTo(s.x+sway-8,s.y-34);
    x.closePath();x.fill();
    x.fillStyle='#3f9fd8';
    x.beginPath();
    x.ellipse(s.x+sway,s.y-52,11,3.4,0,0,7);x.fill();
    x.restore();
    if(dist(hero.x,hero.y,s.x,s.y)<520&&
       typeof label==='function')
      label(s.x,s.y-146,
        (near&&near.type==='outsideHallWell931'&&
         near.district===s.district&&near.quarter===s.quarter?
         '✋ ':'')+'💧 چاه تالار','#dff3ff',17,true);
  }
  const prevDepth931=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth931?prevDepth931():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      const s=well931(a.district,a.quarter);
      out.push({y:s.y,x:s.x,piece:true,
        f:()=>drawWell931(s)});
    }
    return out;
  };
  const prevSolid931=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid931(px,py,d,qq))return true;
    }
    return prevSolid931(px,py);
  };
  const prevNear931=findNear;
  findNear=function(){
    const prev=prevNear931();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&/^outsideHall(Enter919|Neighbour921|Gathering92[2-8]|Notice930)$/
       .test(prev.type))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const s=well931(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,s.x,s.y);
      if(dd<bd){bd=dd;best=s}
    }
    if(!best||bd>=215)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallWell931',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+62,
      label:'✋ دیدن نوبت آب چاه تالار'};
  };
  const prevInteract931=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallWell931'&&
       scene==='outside'){
      hero.actionT=.45;
      panel931(near.district,near.quarter);return;
    }
    return prevInteract931();
  };
  window.__outsideHallWell931={
    districts:10,quartersPerDistrict:5,halls:50,
    wellsPerHall:1,wells:50,
    dailyWaterRota:true,animatedWater:true,
    depthEntities:true,footprintCollision:true,
    entranceCorridorOpen:true,pathsAroundWellOpen:true,
    nearOnlyDraw:true,extraButton:false,newSql:false,
    richCityV291Applied:false,well:well931,
    solid:solid931,panel:panel931};
})();
