/* v869 weekly Deep Passage event in the existing physical Deep Gate
   panel: clear this week's region dungeon, defeat an Ancient Tower
   boss floor and solve a hidden ruin. Reward feeds the region gear
   recipes. No extra HUD button and no new SQL. */
(function(){
  function week869(){return Math.floor(tehranDay()/7)}
  function region869(){return week869()%10+1}
  function state869(){
    const week=week869(),region=region869();
    if(!S.deepEvent||typeof S.deepEvent!=='object'||
       Array.isArray(S.deepEvent)||S.deepEvent.week!==week||
       S.deepEvent.region!==region)
      S.deepEvent={week,region,dungeon:0,tower:0,hidden:0,claimed:0};
    const e=S.deepEvent;
    for(const k of['dungeon','tower','hidden','claimed'])
      e[k]=e[k]?1:0;
    return e;
  }
  function ready869(e){return e.dungeon&&e.tower&&e.hidden&&!e.claimed}
  function html869(){
    const e=state869(),r=e.region,mat=REGION_LOOT[r-1];
    let h=IT+'🌌 <b>رویداد هفتگی گذر ژرفا — '+escHtml(REGIONS[r-1].name)+
      '</b><br>هر سه کار را همین هفته انجام بده و جایزه را همین‌جا از '+
      'دروازه ژرفای خاکستر بگیر؛ دکمه منویی تازه‌ای نیست.'+
      '<br>'+(e.dungeon?'✅':'⬜')+' پاک‌سازی سیاه‌چال '+
      escHtml(DUNGEONS[r-1][0])+' همین منطقه'+
      '<br>'+(e.tower?'✅':'⬜')+' شکست باس طبقه ۴، ۸، ۱۲، ۱۶ یا ۲۰ '+
      'برج باستانی'+
      '<br>'+(e.hidden?'✅':'⬜')+' حل راز پنهان امروز'+
      '<br>جایزه: 🪙 '+fa(500+r*250)+' و ⭐ '+fa(300+r*100)+
      ' و ژرفا +۵ و '+mat[1]+' '+escHtml(mat[0])+' +'+fa(3+r)+
      ' برای دستور ساخت ست تجهیزات همین منطقه.';
    if(e.claimed)h+='<br>✅ جایزه این هفته گرفته شده است.';
    else if(ready869(e))h+='<div class="row"><button class="btn gold" '+
      'onclick="claimDeepEvent869()">🎁 گرفتن جایزه گذر ژرفا</button></div>';
    else h+='<br>کارهای باقی‌مانده را کامل کن و به همین دروازه برگرد.';
    return h+'</div>';
  }
  window.claimDeepEvent869=function(){
    const e=state869(),r=e.region;
    if(e.claimed)return toast('جایزه گذر ژرفای این هفته گرفته شده است.');
    if(!ready869(e))return toast('هر سه کار گذر ژرفا کامل نیست.');
    const d=deepState();
    if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999&&
       d.depth>=1000000&&((S.loot&&S.loot['r'+r])||0)>=999999)
      return toast('تجربه و سکه و ژرفا و ماده‌ات کامل‌اند؛ جایزه هدر نمی‌رود.');
    e.claimed=1;
    const depthGot=Math.min(5,Math.max(0,1000000-d.depth));
    d.depth=Math.min(1000000,d.depth+5);
    const coins=coinGot(500+r*250);
    S.coins=Math.min(999999999,(S.coins||0)+coins);
    const xpGot=gainXp(300+r*100);
    if(!S.loot||typeof S.loot!=='object')S.loot={};
    const matGot=Math.min(3+r,Math.max(0,999999-(S.loot['r'+r]||0)));
    S.loot['r'+r]=Math.min(999999,(S.loot['r'+r]||0)+matGot);
    hud();save();deepSync();beep(990);
    toast('🌌 گذر ژرفا کامل شد؛ 🪙 '+fa(coins)+' و ⭐ '+fa(xpGot)+
      ' و ژرفا +'+fa(depthGot)+' و '+REGION_LOOT[r-1][1]+' '+
      REGION_LOOT[r-1][0]+' +'+fa(matGot));
    showDeep();
  };
  const prevShowDeep869=showDeep;
  showDeep=function(){
    prevShowDeep869();
    const pn=$('panel');if(!pn)return;
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',html869()+'<div class="row closeRow">');
  };
  const prevHidden869=deepHidden;
  deepHidden=function(choice){
    const day=tehranDay(),before=!!deepState().hidden['d'+day];
    prevHidden869(choice);
    if(!before&&deepState().hidden['d'+day]){
      const e=state869();
      if(!e.hidden){e.hidden=1;save();
        setTimeout(()=>toast('🌌 کار راز پنهان گذر ژرفا ثبت شد.'),1300)}
    }
  };
  const prevHooks869=typeof battleVictoryHooks==='function'?
    battleVictoryHooks:null;
  battleVictoryHooks=function(mob,ee){
    const e=state869(),run=deepState().run;
    const dungeonClear=!!mob&&(
      (mob.deepRun&&run&&run.r===e.region&&run.wave>=6)||
      (e.region===1&&mob.sourceDungeon&&mob.sourceWave>=6));
    const towerBoss=!!mob&&(
      (mob.sourceTower&&mob.sourceTower%4===0)||
      (mob.deepTower&&deepState().towerFloor%4===0));
    if(prevHooks869)prevHooks869(mob,ee);
    let changed=false;
    if(dungeonClear&&!e.dungeon){e.dungeon=1;changed=true}
    if(towerBoss&&!e.tower){e.tower=1;changed=true}
    if(changed){save();setTimeout(()=>toast(
      '🌌 کار '+(dungeonClear?'سیاه‌چال':'برج باستانی')+
      ' گذر ژرفا ثبت شد.'),1400)}
  };
  window.__deepEvent869={weekly:true,regions:10,objectives:3,
    physicalDeepGate:true,hidden:true,dungeon:true,tower:true,
    recipeMaterialReward:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
