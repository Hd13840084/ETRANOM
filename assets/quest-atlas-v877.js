/* v877 complete quest atlas inside the existing quest panel.
   Eron asked for much more detail. Every quest family now explains
   where it is taken, what is active or ready, what is locked and
   what comes next. Derived from existing state only: viewing
   changes nothing, accept and turn-in stay beside the real NPC,
   and there is no extra button, state or SQL. */
(function(){
  const q877=(v,min,max)=>Math.max(min,Math.min(max,
    Math.floor(+v)||0));
  const obj877=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  const esc877=v=>escHtml(v==null?'':v);
  const pct877=(n,total)=>total?Math.round(
    Math.max(0,Math.min(total,n))*100/total):0;
  function cat877(icon,title,sub,body,open){
    return '<details'+(open?' open':'')+' style="margin:8px 0">'+
      '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
      icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
      '</summary>'+body+'</details>';
  }
  function row877(icon,title,detail){
    return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
  }
  function chainStep877(r){
    if(r===1)return q877(obj877(S.sourceQuest).step,0,6);
    return q877(obj877(obj877(S.regionChains)[r]).step,0,6);
  }
  function sourceReady877(){
    const q=obj877(S.sourceQuest),step=chainStep877(1);
    const def=typeof SOURCE_QUESTS830!=='undefined'?
      SOURCE_QUESTS830[step]:null;
    if(!def||q.state!=='active'||!q.defeated)return false;
    const mats=obj877(obj877(S.sourcePack).mats);
    return def.mats.every(([id,n])=>(+mats[id]||0)>=n);
  }
  function regionReady877(r){
    const q=obj877(obj877(S.regionChains)[r]),step=chainStep877(r);
    if(step>=6||q.state!=='active'||!q.defeated)return false;
    return (+obj877(S.loot)['r'+r]||0)>=3+step;
  }
  function chains877(){
    let seals=0,rows='';
    for(let r=1;r<=10;r++){
      const step=chainStep877(r);seals+=step;
      const R=REGIONS[r-1];
      if(step>=6){
        rows+=row877('✅','منطقه '+fa(r)+' — '+esc877(R.name),
          'زنجیره کامل — هر ۶ مهر را داری.');
        continue;
      }
      const prevDone=r===1||chainStep877(r-1)>=6;
      if(!prevDone){
        rows+=row877('🔒','منطقه '+fa(r)+' — '+esc877(R.name),
          'اول زنجیره '+(r===2?'اصلی جنگل سوخته پیش تورن':
          'منطقه '+fa(r-1)+' «'+esc877(REGIONS[r-2].name)+'»')+
          ' را کامل کن — مهر '+fa(step)+' از ۶.');
        continue;
      }
      const q=obj877(r===1?S.sourceQuest:
        obj877(S.regionChains)[r]);
      const ready=r===1?sourceReady877():regionReady877(r);
      const where=r===1?'پیش تورن در انجمن شهر خاکستر':
        'پیش نگهبان مرکز '+esc877(R.name);
      let objective='';
      if(r===1&&typeof SOURCE_QUESTS830!=='undefined'&&
         SOURCE_QUESTS830[step]){
        const d=SOURCE_QUESTS830[step];
        objective='«'+esc877(d.name)+'» — شکست '+esc877(d.target)+
          ' در محدوده '+fa(d.area)+' و تحویل مواد منبع'+
          '<br>هدف شکست: '+(q.defeated?'✅ انجام شده':'هنوز نه')+
          ' — جایزه: 🪙 '+fa(d.gold)+' و ⭐ '+fa(d.xp);
      }else{
        const zi=step<5?step+1:5;
        let target=step<5?'مینی‌باس محدوده':'باس منطقه';
        try{
          const d=typeof livingMonsterDef==='function'?
            livingMonsterDef(r,zi,step<5?8:9):null;
          if(d&&d.name)target=d.name;
        }catch(e){}
        const mat=REGION_LOOT[r-1],need=3+step;
        objective='محدوده '+fa(zi)+' «'+esc877(R.zones[zi-1])+
          '» — شکست '+esc877(target)+' در '+
          (step<5?'اتاق مینی‌باس':'تالار باس منطقه')+
          '<br>هدف شکست: '+(q.defeated?'✅ انجام شده':'هنوز نه')+
          ' — تحویل '+esc877(mat[1])+' '+esc877(mat[0])+' '+
          fa(Math.min(+obj877(S.loot)['r'+r]||0,need))+' از '+fa(need)+
          '<br>جایزه: 🪙 '+fa((180+70*step)*r)+' و ⭐ '+
          fa((160+60*step)*r);
      }
      rows+=row877(ready?'✅':q.state==='active'?'📜':'!',
        'منطقه '+fa(r)+' — '+esc877(R.name)+' — مرحله '+
        fa(step+1)+' از ۶',
        objective+'<br>'+(ready?'✅ آماده تحویل '+where+'.':
        q.state==='active'?'فعال است؛ پس از کامل کردن هدف و مواد '+
        where+' برگرد.':'برای قبول '+where+' برو و با او صحبت کن.')+
        ' — مهر '+fa(step)+' از ۶.');
    }
    return {seals,html:rows};
  }
  function buildingQuests877(){
    const buildings=typeof ALL_B!=='undefined'?ALL_B:[];
    let active=0,ready=0,done=0,rows='';
    for(const b of buildings){
      const q=obj877(obj877(S.quests)[b.id]);
      const state=['active','ready','done'].includes(q.state)?
        q.state:'available';
      if(state==='active')active++;
      if(state==='ready')ready++;
      if(state==='done')done++;
      let next='';
      try{
        const nq=typeof questOf==='function'?questOf(b):null;
        if(nq)next='مرحله بعدی: '+esc877(nq.title)+' — '+
          esc877(nq.text)+' — جایزه 🪙 '+fa(nq.reward||0)+
          ' و ⭐ '+fa(nq.xp||0);
      }catch(e){}
      rows+=row877(esc877(b.icon||'🏠'),esc877(b.name)+' — '+
        esc877(b.npc),
        (state==='ready'?'✅ آماده تحویل پیش '+esc877(b.npc)+
          ' — '+esc877(q.title||'')+' — '+esc877(q.text||''):
        state==='active'?'📜 فعال — '+esc877(q.title||'')+' — '+
          esc877(q.text||'')+' — انجامش بده و پیش '+esc877(b.npc)+
          ' برگرد.':
        state==='done'?'✅ مرحله '+
          fa(q877(q.tier,1,999999))+' انجام شده؛ مرحله بعدی پیش '+
          esc877(b.npc)+' باز است.':
        '! هنوز قبول نشده؛ کنار '+esc877(b.npc)+' در '+
          esc877(b.name)+' صحبت کن.')+
        (next?'<br>'+next:''));
    }
    return {active,ready,done,total:buildings.length,html:rows};
  }
  function ledger877(){
    const day=typeof tehranDay==='function'?tehranDay():0;
    const week=Math.floor(day/7),m=obj877(S.missions);
    const daily=m.day===day,weekly=m.week===week;
    const streak=q877(m.streak,0,3650);
    if(typeof missionSet!=='function')
      return {ready:0,html:row877('📜','دفتر خاکستر',
        'دفتر روزانه و هفتگی پیش تورن در انجمن شهر خاکستر است.')};
    let ready=0;
    const setHtml=(set,prog,claimed,mult,label)=>{
      let done=0,claimedN=0,rows='';
      for(const q of set){
        const need=q[2]*mult;
        const p=q877(obj877(prog)[q[0]],0,need);
        const isClaimed=!!obj877(claimed)[q[0]];
        if(p>=need)done++;
        if(isClaimed)claimedN++;
        if(p>=need&&!isClaimed)ready++;
        rows+='• '+esc877(q[3])+' '+esc877(q[1])+' — '+fa(p)+
          ' از '+fa(need)+(isClaimed?' ✅ جایزه گرفته شد':
          p>=need?' ✅ آماده گرفتن جایزه پیش تورن':'')+'<br>';
      }
      return row877('📜',label+' — '+fa(done)+' از '+fa(set.length)+
        ' کامل، '+fa(claimedN)+' جایزه گرفته‌شده',rows);
    };
    const html=row877('🔥','زنجیره مهر خاکستر',
      fa(streak)+' روز — دفتر نیمه‌شب به وقت تهران تازه می‌شود و '+
      'جایزه با زنجیره بیشتر می‌شود؛ قبول و جایزه پیش تورن است.')+
      setHtml(missionSet(day),daily?m.prog:{},daily?m.claimed:{},1,
        'مأموریت‌های روزانه امروز')+
      setHtml(missionSet(week+9999),weekly?m.wprog:{},
        weekly?m.wclaimed:{},3,'مأموریت‌های هفتگی این هفته');
    return {ready,html};
  }
  function guestErrands877(){
    const buildings=typeof ALL_B!=='undefined'?ALL_B:[];
    const day=typeof tehranDay==='function'?tehranDay():0;
    let active=0,ready=0,done=0,rows='';
    for(const b of buildings){
      const q=obj877(obj877(S.guestErrands)[b.id]);
      const state=q.day===day&&
        ['active','ready','done'].includes(q.state)?q.state:'available';
      if(state==='active')active++;
      if(state==='ready')ready++;
      if(state==='done')done++;
      if(state==='available')continue;
      let guest='مهمان',text='';
      try{
        if(typeof guestOf721==='function')guest=guestOf721(b).name;
        if(typeof guestErrandOf729==='function')
          text=guestErrandOf729(b).text;
      }catch(e){}
      rows+=row877(state==='ready'?'✅':state==='done'?'🏁':'📜',
        esc877(guest)+' — '+esc877(b.name),
        esc877(text)+'<br>'+(state==='ready'?
        '✅ آماده تحویل پیش '+esc877(guest)+' در '+esc877(b.name)+'.':
        state==='done'?'✅ کار امروز این مهمان انجام و جایزه گرفته شد.':
        'فعال است؛ خدمت واقعی ساختمان را انجام بده و پیش '+
        esc877(guest)+' برگرد.'));
    }
    const available=buildings.length-active-ready-done;
    return {active,ready,done,available,total:buildings.length,
      html:row877('🧑','کارهای مهمان امروز',
        'هر ساختمان یک مهمان و یک کار روزانه دارد؛ قبول و تحویل '+
        'کنار خود مهمان داخل همان ساختمان است.'+
        '<br>فعال: '+fa(active)+' — آماده تحویل: '+fa(ready)+
        ' — انجام‌شده: '+fa(done)+' — هنوز قبول‌نشده: '+
        fa(available)+' از '+fa(buildings.length))+rows};
  }
  function storyDeep877(){
    const choices=obj877(obj877(S.story).choices);
    const chapters=typeof STORY!=='undefined'?STORY:[];
    let chosen=0,rows='';
    chapters.forEach((ch,i)=>{
      const c=choices[i]===0||choices[i]===1?choices[i]:null;
      if(c!==null)chosen++;
      rows+='• '+(c!==null?'✅':'⬜')+' '+esc877(ch[0])+
        (c!==null?' — انتخاب تو: «'+esc877(ch[2+c])+'»':
        ' — هنوز انتخاب نشده؛ پیش سنا در معبد آتش روایت را ادامه بده.')+
        '<br>';
    });
    const day=typeof tehranDay==='function'?tehranDay():0;
    const week=Math.floor(day/7),region=week%10+1;
    const raw=obj877(S.deepEvent);
    const e=raw.week===week&&raw.region===region?raw:{};
    const objectives=(e.dungeon?1:0)+(e.tower?1:0)+(e.hidden?1:0);
    const deepReady=objectives>=3&&!e.claimed;
    const mat=REGION_LOOT[region-1];
    const deep=row877('🌌','رویداد هفتگی گذر ژرفا — منطقه '+
      fa(region)+' «'+esc877(REGIONS[region-1].name)+'»',
      (e.dungeon?'✅':'⬜')+' پاک‌سازی سیاه‌چال همین منطقه<br>'+
      (e.tower?'✅':'⬜')+' شکست باس طبقه ۴، ۸، ۱۲، ۱۶ یا ۲۰ برج باستانی<br>'+
      (e.hidden?'✅':'⬜')+' حل راز پنهان امروز<br>'+
      'جایزه در دروازه ژرفای فیزیکی: 🪙 '+fa(500+region*250)+
      ' و ⭐ '+fa(300+region*100)+' و ژرفا +۵ و '+
      esc877(mat[1])+' '+esc877(mat[0])+' +'+fa(3+region)+
      '<br>'+(e.claimed?'✅ جایزه این هفته گرفته شده است.':
      deepReady?'✅ هر سه کار کامل است؛ جایزه را از دروازه ژرفا بگیر.':
      fa(objectives)+' از ۳ کار انجام شده است.'));
    return {chosen,total:chapters.length,deepReady,
      html:row877('📖','روایت تاج خاکستر — '+fa(chosen)+' از '+
        fa(chapters.length)+' فصل',rows)+deep};
  }
  function atlasHtml877(){
    const chains=chains877(),building=buildingQuests877(),
      ledger=ledger877(),guest=guestErrands877(),story=storyDeep877();
    const ready=(sourceReady877()?1:0)+
      [2,3,4,5,6,7,8,9,10].filter(regionReady877).length+
      building.ready+ledger.ready+guest.ready+
      (story.deepReady?1:0);
    const summary=row877('📜','خلاصه مأموریت‌ها',
      'مهرهای زنجیره منطقه‌ها: '+fa(chains.seals)+' از ۶۰ ('+
      fa(pct877(chains.seals,60))+'٪)'+
      '<br>مأموریت ساختمان: فعال '+fa(building.active)+
      ' — آماده تحویل '+fa(building.ready)+' — مرحله انجام‌شده '+
      fa(building.done)+' از '+fa(building.total)+' ساختمان'+
      '<br>کار مهمان امروز: فعال '+fa(guest.active)+
      ' — آماده تحویل '+fa(guest.ready)+' — انجام‌شده '+
      fa(guest.done)+' از '+fa(guest.total)+
      '<br>روایت تاج: '+fa(story.chosen)+' از '+fa(story.total)+
      ' فصل — آماده تحویل و جایزه در همه خانواده‌ها: '+fa(ready)+
      '<br>این اطلس فقط راهنماست؛ قبول و تحویل کنار NPC واقعی '+
      'همان ساختمان و منطقه انجام می‌شود و دکمه تازه‌ای ندارد.');
    return '<div data-quest-atlas-v877="1">'+
      cat877('📜','اطلس کامل مأموریت‌ها',
        'خلاصه آماده‌ها و پیشرفت همه خانواده‌ها',summary,true)+
      cat877('🌌','زنجیره‌های منطقه',
        'جنگل سوخته و ۹ زنجیره نگهبان؛ هدف، ماده، جایزه و قفل',
        chains.html,true)+
      cat877('🏠','مأموریت ساختمان‌ها',
        'هر ۲۷ ساختمان شهر و آبادی، نگهبان، مرحله و جایزه بعدی',
        building.html,false)+
      cat877('🔥','دفتر خاکستر',
        'روزانه و هفتگی پیش تورن و زنجیره مهر',ledger.html,false)+
      cat877('🧑','کارهای مهمان',
        'کار روزانه مهمان هر ساختمان و آماده‌های تحویل',
        guest.html,false)+
      cat877('📖','روایت و گذر ژرفا',
        'فصل‌های تاج خاکستر و رویداد هفتگی دروازه ژرفا',
        story.html,false)+
      '</div>';
  }
  const prevShowQuests877=typeof showQuests==='function'?showQuests:null;
  if(false)showQuests=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowQuests877();
    const pn=$('panel');
    if(!pn||pn.innerHTML.includes('data-quest-atlas-v877'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      atlasHtml877()+'<div class="row closeRow">');
  };
  window.__questAtlas877={categories:['summary','chains',
    'building-quests','ledger','guest-errands','story-deep'],
    chains:10,chainSteps:60,buildings:27,guestErrands:27,
    storyChapters:10,readySummary:true,viewingChangesNothing:true,
    acceptTurnInAtNpc:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
