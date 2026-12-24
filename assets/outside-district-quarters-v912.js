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
/* v912 outside-city categorized like the 10 danger regions:
   every housing district is divided into 5 named quarters
   (50 total, exactly like 10 danger regions x 5 areas), each
   quarter = 2 plot rows / 20 plots with its own physical
   entrance in the open lane gap between rows (stone posts,
   lanterns, identity props, banner label, centre open), its
   own identity/content name, and an entrance panel on the
   EXISTING interact button (no extra HUD/menu button) with
   quarter plots range, occupancy, houses, empty, nearest
   empty plot and directions to district entrance/common/
   garden/landmark. Place pill and minimap name the quarter.
   Separate depth entities; only drawn footprints solid; lane
   centre and plot gates open. No new state/SQL; rich-city
   v291 NOT applied; Eron resources untouched. */
(function(){
  const Q912=[
    ['ساحل بید','بیشه بلوط','چشمه سنگی','قایق‌خانه','دریاچه شمالی'],
    ['گلبرگ صبح','باغ زنبور','برکه شکوفه','پل گل','آبشار باغ'],
    ['واگن آهن','دهانه معدن','سنگ‌تراشان','ریل کهنه','قله چراغ'],
    ['ستون شکسته','غار پژواک','تالار کهن','مشعل‌داران','راز خرابه'],
    ['گندم طلایی','آفتابگردان','انبار دشت','جوی کشت','خرمن‌گاه'],
    ['اسکله نمک','بادبان سفید','بارانداز','فانوس بندر','موج آرام'],
    ['بید رود','پل آسیاب','نیزار','چرخ آب','دهانه رود'],
    ['دیوار نگهبان','چراغ راه','برج چشم','سنگر شمالی','دیده‌بان تاج'],
    ['گل شب‌تاب','بلور آبی','باغ نور','ستاره‌چمن','تالار بلور'],
    ['میدان تاج','باغ سلطنتی','تالار اشراف','خیابان فانوس','قصر خاکستر']
  ];
  const PROP912=['oak','flower','stone','log','lantern','barrel',
    'oak','pine','flower','bench'];
  const SOLID912={oak:24,pine:22,stone:30,log:34,lantern:16,
    barrel:24,bench:28,flower:0};
  const SIZE912={oak:180,pine:176,stone:104,log:112,lantern:102,
    barrel:62,bench:94,flower:84};
  function quarterAt912(px,py){
    const d=Math.min(5,Math.max(1,Math.floor(px/(OUT_W/5))+1))+
      (py<OUT_H/2?0:5),r=districtRect(d);
    const q=Math.min(5,Math.max(1,
      Math.floor((py-r.y-260)/1760)+1));
    return{district:d,quarter:q,name:Q912[d-1][q-1]};
  }
  function entrance912(d,q){
    const r=districtRect(d);
    return{x:r.x+2030,y:r.y+1140+(q-1)*1760};
  }
  function props912(d,q){
    const e=entrance912(d,q),out=[],type=PROP912[d-1];
    for(const s of[-1,1]){
      out.push({type:'stone',x:e.x+s*138,y:e.y,size:112,
        seed:d*1009+q*101+s,r:30});
      out.push({type:'lantern',x:e.x+s*92,y:e.y+30,size:102,
        seed:d*1013+q*103+s,r:16});
      out.push({type,x:e.x+s*205,y:e.y+8,size:SIZE912[type],
        seed:d*1019+q*107+s,r:SOLID912[type]||0});
      out.push({type:'flower',x:e.x+s*268,y:e.y+44,size:84,
        seed:d*1021+q*109+s,r:0});
    }
    return out;
  }
  const ALL912=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
    for(const p of props912(d,q))ALL912.push({...p,d,q});
  const near912=(px,py,rad)=>{ /* v918 analytic candidates, no 400-prop scan per probe/frame (walking FPS) */
    const out=[],dc=Math.floor(px/(OUT_W/5)),dr=py<OUT_H/2?0:1;
    for(let dci=Math.max(0,dc-1);dci<=Math.min(4,dc+1);dci++)
    for(let dri=Math.max(0,dr-1);dri<=Math.min(1,dr+1);dri++){
      const d=dri*5+dci+1,r=districtRect(d);
      if(px<r.x-rad||px>r.x+r.w+rad||py<r.y-rad||py>r.y+r.h+rad)continue;
      const q=Math.min(5,Math.max(1,Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++){
        const base=((d-1)*5+qq-1)*8;
        for(let i=0;i<8;i++){const p=ALL912[base+i];
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p)}
      }
    }return out};
  function compass912(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel912(d,q){
    const r=districtRect(d),lo=(q-1)*20+1,hi=q*20;
    const occupied=outsidePlots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const m=myPlot(),id=window.__outsideDistricts911;
    let h='<h2>🏡 منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]+
      '<br>محله '+fa(q)+' از ۵ — '+Q912[d-1][q-1]+'</h2>'+
      '<div class="sub">دسته‌بندی مثل مناطق خطر: هر منطقه '+
      '۵ محله با هویت و ورودی خودش دارد؛ این محله ۲ زمین فعال '+
      'از ۱۰ زمین فعال منطقه دارد.</div>';
    h+=IT+'هویت محله: <b>'+Q912[d-1][q-1]+'</b>'+
      (id&&id.identity?'<br>دسته منطقه: <b>'+
      id.identity[d-1][1]+'</b> — ورودی منطقه: <b>'+
      id.identity[d-1][2]+'</b> — نشانه: <b>'+
      id.identity[d-1][3]+'</b>':'')+
      '<br>محله‌های این منطقه: '+Q912[d-1].map((n,i)=>
      fa(i+1)+'. '+n).join(' — ')+'</div>';
    h+=IT+'قطعه گرفته‌شده: <b>'+fa(occupied.length)+' از '+fa(quarterPlots959(d,q).length)+'</b>'+
      ' — خانه ساخته‌شده: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی این محله: <b>قطعه '+
        fa(nearest)+'</b> ('+compass912(plotPos(d,nearest).x,
        plotPos(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>';
    h+=IT+'میدان محله و باغ فصلی: '+
      compass912(r.x+2030,r.y+4660)+
      '<br>میدان مرکزی و بازارچه: '+compass912(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass912(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass912(OUT_W/2,OUT_H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.</div>';
    openPanel(h+closeBtn);
  }
  const prevDepth912=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth912?prevDepth912():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function'){
      for(const p of near912(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
      for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
        const e=entrance912(d,q);
        if(Math.abs(hero.x-e.x)<1300&&Math.abs(hero.y-e.y)<1300)
          out.push({y:e.y+56,x:e.x,piece:true,f:()=>{
            if(dist(hero.x,hero.y,e.x,e.y)<1150)
              label(e.x,e.y-208,'🏡 محله '+fa(q)+' — '+
                Q912[d-1][q-1]+' — ۲ زمین فعال','#ffe9a8',32,true) /* v918 sign readable, never small/blurry */;
          }});
      }
    }
    return out;
  };
  const prevSolid912=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near912(px,py,90))
        if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid912(px,py);
  };
  const prevNear912=findNear,prevInteract912=interact;
  findNear=function(){
    const prev=prevNear912();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&prev.type!=='plot')return prev;
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
      const e=entrance912(d,q),dd=dist(hero.x,hero.y,e.x,e.y);
      if(dd<bd){bd=dd;best={d,q,e}}
    }
    if(!best||bd>=250)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<200)return prev;
    return{type:'outsideQuarter912',district:best.d,
      quarter:best.q,x:best.e.x,y:best.e.y,
      label:'✋ محله '+fa(best.q)+' — '+Q912[best.d-1][best.q-1]};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideQuarter912'){
      hero.actionT=.45;panel912(near.district,near.quarter);return;
    }
    return prevInteract912();
  };
  if(typeof window!=='undefined'){
    window.__outsideQuarterAt912=quarterAt912;
    window.__outsideDistrictQuarters912={
      districts:10,quartersPerDistrict:5,quarters:50,
      plotsPerQuarter:20,physicalEntrances:50,
      categorizedLikeDangerRegions:true,quarterPanel:true,
      placePillQuarter:true,minimapQuarters:true,
      depthEntities:true,footprintCollision:true,
      laneCentreOpen:true,extraButton:false,newSql:false,
      richCityV291Applied:false,names:Q912,
      quarterAt:quarterAt912,entrance:entrance912,
      props:props912,panel:panel912};
  }
})();
