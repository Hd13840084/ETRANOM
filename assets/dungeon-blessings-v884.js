/* v884 dungeon blessings: a distinct ETRANOM choice inside the
   existing physical Deep Gate dungeon run. After waves 2 and 4 the
   player chooses one of three blessings for the remaining waves;
   its stats really enter heroStats and end with the run. No extra
   HUD/menu button and no new SQL. */
(function(){
  const CHOICES884={
    flame:{icon:'🔥',name:'برکت شعله ژرفا',
      text:r=>'حمله فیزیکی و جادویی +'+fa(2+r)+' و بحرانی +۲٪ تا پایان همین سیاه‌چال.'},
    stone:{icon:'🪨',name:'برکت سنگ ژرفا',
      text:r=>'دفاع فیزیکی و جادویی +'+fa(2+r)+'، جان بیشینه +'+fa(20+r*5)+' و همین حالا ۲۰٪ جان برمی‌گردد.'},
    echo:{icon:'🌌',name:'برکت پژواک ژرفا',
      text:r=>'مانای بیشینه +'+fa(15+r*5)+'، جاخالی +۲٪، اصابت +۲٪ و همین حالا ۳۰٪ مانا برمی‌گردد.'}
  };
  function sanitize884(){
    const d=deepState();
    if(!d.run)return d;
    const allowed=d.run.wave>=5?2:d.run.wave>=3?1:0,seen={};
    d.run.blessings=(Array.isArray(d.run.blessings)?
      d.run.blessings:[]).filter(id=>{
        if(!CHOICES884[id]||seen[id])return false;
        seen[id]=1;return true;
      }).slice(0,allowed);
    return d;
  }
  function pending884(){
    const d=sanitize884();
    if(!d.run)return 0;
    if(d.run.wave===3&&d.run.blessings.length<1)return 1;
    if(d.run.wave===5&&d.run.blessings.length<2)return 2;
    return 0;
  }
  window.dungeonBlessingsDerived884=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0};
    const d=sanitize884();
    if(!d.run)return out;
    const r=d.run.r;
    for(const id of d.run.blessings){
      if(id==='flame'){out.physAtk+=2+r;out.magAtk+=2+r;out.crit+=2}
      if(id==='stone'){out.physDef+=2+r;out.magDef+=2+r;out.maxHp+=20+r*5}
      if(id==='echo'){out.maxMp+=15+r*5;out.dodge+=2;out.accuracy+=2}
    }
    return out;
  };
  window.chooseDungeonBlessing884=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد برکت ژرفا انتخاب نمی‌شود.');
    if(!CHOICES884[id])return toast('این برکت ژرفا وجود ندارد.');
    const d=sanitize884(),pending=pending884();
    if(!pending)return toast('الان نوبت انتخاب برکت ژرفا نیست.');
    if(d.run.blessings.includes(id))
      return toast('این برکت در همین سیاه‌چال فعال است؛ برکت دیگری برگزین.');
    d.run.blessings.push(id);
    let restored='';
    if(id==='stone'){
      const got=Math.min(Math.round(maxHp()*.2),
        Math.max(0,maxHp()-S.hp));
      S.hp=clamp(S.hp+got,0,maxHp());
      restored='؛ جان +'+fa(got);
    }
    if(id==='echo'){
      const got=Math.min(Math.round(maxMp()*.3),
        Math.max(0,maxMp()-S.mp));
      S.mp=clamp(S.mp+got,0,maxMp());
      restored='؛ مانا +'+fa(got);
    }
    hud();save();beep(990);
    toast(CHOICES884[id].icon+' '+CHOICES884[id].name+
      ' فعال شد'+restored+'.');
    showDeep();
  };
  function html884(){
    const d=sanitize884();
    if(!d.run)return '';
    const r=d.run.r,pending=pending884();
    let h=IT+'✨ <b>برکت‌های ژرفای '+escHtml(DUNGEONS[r-1][0])+
      '</b><br>پس از موج ۲ و ۴، یک برکت برای موج‌های باقی‌مانده '+
      'همین سیاه‌چال انتخاب می‌کنی؛ با پاک‌سازی یا رها کردن تمام می‌شود.';
    if(d.run.blessings.length)h+='<br>فعال: '+d.run.blessings.map(id=>
      CHOICES884[id].icon+' '+CHOICES884[id].name).join('، ');
    if(pending){
      h+='<br><b>برکت '+(pending===1?'نخست':'دوم')+
        ' را همین‌جا انتخاب کن؛ موج بعدی بدون آن شروع نمی‌شود.</b>'+
        '<div class="row">';
      for(const[id,c]of Object.entries(CHOICES884)){
        if(d.run.blessings.includes(id))continue;
        h+='<button class="btn gold" onclick="chooseDungeonBlessing884(\''+
          id+'\')">'+c.icon+' '+c.name+'<br><small>'+c.text(r)+
          '</small></button>';
      }
      h+='</div>';
    }
    return h+'</div>';
  }
  const prevShowDeep884=showDeep;
  showDeep=function(){
    prevShowDeep884();
    const pn=$('panel');if(!pn)return;
    const h=html884();if(!h)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevDeepWave884=deepWave;
  deepWave=function(){
    if(pending884()){
      toast('✨ اول برکت ژرفا را در همین دروازه انتخاب کن؛ موج بعدی بدون آن شروع نمی‌شود.');
      return showDeep();
    }
    return prevDeepWave884();
  };
  window.__dungeonBlessings884={choices:3,choicePoints:[2,4],
    physicalDeepGate:true,statsInHeroStats:true,endsWithRun:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
