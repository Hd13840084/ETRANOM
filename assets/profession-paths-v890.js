/* v890 profession mastery paths: at Toren's existing physical
   achievements/professions panel, earned profession levels unlock one
   of three distinct disciplines. Its tier enters heroStats; invalid or
   unearned choices are sanitized. No extra HUD/menu button/SQL. */
(function(){
  const PATHS890={
    ember:{icon:'🔥',name:'استادی اخگرساز',
      text:'حمله +۱ و ضربه بحرانی در رتبه‌های بالاتر.'},
    root:{icon:'🌿',name:'استادی ریشه‌بان',
      text:'دفاع +۱ و جان بیشینه +۲۵ در هر رتبه.'},
    echo:{icon:'📜',name:'استادی کاتب پژواک',
      text:'مانای بیشینه +۲۰، اصابت +۱٪ و جاخالی در رتبه‌های بالاتر.'}
  };
  function earned890(){
    const p=typeof profState==='function'?profState():S.prof;
    if(!p||typeof p!=='object')return 0;
    return Object.keys(PROFESSIONS).reduce((sum,k)=>{
      const pr=p[k]&&typeof p[k]==='object'?p[k]:{};
      return sum+Math.max(0,Math.min(99,(Math.floor(+pr.lv)||1)-1));
    },0);
  }
  function tier890(earned){
    earned=Math.max(0,Math.floor(+earned)||0);
    return earned>=150?4:earned>=70?3:earned>=30?2:earned>=10?1:0;
  }
  function sanitize890(){
    const tier=tier890(earned890());
    if(!PATHS890[S.profPath890]||tier<1)delete S.profPath890;
    return S.profPath890?{id:S.profPath890,tier,earned:earned890()}:null;
  }
  window.professionPathsDerived890=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0,accuracy:0};
    const p=sanitize890();if(!p)return out;
    if(p.id==='ember'){out.physAtk+=p.tier;out.magAtk+=p.tier;
      out.crit+=Math.ceil(p.tier/2)}
    if(p.id==='root'){out.physDef+=p.tier;out.magDef+=p.tier;
      out.maxHp+=25*p.tier}
    if(p.id==='echo'){out.maxMp+=20*p.tier;
      out.accuracy+=p.tier;out.dodge+=Math.ceil(p.tier/2)}
    return out;
  };
  window.chooseProfessionPath890=function(id){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد مسیر استادی حرفه عوض نمی‌شود.');
    if(!PATHS890[id])return toast('این مسیر استادی حرفه وجود ندارد.');
    const earned=earned890();
    if(tier890(earned)<1)
      return toast('مسیر استادی با ۱۰ سطح حرفه‌ایِ به‌دست‌آمده باز می‌شود؛ پیشرفت فعلی '+fa(earned)+' است.');
    S.profPath890=id;save();beep(960);
    toast(PATHS890[id].icon+' '+PATHS890[id].name+' برگزیده شد.');
    showAchProf();
  };
  function html890(){
    const p=sanitize890(),earned=earned890(),tier=tier890(earned);
    let h=IT+'🛠️ <b>مسیر استادی حرفه</b><br>'+
      (tier<1?'با ۱۰ سطح حرفه‌ایِ به‌دست‌آمده یکی از سه مسیر باز می‌شود؛ رتبه‌ها در ۱۰، ۳۰، ۷۰ و ۱۵۰ پیشرفت قوی‌تر می‌شوند.':
        'پیشرفت حرفه‌ای '+fa(earned)+' و رتبه استادی '+fa(tier)+' از ۴ است؛ اثر مسیر روی آمار قهرمان می‌نشیند.');
    if(p)h+='<br>مسیر فعلی: '+PATHS890[p.id].icon+' '+PATHS890[p.id].name;
    h+='<div class="row">';
    for(const[id,path]of Object.entries(PATHS890)){
      h+='<button class="btn '+(S.profPath890===id?'gold':'')+
        '" onclick="chooseProfessionPath890(\''+id+'\')">'+
        path.icon+' '+path.name+'<br><small>'+path.text+
        '</small></button>';
    }
    return h+'</div></div>';
  }
  const prevShow890=showAchProf;
  showAchProf=function(){
    prevShow890();
    const pn=$('panel');if(!pn)return;
    if(pn.innerHTML.includes('مسیر استادی حرفه'))return;
    pn.innerHTML=pn.innerHTML.replace(
      '<h3>🛠️ حرفه‌ها (هر کار ۲۰ توان)</h3>',
      html890()+'<h3>🛠️ حرفه‌ها (هر کار ۲۰ توان)</h3>');
  };
  sanitize890();
  window.__professionPaths890={paths:3,unlockEarned:10,
    tiers:[10,30,70,150],physicalTorenPanel:true,
    heroStats:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
