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
/* v932 every one of the 50 outside-city quarter halls gains a
   living named hall cat, exactly like inhabited Ash City and
   settlement buildings: it strolls the open centre of the hall,
   pauses and turns naturally, sleeps beside its district-identity
   cushion and food bowl, is a separate depth entity with drawn
   body/footprint collision only, and talks through the EXISTING
   interact button. Its panel carries the Tehran-day hall mood
   plus real quarter truth; viewing spends and changes nothing.
   Keeper, guest, resident, stations and the exit corridor keep
   their places and priority when nearer. No extra HUD/menu
   button, no new state/SQL, rich-city v291 NOT applied, Eron
   resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES932=['نارنجی','دودی','برفی','زیتون','کهربا',
    'ماهک','فلفل','حنا','نقره‌ای','شبنم','خاکستر','بلوط',
    'یاقوت','پنبه','دارچین','فیروزه','سایه','عسل','مروارید','آتشک'];
  const MOODS932=[
    'امروز کنار چاه تالار آفتاب می‌گیرد و به همسایه‌ها سلام می‌کند.',
    'امروز روی فرش تالار چرت می‌زند و با صدای نوازنده بیدار می‌شود.',
    'امروز دور میز گردهمایی می‌چرخد و قصه‌گو را تماشا می‌کند.',
    'امروز کنار تابلوی اعلان می‌نشیند و رفت‌وآمد محله را می‌پاید.',
    'امروز بعد از بازی با برگ‌های حیاط، کنار ظرف غذایش استراحت می‌کند.'];
  function cat932(d,q){
    const i=(d-1)*5+(q-1),a=halls.hall(d,q);
    return{name:NAMES932[i%NAMES932.length],district:d,quarter:q,
      accent:a.accent,seed:i*7919+104729,
      cushion:{x:455,y:1048,rx:38,ry:16},
      bowl:{x:825,y:1048,rx:24,ry:10}};
  }
  function catPos932(d,q){
    const t=typeof T!=='undefined'?T:0;
    const cyc=(t*.055+(d*7+q)*.137)%1;
    const travel=cyc<.38?ease(cyc/.38):
      cyc<.56?1:cyc<.9?1-ease((cyc-.56)/.34):0;
    const walking=cyc<.38||(cyc>=.56&&cyc<.9);
    return{x:500+travel*300,y:1048+Math.sin(t*.8+d+q)*5,
      dir:cyc<.56?1:-1,walking,travel,
      phase:travel*300/54};
  }
  function inHall932(){
    return scene==='in'&&curB&&curB.outsideHall919;
  }
  function solid932(px,py,d,q){
    const c=cat932(d,q),p=catPos932(d,q);
    const inEllipse=(s)=>{
      const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
      return dx*dx+dy*dy<1;
    };
    return dist(px,py,p.x,p.y)<24||
      inEllipse(c.cushion)||inEllipse(c.bowl);
  }
  function panel932(d,q){
    const c=cat932(d,q),a=halls.hall(d,q);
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
    const mood=MOODS932[(day+d*2+q)%MOODS932.length];
    openPanel('<h2>🐱 '+c.name+' — گربهٔ '+a.name+'</h2>'+
      '<div class="sub">«میو!» '+mood+'</div>'+IT+
      '🏛️ '+a.name+' — منطقه خانه '+fa(d)+'، '+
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
      '<br>جای خواب و ظرف غذای '+c.name+
      ' وسط تالار است؛ نگهبان و همسایه‌ها و ایستگاه‌های '+
      'ثبت قطعه و ساخت خانه و تابلوی همسایه‌ها همین‌جا هستند.'+
      '</div>'+closeBtn);
  }
  function drawCat932(d,q){
    const c=cat932(d,q),p=catPos932(d,q);
    const t=typeof T!=='undefined'?T:0;
    /* cushion and bowl are grounded separate entities */
    x.save();
    x.fillStyle='rgba(20,26,12,.24)';
    x.beginPath();x.ellipse(c.cushion.x+4,c.cushion.y+5,
      c.cushion.rx+5,c.cushion.ry+3,0,0,7);x.fill();
    x.fillStyle=c.accent||'#ffd75e';
    x.beginPath();x.ellipse(c.cushion.x,c.cushion.y,
      c.cushion.rx,c.cushion.ry,0,0,7);x.fill();
    x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=3;
    x.beginPath();x.ellipse(c.cushion.x,c.cushion.y-2,
      c.cushion.rx-11,c.cushion.ry-6,0,0,7);x.stroke();
    x.fillStyle='#7a4a28';
    x.beginPath();x.ellipse(c.bowl.x,c.bowl.y,
      c.bowl.rx,c.bowl.ry+5,0,0,7);x.fill();
    x.fillStyle='#f2c879';
    x.beginPath();x.ellipse(c.bowl.x,c.bowl.y-4,
      c.bowl.rx-6,c.bowl.ry-3,0,0,7);x.fill();
    x.restore();
    if(typeof drawFrame==='function'&&
       typeof npcAnim!=='undefined'){
      const frame=p.walking?
        43+(Math.floor(p.phase*2)%2):44;
      drawFrame(npcAnim,frame,p.x,p.y,88,p.dir,1, /* v933 cat body readable */
        p.walking?Math.max(0,Math.sin(p.phase*Math.PI))*1.6:
          Math.sin(t*1.1+c.seed)*.45,
        p.walking?.018*p.dir:0,
        {sway:p.walking?Math.sin(p.phase*Math.PI)*1.1*p.dir:0});
    }
    if(dist(hero.x,hero.y,p.x,p.y)<430&&
       typeof label==='function')
      label(p.x,p.y-84,
        (near&&near.type==='outsideHallCat932'?'✋ ':'')+
        '🐱 '+c.name+' — گربهٔ تالار','#ffd75e',17,true);
  }
  window.__outsideHallInteriorEnts919=
    window.__outsideHallInteriorEnts919||[];
  window.__outsideHallInteriorEnts919.push((d,q)=>[{
    y:catPos932(d,q).y,f:()=>drawCat932(d,q)}]);
  const prevSolid932=solidAt;
  solidAt=function(px,py){
    if(inHall932()&&solid932(px,py,curB.district,curB.quarter))
      return true;
    return prevSolid932(px,py);
  };
  const prevNear932=findNear;
  findNear=function(){
    const prev=prevNear932();
    if(!inHall932()||entranceAnim||hero.y>1640)return prev;
    const d=curB.district,q=curB.quarter,p=catPos932(d,q);
    const dd=dist(hero.x,hero.y,p.x,p.y);
    if(dd>=215)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=dd)return prev;
    return{type:'outsideHallCat932',district:d,quarter:q,
      tx:p.x,ty:p.y+48,
      label:'✋ صحبت با '+cat932(d,q).name+' — گربهٔ تالار'};
  };
  const prevInteract932=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallCat932'&&inHall932()){
      hero.actionT=.45;
      panel932(near.district,near.quarter);return;
    }
    return prevInteract932();
  };
  const prevDrawMini932=drawMini;
  drawMini=function(){
    prevDrawMini932();
    if(!inHall932())return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    const p=catPos932(curB.district,curB.quarter);
    const X=14+p.x/1408*272,Y=38+p.y/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.font='900 15px Vazirmatn,Tahoma';m.lineWidth=4;
    m.strokeStyle='rgba(10,8,20,.95)';
    m.fillStyle='#ffd75e';m.beginPath();
    m.arc(X,Y,5,0,7);m.fill();
    m.strokeText('🐱',X,Y-10);m.fillText('🐱',X,Y-10);
    m.restore();
  };
  window.__outsideHallCat932={
    districts:10,quartersPerDistrict:5,halls:50,
    catsPerHall:1,cats:50,cushions:50,bowls:50,
    livingCat:true,depthEntities:true,
    footprintCollision:true,exitCorridorOpen:true,
    minimap:true,extraButton:false,newSql:false,
    richCityV291Applied:false,cat:cat932,
    catPos:catPos932,solid:solid932,panel:panel932};
})();
