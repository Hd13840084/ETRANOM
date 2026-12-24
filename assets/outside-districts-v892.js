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
/* v892 outside-city completion: every housing district is a living,
   readable place, not only a palette and plots. A physical district
   warden and a waystone stand at the open lane crossing of each of
   the 10 districts; talking to the warden (existing NPC interaction,
   no extra HUD/menu button) shows the district identity, landmark,
   water, occupancy, nearest empty plot and the exact house flow.
   Plot panels now tell the full truth: district, landmark, owner,
   house/stage, claim cost, next plan and where carpenter/architect
   are. Claim/upgrade/ash-home actions stay in the existing panel
   rows and physical places. No new SQL/state. */
(function(){
  const INFO892=[
    ['⚓ اسکله دریاچه','دریاچه در گذر میان ردیف‌های قطعه است؛ عرشه اسکله قابل راه‌رفتن و بدنه قایق جامد است.'],
    ['🌸 باغ شکوفه و آبشار','باغ شکوفه و آبشار شکوفه نشانه این منطقه‌اند؛ صخره آبشار جامد و مسیر دورش باز است.'],
    ['⛏️ معدن آهن سرد','معدن نشانه تپه‌هاست؛ جلوی بدنه معدن جامد و مسیر دورش باز است.'],
    ['🗿 خرابه و غار','خرابه و غار نشانه این منطقه‌اند؛ جلوی بدنه خرابه جامد و مسیر دورش باز است.'],
    ['🌾 انبار مزرعه','ردیف‌های کشت قابل راه‌رفتن‌اند و انبار مزرعه ورودی باز دارد.'],
    ['⛵ بندر و قایق‌ها','دریا شرق آخرین حصار است؛ اسکله بندر قابل راه‌رفتن و بدنه قایق‌ها جامد است.'],
    ['🌾 آسیاب رود و پل رود','رود در گذر میان قطعه‌هاست؛ عرشه پل قابل راه‌رفتن و نرده‌هایش جامد است.'],
    ['🗼 برج دیده‌بانی','پایه برج جامد است و مسیر دور برج باز می‌ماند.'],
    ['🔮 بلورهای آسمانی','پایه بلورها جامد است و مسیر میان آن‌ها باز می‌ماند.'],
    ['👑 تاج خاکستر','تاج خاکستر نشانه پایانی بیرون شهر است و ورودی جلوی آن باز است.']
  ];
  const spot892=d=>{
    const r=districtRect(d);
    return{x:r.x+2030,y:r.y+(d===1?820:d===7?900:1140)};
  };
  const sign892=d=>{const s=spot892(d);return{x:s.x-175,y:s.y+8}};
  for(let d=1;d<=10;d++){
    const id='outside-warden-'+d;
    if(npcs.some(n=>n.b.id===id))continue;
    const s=spot892(d);
    npcs.push({b:{id,name:'منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0],
      npc:'نگهبان '+DISTRICTS[d-1][0],icon:'🏡',acc:'#ffd75e',
      infoOnly:true,desc:INFO892[d-1][1]},scene:'outside',
      x:s.x,y:s.y,home:s.x,homeY:s.y,t:d*.7,phase:d,
      px:s.x,py:s.y,dir:d%2?1:-1,seed:hash(d*31,892),
      tempo:.92,range:18});
  }
  const occ892=(d,p)=>outsidePlots.find(v=>v.district===d&&v.plot===p);
  function districtState892(d){
    const occupied=outsidePlots.filter(v=>v.district===d);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyPlots959(d)){ /* v959 */
      if(occ892(d,p))continue;
      const q=plotPos(d,p),dd=dist(hero.x,hero.y,q.x,q.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    return{occupied:occupied.length,houses,empty:emptyPlots959(d).length,
      nearest,nearestDist:nearest?Math.round(nd):0};
  }
  function compass892(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function flow892(){
    return 'روند خانه: قطعه را همین‌جا بخر، پیش <b>دارا نجار و مهرا معمار</b> شرق دروازه برگشت به شهر خاکستر برو، یکی از ۲۰ ساختمان را انتخاب کن، مواد هر یک از پنج مرحله را جدا به قطعه‌ات ببر و همان‌جا تحویل بده و بساز.';
  }
  function warden892(d){
    const st=districtState892(d),m=myPlot();
    let h='<h2>🏡 نگهبان '+DISTRICTS[d-1][0]+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰ — ۱۰ زمین فعال؛ نشانه: <b>'+
      INFO892[d-1][0]+'</b>. '+INFO892[d-1][1]+'</div>';
    h+=IT+'قطعه گرفته‌شده: <b>'+fa(st.occupied)+' از '+fa(activePlots959(d).length)+'</b> — خانه ساخته‌شده: <b>'+
      fa(st.houses)+'</b> — قطعه خالی: <b>'+fa(st.empty)+'</b>'+
      (st.nearest?'<br>نزدیک‌ترین قطعه خالی به تو: <b>قطعه '+fa(st.nearest)+
        '</b> ('+compass892(plotPos(d,st.nearest).x,plotPos(d,st.nearest).y)+
        ')؛ با راه رفتن به آن برس و کنار حصارش تعامل کن.':'')+'</div>';
    if(m){
      const q=plotPos(m.district,m.plot);
      h+=IT+'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+fa(m.plot)+
        '</b> ('+compass892(q.x,q.y)+')'+
        (m.type?' — '+HOUSE_TYPES[m.type-1]:' — زمین خالی، هنوز نقشه‌ای ساخته نشده')+
        '.</div>';
    }else h+=IT+'هنوز قطعه‌ای نداری؛ هر بازیکن فقط یک قطعه در هر ۱۰ منطقه می‌گیرد.</div>';
    h+=IT+flow892()+'<br>کارگاه نجار و معمار: '+
      compass892(OUT_W/2+820,OUT_H-1080)+
      '؛ میدان مرکزی و بازارچه: '+compass892(OUT_W/2,OUT_H/2)+
      '؛ دروازه برگشت: '+compass892(OUT_W/2,OUT_H-420)+'.</div>';
    openPanel(h+closeBtn);
  }
  const prevNpcPanel892=npcPanel;
  npcPanel=function(b){
    const m=b&&/^outside-warden-(\d+)$/.exec(b.id||'');
    if(m)return warden892(+m[1]);
    return prevNpcPanel892(b);
  };
  const prevShowPlot892=showPlot;
  showPlot=function(d,p){
    if(typeof isActivePlot959==='function'&&
       !isActivePlot959(d,p))
      return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
    const occ=occ892(d,p),m=myPlot();
    const mine=m&&m.district===d&&m.plot===p;
    const build=mine&&typeof houseBuildState253==='function'?
      houseBuildState253():null;
    /* active construction and empty own plot keep the exact physical
       build/workshop flow from v891 */
    if(mine&&(!m.type||(build&&!build.complete&&build.type)))
      return prevShowPlot892(d,p);
    const st=districtState892(d),q=plotPos(d,p);
    let h='<h2>🏡 '+DISTRICTS[d-1][0]+' — قطعه '+fa(p)+'</h2>'+
      '<div class="sub">منطقه خانه '+fa(d)+' از ۱۰؛ نشانه منطقه: <b>'+
      INFO892[d-1][0]+'</b>. '+INFO892[d-1][1]+
      '<br>قطعه‌های این منطقه: '+fa(st.occupied)+' گرفته‌شده، '+
      fa(st.houses)+' خانه ساخته‌شده، '+fa(st.empty)+' خالی.</div>';
    if(occ&&!mine){
      h+=IT+'خانه <b>'+escHtml(occ.hero_name||'بازیکن')+'</b> — '+
        (occ.house_type>0?HOUSE_TYPES[occ.house_type-1]+
          ' (سطح لازم '+fa(houseLevel(occ.house_type))+')':
          'زمین خالی، هنوز خانه‌ای ساخته نشده')+
        '. حیاط از بیرون قابل بازدید است؛ داخل خانه دیگران نمی‌شوی و چیزی از آن برداشته نمی‌شود.</div>';
    }else if(mine){
      const t=m.type||0;
      h+=IT+'خانه تو: <b>'+HOUSE_TYPES[t-1]+'</b> — سطح لازم '+
        fa(houseLevel(t))+'؛ با خانه خاکستر یکی است و آتشدان، انبار روح و باغ همان‌جا کار می‌کند.</div>';
      h+='<div class="row"><button class="btn gold" onclick="showAshHome()">🔥 خانه خاکستر من</button></div>';
      h+=IT+'داخل خانه‌ات قابل راه رفتن است: آتشدان، انبار روح، تالار غنیمت و باغچه و استراحت همان‌جا هستند؛ از حلقه طلایی جلوی خانه وارد شو.</div>';
      h+='<div class="row"><button class="btn" onclick="enterOwnHouse894()">⬆️ ورود به خانه‌ام</button></div>'; /* v894 physical own-house interior */
      if(t<20){
        h+=IT+'ساختمان بعدی: <b>'+HOUSE_TYPES[t]+'</b> — سطح '+
          fa(houseLevel(t+1))+'؛ نقشه فقط پیش دارا در کارگاه شرق دروازه برگشت انتخاب می‌شود و پنج مرحله‌اش مواد جدا دارد'+
          (typeof houseMatsText253==='function'?
            ':<br>'+[1,2,3,4,5].map(s=>'مرحله '+fa(s)+' '+
              houseStageName253(s)+': '+houseMatsText253(t+1,s)).join('<br>'):'')+
          '</div>';
        h+='<div class="row"><button class="btn" onclick="upgradeHouse()">🪚 نقشه ساختمان بعدی پیش نجار</button></div>';
      }else h+=IT+'👑 قصر تاج خاکستر؛ بالاتر از این نیست.</div>';
    }else if(m){
      const oq=plotPos(m.district,m.plot);
      h+=IT+'این قطعه خالی است، ولی قطعه تو <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b> است ('+compass892(oq.x,oq.y)+
        ')؛ هر بازیکن فقط یک قطعه می‌گیرد.</div>';
    }else{
      h+=IT+'قطعه خالی است. گرفتن قطعه <b>🪙 '+fa(houseCost(1))+
        '</b> است و خانه‌ای خودکار ساخته نمی‌شود؛ بعد پیش دارا و مهرا یکی از ۲۰ ساختمان را انتخاب می‌کنی و در پنج مرحله با مواد جدا می‌سازی.</div>';
      h+='<div class="row"><button class="btn gold" onclick="claimPlot('+d+','+p+')">🏡 گرفتن این قطعه — 🪙 '+fa(houseCost(1))+'</button></div>';
    }
    h+=IT+flow892()+'<br>از اینجا کارگاه: '+
      compass892(OUT_W/2+820,OUT_H-1080)+'؛ میدان مرکزی: '+
      compass892(OUT_W/2,OUT_H/2)+'.</div>';
    openPanel(h+closeBtn);
  };
  function drawSign892(d){
    const s=sign892(d);
    if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt('stone',s.x,s.y,118,d*3+1);
      drawEnvSpriteAt('lantern',s.x+74,s.y+18,96,d*5+2);
      drawEnvSpriteAt(d%2?'flower':'grass',s.x-76,s.y+30,84,d*7+3);
    }
    if(dist(hero.x,hero.y,s.x,s.y)<980)
      label(s.x,s.y-150,'🏡 منطقه '+fa(d)+' — '+DISTRICTS[d-1][0]+
        ' — '+INFO892[d-1][0],'#ffe9a8',23,true);
  }
  const prevExtra892=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevExtra892?prevExtra892():[];
    if(scene==='outside')for(let d=1;d<=10;d++){
      const s=sign892(d);
      if(Math.abs(hero.x-s.x)<1500&&Math.abs(hero.y-s.y)<1500)
        out.push({y:s.y,x:s.x,piece:true,f:()=>drawSign892(d)});
    }
    return out;
  };
  const prevSolid892=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      const d=typeof outDistrictAt==='function'?outDistrictAt(px,py):0;
      if(d){const s=sign892(d);
        if(dist(px,py,s.x,s.y)<30||dist(px,py,s.x+74,s.y+18)<15)
          return true}
    }
    return prevSolid892(px,py);
  };
  window.__outsideDistricts892={districts:10,wardens:10,waystones:10,
    physical:true,occupancy:true,nearestEmpty:true,plotDetail:true,
    houseFlow:true,depthEntity:true,signCollision:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
