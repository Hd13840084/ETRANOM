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
/* v914 outside-city living quarters, exactly like the city,
   settlements and danger-region centres: every one of the 50
   housing quarters (10 districts x 5) has its own named living
   heart keeper beside its v913 heart. Keepers walk, talk and
   work with the same anime NPC family/scale, are separate depth
   entities drawn only near the hero (FPS), collide only with
   their real body, and talk on the EXISTING interact button:
   quarter identity/content, Tehran-day line, occupancy/houses/
   empty, nearest empty plot, own plot and directions to the
   quarter entrance, heart, common/garden, plaza, workshop and
   return gate. Also fixes the unclosed v911 script tag that
   swallowed the whole v912 quarter script as inline text, so
   the 50 quarter entrances/names/minimap actually load.
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  const PEOPLE914=[
    [['آریا','قایق‌بان ساحل بید'],['نیلوفر','باغبان بیشه بلوط'],
     ['پارسا','نگهبان چشمه سنگی'],['دریا','قایق‌ساز قایق‌خانه'],
     ['سام','فانوس‌بان دریاچه شمالی']],
    [['بهار','باغبان گلبرگ صبح'],['ترانه','زنبوردار باغ زنبور'],
     ['یاسمن','نگهبان برکه شکوفه'],['امید','پل‌بان پل گل'],
     ['شیرین','باغبان آبشار باغ']],
    [['کوروش','واگن‌بان واگن آهن'],['لیلا','نگهبان دهانه معدن'],
     ['رستم','سنگ‌تراش محله'],['آناهیتا','ریل‌بان ریل کهنه'],
     ['بهمن','دیده‌بان قله چراغ']],
    [['سیاوش','نگهبان ستون شکسته'],['گلنار','رازبان غار پژواک'],
     ['داریوش','خادم تالار کهن'],['پری','مشعل‌دار محله'],
     ['خشایار','رازبان خرابه']],
    [['رویا','کشاورز گندم طلایی'],['فرهاد','نگهبان آفتابگردان'],
     ['مهتاب','انباردار دشت'],['امیدرضا','جوی‌بان جوی کشت'],
     ['سارا','خرمن‌بان خرمن‌گاه']],
    [['کیان','اسکله‌بان اسکله نمک'],['رها','بادبان‌دوز بادبان سفید'],
     ['مهر','باراندازبان محله'],['آریا','فانوس‌بان بندر'],
     ['نیلوفر','ساحل‌بان موج آرام']],
    [['پارسا','بیدبان بید رود'],['دریا','آسیاب‌بان پل آسیاب'],
     ['سام','نیزاربان محله'],['بهار','چرخ‌بان چرخ آب'],
     ['ترانه','رودبان دهانه رود']],
    [['یاسمن','دیواربان دیوار نگهبان'],['امید','چراغ‌بان چراغ راه'],
     ['شیرین','دیده‌بان برج چشم'],['کوروش','سنگربان سنگر شمالی'],
     ['لیلا','دیده‌بان تاج']],
    [['رستم','گل‌بان گل شب‌تاب'],['آناهیتا','بلوربان بلور آبی'],
     ['بهمن','باغبان باغ نور'],['سیاوش','ستاره‌بان ستاره‌چمن'],
     ['گلنار','خادم تالار بلور']],
    [['داریوش','میدان‌دار میدان تاج'],['پری','باغبان باغ سلطنتی'],
     ['خشایار','خادم تالار اشراف'],['رویا','فانوس‌بان خیابان فانوس'],
     ['فرهاد','دربان قصر خاکستر']]
  ];
  const hearts=window.__outsideQuarterHearts913;
  const quarters=window.__outsideDistrictQuarters912;
  function keeper914(d,q){
    const h=hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
    const person=PEOPLE914[d-1][q-1];
    const qname=quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
    const name=person[0]+' — '+person[1];
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW[name]=((d-1)*5+(q-1))%10;
    return{b:{id:'outside-quarter-keeper-'+d+'-'+q,
        name:'قلب محله '+fa(q)+' — '+qname,npc:name,icon:'🧑',
        acc:'#ffe9a8',infoOnly:true,desc:person[1]},
      scene:'outside',district:d,quarter:q,
      x:h.x,y:h.y+150,home:h.x,homeY:h.y+150,
      t:(d*5+q)*.37,phase:(d+q)%7,px:h.x,py:h.y+150,
      dir:q%2?1:-1,seed:hash(d*101+q*17,914),
      tempo:.9+((d+q)%5)*.03,range:52};
  }
  const KEEPERS914=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
    KEEPERS914.push(keeper914(d,q));
  function compass914(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function keeperState1244(d,q){
    S.npc1244=S.npc1244&&typeof S.npc1244==='object'?S.npc1244:{};
    const day=typeof tehranDay==='function'?tehranDay():0;
    const raw=S.npc1244['keeper-'+d+'-'+q]||'';
    const parts=String(raw).split(':');
    if(+parts[0]!==day)return{day,service:false,quest:''};
    return{day,service:parts[1]==='1',quest:parts[2]||''};
  }
  function keeperSave1244(d,q,st){
    S.npc1244=S.npc1244&&typeof S.npc1244==='object'?S.npc1244:{};
    S.npc1244['keeper-'+d+'-'+q]=
      st.day+':'+(st.service?'1':'0')+':'+(st.quest||'');
    save();
  }
  function keeperOf1244(d,q){
    return KEEPERS914.find(k=>k.district===d&&k.quarter===q);
  }
  if(typeof window!=='undefined'){
    window.keeperService1244=function(d,q){
      const k=keeperOf1244(d,q);if(!k)return;
      const st=keeperState1244(d,q);
      if(st.service)return toast('بستهٔ راه امروز این نگهبان را گرفته‌ای.');
      if((S.pot||0)>=9999&&S.mp>=maxMp())
        return toast('معجون و مانایت کامل‌اند؛ سکه هدر نمی‌رود.');
      if(S.coins<12)return toast('۱۲ سکه لازم است.');
      S.coins-=12;S.pot=Math.min(9999,(S.pot||0)+1);S.mp=maxMp();
      st.service=true;keeperSave1244(d,q,st);hud();beep(880);
      toast('🧺 بستهٔ راه محله گرفتی؛ یک معجون و مانای کامل.');
      panel914(k);
    };
    window.keeperQuest1244=function(d,q){
      const k=keeperOf1244(d,q);if(!k)return;
      const st=keeperState1244(d,q);
      if(st.quest==='done')
        return toast('مأموریت امروز این نگهبان تمام شده است.');
      if(!st.quest){st.quest='active';keeperSave1244(d,q,st);
        toast('📜 تا ورودی همین محله برو و پیش نگهبان برگرد.');
        return panel914(k)}
      if(st.quest==='active')
        return toast('هنوز به ورودی محله نرسیده‌ای؛ راهنمای پنل نگهبان جهت را نشان می‌دهد.');
      st.quest='done';keeperSave1244(d,q,st);
      const coins=typeof coinGot==='function'?coinGot(45):45;
      const xp=typeof gainXp==='function'?gainXp(30):30;
      S.coins=Math.min(999999999,(S.coins||0)+coins);save();hud();
      beep(990);toast('🏆 مأموریت نگهبان تمام شد: 🪙 '+
        fa(coins)+' و ⭐ '+fa(xp));
      panel914(k);
    };
  }
  function panel914(k){
    const d=k.district,q=k.quarter,r=districtRect(d);
    const lo=(q-1)*20+1,hi=q*20;
    const qname=quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
    const content=hearts?hearts.content[d-1][q-1]:qname;
    const occupied=outsidePlots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const day=typeof tehranDay==='function'?tehranDay():0;
    const lines=[
      'امروز قلب محله را جارو و چراغ‌هایش را تازه کرده‌ام؛ نیمکت‌ها برای همسایه‌هاست.',
      'امروز از ورودی محله تا قلبش قدم زدم؛ راه و دروازه قطعه‌ها بازند.',
      'امروز خبر خانه‌های تازه محله را از ساکن‌ها شنیدم؛ حیاط‌ها زنده‌تر شده‌اند.',
      'امروز نگهبان منطقه سر زد؛ میدان محله و باغ فصلی هر دو سر جایشان‌اند.'];
    const m=myPlot();
    const e=quarters?quarters.entrance(d,q):{x:r.x+2030,y:k.homeY-150};
    let h='<h2>🧑 '+k.b.npc+'</h2><div class="sub">«من نگهبان '+
      'قلب محله '+fa(q)+' — '+qname+' در منطقه خانه '+fa(d)+
      '، '+DISTRICTS[d-1][0]+' هستم. محتوای قلب ما: <b>'+
      content+'</b>. '+lines[(day+d+q)%lines.length]+'»</div>';
    h+=IT+'زمین‌های فعال این محله: <b>'+quarterPlots959(d,q).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+' از '+fa(quarterPlots959(d,q).length)+'</b>'+
      ' — خانه ساخته‌شده: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b> ('+compass914(plotPos(d,nearest).x,
        plotPos(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>';
    h+=IT+'ورودی همین محله: '+compass914(e.x,e.y)+
      '<br>میدان محله و باغ فصلی منطقه: '+
      compass914(r.x+2030,r.y+4660)+
      '<br>میدان مرکزی و بازارچه: '+compass914(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass914(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass914(OUT_W/2,OUT_H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.</div>';
    /* v1244 every quarter keeper beside own heart has a real
       daily service + quest, not guidance text only */
    const st1244=keeperState1244(d,q);
    h+=IT+'🧺 خدمت امروز نگهبان: بستهٔ راه محله (معجون و مانا) — 🪙 ۱۲'+
      (st1244.service?' — ✅ امروز گرفته‌ای':'')+'</div>'+
      '<div class="row"><button class="btn gold" '+
      'onclick="keeperService1244('+d+','+q+')">'+
      '🧺 گرفتن بستهٔ راه محله</button></div>';
    h+=IT+'📜 مأموریت نگهبان: تا ورودی همین محله برو و برگرد؛ '+
      'جایزه 🪙 ۴۵ و ⭐ ۳۰ تجربه — '+
      (st1244.quest==='done'?'✅ امروز تمام شده':
       st1244.quest==='ready'?'✅ آمادهٔ تحویل':
       st1244.quest==='active'?'در حال انجام':'هنوز نگرفته‌ای')+
      '</div><div class="row"><button class="btn gold" '+
      'onclick="keeperQuest1244('+d+','+q+')">'+
      (st1244.quest==='ready'?'تحویل مأموریت نگهبان':
       st1244.quest==='active'?'مأموریت در حال انجام است':
       st1244.quest==='done'?'مأموریت امروز تمام شده':
       'قبول مأموریت نگهبان')+'</button></div>';
    openPanel(h+closeBtn);
  }
  /* live v913: hearts/entrances read identical and empty.
     Each quarter heart and entrance now also carries a large
     district-identity totem pair (own prop type per district/
     quarter, separate depth entities, drawn footprint only,
     lane centre and plot gates open) so identity is visible
     in the world, not only in panel text. */
  const TOTEM914=['oak','flower','stone','stump','fence',
    'barrel','log','pine','flower','lantern'];
  const TOTEM_R914={oak:24,pine:22,stone:30,log:34,stump:28,
    fence:26,barrel:24,lantern:16,flower:0};
  function totems914(){
    const out=[];
    for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
      const h=hearts?hearts.heart(d,q):
        {x:districtRect(d).x+(q%2?760:3336),
         y:districtRect(d).y+1140+(q-1)*1760};
      const e=quarters?quarters.entrance(d,q):
        {x:districtRect(d).x+2030,y:h.y};
      const type=TOTEM914[d-1];
      for(const s of[-1,1]){
        out.push({type,x:h.x+s*302,y:h.y+18,size:168,
          seed:d*1301+q*151+s,r:TOTEM_R914[type]||0});
        out.push({type:'flower',x:h.x+s*302,y:h.y+96,size:92,
          seed:d*1307+q*157+s,r:0});
        out.push({type,x:e.x+s*338,y:e.y+14,size:164,
          seed:d*1313+q*163+s,r:TOTEM_R914[type]||0});
      }
    }
    return out;
  }
  const TOTEMS914=totems914();
  /* live v913: hero hidden behind fence/pillar. Solid props in
     front of the hero fade harder (sprite and its shadow), so
     the body, ring and label stay readable exactly like city
     building pieces. */
  if(typeof drawEnvSpriteAt==='function'){
    const prevDraw914=drawEnvSpriteAt;
    drawEnvSpriteAt=function(type,px,py,size,seed){
      const behind=typeof hero!=='undefined'&&hero.y<py-2&&
        hero.y>py-size*.95&&Math.abs(hero.x-px)<size*.46;
      if(!behind||!['fence','stone','lantern','bench',
          'barrel','log','stump','oak','pine','bush']
          .includes(type))
        return prevDraw914(type,px,py,size,seed);
      x.save();x.globalAlpha=.45;
      const done=prevDraw914(type,px,py,size,seed);
      x.restore();return done;
    };
  }
  const prevDepth914=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth914?prevDepth914():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of TOTEMS914)
        if(Math.abs(hero.x-p.x)<980&&Math.abs(hero.y-p.y)<980)
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    if(scene==='outside'&&typeof drawNpc==='function')
      for(const k of KEEPERS914)
        if(Math.abs(hero.x-k.home)<980&&
           Math.abs(hero.y-k.homeY)<980)
          out.push({y:k.homeY,x:k.home,piece:true,
            f:()=>drawNpc(k)});
    return out;
  };
  const prevSolid914=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++){
        const base=((d-1)*5+qq-1)*6;
        for(let i=0;i<6;i++){
          const p=TOTEMS914[base+i];
          if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
             dist(px,py,p.x,p.y)<p.r)return true;
        }
        const k=KEEPERS914[(d-1)*5+qq-1];
        if(Math.abs(px-k.home)>140||Math.abs(py-k.homeY)>90)
          continue;
        const st=npcState(k);k.x=st.x;k.y=st.y;k.dir=st.dir;
        if(dist(px,py,k.x,k.y)<21)return true;
      }
    }
    return prevSolid914(px,py);
  };
  const prevNear914=findNear,prevInteract914=interact;
  findNear=function(){
    /* v1244 keeper quest objective at own quarter entrance */
    if(scene==='outside'&&quarters){
      for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
        const st=keeperState1244(d,q);
        if(st.quest!=='active')continue;
        const e=quarters.entrance(d,q);
        if(dist(hero.x,hero.y,e.x,e.y)<240){
          st.quest='ready';keeperSave1244(d,q,st);
          toast('✅ به ورودی محله رسیدی؛ پیش نگهبان قلب محله برگرد.');
          beep(990);
        }
      }
    }
    const prev=prevNear914();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&!['plot','outsideQuarter912',
        'outsideQuarterHeart913','outsideEntrance911']
        .includes(prev.type))return prev;
    let best=null,bd=1e18;
    for(const k of KEEPERS914){
      if(Math.abs(hero.x-k.home)>280||
         Math.abs(hero.y-k.homeY)>280)continue;
      const st=npcState(k);k.x=st.x;k.y=st.y;k.dir=st.dir;
      const dd=dist(hero.x,hero.y,k.x,k.y);
      if(dd<bd){bd=dd;best=k}
    }
    if(!best||bd>=190)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<bd-24)return prev;
    return{type:'outsideQuarterKeeper914',keeper:best,
      district:best.district,quarter:best.quarter,
      x:best.x,y:best.y,label:'✋ صحبت با '+best.b.npc};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideQuarterKeeper914'){
      hero.actionT=.45;panel914(near.keeper);return;
    }
    return prevInteract914();
  };
  window.__outsideQuarterKeepers914={
    districts:10,quartersPerDistrict:5,quarters:50,
    livingKeepers:50,namedKeepers:50,identityTotems:300,heroBehindFade:true,bigQuarterSigns:true,quarterScriptLoaded:!!quarters,
    categorizedLikeDangerRegions:true,keeperPanel:true,
    depthEntities:true,bodyCollision:true,nearOnlyDraw:true,
    laneOpen:true,plotGatesOpen:true,extraButton:false,
    newSql:false,richCityV291Applied:false,
    people:PEOPLE914,keepers:KEEPERS914,panel:panel914};
})();
