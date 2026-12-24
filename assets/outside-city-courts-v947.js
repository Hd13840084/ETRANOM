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
/* v958 near-solid keeping widened to 480px (160px cell
   cache cannot drop a body entering collision range).
   v957 district court layout differs by district (ordered,
   soft, entrance/lanes open) and a caretaker near the hero
   is never budget-dropped while body collision remains.
   v947 outside decorative-building courts exactly like the city.
   Continued from pushed v946 (no duplicate): Eron asked for
   outside city exactly like the detailed city, rich not crowded,
   with many NPCs and decorative buildings/things. v946 placed
   100 real city/settlement decorative buildings; this stage
   completes each one as a lived-in city court instead of a lone
   building on grass:
   - every decorative building gains a symmetrical ordered court
     (12 separate depth entities: district tree pair, bushes,
     flowers, grass, pebbles and entrance lanterns; 1200 total),
     footprint collision only for tree/lantern, entrance notch,
     street centre and paths around the court kept open, never
     in water;
   - one named living caretaker per building (100 total) strolls
     the south court with the same anime NPC family/scale as the
     city, body collision, talk on the EXISTING interact button
     with a Tehran-day line and real quarter occupancy.
   No extra HUD/menu button, no new state/SQL, SQL through v784
   not rerun, rich-city v291 NOT applied, Eron resources
   untouched. FPS: v946 analytic candidates reused, entities
   precomputed once, near set priority-capped (caretakers first,
   trees/lanterns next, soft detail last). */
