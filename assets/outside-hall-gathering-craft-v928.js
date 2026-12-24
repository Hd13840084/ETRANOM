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
/* v928 outside-city quarter hall gatherings gain a living craft
   corner exactly like inhabited city/settlement building fronts:
   every one of the 50 hall gathering circles now has one named
   artisan on its south-east edge at a district-identity work mat
   and tool bench, opposite the north host and beside the
   storyteller and musician. The artisan talks on the EXISTING
   interact button and carries the Tehran-day craft plus real
   quarter truth; viewing spends and changes nothing. Separate
   depth entities, drawn-footprint collision only, entrance
   corridor and paths around the work mat open, near-hall draw
   only (FPS). No extra HUD/menu button, no new state/SQL,
   rich-city v291 NOT applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES928=['آرمان','بهار','پویا','تارا','رامین',
    'سحر','شروین','فرناز','کیوان','لیان','مازیار','نسیم',
    'امید','پروین','رستا','سیاوش','فرشته','گلبرگ','هومن','یاسمن'];
  const ROLES928=['صنعتگر گردهمایی','سازنده نمونه‌های محله',
    'استادکار هویتی منطقه','مرمت‌گر خانه‌های محله',
    'آموزگار ساخت‌وساز محله'];
  const CRAFTS928=[
    'امروز در گوشه صنعت، پی و سنگ پایه خانه تازه را نشان می‌دهم.',
    'امروز در گوشه صنعت، اسکلت چوبی و تیرهای سقف را می‌چینم.',
    'امروز در گوشه صنعت، دیوار و پنجره خانه محله را مرمت می‌کنم.',
    'امروز در گوشه صنعت، سقف و ورودی خانه را اندازه می‌گیرم.',
    'امروز در گوشه صنعت، نما و حیاط و چراغ خانه را کامل می‌کنم.'];
  function artisan928(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return{name:NAMES928[(i+9)%NAMES928.length],
      role:ROLES928[(i+2)%ROLES928.length],
      district:d,quarter:q,x:a.ring.x+132,y:a.baseY+222};
  }
  function bench928(d,q){
    const a=halls.hall(d,q);
    return{x:a.ring.x+132,y:a.baseY+234,rx:52,ry:20, /* v933 bench readable */
      district:d,quarter:q,accent:a.accent,
      seed:d*7307+q*811};
  }
  function solid928(px,py,d,q){
    const m=artisan928(d,q);
    if(dist(px,py,m.x,m.y)<30)return true;
    const s=bench928(d,q);
    const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
    return dx*dx+dy*dy<1;
  }
  function panel928(d,q){
    const a=halls.hall(d,q),m=artisan928(d,q);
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
    const craft=CRAFTS928[(day+d*2+q)%CRAFTS928.length];
    openPanel('<h2>🛠️ '+m.name+' — '+m.role+'</h2>'+
      '<div class="sub">«'+craft+'»</div>'+IT+
      '🏛️ گوشه صنعت حلقه گردهمایی '+a.name+
      ' — منطقه خانه '+fa(d)+'، '+DISTRICTS[d-1][0]+
      ' — محله '+fa(q)+' از ۵'+
      '<br>زمین‌های فعال محله: <b>'+quarterPlots959(d,q).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+
      ' از '+fa(quarterPlots959(d,q).length)+'</b> — خانه: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b>':'<br>همه قطعه‌های محله گرفته شده‌اند.')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>ساخت خانه پنج مرحله دارد: پی، اسکلت، دیوار، '+
      'سقف و نما و حیاط؛ نقشه را نزد دارا نجار و مهرا '+
      'معمار در کارگاه بیرون شهر انتخاب می‌کنی و مصالح هر '+
      'مرحله را به قطعه خودت می‌بری. قصه‌گو در جنوب‌غربی، '+
      'نوازنده در شمال‌شرقی و میزبان و همسایه‌ها دور حلقه‌اند؛ '+
      'داخل تالار ثبت قطعه‌ها، راهنمای ساخت خانه و تابلوی '+
      'همسایه‌ها هست.</div>'+closeBtn);
  }
  function drawBench928(s){
    if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('bench',s.x+14,s.y,92,s.seed||928);
      drawEnvSpriteAt('barrel',s.x-34,s.y+4,62,(s.seed||928)+3);
    } /* v945 real bench/barrel, simple mat deleted */
  }
  function drawArtisan928(m){
    const row=((m.district*5+m.quarter+6)%10),base=row*19;
    const phase=(typeof T!=='undefined'?T:0)*.8+
      m.district*.43+m.quarter*.67;
    const sway=Math.sin(phase*Math.PI*2);
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,m.x,m.y+Math.abs(sway)*3,128,1,1, /* v933 artisan body readable */
        .025*sway,{cols:19,cell:160,phase,
          moving:false,sway});
    /* v945 floating sparkles deleted */
    if(dist(hero.x,hero.y,m.x,m.y)<320&&
       typeof label==='function')
      label(m.x,m.y-124,
        (near&&near.type==='outsideHallGathering928'&&
         near.district===m.district&&near.quarter===m.quarter?
         '✋ ':'')+m.name+' — '+m.role,'#ffe9c4',17,true);
  }
  const prevDepth928=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth928?prevDepth928():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      const s=bench928(a.district,a.quarter);
      out.push({y:s.y,x:s.x,piece:true,
        f:()=>drawBench928(s)});
      const m=artisan928(a.district,a.quarter);
      out.push({y:m.y,x:m.x,piece:true,
        f:()=>drawArtisan928(m)});
    }
    return out;
  };
  const prevSolid928=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid928(px,py,d,qq))return true;
    }
    return prevSolid928(px,py);
  };
  const prevNear928=findNear;
  findNear=function(){
    const prev=prevNear928();
    if(scene!=='outside'||entranceAnim)return prev;
    /* entrance and earlier gathering neighbours win */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'||
       prev.type==='outsideHallGathering922'||
       prev.type==='outsideHallGathering923'||
       prev.type==='outsideHallGathering924'||
       prev.type==='outsideHallGathering925'||
       prev.type==='outsideHallGathering926'||
       prev.type==='outsideHallGathering927'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const m=artisan928(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,m.x,m.y);
      if(dd<bd){bd=dd;best=m}
    }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering928',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract928=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering928'&&
       scene==='outside'){
      hero.actionT=.45;
      panel928(near.district,near.quarter);return;
    }
    return prevInteract928();
  };
  window.__outsideHallGathering928={
    districts:10,quartersPerDistrict:5,halls:50,
    artisansPerHall:1,artisans:50,
    workBenchesPerHall:1,workBenches:50,
    gatheringTalk:true,animatedSway:true,craftSparkles:true,
    depthEntities:true,footprintCollision:true,
    entranceCorridorOpen:true,pathsAroundBenchOpen:true,
    nearOnlyDraw:true,extraButton:false,newSql:false,
    richCityV291Applied:false,artisan:artisan928,
    bench:bench928,solid:solid928,panel:panel928};
})();
