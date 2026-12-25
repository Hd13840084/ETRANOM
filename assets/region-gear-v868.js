/* v868 region gear: every region has a real weapon, armor and charm.
   Crafted only in the existing physical Ash Forge panel from that
   region's material; the charm also consumes the region boss's named
   drop. Items live in the bag, equip by slot and change hero stats.
   No extra HUD button and no new SQL. */
(function(){
  const SLOTS868=['weapon','armor','charm'];
  const NAMES868={"1-weapon": "آتش‌پیشوا فیروزه‌دار", "1-armor": "آتش‌پیشوا پیمان‌افروز", "1-charm": "آتش‌پیشوا مرمر‌تبر", "2-weapon": "دود‌فروزان شقایق‌بال‌دار", "2-armor": "دود‌فروزان روح‌نشان", "2-charm": "دود‌فروزان سحابی‌بان", "3-weapon": "نخ‌شهر دیو‌بال‌دار", "3-armor": "نخ‌شهر نیزار‌دیده‌بان", "3-charm": "نخ‌شهر جوانه‌ملکه", "4-weapon": "زیتون‌زاد گل‌پرنده", "4-armor": "زیتون‌زاد اسب‌پیک", "4-charm": "زیتون‌زاد شکوفایی‌گزنده", "5-weapon": "آهن‌سپر گدازه‌گشا", "5-armor": "آهن‌سپر ماهی‌سرا", "5-charm": "آهن‌سپر دروازه‌سوزان", "6-weapon": "چنگال‌افروز کلاغ‌شاخ‌دار", "6-armor": "چنگال‌افروز کرم‌رزم", "6-charm": "چنگال‌افروز زیتون‌بر", "7-weapon": "یاس‌پاش میوه‌زاد", "7-armor": "یاس‌پاش کرکس‌دژ", "7-charm": "یاس‌پاش غول‌گرز", "8-weapon": "پر‌سفیر جوجه‌تیغی‌دوان", "8-armor": "پر‌سفیر انتقام‌رو", "8-charm": "پر‌سفیر دم‌خزنده", "9-weapon": "قنات‌دوان مهر‌تاب", "9-armor": "قنات‌دوان ققنوس‌تبر", "9-charm": "قنات‌دوان کرکس‌سردار", "10-weapon": "خاک‌گاه شیر‌چین", "10-armor": "خاک‌گاه برف‌چین", "10-charm": "خاک‌گاه زغال‌نیش‌دار"};
  const SLOT_FA868={weapon:'سلاح منطقه',armor:'زره منطقه',charm:'نشان منطقه'};
  const SLOT_ICON868={weapon:'⚔️',armor:'🛡️',charm:'🔮'};
  function item868(r,slot){
    const mat=REGION_LOOT[r-1],reg=REGIONS[r-1];
    const base={id:'rg'+r+'-'+slot,r,slot,icon:SLOT_ICON868[slot],
      matQty:slot==='charm'?4+r*2:6+r*3,
      bossDrop:slot==='charm'&&typeof livingMonsterDef==='function'?
        ((livingMonsterDef(r,5,9)||{}).drop||''):''};
    if(slot==='weapon')return{...base,name:NAMES868[r+'-weapon'],
      atk:2+r*2,def:Math.floor(r/2),hp:r*4,mp:r*2,crit:r>=6?1:0,dodge:0};
    if(slot==='armor')return{...base,name:NAMES868[r+'-armor'],
      atk:Math.floor(r/3),def:2+r*2,hp:r*10,mp:r*2,crit:0,dodge:r>=7?1:0};
    return{...base,name:NAMES868[r+'-charm'],atk:r,def:r,hp:r*6,mp:r*5,
      crit:r>=5?1:0,dodge:r>=8?1:0};
  }
  function all868(){const out=[];for(let r=1;r<=10;r++)
    for(const slot of SLOTS868)out.push(item868(r,slot));return out}
  function state868(){
    if(!S.regionGear||typeof S.regionGear!=='object'||
       Array.isArray(S.regionGear))S.regionGear={owned:{},equipped:{}};
    const g=S.regionGear;
    if(!g.owned||typeof g.owned!=='object'||Array.isArray(g.owned))g.owned={};
    if(!g.equipped||typeof g.equipped!=='object'||
       Array.isArray(g.equipped))g.equipped={};
    const valid=new Set(all868().map(x=>x.id));
    for(const id of Object.keys(g.owned))
      if(!valid.has(id)||!(g.owned[id]>0))delete g.owned[id];
      else g.owned[id]=1;
    for(const slot of SLOTS868)
      if(!valid.has(g.equipped[slot])||!g.owned[g.equipped[slot]]||
         !g.equipped[slot].endsWith('-'+slot))delete g.equipped[slot];
    return g;
  }
  window.regionGearDerived868=function(){
    const g=state868(),out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0};
    for(const slot of SLOTS868){
      const id=g.equipped[slot];if(!id)continue;
      const r=+id.slice(2,id.indexOf('-')),it=item868(r,slot);
      out.physAtk+=it.atk;out.magAtk+=it.atk;
      out.physDef+=it.def;out.magDef+=it.def;
      out.maxHp+=it.hp;out.maxMp+=it.mp;
      out.crit+=it.crit;out.dodge+=it.dodge;
    }
    return out;
  };
  function statsText868(it){
    return 'حمله +'+fa(it.atk)+' — دفاع +'+fa(it.def)+
      ' — جان +'+fa(it.hp)+' — مانا +'+fa(it.mp)+
      (it.crit?' — شانس ضربه بحرانی +'+fa(it.crit)+'٪':'')+
      (it.dodge?' — جاخالی +'+fa(it.dodge)+'٪':'');
  }
  function row868(it){
    const g=state868(),mat=REGION_LOOT[it.r-1],
      have=S.loot&&S.loot['r'+it.r]||0,
      bossHave=it.bossDrop?(S.loot&&S.loot.named&&
        S.loot.named[it.bossDrop]||0):0,
      owned=!!g.owned[it.id],equipped=g.equipped[it.slot]===it.id;
    let h=IT+it.icon+' <b>'+escHtml(it.name)+'</b> — '+
      SLOT_FA868[it.slot]+' '+escHtml(REGIONS[it.r-1].name)+
      '<br>'+statsText868(it)+'<br>دستور ساخت: '+mat[1]+' '+
      escHtml(mat[0])+' '+fa(Math.min(have,it.matQty))+' از '+
      fa(it.matQty);
    if(it.bossDrop)h+=' + 🎁 '+escHtml(it.bossDrop)+' '+
      fa(Math.min(bossHave,1))+' از ۱ (دراپ نام‌دار باس منطقه)';
    if(equipped)h+='<br>✅ پوشیده است.';
    else if(owned)h+='<br>در کیف توست.';
    h+='<div class="row">';
    if(!owned)h+='<button class="btn gold" onclick="craftRegionGear868('+
      it.r+',\''+it.slot+'\')">🔥 ساختن در کوره</button>';
    else if(!equipped)h+='<button class="btn gold" '+
      'onclick="equipRegionGear868(\''+it.id+'\')">پوشیدن</button>';
    else h+='<button class="btn" onclick="equipRegionGear868(\''+
      it.id+'\')">درآوردن</button>';
    return h+'</div></div>';
  }
  window.craftRegionGear868=function(r,slot){
    if(!Number.isInteger(r)||r<1||r>10||!SLOTS868.includes(slot))
      return toast('این دستور ساخت منطقه وجود ندارد.');
    const g=state868(),it=item868(r,slot);
    if(g.owned[it.id])return toast('این آیتم منطقه را از قبل داری؛ ماده هدر نمی‌رود.');
    if(!S.loot||typeof S.loot!=='object')S.loot={};
    if((S.loot['r'+r]||0)<it.matQty)
      return toast(REGION_LOOT[r-1][0]+' کم است؛ '+fa(it.matQty)+' لازم است.');
    if(it.bossDrop&&!((S.loot.named||{})[it.bossDrop]>0))
      return toast('دراپ نام‌دار باس «'+it.bossDrop+'» لازم است.');
    S.loot['r'+r]-=it.matQty;
    if(it.bossDrop){S.loot.named[it.bossDrop]--;
      if(S.loot.named[it.bossDrop]<=0)delete S.loot.named[it.bossDrop]}
    g.owned[it.id]=1;
    if(!g.equipped[slot])g.equipped[slot]=it.id;
    refreshHeroStats();hud();save();beep(990);
    toast(it.icon+' '+it.name+' ساخته و وارد کیف شد'+
      (g.equipped[slot]===it.id?' و پوشیده شد':'')+'.');
    showCraft();
  };
  window.equipRegionGear868=function(id){
    const g=state868(),it=all868().find(x=>x.id===id);
    if(!it||!g.owned[id])return toast('این آیتم منطقه در کیفت نیست.');
    if(g.equipped[it.slot]===id)delete g.equipped[it.slot];
    else g.equipped[it.slot]=id;
    refreshHeroStats();hud();save();
    toast(it.icon+' '+it.name+(g.equipped[it.slot]===id?
      ' پوشیده شد.':' درآورده شد.'));
    if(typeof panelKind486!=='undefined'&&panelKind486==='bag'&&typeof showBag==='function')showBag();
    else if(typeof showCraft==='function')showCraft(); /* v1248 equip from bag stays in bag */
  };
  const prevShowCraft868=showCraft;
  showCraft=function(){
    prevShowCraft868();
    const pn=$('panel');if(!pn)return;
    const g=state868(),owned=Object.keys(g.owned).length;
    let h=IT+'🧰 <b>ست تجهیزات منطقه‌ها</b> — ۳۰ آیتم واقعی: برای هر '+
      'منطقه سلاح، زره و نشان؛ ساخته‌شده: '+fa(owned)+' از ۳۰. '+
      'نشان هر منطقه دراپ نام‌دار باس همان منطقه را هم می‌خواهد.</div>';
    for(const it of all868()){const have=S.loot&&S.loot['r'+it.r]||0;if(g.owned[it.id]||have)h+=row868(it)} /* v1248 forge: owned/in-progress only */
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevShowBag868=typeof showBag==='function'?showBag:null;
  if(prevShowBag868)showBag=function(){
    prevShowBag868();
    const pn=$('panel');if(!pn)return;
    const g=state868(),items=all868().filter(it=>g.owned[it.id]);
    if(!items.length)return;
    let h=IT+'🧰 <b>تجهیزات منطقه‌ها در کیف</b></div>';
    for(const it of items)h+=row868(it);
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  window.__regionGear868={regions:10,items:30,slots:SLOTS868,
    physicalForge:true,bagItems:true,equipStats:true,
    bossNamedDropForCharm:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
