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
/* v920 outside-city quarter halls become living public rooms,
   exactly like Ash City and the 3 settlements: every one of
   the 50 halls now has three physical service stations inside
   (plot registry, house-building guide, neighbours' board),
   each a separate depth entity in the district identity with
   drawn-footprint collision and its own panel on the EXISTING
   interact button, plus a second named resident who strolls
   the hall and talks. Station panels carry real quarter truth:
   occupancy/houses/empty, nearest empty plot, own plot, the
   five-stage house flow and directions -- viewing spends and
   changes nothing. Exit corridor, keeper/guest talk and the
   v919 interior stay untouched; no extra HUD/menu button, no
   new state/SQL, rich-city v291 NOT applied, Eron resources
   untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const STATIONS920=[
    {id:'registry',icon:'📜',name:'ثبت قطعه‌های محله',x:245,y:1335},
    {id:'builder',icon:'🏗️',name:'راهنمای ساخت خانه',x:1163,y:1335},
    {id:'board',icon:'📌',name:'تابلوی همسایه‌ها',x:704,y:1455}];
  /* district identity prop per station, drawn from the same
     detailed env atlas as city/settlements/outside */
  const PROPS920=[
    ['log','lantern','flower'],['flower','lantern','bush'],
    ['stone','barrel','lantern'],['stump','lantern','stone'],
    ['fence','barrel','flower'],['barrel','lantern','log'],
    ['log','stone','lantern'],['stone','lantern','bench'],
    ['flower','lantern','stone'],['lantern','bench','flower']];
  const RESIDENTS920=['رها','کیان','مهر','سارا','آریا','نیلوفر',
    'پارسا','ترانه','بهار','سام','دریا','فرهاد','یاسمن',
    'امیدرضا','شیرین','کوروش','لیلا','رستم','آناهیتا','بهمن'];
  const ROLES920=['همسایه قدیمی محله','باغبان حیاط‌های محله',
    'نجار کمکی محله','خبررسان همسایه‌ها','نگهبان چراغ‌های محله'];
  function stations920(d,q){
    return STATIONS920.map((s,i)=>({...s,district:d,quarter:q,
      prop:PROPS920[d-1][(i+q-1)%3],
      seed:d*3001+q*307+i*31,r:36}));
  }
  function resident920(d,q){
    const i=(d-1)*5+(q-1);
    return{name:RESIDENTS920[(i+7)%RESIDENTS920.length],
      role:ROLES920[i%ROLES920.length],district:d,quarter:q};
  }
  function residentPos920(d,q){
    const cyc=(T*.07+(d*3+q)*.23)%1;
    const travel=cyc<.42?ease(cyc/.42):
      cyc<.58?1:1-ease((cyc-.58)/.42);
    return{x:980+(travel-.5)*180,y:1180,dir:cyc<.5?1:-1,
      walking:cyc<.42||cyc>=.58,travel};
  }
  function inHall920(){
    return scene==='in'&&curB&&curB.outsideHall919;
  }
  function solid920(px,py,d,q){
    for(const s of stations920(d,q))
      if(dist(px,py,s.x,s.y)<s.r)return true;
    const r=residentPos920(d,q);
    return dist(px,py,r.x,r.y)<32;
  }
  function quarterTruth920(d,q){
    const lo=(q-1)*20+1,hi=q*20;
    const plots=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occupied=plots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null;
    for(let p=lo;p<=hi;p++)
      if(!occupied.some(v=>v.plot===p)){nearest=p;break}
    const mine=typeof myPlot==='function'?myPlot():null;
    return{lo,hi,occupied:occupied.length,houses,
      empty:emptyQuarterPlots959(d,q).length,nearest,mine};
  }
  function stationPanel920(d,q,id){
    const a=halls.hall(d,q),t=quarterTruth920(d,q);
    const s=STATIONS920.find(v=>v.id===id);
    const district=typeof DISTRICTS!=='undefined'?
      DISTRICTS[d-1][0]:'منطقه خانه '+fa(d);
    let body='';
    if(id==='registry')
      body='قطعه‌های این محله: <b>'+fa(t.lo)+' تا '+fa(t.hi)+
        '</b> — گرفته‌شده: <b>'+fa(t.occupied)+' از '+fa(quarterPlots959(d,q).length)+'</b>'+
        ' — خانه ساخته‌شده: <b>'+fa(t.houses)+'</b> — خالی: <b>'+
        fa(t.empty)+'</b>'+
        (t.nearest?'<br>نزدیک‌ترین قطعه خالی همین محله: <b>قطعه '+
          fa(t.nearest)+'</b>':'<br>همه قطعه‌های این محله گرفته شده‌اند.')+
        (t.mine?'<br>قطعه تو: <b>'+DISTRICTS[t.mine.district-1][0]+
          ' — قطعه '+fa(t.mine.plot)+'</b>':
          '<br>هنوز قطعه‌ای نداری؛ قطعه خالی را روی خودش بخر.');
    else if(id==='builder')
      body='روند ساخت خانه در این محله مثل همه بیرون شهر است:'+
        '<br>۱) قطعه خالی را روی خودش بخر.'+
        '<br>۲) پیش دارا نجار و مهرا معمار در کارگاه کنار دروازه '+
        'برگشت، یکی از ۲۰ ساختمان را انتخاب کن.'+
        '<br>۳) مواد هر پنج مرحله را جدا جدا به قطعه‌ات ببر: '+
        'پی و زمین، اسکلت، دیوار و پنجره، سقف و ورودی، '+
        'نما و حیاط و تزئین.'+
        '<br>۴) هر مرحله روی خود قطعه ساخته می‌شود و خانه '+
        'مرحله‌به‌مرحله بالا می‌رود، نه عکس آماده.';
    else
      body='خدمت این تالار: <b>'+a.service+'</b>'+
        '<br>نگهبان تالار و همسایه‌ها همین‌جا هستند؛ '+
        'برای خدمت محله با نگهبان حرف بزن.'+
        '<br>قلب محله، ورودی محله و خیابان‌هایش بیرون همین '+
        'ساختمان‌اند و میدان مرکزی و بازارچه و کارگاه و '+
        'دروازه برگشت از خیابان اصلی بیرون شهر پیدا می‌شوند.'+
        '<br>خانه‌های ساخته‌شده این محله: <b>'+fa(t.houses)+
        '</b> از '+fa(quarterPlots959(d,q).length)+' زمین فعال محله.';
    openPanel('<h2>'+s.icon+' '+s.name+' — '+a.name+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' — '+district+
      ' — محله '+fa(q)+' از ۵</div>'+IT+body+'</div>'+closeBtn);
  }
  function residentPanel920(d,q){
    const r=resident920(d,q),a=halls.hall(d,q),t=quarterTruth920(d,q);
    openPanel('<h2>🧑 '+r.name+' — '+r.role+'</h2>'+
      '<div class="sub">«در '+a.name+' زندگی می‌کنم؛ خدمت '+
      'محله ما '+a.service+' است. تا امروز '+fa(t.houses)+
      ' خانه در محله‌مان ساخته شده و '+fa(t.empty)+
      ' قطعه هنوز خالی است؛ همسایه تازه همیشه خوش‌آمد است.»</div>'+
      IT+'🏛️ '+a.name+' — محله '+fa(q)+' از ۵، قطعه‌های '+
      fa(t.lo)+' تا '+fa(t.hi)+'</div>'+closeBtn);
  }
  const prevSolid920=solidAt;
  solidAt=function(px,py){
    if(inHall920()&&solid920(px,py,curB.district,curB.quarter))
      return true;
    return prevSolid920(px,py);
  };
  const prevNear920=findNear;
  findNear=function(){
    const prev=prevNear920();
    if(!inHall920()||entranceAnim||hero.y>1640)return prev;
    const d=curB.district,q=curB.quarter;
    let best=null,bd=1e18;
    for(const s of stations920(d,q)){
      const dd=dist(hero.x,hero.y,s.x,s.y);
      if(dd<bd){bd=dd;best={type:'outsideHallStation920',
        station:s.id,district:d,quarter:q,
        tx:s.x,ty:s.y+58,label:'✋ '+s.icon+' '+s.name}};
    }
    const rp=residentPos920(d,q),rd=dist(hero.x,hero.y,rp.x,rp.y);
    if(rd<bd){bd=rd;best={type:'outsideHallResident920',
      district:d,quarter:q,tx:rp.x,ty:rp.y+56,
      label:'✋ صحبت با '+resident920(d,q).name}}
    if(!best||bd>=215)return prev;
    if(prev&&!prev.far&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return best;
  };
  const prevInteract920=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallStation920'&&inHall920()){
      hero.actionT=.45;
      stationPanel920(near.district,near.quarter,near.station);
      return;
    }
    if(near&&near.type==='outsideHallResident920'&&inHall920()){
      hero.actionT=.45;
      residentPanel920(near.district,near.quarter);
      return;
    }
    return prevInteract920();
  };
  function drawStation920(s){
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt(s.prop,s.x,s.y,104,s.seed);
    if(dist(hero.x,hero.y,s.x,s.y)<430&&typeof label==='function')
      label(s.x,s.y-104,s.icon+' '+s.name,'#ffe9a8',18,true);
  }
  function drawResident920(d,q){
    const rp=residentPos920(d,q),r=resident920(d,q);
    const row=((d*2+q)%10),base=row*19;
    const phase=rp.travel*180/170;
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,
        rp.walking?base+3+(Math.floor(phase*8)%8):base,
        rp.x,rp.y,136,rp.dir,1,0,rp.walking?.012*rp.dir:0,
        {cols:19,cell:160,phase,moving:rp.walking,
         sway:rp.walking?Math.sin(phase*Math.PI*2)*rp.dir:0});
    if(dist(hero.x,hero.y,rp.x,rp.y)<430&&typeof label==='function')
      label(rp.x,rp.y-150,
        (near&&near.type==='outsideHallResident920'?'✋ ':'')+
        r.name+' — '+r.role,'#e6d7ff',17,true);
  }
  /* v921: stations/resident join the v919 sorted interior
     entity list (keeper/guest/hero/furniture), never painted
     under the room plate or over the hero out of depth */
  window.__outsideHallInteriorEnts919=
    window.__outsideHallInteriorEnts919||[];
  window.__outsideHallInteriorEnts919.push((d,q)=>{
    const ents=stations920(d,q).map(s=>({y:s.y,
      f:()=>drawStation920(s)}));
    ents.push({y:residentPos920(d,q).y,
      f:()=>drawResident920(d,q)});
    return ents;
  });
  const prevDrawMini920=drawMini;
  drawMini=function(){
    prevDrawMini920();
    if(!inHall920())return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    const X=v=>14+v/1408*272,Y=v=>38+v/1760*184;
    m.save();m.direction='rtl';m.textAlign='center';
    m.font='900 16px Vazirmatn,Tahoma';m.lineWidth=4;
    m.strokeStyle='rgba(10,8,20,.95)';
    for(const s of stations920(curB.district,curB.quarter)){
      m.fillStyle='#ffd75e';m.beginPath();
      m.arc(X(s.x),Y(s.y),5,0,7);m.fill();
      m.strokeText(s.icon,X(s.x),Y(s.y)-10);
      m.fillStyle='#ffe9a8';m.fillText(s.icon,X(s.x),Y(s.y)-10);
    }
    const rp=residentPos920(curB.district,curB.quarter);
    m.fillStyle='#e6d7ff';m.beginPath();
    m.arc(X(rp.x),Y(rp.y),6,0,7);m.fill();
    m.fillStyle='#e6d7ff';m.beginPath();m.arc(X(rp.x),Y(rp.y),6,0,7);m.fill(); /* v933 dot, no minimap overlap */
    m.restore();
  };
  window.__outsideHallLife920={
    districts:10,quartersPerDistrict:5,halls:50,
    stationsPerHall:3,stations:150,secondResident:true,
    residents:50,depthEntities:true,footprintCollision:true,
    stationPanels:true,residentTalk:true,minimap:true,
    exitCorridorOpen:true,extraButton:false,newSql:false,
    richCityV291Applied:false,stationsFor:stations920,
    resident:resident920,residentPos:residentPos920,
    solid:solid920,stationPanel:stationPanel920};
})();
