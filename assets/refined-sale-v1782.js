/* v1782 refined materials actually sellable
   (items/materials/drops/quests stage).
   Root before: refining turned 3 raw + 20 coins into 1 refined
   material and its toast promised «در ساخت‌وساز و بازار ارزش
   بیشتری دارد», but no code anywhere consumed refined
   materials: not sellable to Ren, not used in building, not
   counted anywhere except the v1780 bag list. Refining was a
   coin sink with a dead-end product.
   This final module makes the market half of that promise real:
   - a fixed honest price per refined material (آهن پالوده ۸۰،
     چوب پالوده ۶۰، گیاه پالوده ۷۰، بلور پالوده ۱۳۰،
     نمک پالوده ۵۵ سکه), in line with region-loot prices;
   - the bag panel gains one sale section (only when the player
     actually holds refined material) with sell-one and sell-all
     per type, exactly like named loot selling;
   - selling respects the same guards as sellLoot/sellNamedOne:
     coin cap never wastes material, coinGot caps the gain,
     stale/empty rows toast and refresh instead of granting.
   Refining itself, raw materials, region loot and every other
   panel are untouched. No new loop, no SQL, no gradients/blur.
   Any fault falls back to the previous panel untouched. */
(function(){
'use strict';
const MATS=[
 ['iron','⛏️','آهن پالوده',80],
 ['wood','🪵','چوب پالوده',60],
 ['herb','🌿','گیاه پالوده',70],
 ['crystal','💎','بلور پالوده',130],
 ['salt','🧂','نمک پالوده',55]];
const MARK='data-refined-sale1782';
const COIN_CAP=999999999;
function qty(v){return isFinite(v)?Math.max(0,Math.min(1000000,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
function refinedOf(state){
 return (state&&state.world1257&&state.world1257.refined)||{}}
/* pure: sellable rows for a state snapshot */
function rows1782(state){
 const refined=refinedOf(state),rows=[];
 for(const[key,icon,name,price]of MATS){
  const q=qty(refined[key]);
  if(q>0)rows.push({key,icon,name,price,qty:q,total:q*price});
 }
 return rows;
}
function sectionHtml1782(state){
 const rows=rows1782(state);
 if(!rows.length)return '';
 let h='<h3 '+MARK+'="1">⚒️ فروش مادهٔ پالوده نزد رن</h3>';
 for(const r of rows)
  h+='<div class="item">'+r.icon+' <b>'+r.name+'</b> ×'+
   faN(r.qty)+' (هرکدام 🪙 '+faN(r.price)+')'+
   ' <button class="btn" onclick="sellRefined1782(\''+r.key+
   '\',0)">فروش یکی</button>'+
   (r.qty>1?' <button class="btn gold" '+
    'onclick="sellRefined1782(\''+r.key+'\',1)">فروش همه (🪙 '+
    faN(r.total)+')</button>':'')+'</div>';
 h+='<div class="sub">مادهٔ پالوده از پالایش هر ۳ مادهٔ خام '+
  'با ۲۰ سکه در نقشهٔ جهان ساخته می‌شود و نزد رن در بازار '+
  'شهر خاکستر خریدار دارد.</div>';
 return h;
}
/* pure: insert the sale section before the bag close row */
function bagHtml1782(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 const sec=sectionHtml1782(state);
 if(!sec)return html;
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
}
function toast1782(msg){
 try{if(typeof toast==='function')toast(msg)}catch(e){}}
try{
 if(typeof window!=='undefined')
  window.sellRefined1782=function(key,all){
   const mat=MATS.find(m=>m[0]===key);
   if(!mat||typeof S==='undefined'||!S)return;
   const refined=refinedOf(S),have=qty(refined[key]);
   if(have<1){toast1782('این مادهٔ پالوده دیگر در کیفت نیست؛ '+
    'کیف تازه شد.');
    if(typeof showBag==='function')showBag();return}
   if((S.coins||0)>=COIN_CAP)
    return toast1782('سکه‌ات به سقف رسیده؛ مادهٔ پالوده '+
     'هدر نمی‌رود.');
   const n=all?have:1,price=mat[3];
   let gain=n*price;
   try{if(typeof coinGot==='function')gain=coinGot(gain)}
   catch(e){}
   if(gain<price)return toast1782('سکه‌ات به سقف رسیده؛ مادهٔ '+
    'پالوده هدر نمی‌رود.');
   /* only fully paid units leave the bag, exact price each */
   const sold=Math.min(n,Math.floor(gain/price));
   gain=sold*price;
   if(sold>=have)delete refined[key];
   else refined[key]=have-sold;
   S.coins=Math.min(COIN_CAP,(S.coins||0)+gain);
   try{if(typeof hud==='function')hud()}catch(e){}
   try{if(typeof save==='function')save()}catch(e){}
   toast1782(mat[1]+' '+mat[2]+' ×'+faN(sold)+
    ' نزد رن فروخته شد: +'+faN(gain)+' سکه');
   if(typeof showBag==='function')showBag();
  };
}catch(e){}
try{
 if(typeof openPanel==='function'){
  const prevOpen1782=openPanel;
  openPanel=function(html,kind){
   const out=prevOpen1782.apply(this,arguments);
   try{
    if(kind==='bag'&&typeof S!=='undefined'){
     const p=(typeof $==='function')?$('panel'):
      (typeof document!=='undefined'?
       document.getElementById('panel'):null);
     if(p&&typeof p.innerHTML==='string')
      p.innerHTML=bagHtml1782(p.innerHTML,S);
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__refinedSale1782={
  mats:MATS.map(m=>m[0]),
  prices:Object.fromEntries(MATS.map(m=>[m[0],m[3]])),
  rows:rows1782,sectionHtml:sectionHtml1782,
  bagHtml:bagHtml1782,extraButton:false,newSql:false};
}catch(e){}
})();
