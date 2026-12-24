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
   v957 district promenade layout differs by district
   (ordered, soft, avenue centre open) and a host near the
   hero is never budget-dropped while body collision remains.
   v948 outside avenue promenades exactly like the city.
   Continued from pushed v947 (no duplicate): Eron asked for
   outside city exactly like the detailed city, rich not
   crowded/simple, with many NPCs, decorative buildings and
   decorative things. v946/v947 gave every quarter decorative
   buildings, ordered courts and caretakers; this stage makes
   each quarter avenue a lived-in city promenade:
   - two decorative kiosk buildings per quarter (100 total) on
     opposite avenue verges, cut from the actual Ash City /
     Grainfield / Rootwood / Ironhollow masterpiece pieces at
     city scale, separate depth, contact shadow, gold ring,
     label, drawn front-band collision, entrance notch open;
   - six ordered city details per kiosk (600 total: lanterns,
     bench, barrel, flowers, district tree), footprint
     collision only, avenue centre and paths around open,
     never in water;
   - one named living host per kiosk (100 total) strolls its
     frontage with the same anime NPC family/scale as the
     city, body collision, talk on the EXISTING interact
     button with a Tehran-day line and real quarter occupancy.
   No extra HUD/menu button, no new state/SQL, SQL through
   v784 not rerun, rich-city v291 NOT applied, Eron resources
   untouched. FPS: v946 analytic candidates reused, entities
   precomputed once, near set priority-capped (kiosks/hosts
   first, solid detail next, soft detail last). */
