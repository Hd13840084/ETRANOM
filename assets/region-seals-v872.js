/* v872 region mastery seals: every completed keeper-chain step is a
   real seal kept in the existing categorized bag. Region 1 seals come
   from the source Burnt Forest chain; regions 2-10 from their physical
   keeper chains. Derived from existing progress only: no new state,
   no extra button, no new SQL, fresh hero inherits none. */
(function(){
  function seals872(r){
    if(r===1){
      const q=typeof sourceQuestState830==='function'?
        sourceQuestState830():null;
      return Math.max(0,Math.min(6,Math.floor(q&&q.step)||0));
    }
    const q=S.regionChains&&S.regionChains[r];
    return Math.max(0,Math.min(6,Math.floor(q&&q.step)||0));
  }
  window.regionSeals872=seals872;
  window.regionSealsDerived872=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0};
    for(let r=1;r<=10;r++){
      const n=seals872(r);if(!n)continue;
      out.maxHp+=n*r;out.maxMp+=n*Math.ceil(r/2);
      out.physAtk+=Math.floor(n*r/3);
      out.magAtk+=Math.floor(n*r/3);
      out.physDef+=Math.floor(n*r/4);
      out.magDef+=Math.floor(n*r/4);
      if(n>=6){out.crit+=Math.ceil(r/5);out.dodge+=Math.ceil(r/5)}
    }
    out.crit=Math.min(35,out.crit);
    out.dodge=Math.min(30,out.dodge);
    return out;
  };
  const prevShowBag872=typeof showBag==='function'?showBag:null;
  if(false)showBag=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowBag872();
    const pn=$('panel');if(!pn)return;
    let total=0;for(let r=1;r<=10;r++)total+=seals872(r);
    const d=regionSealsDerived872();
    let h=IT+'🏅 <b>مهرهای تسلط منطقه‌ها</b> — '+fa(total)+
      ' از ۶۰ مهر؛ هر مرحله کامل زنجیره نگهبان یک مهر واقعی است.'+
      '<br>اثر همه مهرها: جان +'+fa(d.maxHp)+' — مانا +'+
      fa(d.maxMp)+' — حمله +'+fa(d.physAtk)+' — دفاع +'+
      fa(d.physDef)+' — بحرانی +'+fa(d.crit)+'٪ — جاخالی +'+
      fa(d.dodge)+'٪</div>';
    for(let r=1;r<=10;r++){
      const n=seals872(r),R=REGIONS[r-1];
      h+=IT+R.icon+' <b>مهر '+escHtml(R.name)+'</b> — '+
        fa(n)+' از ۶ '+(n>=6?'✅ کامل':n?'در حال کامل‌شدن':
        'هنوز مهری نداری')+
        '<br>منبع: '+(r===1?'زنجیره اصلی جنگل سوخته پیش تورن':
        'زنجیره نگهبان مرکز همین منطقه')+'</div>';
    }
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  window.__regionSeals872={regions:10,sealsPerRegion:6,totalSeals:60,
    bagCategory:true,derivedFromChains:true,statBonus:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
