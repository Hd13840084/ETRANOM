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
/* v893 outside-city living completion: the plaza and the 10 housing
   districts are inhabited, not only plots and landmarks. The 8 real
   plaza stalls get distinct vendor panels (goods, Tehran-day line,
   exact directions to the physical system that owns the service);
   4 plaza residents and 1 resident per district walk their lane and
   talk about their district, occupancy and the house flow; 3 living
   cats wander plaza/workshop/gate with footprint collision. Yard
   detail (bench/barrel/bush/flower by district) is drawn in
   outside-rich-v223 near only with footprint collision. No fake
   buy/spend, no extra HUD/menu button, no new SQL/state. */
(function(){
  const STALL893=[
    ['نان','🍞','نان تازه، نان جو و کلوچه خاکستر','گرسنگی راه را همین‌جا می‌خوابانم؛ برای معجون و درمان واقعی پیش نارا در درمانگاه شهر خاکستر برو.'],
    ['میوه','🍎','سیب باغ، انگور و میوه خشک','میوه امروز از باغ شکوفه آمده؛ برای فروش غنیمت و ماده پیش رن در بازار شهر خاکستر برو.'],
    ['پارچه','🧵','پارچه، شنل سبک و نخ کهن','پارچه خوب برای خانه باغی است؛ نقشه ساختمان فقط پیش دارا نجار در کارگاه شرق دروازه برگشت انتخاب می‌شود.'],
    ['ابزار','🔨','چکش، میخ، اره و ابزار ساخت','ابزار ساخت خانه اینجاست، ولی مواد هر پنج مرحله را خودت به قطعه‌ات می‌بری و همان‌جا تحویل می‌دهی.'],
    ['گل','🌸','گل تازه، نهال و بذر باغچه','حیاط خانه‌ات با گل زنده می‌شود؛ باغ خانه خاکستر پیش نیما در روت‌وود و در خانه خودت کار می‌کند.'],
    ['عسل','🍯','عسل، موم و شربت عسل','عسل امروز از زنبورداری سورین در روت‌وود است؛ پیش خودش مأموریت و خدمت واقعی دارد.'],
    ['سنگ','🪨','سنگ تراشیده، آجر و ملات','سنگ مرحله پی و دیوار را از معدن و سنگ‌تراشی آیرونهالو هم می‌شود آورد؛ کوره و تعمیر پیش برام و روهاست.'],
    ['کتاب','📖','کتاب نقشه، دفتر خانه و افسانه تاج','دفتر خانه‌ها اینجاست؛ اطلس جهان و مأموریت‌ها در نقشه و پنل مأموریت خودت کامل آمده‌اند.']
  ];
  const RES893=[
    ['رها','ساکن میدان','هر صبح کنار فواره قدم می‌زنم؛ میدان وقتی غرفه‌ها بازند زنده‌ترین جای بیرون شهر است.'],
    ['کیان','ساکن میدان','خانه‌ام در منطقه جنگل و دریاچه است؛ اسکله‌اش صبح‌ها بوی آب و چوب می‌دهد.'],
    ['مهر','ساکن میدان','برای ساخت خانه اول قطعه گرفتم، بعد پیش دارا و مهرا نقشه انتخاب کردم؛ مواد هر مرحله را جدا بردم.'],
    ['سارا','ساکن میدان','حیاط خانه‌ها را نگاه کن؛ هرکدام چراغ و نیمکت و گل خودش را دارد و از بیرون قابل بازدید است.']
  ];
  const DIST_LINE893=[
    'دریاچه و اسکله‌اش آرام‌ترین صبح بیرون شهر را دارد.',
    'باغ شکوفه و آبشارش بهار را زودتر از همه می‌آورد.',
    'معدن آهن سرد بالای تپه‌هاست؛ صدای کلنگش تا قطعه‌ها می‌آید.',
    'خرابه و غارش راز دارد، ولی مسیر دورش همیشه باز است.',
    'ردیف‌های کشت و انبار مزرعه‌اش بوی گندم می‌دهد.',
    'بندر و قایق‌هایش شرق آخرین حصار به دریا می‌رسند.',
    'آسیاب رود و پل رودش گذر میان قطعه‌ها را زنده نگه می‌دارد.',
    'برج دیده‌بانی‌اش از دور همه منطقه را نشان می‌دهد.',
    'بلورهای آسمانی‌اش شب‌ها نور آبی می‌پاشند.',
    'تاج خاکستر نشانه پایانی است؛ ورودی جلویش همیشه باز است.'
  ];
  function compass893(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function occupancy893(){
    const occ=outsidePlots.length;
    const houses=outsidePlots.filter(v=>v.house_type>0).length;
    return{occ,houses,empty:[1,2,3,4,5,6,7,8,9,10].reduce((a,d)=>a+emptyPlots959(d).length,0)};
  }
  function ownPlot893(){
    const m=myPlot();
    if(!m)return'هنوز قطعه‌ای نداری؛ از هر منطقه خانه یک قطعه خالی انتخاب کن و کنار حصارش تعامل کن.';
    return'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+fa(m.plot)+'</b> ('+
      compass893(plotPos(m.district,m.plot).x,plotPos(m.district,m.plot).y)+').';
  }
  function stallPanel893(i){
    const s=STALL893[i],o=occupancy893();
    const day=typeof tehranDay==='function'?tehranDay():0;
    const lines=['امروز بازارچه شلوغ است؛ ساکن‌های هر ده منطقه برای خرید صبح آمده‌اند.',
      'امروز نگهبان‌های منطقه‌ها خبر قطعه‌های خالی را به میدان آورده‌اند.',
      'امروز دارا نجار از کارگاه شرق دروازه برگشت به میدان سر می‌زند.',
      'امروز حیاط خانه‌های ساخته‌شده گل و چراغ تازه گرفته‌اند.'];
    openPanel('<h2>'+s[1]+' غرفه '+s[0]+' میدان بیرون شهر</h2>'+
      '<div class="sub"><b>فروشنده '+s[0]+'</b>: «'+s[3]+'»</div>'+
      IT+'کالای غرفه: <b>'+s[2]+'</b><br>'+lines[(day+i)%lines.length]+'</div>'+
      IT+'بیرون شهر: <b>'+fa(o.occ)+' از ۱۰۰</b> قطعه گرفته‌شده، <b>'+fa(o.houses)+
      '</b> خانه ساخته‌شده، <b>'+fa(o.empty)+'</b> قطعه خالی.<br>'+ownPlot893()+'</div>'+
      IT+'کارگاه دارا نجار و مهرا معمار: '+compass893(OUT_W/2+820,OUT_H-1080)+
      '؛ دروازه برگشت به شهر خاکستر: '+compass893(OUT_W/2,OUT_H-420)+
      '؛ فواره میدان: '+compass893(OUT_W/2,OUT_H/2)+'.</div>'+closeBtn);
  }
  function residentPanel893(b){
    const o=occupancy893();
    let body=b.desc;
    if(b.district893){
      const d=b.district893;
      const occ=outsidePlots.filter(v=>v.district===d);
      const houses=occ.filter(v=>v.house_type>0).length;
      body+='<br>در '+DISTRICTS[d-1][0]+' <b>'+fa(occ.length)+' از '+fa(activePlots959(d).length)+'</b> قطعه گرفته شده، <b>'+
        fa(houses)+'</b> خانه ساخته شده و <b>'+fa(emptyPlots959(d).length)+'</b> قطعه خالی است. '+
        'نگهبان و سنگ راهنمای منطقه در گذر اصلی همین منطقه‌اند.';
    }
    openPanel('<h2>🧑 '+b.npc+'</h2><div class="sub">«'+body+'»</div>'+
      IT+'بیرون شهر: <b>'+fa(o.occ)+' از ۱۰۰</b> قطعه گرفته‌شده، <b>'+fa(o.houses)+
      '</b> خانه ساخته‌شده.<br>'+ownPlot893()+'</div>'+
      IT+'روند خانه: قطعه را بخر، پیش <b>دارا نجار و مهرا معمار</b> شرق دروازه برگشت یکی از ۲۰ ساختمان را انتخاب کن، مواد هر پنج مرحله را جدا به قطعه‌ات ببر و همان‌جا بساز.<br>'+
      'کارگاه: '+compass893(OUT_W/2+820,OUT_H-1080)+'؛ میدان مرکزی: '+
      compass893(OUT_W/2,OUT_H/2)+'؛ دروازه برگشت: '+compass893(OUT_W/2,OUT_H-420)+'.</div>'+closeBtn);
  }
  const prevNpcPanel893=npcPanel;
  npcPanel=function(b){
    const m=b&&/^outside-stall-(\d+)$/.exec(b.id||'');
    if(m)return stallPanel893(+m[1]);
    if(b&&/^outside-resident-/.test(b.id||''))return residentPanel893(b);
    return prevNpcPanel893(b);
  };
  /* living residents: plaza ring + one per district lane, real walk
     cycle, body collision/talk through placeNpcs, varied anime rows */
  const rows893=[1,3,6,0,2,5,9,4,7,8];
  RES893.forEach((r,i)=>{
    const id='outside-resident-plaza-'+i;
    if(npcs.some(n=>n.b.id===id))return;
    const a=i*Math.PI/2+Math.PI/4;
    const hx=OUT_W/2+Math.cos(a)*330,hy=OUT_H/2+Math.sin(a)*250;
    const name=r[0]+' — '+r[1];
    if(typeof SETTLE_ROW!=='undefined')SETTLE_ROW[name]=rows893[i];
    npcs.push({b:{id,name:'میدان مرکزی بیرون شهر',npc:name,icon:'🧑',
      acc:'#ffe9a8',infoOnly:true,desc:r[2]},scene:'outside',
      x:hx,y:hy,home:hx,homeY:hy,t:i*1.3,phase:i*2,px:hx,py:hy,
      dir:i%2?1:-1,seed:hash(i+93,893),tempo:.9,range:64});
  });
  for(let d=1;d<=10;d++){
    const id='outside-resident-district-'+d;
    if(npcs.some(n=>n.b.id===id))continue;
    const r=districtRect(d);
    const hx=r.x+2030+330,hy=r.y+(d===1?820:d===7?900:1140)+150;
    const name='ساکن '+DISTRICTS[d-1][0];
    if(typeof SETTLE_ROW!=='undefined')SETTLE_ROW[name]=rows893[d-1];
    npcs.push({b:{id,name:'منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0],
      npc:name,icon:'🏡',acc:'#ffd75e',infoOnly:true,
      desc:DIST_LINE893[d-1],district893:d},scene:'outside',
      x:hx,y:hy,home:hx,homeY:hy,t:d*.9,phase:d,px:hx,py:hy,
      dir:d%2?1:-1,seed:hash(d*41,893),tempo:.92,range:72});
  }
  /* living cats: plaza fountain ring, workshop yard, return gate;
     updateCat footprint collision keeps them off stalls/walls/water */
  if(typeof CATS!=='undefined'){
    const spots893=[
      [OUT_W/2-260,OUT_H/2+300,OUT_W/2-520,OUT_W/2+520,OUT_H/2-420,OUT_H/2+460],
      [OUT_W/2+820,OUT_H-760,OUT_W/2+420,OUT_W/2+1220,OUT_H-980,OUT_H-560],
      [OUT_W/2-320,OUT_H-300,OUT_W/2-640,OUT_W/2+640,OUT_H-560,OUT_H-180]
    ];
    spots893.forEach((s,i)=>{
      if(CATS.some(c=>c.scene==='outside'&&c.home[0]===s[0]&&c.home[1]===s[1]))return;
      CATS.push({scene:'outside',home:[s[0],s[1]],box:[s[2],s[3],s[4],s[5]],
        x:s[0],y:s[1],c:i%2,a:i*2,dir:i%2?-1:1,phase:i,pause:1,tx:s[0],ty:s[1]});
    });
  }
  window.__outsideLiving893={stallPanels:8,plazaResidents:4,
    districtResidents:10,cats:3,yardDetail:true,depthEntity:true,
    footprintCollision:true,fakeBuy:false,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
