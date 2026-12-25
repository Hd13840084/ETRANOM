/* v873 region set resonance: wearing weapon, armor and charm from
   the same region awakens that region's set bonus. Progress for all
   ten sets is shown in the existing categorized bag. Derived from
   equipped region gear only: no new state, button or SQL. */
(function(){
  const SLOTS873=['weapon','armor','charm'];
  function equipped873(){
    const g=S.regionGear&&typeof S.regionGear==='object'?S.regionGear:{};
    return g.equipped&&typeof g.equipped==='object'?g.equipped:{};
  }
  function owned873(){
    const g=S.regionGear&&typeof S.regionGear==='object'?S.regionGear:{};
    return g.owned&&typeof g.owned==='object'?g.owned:{};
  }
  function regionOf873(id,slot){
    const m=typeof id==='string'&&id.match(/^rg(\d+)-([a-z]+)$/);
    if(!m||m[2]!==slot)return 0;
    const r=+m[1];return r>=1&&r<=10?r:0;
  }
  window.regionSet873=function(){
    const eq=equipped873(),regions=SLOTS873.map(s=>regionOf873(eq[s],s));
    return regions[0]&&regions.every(r=>r===regions[0])?regions[0]:0;
  };
  window.regionSetDerived873=function(){
    const out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0},r=regionSet873();
    if(!r)return out;
    out.physAtk=out.magAtk=2+r;
    out.physDef=out.magDef=2+r;
    out.maxHp=r*12;out.maxMp=r*8;
    out.crit=Math.ceil(r/4);out.dodge=Math.ceil(r/5);
    return out;
  };
  const prevShowBag873=typeof showBag==='function'?showBag:null;
  if(false)showBag=function /* v1247 atlas/ledger duplicate removed */(){
    prevShowBag873();
    const pn=$('panel');if(!pn)return;
    const own=owned873(),eq=equipped873(),active=regionSet873(),
      d=regionSetDerived873();
    let h=IT+'✨ <b>هم‌نوایی ست منطقه‌ها</b> — سلاح، زره و نشان '+
      'یک منطقه را هم‌زمان بپوش تا پاداش ست بیدار شود.'+
      (active?'<br>✅ ست فعال: '+escHtml(REGIONS[active-1].name)+
        ' — حمله +'+fa(d.physAtk)+' — دفاع +'+fa(d.physDef)+
        ' — جان +'+fa(d.maxHp)+' — مانا +'+fa(d.maxMp)+
        ' — بحرانی +'+fa(d.crit)+'٪ — جاخالی +'+fa(d.dodge)+'٪':
        '<br>هنوز ست کاملی پوشیده نشده است.')+'</div>';
    for(let r=1;r<=10;r++){
      const have=SLOTS873.filter(s=>own['rg'+r+'-'+s]).length,
        worn=SLOTS873.filter(s=>eq[s]==='rg'+r+'-'+s).length;
      h+=IT+REGIONS[r-1].icon+' <b>ست '+escHtml(REGIONS[r-1].name)+
        '</b> — ساخته‌شده '+fa(have)+' از ۳ — پوشیده '+fa(worn)+
        ' از ۳ '+(active===r?'✅ هم‌نوایی فعال':have===3?
        'هر سه را بپوش':'در کوره خاکستر بساز')+'</div>';
    }
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  window.__regionSet873={regions:10,piecesPerSet:3,bagCategory:true,
    derivedFromEquippedGear:true,statBonus:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
