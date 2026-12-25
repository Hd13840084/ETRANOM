/* v881 complete economy atlas inside existing physical Ren market.
Derived read-only from current coins/bond/tradable goods/state; actions
stay in existing market/auction/trade rows. No button, state or SQL. */
(function(){
 const q881=(v,min,max)=>Math.max(min,Math.min(max,Math.floor(+v)||0));
 const esc881=v=>escHtml(v==null?'':v);
 function cat881(icon,title,sub,body,open){
  return '<details'+(open?' open':'')+' style="margin:8px 0">'+
   '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
   icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
   '</summary>'+body+'</details>';
 }
 function row881(icon,title,detail){
  return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
 }
 function goods881(){
  const items=typeof MKT_ITEMS==='function'?MKT_ITEMS():[];
  return items.map(it=>{
   const qty=q881(typeof mktQty==='function'?mktQty(it[0]):0,0,999999);
   const ref=q881(it[2],0,999999999);
   return {key:it[0],name:it[1],qty,ref,total:qty*ref};
  });
 }
 function bond881(){
  const bond=q881(S.ashBond,0,100000);
  const fee=typeof mktFeePct==='function'?mktFeePct():
   bond>=75?2:bond>=30?3:bond>=10?4:5;
  const next=bond<10?{at:10,fee:4}:bond<30?{at:30,fee:3}:
   bond<75?{at:75,fee:2}:null;
  return {bond,fee,next};
 }
 function summary881(){
  const goods=goods881(),b=bond881();
  const owned=goods.filter(g=>g.qty>0);
  const units=owned.reduce((a,g)=>a+g.qty,0);
  const refValue=owned.reduce((a,g)=>a+g.total,0);
  const coins=q881(S.coins,0,999999999);
  return row881('🏺','خلاصه اقتصاد تو',
   'سکه: 🪙 '+fa(coins)+' — کالای قابل معامله: '+fa(owned.length)+
   ' گونه و مجموع '+fa(units)+' واحد'+
   '<br>ارزش مرجع کالاهای کیفت: 🪙 '+fa(refValue)+
   ' — سکه و ارزش مرجع با هم: 🪙 '+fa(coins+refValue)+
   '<br>پیوند خاکستر: '+fa(b.bond)+' — کارمزد فروش فعلی تو '+fa(b.fee)+'٪'+
   (b.next?'<br>تا کارمزد '+fa(b.next.fee)+'٪: '+
    fa(b.next.at-b.bond)+' پیوند دیگر لازم است':
    '<br>کمترین کارمزد بازار را داری.')+
   '<br>این اطلس فقط راهنماست؛ خرید و فروش و حراج و پیمان در ردیف‌های همین بازار فیزیکی رن انجام می‌شود و دکمه تازه‌ای ندارد.');
 }
 function goodsHtml881(){
  const goods=goods881();
  let html='';
  for(const g of goods){
   const region=/^r([1-9]|10)$/.test(g.key)?
    +g.key.slice(1):0;
   html+=row881(region?'🧺':'🎁',esc881(g.name),
    'در کیف: '+fa(g.qty)+' — مرجع هر واحد: 🪙 '+fa(g.ref)+
    ' — ارزش مرجع همه: 🪙 '+fa(g.total)+
    (region?'<br>ماده منطقه '+fa(region)+' «'+
     esc881(REGIONS[region-1].name)+'»؛ برای ست و اکسیر و پرچم و دستور همان منطقه هم مصرف می‌شود.':
     g.key==='skin'?'<br>برای افسون و آب‌دادن هم مصرف می‌شود؛ همه‌اش را نفروش.':
     g.key==='pot'?'<br>غبار‌ملکه نبرد و سفر است؛ پیش از فروش برای راه نگه دار.':
     '<br>غنیمت نام‌دار هیولا؛ برای نشان منطقه و افسون و آب‌دادن هم ارزش دارد.'));
  }
  if(!goods.length)html+=row881('🧺','کالای قابل معامله نداری',
   'ماه‌سرا، معجون، مواد منطقه‌ها یا غنیمت نام‌دار هیولا را به دست بیاور.');
  html+=row881('💎','تکه روح معامله نمی‌شود',
   'تکه روح به روح قهرمان بسته است؛ نه در بازار و حراج و پیمان می‌آید و نه با پیک فرستاده می‌شود.');
  return html;
 }
 function rules881(){
  const b=bond881();
  return row881('🏺','بازار خاکستر رن',
   'آگهی ۷ روز می‌ماند و کالا نزد رن امانت است؛ قیمت هر واحد را خودت می‌گذاری.'+
   '<br>خرید همان لحظه کالا را به کیف خریدار می‌آورد؛ فروشنده بعد از کارمزد '+fa(b.fee)+'٪ سکه می‌گیرد و هر دو طرف +۱ پیوند خاکستر می‌گیرند.')+
   row881('🔥','حراج شعله',
   'حراج ۱، ۶، ۱۲، ۲۴، ۴۸ یا ۷۲ ساعت روشن می‌شود و کالا نزد رن امانت است.'+
   '<br>پیشنهاد سکه را امانت می‌کند؛ بعد از پایان، تسویه کالا و سکه را جابه‌جا می‌کند و +۲ پیوند خاکستر می‌دهد. روی حراج خودت پیشنهاد نمی‌دهی.')+
   row881('🤝','پیمان معامله',
   'کالا در برابر سکه، بدون کارمزد و با ۲۴ ساعت فرصت پاسخ؛ کالا تا پاسخ نزد رن امانت است.'+
   '<br>پذیرفتن هر دو طرف را +۱ پیوند خاکستر می‌دهد؛ رد، لغو یا انقضا کالا را به فرستنده برمی‌گرداند. با خودت پیمان نمی‌بندی.')+
   row881('🔥','پیوند خاکستر و کارمزد',
   'کارمزد فروش از ۵٪ شروع می‌شود؛ با ۱۰ پیوند ۴٪، با ۳۰ پیوند ۳٪ و با ۷۵ پیوند ۲٪ می‌شود.'+
   '<br>پیوند فعلی تو '+fa(b.bond)+' و کارمزدت '+fa(b.fee)+'٪ است؛ پیوند سپر طنین اول نبرد پژواک هم هست، تا ۳۰.');
 }
 function safety881(){
  return row881('🛡️','امانت و برگشت کالا',
   'در آگهی و حراج و پیمان، کالا از کیفت کم و نزد رن امانت می‌شود؛ لغو و رد و انقضا آن را برمی‌گرداند.'+
   '<br>آگهی منقضی هنگام بازکردن بازار جارو می‌شود و کالا به فروشنده برمی‌گردد؛ پیمان منقضی هم کالا را به فرستنده برمی‌گرداند.')+
   row881('⚖️','سقف و قانون معامله',
   'هر آگهی و حراج و پیمان حداکثر ۹۹۹ واحد است؛ قیمت و پیشنهاد باید سکه کافی داشته باشد.'+
   '<br>معامله فقط آنلاین و با حساب واردشده انجام می‌شود و پاسخ دیررس معامله به حساب یا پنل دیگری نمی‌نشیند.')+
   row881('🕊️','پیک خاکستر',
   'نامه و سکه و غنیمت نام‌دار نزد پیک رن امانت می‌ماند تا گیرنده بگیرد؛ تکه روح فرستاده نمی‌شود.'+
   '<br>پیک و بازار هر دو کنار رن در شهر خاکسترند؛ از منو جابه‌جا نمی‌شوند.');
 }
 function places881(){
  return row881('🏺','رن — بازار و پیک',
   'بازار بازیکنان، فروش من، حراج شعله، پیمان معامله، تاریخچه و پیک خاکستر کنار رن در بازار شهر خاکستر است.')+
   row881('🌀','کای — نبرد پژواک',
   'امتیاز پژواک تو '+fa(q881(S.echoRating,0,10000)||1000)+
   ' — زنجیره شعله '+fa(q881(S.echoStreak,0,1000000))+
   ' — برد '+fa(q881(S.echoWins,0,1000000))+
   ' و باخت '+fa(q881(S.echoLosses,0,1000000))+
   '<br>شرط سکه نزد تالار نبرد کای امانت می‌ماند و برنده هر دو شرط منهای ۵٪ مالیات خاکستر را می‌گیرد.')+
   row881('🌋','سنا — باس جهانی و روایت',
   'باس جهانی و روایت تاج کنار سنا در معبد آتش است؛ جایزه‌اش اقتصاد جدا از بازار رن دارد و از همین‌جا خریده نمی‌شود.')+
   row881('🔥','برام و روها — کوره و تعمیر',
   'ساخت و افسون و تعمیر و آب‌دادن کنار آهنگر است؛ ماده‌ای که برای ست و اکسیر و پرچم لازم داری پیش از فروش در اطلس ساخت‌وساز کوره ببین.');
 }
 function atlasHtml881(){
  return '<div data-economy-atlas-v881="1">'+
   cat881('🏺','اطلس کامل اقتصاد',
    'سکه، پیوند، کارمزد و ارزش مرجع کیف',summary881(),true)+
   cat881('🧺','کالاهای قابل معامله تو',
    'پوست، معجون، ۱۰ ماده منطقه و غنیمت نام‌دار',goodsHtml881(),false)+
   cat881('⚖️','قانون بازار و حراج و پیمان',
    'امانت، مدت، کارمزد و پیوند خاکستر',rules881(),false)+
   cat881('🛡️','امانت و برگشت و پیک',
    'انقضا، لغو، سقف و ایمنی معامله',safety881(),false)+
   cat881('🗺️','مکان‌های اقتصاد در جهان',
    'رن، کای، سنا و آهنگر',places881(),false)+'</div>';
 }
 const prevShowMarket881=typeof showMarket==='function'?showMarket:null;
 if(false)showMarket=async function /* v1247 atlas/ledger duplicate removed */(...args){
  const result=await prevShowMarket881.apply(this,args);
  const pn=$('panel');
  if(pn&&pn.innerHTML.includes('بازار خاکستر رن')&&
     !pn.innerHTML.includes('data-economy-atlas-v881')){
   pn.innerHTML=pn.innerHTML.replace(
    '<div class="row closeRow">',
    atlasHtml881()+'<div class="row closeRow">');
  }
  return result;
 };
 window.__economyAtlas881={
  categories:['summary','goods','rules','safety','places'],
  regionMaterials:10,marketDays:7,auctionHours:[1,6,12,24,48,72],
  tradeHours:24,feeLadder:[5,4,3,2],soulShardTradable:false,
  viewingChangesNothing:true,physicalMarket:true,
  extraButton:false,newSql:false,richCityV291Applied:false};
})();
