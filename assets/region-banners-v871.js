/* v871 region banners: one real collectible banner per region,
   crafted in the existing physical Ash Forge from that region's
   material, kept in the existing bag and raised there for a small
   permanent collection bonus. No extra HUD button and no new SQL. */
(function(){
  const NAMES871=["ساعت‌برج", "جن‌بان", "سنجاب‌دژ", "زغال‌سپر", "درنا‌خور", "خرگوش‌پنجه‌دار", "پری‌چرنده", "آسمان‌دوان", "تباهی‌پیکار", "صدف‌گسترا"];
  function item871(r){
    const mat=REGION_LOOT[r-1];
    return{id:'rb'+r,r,name:NAMES871[r-1],icon:mat[1],
      matQty:8+r*2,hp:r*3,mp:r*2,atk:Math.floor(r/2),
      def:Math.floor(r/3)};
  }
  function state871(){
    if(!S.regionBanners||typeof S.regionBanners!=='object'||
       Array.isArray(S.regionBanners))
      S.regionBanners={owned:{},raised:{}};
    const b=S.regionBanners;
    if(!b.owned||typeof b.owned!=='object'||Array.isArray(b.owned))
      b.owned={};
    if(!b.raised||typeof b.raised!=='object'||Array.isArray(b.raised))
      b.raised={};
    for(const id of Object.keys(b.owned))
      if(!/^rb(?:[1-9]|10)$/.test(id)||!(b.owned[id]>0))
        delete b.owned[id];else b.owned[id]=1;
    for(const id of Object.keys(b.raised))
      if(!b.owned[id])delete b.raised[id];else b.raised[id]=1;
    return b;
  }
  window.regionBannersDerived871=function(){
    const b=state871(),out={physAtk:0,magAtk:0,physDef:0,magDef:0,
      maxHp:0,maxMp:0,crit:0,dodge:0};
    for(let r=1;r<=10;r++){
      if(!b.raised['rb'+r])continue;
      const it=item871(r);
      out.physAtk+=it.atk;out.magAtk+=it.atk;
      out.physDef+=it.def;out.magDef+=it.def;
      out.maxHp+=it.hp;out.maxMp+=it.mp;
    }
    return out;
  };
  function row871(it,inBag){
    const b=state871(),mat=REGION_LOOT[it.r-1],
      have=S.loot&&S.loot['r'+it.r]||0,
      owned=!!b.owned[it.id],raised=!!b.raised[it.id];
    let h=IT+'🚩 <b>'+escHtml(it.name)+'</b> '+it.icon+
      '<br>برافراشته: جان +'+fa(it.hp)+' — مانا +'+fa(it.mp)+
      (it.atk?' — حمله +'+fa(it.atk):'')+
      (it.def?' — دفاع +'+fa(it.def):'');
    if(!inBag)h+='<br>دستور ساخت: '+mat[1]+' '+escHtml(mat[0])+
      ' '+fa(Math.min(have,it.matQty))+' از '+fa(it.matQty);
    if(raised)h+='<br>✅ برافراشته است.';
    else if(owned)h+='<br>در کیف توست.';
    h+='<div class="row">';
    if(!owned)h+='<button class="btn gold" '+
      'onclick="craftRegionBanner871('+it.r+')">'+
      '🚩 ساختن در کوره</button>';
    else h+='<button class="btn gold" '+
      'onclick="raiseRegionBanner871('+it.r+')">'+
      (raised?'پایین آوردن پرچم':'برافراشتن پرچم')+'</button>';
    return h+'</div></div>';
  }
  window.craftRegionBanner871=function(r){
    if(!Number.isInteger(r)||r<1||r>10)
      return toast('این دستور ساخت پرچم وجود ندارد.');
    const b=state871(),it=item871(r);
    if(b.owned[it.id])
      return toast('این پرچم را از قبل داری؛ ماده هدر نمی‌رود.');
    if(!S.loot||typeof S.loot!=='object')S.loot={};
    if((S.loot['r'+r]||0)<it.matQty)
      return toast(REGION_LOOT[r-1][0]+' کم است؛ '+
        fa(it.matQty)+' لازم است.');
    S.loot['r'+r]-=it.matQty;
    b.owned[it.id]=1;b.raised[it.id]=1;
    refreshHeroStats();hud();save();beep(990);
    toast('🚩 '+it.name+' ساخته و برافراشته شد.');
    showCraft();
  };
  window.raiseRegionBanner871=function(r){
    if(!Number.isInteger(r)||r<1||r>10)
      return toast('این پرچم وجود ندارد.');
    const b=state871(),it=item871(r);
    if(!b.owned[it.id])return toast(it.name+' در کیفت نیست.');
    if(b.raised[it.id])delete b.raised[it.id];
    else b.raised[it.id]=1;
    refreshHeroStats();hud();save();beep(880);
    toast('🚩 '+it.name+(b.raised[it.id]?
      ' برافراشته شد.':' پایین آمد.'));
    if(typeof showBag==='function')showBag();
  };
  const prevShowCraft871=showCraft;
  showCraft=function(){
    prevShowCraft871();
    const pn=$('panel');if(!pn)return;
    const b=state871(),owned=Object.keys(b.owned).length,
      raised=Object.keys(b.raised).length;
    let h=IT+'🚩 <b>پرچم منطقه‌ها</b> — ۱۰ پرچم واقعی، برای هر '+
      'منطقه یکی؛ ساخته‌شده: '+fa(owned)+' از ۱۰ و برافراشته: '+
      fa(raised)+'. ماده همان منطقه دقیق مصرف می‌شود.</div>';
    for(let r=1;r<=10;r++){const it=item871(r),have=S.loot&&S.loot['r'+r]||0;if(b.owned[it.id]||have)h+=row871(it,false)} /* v1248 forge: owned/in-progress only */
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  const prevShowBag871=typeof showBag==='function'?showBag:null;
  if(prevShowBag871)showBag=function(){
    prevShowBag871();
    const pn=$('panel');if(!pn)return;
    const b=state871(),items=[];
    for(let r=1;r<=10;r++)
      if(b.owned['rb'+r])items.push(item871(r));
    if(!items.length)return;
    let h=IT+'🚩 <b>پرچم منطقه‌ها در کیف</b></div>';
    for(const it of items)h+=row871(it,true);
    pn.innerHTML=pn.innerHTML.replace(
      '<div class="row closeRow">',h+'<div class="row closeRow">');
  };
  window.__regionBanners871={regions:10,items:10,
    physicalForge:true,bagCollectibles:true,raisedBonus:true,
    wasteGuard:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
