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
/* v897 outside-city superb completion: every district landmark is
   now a real physical place, not only a drawn piece. Standing at
   its front and using the EXISTING interact button opens that
   landmark's guide (identity, water/path truth, district occupancy,
   nearest empty plot, own plot, and walking directions to warden,
   plaza, workshop and return gate; viewing spends/changes nothing).
   Each district also gains identity groves in the open lane bands
   and a landmark approach avenue flanking the entrance centre.
   Everything is a separate near-only depth entity (approved env
   sprites) with exact footprint collision; soft flower/grass never
   blocks. Lanes, landmark entrances, water, plot gates/paths and
   the harbour pier stay open. Static detail is built once into a
   spatial grid (FPS). No extra HUD/menu button, no new state, no
   new SQL. Rich-city v291 NOT applied. */
(function(){
  const INFO897=[
    ['⚓ اسکله دریاچه','عرشه اسکله قابل راه‌رفتن و بدنه قایق جامد است؛ دور دریاچه مسیر ساحل باز می‌ماند.'],
    ['🌸 باغ شکوفه و آبشار','صخره آبشار جامد و مسیر دور باغ و آبشار باز است؛ حوض شکوفه در گذر میان قطعه‌هاست.'],
    ['⛏️ معدن آهن سرد','جلوی بدنه معدن جامد و مسیر دورش باز است؛ سنگ و ابزار ساخت از همین‌جا و آیرونهالو می‌آید.'],
    ['🗿 خرابه و غار','جلوی بدنه خرابه جامد و مسیر دورش باز است؛ حیاط خانه‌های اطراف از بیرون قابل بازدید است.'],
    ['🌾 انبار مزرعه','ردیف‌های کشت قابل راه‌رفتن‌اند و ورودی انبار باز است؛ خانه باغی با همین منطقه جور است.'],
    ['⛵ بندر و قایق‌ها','دریا شرق آخرین حصار است؛ عرشه بندر قابل راه‌رفتن و بدنه قایق‌ها جامد است.'],
    ['🌾 آسیاب رود و پل رود','عرشه پل قابل راه‌رفتن و نرده‌هایش جامد است؛ ورودی آسیاب باز و رود در گذر میان قطعه‌هاست.'],
    ['🗼 برج دیده‌بانی','پایه برج جامد و مسیر دور برج باز است؛ از اینجا نگهبان منطقه و گذرها خواناترند.'],
    ['🔮 بلورهای آسمانی','پایه بلورها جامد و مسیر میان آن‌ها باز است؛ حوض آسمانی جنوب منطقه در گذر میان قطعه‌هاست.'],
    ['👑 تاج خاکستر','نشانه پایانی بیرون شهر است و ورودی جلوی آن باز می‌ماند؛ قصر تاج خاکستر بالاترین خانه است.']
  ];
  /* district grove identity: tree + solid companion + soft ground */
  const GROVE897=[
    ['oak','bench','flower'],['oak','flower','grass'],
    ['pine','stone','pebbles'],['burnt','stone','grass'],
    ['oak','log','flower'],['pine','bench','grass'],
    ['oak','stone','flower'],['pine','lantern','grass'],
    ['burnt','stone','flower'],['burnt','lantern','grass']
  ];
  const AVENUE897=['flower','flower','stone','stone','log','bench',
    'flower','stone','flower','lantern'];
  const R897={oak:24,pine:22,burnt:24,bench:30,barrel:22,lantern:15,
    stone:22,log:34,bush:18,stump:30,fence:30,
    flower:0,grass:0,pebbles:0};
  const SIZE897={oak:150,pine:150,burnt:150,bench:92,barrel:76,
    lantern:86,stone:82,log:96,bush:84,stump:84,fence:118,
    flower:78,grass:76,pebbles:74};
  function spot897(d){
    if(typeof outLandmarkSpot669==='function')
      return outLandmarkSpot669(d);
    const r=districtRect(d),cx=r.x+r.w/2;
    const spots={1:[r.x+1500,r.y+1500],2:[r.x+1500,r.y+1500],
      3:[r.x+2000,r.y+1300],4:[r.x+2000,r.y+1300],
      5:[r.x+2000,r.y+1300],6:[r.x+1700,r.y+8200],
      7:[r.x+2300,r.y+4000],8:[r.x+2000,r.y+1300],
      9:[r.x+1800,r.y+1500],10:[cx,r.y+1300]};
    return spots[d];
  }
  const front897=d=>{const s=spot897(d);return{x:s[0],y:s[1]+190}};
  let static897=null,grid897=null;
  function add897(out,type,x,y,seed){
    out.push({type,x:Math.round(x),y:Math.round(y),
      size:SIZE897[type]||84,r:R897[type]||0,seed:seed||0});
  }
  function build897(){
    if(static897)return static897;
    const out=[];
    for(let d=1;d<=10;d++){
      const r=districtRect(d),g=GROVE897[d-1];
      /* identity groves in open horizontal lane bands (rows 4/7,
         clear of lake/blossom pond/river/sky pond/sea), flanking
         the narrow vertical lanes so lane centres stay open */
      for(const row of[4,7])for(const col of[2,7]){
        const x=r.x+130+col*380,y=r.y+260+row*880;
        add897(out,g[0],x-150,y,d*1000+row*37+col*7);
        add897(out,g[1],x+150,y,d*1000+row*41+col*11);
        add897(out,g[2],x,y+76,d*1000+row*43+col*13);
      }
      /* landmark approach avenue: pairs flank the entrance centre;
         the nearer pair only where it lands in an open lane band
         (d1/d9), the farther pair in the lane south of the
         landmark; harbour (d6) and blossom pond (d2, whose south
         lane is the pond itself) keep their approach untouched */
      if(d!==6&&d!==2){
        const s=spot897(d);
        if(d===1||d===9)for(const side of[-1,1])
          add897(out,'lantern',s[0]+side*300,s[1]+360,
            d*2000+side*17);
        for(const side of[-1,1])
          add897(out,AVENUE897[d-1],s[0]+side*380,s[1]+560,
            d*2100+side*19);
      }
    }
    static897=out;
    grid897=new Map();
    for(const p of out){
      const k=Math.floor(p.x/1000)+'_'+Math.floor(p.y/1000);
      if(!grid897.has(k))grid897.set(k,[]);
      grid897.get(k).push(p);
    }
    return out;
  }
  function near897(px,py,rad){
    build897();const out=[];
    for(let gx=Math.floor((px-rad)/1000);
        gx<=Math.floor((px+rad)/1000);gx++)
      for(let gy=Math.floor((py-rad)/1000);
          gy<=Math.floor((py+rad)/1000);gy++){
        const cell=grid897.get(gx+'_'+gy);if(!cell)continue;
        for(const p of cell)
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
      }
    return out;
  }
  function compass897(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function guide897(d){
    const arr=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const occ=arr.filter(v=>v.district===d);
    const houses=occ.filter(v=>v.house_type>0).length;
    const taken=new Set(occ.map(v=>v.plot));
    let nearest=null,nd=1e18;
    for(const p of emptyPlots959(d)){ /* v959 */
      if(taken.has(p))continue;
      const q=plotPos(d,p),dd=dist(hero.x,hero.y,q.x,q.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const r=districtRect(d);
    const warden={x:r.x+2030,y:r.y+(d===1?820:d===7?900:1140)};
    const m=typeof myPlot==='function'?myPlot():null;
    let h='<h2>'+INFO897[d-1][0]+' — '+DISTRICTS[d-1][0]+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰ — ۱۰ زمین فعال. '+
      INFO897[d-1][1]+'</div>';
    h+=IT+'قطعه گرفته‌شده: <b>'+fa(occ.length)+' از '+fa(activePlots959(d).length)+'</b> — '+
      'خانه ساخته‌شده: <b>'+fa(houses)+'</b> — قطعه خالی: <b>'+
      fa(emptyPlots959(d).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی به تو: <b>قطعه '+
        fa(nearest)+'</b> ('+
        compass897(plotPos(d,nearest).x,plotPos(d,nearest).y)+
        ')؛ با راه رفتن به آن برس و کنار حصارش تعامل کن.':'')+
      '</div>';
    if(m){
      const q=plotPos(m.district,m.plot);
      h+=IT+'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+
        fa(m.plot)+'</b> ('+compass897(q.x,q.y)+')'+
        (m.type&&typeof HOUSE_TYPES!=='undefined'?
          ' — '+HOUSE_TYPES[m.type-1]:
          ' — زمین خالی، هنوز خانه‌ای ساخته نشده')+'.</div>';
    }else h+=IT+'هنوز قطعه‌ای نداری؛ هر بازیکن فقط یک قطعه در '+
      'هر ۱۰ منطقه می‌گیرد.</div>';
    h+=IT+'روند خانه: قطعه را بخر، پیش <b>دارا نجار و مهرا '+
      'معمار</b> شرق دروازه برگشت برو، یکی از ۲۰ ساختمان را '+
      'انتخاب کن، مواد هر یک از پنج مرحله را جدا به قطعه‌ات ببر '+
      'و همان‌جا تحویل بده و بساز.<br>نگهبان منطقه: '+
      compass897(warden.x,warden.y)+'؛ میدان مرکزی و بازارچه: '+
      compass897(OUT_W/2,OUT_H/2)+'؛ کارگاه نجار و معمار: '+
      compass897(OUT_W/2+820,OUT_H-1080)+'؛ دروازه برگشت: '+
      compass897(OUT_W/2,OUT_H-420)+'.</div>';
    openPanel(h+closeBtn);
  }
  function landmarkAt897(px,py){
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++){
      const f=front897(d),dd=dist(px,py,f.x,f.y);
      if(dd<bd){bd=dd;best=d}
    }
    return bd<240?{district:best,dist:bd,front:front897(best)}:null;
  }
  const prevDepth897=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth897?prevDepth897():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near897(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid897=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near897(px,py,90))
        if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid897(px,py);
  };
  const prevNear897=findNear,prevInteract897=interact;
  findNear=function(){
    const prev=prevNear897();
    if(scene!=='outside'||entranceAnim)return prev;
    /* a person, own house, workshop or gate beside you always wins;
       a plot only wins when you are actually at that plot */
    if(prev&&prev.type!=='plot')return prev;
    const lm=landmarkAt897(hero.x,hero.y);
    if(!lm)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<200)return prev;
    return{type:'outsideLandmark897',district:lm.district,
      x:lm.front.x,y:lm.front.y,
      label:'✋ '+INFO897[lm.district-1][0]+' — راهنمای نشانه منطقه'};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideLandmark897'){
      hero.actionT=.45;guide897(near.district);return;
    }
    return prevInteract897();
  };
  if(typeof window!=='undefined')window.__outsideLandmarkGuides897={
    landmarks:10,physicalGuide:true,districtGroves:40,
    landmarkAvenues:8,occupancy:true,nearestEmpty:true,
    directions:true,staticCached:true,spatialGrid:true,
    depthEntities:true,footprintCollision:true,softDetailOpen:true,
    pathsOpen:true,extraButton:false,newSql:false,
    detail:build897,near:near897,front:front897,
    landmarkAt:landmarkAt897,guide:guide897};
})();
