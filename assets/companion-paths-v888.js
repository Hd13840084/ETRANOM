/* v888 companion bond paths: at Mira's existing physical stable
   companion panel, a companion with bond 25+ follows one of three
   distinct paths. The path really raises companion action power and
   hero stats, scaling at bond 25/60/120/300. No extra HUD/menu
   button, no new SQL. */
(function(){
  const PATHS888={
    fang:{icon:'🗡️',name:'مسیر نیش اخگر',
      text:'قدرت عمل هم‌روح هر رتبه +۱۰٪؛ حمله قهرمان +۱ و بحرانی +۱٪ در هر رتبه.'},
    guard:{icon:'🛡️',name:'مسیر نگهبان خاکستر',
      text:'قدرت عمل هم‌روح هر رتبه +۶٪؛ دفاع قهرمان +۱ و جان بیشینه +۱۵ در هر رتبه.'},
    spirit:{icon:'💠',name:'مسیر روح پژواک',
      text:'قدرت عمل هم‌روح هر رتبه +۶٪؛ مانای بیشینه +۱۲، اصابت +۱٪ و جاخالی در رتبه‌های بالاتر.'}
  };
  function tier888(bond){
    bond=Math.max(0,Math.min(300,Math.floor(+bond)||0));
    return bond>=300?4:bond>=120?3:bond>=60?2:bond>=25?1:0;
  }
  function sanitize888(){
    const c=S.companion;
    if(!c||typeof c!=='object'||!COMPANIONS[c.kind]){
      if(c&&typeof c==='object')delete c.path888;
      return null;
    }
    c.bond=Math.max(0,Math.min(300,Math.floor(+c.bond)||0));
    if(!PATHS888[c.path888]||tier888(c.bond)<1)delete c.path888;
    return c.path888?{id:c.path888,tier:tier888(c.bond)}:null;
  }
  window.companionPathsDerived888=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0};
    const p=sanitize888();if(!p)return out;
    if(p.id==='fang'){out.physAtk+=p.tier;out.magAtk+=p.tier;
      out.crit+=p.tier}
    if(p.id==='guard'){out.physDef+=p.tier;out.magDef+=p.tier;
      out.maxHp+=15*p.tier}
    if(p.id==='spirit'){out.maxMp+=12*p.tier;
      out.accuracy+=p.tier;out.dodge+=Math.ceil(p.tier/2)}
    return out;
  };
  const prevInfo888=companionInfo;
  companionInfo=function(){
    const info=prevInfo888();if(!info)return info;
    const p=sanitize888();
    if(!p){delete info.path888;delete info.pathTier888;return info}
    info.path888=p.id;info.pathTier888=p.tier;
    const rate=p.id==='fang'?.10:.06;
    info.power=Math.round(info.power*(1+rate*p.tier));
    return info;
  };
  window.chooseCompanionPath888=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد مسیر هم‌روح عوض نمی‌شود.');
    const c=S.companion;
    if(!c||!COMPANIONS[c.kind])
      return toast('اول پیش میرا پیمان هم‌روح ببند.');
    if(!PATHS888[id])return toast('این مسیر هم‌روح وجود ندارد.');
    if(tier888(c.bond)<1)
      return toast('مسیر هم‌روح با پیوند ۲۵ باز می‌شود؛ پیوند فعلی '+fa(Math.floor(+c.bond)||0)+' است.');
    c.path888=id;save();beep(940);
    toast(PATHS888[id].icon+' '+PATHS888[id].name+' برگزیده شد.');
    showCompanion();
  };
  function html888(){
    const c=S.companion,p=sanitize888(),tier=tier888(c&&c.bond);
    let h=IT+'🦊 <b>مسیر پیوند هم‌روح</b><br>'+
      (tier<1?'با پیوند ۲۵ یکی از سه مسیر باز می‌شود؛ رتبه‌ها در پیوند ۲۵، ۶۰، ۱۲۰ و ۳۰۰ قوی‌تر می‌شوند.':
        'رتبه فعلی مسیر '+fa(tier)+' از ۴ است؛ انتخاب پیش میرا آزاد است و آمارش واقعی روی هم‌روح و قهرمان می‌نشیند.');
    if(p)h+='<br>مسیر فعلی: '+PATHS888[p.id].icon+' '+PATHS888[p.id].name;
    h+='<div class="row">';
    for(const[id,path]of Object.entries(PATHS888)){
      h+='<button class="btn '+(p&&p.id===id?'gold':'')+
        '" onclick="chooseCompanionPath888(\''+id+'\')">'+
        path.icon+' '+path.name+'<br><small>'+path.text+
        '</small></button>';
    }
    return h+'</div></div>';
  }
  const prevShow888=showCompanion;
  showCompanion=function(){
    prevShow888();
    if(!S.companion||!COMPANIONS[S.companion.kind])return;
    const pn=$('panel');if(!pn)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',
      html888()+'<div class="row closeRow">');
  };
  sanitize888();
  window.__companionPaths888={paths:3,unlockBond:25,
    tiers:[25,60,120,300],physicalMiraPanel:true,
    companionPower:true,heroStats:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
