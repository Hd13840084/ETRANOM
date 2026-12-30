/* v1784 Ren actually buys region loot + named loot again
   (items/materials/drops/quests stage).
   Root before: the market building promises «رن موادت را
   می‌خرد و معجون می‌فروشد» and the bag says «فروش مواد و
   غنیمت پیش رن در بازار است», but no live panel sold region
   materials (S.loot r1..r10) or named monster loot at all.
   The only sell buttons lived in main showBag, which
   bag-detail-v871 replaced with a button-less materials
   list, and Ren's own panel offered only potion/skin/player
   market. So every region drop and named drop piled up with
   a printed price («هرکدام 🪙 … نزد رن») and no buyer.
   This final module wraps npcPanel (original exactly once)
   and, only for the market building, inserts one
   «فروش مواد و غنیمت نزد رن» section before the close row:
   - one row per held region material and named loot, real
     Persian name, live count, exact unit price (REGION_LOOT
     and namedLootValue, the same prices lootHtml prints),
     sell-one and sell-all buttons like refined sale v1782;
   - coin-cap honesty the dead sellLoot lacked: only fully
     paid units leave the bag, a partial cap sells what fits
     and keeps the rest, a full cap disables the buttons with
     the exact reason, stale rows toast and refresh;
   - empty stock shows an honest hint, no dead buttons.
   Potion/skin/player-market buttons, quest rows, refining,
   refined sale/craft and every other NPC panel are untouched.
   No new loop, no SQL, no gradients/blur. Any fault falls
   back to the previous panel untouched. */
