/* v927 outside-city quarter hall gatherings become living story
   circles exactly like inhabited city/settlement building fronts:
   every one of the 50 hall gathering circles now has one named
   storyteller seated on its south-west edge on a district-identity
   story rug beside an open storybook stand, opposite the musician.
   The storyteller talks on the EXISTING interact button and carries
   the Tehran-day tale plus real quarter truth; viewing spends and
   changes nothing. Separate depth entities, drawn-footprint
   collision only, entrance corridor and paths around the rug open,
   near-hall draw only (FPS). No extra HUD/menu button, no new
   state/SQL, rich-city v291 NOT applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES927=['دریا','کیان','مهرنوش','آرش','نیلوفر',
    'سامان','ترانه','پارسا','شیدا','رها','بابک','مریم',
    'حامد','نگار','سهراب','آیدا','فرهاد','لادن','مهدی','ثریا'];
  const ROLES927=['قصه‌گوی گردهمایی','راوی تاریخ محله',
    'قصه‌گوی خانه‌های تازه','روایتگر قلب محله',
    'حکایت‌گوی خیابان‌های محله'];
  const TALES927=[
    'امروز حکایت گردهمایی، نخستین خانه‌ای است که در محله بالا رفت.',
    'امروز حکایت گردهمایی، همسایه‌هایی است که چراغ حلقه را روشن کردند.',
    'امروز حکایت گردهمایی، راهی است که از دروازه تا قلب محله کشیده شد.',
    'امروز حکایت گردهمایی، باغی است که هر فصل رنگ تازه می‌گیرد.',
    'امروز حکایت گردهمایی، نوازنده و میزبان و همسایه‌های دور حلقه است.'];
  function storyteller927(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return{name:NAMES927[(i+14)%NAMES927.length],
      role:ROLES927[(i+1)%ROLES927.length],
      district:d,quarter:q,x:a.ring.x-112,y:a.baseY+222};
  }
  function rug927(d,q){
    const a=halls.hall(d,q);
    return{x:a.ring.x-112,y:a.baseY+232,rx:46,ry:18,
      district:d,quarter:q,accent:a.accent,
      seed:d*6101+q*719};
  }
  function solid927(px,py,d,q){
    const m=storyteller927(d,q);
    if(dist(px,py,m.x,m.y)<30)return true;
    const s=rug927(d,q);
    const dx=(px-s.x)/s.rx,dy=(py-s.y)/s.ry;
    return dx*dx+dy*dy<1;
  }
  function panel927(d,q){
    const a=halls.hall(d,q),m=storyteller927(d,q);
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
    const tale=TALES927[(day+d+q*2)%TALES927.length];
    openPanel('<h2>📖 '+m.name+' — '+m.role+'</h2>'+
      '<div class="sub">«'+tale+'»</div>'+IT+
      '🏛️ حلقه گردهمایی '+a.name+' — منطقه خانه '+fa(d)+'، '+
      DISTRICTS[d-1][0]+' — محله '+fa(q)+' از ۵'+
      '<br>قطعه‌های محله: <b>'+fa(lo)+' تا '+fa(hi)+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+
      ' از ۲۰</b> — خانه: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(20-occupied.length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b>':'<br>همه قطعه‌های محله گرفته شده‌اند.')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>نوازنده روبه‌روی من در شمال‌شرقی حلقه می‌نوازد و '+
      'میزبان و همسایه‌ها دور حلقه‌اند؛ داخل تالار ثبت '+
      'قطعه‌ها، راهنمای ساخت خانه و تابلوی همسایه‌ها هست '+
      'و قلب و ورودی محله و خیابان‌هایش همین دوروبرند.</div>'+
      closeBtn);
  }
  function drawRug927(s){
    x.save();
    x.fillStyle=s.accent||'#ffd75e';x.globalAlpha=.88;
    x.beginPath();x.ellipse(s.x,s.y,s.rx,s.ry,0,0,7);x.fill();
    x.globalAlpha=1;x.strokeStyle='rgba(255,255,255,.8)';
    x.lineWidth=3;x.beginPath();
    x.ellipse(s.x,s.y,s.rx-9,s.ry-5,0,0,7);x.stroke();
    x.strokeStyle='#6b4326';x.lineWidth=4;x.lineCap='round';
    x.beginPath();x.moveTo(s.x-38,s.y+4);x.lineTo(s.x-32,s.y-18);
    x.moveTo(s.x-24,s.y+4);x.lineTo(s.x-30,s.y-18);x.stroke();
    x.fillStyle='#fff4d6';x.beginPath();
    x.moveTo(s.x-46,s.y-18);x.quadraticCurveTo(s.x-32,s.y-27,s.x-31,s.y-18);
    x.quadraticCurveTo(s.x-30,s.y-27,s.x-16,s.y-18);
    x.lineTo(s.x-16,s.y-6);x.quadraticCurveTo(s.x-31,s.y-13,s.x-46,s.y-6);
    x.closePath();x.fill();
    x.strokeStyle='rgba(107,67,38,.75)';x.lineWidth=2;
    x.beginPath();x.moveTo(s.x-31,s.y-18);x.lineTo(s.x-31,s.y-8);x.stroke();
    x.restore();
  }
  function drawStoryteller927(m){
    const row=((m.district*7+m.quarter+3)%10),base=row*19;
    const phase=(typeof T!=='undefined'?T:0)*.55+
      m.district*.37+m.quarter*.61;
    const sway=Math.sin(phase*Math.PI*2);
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,m.x,m.y+Math.abs(sway)*3,112,1,1,
        .02*sway,{cols:19,cell:160,phase,
          moving:false,sway});
    if(dist(hero.x,hero.y,m.x,m.y)<520){
      x.save();x.fillStyle='#ffe9a8';
      x.font='700 24px Vazirmatn,Tahoma,sans-serif';
      x.textAlign='center';
      for(let k=0;k<3;k++){
        const rise=((phase*.35+k/3)%1);
        x.globalAlpha=.85-rise*.65;
        x.fillText(k%2?'✦':'•',
          m.x-20+k*20+Math.sin(phase*3+k)*5,
          m.y-100-rise*36);
      }
      x.restore();
    }
    if(dist(hero.x,hero.y,m.x,m.y)<430&&
       typeof label==='function')
      label(m.x,m.y-132,
        (near&&near.type==='outsideHallGathering927'&&
         near.district===m.district&&near.quarter===m.quarter?
         '✋ ':'')+m.name+' — '+m.role,'#ffe9c4',17,true);
  }
  const prevDepth927=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth927?prevDepth927():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      const s=rug927(a.district,a.quarter);
      out.push({y:s.y,x:s.x,piece:true,
        f:()=>drawRug927(s)});
      const m=storyteller927(a.district,a.quarter);
      out.push({y:m.y,x:m.x,piece:true,
        f:()=>drawStoryteller927(m)});
    }
    return out;
  };
  const prevSolid927=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid927(px,py,d,qq))return true;
    }
    return prevSolid927(px,py);
  };
  const prevNear927=findNear;
  findNear=function(){
    const prev=prevNear927();
    if(scene!=='outside'||entranceAnim)return prev;
    /* entrance and earlier gathering neighbours win */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'||
       prev.type==='outsideHallGathering922'||
       prev.type==='outsideHallGathering923'||
       prev.type==='outsideHallGathering924'||
       prev.type==='outsideHallGathering925'||
       prev.type==='outsideHallGathering926'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const m=storyteller927(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,m.x,m.y);
      if(dd<bd){bd=dd;best=m}
    }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering927',
      district:best.district,quarter:best.quarter,
      tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract927=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering927'&&
       scene==='outside'){
      hero.actionT=.45;
      panel927(near.district,near.quarter);return;
    }
    return prevInteract927();
  };
  window.__outsideHallGathering927={
    districts:10,quartersPerDistrict:5,halls:50,
    storytellersPerHall:1,storytellers:50,
    storyRugsPerHall:1,storyRugs:50,
    gatheringTalk:true,animatedSway:true,storySparkles:true,
    depthEntities:true,footprintCollision:true,
    entranceCorridorOpen:true,pathsAroundRugOpen:true,
    nearOnlyDraw:true,extraButton:false,newSql:false,
    richCityV291Applied:false,storyteller:storyteller927,
    rug:rug927,solid:solid927,panel:panel927};
})();
