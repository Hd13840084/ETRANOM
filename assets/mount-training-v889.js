/* v889 soul-mount training: at Mira's existing physical stable mount
   panel, an equipped soul mount follows one of three disciplines.
   Real victory count raises its tier; speed and hero stats apply only
   while that soul mount is equipped. No extra HUD/menu button/SQL. */
(function(){
  const PATHS889={
    swift:{icon:'🌪️',name:'آموزش باد خاکستر',
      text:'سرعت حرکت هر رتبه +۳٪ و جاخالی در رتبه‌های بالاتر.'},
    guard:{icon:'🛡️',name:'آموزش زره روحی',
      text:'دفاع قهرمان +۱ و جان بیشینه +۲۰ در هر رتبه.'},
    spirit:{icon:'💠',name:'آموزش پژواک سوار',
      text:'مانای بیشینه +۱۵، اصابت +۱٪ و جاخالی در رتبه‌های بالاتر.'}
  };
  function wins889(){
    const c=S.counters;
    return c&&typeof c==='object'?
      Math.max(0,Math.min(1000000,Math.floor(+c.wins)||0)):0;
  }
  function tier889(wins){
    wins=Math.max(0,Math.floor(+wins)||0);
    return wins>=400?4:wins>=150?3:wins>=50?2:wins>=10?1:0;
  }
  function sanitize889(){
    const m=typeof mountState==='function'?mountState():null;
    if(!m)return null;
    if(!PATHS889[m.training889]||tier889(wins889())<1||
       !Object.keys(m.owned||{}).length)delete m.training889;
    return m.training889&&m.equipped?
      {id:m.training889,tier:tier889(wins889()),mount:m.equipped}:null;
  }
  window.mountTrainingDerived889=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0};
    const p=sanitize889();if(!p)return out;
    if(p.id==='swift')out.dodge+=Math.ceil(p.tier/2);
    if(p.id==='guard'){out.physDef+=p.tier;out.magDef+=p.tier;
      out.maxHp+=20*p.tier}
    if(p.id==='spirit'){out.maxMp+=15*p.tier;
      out.accuracy+=p.tier;out.dodge+=Math.ceil(p.tier/2)}
    return out;
  };
  const prevSpeed889=mountSpeedFactor;
  mountSpeedFactor=function(){
    const base=prevSpeed889(),p=sanitize889();
    return p&&p.id==='swift'?base*(1+.03*p.tier):base;
  };
  window.chooseMountTraining889=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد آموزش مرکب عوض نمی‌شود.');
    const m=mountState();
    if(!m.equipped)return toast('اول پیش میرا سوار مرکب روحی‌ات شو.');
    if(!PATHS889[id])return toast('این آموزش مرکب وجود ندارد.');
    if(tier889(wins889())<1)
      return toast('آموزش مرکب با ۱۰ پیروزی باز می‌شود؛ پیروزی فعلی '+fa(wins889())+' است.');
    m.training889=id;save();beep(940);
    toast(PATHS889[id].icon+' '+PATHS889[id].name+' برای '+MOUNTS[m.equipped][1]+' برگزیده شد.');
    showMailMountStory('mount');
  };
  function html889(){
    const m=mountState(),p=sanitize889(),tier=tier889(wins889());
    let h=IT+'🐴 <b>آموزش مرکب روحی</b><br>'+
      (tier<1?'با ۱۰ پیروزی یکی از سه آموزش باز می‌شود؛ رتبه‌ها در ۱۰، ۵۰، ۱۵۰ و ۴۰۰ پیروزی قوی‌تر می‌شوند.':
        'رتبه فعلی آموزش '+fa(tier)+' از ۴ است؛ اثرش فقط وقتی مرکب روحی سوار است روی سرعت و آمار قهرمان می‌نشیند.');
    if(m.training889)h+='<br>آموزش فعلی: '+PATHS889[m.training889].icon+' '+PATHS889[m.training889].name+
      (p?'':' (پیاده‌ای؛ اثرش خاموش است)');
    h+='<div class="row">';
    for(const[id,path]of Object.entries(PATHS889)){
      h+='<button class="btn '+(m.training889===id?'gold':'')+
        '" onclick="chooseMountTraining889(\''+id+'\')">'+
        path.icon+' '+path.name+'<br><small>'+path.text+
        '</small></button>';
    }
    return h+'</div></div>';
  }
  const prevShow889=showMailMountStory;
  showMailMountStory=async function(context){ /* v1248 training only in mount panel at Mira */
    await prevShow889(context);
    if(context&&context!=='mount')return;
    const pn=$('panel');if(!pn||!pn.innerHTML.includes('مرکب‌های روحی پیش میرا')||!Object.keys(mountState().owned||{}).length)return;
    if(pn.innerHTML.includes('آموزش مرکب روحی'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      html889()+'<div class="row closeRow">');
  };
  sanitize889();
  window.__mountTraining889={paths:3,unlockWins:10,
    tiers:[10,50,150,400],physicalMiraPanel:true,
    equippedOnly:true,speedAndHeroStats:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