(function(){
  const base946=window.__outsideCityDetail946;
  if(!base946)return;
  const FIRST948=['مریم','آرش','نیکا','بابک','سودابه',
    'رامین','پری','حامد','یاس','مهران','تارا','سعید',
    'الهام','نیما','رویا','کاوه','شیما','امیر','دنیا','پوریا'];
  const EPITHET948=['بیدرود','شکوفه','آهن‌تپه','خرابه','خرمن',
    'نمک‌ساحل','آسیاب','دیده‌بان','بلور','تاج'];
  const ROLES948=['میزبان چای‌خانه محله','نگهبان دکه گل',
    'میزبان کتاب‌فروشی گذر','چراغ‌بان گذرگاه محله',
    'میزبان کارگاه کوچک محله'];
  const KINDS948=['چای‌خانه','دکه گل','کتاب‌فروشی گذر',
    'چراغ‌خانه','کارگاه کوچک'];
  const LINES948=[
    'گذرگاه محله مثل گذرگاه‌های شهر است؛ ساختمان و چراغ و نیمکت و گل، ولی وسط خیابان همیشه باز است.',
    'هر دکه میزبان خودش را دارد تا بیرون شهر زنده باشد، نه فقط چند ساختمان روی چمن.',
    'جزئیات را مرتب چیده‌ایم؛ غنی باشد ولی شلوغ و ساده نباشد.',
    'برای قطعه و ساخت خانه به تالار محله برو؛ اینجا جای گشت و گفت‌وگوی همسایه‌هاست.'];
  const TREES948=['oak','pine','stone','burnt','oak',
    'pine','oak','pine','oak','burnt'];
  function inWater948(px,py){
    return typeof outInWater==='function'&&outInWater(px,py);
  }
  function quarterName948(d,q){
    const quarters=window.__outsideDistrictQuarters912;
    return quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
  }
  function heart948(d,q){
    const hearts=window.__outsideQuarterHearts913;
    return hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
  }
  function kiosk948(q,slot){
    const d=q.district,qu=q.quarter,r=districtRect(d);
    const h=heart948(d,qu),src=q.buildings[slot];
    const side=slot?-1:1; /* opposite verges, ordered pair */
    const dir=h.x<r.x+2030?1:-1;
    const x=h.x+dir*(slot?760:430);
    const baseY=h.y+side*252;
    const w=Math.min(176,src.w*.78) /* v949 city scale */,hh=src.h*(w/src.w);
    const kind=KINDS948[(d+qu+slot)%KINDS948.length];
    return{district:d,quarter:qu,slot,side,spec:src.spec,
      x,baseY,w,h:hh,kind,
      name:kind+' '+quarterName948(d,qu),
      ring:{x:x+(src.spec[2]-.5)*w,
        y:baseY+(side<0?44:-44)}};
  }
  function details948(k){
    const tree=TREES948[k.district-1],s=-k.side;
    /* v957 settlement-like district promenade pattern */
    const dx957=120+((k.district-1)%3)*12;
    const dy957=((k.district-1)%4)*6;
    const defs=[
      ['lantern',-dx957,s*(30+dy957),88,0,2],
      ['lantern',dx957,s*(30+dy957),88,0,2],
      ['bench',-dx957,s*(86+dy957),84,0,2],
      ['barrel',dx957,s*(86+dy957),58,0,2],
      ['flower',0,s*(98+dy957),78,0,2],
      [tree,k.side*(152+((k.district-1)%3)*12),
        s*(12+dy957),150,0,2]]; /* v952 promenade detail soft, never invisible wall */
    const out=[];
    defs.forEach((p,i)=>{
      const px=k.x+p[1],py=k.baseY+p[2];
      if(inWater948(px,py))return;
      out.push({type:p[0],x:px,y:py,size:p[3],r:p[4],p:p[5],
        seed:k.district*8109+k.quarter*839+k.slot*97+i*43,
        district:k.district,quarter:k.quarter});
    });
    return out;
  }
  function host948(k){
    const i=(k.district-1)*5+(k.quarter-1);
    let home=k.x,homeY=k.baseY-k.side*76;
    if(inWater948(home,homeY)){
      outer:for(const dy of[0,120,-120,240,-240])
        for(const off of[0,150,-150,300,-300,450,-450])
          if(!inWater948(k.x+off,homeY+dy)){
            home=k.x+off;homeY+=dy;break outer;
          }
    }
    const name=FIRST948[(i*2+k.slot+11)%20]+' '+
      EPITHET948[k.district-1];
    const role=ROLES948[(i+k.slot)%ROLES948.length];
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW[name+' — '+role]=(i*2+k.slot+5)%10;
    return{b:{id:'outside-city-promenade-'+k.district+'-'+
        k.quarter+'-'+k.slot,name:k.name,
        npc:name+' — '+role,icon:'🧑',acc:'#ffe9a8',
        infoOnly:true,desc:role},
      scene:'outside',district:k.district,quarter:k.quarter,
      slot:k.slot,person:name,role,kiosk:k,
      x:home,y:homeY,home,homeY,
      t:(i*2+k.slot)*1.91,phase:(i+k.slot+3)%7,
      px:home,py:homeY,dir:k.slot?-1:1,
      seed:hash(k.district*223+k.quarter*41+k.slot*59,948),
      tempo:.9+((i+k.slot)%5)*.03,range:64};
  }
  const QUARTERS948=base946.quarters946.map(q=>{
    const kiosks=[kiosk948(q,0),kiosk948(q,1)];
    return{district:q.district,quarter:q.quarter,kiosks,
      details:kiosks.flatMap(details948),
      hosts:kiosks.map(host948)};
  });
  const BYKEY948=new Map(QUARTERS948.map(q=>
    [q.district+'-'+q.quarter,q]));
  function candidates948(px,py){
    return base946.candidates(px,py)
      .map(q=>BYKEY948.get(q.district+'-'+q.quarter))
      .filter(Boolean);
  }
  function plate948(key){
    if(key==='city')return typeof outGatePlate859!=='undefined'?
      outGatePlate859:null;
    if(key==='grain')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.grain:null;
    if(key==='iron')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.iron:null;
    return typeof outRealPlates866!=='undefined'?
      outRealPlates866.root:null;
  }
  function drawKiosk948(k){
    const img=plate948(k.spec[0]);
    if(img&&typeof plateReady==='function'&&plateReady(img)){
      x.save();x.fillStyle='rgba(20,26,12,.22)';
      x.beginPath();
      x.ellipse(k.x+7,k.baseY+5,k.w*.38,10,0,0,7);x.fill();
      /* v950 tight contact shadow at the real base */
      x.restore();
      if(typeof drawRealPiece866==='function')
        drawRealPiece866(img,k.spec[1],k.x,k.baseY,k.w);
    }else if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('stone',k.x-54,k.baseY,80,k.district*31);
      drawEnvSpriteAt('lantern',k.x+54,k.baseY,92,k.quarter*37);
    }
    if(typeof x==='undefined')return;
    const near950=window.__nearestDecor950&&
      Math.abs(window.__nearestDecor950.x-k.x)<2&&
      Math.abs(window.__nearestDecor950.y-k.baseY)<2;
    if(near950){ /* v950 one focused city building, not every facade */
      x.save();
      x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
      x.beginPath();x.ellipse(k.ring.x,k.ring.y,46,14,0,0,7);
      x.stroke();
      x.strokeStyle='#ffd75e';x.lineWidth=3.4;
      x.beginPath();x.ellipse(k.ring.x,k.ring.y,46,14,0,0,7);
      x.stroke();x.restore();
    }
    if(near950&&typeof label==='function')
      label(k.x,k.baseY-k.h-12,'🏡 '+k.name,'#ffe9a8',22,true);
  }
  function occupancy948(d,q){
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
  function panelHost948(n){
    const o=occupancy948(n.district,n.quarter);
    const day=Math.floor((Date.now()+3.5*3600*1000)/86400000);
    const line=LINES948[(day+n.district+n.quarter+n.slot)%
      LINES948.length];
    const mine=typeof myPlot==='function'?myPlot():null;
    openPanel('<h2>🧑 '+n.person+' — '+n.role+'</h2>'+
      '<div class="sub">«'+line+'»</div>'+IT+
      'گذرگاه '+n.kiosk.name+' — محله '+fa(n.quarter)+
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
  function panelKiosk948(k){
    const o=occupancy948(k.district,k.quarter);
    openPanel('<h2>🏡 '+k.name+'</h2>'+
      '<div class="sub">ساختمان تزئینی گذرگاه محله '+
      fa(k.quarter)+' در منطقه خانه '+fa(k.district)+'، '+
      DISTRICTS[k.district-1][0]+
      '؛ کنار خیابان محله با چراغ و نیمکت و گل مثل ساختمان‌های شهر. '+
      'اینجا فقط برای گشت و نشستن است و چیزی خرج یا ساخته نمی‌شود.</div>'+IT+
      'زمین‌های فعال محله: <b>'+quarterPlots959(o.district,o.quarter).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(o.occupied.length)+
      ' از '+fa(quarterPlots959(o.district,o.quarter).length)+'</b> — خانه: <b>'+fa(o.houses)+'</b> — خالی: <b>'+
      fa(o.empty959)+'</b>'+
      (o.nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(o.nearest)+'</b>':'')+
      '<br>تالار محله روی خیابان اصلی همین محله است؛ ثبت قطعه و راهنمای ساخت خانه آنجاست.</div>'+
      closeBtn);
  }
  const prevDepth948=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth948?prevDepth948():[];
    if(scene!=='outside')return out;
    const cand=[];
    for(const qq of candidates948(hero.x,hero.y)){
      /* v952 low volume: no kiosk buildings. Ten decorative
         houses per district (v946) only; promenade keeps its
         living hosts and soft garden detail, gaps stay open. */
      if(typeof drawNpc==='function')
        for(const n of qq.hosts){
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(Math.abs(hero.x-n.x)<1100&&
             Math.abs(hero.y-n.y)<1100)
            cand.push({p:-1,d:dist(hero.x,hero.y,n.x,n.y),
              y:n.y,x:n.x,f:()=>drawNpc(n)});
        }
      if(typeof drawEnvSpriteAt==='function')
        for(const p of qq.details)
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
  const prevSolid948=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      for(const qq of candidates948(px,py)){
        /* v952 kiosk collision deleted with kiosk buildings */
        for(const p of qq.details)
          if(p.r>0&&Math.abs(px-p.x)<80&&
             Math.abs(py-p.y)<80&&
             dist(px,py,p.x,p.y)<p.r)return true;
        for(const n of qq.hosts){
          if(Math.abs(px-n.home)>130||
             Math.abs(py-n.homeY)>90)continue;
          const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
          if(dist(px,py,n.x,n.y)<21)return true;
        }
      }
    }
    return prevSolid948(px,py);
  };
  const prevNear948=findNear,prevInteract948=interact;
  findNear=function(){
    const prev=prevNear948();
    if(scene!=='outside'||entranceAnim)return prev;
    let best=null,bd=1e18;
    for(const qq of candidates948(hero.x,hero.y)){
      for(const n of qq.hosts){
        const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
        const dd=dist(hero.x,hero.y,n.x,n.y);
        if(dd<190&&dd<bd){
          bd=dd;best={type:'outsideCityPromenadeHost948',
            host:n,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.person};
        }
      }
      /* v952 no kiosk interact: hosts only, existing button */
    }
    if(!best)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<=bd-24)
      return prev;
    return best;
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideCityPromenadeHost948'){
      hero.actionT=.45;panelHost948(near.host);return;
    }
    if(near&&near.type==='outsideCityPromenadeKiosk948'){
      hero.actionT=.45;panelKiosk948(near.kiosk);return;
    }
    return prevInteract948();
  };
  window.__outsideCityPromenade948={
    quarters:50,kiosksPerQuarter:0,kiosks:0,
    decorativeBuildings:0,decorativeHousesPerDistrict:10,actualCitySettlementPieces:true,
    detailsPerKiosk:6,
    details:QUARTERS948.reduce((a,q)=>a+q.details.length,0),
    hostsPerQuarter:2,hosts:100,hostTalk:true,
    kioskPanel:true,orderedPromenades:true,
    depthEntities:true,footprintCollision:true,
    entranceNotchOpen:true,avenueCentreOpen:true,
    analyticCandidates:true,nearPriorityCap:24,
    districtPromenadeLayout957:true,nearHostKept957:true,
    nearSolid480958:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,quarters948:QUARTERS948,
    candidates:candidates948};
})();
