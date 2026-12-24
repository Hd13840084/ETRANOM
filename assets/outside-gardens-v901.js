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
/* v901 outside-city superb completion: every housing district gains
   a physical seasonal ash garden beside its neighbourhood common,
   opposite the errand post. The stone shrine, lantern and soft
   planting are separate near-only depth entities with exact
   footprint collision; the common centre, both lanes, errand post
   and plot gates stay open. Standing at the shrine and using the
   EXISTING interact button opens the garden: district identity,
   Tehran-day season, occupancy, own plot and walking directions.
   Once per Tehran day the hero tends one of three distinct garden
   blessings (ember/root/echo); its strength follows the district
   where it was tended and it enters heroStats until the next
   Tehran day. Viewing spends nothing. State is sanitized on both
   restore paths and a fresh hero inherits nothing. Static detail
   is built once into a spatial grid (FPS). No extra HUD/menu
   button, no new SQL. Rich-city v291 NOT applied. */
(function(){
  const GARDEN901=[
    ['🌲 باغ دریاچه و جنگل','نهال بلوط خاکستری کنار سنگ باغ'],
    ['🌸 باغ شکوفه و آبشار','گلبرگ‌های صورتی روی آب زلال'],
    ['⛏️ باغ تپه و معدن','گیاه سنگی میان بلورهای کوچک'],
    ['🗿 باغ خرابه و غار','خزه نورانی روی سنگ‌های کهن'],
    ['🌾 باغ دشت و مزرعه','خوشه‌های طلایی کنار حصار باغ'],
    ['⛵ باغ ساحل و اسکله','گل‌های نمکی رو به دریای شرق'],
    ['🌾 باغ رود و آسیاب','نی‌های رودخانه زیر چرخ آسیاب'],
    ['🗼 باغ برج دیده‌بانی','پیچک بلند تا پای برج'],
    ['🔮 باغ نورانی','قارچ و بلور نورانی در سایه سنگ'],
    ['👑 باغ تاج خاکستر','گل سرخ خاکستر زیر تاج پایانی']
  ];
  const SEASON901=['بهار خاکستر','تابستان اخگر','پاییز پژواک',
    'زمستان ریشه'];
  const BLESS901={
    ember:{icon:'🔥',name:'برکت اخگر باغ',
      text:d=>'حمله فیزیکی و جادویی +'+fa(Math.ceil(d/3))+
        (d>=7?' و ضربه بحرانی +۱٪':'')+' تا فردا.'},
    root:{icon:'🌿',name:'برکت ریشه باغ',
      text:d=>'دفاع فیزیکی و جادویی +'+fa(Math.ceil(d/3))+
        ' و جان بیشینه +'+fa(10+5*d)+' تا فردا.'},
    echo:{icon:'🔮',name:'برکت پژواک باغ',
      text:d=>'مانای بیشینه +'+fa(10+5*d)+' و اصابت +۱٪'+
        (d>=7?' و جاخالی +۱٪':'')+' تا فردا.'}
  };
  const day901=()=>typeof tehranDay==='function'?tehranDay():0;
  function sanitize901(){
    const q=S.outsideGarden901;
    if(!q||typeof q!=='object'||Array.isArray(q)||
       q.day!==day901()||!(q.district>=1&&q.district<=10)||
       !BLESS901[q.id]){if(q!==undefined)S.outsideGarden901=null;
      return null}
    return{day:q.day,district:q.district,id:q.id};
  }
  window.outsideGardenDerived901=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0};
    const q=sanitize901();if(!q)return out;
    const d=q.district,power=Math.ceil(d/3);
    if(q.id==='ember'){out.physAtk+=power;out.magAtk+=power;
      if(d>=7)out.crit+=1}
    if(q.id==='root'){out.physDef+=power;out.magDef+=power;
      out.maxHp+=10+5*d}
    if(q.id==='echo'){out.maxMp+=10+5*d;out.accuracy+=1;
      if(d>=7)out.dodge+=1}
    return out;
  };
  function centre901(d){
    if(typeof window!=='undefined'&&window.__outsideCommons898)
      return window.__outsideCommons898.centre(d);
    const r=districtRect(d);return{x:r.x+2030,y:r.y+4660};
  }
  function shrine901(d){const c=centre901(d);
    return{x:c.x-105,y:c.y-35}}
  function compass901(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel901(d){
    const info=GARDEN901[d-1],season=SEASON901[Math.abs(day901())%4];
    const occ=(typeof outsidePlots!=='undefined'?outsidePlots:[])
      .filter(v=>v.district===d);
    const houses=occ.filter(v=>v.house_type>0).length;
    const m=typeof myPlot==='function'?myPlot():null;
    const q=sanitize901(),c=centre901(d),r=districtRect(d);
    const warden={x:r.x+2030,y:r.y+(d===1?820:d===7?900:1140)};
    let h='<h2>'+info[0]+' — '+DISTRICTS[d-1][0]+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰ — فصل امروز: <b>'+
      season+'</b>. '+info[1]+'؛ باغ کنار میدان محله است و مرکز میدان، '+
      'گذرها و تابلوی کار محله باز می‌مانند.</div>';
    h+=IT+'در این منطقه <b>'+fa(occ.length)+' از '+fa(activePlots959(d).length)+'</b> قطعه گرفته شده، '+
      '<b>'+fa(houses)+'</b> خانه ساخته شده و <b>'+fa(emptyPlots959(d).length)+
      '</b> قطعه خالی است.'+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+
        fa(m.plot)+'</b> ('+
        compass901(plotPos(m.district,m.plot).x,
          plotPos(m.district,m.plot).y)+').':
        '<br>هنوز قطعه‌ای نداری؛ هر بازیکن فقط یک قطعه در هر ۱۰ منطقه می‌گیرد.')+
      '</div>';
    if(q)h+=IT+'✔️ برکت امروزت: '+BLESS901[q.id].icon+' <b>'+
      BLESS901[q.id].name+'</b> از باغ '+DISTRICTS[q.district-1][0]+
      ' — '+BLESS901[q.id].text(q.district)+
      '<br>فردا در هر باغی می‌توانی برکت تازه‌ای برگزینی.</div>';
    else{
      h+=IT+'🌱 <b>رسیدگی امروز باغ:</b> یکی از سه برکت را برگزین؛ '+
        'قدرتش از همین منطقه می‌آید و تا فردا روی آمار قهرمان می‌نشیند.</div>'+
        '<div class="row">';
      for(const[id,b]of Object.entries(BLESS901))
        h+='<button class="btn" onclick="chooseOutsideGarden901('+
          d+',\''+id+'\')">'+b.icon+' '+b.name+'<br><small>'+
          b.text(d)+'</small></button>';
      h+='</div>';
    }
    h+=IT+'میدان محله و تابلوی کار: '+compass901(c.x,c.y)+
      '؛ نگهبان منطقه: '+compass901(warden.x,warden.y)+
      '؛ میدان مرکزی و بازارچه: '+compass901(OUT_W/2,OUT_H/2)+
      '؛ کارگاه دارا و مهرا: '+compass901(OUT_W/2+820,OUT_H-1080)+
      '؛ دروازه برگشت: '+compass901(OUT_W/2,OUT_H-420)+'.</div>';
    openPanel(h+closeBtn);
  }
  if(typeof window!=='undefined')
    window.chooseOutsideGarden901=function(d,id){
      if(typeof battle!=='undefined'&&battle)
        return toast('در نبرد برکت باغ برگزیده نمی‌شود.');
      if(!(d>=1&&d<=10)||!BLESS901[id])
        return toast('این برکت باغ وجود ندارد.');
      if(sanitize901())
        return toast('برکت امروز باغ از قبل برگزیده شده است.');
      S.outsideGarden901={day:day901(),district:d,id};
      if(typeof beep==='function')beep(990);
      toast(BLESS901[id].icon+' '+BLESS901[id].name+' از باغ '+
        DISTRICTS[d-1][0]+' تا فردا فعال شد.');
      hud();save();panel901(d);
    };
  /* physical gardens: shrine/lantern footprint solid, soft planting
     open, common centre and both lanes stay walkable */
  let static901=null,grid901=null;
  function build901(){
    if(static901)return static901;
    const out=[];
    for(let d=1;d<=10;d++){
      const c=centre901(d);
      out.push({type:'stone',x:c.x-105,y:c.y-35,size:96,r:22,
        seed:d*1000+51,district:d});
      out.push({type:'lantern',x:c.x-105,y:c.y-112,size:86,r:15,
        seed:d*1000+53,district:d});
      out.push({type:'flower',x:c.x-165,y:c.y+35,size:72,r:0,
        seed:d*1000+57,district:d});
      out.push({type:'grass',x:c.x-50,y:c.y+35,size:70,r:0,
        seed:d*1000+59,district:d});
    }
    static901=out;grid901=new Map();
    for(const p of out){
      const k=Math.floor(p.x/1000)+'_'+Math.floor(p.y/1000);
      if(!grid901.has(k))grid901.set(k,[]);
      grid901.get(k).push(p);
    }
    return out;
  }
  function near901(px,py,rad){
    build901();const out=[];
    for(let gx=Math.floor((px-rad)/1000);
        gx<=Math.floor((px+rad)/1000);gx++)
      for(let gy=Math.floor((py-rad)/1000);
          gy<=Math.floor((py+rad)/1000);gy++){
        const cell=grid901.get(gx+'_'+gy);if(!cell)continue;
        for(const p of cell)
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
      }
    return out;
  }
  const prevDepth901=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth901?prevDepth901():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near901(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>{drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed);
            if(p.type==='stone'&&dist(hero.x,hero.y,p.x,p.y)<560)
              label(p.x,p.y-118,GARDEN901[p.district-1][0],
                '#7affa8',19,true)}}); /* v902 shrine labelled, panel findable */
    return out;
  };
  const prevSolid901=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near901(px,py,90))
        if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid901(px,py);
  };
  const prevNear901=findNear,prevInteract901=interact;
  findNear=function(){
    const prev=prevNear901();
    if(scene!=='outside'||entranceAnim)return prev;
    /* person, errand post, landmark, house, workshop, gate and a
       plot you stand at win; the garden wins over the common board */
    /* v902 garden reachable: a nearer shrine wins over the common
       board, errand post and a plot merely nearby; a person, house,
       workshop, gate, landmark or the plot you stand in still win */
    if(prev&&!['outsideCommon898','outsideErrand899','plot']
        .includes(prev.type))return prev;
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++){
      const s=shrine901(d),dd=dist(hero.x,hero.y,s.x,s.y);
      if(dd<bd){bd=dd;best=d}
    }
    if(!best||bd>=195)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<120)return prev;
    if(prev&&prev.type==='outsideErrand899'&&prev.x!==undefined&&
       dist(hero.x,hero.y,prev.x,prev.y)<bd)return prev;
    const s=shrine901(best),q=sanitize901();
    return{type:'outsideGarden901',district:best,x:s.x,y:s.y,
      label:(q?'🌿 ':'✋ ')+GARDEN901[best-1][0]+
        ' — '+DISTRICTS[best-1][0]};
  };
  interact=function(){
    const n=findNear();
    if(n&&n.type==='outsideGarden901'){
      hero.actionT=.45;panel901(n.district);return;
    }
    return prevInteract901();
  };
  sanitize901();
  if(typeof window!=='undefined')window.__outsideGardens901={
    districts:10,physicalGardens:10,seasonal:true,
    dailyBlessing:true,blessings:3,heroStats:true,
    staticCached:true,spatialGrid:true,depthEntities:true,
    footprintCollision:true,softDetailOpen:true,pathsOpen:true,
    extraButton:false,newSql:false,detail:build901,
    near:near901,shrine:shrine901,panel:panel901,
    state:sanitize901};
})();
