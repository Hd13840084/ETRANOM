/* v878 complete skill atlas inside the existing skills panel.
   Eron asked for much more detail. Own skills, every class, all
   40 specializations, the physical job tower, mirror, soul weapon,
   cursed gear and boss skill stones are explained from existing
   state only. Viewing changes nothing and no button, state or SQL
   is added; actions stay in their real physical places. */
(function(){
  const q878=(v,min,max)=>Math.max(min,Math.min(max,
    Math.floor(+v)||0));
  const obj878=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc878=v=>escHtml(v==null?'':v);
  const typeFa878=t=>t==='phys'?'فیزیکی':t==='magic'?'جادویی':'ترکیبی';
  function cat878(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row878(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function skillText878(k,he,own){
    const lv=q878(S.lv,1,100),unlocked=lv>=q878(k[2],1,100);
    const mana=q878(k[3],0,9999);
    let effect='';
    if(k[5]==='heal'){
      const amount=Math.round((he.derived.maxHp||0)*(+k[4]||0)/100);
      effect='درمان '+fa(k[4])+'٪ جان'+(own?' — حدود ❤️ '+
        fa(amount)+' جان برای قهرمان تو':'');
    }else{
      const atk=he.type==='phys'?he.derived.physAtk:he.derived.magAtk;
      effect='آسیب ×'+fa(k[4])+(own?' — پایه حدود ⚔️ '+
        fa(Math.round((atk||0)*(+k[4]||0)))+
        ' پیش از دفاع، بحرانی و نوسان ±۱۰٪':'');
    }
    return esc878(k[1]||'✨')+' <b>'+esc878(k[0])+'</b> — '+
      effect+' — 🔷 '+fa(mana)+' مانا — '+
      (unlocked?'✅ باز در سطح '+fa(k[2]):
        '🔒 سطح '+fa(k[2])+' — '+fa(q878(k[2],1,100)-lv)+
        ' سطح دیگر')+
      (own&&unlocked?' — مانای فعلی تو: '+
        (q878(S.mp,0,999999)>=mana?'✅ کافی است':
          '⚠️ کافی نیست، '+fa(mana-q878(S.mp,0,999999))+
          ' مانا کم داری'):'');
  }
  function ownSkills878(he){
    const skills=Array.isArray(CLASS_SKILLS[he.cls])?
      CLASS_SKILLS[he.cls]:[];
    const unlocked=skills.filter(k=>q878(S.lv,1,100)>=k[2]).length;
    const next=skills.filter(k=>q878(S.lv,1,100)<k[2])
      .sort((a,b)=>a[2]-b[2])[0];
    return row878(he.icon||'✨',esc878(he.className)+
      (he.specName?' — '+esc878(he.specName):''),
      'سطح '+fa(q878(S.lv,1,100))+' — نوع '+typeFa878(he.type)+
      ' — ❤️ '+fa(he.derived.maxHp)+' — 🔷 '+
      fa(q878(S.mp,0,999999))+' از '+fa(he.derived.maxMp)+
      '<br>مهارت باز: '+fa(unlocked)+' از '+fa(skills.length)+
      (next?' — مهارت بعدی «'+esc878(next[0])+'» در سطح '+
        fa(next[2])+'.':' — همه مهارت‌های کلاس بازند.')+
      '<br>در نبرد، مهارت پس از انتخاب نوبت حریف را می‌آورد؛ '+
      'مهارت درمان وقتی جانت کامل است مانا هدر نمی‌دهد.')+
      skills.map(k=>row878('✨','مهارت کلاس تو',
        skillText878(k,he,true))).join('');
  }
  function allClasses878(){
    let rows='';
    for(const id of CLASS_ORDER){
      const c=CLASS_STATS[id],info=CLASS_INFO[id]||{};
      const e=classStats(id,'',q878(S.lv,1,100));
      const skills=Array.isArray(CLASS_SKILLS[id])?
        CLASS_SKILLS[id]:[];
      rows+=row878(c.icon,esc878(c.name)+' — '+esc878(info.en||''),
        esc878(info.tag||'')+'<br>نقش: '+esc878(info.role||'')+
        ' — سلاح: '+esc878(info.weapon||'')+' — برد: '+
        esc878(info.range||'')+' — سختی: '+esc878(info.diff||'')+
        ' ('+fa(info.diffN||0)+' از ۵) — نوع '+typeFa878(c.type)+
        '<br>'+esc878(info.desc||'')+
        '<br>✅ نقطه قوت: '+esc878(info.good||'')+
        '<br>⚠️ نقطه ضعف: '+esc878(info.bad||'')+
        '<br>در سطح تو بدون تخصص و تجهیزات: ❤️ '+
        fa(e.derived.maxHp)+' — 🔷 '+fa(e.derived.maxMp)+
        ' — ⚔️ '+fa(e.derived.physAtk)+' — 🔮 '+
        fa(e.derived.magAtk)+' — 🛡️ '+fa(e.derived.physDef)+
        ' — 💥 '+fa(e.derived.crit)+'٪ — ⭐ '+fa(e.derived.power)+
        '<br>'+skills.map(k=>skillText878(k,e,false)).join('<br>'));
    }
    return rows;
  }
  function specs878(he){
    let rows='',total=0;
    for(const id of CLASS_ORDER){
      const c=CLASS_STATS[id],specs=classSpecs(id);
      total+=specs.length;
      rows+=row878(c.icon,esc878(c.name)+' — '+fa(specs.length)+
        ' تخصص',specs.map(sp=>{
          const e=classStats(id,sp.id,q878(S.lv,1,100));
          const mine=S.spec===sp.id;
          const canPick=id===he.cls&&!S.spec&&q878(S.lv,1,100)>=10;
          return (mine?'✅ ':'🌟 ')+'<b>'+esc878(sp.name)+'</b> — '+
            esc878(specModsText(sp.mods))+
            ' — ❤️ '+fa(e.derived.maxHp)+' — 🔷 '+
            fa(e.derived.maxMp)+' — ⚔️ '+fa(e.derived.physAtk)+
            ' — 🔮 '+fa(e.derived.magAtk)+' — 🛡️ '+
            fa(e.derived.physDef)+' — 💥 '+fa(e.derived.crit)+
            '٪ — ⭐ '+fa(e.derived.power)+
            (mine?' — تخصص فعلی توست و آمارش اعمال شده است.':
              canPick?' — الان از پنل تخصص منو قابل انتخاب است؛ انتخاب یک‌بار است.':
              id===he.cls&&!S.spec?' — در سطح ۱۰ از پنل تخصص منو باز می‌شود.':
              id===he.cls?' — تخصص دیگری را انتخاب کرده‌ای.':
              ' — تخصص کلاس دیگری است؛ تغییر شغل فقط در برج فیزیکی بیرون شهر ممکن است.');
        }).join('<br>'));
    }
    return {total,html:rows};
  }
  function tower878(he){
    const t=obj878(S.tower),floor=q878(t.floor,0,10);
    const lock=q878(t.lockUntil,0,100),lv=q878(S.lv,1,100);
    const stats=obj878(t.stats);
    const collected=Object.entries(stats)
      .filter(([,v])=>q878(v,0,999999)>0)
      .sort((a,b)=>b[1]-a[1])
      .map(([k,v])=>esc878((STAT_DEFS[k]||[])[1]||k)+' +'+fa(v))
      .join('، ');
    let next='';
    if(Array.isArray(t.choices)&&t.choices.length)
      next='آیتم طبقه آماده انتخاب است؛ انتخاب فقط داخل برج تغییر شغل فیزیکی بیرون شهر انجام می‌شود.';
    else if(floor>=10)
      next='هر ۱۰ طبقه تمام شده؛ پیشنهاد ۲ تا ۳ شغل یا ماندن در شغل فعلی داخل برج فیزیکی است. تغییر شغل قفل ۲۰ سطحی می‌آورد.';
    else if(lv<10)
      next='برج از سطح ۱۰ باز می‌شود؛ '+fa(10-lv)+' سطح دیگر مانده است.';
    else if(lv<lock)
      next='برج تا سطح '+fa(lock)+' قفل است؛ '+fa(lock-lv)+
        ' سطح دیگر مانده است.';
    else{
      let guardian='نگهبان طبقه';
      try{
        const d=typeof livingMonsterDef==='function'?
          livingMonsterDef(Math.min(10,floor+1),5,floor%2?9:8):null;
        if(d&&d.name)guardian=d.name;
      }catch(e){}
      next='طبقه بعدی '+fa(floor+1)+' از ۱۰ — نگهبان: '+
        esc878(guardian)+' — نبرد فقط از برج فیزیکی بیرون شهر شروع می‌شود.';
    }
    const souls=q878(S.souls,0,1000000);
    const soulLv=Math.floor(souls/500),nextSoul=(soulLv+1)*500;
    const cursed=obj878(S.cursed);
    const cursedLeft=q878(cursed.left,0,50);
    let mirror='';
    try{
      const m=mirrorStats();
      mirror='آینه خودت با آمار +۱۰٪ است: ❤️ '+fa(m.derived.maxHp)+
        ' — ⚔️ '+fa(m.derived.physAtk)+' — 🔮 '+
        fa(m.derived.magAtk)+' — 🛡️ '+fa(m.derived.physDef)+
        ' — ⭐ '+fa(m.derived.power)+
        '<br>پیروزی آینه حمله و دفاع دائمی +۳ می‌دهد، با سقف صادقانه؛ نبرد فقط در برج فیزیکی است.';
    }catch(e){mirror='باس آینه‌ای خودت با آمار +۱۰٪ در برج فیزیکی است.'}
    return row878('🗼','برج تغییر شغل فیزیکی',
      'پیشرفت: '+fa(floor)+' از ۱۰ طبقه — قفل تا سطح '+fa(lock)+
      '<br>'+next+
      '<br>آمار جمع‌شده از انتخاب آیتم طبقه‌ها: '+
      (collected||'هنوز چیزی جمع نشده')+
      '<br>پس از هر طبقه یک آیتم از انتخاب‌ها می‌گیری و سیستم بر اساس آمار جمع‌شده ۲ تا ۳ شغل پیشنهاد می‌دهد؛ هیچ‌کدام را هم می‌توانی انتخاب نکنی.')+
      row878('🪞','باس آینه‌ای و ارتقا',mirror)+
      row878('💎','سلاح روح‌دار',
        'روح زندانی: '+fa(souls)+' — سطح سلاح: '+fa(soulLv)+
        ' — هر ۵۰۰ روح حمله +۱۲'+
        '<br>ارتقای بعدی در '+fa(nextSoul)+' روح؛ '+
        fa(Math.max(0,nextSoul-souls))+' روح دیگر مانده است.')+
      row878('☠️','تجهیزات نفرین‌شده و میراث',
        (cursedLeft?'فعال است: '+fa(cursedLeft)+
          ' نبرد مانده و پاداش حمله +'+fa(q878(cursed.bonus,0,60))+
          '؛ تعمیر نمی‌شود و هنگام شکستن ۱۰٪ یک آمار را برای همیشه می‌سوزاند.':
          'نداری؛ از باس‌ها با شانس کم می‌افتد، ۵۰ نبرد بسیار قوی است، تعمیر نمی‌شود و هنگام شکستن ۱۰٪ یک آمار را برای همیشه می‌سوزاند.')+
        '<br>میراث پنهان: '+(S.heritage?'✅ داری':'هنوز نداری')+
        ' — رده نفرین و میراث از محتوای پنهان بازی‌اند.');
  }
  function bossSkills878(){
    const stones=q878(S.skillStones,0,10000);
    const boss=q878(S.bossSkills,0,10000);
    const fused=q878(S.fusedSkills,0,10000);
    const atk=q878(S.atkBonus,0,5000);
    return row878('🪨','سنگ و مهارت باسی',
      'سنگ مهارت باس: '+fa(stones)+' — مهارت باسی: '+fa(boss)+
      ' — مهارت ترکیب‌شده: '+fa(fused)+
      '<br>سنگ از باس‌ها می‌افتد و شکستنش در برج تغییر شغل فیزیکی مهارت باسی و حمله دائمی می‌سازد.'+
      '<br>'+(stones?'✅ سنگ برای شکستن داری.':
        'برای شکستن سنگ، اول از باس سنگ بگیر.')+
      '<br>'+(boss>=2?'✅ دو مهارت باسی برای ترکیب داری؛ ترکیب مهارت قوی‌تر می‌سازد و امتیاز هر دو مهارت پایه صفر می‌شود.':
        'برای ترکیب، '+fa(Math.max(0,2-boss))+
        ' مهارت باسی دیگر لازم است؛ ترکیب امتیاز هر دو مهارت پایه را صفر می‌کند.')+
      '<br>پاداش حمله دائمی فعلی: +'+fa(atk)+' از سقف ۵۰۰۰'+
      (atk>=5000?' — به سقف رسیده‌ای و سنگ یا مهارت هدر نمی‌رود.':'.'));
  }
  function atlasHtml878(){
    const he=heroStats(),specs=specs878(he);
    const skills=Array.isArray(CLASS_SKILLS[he.cls])?
      CLASS_SKILLS[he.cls]:[];
    const unlocked=skills.filter(k=>q878(S.lv,1,100)>=k[2]).length;
    const summary=row878('✨','خلاصه مهارت و تخصص',
      esc878(he.className)+(he.specName?' — '+esc878(he.specName):
        ' — بدون تخصص')+' — سطح '+fa(q878(S.lv,1,100))+
      '<br>مهارت باز کلاس تو: '+fa(unlocked)+' از '+fa(skills.length)+
      ' — همه کلاس‌ها: ۱۰ — همه مهارت‌های کلاس‌ها: ۳۰ — همه تخصص‌ها: '+
      fa(specs.total)+
      '<br>سنگ مهارت: '+fa(q878(S.skillStones,0,10000))+
      ' — مهارت باسی: '+fa(q878(S.bossSkills,0,10000))+
      ' — ترکیب‌شده: '+fa(q878(S.fusedSkills,0,10000))+
      ' — روح سلاح: '+fa(q878(S.souls,0,1000000))+
      '<br>این اطلس فقط راهنماست؛ انتخاب تخصص از پنل تخصص منو و برج و آینه و سنگ و ترکیب در برج فیزیکی بیرون شهر انجام می‌شود و دکمه تازه‌ای ندارد.');
    return '<div data-skill-atlas-v878="1">'+
      cat878('✨','اطلس کامل مهارت‌ها',
        'خلاصه کلاس، تخصص، سنگ و روح',summary,true)+
      cat878('⚔️','مهارت‌های کلاس تو',
        'اثر واقعی، مانا، باز و قفل و آماده‌بودن',
        ownSkills878(he),true)+
      cat878('🧙','هر ۱۰ کلاس',
        'نقش، سلاح، برد، سختی، قوت، ضعف و هر ۳۰ مهارت',
        allClasses878(),false)+
      cat878('🌟','هر ۴۰ تخصص',
        'آمار هر تخصص در سطح تو و راه انتخاب',
        specs.html,false)+
      cat878('🗼','برج، آینه، روح و نفرین',
        'طبقه، قفل، پیشنهاد شغل، ارتقا و شکستن نفرین',
        tower878(he),false)+
      cat878('🪨','سنگ و ترکیب مهارت باسی',
        'موجودی، آماده‌بودن و سقف حمله',
        bossSkills878(),false)+
      '</div>';
  }
  const prevShowSkills878=typeof showSkills==='function'?showSkills:null;
  if(false)showSkills=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowSkills878();
    const pn=$('panel');
    if(!pn||pn.innerHTML.includes('data-skill-atlas-v878'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      atlasHtml878()+'<div class="row closeRow">');
  };
  window.__skillAtlas878={categories:['summary','own-skills',
    'all-classes','specializations','tower-mirror-soul-cursed',
    'boss-skill-stones'],classes:10,classSkills:30,
    specializations:40,viewingChangesNothing:true,
    actionsAtRealPlaces:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
