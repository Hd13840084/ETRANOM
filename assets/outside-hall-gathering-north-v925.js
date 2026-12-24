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
/* v925 outside-city quarter hall gathering circles gain their north side,
   completing the inhabited forecourt exactly like city/settlement
   building fronts: every one of the 50 hall gathering circles now
   has one named gathering host standing on its north edge between
   two district-identity lanterns. The host talks on the EXISTING
   interact button and carries the Tehran-day gathering theme plus
   real quarter truth; viewing spends and changes nothing. Separate
   depth entities, drawn-footprint collision only, entrance corridor
   and paths around the lanterns open, near-hall draw only (FPS).
   No extra HUD/menu button, no new state/SQL, rich-city v291 NOT
   applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES925=['آرش','بهار','پارسا','تارا','رها',
    'سام','شیدا','فرهاد','کیان','لاله','مهر','نیلوفر',
    'امید','پری','رامین','سحر','فرشاد','گلرخ','هومن','یاسمن'];
  const ROLES925=['میزبان شمالی گردهمایی','خواننده خبر محله',
    'راهنمای همسایه‌های تازه','نگهبان چراغ‌های تالار',
    'آغازگر قصه گردهمایی'];
  const THEMES925=[
    'امروز گردهمایی از آشنایی همسایه‌های تازه آغاز می‌شود.',
    'امروز گردهمایی، قصه خانه‌های محله است.',
    'امروز گردهمایی، راهنمای ساخت خانه و مصالح است.',
    'امروز گردهمایی، باغ و چراغ‌های محله است.',
    'امروز گردهمایی، خبر خیابان‌ها و قلب محله است.'];
  function host925(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return{name:NAMES925[(i+9)%NAMES925.length],
      role:ROLES925[(i+2)%ROLES925.length],
      district:d,quarter:q,x:a.ring.x-116,y:a.baseY+78};
  }
  function lanterns925(d,q){
    const a=halls.hall(d,q);
    return[-176,176].map((dx,k)=>({x:a.ring.x+dx,
      y:a.baseY+78,rx:24,ry:13,district:d,quarter:q,
      side:k,accent:a.accent,seed:d*7331+q*719+k*41}));
  }
  function solid925(px,py,d,q){
    const h=host925(d,q);
    if(dist(px,py,h.x,h.y)<30)return true;
    for(const l of lanterns925(d,q)){
      const dx=(px-l.x)/l.rx,dy=(py-l.y)/l.ry;
      if(dx*dx+dy*dy<1)return true;
    }
    return false;
  }
  function panel925(d,q){
    const a=halls.hall(d,q),h=host925(d,q);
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
    const theme=THEMES925[(day+d+q)%THEMES925.length];
    openPanel('<h2>🧑 '+h.name+' — '+h.role+'</h2>'+
      '<div class="sub">«'+theme+'»</div>'+IT+
      '🏛️ حلقه گردهمایی '+a.name+' — منطقه خانه '+fa(d)+'، '+
      DISTRICTS[d-1][0]+' — محله '+fa(q)+' از ۵'+
      '<br>زمین‌های فعال محله: <b>'+quarterPlots959(d,q).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+
      ' از '+fa(quarterPlots959(d,q).length)+'</b> — خانه: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b>':'<br>همه قطعه‌های محله گرفته شده‌اند.')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>داخل تالار: ثبت قطعه‌ها، راهنمای ساخت خانه و '+
      'تابلوی همسایه‌ها؛ قلب و ورودی محله و خیابان‌هایش '+
      'همین دوروبرند و میدان مرکزی و کارگاه و دروازه '+
      'برگشت از خیابان اصلی بیرون شهر پیدا می‌شوند.</div>'+
      closeBtn);
  }
  function drawLantern925(l){
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt('lantern',l.x,l.y,82,l.seed);
    /* v945 accent ellipse overlay deleted */
  }
  function drawHost925(h){
    const row=((h.district*7+h.quarter+5)%10),base=row*19;
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,h.x,h.y,126,1,1,0,
        {cols:19,cell:160,phase:0,moving:false,sway:0});
    if(dist(hero.x,hero.y,h.x,h.y)<320&&
       typeof label==='function')
      label(h.x,h.y-124,
        (near&&near.type==='outsideHallGathering925'&&
         near.district===h.district&&near.quarter===h.quarter?
         '✋ ':'')+h.name+' — '+h.role,'#ffe9c4',17,true);
  }
  const prevDepth925=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth925?prevDepth925():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      for(const l of lanterns925(a.district,a.quarter))
        out.push({y:l.y,x:l.x,piece:true,
          f:()=>drawLantern925(l)});
      const h=host925(a.district,a.quarter);
      out.push({y:h.y,x:h.x,piece:true,
        f:()=>drawHost925(h)});
    }
    return out;
  };
  const prevSolid925=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid925(px,py,d,qq))return true;
    }
    return prevSolid925(px,py);
  };
  const prevNear925=findNear;
  findNear=function(){
    const prev=prevNear925();
    if(scene!=='outside'||entranceAnim)return prev;
    /* entrance and earlier gathering neighbours win */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'||
       prev.type==='outsideHallGathering922'||
       prev.type==='outsideHallGathering923'||
       prev.type==='outsideHallGathering924'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const h=host925(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,h.x,h.y);
      if(dd<bd){bd=dd;best=h}
    }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering925',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract925=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering925'&&
       scene==='outside'){
      hero.actionT=.45;
      panel925(near.district,near.quarter);return;
    }
    return prevInteract925();
  };
  window.__outsideHallGathering925={
    districts:10,quartersPerDistrict:5,halls:50,
    northHostsPerHall:1,northHosts:50,
    lanternsPerHall:2,gatheringLanterns:100,
    gatheringTalk:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    pathsAroundLanternsOpen:true,nearOnlyDraw:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,host:host925,
    lanterns:lanterns925,solid:solid925,panel:panel925};
})();
