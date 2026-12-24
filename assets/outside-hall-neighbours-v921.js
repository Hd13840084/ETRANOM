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
/* v921 outside-city quarter halls gain living neighbour
   forecourts, exactly like the inhabited city/settlement
   building fronts: every one of the 50 halls now has a
   district-identity gathering circle south of its entrance
   ring (four separate depth entities with drawn-footprint
   collision, entrance corridor and avenue centre open) and
   one named neighbour who strolls the forecourt and talks
   on the EXISTING interact button. The panel carries real
   quarter truth (occupancy/houses/empty/nearest empty/own
   plot), a Tehran-day line and directions; viewing spends
   and changes nothing. Near-hall draw only (FPS). No extra
   HUD/menu button, no new state/SQL, rich-city v291 NOT
   applied, Eron resources untouched. */
(function(){
  const halls=window.__outsideQuarterHalls917;
  if(!halls)return;
  const PROPS921=[
    ['log','flower','lantern','stone'],
    ['flower','bush','lantern','bench'],
    ['stone','barrel','lantern','log'],
    ['stump','stone','lantern','flower'],
    ['fence','flower','barrel','lantern'],
    ['barrel','log','lantern','flower'],
    ['log','stone','flower','lantern'],
    ['stone','bench','lantern','barrel'],
    ['flower','stone','lantern','bush'],
    ['lantern','flower','bench','stone']];
  const NAMES921=['مهرآوا','کیانمهر','رها','سامان','ترانه',
    'بهارک','دریا','پارسا','یاسمن','فرهاد','شیرین','کوروش',
    'لیلا','رستم','آناهیتا','بهمن','نیلوفر','آریا','سارا','مهر'];
  const ROLES921=['همسایه حیاط تالار','باغبان پیش‌حیاط',
    'خبررسان محله','نگهبان چراغ‌های تالار','نجار همسایه'];
  const LINES921=[
    'امروز حیاط تالار را برای همسایه‌های تازه آماده کرده‌ایم.',
    'اگر قطعه خالی می‌خواهی، ثبت قطعه‌ها داخل تالار است.',
    'خانه اینجا مرحله‌به‌مرحله بالا می‌رود؛ عجله‌ای نیست.',
    'قلب محله و خیابان‌هایش از همین پیش‌حیاط پیدا هستند.',
    'هر همسایه تازه، چراغ تازه‌ای برای محله است.'];
  function gathering921(d,q){
    const a=halls.hall(d,q),defs=[
      [-112,116],[-112,184],[112,116],[112,184]];
    return defs.map((p,i)=>({
      type:PROPS921[d-1][(i+q-1)%4],
      x:a.ring.x+p[0],y:a.baseY+p[1],
      size:i%2?76:84,seed:d*3101+q*317+i*37,
      r:i%2?22:26,district:d,quarter:q}));
  }
  function neighbour921(d,q){
    const i=(d-1)*5+(q-1);
    return{name:NAMES921[(i+11)%NAMES921.length],
      role:ROLES921[i%ROLES921.length],district:d,quarter:q};
  }
  function neighbourPos921(d,q){
    const a=halls.hall(d,q);
    const cyc=(T*.06+(d*7+q)*.17)%1;
    const travel=cyc<.42?ease(cyc/.42):
      cyc<.58?1:1-ease((cyc-.58)/.42);
    /* stroll the east side of the gathering circle, never
       standing in the measured entrance corridor */
    return{x:a.ring.x+150+(travel-.5)*64,
      y:a.baseY+150,dir:cyc<.5?1:-1,
      walking:cyc<.42||cyc>=.58,travel};
  }
  function solid921(px,py,d,q){
    for(const p of gathering921(d,q))
      if(dist(px,py,p.x,p.y)<p.r)return true;
    const n=neighbourPos921(d,q);
    return dist(px,py,n.x,n.y)<32;
  }
  function panel921(d,q){
    const a=halls.hall(d,q),n=neighbour921(d,q);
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
    const line=LINES921[(day+d+q)%LINES921.length];
    openPanel('<h2>🧑 '+n.name+' — '+n.role+'</h2>'+
      '<div class="sub">«'+line+' خدمت '+a.name+' '+
      a.service+' است.»</div>'+IT+
      '🏛️ '+a.name+' — منطقه خانه '+fa(d)+'، '+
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
  function drawNeighbour921(d,q){
    const np=neighbourPos921(d,q),n=neighbour921(d,q);
    const row=((d*3+q)%10),base=row*19;
    const phase=np.travel*64/170;
    if(typeof drawFrame==='function'&&
       typeof npcGrounded!=='undefined')
      drawFrame(npcGrounded,
        np.walking?base+3+(Math.floor(phase*8)%8):base,
        np.x,np.y,132,np.dir,1,0,np.walking?.012*np.dir:0,
        {cols:19,cell:160,phase,moving:np.walking,
         sway:np.walking?Math.sin(phase*Math.PI*2)*np.dir:0});
    if(dist(hero.x,hero.y,np.x,np.y)<320&&
       typeof label==='function')
      label(np.x,np.y-124, /* v945 city NPC plate offset */
        (near&&near.type==='outsideHallNeighbour921'?'✋ ':'')+
        n.name+' — '+n.role,'#e6d7ff',17,true);
  }
  const prevDepth921=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth921?prevDepth921():[];
    if(scene!=='outside')return out;
    for(const a of halls.halls){
      if(Math.abs(hero.x-a.x)>=980||
         Math.abs(hero.y-a.baseY)>=980)continue;
      /* v945 gathering ground ellipse deleted: props/NPCs define the circle, no ghost oval */
      if(typeof drawEnvSpriteAt==='function')
        for(const p of gathering921(a.district,a.quarter))
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
      out.push({y:neighbourPos921(a.district,a.quarter).y,
        x:neighbourPos921(a.district,a.quarter).x,piece:true,
        f:()=>drawNeighbour921(a.district,a.quarter)});
    }
    return out;
  };
  const prevSolid921=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'&&typeof OUT_W!=='undefined'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        if(solid921(px,py,d,qq))return true;
    }
    return prevSolid921(px,py);
  };
  const prevNear921=findNear;
  findNear=function(){
    const prev=prevNear921();
    if(scene!=='outside'||entranceAnim)return prev;
    let best=null,bd=1e18;
    for(const a of halls.halls){
      const np=neighbourPos921(a.district,a.quarter);
      const dd=dist(hero.x,hero.y,np.x,np.y);
      if(dd<bd){bd=dd;best={a,np}}
    }
    if(!best||bd>=205)return prev;
    /* the hall entrance ring itself always wins at the door */
    if(prev&&prev.type==='outsideHallEnter919')return prev;
    if(prev&&!prev.far&&typeof prev.tx==='number'&&
       dist(hero.x,hero.y,prev.tx,prev.ty)<=bd)return prev;
    return{type:'outsideHallNeighbour921',
      district:best.a.district,quarter:best.a.quarter,
      tx:best.np.x,ty:best.np.y+56,
      label:'✋ صحبت با '+neighbour921(best.a.district,
        best.a.quarter).name};
  };
  const prevInteract921=interact;
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideHallNeighbour921'&&
       scene==='outside'){
      hero.actionT=.45;
      panel921(near.district,near.quarter);return;
    }
    return prevInteract921();
  };
  window.__outsideHallNeighbours921={
    districts:10,quartersPerDistrict:5,halls:50,
    gatheringPropsPerHall:4,gatheringProps:200,
    neighbours:50,neighbourTalk:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    avenueCentreOpen:true,nearOnlyDraw:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,gathering:gathering921,
    neighbour:neighbour921,neighbourPos:neighbourPos921,
    solid:solid921,panel:panel921};
})();
