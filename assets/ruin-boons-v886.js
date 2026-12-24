/* v886 Rootbound Ruins boons: after exploration stages 2 and 4,
   choose one of four distinct boons in the existing physical Deep
   Gate panel for the rest of the Tehran day. Stats really enter
   heroStats, the next exploration is blocked until the choice, and
   boons reset next Tehran day. No extra HUD/menu button, no new SQL. */
(function(){
  const CHOICES886={
    ember:{icon:'🔥',name:'موهبت اخگر ویرانه',
      text:'حمله فیزیکی و جادویی +۳ و بحرانی +۲٪ تا پایان امروز تهران.'},
    rootstone:{icon:'🪨',name:'موهبت سنگ‌ریشه ویرانه',
      text:'دفاع فیزیکی و جادویی +۳، جان بیشینه +۳۰ و همین حالا ۱۵٪ جان برمی‌گردد.'},
    memory:{icon:'💠',name:'موهبت خاطره ویرانه',
      text:'مانای بیشینه +۲۵، جاخالی +۲٪، اصابت +۲٪ و همین حالا ۲۵٪ مانا برمی‌گردد.'},
    thread:{icon:'🧵',name:'موهبت نخ کهن ویرانه',
      text:'سرعت +۳، بازسازی جان و مانا +۱، جاخالی +۱٪ و اصابت +۱٪ تا پایان امروز تهران.'}
  };
  function sanitize886(){
    const d=sourceDeepState830(),day=tehranDay();
    if(d.ruinBoonDay!==day){
      d.ruinBoonDay=day;d.ruinBoons=[];d.ruinBoonEarned=0;
    }
    d.ruinBoonEarned=Math.max(0,Math.min(2,
      Math.floor(d.ruinBoonEarned)||0));
    const seen={};
    d.ruinBoons=(Array.isArray(d.ruinBoons)?
      d.ruinBoons:[]).filter(id=>{
        if(!CHOICES886[id]||seen[id])return false;
        seen[id]=1;return true;
      }).slice(0,d.ruinBoonEarned);
    return d;
  }
  function pending886(){
    const d=sanitize886();
    return d.ruinBoons.length<d.ruinBoonEarned?
      d.ruinBoons.length+1:0;
  }
  window.ruinBoonsDerived886=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0,
      speed:0,regenHp:0,regenMp:0};
    for(const id of sanitize886().ruinBoons){
      if(id==='ember'){out.physAtk+=3;out.magAtk+=3;out.crit+=2}
      if(id==='rootstone'){out.physDef+=3;out.magDef+=3;out.maxHp+=30}
      if(id==='memory'){out.maxMp+=25;out.dodge+=2;out.accuracy+=2}
      if(id==='thread'){out.speed+=3;out.regenHp+=1;out.regenMp+=1;
        out.dodge+=1;out.accuracy+=1}
    }
    return out;
  };
  window.chooseRuinBoon886=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد موهبت ویرانه انتخاب نمی‌شود.');
    if(!CHOICES886[id])return toast('این موهبت ویرانه وجود ندارد.');
    const d=sanitize886(),pending=pending886();
    if(!pending)return toast('الان نوبت انتخاب موهبت ویرانه نیست.');
    if(d.ruinBoons.includes(id))
      return toast('این موهبت امروز فعال است؛ موهبت دیگری برگزین.');
    d.ruinBoons.push(id);
    let restored='';
    if(id==='rootstone'){
      const got=Math.min(Math.round(maxHp()*.15),
        Math.max(0,maxHp()-S.hp));
      S.hp=clamp(S.hp+got,0,maxHp());
      restored='؛ جان +'+fa(got);
    }
    if(id==='memory'){
      const got=Math.min(Math.round(maxMp()*.25),
        Math.max(0,maxMp()-S.mp));
      S.mp=clamp(S.mp+got,0,maxMp());
      restored='؛ مانا +'+fa(got);
    }
    hud();save();beep(990);
    toast(CHOICES886[id].icon+' '+CHOICES886[id].name+
      ' فعال شد'+restored+'.');
    showDeep();
  };
  function html886(){
    const d=sanitize886();
    if(!d.ruinBoonEarned&&!d.ruinBoons.length)return '';
    const pending=pending886();
    let h=IT+'🗿 <b>موهبت‌های خرابه‌های ریشه‌پوش</b><br>'+
      'پس از مرحله‌های ۲ و ۴ اکتشاف یک موهبت برای ادامه امروز تهران انتخاب می‌کنی؛ فردا از نو.';
    if(d.ruinBoons.length)h+='<br>فعال امروز: '+d.ruinBoons.map(id=>
      CHOICES886[id].icon+' '+CHOICES886[id].name).join('، ');
    if(pending){
      h+='<br><b>موهبت '+fa(pending)+' از ۲ را همین‌جا انتخاب کن؛ اکتشاف بعدی بدون آن شروع نمی‌شود.</b><div class="row">';
      for(const[id,c]of Object.entries(CHOICES886)){
        if(d.ruinBoons.includes(id))continue;
        h+='<button class="btn gold" onclick="chooseRuinBoon886(\''+
          id+'\')">'+c.icon+' '+c.name+'<br><small>'+c.text+
          '</small></button>';
      }
      h+='</div>';
    }
    return h+'</div>';
  }
  const prevShowDeep886=showDeep;
  showDeep=function(){
    prevShowDeep886();
    const pn=$('panel');if(!pn)return;
    const h=html886();if(!h)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevSourceRuins886=sourceRuins830;
  sourceRuins830=function(){
    if(pending886()){
      toast('🗿 اول موهبت ویرانه را در همین دروازه انتخاب کن؛ اکتشاف بعدی بدون آن شروع نمی‌شود.');
      return showDeep();
    }
    const before=sourceDeepState830().ruinsStage;
    const out=prevSourceRuins886();
    const d=sanitize886();
    if((before===1||before===3)&&S.lv>=10){
      d.ruinBoonEarned=Math.min(2,d.ruinBoonEarned+1);
      save();showDeep();
    }
    return out;
  };
  sanitize886();
  window.__ruinBoons886={choices:4,choiceStages:[2,4],
    physicalDeepGate:true,statsInHeroStats:true,tehranDayOnly:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
