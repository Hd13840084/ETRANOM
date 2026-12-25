/* v870 region elixirs: each region has a real consumable crafted in
   the existing physical Ash Forge from that region's material, kept
   in the existing bag and drunk there for scaled HP and MP. No extra
   HUD button and no new SQL. */
(function(){
  const NAMES870=["قلب‌گسترا", "ماهی‌پرور", "نرگس‌دیده‌بان", "آهن‌گسترا", "سنگ‌پرنده", "گلزار‌زاد", "غبار‌تبر", "ابسیدین‌دار", "ساحل‌پیشوا", "جغد‌گشا"];
  function item870(r){
    const mat=REGION_LOOT[r-1];
    return{id:'re'+r,r,name:NAMES870[r-1],icon:mat[1],
      matQty:2+r,hpPct:25+r*3,mpPct:20+r*3};
  }
  function state870(){
    if(!S.regionElixirs||typeof S.regionElixirs!=='object'||
       Array.isArray(S.regionElixirs))S.regionElixirs={};
    const e=S.regionElixirs;
    for(const id of Object.keys(e)){
      const r=+id.slice(2);
      if(!/^re(?:[1-9]|10)$/.test(id)||!isFinite(e[id])||e[id]<=0)
        delete e[id];
      else e[id]=Math.min(999,Math.floor(e[id]));
    }
    return e;
  }
  function row870(it,inBag){
    const e=state870(),mat=REGION_LOOT[it.r-1],
      have=S.loot&&S.loot['r'+it.r]||0,count=e[it.id]||0;
    let h=IT+it.icon+' <b>'+escHtml(it.name)+'</b> — اکسیر '+
      escHtml(REGIONS[it.r-1].name)+'<br>جان +'+fa(it.hpPct)+
      '٪ و مانا +'+fa(it.mpPct)+'٪ بیشینه؛ در کیف: '+fa(count);
    if(!inBag)h+='<br>دستور ساخت: '+mat[1]+' '+escHtml(mat[0])+
      ' '+fa(Math.min(have,it.matQty))+' از '+fa(it.matQty);
    h+='<div class="row">';
    if(!inBag)h+='<button class="btn gold" '+
      'onclick="craftRegionElixir870('+it.r+')">🧪 ساختن در کوره</button>';
    if(count>0)h+='<button class="btn gold" '+
      'onclick="drinkRegionElixir870('+it.r+')">نوشیدن اکسیر</button>';
    return h+'</div></div>';
  }
  window.craftRegionElixir870=function(r){
    if(!Number.isInteger(r)||r<1||r>10)
      return toast('این دستور ساخت اکسیر وجود ندارد.');
    const e=state870(),it=item870(r);
    if((e[it.id]||0)>=999)
      return toast('اکسیر '+REGION_LOOT[r-1][0]+
        ' به سقف رسیده؛ ماده هدر نمی‌رود.');
    if(!S.loot||typeof S.loot!=='object')S.loot={};
    if((S.loot['r'+r]||0)<it.matQty)
      return toast(REGION_LOOT[r-1][0]+' کم است؛ '+
        fa(it.matQty)+' لازم است.');
    S.loot['r'+r]-=it.matQty;
    e[it.id]=Math.min(999,(e[it.id]||0)+1);
    hud();save();beep(990);
    toast(it.icon+' '+it.name+' ساخته و وارد کیف شد.');
    showCraft();
  };
  window.drinkRegionElixir870=function(r){
    if(typeof battle!=='undefined'&&battle)
      return toast('در نبرد اکسیر منطقه نوشیده نمی‌شود؛ نوبت حریف دور زده نمی‌شود.');
    if(!Number.isInteger(r)||r<1||r>10)
      return toast('این اکسیر وجود ندارد.');
    const e=state870(),it=item870(r);
    if(!(e[it.id]>0))return toast(it.name+' در کیفت نیست.');
    const hpGot=Math.min(Math.round(maxHp()*it.hpPct/100),
      Math.max(0,maxHp()-S.hp));
    const mpGot=Math.min(Math.round(maxMp()*it.mpPct/100),
      Math.max(0,maxMp()-S.mp));
    if(hpGot<=0&&mpGot<=0)
      return toast('جان و مانایت کامل است؛ اکسیر هدر نمی‌رود.');
    e[it.id]--;
    if(e[it.id]<=0)delete e[it.id];
    S.hp=clamp(S.hp+hpGot,0,maxHp());
    S.mp=clamp(S.mp+mpGot,0,maxMp());
    hud();save();beep(880);
    toast(it.icon+' '+it.name+'؛ جان +'+fa(Math.round(hpGot))+
      ' و مانا +'+fa(Math.round(mpGot)));
    if(typeof showBag==='function')showBag();
  };
  const prevShowCraft870=showCraft;
  showCraft=function(){
    prevShowCraft870();
    const pn=$('panel');if(!pn)return;
    const e=state870(),
      total=Object.values(e).reduce((a,b)=>a+b,0);
    let h=IT+'🧪 <b>اکسیر منطقه‌ها</b> — ۱۰ اکسیر واقعی، برای هر '+
      'منطقه یکی؛ در کیف: '+fa(total)+'. ماده همان منطقه دقیق '+
      'مصرف می‌شود و نوشیدن از کیف است.</div>';
    for(let r=1;r<=10;r++){const it=item870(r),have=S.loot&&S.loot['r'+r]||0;if(e[it.id]||have)h+=row870(it,false)} /* v1248 forge: owned/in-progress only */
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevShowBag870=typeof showBag==='function'?showBag:null;
  if(prevShowBag870)showBag=function(){
    prevShowBag870();
    const pn=$('panel');if(!pn)return;
    const e=state870(),items=[];
    for(let r=1;r<=10;r++)
      if(e['re'+r]>0)items.push(item870(r));
    if(!items.length)return;
    let h=IT+'🧪 <b>اکسیر منطقه‌ها در کیف</b></div>';
    for(const it of items)h+=row870(it,true);
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  window.__regionElixirs870={regions:10,items:10,
    physicalForge:true,bagConsumables:true,scaledHpMp:true,
    wasteGuard:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
