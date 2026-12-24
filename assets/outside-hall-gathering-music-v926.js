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
/* v926 outside-city quarter hall gatherings become living music
   circles exactly like inhabited city/settlement building fronts:
   every one of the 50 hall gathering circles now has one named
   musician on its north-east edge, swaying as they play beside a
   district-identity instrument stand, opposite the north host.
   The musician talks on the EXISTING interact button and carries
   the Tehran-day song/story plus real quarter truth; viewing
   spends and changes nothing. Separate depth entities,
   drawn-footprint collision only, entrance corridor and paths
   around the stand open, near-hall draw only (FPS). No extra
   HUD/menu button, no new state/SQL, rich-city v291 NOT applied,
   Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES926=['آوا','بردیا','پریسا','تیمور','رادین',
    'سارا','شایان','فرنوش','کامران','لیلا','مهسا','نیما',
    'امیر','پگاه','رستا','سپهر','فرزانه','گلناز','هلیا','یزدان'];
  const ROLES926=['نوازنده گردهمایی','خواننده قصه محله',
    'نوازنده ساز هویتی منطقه','سراینده خانه‌های تازه',
    'آوازخوان قلب محله'];
  const SONGS926=[
    'امروز آواز گردهمایی، خوشامد همسایه‌های تازه است.',
    'امروز آواز گردهمایی، قصه خانه‌های محله است.',
    'امروز آواز گردهمایی، راه ساخت خانه و مصالح است.',
    'امروز آواز گردهمایی، باغ و چراغ‌های محله است.',
    'امروز آواز گردهمایی، خبر خیابان‌ها و قلب محله است.'];
  function musician926(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return{name:NAMES926[(i+14)%NAMES926.length],
      role:ROLES926[(i+3)%ROLES926.length],
      district:d,quarter:q,x:a.ring.x+104,y:a.baseY+78};
  }
  function stand926(d,q){
    const a=halls.hall(d,q);
    return{x:a.ring.x+140,y:a.baseY+88,rx:19,ry:11,
      district:d,quarter:q,accent:a.accent,
      seed:d*7919+q*673};
  }
  function solid926(px,py,d,q){
    const m=musician926(d,q);
    if(dist(px,py,m.x,m.y)<30)return true;
    const s=stand926(d,q);
    const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
    return dx*dx+dy*dy<1;
  }
  function panel926(d,q){
    const a=halls.hall(d,q),m=musician926(d,q);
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
    const song=SONGS926[(day+d*2+q)%SONGS926.length];
    openPanel('<h2>🎵 '+m.name+' — '+m.role+'</h2>'+
      '<div class="sub">«'+song+'»</div>'+IT+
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
      '<br>میزبان شمالی روبه‌روی من است و همسایه‌ها دور '+
      'حلقه نشسته‌اند؛ داخل تالار ثبت قطعه‌ها، راهنمای '+
      'ساخت خانه و تابلوی همسایه‌ها هست و قلب و ورودی '+
      'محله و خیابان‌هایش همین دوروبرند.</div>'+
      closeBtn);
  }
  function drawStand926(s){
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt('lantern',s.x,s.y,88,s.seed||926); /* v945 real city lantern, simple stand deleted */
  }
  function drawMusician926(m){
    const row=((m.district*11+m.quarter+7)%10),base=row*19;
    const phase=(typeof T!=='undefined'?T:0)*.9+
      m.district*.37+m.quarter*.61;
    const sway=Math.sin(phase*Math.PI*2);
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,m.x,m.y,126,-1,1,
        .012*sway,{cols:19,cell:160,phase,
          moving:false,sway});
    /* v945 floating notes deleted: less clutter */
    if(dist(hero.x,hero.y,m.x,m.y)<320&&
       typeof label==='function')
      label(m.x,m.y-124,
        (near&&near.type==='outsideHallGathering926'&&
         near.district===m.district&&near.quarter===m.quarter?
         '✋ ':'')+m.name+' — '+m.role,'#ffe9c4',17,true);
  }
  const prevDepth926=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth926?prevDepth926():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      const s=stand926(a.district,a.quarter);
      out.push({y:s.y,x:s.x,piece:true,
        f:()=>drawStand926(s)});
      const m=musician926(a.district,a.quarter);
      out.push({y:m.y,x:m.x,piece:true,
        f:()=>drawMusician926(m)});
    }
    return out;
  };
  const prevSolid926=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid926(px,py,d,qq))return true;
    }
    return prevSolid926(px,py);
  };
  const prevNear926=findNear;
  findNear=function(){
    const prev=prevNear926();
    if(scene!=='outside'||entranceAnim)return prev;
    /* entrance and earlier gathering neighbours win */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'||
       prev.type==='outsideHallGathering922'||
       prev.type==='outsideHallGathering923'||
       prev.type==='outsideHallGathering924'||
       prev.type==='outsideHallGathering925'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const m=musician926(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,m.x,m.y);
      if(dd<bd){bd=dd;best=m}
    }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering926',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract926=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering926'&&
       scene==='outside'){
      hero.actionT=.45;
      panel926(near.district,near.quarter);return;
    }
    return prevInteract926();
  };
  window.__outsideHallGathering926={
    districts:10,quartersPerDistrict:5,halls:50,
    musiciansPerHall:1,musicians:50,
    instrumentStandsPerHall:1,instrumentStands:50,
    gatheringTalk:true,animatedSway:true,musicNotes:true,
    depthEntities:true,footprintCollision:true,
    entranceCorridorOpen:true,pathsAroundStandOpen:true,
    nearOnlyDraw:true,extraButton:false,newSql:false,
    richCityV291Applied:false,musician:musician926,
    stand:stand926,solid:solid926,panel:panel926};
})();
