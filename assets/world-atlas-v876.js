/* v876 complete world atlas inside the existing world-map panel.
   Eron asked for much more detail. After bag, bag atlas and hero
   sheet, the map now explains every place and the hero's real
   progress there. Derived from existing state only: viewing changes
   nothing, travel stays walking through gates, and there is no
   extra button, state or SQL. */
(function(){
  const q876=(v,min,max)=>Math.max(min,Math.min(max,
    Math.floor(+v)||0));
  const obj876=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc876=v=>escHtml(v==null?'':v);
  const pct876=(n,total)=>total?Math.round(
    Math.max(0,Math.min(total,n))*100/total):0;
  function cat876(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row876(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function seals876(r){
    if(r===1)return q876(obj876(S.sourceQuest).step,0,6);
    return q876(obj876(obj876(S.regionChains)[r]).step,0,6);
  }
  function chainText876(r){
    const n=seals876(r);
    if(n>=6)return '✅ زنجیره نگهبان کامل — هر ۶ مهر را داری.';
    if(r===1)return 'زنجیره اصلی جنگل سوخته پیش تورن: مرحله '+
      fa(n+1)+' از ۶ — مهر '+fa(n)+' از ۶.';
    const q=obj876(obj876(S.regionChains)[r]);
    const prevDone=r===2?seals876(1)>=6:seals876(r-1)>=6;
    if(!prevDone)return '🔒 زنجیره نگهبان قفل است؛ اول زنجیره '+
      (r===2?'اصلی جنگل سوخته':REGIONS[r-2].name)+' را کامل کن.'+
      ' مهر '+fa(n)+' از ۶.';
    return 'زنجیره نگهبان مرکز: مرحله '+fa(n+1)+' از ۶ — '+
      (q.state==='active'?'فعال است':'برای قبول کنار نگهبان مرکز برو')+
      ' — مهر '+fa(n)+' از ۶.';
  }
  function collection876(r){
    const gear=obj876(obj876(S.regionGear).owned);
    const gearN=['weapon','armor','charm']
      .filter(slot=>gear['rg'+r+'-'+slot]).length;
    const banners=obj876(S.regionBanners);
    const bannerOwned=!!obj876(banners.owned)['rb'+r];
    const bannerRaised=!!obj876(banners.raised)['rb'+r];
    const elixirs=q876(obj876(S.regionElixirs)['re'+r],0,999);
    const mat=q876(obj876(S.loot)['r'+r],0,999999999);
    const deep=obj876(S.deep),clears=q876(obj876(deep.clears)[r],0,100000);
    const best=q876(obj876(deep.best)[r],0,6);
    const dungeon=typeof DUNGEONS!=='undefined'&&DUNGEONS[r-1]?
      DUNGEONS[r-1]:['سیاه‌چال منطقه','🕳️'];
    return 'ماده منطقه: '+REGION_LOOT[r-1][1]+' '+
      esc876(REGION_LOOT[r-1][0])+' ×'+fa(mat)+
      '<br>ست تجهیزات: '+fa(gearN)+' از ۳ — پرچم: '+
      (bannerRaised?'✅ برافراشته':bannerOwned?'در کیف':'نداری')+
      ' — اکسیر در کیف: '+fa(elixirs)+
      '<br>سیاه‌چال '+esc876(dungeon[1])+' '+esc876(dungeon[0])+
      ': پاک‌سازی '+fa(clears)+' بار — بهترین موج '+fa(best)+' از ۶';
  }
  function boss876(r,zi,slot){
    try{
      const d=typeof livingMonsterDef==='function'?
        livingMonsterDef(r,zi,slot):null;
      return d&&d.name?d.name:(slot===9?'باس منطقه':'مینی‌باس محدوده');
    }catch(e){return slot===9?'باس منطقه':'مینی‌باس محدوده'}
  }
  const TRAVERSAL1201=[
   ['پل تنهٔ افتاده و شیب ریشه‌ای','طاق خار و صعود پیچک','صعود پلکانی تپه‌های خاکستر','سنگ‌های رود و قایق ورداش','دروازهٔ ریشه و برج شکسته'],
   ['گذرگاه چوبی نیزار','پل طنابی و دیوارهای غرق‌شده','برگ‌های شناور و ریشه‌های شناور','صعود گِل و سرسرهٔ خیس','معبد پژواک و ناقوس‌ها'],
   ['پل درهٔ یخ‌زده','صعود معدن آهن','آسانسور معدن و غار بلور','سرسرهٔ یخی قلعهٔ بادگیر','میدان قلهٔ آهن'],
   ['اسکله و قایق ساحل نمک','صعود صخرهٔ کشتی شکسته','سنگ‌های نمکی و برق‌گیرها','پله‌های فانوس دریایی','چشم طوفان و گرداب'],
   ['پل شیشه‌ای درهٔ آینه‌ای','هزارتوی آینه و کورهٔ آینه‌کاران','سنگ‌های شیشه‌ای واحهٔ مذاب','صعود تپهٔ سراب وارونه','میدان آینهٔ سوخته'],
   ['پل کلاهک قارچ','کلاهک‌های شناور برکهٔ بلور','صعود ریشه و پل ریشه‌ای','غار نورانی و برکه‌ها','میدان قارچ‌مادر'],
   ['پل چرخ‌دندهٔ چرخان','تخته‌های بام و کوچه‌های غبار زمان','آونگ‌های بازار چرخ‌دنده','صعود برج ساعت وارونه','قلب ساعت شهر'],
   ['پل گدازه','سنگ‌های ابسیدین رود سیاه','صعود آتشفشان و غار بلور','سرسرهٔ خاکستر دهانه','قلب مذاب زمین'],
   ['پل یخی شکاف طوفان','صعود یخچال و شوالیه‌های یخ‌زده','تخته‌های یخ دریاچهٔ آینه','سرسرهٔ یخی تالار شاهان','میدان یخ ابدی وایزرون'],
   ['پل شکاف و دال‌های شناور','جزیره‌های شناور و ویرانهٔ شهر آسمانی','صعود تاج و رود نور مرده','سرسرهٔ خاکستر تالار تاج','میدان کایرون']];
  function region876(r){
    const R=REGIONS[r-1],lv=q876(S.lv,1,100);
    const lo=(r-1)*10+1,hi=r*10;
    const fit=lv<lo?'🔒 هنوز '+fa(lo-lv)+' سطح تا شروع منطقه می‌خواهی':
      lv>hi?'✅ از سطح این منطقه گذشته‌ای':
      '⭐ منطقه مناسب سطح فعلی توست';
    const zones=R.zones.map((z,i)=>{
      const zlo=(r-1)*10+i*2+1,zhi=(r-1)*10+(i+1)*2;
      return fa(i+1)+'. '+esc876(z)+' (سطح '+fa(zlo)+' تا '+
        fa(zhi)+') — گذر: '+esc876(TRAVERSAL1201[r-1][i])+
        ' — مینی‌باس: '+esc876(boss876(r,i+1,8)); /* v1201 atlas traversal labels, glass bridge named */
    }).join('<br>');
    return row876(R.icon,'منطقه '+fa(r)+' — '+esc876(R.name),
      'سطح '+fa(lo)+' تا '+fa(hi)+' — '+fit+
      '<br>هیولای شاخص: '+esc876(R.mobIcon)+' '+esc876(R.mob)+
      '<br>'+zones+
      '<br>👑 باس منطقه در محدوده ۵: '+esc876(boss876(r,5,9))+
      '<br>'+chainText876(r)+'<br>'+collection876(r));
  }
  function city876(){
    const rows=(typeof B!=='undefined'?B:[]).map(b=>
      row876(esc876(b.icon||'🏠'),esc876(b.name),
        'نگهبان: '+esc876(b.npc)+' — بخش‌ها: '+
        esc876((b.sec||[]).join('، '))+'<br>'+esc876(b.desc||''))).join('');
    return row876('🏰','شهر خاکستر — مرکز جهان',
      'فواره کریستال در مرکز؛ دروازه شمالی به منطقه‌های خطر و بیرون شهر، '+
      'جنوبی به گرین‌فیلد، غربی به روت‌وود و شرقی به آیرون‌هالو می‌رسد. '+
      'هر ۱۱ ساختمان و خدمتش داخل شهر است.')+rows;
  }
  function settlements876(){
    if(typeof SETTLEMENTS==='undefined')
      return row876('🌾','سه آبادی','داده آبادی‌ها در دسترس نیست.');
    return Object.values(SETTLEMENTS).map(st=>{
      const rows=st.buildings.map(b=>'• '+esc876(b.icon)+' '+
        esc876(b.name)+' — '+esc876(b.npc)+' ('+
        esc876((b.sec||[]).join('، '))+')').join('<br>');
      return row876(esc876(st.icon),esc876(st.name)+' — '+
        fa(st.buildings.length)+' ساختمان',
        esc876(st.centerLabel)+'<br>'+rows);
    }).join('');
  }
  function outside876(){
    const districts=typeof DISTRICTS!=='undefined'?DISTRICTS:[];
    const plot=obj876(S.plot),build=obj876(S.houseBuild);
    const hasPlot=Number.isInteger(plot.district)&&
      plot.district>=1&&plot.district<=10&&
      Number.isInteger(plot.plot)&&plot.plot>=1&&plot.plot<=100;
    const type=q876(hasPlot?plot.type:build.type,0,20);
    const stage=q876(build.stage,0,5);
    const mine=hasPlot?'قطعه تو: منطقه خانه '+fa(plot.district)+
      (districts[plot.district-1]?' «'+
      esc876(districts[plot.district-1][0])+'»':'')+
      ' — قطعه '+(typeof plotFa959==='function'?plotFa959(plot.district,plot.plot):fa(plot.plot))+' از ۱۰ زمین فعال — خانه: '+
      (type&&typeof HOUSE_TYPES!=='undefined'?
      esc876(HOUSE_TYPES[type-1]||'ساخته‌شده'):'هنوز خانه‌ای ساخته نشده')+
      ' — مرحله ساخت '+fa(stage)+' از ۵':
      'هنوز قطعه‌ای نداری؛ از دروازه شمالی وارد بیرون شهر شو و قطعه خالی بخر.';
    const rows=districts.map((d,i)=>fa(i+1)+'. '+esc876(d[0])+
      ' — ۱۰ زمین فعال').join('<br>');
    return row876('🏡','بیرون شهر — زمین خانه بازیکن‌ها',
      'زمین ۲۰۴۸۰×۸۱۰۸؛ ۱۰ منطقه خانه و '+
      '۱۰۰ زمین فعال (۱۰ در هر منطقه)، ۲۰ نوع خانه و ساخت پنج‌مرحله‌ای با ماده هر مرحله.'+
      '<br>'+mine+'<br>'+rows);
  }
  function summary876(){
    const lv=q876(S.lv,1,100);
    const recommended=Math.max(1,Math.min(10,Math.ceil(lv/10)));
    let seals=0,gear=0,banners=0,elixirs=0,clears=0;
    const gearOwned=obj876(obj876(S.regionGear).owned);
    const bannerOwned=obj876(obj876(S.regionBanners).owned);
    const elixirState=obj876(S.regionElixirs);
    const deepClears=obj876(obj876(S.deep).clears);
    for(let r=1;r<=10;r++){
      seals+=seals876(r);
      gear+=['weapon','armor','charm']
        .filter(slot=>gearOwned['rg'+r+'-'+slot]).length;
      if(bannerOwned['rb'+r])banners++;
      elixirs+=q876(elixirState['re'+r],0,999);
      clears+=q876(deepClears[r],0,100000);
    }
    return row876('🗺️','خلاصه پیشرفت جهان',
      'سطح تو '+fa(lv)+' — منطقه مناسب فعلی: منطقه '+
      fa(recommended)+' «'+esc876(REGIONS[recommended-1].name)+'»'+
      '<br>مهرهای تسلط: '+fa(seals)+' از ۶۰ ('+
      fa(pct876(seals,60))+'٪) — ست‌های منطقه: '+fa(gear)+
      ' از ۳۰ — پرچم‌ها: '+fa(banners)+' از ۱۰'+
      '<br>اکسیرهای منطقه در کیف: '+fa(elixirs)+
      ' — پاک‌سازی سیاه‌چال‌ها: '+fa(clears)+' بار'+
      '<br>سفر با راه رفتن از دروازه‌هاست؛ این اطلس فقط راهنما و '+
      'پیشرفت واقعی توست و دکمه سفر ندارد.');
  }
  function atlasHtml876(){
    let regions='';
    for(let r=1;r<=10;r++)regions+=region876(r);
    return '<div data-world-atlas-v876="1">'+
      cat876('🗺️','اطلس کامل جهان',
        'خلاصه پیشرفت و منطقه مناسب سطح تو',summary876(),true)+
      cat876('🏰','شهر خاکستر','هر ۱۱ ساختمان و نگهبان و بخش‌ها',
        city876(),false)+
      cat876('🌾','سه آبادی','گرین‌فیلد، روت‌وود و آیرون‌هالو؛ ۱۶ ساختمان',
        settlements876(),false)+
      cat876('🏡','بیرون شهر','۱۰ منطقه خانه، هر منطقه ۱۰ زمین فعال و قطعه تو',
        outside876(),false)+
      cat876('🌌','ده منطقه خطر',
        'هر منطقه ۵ محدوده، مینی‌باس، باس، زنجیره، ماده، ست، پرچم، اکسیر و سیاه‌چال',
        regions,true)+
      '</div>';
  }
  const prevShowMap876=typeof showMap==='function'?showMap:null;
  if(false)showMap=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowMap876();
    const pn=$('panel');
    if(!pn||pn.innerHTML.includes('data-world-atlas-v876'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      atlasHtml876()+'<div class="row closeRow">');
  };
  window.__worldAtlas876={categories:['summary','city',
    'settlements','outside','regions'],regions:10,areas:50,
    cityBuildings:11,settlementBuildings:16,outsideDistricts:10,
    outsidePlots:100,progress:true,recommendedRegion:true,
    viewingChangesNothing:true,travelByWalking:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
