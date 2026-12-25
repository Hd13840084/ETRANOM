/* v867 region keeper chains: regions 2-10 each get a real six-step
   chain at the physical hub guard (accept and turn in only beside
   him). Steps 1-5 defeat that area's mini-boss in its boss room,
   step 6 defeats the region boss; each step also delivers the
   region's own material. Names, zones, monsters and materials are
   the existing region identities, not a menu system. No extra HUD
   button, no new SQL, Eron resources untouched. */
(function(){
  function state867(){
    if(!S.regionChains||typeof S.regionChains!=='object'||
       Array.isArray(S.regionChains))S.regionChains={};
    for(let r=2;r<=10;r++){
      const q=S.regionChains[r]&&typeof S.regionChains[r]==='object'&&
        !Array.isArray(S.regionChains[r])?S.regionChains[r]:{};
      const step=Math.max(0,Math.min(6,Math.floor(q.step)||0));
      q.step=step;
      q.state=step>=6?'done':q.state==='active'?'active':'available';
      q.defeated=step<6&&q.state==='active'?
        Math.max(0,Math.min(1,Math.floor(q.defeated)||0)):0;
      S.regionChains[r]=q;
    }
    return S.regionChains;
  }
  function unlocked867(r){
    if(r===2)return sourceQuestState830().step>=6;
    return state867()[r-1].step>=6;
  }
  function def867(r){
    const q=state867()[r];if(!q||q.step>=6)return null;
    const step=q.step,zi=step<5?step+1:5,kind=step<5?'mini':'boss';
    const boss=livingMonsterDef(r,zi,step<5?8:9);
    return{r,step,zi,kind,target:boss?boss.name:'باس منطقه',
      matQty:3+step,coins:(180+70*step)*r,xp:(160+60*step)*r,
      lv:zoneObj(r,zi).lv,lvMax:zoneObj(r,zi).lvMax};
  }
  function ready867(r){
    const q=state867()[r],d=def867(r);
    return !!(d&&q.state==='active'&&q.defeated>=1&&
      (S.loot&&S.loot['r'+r]||0)>=d.matQty);
  }
  function html867(r,physical){
    const R=REGIONS[r-1],q=state867()[r],mat=REGION_LOOT[r-1];
    if(q.step>=6)return IT+R.icon+' <b>زنجیره نگهبان '+R.name+
      ' کامل است</b> — هر ۶ مهر منطقه را داری.</div>';
    if(!unlocked867(r))return IT+'🔒 <b>زنجیره نگهبان '+R.name+
      '</b> — اول زنجیره '+(r===2?'اصلی جنگل سوخته پیش تورن':
      'نگهبان '+REGIONS[r-2].name)+' را کامل کن.</div>';
    const d=def867(r),have=Math.min(S.loot&&S.loot['r'+r]||0,d.matQty);
    let h=IT+R.icon+' <b>زنجیره نگهبان '+R.name+' — مرحله '+
      fa(d.step+1)+' از ۶</b><br>در محدوده '+fa(d.zi)+' «'+
      R.zones[d.zi-1]+'» وارد '+(d.kind==='boss'?'تالار باس منطقه':
      'اتاق مینی‌باس')+' شو و <b>'+d.target+'</b> را شکست بده.'+
      '<br>هدف: '+(q.defeated?'✅ انجام شده':'هنوز نه')+
      '<br>تحویل به نگهبان مرکز: '+mat[1]+' '+mat[0]+' — '+
      fa(have)+' از '+fa(d.matQty)+
      '<br>سطح پیشنهادی: '+fa(d.lv)+' تا '+fa(d.lvMax)+
      '<br>جایزه: 🪙 '+fa(d.coins)+' و ⭐ '+fa(d.xp)+' تجربه';
    if(physical&&q.state==='available')
      h+='<div class="row"><button class="btn gold" '+
        'onclick="acceptRegionChain867('+r+')">قبول از نگهبان منطقه</button></div>';
    else if(physical&&ready867(r))
      h+='<div class="row"><button class="btn gold" '+
        'onclick="turnRegionChain867('+r+')">✅ تحویل به نگهبان و گرفتن جایزه</button></div>';
    else if(q.state==='active')
      h+='<br>📜 فعال است؛ پس از انجام هدف و کامل کردن ماده، پیش نگهبان مرکز همین منطقه برگرد.';
    else h+='<br>برای قبول، کنار نگهبان مرکز همین منطقه برو و با او صحبت کن.';
    return h+'</div>';
  }
  window.acceptRegionChain867=function(r){
    if(!Number.isInteger(r)||r<2||r>10)return toast('این زنجیره منطقه وجود ندارد.');
    const q=state867()[r];
    if(q.step>=6)return toast('زنجیره نگهبان این منطقه کامل است.');
    if(!unlocked867(r))return toast('زنجیره منطقه قبلی هنوز کامل نیست.');
    if(q.state==='active')return toast('این مرحله از قبل فعال است.');
    q.state='active';q.defeated=0;hud();save();
    toast('📜 مرحله '+fa(q.step+1)+' زنجیره نگهبان '+REGIONS[r-1].name+' قبول شد.');
    regionGuardPanel867(r);
  };
  window.turnRegionChain867=function(r){
    if(!Number.isInteger(r)||r<2||r>10||!ready867(r))
      return toast('این مرحله آماده تحویل نیست.');
    if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999)
      return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه زنجیره هدر نمی‌رود.');
    const q=state867()[r],d=def867(r);
    S.loot['r'+r]-=d.matQty;
    q.step++;q.state=q.step>=6?'done':'available';q.defeated=0;
    const coins=coinGot(d.coins),xp=gainXp(d.xp);
    S.coins=Math.min(999999999,(S.coins||0)+coins);
    hud();save();beep(990);
    toast('🎉 نگهبان '+REGIONS[r-1].name+' جایزه داد: 🪙 '+fa(coins)+
      ' و ⭐ '+fa(xp)+(q.step>=6?' — زنجیره منطقه کامل شد!':
      ' — مرحله بعدی باز شد.'));
    regionGuardPanel867(r);
  };
  function regionGuardPanel867(r){
    const R=REGIONS[r-1];
    openPanel('<h2>🛡️ مرکز '+R.name+'</h2><div class="sub"><b>نگهبان منطقه</b>: «پنج محدوده از همین مرکز باز می‌شود؛ زنجیره مهرهای منطقه را از خودم بگیر و تحویلش هم همین‌جا پیش من است. برای برگشت، دروازه جنوبی را بگیر.»</div>'+
      html867(r,true)+closeBtn);
  }
  const prevNpcPanel867=npcPanel;
  npcPanel=function(b){
    if(b&&b.id==='region-guard-1'){ /* v1256 region 1 guard has his own panel, not generic info */
      openPanel('<h2>🛡️ مرکز جنگل سوخته</h2><div class="sub"><b>نگهبان منطقه</b>: «پنج محدوده جنگل سوخته از همین مرکز باز می‌شود؛ زنجیره اصلی را پیش تورن در شهر کامل کن. برای برگشت، دروازه جنوبی را بگیر.»</div>'+closeBtn);
      return}
    const m=b&&/^region-guard-([2-9]|10)$/.exec(b.id||'');
    if(m)return regionGuardPanel867(+m[1]);
    return prevNpcPanel867(b);
  };
  window.__regionChainMarker867=function(b){
    const m=b&&/^region-guard-([2-9]|10)$/.exec(b.id||'');
    if(!m)return '';
    const r=+m[1],q=state867()[r];
    if(q.step>=6||!unlocked867(r))return '';
    return ready867(r)?' ?':q.state==='available'?' !':'';
  };
  const prevShowQuests867=showQuests;
  showQuests=function(){
    prevShowQuests867();
    const pn=$('panel');if(!pn)return;
    let h='';
    for(let r=2;r<=10;r++){
      const q=state867()[r];
      if(q.state==='active'||(unlocked867(r)&&q.step<6&&
         (r===2||state867()[r-1].step>=6))){
        h+=html867(r,false);
        if(q.state==='active')break;
        if(q.step<6)break;
      }
    }
    if(h)pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevQuestTrack867=questTrack;
  questTrack=function(){
    for(let r=2;r<=10;r++){
      const q=state867()[r];
      if(q.state!=='active')continue;
      const d=def867(r),el=$('questTrack');
      if(el&&d){el.style.display='block';
        el.textContent=(ready867(r)?
          '✅ آماده تحویل پیش نگهبان مرکز — ':
          REGIONS[r-1].icon+' زنجیره نگهبان '+REGIONS[r-1].name+': ')+
          'مرحله '+fa(d.step+1)+' از ۶ — شکست '+d.target+
          (q.defeated?' ✅':' ('+fa(0)+' از '+fa(1)+')')+' — '+REGION_LOOT[r-1][0]+' '+
          fa(Math.min(S.loot&&S.loot['r'+r]||0,d.matQty))+' از '+
          fa(d.matQty);
        return}
    }
    prevQuestTrack867();
  };
  const prevHooks867=typeof battleVictoryHooks==='function'?
    battleVictoryHooks:null;
  battleVictoryHooks=function(mob,ee){
    if(prevHooks867)prevHooks867(mob,ee);
    const br=mob&&mob.bossRoom;
    if(!br||!Number.isInteger(br.r)||br.r<2||br.r>10)return;
    const q=state867()[br.r],d=def867(br.r);
    if(!d||q.state!=='active'||br.zi!==d.zi||br.kind!==d.kind)return;
    q.defeated=1;
    setTimeout(()=>toast(ready867(br.r)?
      '✅ مرحله زنجیره نگهبان '+REGIONS[br.r-1].name+
        ' آماده تحویل پیش نگهبان مرکز است.':
      '🛡️ هدف زنجیره انجام شد؛ ماده منطقه را کامل کن و پیش نگهبان مرکز برگرد.'),900);
  };
  window.__regionChains867={regions:9,stepsPerRegion:6,totalSteps:54,
    physicalGuard:true,acceptTurnInAtGuard:true,bossRoomObjectives:true,
    materialDelivery:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