(function(){
  const base946=window.__outsideCityDetail946;
  if(!base946)return;
  const FIRST947=['آوا','بهرام','دل‌آرا','کیوان','مهرنوش',
    'سهراب','ترنم','فرزین','گلنار','امید','روناک','شهریار',
    'یگانه','کامران','بهاره','داریوش','شیدا','پیمان','لادن','نوید'];
  const EPITHET947=['بیدرود','شکوفه','آهن‌تپه','خرابه','خرمن',
    'نمک‌ساحل','آسیاب','دیده‌بان','بلور','تاج'];
  const ROLES947=['نگهبان خانه‌باغ','چراغ‌بان آلاچیق',
    'باغبان حیاط محله','میزبان نیمکت‌های محله',
    'نگهبان درخت‌های خیابان'];
  const LINES947=[
    'حیاط را مثل حیاط ساختمان‌های شهر نگه می‌دارم؛ درخت و چراغ و نیمکت، ولی ورودی و راه همیشه باز است.',
    'هر ساختمان تزئینی نگهبان خودش را دارد تا محله زنده باشد، نه فقط چند ساختمان روی چمن.',
    'گل و بوته را مرتب می‌چینم؛ غنی باشد ولی شلوغ و ساده نباشد.',
    'برای قطعه و ساخت خانه به تالار محله برو؛ اینجا جای نشستن و گفت‌وگوی همسایه‌هاست.'];
  const TREES947=['oak','pine','stone','burnt','oak',
    'pine','oak','pine','oak','burnt'];
  function inWater947(px,py){
    return typeof outInWater==='function'&&outInWater(px,py);
  }
  function court947(b){
    const tree=TREES947[b.district-1],out=[];
    /* v957 settlement-like district court pattern */
    const dx957=184+((b.district-1)%3)*12;
    const dy957=8+((b.district-1)%4)*8;
    const defs=[
      [tree,-dx957,dy957,150,0,2],[tree,dx957,dy957,150,0,2],
      ['bush',-dx957,dy957+100,80,0,2],
      ['bush',dx957,dy957+100,80,0,2],
      ['flower',-(dx957-32),dy957+140,74,0,2],
      ['flower',dx957-32,dy957+140,74,0,2],
      ['grass',-(dx957-80),dy957+150,70,0,2],
      ['grass',dx957-80,dy957+150,70,0,2],
      ['pebbles',-(dx957-32),dy957+48,68,0,2],
      ['pebbles',dx957-32,dy957+48,68,0,2],
      ['lantern',-(dx957-100),dy957+42,88,0,2],
      ['lantern',dx957-100,dy957+42,88,0,2]];
      /* v952 court trees out of inter-house lanes, all detail soft */
    defs.forEach((p,i)=>{
      const px=b.x+p[1],py=b.baseY+p[2];
      if(inWater947(px,py))return;
      out.push({type:p[0],x:px,y:py,size:p[3],r:p[4],p:p[5],
        seed:b.district*7109+b.quarter*733+
          (b.north?0:131)+i*43,
        district:b.district,quarter:b.quarter});
    });
    return out;
  }
  function caretaker947(b){
    const i=(b.district-1)*5+(b.quarter-1);
    const slot=b.north?0:1;
    let side=b.north?-1:1;
    let home=b.x+side*214,homeY=b.baseY+196;
    if(inWater947(home,homeY)){
      side=-side;home=b.x+side*214;
      if(inWater947(home,homeY)){home=b.x;homeY=b.baseY+224}
    }
    const name=FIRST947[(i*2+slot+7)%20]+' '+
      EPITHET947[b.district-1];
    const role=ROLES947[(i+slot)%ROLES947.length];
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW[name+' — '+role]=(i*2+slot+3)%10;
    return{b:{id:'outside-city-court-'+b.district+'-'+
        b.quarter+'-'+slot,name:b.name,
        npc:name+' — '+role,icon:'🧑',acc:'#ffe9a8',
        infoOnly:true,desc:role},
      scene:'outside',district:b.district,quarter:b.quarter,
      slot,person:name,role,building:b,
      x:home,y:homeY,home,homeY,
      t:(i*2+slot)*1.73,phase:(i+slot+2)%7,
      px:home,py:homeY,dir:side>0?-1:1,
      seed:hash(b.district*211+b.quarter*37+slot*53,947),
      tempo:.9+((i+slot)%5)*.03,range:56};
  }
  const QUARTERS947=base946.quarters946.map(q=>{
    const courts=q.buildings.flatMap(court947);
    return{district:q.district,quarter:q.quarter,
      buildings:q.buildings,courts,
      caretakers:q.buildings.map(caretaker947)};
  });
  const BYKEY947=new Map(QUARTERS947.map(q=>
    [q.district+'-'+q.quarter,q]));
  function candidates947(px,py){
    return base946.candidates(px,py)
      .map(q=>BYKEY947.get(q.district+'-'+q.quarter))
      .filter(Boolean);
  }
  function occupancy947(d,q){
    const lo=(q-1)*20+1,hi=q*20;
    const plots=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occupied=plots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    return{lo,hi,occupied,houses,nearest,district:d,quarter:q,empty959:emptyQuarterPlots959(d,q).length};
  }
  function panelCaretaker947(n){
    const o=occupancy947(n.district,n.quarter);
    const day=Math.floor((Date.now()+3.5*3600*1000)/86400000);
    const line=LINES947[(day+n.district+n.quarter+n.slot)%
      LINES947.length];
    const mine=typeof myPlot==='function'?myPlot():null;
    openPanel('<h2>🧑 '+n.person+' — '+n.role+'</h2>'+
      '<div class="sub">«'+line+'»</div>'+IT+
      'حیاط '+n.building.name+' — محله '+fa(n.quarter)+
      '، منطقه خانه '+fa(n.district)+'، '+
      DISTRICTS[n.district-1][0]+
      '<br>قطعه‌های محله: <b>'+fa(o.lo)+' تا '+fa(o.hi)+
      '</b> — گرفته‌شده: <b>'+fa(o.occupied.length)+
      ' از '+fa(quarterPlots959(o.district,o.quarter).length)+'</b> — خانه: <b>'+fa(o.houses)+'</b> — خالی: <b>'+
      fa(o.empty959)+'</b>'+
      (o.nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(o.nearest)+'</b>':'')+
      (mine?'<br>قطعه تو: <b>'+DISTRICTS[mine.district-1][0]+
        ' — قطعه '+fa(mine.plot)+'</b>':
        '<br>هنوز قطعه‌ای نداری.')+
      '<br>تالار محله روی خیابان اصلی همین محله است؛ ثبت قطعه و راهنمای ساخت خانه آنجاست.</div>'+
      closeBtn);
  }
  const prevDepth947=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth947?prevDepth947():[];
    if(scene!=='outside')return out;
    const cand=[];
    for(const qq of candidates947(hero.x,hero.y)){
      if(typeof drawNpc==='function')
        for(const n of qq.caretakers){
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(Math.abs(hero.x-n.x)<1100&&
             Math.abs(hero.y-n.y)<1100)
            cand.push({p:-1,d:dist(hero.x,hero.y,n.x,n.y),
              y:n.y,x:n.x,f:()=>drawNpc(n)});
        }
      if(typeof drawEnvSpriteAt==='function')
        for(const p of qq.courts)
          if(Math.abs(hero.x-p.x)<1100&&
             Math.abs(hero.y-p.y)<1100)
            cand.push({p:p.p,d:dist(hero.x,hero.y,p.x,p.y),
              y:p.y,x:p.x,
              f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    }
    const cap=(typeof perfScale!=='undefined'&&perfScale<.42)?12:
      (typeof perfScale!=='undefined'&&perfScale<.62)?18:24; /* v949 declutter */
    cand.sort((a,b)=>a.p-b.p||a.d-b.d);
    const kept957=cand.filter(e=>e.p<0&&e.d<480); /* v958 */
    const rest957=cand.filter(e=>!(e.p<0&&e.d<480));
    for(const e of kept957.concat(
      rest957.slice(0,Math.max(0,cap-kept957.length))))
      out.push({y:e.y,x:e.x,piece:true,prio949:e.p,f:e.f});
    return out;
  };
  const prevSolid947=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      for(const qq of candidates947(px,py)){
        for(const p of qq.courts)
          if(p.r>0&&Math.abs(px-p.x)<80&&
             Math.abs(py-p.y)<80&&
             dist(px,py,p.x,p.y)<p.r)return true;
        for(const n of qq.caretakers){
          if(Math.abs(px-n.home)>120||
             Math.abs(py-n.homeY)>90)continue;
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(dist(px,py,n.x,n.y)<21)return true;
        }
      }
    }
    return prevSolid947(px,py);
  };
  const prevNear947=findNear,prevInteract947=interact;
  findNear=function(){
    const prev=prevNear947();
    if(scene!=='outside'||entranceAnim)return prev;
    let best=null,bd=1e18;
    for(const qq of candidates947(hero.x,hero.y))
      for(const n of qq.caretakers){
        const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
        const dd=dist(hero.x,hero.y,n.x,n.y);
        if(dd<190&&dd<bd){
          bd=dd;best={type:'outsideCityCourtCaretaker947',
            caretaker:n,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.person};
        }
      }
    if(!best)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<=bd-24)
      return prev;
    return best;
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideCityCourtCaretaker947'){
      hero.actionT=.45;panelCaretaker947(near.caretaker);return;
    }
    return prevInteract947();
  };
  window.__outsideCityCourts947={
    quarters:50,decorativeBuildings:100,
    courtPropsPerBuilding:12,
    courtProps:QUARTERS947.reduce((a,q)=>a+q.courts.length,0),
    caretakersPerQuarter:2,caretakers:100,
    caretakerTalk:true,orderedCityCourts:true,
    depthEntities:true,footprintCollision:true,
    entranceNotchOpen:true,roadCentreOpen:true,
    analyticCandidates:true,nearPriorityCap:24,
    districtCourtLayout957:true,nearCaretakerKept957:true,
    nearSolid480958:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,quarters947:QUARTERS947,
    candidates:candidates947};
})();