(function(){
'use strict';
const MARK='data-ren-loot-sale1784';
const COIN_CAP=999999999;
let lastMarket1784=null,namedKeys1784=[];
function qty(v){return isFinite(v)?Math.max(0,Math.min(999999,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
function esc1784(s){
 try{if(typeof escHtml==='function')return escHtml(s)}catch(e){}
 return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;',
  '>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function regionLoot1784(){
 try{if(typeof REGION_LOOT!=='undefined'&&
   Array.isArray(REGION_LOOT))return REGION_LOOT}catch(e){}
 return [];
}
function namedValue1784(name){
 try{if(typeof namedLootValue==='function'){
  const v=namedLootValue(name);
  if(isFinite(v)&&v>0)return Math.floor(v);
 }}catch(e){}
 return 16; /* same fallback as lootHtml */
}
/* pure: sellable rows for a state snapshot */
function rows1784(state){
 const loot=(state&&state.loot)||{},region=[],named=[];
 regionLoot1784().forEach((m,i)=>{
  const q=qty(loot['r'+(i+1)]);
  if(q>0&&m&&isFinite(m[2])&&m[2]>0)
   region.push({kind:'region',index:i+1,icon:m[1],name:m[0],
    price:Math.floor(m[2]),qty:q,total:q*Math.floor(m[2])});
 });
 const namedObj=loot.named&&typeof loot.named==='object'&&
  !Array.isArray(loot.named)?loot.named:{};
 for(const name of Object.keys(namedObj)){
  const q=qty(namedObj[name]);
  if(q>0){const price=namedValue1784(name);
   named.push({kind:'named',icon:'🎁',name,price,qty:q,
    total:q*price});}
 }
 return{region,named,
  regionTotal:region.reduce((a,r)=>a+r.total,0),
  namedTotal:named.reduce((a,r)=>a+r.total,0)};
}
function sectionHtml1784(state){
 const rows=rows1784(state);
 namedKeys1784=rows.named.map(r=>r.name);
 let h='<h3 '+MARK+'="1">💰 فروش مواد و غنیمت نزد رن</h3>';
 if(!rows.region.length&&!rows.named.length){
  h+='<div class="item">هنوز مادهٔ منطقه یا غنیمت نام‌داری '+
   'برای فروش نداری؛ از هیولاهای منطقه‌ها می‌افتد و رن '+
   'همه را با قیمت مشخص می‌خرد.</div>';
  return h;
 }
 const coins=isFinite(state&&state.coins)?
  Math.max(0,Math.floor(state.coins)):0;
 const headroom=Math.max(0,COIN_CAP-coins);
 const grand=rows.regionTotal+rows.namedTotal;
 const full=headroom<=0;
 const rowHtml=(r,handler)=>{
  const dis=full?' disabled style="opacity:.45"':'';
  return '<div class="item">'+r.icon+' <b>'+esc1784(r.name)+
   '</b> ×'+faN(r.qty)+' (هرکدام 🪙 '+faN(r.price)+')'+
   ' <button class="btn"'+dis+' onclick="'+handler+
   ',0)">فروش یکی</button>'+
   (r.qty>1?' <button class="btn gold"'+dis+' onclick="'+
    handler+',1)">فروش همه (🪙 '+faN(r.total)+')</button>':'')+
   '</div>';
 };
 for(const r of rows.region)
  h+=rowHtml(r,'sellRegionLoot1784('+r.index);
 rows.named.forEach((r,ki)=>{
  h+=rowHtml(r,'sellNamedLoot1784('+ki);
 });
 if(full)
  h+='<div class="sub">سکه‌ات به سقف رسیده؛ دکمه‌های فروش '+
   'بسته‌اند تا هیچ ماده و غنیمتی هدر نرود.</div>';
 else if(headroom<grand)
  h+='<div class="sub">سکه‌ات نزدیک سقف است؛ فقط به‌اندازهٔ '+
   'جای سکه فروخته می‌شود و بقیه در کیفت می‌ماند.</div>';
 else
  h+='<div class="sub">رن همهٔ مواد منطقه و غنیمت نام‌دار '+
   'را با همین قیمت‌ها می‌خرد؛ جمع همه 🪙 '+faN(grand)+'.</div>';
 return h;
}
/* pure: insert the sale section before the panel close row */
function panelHtml1784(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 const sec=sectionHtml1784(state);
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
}
function toast1784(msg){
 try{if(typeof toast==='function')toast(msg)}catch(e){}}
function refresh1784(){
 try{
  if(lastMarket1784&&typeof npcPanel==='function')
   npcPanel(lastMarket1784);
 }catch(e){}
}
/* shared sale core: only fully paid units leave the bag */
function sell1784(getQty,setQty,price,all,label){
 const have=qty(getQty());
 if(have<1){toast1784('این '+label+' دیگر در کیفت نیست؛ '+
   'پنل تازه شد.');refresh1784();return 0}
 if((S.coins||0)>=COIN_CAP)
  return toast1784('سکه‌ات به سقف رسیده؛ '+label+
   ' هدر نمی‌رود.'),0;
 const n=all?have:1;
 let gainCap=n*price;
 try{if(typeof coinGot==='function')gainCap=coinGot(gainCap)}
 catch(e){}
 const sold=Math.min(n,Math.floor(gainCap/price));
 if(sold<1)return toast1784('سکه‌ات به سقف رسیده؛ '+label+
  ' هدر نمی‌رود.'),0;
 const gain=sold*price;
 setQty(have-sold);
 S.coins=Math.min(COIN_CAP,(S.coins||0)+gain);
 try{if(typeof hud==='function')hud()}catch(e){}
 try{if(typeof save==='function')save()}catch(e){}
 try{if(typeof beep==='function')beep(990)}catch(e){}
 return{gain,sold,left:have-sold};
}
try{
 if(typeof window!=='undefined'){
  window.sellRegionLoot1784=function(index,all){
   const m=regionLoot1784()[index-1];
   if(!m||typeof S==='undefined'||!S||!S.loot)
    return toast1784('این مادهٔ منطقه وجود ندارد.');
   const key='r'+index;
   const out=sell1784(()=>S.loot[key],
    v=>{if(v>0)S.loot[key]=v;else delete S.loot[key]},
    Math.floor(m[2]),all,'ماده');
   if(out)toast1784(m[1]+' '+m[0]+' ×'+faN(out.sold)+
    ' نزد رن فروخته شد: +'+faN(out.gain)+' سکه'+
    (out.left>0?' ('+faN(out.left)+' در کیفت ماند)':''));
   if(out)refresh1784();
  };
  window.sellNamedLoot1784=function(ki,all){
   const name=namedKeys1784[ki];
   if(!name||typeof S==='undefined'||!S||!S.loot||
      !S.loot.named)
    return toast1784('این غنیمت نام‌دار دیگر در کیفت نیست؛ '+
     'پنل تازه شد.'),refresh1784();
   const out=sell1784(()=>S.loot.named[name],
    v=>{if(v>0)S.loot.named[name]=v;
        else delete S.loot.named[name]},
    namedValue1784(name),all,'غنیمت');
   if(out)toast1784('🎁 '+name+' ×'+faN(out.sold)+
    ' نزد رن فروخته شد: +'+faN(out.gain)+' سکه'+
    (out.left>0?' ('+faN(out.left)+' در کیفت ماند)':''));
   if(out)refresh1784();
  };
 }
}catch(e){}
try{
 if(typeof npcPanel==='function'){
  const prevNpc1784=npcPanel;
  npcPanel=function(b){
   const out=prevNpc1784.apply(this,arguments);
   try{
    if(b&&b.id==='market'&&typeof S!=='undefined'){
     lastMarket1784=b;
     const p=(typeof $==='function')?$('panel'):
      (typeof document!=='undefined'?
       document.getElementById('panel'):null);
     if(p&&typeof p.innerHTML==='string')
      p.innerHTML=panelHtml1784(p.innerHTML,S);
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__renLootSale1784={
  rows:rows1784,sectionHtml:sectionHtml1784,
  panelHtml:panelHtml1784,extraButton:false,newSql:false};
}catch(e){}
})();
