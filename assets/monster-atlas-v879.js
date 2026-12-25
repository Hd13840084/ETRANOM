/* v879 complete monster atlas inside the existing world-map panel.
   All 460 living types are explained from the same definitions and
   battle/drop formulas the game uses. Region rows render lazily when
   their existing details section opens, so opening the map does not
   build 460 rows or hurt FPS. Viewing changes nothing; hunting stays
   walking in the regions and boss rooms. No button, state or SQL. */
(function(){
  const q879=(v,min,max)=>Math.max(min,Math.min(max,
    Math.floor(+v)||0));
  const obj879=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc879=v=>escHtml(v==null?'':v);
  const pct879=(n,total)=>total?Math.round(
    Math.max(0,Math.min(total,n))*100/total):0;
  const typeFa879=t=>t==='phys'?'فیزیکی':t==='magic'?'جادویی':'ترکیبی';
  function cat879(icon,title,sub,body,open,region){
    return '<details'+(open?' open':'')+
      (region?' data-monster-region="'+region+'"':'')+
      ' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row879(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function def879(r,zi,slot){
    try{
      return typeof livingMonsterDef==='function'?
        livingMonsterDef(r,zi,slot):null;
    }catch(e){return null}
  }
  function named879(){return obj879(obj879(S.loot).named)}
  function collection879(r){
    let types=0,ownedTypes=0,ownedQty=0;
    const named=named879();
    for(let zi=1;zi<=5;zi++)
      for(let slot=0;slot<(zi===5?10:9);slot++){
        const d=def879(r,zi,slot);if(!d)continue;
        types++;
        const qty=q879(named[d.drop],0,999999);
        if(qty>0){ownedTypes++;ownedQty+=qty}
      }
    return {types,ownedTypes,ownedQty};
  }
  function difficulty879(){
    let info=null;
    try{info=typeof diffInfo==='function'?diffInfo():null}catch(e){}
    const key=info&&info[0]||S.difficulty||'normal';
    return {
      key,
      name:info&&info[1]||(key==='hell'?'جهنمی':
        key==='hard'?'سخت':'معمولی'),
      power:info&&+info[2]||1,
      reward:info&&+info[3]||1,
      drop:key==='hell'?2.25:key==='hard'?1.5:1
    };
  }
  function dropText879(r,rank,he,diff){
    const base=rank==='normal'?.55:1;
    const luck=q879(he&&he.stats&&he.stats.luk,0,9999);
    const matChance=Math.min(1,
      (base+Math.min(.2,luck*.003))*Math.sqrt(diff.drop));
    let matQty=rank==='normal'?1:3;
    matQty=Math.max(1,Math.floor(matQty*diff.drop)+
      ((matQty*diff.drop)%1?1:0));
    const namedChance=rank==='normal'?
      Math.min(1,.5*diff.drop):1;
    const extra=diff.drop>1?
      ' و شانس نسخه اضافه '+fa(Math.round((diff.drop-1)*40))+'٪':'';
    const potion=Math.min(.6,.12*diff.drop);
    const shard=rank==='normal'?0:Math.min(.75,.25*diff.drop);
    return 'ماده '+REGION_LOOT[r-1][1]+' '+
      esc879(REGION_LOOT[r-1][0])+' با شانس '+
      fa(Math.round(matChance*100))+'٪، حدود ×'+fa(matQty)+
      ' — غنیمت نام‌دار با شانس '+
      fa(Math.round(namedChance*100))+'٪'+extra+
      ' — غبار‌ملکه '+fa(Math.round(potion*100))+'٪'+
      (shard?' — تکه روح '+fa(Math.round(shard*100))+'٪':'');
  }
  function monster879(r,zi,slot,he,diff){
    const d=def879(r,zi,slot);
    if(!d)return '';
    const zone=zoneObj(r,zi);
    const mi=slot===9?5:slot===8?4:slot<4?slot:0;
    let e=null;
    try{e=monsterStats({region:r,zi,lv:zone.lv,mi})}catch(err){}
    const rank=slot===9?'boss':slot===8?'miniboss':'normal';
    const rankFa=slot===9?'👑 باس منطقه':
      slot===8?'⚜️ مینی‌باس':'هیولای معمولی';
    const lv=e?e.lv:zone.lv;
    const luck=q879(he&&he.stats&&he.stats.luk,0,9999);
    const coins=Math.round((40+lv*9)*(1+luck/200)*diff.reward);
    const xp=Math.round((30+lv*4)*diff.reward);
    const qty=q879(named879()[d.drop],0,999999);
    const value=typeof namedLootValue==='function'?
      namedLootValue(d.drop):
      REGION_LOOT[r-1][2]*(slot===9?8:slot===8?5:2);
    let stats='سطح پایه '+fa(lv)+' در محدوده سطح '+
      fa(zone.lv)+' تا '+fa(zone.lvMax);
    let verdict='';
    if(e){
      const atk=e.type==='magic'?e.derived.magAtk:e.derived.physAtk;
      stats+=' — نوع '+typeFa879(e.type)+
        ' — ❤️ '+fa(e.derived.maxHp)+
        ' — ⚔️ '+fa(atk)+
        ' — 🛡️ '+fa(e.derived.physDef)+
        ' — ✨ '+fa(e.derived.magDef)+
        ' — 💥 '+fa(e.derived.crit)+'٪'+
        ' — 💨 '+fa(e.derived.dodge)+'٪'+
        ' — 🎯 '+fa(e.derived.accuracy)+'٪'+
        ' — ⭐ '+fa(e.derived.power);
      const heroPower=q879(he&&he.derived&&he.derived.power,0,999999);
      verdict=heroPower>=e.derived.power*1.25?
        '✅ قدرت کلی تو بالاتر است':
        heroPower>=e.derived.power*.85?
        '⚔️ نبرد نزدیک و هم‌سطح است':
        '⚠️ قدرت کلی هیولا بالاتر است؛ آماده‌تر برگرد';
    }
    let room='';
    if(slot>=8){
      const kind=slot===9?'boss':'mini';
      const until=q879(obj879(S.bossRooms)
        ['bossroom-'+r+'-'+zi+'-'+kind],0,9999999999999);
      const mins=Math.ceil((until-Date.now())/60000);
      room='<br>🚪 اتاق خودش در همین محدوده: '+
        (mins>0?'🔒 '+fa(mins)+' دقیقه تا برگشت مانده':
          '✅ آماده ورود است')+
        ' — صندوق پیروزی: 🪙 '+
        fa(kind==='boss'?900+r*220:260+r*70)+
        ' و 💎 تکه روح +'+fa(kind==='boss'?3:1)+
        ' — خروج اضطراری ۱۰٪ سکه می‌گیرد.';
    }
    return row879(slot===9?'👑':slot===8?'⚜️':'👹',
      esc879(d.name)+' — '+rankFa,
      stats+(verdict?'<br>'+verdict:'')+
      '<br>پاداش پایه با سختی و شانس فعلی تو: 🪙 '+fa(coins)+
      ' — ⭐ '+fa(xp)+' تجربه'+
      (slot<8?' — گله حداکثر ۳ هیولا و پاداش گله بیشتر است':'')+
      '<br>🎁 غنیمت نام‌دار: '+esc879(d.drop)+
      ' — ارزش نزد رن 🪙 '+fa(value)+
      ' — در کیف تو: '+fa(qty)+
      '<br>دراپ با وضعیت فعلی: '+dropText879(r,rank,he,diff)+room);
  }
  function regionHtml879(r){
    const R=REGIONS[r-1],he=heroStats(),diff=difficulty879();
    const col=collection879(r);
    const profile=typeof REGION_MOB_PROFILE!=='undefined'?
      REGION_MOB_PROFILE[r-1]:null;
    const strengths=profile?Object.entries(profile[1]||{})
      .filter(([,v])=>+v>1)
      .sort((a,b)=>b[1]-a[1])
      .map(([k,v])=>esc879((STAT_DEFS[k]||[])[1]||k)+
        ' ×'+fa(Math.round(+v*100))+'٪').join('، '):'';
    let html=row879(R.icon,'منطقه '+fa(r)+' — '+esc879(R.name),
      'سطح '+fa((r-1)*10+1)+' تا '+fa(r*10)+
      ' — نوع حمله هیولاها: '+
      typeFa879(profile&&profile[0])+
      (strengths?'<br>ویژگی برجسته: '+strengths:'')+
      '<br>گونه‌ها: '+fa(col.types)+
      ' — غنیمت نام‌دار جمع‌شده: '+fa(col.ownedTypes)+
      ' از '+fa(col.types)+' ('+
      fa(pct879(col.ownedTypes,col.types))+'٪) — مجموع در کیف: '+
      fa(col.ownedQty)+
      '<br>ماده منطقه در کیف: '+REGION_LOOT[r-1][1]+' '+
      esc879(REGION_LOOT[r-1][0])+' ×'+
      fa(q879(obj879(S.loot)['r'+r],0,999999)));
    for(let zi=1;zi<=5;zi++){
      const zone=zoneObj(r,zi);
      let monsters='';
      for(let slot=0;slot<(zi===5?10:9);slot++)
        monsters+=monster879(r,zi,slot,he,diff);
      html+=cat879('📍','محدوده '+fa(zi)+' — '+esc879(zone.name),
        'سطح '+fa(zone.lv)+' تا '+fa(zone.lvMax)+' — '+
        fa(zi===5?10:9)+' گونه',
        monsters,zi===1);
    }
    return html;
  }
  function summary879(){
    const he=heroStats(),diff=difficulty879();
    let types=0,ownedTypes=0,ownedQty=0;
    for(let r=1;r<=10;r++){
      const c=collection879(r);
      types+=c.types;ownedTypes+=c.ownedTypes;ownedQty+=c.ownedQty;
    }
    const recommended=Math.max(1,Math.min(10,
      Math.ceil(q879(S.lv,1,100)/10)));
    return row879('👹','خلاصه شکار و مجموعه هیولاها',
      'سطح تو '+fa(q879(S.lv,1,100))+
      ' — ⭐ قدرت کلی '+fa(he.derived.power)+
      ' — منطقه مناسب فعلی: منطقه '+fa(recommended)+' «'+
      esc879(REGIONS[recommended-1].name)+'»'+
      '<br>گونه‌ها: '+fa(types)+' — ۴۰۰ معمولی، ۵۰ مینی‌باس و ۱۰ باس منطقه'+
      '<br>غنیمت نام‌دار جمع‌شده: '+fa(ownedTypes)+' از '+
      fa(types)+' ('+fa(pct879(ownedTypes,types))+
      '٪) — مجموع در کیف: '+fa(ownedQty)+
      '<br>سختی فعلی: '+esc879(diff.name)+
      ' — قدرت هیولا ×'+fa(Math.round(diff.power*100))+
      '٪ — پاداش ×'+fa(Math.round(diff.reward*100))+
      '٪ — دراپ ×'+fa(Math.round(diff.drop*100))+'٪'+
      '<br>آمار هر هیولا با همین سختی و شانس فعلی تو حساب شده است. '+
      'این اطلس فقط راهنماست؛ شکار با راه رفتن در منطقه و اتاق باس انجام می‌شود و دکمه تازه‌ای ندارد.');
  }
  function guide879(){
    return row879('🧭','رفتار هیولاهای زنده',
      'در هر محدوده ۱۸ تا ۲۴ هیولای زنده می‌چرخند، می‌خوابند، غذا می‌خورند، '+
      'متوجهت می‌شوند، هشدار می‌دهند و دنبالت می‌آیند؛ رسیدن به برد حمله نبرد کارتی را شروع می‌کند.'+
      '<br>گله‌ها حداکثر ۳ هیولا وارد نبرد می‌کنند و جان، حمله و پاداش گله بیشتر است. '+
      'فرار، هیولاها را مدتی از دنبالت آمدن بازمی‌دارد.')+
      row879('🚪','اتاق مینی‌باس و تالار باس',
      'هر محدوده اتاق مینی‌باس خودش را دارد و محدوده ۵ تالار باس منطقه را هم دارد؛ مجموع ۶۰ اتاق.'+
      '<br>برگشت مینی‌باس ۴ ساعت و باس منطقه ۱۲ ساعت است. خروج اضطراری ۱۰٪ سکه می‌گیرد. '+
      'صندوق و تکه روح هر اتاق کنار همان باس در اطلس نوشته شده است.')+
      row879('🎁','دراپ و پاداش',
      'ماده منطقه، غنیمت نام‌دار هر گونه، غبار‌ملکه و برای مینی‌باس و باس تکه روح می‌افتد. '+
      'سخت و جهنمی قدرت، سکه، تجربه و دراپ را بیشتر می‌کند و شانس تو شانس ماده و سکه را بالا می‌برد.'+
      '<br>مرگ در نبرد ۳٪ تجربه سطح فعلی و ۱٪ سکه را می‌گیرد و سطح کم نمی‌شود؛ در درمانگاه شهر خاکستر به هوش می‌آیی.');
  }
  function atlasHtml879(){
    let regions='';
    for(let r=1;r<=10;r++){
      const R=REGIONS[r-1],col=collection879(r);
      regions+=cat879(R.icon,'هیولاهای منطقه '+fa(r)+' — '+
        esc879(R.name),
        '۴۶ گونه — سطح '+fa((r-1)*10+1)+' تا '+fa(r*10)+
        ' — مجموعه '+fa(col.ownedTypes)+' از '+fa(col.types),
        '<div data-monster-region-body="'+r+'">'+
        row879('👹','برای دیدن هر ۴۶ گونه این بخش را باز کن',
          'آمار، پاداش، دراپ، غنیمت نام‌دار و اتاق باس هر گونه همین‌جا می‌آید.')+
        '</div>',false,r);
    }
    return '<div data-monster-atlas-v879="1">'+
      cat879('👹','اطلس کامل هیولاها',
        'خلاصه ۴۶۰ گونه، مجموعه و سختی فعلی',summary879(),true)+
      cat879('🧭','راهنمای شکار',
        'رفتار زنده، گله، اتاق باس، دراپ و مرگ',guide879(),false)+
      regions+'</div>';
  }
  const prevShowMap879=typeof showMap==='function'?showMap:null;
  if(false)showMap=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowMap879();
    const pn=$('panel');
    if(!pn||pn.innerHTML.includes('data-monster-atlas-v879'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      atlasHtml879()+'<div class="row closeRow">');
    if(typeof pn.querySelectorAll==='function')
      pn.querySelectorAll('[data-monster-region]').forEach(el=>{
        el.addEventListener('toggle',()=>{
          if(!el.open||el.dataset.loaded879)return;
          const r=q879(el.dataset.monsterRegion,1,10);
          const body=el.querySelector(
            '[data-monster-region-body="'+r+'"]');
          if(body)body.innerHTML=regionHtml879(r);
          el.dataset.loaded879='1';
        });
      });
  };
  window.__monsterAtlas879={
    categories:['summary','hunting-guide','regions'],
    regions:10,areas:50,types:460,normal:400,minibosses:50,
    bosses:10,lazyRegions:true,exactBattleStats:true,
    exactDropChances:true,collection:true,bossRooms:60,
    viewingChangesNothing:true,huntingByWalking:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
