/* v885 Ancient Tower relics: after each tower boss floor 4/8/12/16,
   choose one of four distinct relics in the existing physical Deep
   Gate panel for the rest of that climb. Stats really enter heroStats,
   the next floor is blocked until the choice, and relics end when the
   climb ends. No extra HUD/menu button and no new SQL. */
(function(){
  const CHOICES885={
    sun:{icon:'☀️',name:'یادگار خورشید برج',
      text:'حمله فیزیکی و جادویی +۳ و بحرانی +۲٪ تا پایان همین صعود.'},
    root:{icon:'🌳',name:'یادگار ریشه برج',
      text:'دفاع فیزیکی و جادویی +۳، جان بیشینه +۳۰ و همین حالا ۱۵٪ جان برمی‌گردد.'},
    moon:{icon:'🌙',name:'یادگار ماه برج',
      text:'مانای بیشینه +۲۵، جاخالی +۲٪، اصابت +۲٪ و همین حالا ۲۵٪ مانا برمی‌گردد.'},
    wind:{icon:'🌬️',name:'یادگار باد برج',
      text:'سرعت +۳، بازسازی جان و مانا +۱، جاخالی +۱٪ و اصابت +۱٪ تا پایان همین صعود.'}
  };
  function allowed885(floor){
    if(!floor)return 0;
    if(floor>=17)return 4;
    if(floor>=13)return 3;
    if(floor>=9)return 2;
    if(floor>=5)return 1;
    return 0;
  }
  function sanitize885(){
    const d=deepState();
    if(!d.towerFloor){d.towerRelics=[];return d}
    const seen={};
    d.towerRelics=(Array.isArray(d.towerRelics)?
      d.towerRelics:[]).filter(id=>{
        if(!CHOICES885[id]||seen[id])return false;
        seen[id]=1;return true;
      }).slice(0,allowed885(d.towerFloor));
    return d;
  }
  function pending885(){
    const d=sanitize885();
    if(![5,9,13,17].includes(d.towerFloor))return 0;
    const need=allowed885(d.towerFloor);
    return d.towerRelics.length<need?need:0;
  }
  window.towerRelicsDerived885=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0,
      speed:0,regenHp:0,regenMp:0};
    const d=sanitize885();
    if(!d.towerFloor)return out;
    for(const id of d.towerRelics){
      if(id==='sun'){out.physAtk+=3;out.magAtk+=3;out.crit+=2}
      if(id==='root'){out.physDef+=3;out.magDef+=3;out.maxHp+=30}
      if(id==='moon'){out.maxMp+=25;out.dodge+=2;out.accuracy+=2}
      if(id==='wind'){out.speed+=3;out.regenHp+=1;out.regenMp+=1;
        out.dodge+=1;out.accuracy+=1}
    }
    return out;
  };
  window.chooseTowerRelic885=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد یادگار برج انتخاب نمی‌شود.');
    if(!CHOICES885[id])return toast('این یادگار برج وجود ندارد.');
    const d=sanitize885(),pending=pending885();
    if(!pending)return toast('الان نوبت انتخاب یادگار برج نیست.');
    if(d.towerRelics.includes(id))
      return toast('این یادگار در همین صعود فعال است؛ یادگار دیگری برگزین.');
    d.towerRelics.push(id);
    let restored='';
    if(id==='root'){
      const got=Math.min(Math.round(maxHp()*.15),
        Math.max(0,maxHp()-S.hp));
      S.hp=clamp(S.hp+got,0,maxHp());
      restored='؛ جان +'+fa(got);
    }
    if(id==='moon'){
      const got=Math.min(Math.round(maxMp()*.25),
        Math.max(0,maxMp()-S.mp));
      S.mp=clamp(S.mp+got,0,maxMp());
      restored='؛ مانا +'+fa(got);
    }
    hud();save();beep(990);
    toast(CHOICES885[id].icon+' '+CHOICES885[id].name+
      ' فعال شد'+restored+'.');
    showDeep();
  };
  function html885(){
    const d=sanitize885();
    if(!d.towerFloor)return '';
    const pending=pending885();
    let h=IT+'🗼 <b>یادگارهای برج باستانی</b><br>'+
      'پس از باس طبقه‌های ۴، ۸، ۱۲ و ۱۶ یک یادگار برای ادامه همین صعود انتخاب می‌کنی؛ با فتح طبقه ۲۰ تمام می‌شود.';
    if(d.towerRelics.length)h+='<br>فعال: '+d.towerRelics.map(id=>
      CHOICES885[id].icon+' '+CHOICES885[id].name).join('، ');
    if(pending){
      h+='<br><b>یادگار '+fa(pending)+' از ۴ را همین‌جا انتخاب کن؛ طبقه '+
        fa(d.towerFloor)+' بدون آن شروع نمی‌شود.</b><div class="row">';
      for(const[id,c]of Object.entries(CHOICES885)){
        if(d.towerRelics.includes(id))continue;
        h+='<button class="btn gold" onclick="chooseTowerRelic885(\''+
          id+'\')">'+c.icon+' '+c.name+'<br><small>'+c.text+
          '</small></button>';
      }
      h+='</div>';
    }
    return h+'</div>';
  }
  const prevShowDeep885=showDeep;
  showDeep=function(){
    prevShowDeep885();
    const pn=$('panel');if(!pn)return;
    const h=html885();if(!h)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevSourceTower885=sourceTower830;
  sourceTower830=function(){
    if(pending885()){
      toast('🗼 اول یادگار برج را در همین دروازه انتخاب کن؛ طبقه بعدی بدون آن شروع نمی‌شود.');
      return showDeep();
    }
    return prevSourceTower885();
  };
  window.__towerRelics885={choices:4,choiceFloors:[4,8,12,16],
    physicalDeepGate:true,statsInHeroStats:true,endsWithClimb:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
