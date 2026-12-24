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
/* v913 outside-city content like city/settlements/danger areas:
   every one of the 50 housing quarters (10 districts x 5, as
   10 danger regions x 5 areas) now has its own physical heart
   in the open lane band between its two plot rows -- identity
   feature, benches, lanterns, flowers and grass as separate
   depth entities with drawn-footprint collision only, lane and
   plot gates open -- plus its own content identity and a heart
   panel on the EXISTING interact button (no extra button):
   quarter content, occupancy/houses/empty, nearest empty plot,
   own plot and directions to quarter entrance, district
   entrance, common/garden, plaza, workshop and return gate.
   No new state/SQL; rich-city v291 NOT applied; Eron resources
   untouched. */
(function(){
  const CONTENT913=[
    ['نیمکت ساحل و چراغ قایق','سایه بلوط و میز چوبی','چشمه سنگی و گل وحشی','قایق‌خانه و بشکه آب','دریاچه شمالی و فانوس ساحل'],
    ['گلبرگ صبح و نیمکت باغ','باغ زنبور و گل عسل','برکه شکوفه و سنگ پل','پل گل و چراغ باغ','آبشار باغ و نیمکت خنک'],
    ['واگن آهن و چراغ معدن','دهانه معدن و سنگ آهن','سنگ‌تراشان و میز سنگی','ریل کهنه و تنه چوب','قله چراغ و نیمکت دیده‌بان'],
    ['ستون شکسته و مشعل کهن','غار پژواک و سنگ راز','تالار کهن و نیمکت سنگی','مشعل‌داران و چراغ راه','راز خرابه و بوته کهن'],
    ['گندم طلایی و نیمکت دشت','آفتابگردان و چراغ مزرعه','انبار دشت و بشکه خرمن','جوی کشت و پل چوبی','خرمن‌گاه و میز کشاورز'],
    ['اسکله نمک و بشکه بار','بادبان سفید و چراغ بندر','بارانداز و نیمکت ملوان','فانوس بندر و سنگ ساحل','موج آرام و گل ساحلی'],
    ['بید رود و نیمکت ساحل','پل آسیاب و چراغ رود','نیزار و گل رودخانه','چرخ آب و تنه بید','دهانه رود و سنگ آب'],
    ['دیوار نگهبان و چراغ راه','چراغ راه و نیمکت گشت','برج چشم و سنگ دیده‌بان','سنگر شمالی و حصار چوبی','دیده‌بان تاج و فانوس بلند'],
    ['گل شب‌تاب و چراغ نور','بلور آبی و سنگ نورانی','باغ نور و نیمکت بلور','ستاره‌چمن و گل شب','تالار بلور و فانوس آسمانی'],
    ['میدان تاج و نیمکت اشراف','باغ سلطنتی و گل تاج','تالار اشراف و چراغ قصر','خیابان فانوس و نیمکت سنگی','قصر خاکستر و باغ تاج']
  ];
  const SOLID913={oak:24,pine:22,stone:30,log:34,stump:28,bush:18,
    fence:26,lantern:16,bench:28,barrel:24,flower:0,grass:0,pebbles:0};
  const SIZE913={oak:185,pine:180,stone:112,log:118,stump:96,bush:96,
    fence:118,lantern:104,bench:96,barrel:64,flower:88,grass:80,pebbles:82};
  function heart913(d,q){
    const r=districtRect(d);
    return{x:r.x+(q%2?760:3336),y:r.y+1140+(q-1)*1760};
  }
  function feature913(d,q){
    const id=window.__outsideDistricts911;
    const types=id&&id.identity?id.identity[d-1][7]:
      ['oak','flower','stone','grass'];
    return q===5?'bench':types[q-1];
  }
  function props913(d,q){
    const h=heart913(d,q),out=[],type=feature913(d,q);
    out.push({type,x:h.x,y:h.y,size:SIZE913[type],
      seed:d*1201+q*131,r:SOLID913[type]||0});
    for(const s of[-1,1]){
      out.push({type:'bench',x:h.x+s*158,y:h.y+76,size:96,
        seed:d*1207+q*137+s,r:28});
      out.push({type:'lantern',x:h.x+s*108,y:h.y-58,size:104,
        seed:d*1213+q*139+s,r:16});
      out.push({type:'flower',x:h.x+s*218,y:h.y+38,size:88,
        seed:d*1217+q*149+s,r:0});
      out.push({type:'grass',x:h.x+s*72,y:h.y+112,size:80,
        seed:d*1223+q*151+s,r:0});
    }
    out.push({type:'pebbles',x:h.x,y:h.y+128,size:82,
      seed:d*1229+q*157,r:0});
    return out;
  }
  const ALL913=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
    for(const p of props913(d,q))ALL913.push({...p,d,q});
  const near913=(px,py,rad)=>{ /* v918 analytic candidates, no 450-prop scan per probe/frame (walking FPS) */
    const out=[],dc=Math.floor(px/(OUT_W/5)),dr=py<OUT_H/2?0:1;
    for(let dci=Math.max(0,dc-1);dci<=Math.min(4,dc+1);dci++)
    for(let dri=Math.max(0,dr-1);dri<=Math.min(1,dr+1);dri++){
      const d=dri*5+dci+1,r=districtRect(d);
      if(px<r.x-rad||px>r.x+r.w+rad||py<r.y-rad||py>r.y+r.h+rad)continue;
      const q=Math.min(5,Math.max(1,Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++){
        const base=((d-1)*5+qq-1)*9;
        for(let i=0;i<9;i++){const p=ALL913[base+i];
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p)}
      }
    }return out};
  function compass913(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel913(d,q){
    const r=districtRect(d),lo=(q-1)*20+1,hi=q*20;
    const quarters=window.__outsideDistrictQuarters912;
    const qname=quarters?quarters.names[d-1][q-1]:'';
    const occupied=outsidePlots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const m=myPlot(),e=quarters?quarters.entrance(d,q):heart913(d,q);
    let h='<h2>💛 قلب محله '+fa(q)+' — '+qname+
      '<br>منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]+'</h2>'+
      '<div class="sub">هر محله مثل هر محدوده مناطق خطر قلب و '+
      'محتوای خودش را دارد؛ ۲ زمین فعال از ۱۰ زمین فعال منطقه.</div>';
    h+=IT+'محتوای این قلب: <b>'+CONTENT913[d-1][q-1]+'</b>'+
      '<br>محتوای پنج محله این منطقه: '+
      CONTENT913[d-1].map((n,i)=>fa(i+1)+'. '+n).join(' — ')+
      '</div>';
    h+=IT+'قطعه گرفته‌شده: <b>'+fa(occupied.length)+' از '+fa(quarterPlots959(d,q).length)+'</b>'+
      ' — خانه ساخته‌شده: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b> ('+compass913(plotPos(d,nearest).x,
        plotPos(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>';
    h+=IT+'ورودی همین محله: '+compass913(e.x,e.y)+
      '<br>میدان محله و باغ فصلی منطقه: '+
      compass913(r.x+2030,r.y+4660)+
      '<br>میدان مرکزی و بازارچه: '+compass913(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass913(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass913(OUT_W/2,OUT_H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.</div>';
    openPanel(h+closeBtn);
  }
  const prevDepth913=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth913?prevDepth913():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function'){
      for(const p of near913(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
      const quarters=window.__outsideDistrictQuarters912;
      for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
        const h=heart913(d,q);
        if(Math.abs(hero.x-h.x)<1300&&Math.abs(hero.y-h.y)<1300)
          out.push({y:h.y+64,x:h.x,piece:true,f:()=>{
            if(dist(hero.x,hero.y,h.x,h.y)<640)
              label(h.x,h.y-206,'💛 قلب محله '+fa(q)+' — '+
                (quarters?quarters.names[d-1][q-1]:'')+' — '+
                CONTENT913[d-1][q-1],'#ffe9a8',27,true);
          }});
      }
    }
    return out;
  };
  const prevSolid913=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near913(px,py,90))
        if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid913(px,py);
  };
  const prevNear913=findNear,prevInteract913=interact;
  findNear=function(){
    const prev=prevNear913();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&prev.type!=='plot'&&
       prev.type!=='outsideQuarter912')return prev;
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
      const h=heart913(d,q),dd=dist(hero.x,hero.y,h.x,h.y);
      if(dd<bd){bd=dd;best={d,q,h}}
    }
    if(!best||bd>=250)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<=bd)return prev;
    return{type:'outsideQuarterHeart913',district:best.d,
      quarter:best.q,x:best.h.x,y:best.h.y,
      label:'✋ قلب محله '+fa(best.q)+' — '+
        CONTENT913[best.d-1][best.q-1]};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideQuarterHeart913'){
      hero.actionT=.45;panel913(near.district,near.quarter);return;
    }
    return prevInteract913();
  };
  if(typeof window!=='undefined')
    window.__outsideQuarterHearts913={
      districts:10,quartersPerDistrict:5,quarters:50,
      physicalHearts:50,contentPerQuarter:1,
      categorizedLikeDangerRegions:true,heartPanel:true,
      depthEntities:true,footprintCollision:true,
      laneOpen:true,plotGatesOpen:true,extraButton:false,
      newSql:false,richCityV291Applied:false,
      content:CONTENT913,heart:heart913,props:props913,
      panel:panel913};
})();
