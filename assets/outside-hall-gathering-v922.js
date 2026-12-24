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
/* v922 outside-city quarter hall gatherings come alive,
   exactly like inhabited city/settlement building fronts:
   every one of the 50 hall forecourts now has two named
   neighbours seated on the west side of its gathering
   circle (talking on the EXISTING interact button, real
   quarter truth, Tehran-day line, directions; viewing
   spends and changes nothing) and two district-identity
   banner poles flanking the circle. Separate depth
   entities, drawn-footprint collision only, entrance
   corridor and avenue centre open, near-hall draw only
   (FPS). No extra HUD/menu button, no new state/SQL,
   rich-city v291 NOT applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const NAMES922=['مهرنوش','بهرام','دل‌آرا','کیوان','سیما',
    'رامین','پریسا','امید','نگار','شاهین','مریم','دارا',
    'الهام','نیما','سحر','پویا','درسا','مانی','ترنم','آرش'];
  const ROLES922=['همسایه گردهمایی تالار','قصه‌گوی پیش‌حیاط',
    'بافنده همسایه','باغبان گردهمایی','خبررسان خیابان محله'];
  const LINES922=[
    'عصرها همین‌جا دور حلقه گردهمایی جمع می‌شویم.',
    'همسایه تازه که بیاید، اول تالار محله را نشانش می‌دهیم.',
    'ثبت قطعه و راهنمای ساخت خانه داخل تالار است.',
    'از قلب محله تا خیابان‌هایش، همه از این پیش‌حیاط پیداست.',
    'چراغ‌های حلقه را هر غروب روشن می‌کنیم.'];
  function seated922(d,q){
    const a=halls.hall(d,q),i=(d-1)*5+(q-1);
    return[0,1].map(k=>({
      name:NAMES922[(i*2+k+5)%NAMES922.length],
      role:ROLES922[(i+k)%ROLES922.length],
      district:d,quarter:q,seat:k,
      x:a.ring.x-152,y:a.baseY+116+k*68}));
  }
  function banners922(d,q){
    const a=halls.hall(d,q);
    return[-196,196].map((dx,k)=>({
      type:'lantern',x:a.ring.x+dx,y:a.baseY+150,
      size:88,seed:d*4109+q*401+k*53,r:20,
      district:d,quarter:q,accent:a.accent}));
  }
  function solid922(px,py,d,q){
    for(const s of seated922(d,q))
      if(dist(px,py,s.x,s.y)<30)return true;
    for(const b of banners922(d,q))
      if(dist(px,py,b.x,b.y)<b.r)return true;
    return false;
  }
  function panel922(d,q,seat){
    const a=halls.hall(d,q),s=seated922(d,q)[seat||0];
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
    const line=LINES922[(day+d*2+q+(seat||0))%LINES922.length];
    openPanel('<h2>🧑 '+s.name+' — '+s.role+'</h2>'+
      '<div class="sub">«'+line+'»</div>'+IT+
      '🏛️ گردهمایی '+a.name+' — منطقه خانه '+fa(d)+'، '+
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
  function drawBanner922(b){
    if(typeof drawEnvSpriteAt==='function')
      drawEnvSpriteAt(b.type,b.x,b.y,b.size,b.seed);
    /* v945 simple banner triangle deleted: real lantern only */
  }
  function drawSeated922(s){
    const row=((s.district*5+s.quarter+s.seat)%10),base=row*19;
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,base,s.x,s.y,126,1,1,0,
        {cols:19,cell:160,phase:0,moving:false,sway:0});
    if(dist(hero.x,hero.y,s.x,s.y)<320&&
       typeof label==='function')
      label(s.x,s.y-124,
        (near&&near.type==='outsideHallGathering922'&&
         near.district===s.district&&near.quarter===s.quarter&&
         near.seat===s.seat?'✋ ':'')+
        s.name+' — '+s.role,'#ffe9c4',17,true);
  }
  const prevDepth922=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth922?prevDepth922():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      for(const b of banners922(a.district,a.quarter))
        out.push({y:b.y,x:b.x,piece:true,
          f:()=>drawBanner922(b)});
      for(const s of seated922(a.district,a.quarter))
        out.push({y:s.y,x:s.x,piece:true,
          f:()=>drawSeated922(s)});
    }
    return out;
  };
  const prevSolid922=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid922(px,py,d,qq))return true;
    }
    return prevSolid922(px,py);
  };
  const prevNear922=findNear;
  findNear=function(){
    const prev=prevNear922();
    if(scene!=='outside'||entranceAnim)return prev;
    /* hall entrance ring and strolling neighbour win first */
    if(prev&&(prev.type==='outsideHallEnter919'||
       prev.type==='outsideHallNeighbour921'))return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls)
      for(const s of seated922(a.district,a.quarter)){
        const dd=dist(hero.x,hero.y,s.x,s.y);
        if(dd<bd){bd=dd;best=s}
      }
    if(!best||bd>=205)return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallGathering922',
      district:best.district,quarter:best.quarter,
      seat:best.seat,tx:best.x,ty:best.y+56,
      label:'✋ صحبت با '+best.name};
  };
  const prevInteract922=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallGathering922'&&
       scene==='outside'){
      hero.actionT=.45;
      panel922(near.district,near.quarter,near.seat);return;
    }
    return prevInteract922();
  };
  window.__outsideHallGathering922={
    districts:10,quartersPerDistrict:5,halls:50,
    seatedPerHall:2,seatedNeighbours:100,
    bannersPerHall:2,bannerPoles:100,
    gatheringTalk:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    avenueCentreOpen:true,nearOnlyDraw:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,seated:seated922,
    banners:banners922,solid:solid922,panel:panel922};
})();
