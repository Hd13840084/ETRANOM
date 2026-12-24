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
/* v924 outside-city quarter hall gathering circles gain their east side,
   exactly like inhabited city/settlement building fronts:
   every one of the 50 hall gathering circles now also has
   two named neighbours seated on its east side on
   district-identity benches. The east
   neighbours talk on the EXISTING interact button and carry
   the Tehran-day gathering theme plus real quarter truth;
   viewing spends and changes nothing. Separate depth
   entities, drawn-footprint collision only, entrance
   corridor open and paths around the benches open, near-hall
   draw only (FPS). No extra HUD/menu button, no new
   state/SQL, rich-city v291 NOT applied, Eron resources
   untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES924=['آوا','بهزاد','چکامه','دانیال','روناک',
    'سروش','طناز','فرزین','گلناز','حامد','یکتا','پرهام',
    'ثریا','جهان','خورشید','مهتاب','نوید','وصال','هلیا','یاشار'];
  const ROLES924=['میزبان گردهمایی تالار','چای‌ریز همسایه‌ها',
    'نوازنده پیش‌حیاط','قصه‌خوان محله','نگهبان حلقه گردهمایی'];
  const THEMES924=[
    'امروز گردهمایی، آشنایی همسایه‌های تازه است.',
    'امروز گردهمایی، قصه خانه‌های محله است.',
    'امروز گردهمایی، راهنمای ساخت خانه و مصالح است.',
    'امروز گردهمایی، باغ و چراغ‌های محله است.',
    'امروز گردهمایی، خبر خیابان‌ها و قلب محله است.'];
  function seated924(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return[116,184].map((dy,k)=>({
      name:NAMES924[(i*2+k+14)%NAMES924.length],
      role:ROLES924[(i+k+4)%ROLES924.length],
      district:d,quarter:q,seat:k,
      x:a.ring.x+232,y:a.baseY+dy}));
  }
  function benches924(d,q){
    const a=halls.hall(d,q);
    return[116,184].map((dy,k)=>({x:a.ring.x+232,
      y:a.baseY+dy+10,rx:46,ry:16,district:d,quarter:q,
      seat:k,accent:a.accent,seed:d*6211+q*613+k*37}));
  }
  function solid924(px,py,d,q){
    for(const s of seated924(d,q))
      if(dist(px,py,s.x,s.y)<30)return true;
    for(const b of benches924(d,q)){
      const dx=(px-b.x)/b.rx,dy=(py-b.y)/b.ry;
      if(dx*dx+dy*dy<1)return true;
    }
    return false;
  }
  function panel924(d,q,seat){
    const a=halls.hall(d,q),s=seated924(d,q)[seat||0];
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
    const theme=THEMES924[(day+d+q)%THEMES924.length];
    openPanel('<h2>🧑 '+s.name+' — '+s.role+'</h2>'+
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
  function drawBench924(b){
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt('bench',b.x,b.y,92,b.seed);
    /* v945 accent ellipse overlay deleted */
  }
  function drawSeated924(s){
    const row=((s.district*7+s.quarter+s.seat)%10),base=row*19;
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,s.x,s.y,126,1,1,0,
        {cols:19,cell:160,phase:0,moving:false,sway:0});
    if(dist(hero.x,hero.y,s.x,s.y)<320&&
       typeof label==='function')
      label(s.x,s.y-124,
        (near&&near.type==='outsideHallGathering924'&&
         near.district===s.district&&near.quarter===s.quarter&&
         near.seat===s.seat?'✋ ':'')+
        s.name+' — '+s.role,'#ffe9c4',17,true);
  }
  const prevDepth924=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth924?prevDepth924():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      for(const b of benches924(a.district,a.quarter))
        out.push({y:b.y,x:b.x,piece:true,
          f:()=>drawBench924(b)});
      for(const s of seated924(a.district,a.quarter))
        out.push({y:s.y,x:s.x,piece:true,
          f:()=>drawSeated924(s)});
    }
    return out;
  };
  const prevSolid924=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid924(px,py,d,qq))return true;
    }
    return prevSolid924(px,py);
  };
  const prevNear924=findNear;
  findNear=function(){
    const prev=prevNear924();
    if(scene!=='outside'||entranceAnim)return prev;
    /* hall entrance, strolling and west seated neighbours win */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'||
       prev.type==='outsideHallGathering922'||
       prev.type==='outsideHallGathering923'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls)
      for(const s of seated924(a.district,a.quarter)){
        const dd=dist(hero.x,hero.y,s.x,s.y);
        if(dd<bd){bd=dd;best=s}
      }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering924',
      district:best.district,quarter:best.quarter,
      seat:best.seat,tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract924=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering924'&&
       scene==='outside'){
      hero.actionT=.45;
      panel924(near.district,near.quarter,near.seat);return;
    }
    return prevInteract924();
  };
  window.__outsideHallGathering924={
    districts:10,quartersPerDistrict:5,halls:50,
    eastSeatedPerHall:2,eastSeatedNeighbours:100,
    benchesPerHall:2,gatheringBenches:100,
    gatheringTalk:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    pathsAroundBenchesOpen:true,nearOnlyDraw:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,seated:seated924,
    benches:benches924,solid:solid924,panel:panel924};
})();
