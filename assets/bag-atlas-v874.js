/* v874 complete bag atlas inside the existing categorized bag.
   Eron asked for much more bag detail and many more categories.
   This adds collection completion, currencies and special resources,
   keys/depth/dungeons/tower/hidden/event, companion/mount/home,
   achievements/professions/story, quests and social progress.
   Everything is derived from existing state: viewing spends and
   changes nothing, and there is no extra button, state or SQL.
   It hooks openPanel for the bag kind so the lazy source-catalog
   rerender keeps the atlas instead of dropping appended sections. */
(function(){
  const q874=v=>Math.max(0,Math.min(999999999,Math.floor(+v)||0));
  const obj874=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc874=v=>escHtml(v==null?'':v);
  const pct874=(n,total)=>total?Math.round(
    Math.max(0,Math.min(total,n))*100/total):0;
  function cat874(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row874(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function collection874(){
    const p=obj874(S.sourcePack),owned=obj874(p.owned),
      equipped=obj874(p.equipped),mats=obj874(p.mats),
      recipes=obj874(p.recipes);
    const sourceTypes=Object.keys(owned).filter(id=>q874(owned[id])>0);
    const sourceQty=sourceTypes.reduce((a,id)=>a+q874(owned[id]),0);
    const sourceEquipped=Object.values(equipped)
      .filter(id=>id&&q874(owned[id])>0).length;
    const catalog=typeof sourceCatalog828!=='undefined'?
      sourceCatalog828:null;
    let recipeText='دستور باز '+fa(Object.keys(recipes)
      .filter(id=>recipes[id]).length)+
      ' — جزئیات آماده و قفل با آمدن کاتالوگ منبع کامل می‌شود';
    if(catalog&&Array.isArray(catalog.recipes)){
      let known=0,ready=0;
      for(const r of catalog.recipes){
        const isKnown=typeof sourceRecipeKnown828==='function'?
          sourceRecipeKnown828(r):!!recipes[r.id];
        if(!isKnown)continue;
        known++;
        if(typeof sourceRecipeReady828==='function'&&
           sourceRecipeReady828(r))ready++;
      }
      recipeText='دستور باز '+fa(known)+' از '+
        fa(catalog.recipes.length)+' ('+fa(pct874(known,
          catalog.recipes.length))+'٪) — آماده ساخت '+fa(ready)+
        ' — قفل '+fa(catalog.recipes.length-known);
    }
    const gear=obj874(S.regionGear),gearOwned=obj874(gear.owned),
      gearEquipped=obj874(gear.equipped);
    let gearCount=0,completeSets=0;
    for(let r=1;r<=10;r++){
      const have=['weapon','armor','charm']
        .filter(slot=>gearOwned['rg'+r+'-'+slot]).length;
      gearCount+=have;if(have===3)completeSets++;
    }
    const gearWorn=['weapon','armor','charm']
      .filter(slot=>gearEquipped[slot]&&
        gearOwned[gearEquipped[slot]]).length;
    const activeSet=typeof regionSet873==='function'?regionSet873():0;
    const elixirs=obj874(S.regionElixirs);
    let elixirTypes=0,elixirQty=0;
    for(let r=1;r<=10;r++){
      const qty=q874(elixirs['re'+r]);
      if(qty){elixirTypes++;elixirQty+=qty}
    }
    const banners=obj874(S.regionBanners),
      bannerOwned=obj874(banners.owned),bannerRaised=obj874(banners.raised);
    let bannerCount=0,raisedCount=0;
    for(let r=1;r<=10;r++)if(bannerOwned['rb'+r]){
      bannerCount++;if(bannerRaised['rb'+r])raisedCount++;
    }
    let seals=0;
    if(typeof regionSeals872==='function')
      for(let r=1;r<=10;r++)seals+=q874(regionSeals872(r));
    const named=new Set();
    for(const[name,qty]of Object.entries(obj874(obj874(S.loot).named)))
      if(q874(qty)>0)named.add(name);
    const home=obj874(S.ashHome);
    for(const name of Object.keys(obj874(home.trophies)))named.add(name);
    for(const[key,qty]of Object.entries(obj874(home.storage)))
      if(q874(qty)>0&&key.startsWith('named:'))named.add(key.slice(6));
    let matTypes=0,matQty=0,matValue=0;
    const loot=obj874(S.loot);
    if(typeof REGION_LOOT!=='undefined')
      REGION_LOOT.forEach((m,i)=>{
        const qty=q874(loot['r'+(i+1)]);
        if(qty){matTypes++;matQty+=qty;matValue+=qty*q874(m[2])}
      });
    const sourceMatTypes=Object.keys(mats).filter(id=>q874(mats[id])>0);
    const sourceMatQty=sourceMatTypes.reduce(
      (a,id)=>a+q874(mats[id]),0);
    if(q874(S.skin)){matTypes++;matQty+=q874(S.skin)}
    if(q874(loot.shard)){matTypes++;matQty+=q874(loot.shard)}
    const catalogTotal=catalog&&catalog.itemById?
      Object.keys(catalog.itemById).length:0;
    return row874('🎽','اسلات‌های پوشیده',
        fa(sourceEquipped+gearWorn)+' از ۱۶ اسلات پر — منبع '+
        fa(sourceEquipped)+' از ۱۳ — منطقه '+fa(gearWorn)+' از ۳')+
      row874('⚔️','آیتم‌های منبع جنگل سوخته',
        fa(sourceTypes.length)+(catalogTotal?' از '+fa(catalogTotal)+
          ' نوع ('+fa(pct874(sourceTypes.length,catalogTotal))+'٪)':
          ' نوع')+' — مجموع '+fa(sourceQty)+' عدد')+
      row874('🧰','تجهیزات و ست منطقه‌ها',
        'تجهیزات '+fa(gearCount)+' از ۳۰ ('+
        fa(pct874(gearCount,30))+'٪) — ست کامل '+fa(completeSets)+
        ' از ۱۰ — ست فعال '+(activeSet&&typeof REGIONS!=='undefined'?
          esc874(REGIONS[activeSet-1].name):'نداری'))+
      row874('🧪','اکسیر و پرچم منطقه‌ها',
        'اکسیر '+fa(elixirTypes)+' از ۱۰ نوع، '+fa(elixirQty)+
        ' عدد — پرچم '+fa(bannerCount)+' از ۱۰، برافراشته '+
        fa(raisedCount))+
      row874('🏅','مهر تسلط و غنیمت نام‌دار',
        'مهر '+fa(seals)+' از ۶۰ ('+fa(pct874(seals,60))+
        '٪) — غنیمت نام‌دار متفاوت در کیف و انبار و تالار خانه '+
        fa(named.size))+
      row874('🧺','مواد گردآوری‌شده',
        'ماده منطقه و ویژه '+fa(matTypes)+' نوع، '+fa(matQty)+
        ' عدد، ارزش فروش مواد منطقه 🪙 '+fa(matValue)+
        '<br>ماده منبع جنگل سوخته '+fa(sourceMatTypes.length)+
        ' نوع، '+fa(sourceMatQty)+' عدد')+
      row874('📜','دستورهای ساخت',recipeText);
  }
  function resources874(){
    const bond=q874(S.ashBond);
    const fee=bond>=75?2:bond>=30?3:bond>=10?4:5;
    const souls=q874(S.souls),nextSoul=500-(souls%500||500);
    const deep=obj874(S.deep);
    return row874('🪙','سکه و پیوند خاکستر',
        'سکه '+fa(q874(S.coins))+' — پیوند خاکستر '+fa(bond)+
        ' — کارمزد بازار خاکستر '+fa(fee)+'٪'+
        (fee>2?'<br>با پیوند ۱۰ و ۳۰ و ۷۵ کارمزد ۴ و ۳ و ۲٪ می‌شود.':
          '<br>کمترین کارمزد بازار را داری.'))+
      row874('👻','روح و مهارت باسی',
        'روح جمع‌شده '+fa(souls)+' — تا ارتقای بعدی سلاح روح‌دار '+
        fa(souls%500===0&&souls>0?0:nextSoul)+' روح'+
        '<br>سنگ مهارت باس '+fa(q874(S.skillStones))+
        ' — مهارت باسی '+fa(q874(S.bossSkills))+
        ' — مهارت ترکیب‌شده '+fa(q874(S.fusedSkills)))+
      row874('🕳️','ژرفا و کلید',
        'ژرفا '+fa(q874(deep.depth))+' — کلید برج باستانی 🗝️ '+
        fa(q874(deep.keys))+' — تکه روح 💎 '+
        fa(q874(obj874(S.loot).shard))+
        ' (به روح بسته، فروختنی و معامله‌کردنی نیست)')+
      row874('🌀','پژواک و توان حرفه',
        'امتیاز پژواک '+fa(q874(S.echoRating)||1000)+
        ' — زنجیره شعله '+fa(q874(S.echoStreak))+' — برد '+
        fa(q874(S.echoWins))+' و باخت '+fa(q874(S.echoLosses))+
        '<br>توان حرفه ⚡ '+fa(Math.min(100,q874(S.profVigor)))+
        ' از ۱۰۰');
  }
  function deep874(){
    const d=obj874(S.deep),clears=obj874(d.clears),best=obj874(d.best);
    let totalClears=0,rows='';
    const dungeons=typeof DUNGEONS!=='undefined'?DUNGEONS:[];
    dungeons.forEach((g,i)=>{
      const r=i+1;totalClears+=q874(clears[r]);
      rows+=row874(g[1],esc874(g[0]),
        (typeof REGIONS!=='undefined'?esc874(REGIONS[r-1].name)+' — ':'')+
        'سطح لازم '+fa(r*10-9)+' — پاک‌سازی '+fa(q874(clears[r]))+
        ' — بهترین موج '+fa(Math.min(6,q874(best[r])))+' از ۶');
    });
    const hiddenCount=Object.keys(obj874(d.hidden))
      .filter(k=>d.hidden[k]).length;
    const sourceDeep=obj874(S.sourceDeep);
    const event=obj874(S.deepEvent);
    const eventText=event.region?
      'منطقه رویداد این هفته: '+(typeof REGIONS!=='undefined'&&
        REGIONS[event.region-1]?esc874(REGIONS[event.region-1].name):
        fa(event.region))+' — سیاه‌چال '+(event.dungeon?'✅':'⬜')+
        ' — باس برج '+(event.tower?'✅':'⬜')+' — راز پنهان '+
        (event.hidden?'✅':'⬜')+' — جایزه '+
        (event.claimed?'گرفته شده':'گرفته نشده'):
      'با رفتن به دروازه ژرفای خاکستر، رویداد هفتگی گذر ژرفا را می‌بینی.';
    return row874('🗝️','برج باستانی و رازها',
        'بهترین طبقه '+fa(Math.min(20,q874(d.towerBest)))+' از ۲۰ — '+
        'طبقه در حال نبرد '+(q874(d.towerFloor)?
          fa(Math.min(20,q874(d.towerFloor))):'نداری')+
        ' — کلید 🗝️ '+fa(q874(d.keys))+
        '<br>راز پنهان حل‌شده '+fa(hiddenCount)+
        ' — خرابه ریشه‌بند جنگل سوخته: مرحله '+
        fa(Math.min(5,q874(sourceDeep.ruinsStage)))+' از ۵، پاک‌سازی '+
        fa(q874(sourceDeep.ruinsClears)))+
      row874('🌌','رویداد هفتگی گذر ژرفا',eventText)+
      row874('🕳️','سیاه‌چال‌ها',
        'مجموع پاک‌سازی '+fa(totalClears)+' — هر سیاه‌چال ۶ موج و '+
        'موج آخر باس است.')+rows;
  }
  function companionMountHome874(){
    let companion='هم‌روح نداری؛ پیمان روحی پیش میرا در اصطبل شهر است.';
    const c=obj874(S.companion);
    if(c.kind&&typeof COMPANIONS!=='undefined'&&COMPANIONS[c.kind]){
      const def=COMPANIONS[c.kind],bond=Math.min(300,q874(c.bond));
      const stage=bond>=120?'هم‌روح کامل':bond>=60?'پیوند ژرف':
        bond>=25?'پیوند گرم':'آشنایی تازه';
      companion=def.icon+' <b>'+esc874(
        typeof c.name==='string'&&c.name.trim()?c.name.trim():def.name)+
        '</b> — '+esc874(def.name)+' — '+esc874(def.role)+
        '<br>پیوند روحی '+fa(bond)+' از ۳۰۰ ('+stage+') — سطح '+
        fa(Math.max(1,Math.min(100,q874(c.lv)||1)))+' — تجربه '+
        fa(Math.min(5999,q874(c.xp)))+' از ۵۹۹۹';
    }
    let mount='مرکب روحی نداری؛ پیمان مرکب پیش میرا در اصطبل شهر است.';
    const mounts=obj874(S.mounts),mountOwned=obj874(mounts.owned);
    if(typeof MOUNTS!=='undefined'){
      const owned=Object.keys(MOUNTS).filter(k=>mountOwned[k]);
      mount='مرکب روحی '+fa(owned.length)+' از '+
        fa(Object.keys(MOUNTS).length)+
        (owned.length?': '+owned.map(k=>
          MOUNTS[k][0]+' '+esc874(MOUNTS[k][1])+
          (mounts.equipped===k?' ✅ سوار':'')).join('، '):'');
    }
    const rental=obj874(S.mountRental);
    if(rental.kind&&q874(rental.until)>Date.now()&&
       typeof RENTAL_MOUNTS!=='undefined'&&RENTAL_MOUNTS[rental.kind])
      mount+='<br>کرایه فعال: '+esc874(RENTAL_MOUNTS[rental.kind][0])+
        ' — '+fa(Math.ceil((rental.until-Date.now())/60000))+
        ' دقیقه مانده';
    const home=obj874(S.ashHome);
    const homeText=S.ashHome?
      'سطح خانه '+fa(q874(home.lv))+' از ۱۰ — اخگر آتشدان '+
      fa(q874(home.ember))+' — انبار روح '+fa(q874(home.used))+
      ' از '+fa(q874(home.capacity))+' — تالار غنیمت '+
      fa(Object.keys(obj874(home.trophies)).length)+' غنیمت متفاوت':
      'خانه خاکستر نداری؛ بنیانش پیش نیما و در زمین بیرون شهر است.';
    let plotText='زمین بیرون شهر نداری؛ از دروازه شمالی شهر به زمین‌های '+
      'خانه‌سازی می‌روی.';
    const plot=obj874(S.plot);
    if(plot.district&&plot.plot){
      const district=typeof DISTRICTS!=='undefined'&&
        DISTRICTS[plot.district-1]?DISTRICTS[plot.district-1][0]:
        'ناحیه '+plot.district;
      const type=q874(plot.type);
      plotText=esc874(district)+' — قطعه '+(typeof plotFa959==='function'?plotFa959(plot.district,plot.plot):fa(plot.plot))+' از ۱۰ زمین فعال — '+
        (type&&typeof HOUSE_TYPES!=='undefined'&&HOUSE_TYPES[type-1]?
          esc874(HOUSE_TYPES[type-1]):'زمین خالی، هنوز خانه ساخته نشده');
      const build=obj874(S.houseBuild);
      if(build.type)plotText+='<br>ساخت‌وساز: مرحله '+
        fa(Math.min(5,q874(build.stage)))+' از ۵'+
        (build.complete?' ✅ کامل':'');
    }
    const mats=obj874(S.mats);
    return row874('🦊','هم‌روح خاکستر',companion)+
      row874('🐴','مرکب‌ها',mount)+
      row874('🏠','خانه خاکستر و انبار روح',homeText)+
      row874('🏡','زمین و خانه بیرون شهر',plotText+
        '<br>مصالح ساخت: 🪵 چوب '+fa(q874(mats.wood))+
        ' — 🪨 سنگ '+fa(q874(mats.stone))+' — ⛏️ آهن '+
        fa(q874(mats.iron)));
  }
  function progress874(){
    const counters=obj874(S.counters),ach=obj874(S.ach);
    let achText='دستاورد گرفته‌شده '+fa(Object.keys(ach)
      .filter(id=>ach[id]).length);
    if(typeof ACHIEVEMENTS!=='undefined'){
      let ready=0,claimed=0;
      for(const a of ACHIEVEMENTS){
        if(ach[a[0]]){claimed++;continue}
        try{if(q874(a[4](counters))>=a[5])ready++}catch(e){}
      }
      achText='دستاورد گرفته‌شده '+fa(claimed)+' از '+
        fa(ACHIEVEMENTS.length)+' — آماده گرفتن '+fa(ready)+
        '<br>پیروزی '+fa(q874(counters.wins))+' — باس و مینی‌باس '+
        fa(q874(counters.bosses))+' — رویداد مأموریت '+
        fa(q874(counters.events));
    }
    let profText='حرفه‌ها پیش تورن در انجمن شهر دیده می‌شوند.';
    if(typeof PROFESSIONS!=='undefined'){
      const prof=obj874(S.prof);
      profText=Object.entries(PROFESSIONS).map(([key,def])=>{
        const p=obj874(prof[key]),lv=Math.max(1,Math.min(100,
          q874(p.lv)||1));
        return def[0]+' '+esc874(def[1])+' سطح '+fa(lv)+
          ' ('+fa(Math.min(9999,q874(p.xp)))+' از '+fa(lv*100)+')';
      }).join('<br>');
    }
    let storyText='روایت تاج خاکستر پیش سنا در معبد آتش شهر است.';
    if(typeof STORY!=='undefined'){
      const choices=obj874(obj874(S.story).choices);
      const done=Object.keys(choices)
        .filter(i=>choices[i]===0||choices[i]===1).length;
      storyText='فصل انتخاب‌شده '+fa(done)+' از '+fa(STORY.length)+
        (done<STORY.length?' — فصل بعدی سطح '+fa(done*10+1)+' می‌خواهد.':
          ' ✅ هر ده فصل کامل است.');
    }
    const sourceQuest=obj874(S.sourceQuest);
    let chainText='زنجیره اصلی جنگل سوخته: مرحله '+
      fa(Math.min(6,q874(sourceQuest.step)))+' از ۶';
    const chains=obj874(S.regionChains);
    const chainRows=[];
    for(let r=2;r<=10;r++){
      const step=Math.min(6,q874(obj874(chains[r]).step));
      if(step)chainRows.push((typeof REGIONS!=='undefined'?
        esc874(REGIONS[r-1].name):'منطقه '+fa(r))+' '+fa(step)+' از ۶');
    }
    chainText+=chainRows.length?'<br>زنجیره نگهبان منطقه‌ها: '+
      chainRows.join('، '):'<br>زنجیره نگهبان منطقه‌های ۲ تا ۱۰ هنوز '+
      'شروع نشده است.';
    const questStates={active:0,ready:0,done:0};
    for(const quest of Object.values(obj874(S.quests)))
      if(quest&&questStates[quest.state]!==undefined)
        questStates[quest.state]++;
    const errands={active:0,ready:0,done:0};
    for(const errand of Object.values(obj874(S.guestErrands)))
      if(errand&&errands[errand.state]!==undefined)
        errands[errand.state]++;
    const friends=Array.isArray(S.friends)?S.friends.length:0;
    const party=obj874(S.party),guild=obj874(S.guild);
    const partyCount=Array.isArray(party.members)?party.members.length:0;
    const guildCount=Array.isArray(guild.members)?guild.members.length:0;
    return row874('🏆','دستاوردها',achText)+
      row874('🛠️','حرفه‌های خاکستر',profText)+
      row874('📖','روایت تاج خاکستر',storyText)+
      row874('📜','مأموریت و زنجیره‌ها',chainText+
        '<br>مأموریت ساختمان‌ها: فعال '+fa(questStates.active)+
        ' — آماده تحویل '+fa(questStates.ready)+' — کامل '+
        fa(questStates.done)+
        '<br>کار مهمان ساختمان‌ها: فعال '+fa(errands.active)+
        ' — آماده تحویل '+fa(errands.ready)+' — کامل '+
        fa(errands.done))+
      row874('👥','اجتماع',
        'دوست '+fa(friends)+' — گروه '+(partyCount?
          fa(partyCount)+' نفر':'نداری')+' — انجمن '+(guildCount?
          esc874(guild.name||'انجمن تو')+'، '+fa(guildCount)+' نفر':
          'نداری'));
  }
  function atlasHtml874(){
    return '<div data-bag-atlas-v874="1">'+
      cat874('📚','دفتر گردآوری کیف','درصد و مجموع همه دسته‌ها',
        collection874(),true)+
      cat874('💎','ارز و منابع ویژه','سکه، پیوند، روح، ژرفا و پژواک',
        resources874(),true)+
      cat874('🗝️','کلید و ژرفا و سیاه‌چال',
        'برج باستانی، راز، رویداد و هر ۱۰ سیاه‌چال',deep874(),false)+
      cat874('🦊','هم‌روح و مرکب و خانه',
        'پیوند، مرکب، انبار روح و زمین بیرون شهر',
        companionMountHome874(),false)+
      cat874('🏆','دستاورد و حرفه و پیشرفت',
        'دستاورد، حرفه، روایت، مأموریت و اجتماع',progress874(),false)+
      '</div>';
  }
  const prevOpenPanel874=typeof openPanel==='function'?openPanel:null;
  if(false)openPanel=function /* v1247 atlas/ledger duplicate removed */(html,kind){
    prevOpenPanel874(html,kind);
    if(kind!=='bag')return;
    const pn=$('panel');if(!pn||pn.innerHTML.includes(
      'data-bag-atlas-v874'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      atlasHtml874()+'<div class="row closeRow">');
  };
  window.__bagAtlas874={categories:['collection','resources','deep',
    'companion-mount-home','achievements-professions-progress'],
    collectionPercent:true,currencies:true,keysDepthDungeons:true,
    companionMountHome:true,achievementsProfessionsStory:true,
    questsSocial:true,catalogRerenderKeepsAtlas:true,
    viewingChangesNothing:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
