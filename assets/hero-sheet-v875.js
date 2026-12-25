/* v875 transparent hero sheet inside the existing menu.
   Eron asked for much more detail; after the categorized bag and
   bag atlas, the next real stage is showing exactly where every
   hero number comes from. This is derived from existing state and
   existing derived-stat functions only: viewing changes nothing,
   and there is no extra button, state or SQL. */
(function(){
  const q875=(v,min,max)=>Math.max(min,Math.min(max,
    Math.floor(+v)||0));
  const obj875=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc875=v=>escHtml(v==null?'':v);
  const pct875=(n,total)=>total?Math.round(
    Math.max(0,Math.min(total,n))*100/total):0;
  const KEYS875=['physAtk','magAtk','physDef','magDef','maxHp',
    'maxMp','crit','dodge','accuracy'];
  const LABEL875={physAtk:'⚔️ حمله فیزیکی',magAtk:'🔮 حمله جادویی',
    physDef:'🛡️ دفاع فیزیکی',magDef:'✨ دفاع جادویی',
    maxHp:'❤️ جان بیشینه',maxMp:'🔷 مانای بیشینه',
    crit:'💥 بحرانی',dodge:'💨 جاخالی',accuracy:'🎯 اصابت'};
  function cat875(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row875(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function bonusText875(d){
    d=obj875(d);
    const parts=KEYS875.filter(k=>+d[k]).map(k=>LABEL875[k]+' '+
      ((+d[k])>0?'+':'−')+fa(Math.abs(Math.round(+d[k]*10)/10))+
      (k==='crit'||k==='dodge'||k==='accuracy'?'٪':''));
    return parts.length?parts.join(' — '):'پاداشی از این منبع نداری.';
  }
  function derived875(name){
    try{
      const fn=window[name];
      return typeof fn==='function'?obj875(fn()):{};
    }catch(e){return{}}
  }
  function progress875(he){
    const lv=q875(S.lv,1,100),need=lv>=100?0:lv*100,
      xp=q875(S.xp,0,1000000),hp=q875(S.hp,0,999999999),
      mp=q875(S.mp,0,999999999),d=he.derived;
    return row875('🧙','هویت و سطح',
        esc875(profileName)+' — '+esc875(he.icon)+' '+
        esc875(he.className)+(he.specName?' — تخصص '+
        esc875(he.specName):' — تخصص هنوز انتخاب نشده')+
        '<br>سطح '+fa(lv)+' از ۱۰۰ — نوع نبرد '+
        (he.type==='magic'?'جادویی':'فیزیکی')+' — قدرت کلی ⭐ '+
        fa(d.power))+
      row875('⭐','تجربه و سطح بعدی',lv>=100?
        'سطح بیشینه ۱۰۰ را داری؛ تجربه ذخیره '+fa(xp)+'.':
        'تجربه '+fa(xp)+' از '+fa(need)+' ('+fa(pct875(xp,need))+
        '٪) — تا سطح '+(lv+1)+' هنوز '+fa(Math.max(0,need-xp))+
        ' تجربه می‌خواهی.')+
      row875('❤️','جان و مانا و بازسازی',
        'جان '+fa(hp)+' از '+fa(d.maxHp)+' ('+
        fa(pct875(hp,d.maxHp))+'٪) — مانا '+fa(mp)+' از '+
        fa(d.maxMp)+' ('+fa(pct875(mp,d.maxMp))+'٪)'+
        '<br>بازسازی جان '+fa(d.regenHp||0)+' و مانا '+
        fa(d.regenMp||0)+' در هر دور — سرعت 💨 '+fa(d.speed||0));
  }
  function baseStats875(he){
    if(typeof STAT_KEYS==='undefined'||typeof STAT_DEFS==='undefined')
      return row875('📊','آمار پایه','آمار پایه در دسترس نیست.');
    return STAT_KEYS.map(k=>{
      const def=STAT_DEFS[k]||['◆',k,''];
      return row875(def[0],esc875(def[1])+' '+fa(he.stats[k]||0),
        esc875(def[2]));
    }).join('');
  }
  function sources875(he){
    const base=typeof classStats==='function'?
      classStats(he.cls,S.spec,S.lv).derived:{};
    const permanent={physAtk:q875(S.atkBonus,0,5000),
      magAtk:q875(S.atkBonus,0,5000),
      physDef:q875(S.defBonus,0,5000),
      magDef:q875(S.defBonus,0,5000)};
    const hall=obj875(S.guildHall);
    const flame=q875(hall.flame,0,10),stone=q875(hall.stone,0,10);
    const guild={physAtk:flame,magAtk:flame,
      physDef:stone,magDef:stone};
    return row875('🌱','پایه کلاس و تخصص و سطح',bonusText875(base))+
      row875('🔥','پاداش همیشگی حمله و دفاع',
        bonusText875(permanent)+'<br>سقف هرکدام ۵۰۰۰ است؛ حمله '+
        fa(permanent.physAtk)+' از ۵۰۰۰ و دفاع '+
        fa(permanent.physDef)+' از ۵۰۰۰.')+
      row875('🏰','تالارهای انجمن',
        'شعله سطح '+fa(flame)+' از ۱۰ — سنگ سطح '+fa(stone)+
        ' از ۱۰<br>'+bonusText875(guild))+
      row875('🎽','تجهیزات پوشیده منبع جنگل سوخته',
        bonusText875(derived875('sourcePackDerived828')))+
      row875('🧰','تجهیزات پوشیده منطقه‌ها',
        bonusText875(derived875('regionGearDerived868')))+
      row875('🚩','پرچم‌های برافراشته منطقه‌ها',
        bonusText875(derived875('regionBannersDerived871')))+
      row875('🏅','مهرهای تسلط منطقه‌ها',
        bonusText875(derived875('regionSealsDerived872')))+
      row875('✨','هم‌نوایی ست منطقه',
        bonusText875(derived875('regionSetDerived873')));
  }
  function final875(he){
    const d=he.derived;
    const cap=(label,value,max)=>label+' '+fa(value)+'٪ از سقف '+
      fa(max)+'٪'+(value>=max?' ✅ به سقف رسیده':
      ' — هنوز '+fa(Math.round((max-value)*10)/10)+'٪ جا دارد');
    return row875('⚔️','حمله و دفاع نهایی',
        'حمله فیزیکی '+fa(d.physAtk)+' — حمله جادویی '+
        fa(d.magAtk)+'<br>دفاع فیزیکی '+fa(d.physDef)+
        ' — دفاع جادویی '+fa(d.magDef))+
      row875('❤️','جان و مانای نهایی',
        'جان بیشینه '+fa(d.maxHp)+' — مانای بیشینه '+fa(d.maxMp)+
        '<br>قدرت کلی ⭐ '+fa(d.power)+' — سرعت 💨 '+fa(d.speed||0))+
      row875('🎯','شانس‌ها و سقف‌ها',
        cap('💥 بحرانی',d.crit,35)+'<br>'+
        cap('💨 جاخالی',d.dodge,30)+'<br>'+
        cap('🎯 اصابت',d.accuracy,97));
  }
  function wear875(){
    const w=obj875(S.wear);
    const weapon=S.wear?q875(w.weapon,0,100):100;
    const armor=S.wear?q875(w.armor,0,100):100;
    const temper=q875(w.temper,0,500);
    const factor=v=>v<=0?50:v<25?75:v<50?90:100;
    const source=obj875(S.sourcePack),sourceEq=obj875(source.equipped),
      sourceOwned=obj875(source.owned);
    const sourceWorn=Object.values(sourceEq)
      .filter(id=>id&&q875(sourceOwned[id],0,999999999)>0).length;
    const gear=obj875(S.regionGear),gearEq=obj875(gear.equipped),
      gearOwned=obj875(gear.owned);
    const gearWorn=['weapon','armor','charm']
      .filter(slot=>gearEq[slot]&&gearOwned[gearEq[slot]]).length;
    const active=typeof regionSet873==='function'?regionSet873():0;
    return row875('🔨','فرسودگی و آب‌دادن',
        'دوام سلاح '+fa(weapon)+' از ۱۰۰ — قدرت حمله ×'+
        fa(factor(weapon))+'٪<br>دوام زره '+fa(armor)+
        ' از ۱۰۰ — قدرت دفاع ×'+fa(factor(armor))+'٪'+
        '<br>آب‌دادن خاکستر: حمله +۳ برای '+fa(temper)+
        ' دور نبرد'+(weapon<50||armor<50?
        '<br>⚠️ فرسودگی قدرتت را کم کرده؛ تعمیر پیش برام در آهنگری شهر است.':
        '<br>فرسودگی هنوز قدرتت را کم نکرده است.'))+
      row875('🎽','اسلات‌های پوشیده',
        'مجموع '+fa(sourceWorn+gearWorn)+' از ۱۶ اسلات پر — منبع '+
        fa(sourceWorn)+' از ۱۳ — منطقه '+fa(gearWorn)+' از ۳'+
        '<br>ست فعال منطقه: '+(active&&typeof REGIONS!=='undefined'&&
        REGIONS[active-1]?esc875(REGIONS[active-1].name):'نداری'));
  }
  function skills875(){
    const skills=typeof heroSkills==='function'?heroSkills():[];
    if(!Array.isArray(skills)||!skills.length)
      return row875('✨','مهارت‌ها','مهارتی در دسترس نیست.');
    const lv=q875(S.lv,1,100);
    const unlocked=skills.filter(k=>lv>=q875(k[2],1,100));
    const next=skills.filter(k=>lv<q875(k[2],1,100))
      .sort((a,b)=>a[2]-b[2])[0];
    const rows=skills.map(k=>row875(esc875(k[1]||'✨'),
      esc875(k[0])+' — '+(lv>=k[2]?'✅ باز':'🔒 سطح '+fa(k[2])),
      (k[5]==='heal'?'درمان '+fa(k[4])+'٪ جان':
      'آسیب ×'+fa(k[4]))+' — 🔷 '+fa(k[3])+' مانا')).join('');
    return row875('✨','مهارت‌های باز',
      fa(unlocked.length)+' از '+fa(skills.length)+' مهارت باز است.'+
      (next?'<br>مهارت بعدی: '+esc875(next[0])+' در سطح '+
      fa(next[2])+'.':'<br>همه مهارت‌های کلاس بازند.'))+rows;
  }
  function sheetHtml875(){
    const he=heroStats();
    return '<div data-hero-sheet-v875="1">'+
      cat875('🧙','برگه کامل قهرمان',
        'هویت، تجربه، جان و مانا',progress875(he),true)+
      cat875('📊','آمار پایه ده‌گانه',
        'قدرت، چابکی، هوش و بقیه',baseStats875(he),false)+
      cat875('🧮','منبع هر پاداش',
        'پایه، همیشگی، تالار، تجهیزات، پرچم، مهر و ست',
        sources875(he),true)+
      cat875('🏁','آمار نهایی و سقف‌ها',
        'حمله، دفاع، جان، مانا و شانس‌ها',final875(he),true)+
      cat875('🔨','فرسودگی و اسلات‌ها',
        'دوام، آب‌دادن و پوشیده‌ها',wear875(),false)+
      cat875('✨','مهارت‌ها','باز، قفل و مهارت بعدی',
        skills875(),false)+
      '</div>';
  }
  const prevOpenPanel875=typeof openPanel==='function'?openPanel:null;
  if(false)openPanel=function /* v1247 atlas/ledger duplicate removed */(html,kind){
    prevOpenPanel875(html,kind);
    if(!String(html).includes('<h2>☰ منو</h2>'))return;
    const pn=$('panel');if(!pn||pn.innerHTML.includes(
      'data-hero-sheet-v875'))return;
    const marker='<div class="row"><button class="btn" '+
      'onclick="showSkills()">';
    pn.innerHTML=pn.innerHTML.includes(marker)?
      pn.innerHTML.replace(marker,sheetHtml875()+marker):
      pn.innerHTML.replace('<div class="row closeRow">',
        sheetHtml875()+'<div class="row closeRow">');
  };
  window.__heroSheet875={categories:['progress','base-stats',
    'bonus-sources','final-caps','wear-slots','skills'],
    transparentSources:true,caps:true,wear:true,skills:true,
    viewingChangesNothing:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
