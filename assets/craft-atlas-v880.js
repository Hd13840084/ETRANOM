/* v880 complete craft atlas inside existing physical Ash Forge.
Derived read-only from current materials/recipes/state; actions stay
in existing forge rows. No button, state or SQL. */
(function(){
 const q880=(v,min,max)=>Math.max(min,Math.min(max,Math.floor(+v)||0));
 const obj880=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const esc880=v=>escHtml(v==null?'':v);
 const pct880=(n,t)=>t?Math.round(Math.max(0,Math.min(t,n))*100/t):0;
 function cat880(icon,title,sub,body,open){
  return '<details'+(open?' open':'')+' style="margin:8px 0">'+
   '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
   icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
   '</summary>'+body+'</details>';
 }
 function row880(icon,title,detail){
  return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
 }
 function loot880(){return obj880(S.loot)}
 function matHave880(r){return q880(loot880()['r'+r],0,999999)}
 function named880(){return obj880(loot880().named)}
 function gearState880(){
  const g=obj880(S.regionGear);
  return {owned:obj880(g.owned),equipped:obj880(g.equipped)};
 }
 function bannerState880(){
  const b=obj880(S.regionBanners);
  return {owned:obj880(b.owned),raised:obj880(b.raised)};
 }
 function sourceState880(){
  const p=obj880(S.sourcePack);
  return {mats:obj880(p.mats),owned:obj880(p.owned),
   equipped:obj880(p.equipped),recipes:obj880(p.recipes)};
 }
 function ready880(){
  const out=[];
  for(const rec of (typeof RECIPES!=='undefined'?RECIPES:[])){
   const have=matHave880(rec[2]);
   if(have>=rec[3])out.push(rec[1]+' '+esc880(rec[0])+
    ' — '+esc880(rec[6]));
  }
  const g=gearState880();
  for(let r=1;r<=10;r++){
   const have=matHave880(r);
   for(const slot of ['weapon','armor']){
    const qty=6+r*3,id='rg'+r+'-'+slot;
    if(!g.owned[id]&&have>=qty)out.push(
     (slot==='weapon'?'⚔️ سلاح ':'🛡️ زره ')+
     esc880(REGION_LOOT[r-1][0])+' — منطقه '+fa(r));
   }
   const charmQty=4+r*2;
   let bossDrop='';
   try{bossDrop=(livingMonsterDef(r,5,9)||{}).drop||''}catch(e){}
   if(!g.owned['rg'+r+'-charm']&&have>=charmQty&&
      bossDrop&&q880(named880()[bossDrop],0,999999)>0)
    out.push('🔮 نشان '+esc880(REGIONS[r-1].name)+
     ' — منطقه '+fa(r));
   if(have>=2+r)out.push('🧪 اکسیر '+
    esc880(REGION_LOOT[r-1][0])+' — منطقه '+fa(r));
   const b=bannerState880();
   if(!b.owned['rb'+r]&&have>=8+r*2)
    out.push('🚩 پرچم '+esc880(REGIONS[r-1].name)+
     ' — منطقه '+fa(r));
  }
  return out;
 }
 function summary880(){
  const g=gearState880(),b=bannerState880(),p=sourceState880();
  const gearOwned=Object.keys(g.owned).filter(id=>
   /^rg(?:[1-9]|10)-(weapon|armor|charm)$/.test(id)).length;
  const bannerOwned=Object.keys(b.owned).filter(id=>
   /^rb(?:[1-9]|10)$/.test(id)).length;
  const bannerRaised=Object.keys(b.raised).filter(id=>
   b.owned[id]).length;
  const elixirs=Object.entries(obj880(S.regionElixirs))
   .filter(([id])=>/^re(?:[1-9]|10)$/.test(id))
   .reduce((a,[,v])=>a+q880(v,0,999),0);
  const sourceOwned=Object.values(p.owned)
   .filter(v=>q880(v,0,999)>0).length;
  const sourceKnown=Object.keys(p.recipes).filter(id=>
   /^recipe_\d+_\d+_\d+$/.test(id)).length;
  const ready=ready880();
  return row880('🔥','خلاصه ساخت‌وساز تو',
   'ست تجهیزات منطقه: '+fa(gearOwned)+' از ۳۰ ('+
   fa(pct880(gearOwned,30))+'٪) — پرچم: '+fa(bannerOwned)+
   ' از ۱۰ و برافراشته '+fa(bannerRaised)+
   ' — اکسیر منطقه در کیف: '+fa(elixirs)+
   '<br>پک جنگل سوخته: آیتم ساخته‌شده '+fa(sourceOwned)+
   ' از ۲۶۰ — دستور باز '+fa(sourceKnown)+' از ۲۶۰'+
   '<br>پاداش دائمی ساخت و افسون: حمله +'+
   fa(q880(S.atkBonus,0,5000))+' و دفاع +'+
   fa(q880(S.defBonus,0,5000))+' از سقف ۵۰۰۰'+
   '<br>دستور آماده با مواد فعلی: '+fa(ready.length)+
   (ready.length?' — '+ready.slice(0,12).join('، ')+
    (ready.length>12?' و '+fa(ready.length-12)+' دستور دیگر':''):
    ' — هنوز دستور منطقه‌ای آماده نیست')+
   '<br>این اطلس فقط راهنماست؛ ساختن در ردیف‌های همین کورهٔ فیزیکی انجام می‌شود و دکمه تازه‌ای ندارد.');
 }
 function materials880(){
  let html='';
  for(let r=1;r<=10;r++){
   const mat=REGION_LOOT[r-1],have=matHave880(r);
   const nextGear=[6+r*3,4+r*2].filter(q=>have<q)
    .sort((a,b)=>a-b)[0];
   html+=row880(mat[1],esc880(mat[0])+' — منطقه '+fa(r)+
    ' «'+esc880(REGIONS[r-1].name)+'»',
    'در کیف: '+fa(have)+' — ارزش پایه نزد رن 🪙 '+fa(mat[2])+
    '<br>کاربرد: دستور منطقه، ست تجهیزات، اکسیر و پرچم همین منطقه'+
    (nextGear?'<br>تا دستور بعدی ست: '+fa(nextGear-have)+
     ' ماده دیگر لازم است':'<br>مواد ست این منطقه کامل است')+
    '<br>منبع: هیولاها و مینی‌باس و باس منطقه '+fa(r)+
    '؛ سخت و جهنمی دراپ را بیشتر می‌کند.');
  }
  const named=Object.entries(named880())
   .filter(([,v])=>q880(v,0,999999)>0);
  const namedQty=named.reduce((a,[,v])=>a+q880(v,0,999999),0);
  const p=sourceState880();
  const sourceMats=Object.entries(p.mats)
   .filter(([,v])=>q880(v,0,999999)>0);
  const sourceQty=sourceMats.reduce((a,[,v])=>a+q880(v,0,999999),0);
  html+=row880('🦴','ماه‌سرا و غنیمت نام‌دار',
   'ماه‌سرا: '+fa(q880(S.skin,0,999999))+
   ' — غنیمت نام‌دار: '+fa(named.length)+' گونه و مجموع '+
   fa(namedQty)+
   '<br>پوست برای افسون و آب‌دادن است؛ غنیمت نام‌دار نشان منطقه و افسون و آب‌دادن را می‌سازد و ارزان‌ترینش اول مصرف می‌شود.')+
   row880('🧺','مواد جنگل سوخته',
   'گونه ماده در کیف: '+fa(sourceMats.length)+' از ۴۲'+
   ' — مجموع: '+fa(sourceQty)+
   '<br>هر ماده از هیولای مشخص منطقه ۱ می‌افتد و در پک منبع همین کوره مصرف می‌شود.');
  return html;
 }
 function recipes880(){
  let html='';
  for(const rec of (typeof RECIPES!=='undefined'?RECIPES:[])){
   const have=matHave880(rec[2]),ready=have>=rec[3];
   html+=row880(rec[1],esc880(rec[0])+' — منطقه '+fa(rec[2]),
    esc880(rec[6])+'<br>مواد: '+fa(Math.min(have,rec[3]))+
    ' از '+fa(rec[3])+' '+REGION_LOOT[rec[2]-1][1]+' '+
    esc880(REGION_LOOT[rec[2]-1][0])+
    (ready?' — ✅ آماده ساخت':' — '+fa(rec[3]-have)+' کم است'));
  }
  const p=sourceState880();
  const sourceOwned=Object.values(p.owned)
   .filter(v=>q880(v,0,999)>0).length;
  const known=Object.keys(p.recipes).filter(id=>
   /^recipe_\d+_\d+_\d+$/.test(id)).length;
  html+=row880('🧺','پک جنگل سوخته — ۲۶۰ دستور منبع',
   'دستور باز: '+fa(known)+' — قفل: '+fa(260-known)+
   ' — آیتم ساخته‌شده: '+fa(sourceOwned)+' از ۲۶۰'+
   '<br>۱۳ اسلات منبع برای هر کلاس است؛ دستور قفل از هیولا، سیاه‌چال، برج باستانی و گنج باز می‌شود و ساختش تا بازشدن بسته است.');
  return html;
 }
 function collections880(){
  const g=gearState880(),b=bannerState880();
  let html='';
  for(let r=1;r<=10;r++){
   const have=matHave880(r);
   const owned=['weapon','armor','charm'].filter(slot=>
    g.owned['rg'+r+'-'+slot]).length;
   const equipped=['weapon','armor','charm'].filter(slot=>
    g.equipped[slot]==='rg'+r+'-'+slot).length;
   const elixir=q880(obj880(S.regionElixirs)['re'+r],0,999);
   html+=row880(REGIONS[r-1].icon,'منطقه '+fa(r)+' — '+
    esc880(REGIONS[r-1].name),
    'ست: '+fa(owned)+' از ۳ — پوشیده از همین ست: '+fa(equipped)+
    (owned===3?' — ✅ هم‌نشینی ست فعال است اگر هر سه پوشیده باشند':'')+
    '<br>اکسیر در کیف: '+fa(elixir)+' — جان +'+fa(25+r*3)+
    '٪ و مانا +'+fa(20+r*3)+'٪'+
    '<br>پرچم: '+(b.raised['rb'+r]?'✅ برافراشته':
     b.owned['rb'+r]?'در کیف':'ساخته نشده')+
    ' — ماده منطقه در کیف: '+fa(have));
  }
  return html;
 }
 function enchant880(){
  const named=Object.entries(named880())
   .filter(([,v])=>q880(v,0,999999)>0)
   .map(([name,qty])=>({name,qty:q880(qty,0,999999),
    value:typeof namedLootValue==='function'?
     namedLootValue(name):16}))
   .sort((a,b)=>a.value-b.value||a.name.localeCompare(b.name,'fa'));
  const cat=named[0];
  const chance=cat?(cat.value>=150?95:cat.value>=50?85:75):0;
  const w=obj880(S.wear);
  return row880('🔮','افسون خاکستر',
   '۳ ماه‌سرا، شانس ۶۵٪ حمله +۲؛ شکست پوست‌ها را می‌سوزاند.'+
   '<br>پوست تو: '+fa(q880(S.skin,0,999999))+
   ' — حمله دائمی: +'+fa(q880(S.atkBonus,0,5000))+
   ' از سقف ۵۰۰۰')+
   row880('🎁','افسون با غنیمت نام‌دار',
   cat?'ارزان‌ترین غنیمتت «'+esc880(cat.name)+'» است؛ ارزش 🪙 '+
    fa(cat.value)+'، داری '+fa(cat.qty)+' و شانس افسون '+
    fa(chance)+'٪ حمله +۲ است. غنیمت گران‌تر دست نمی‌خورد.':
    'هنوز غنیمت نام‌دار نداری؛ از هیولاها دراپ نام‌دار بگیر.')+
   row880('⚒️','فرسودگی و آب‌دادن',
   'سلاح: '+fa(q880(w.weapon==null?100:w.weapon,0,100))+
   '٪ — زره: '+fa(q880(w.armor==null?100:w.armor,0,100))+'٪'+
   '<br>آب‌دادن خاکستر حمله +۳ برای '+fa(q880(w.temper,0,500))+
   ' دور می‌دهد؛ تعمیر و آب‌دادن کنار آهنگر انجام می‌شود.');
 }
 function atlasHtml880(){
  return '<div data-craft-atlas-v880="1">'+
   cat880('🔥','اطلس کامل ساخت‌وساز',
    'خلاصه مجموعه و دستورهای آماده',summary880(),true)+
   cat880('🧺','مواد و منبع هر ماده',
    '۱۰ ماده منطقه، پوست، غنیمت و ۴۲ ماده منبع',materials880(),false)+
   cat880('📜','دستورهای ساخت',
    'دستور منطقه و ۲۶۰ دستور منبع',recipes880(),false)+
   cat880('🧰','ست و اکسیر و پرچم هر منطقه',
    'پیشرفت هر ۱۰ منطقه',collections880(),false)+
   cat880('🔮','افسون و فرسودگی',
    'شانس، سقف و آب‌دادن',enchant880(),false)+'</div>';
 }
 const prevShowCraft880=typeof showCraft==='function'?showCraft:null;
 if(false)showCraft=function /* v1247 atlas/ledger duplicate removed */(){
  prevShowCraft880();
  const pn=$('panel');
  if(!pn||pn.innerHTML.includes('data-craft-atlas-v880'))return;
  pn.innerHTML=pn.innerHTML.replace(
   '<div class="row closeRow">',
   atlasHtml880()+'<div class="row closeRow">');
 };
 window.__craftAtlas880={
  categories:['summary','materials','recipes','collections','enchant'],
  regions:10,regionMaterials:10,sourceMaterials:42,
  sourceRecipes:260,regionGear:30,elixirs:10,banners:10,
  readyRecipes:true,viewingChangesNothing:true,
  physicalForge:true,extraButton:false,newSql:false,
  richCityV291Applied:false};
})();
