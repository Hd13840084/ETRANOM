/* v1800 ash-bond dead-end fixed: Ren's seal ledger in the market
   (items/materials/drops/quests stage).
   Root verified in code: ashBond is earned forever (+1 market
   sale/purchase, +1 accepted trade, +2 auction settlement,
   +1 scribe, +2 per profession level; cap 100000), but every
   use stops at 75 — market fee ladder 5/4/3/2% at bond
   0/10/30/75 (main.js mktFeePct, server v203 reads the same
   save_data field), achievement bond30 at 30, echo-duel first
   shield up to 30. Past 75 the number only grew with no sink,
   no tier and no choice, exactly the stone dead-end v1794
   fixed for stone.
   Fix, ETRANOM-distinct: «دفتر مهر رن» inside the existing Ren
   market panel (showMarket). Only bond ABOVE 75 is spendable
   excess, so the 2% fee and the echo shield can never be
   spent away; the ledger states the live bond, fee and excess
   and the exact missing amount while locked. Three sealed
   exchanges with names sharing no word with each other or
   existing items, priced against the slow bond inflow,
   outputs only existing capped systems (coins 999999999,
   pot 9999, profVigor 100): کیسهٔ مهرنشان (سکه),
   کوزهٔ نوبهار (غبار‌ملکه), دستینهٔ رهسپار (توان حرفه).
   Partial cap grants only the honest remainder, full cap
   deducts nothing, bond never drops below 75. ashBond lives
   in the client-saved save_data the server already reads, so
   save() persists the spend with no SQL. Wraps showMarket
   original exactly once, injects before the close row,
   duplicate-guarded; any fault falls back untouched.
   No new loop/button/SQL/gradient/blur. */
(function(){
'use strict';
const FLOOR=75;
const OFFERS=[
 ['purse','🪙',10,'کیسهٔ مهرنشان','سکه',300,'coins',999999999],
 ['jar','🧪',10,'کوزهٔ نوبهار','غبار‌ملکه',5,'pot',9999],
 ['glove','🧤',15,'دستینهٔ رهسپار','توان حرفه',40,'profVigor',100]];
const MARK='data-bond-ledger1800';
function qty(v,max){return isFinite(v)?Math.max(0,Math.min(max,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
function bondOf(state){return qty(state&&state.ashBond,100000)}
/* pure: spendable excess; the fee/shield floor is never touched */
function excessOf(state){return Math.max(0,bondOf(state)-FLOOR)}
/* pure: live fee percent, same ladder as main.js mktFeePct */
function feeOf(state){const b=bondOf(state);
 return b>=75?2:b>=30?3:b>=10?4:5}
/* pure: honest gain an offer would grant right now (cap-aware) */
function gainOf1800(state,off){
 const cur=off[6]==='coins'?qty(state&&state.coins,999999999):
  qty(state&&state[off[6]],off[7]);
 return Math.min(off[5],Math.max(0,off[7]-cur));
}
/* pure: one row's status for a state snapshot */
function status1800(state,off){
 const bond=bondOf(state),excess=excessOf(state);
 const gain=gainOf1800(state,off);
 const can=excess>=off[2]&&gain>0;
 const why=can?'':(excess<off[2]?
  faN(off[2]-excess)+' پیوند بالای '+faN(FLOOR)+
   ' دیگر لازم است':
  off[4]+' به سقف رسیده؛ پیوند هدر نمی‌رود');
 return{key:off[0],bond,excess,cost:off[2],gain,can,why};
}
function rows1800(state){
 return OFFERS.map(off=>Object.assign(
  {icon:off[1],name:off[3],gainName:off[4],gainFull:off[5]},
  status1800(state,off)));
}
function sectionHtml1800(state){
 const bond=bondOf(state),excess=excessOf(state);
 let h='<h3 '+MARK+'="1">🏺 دفتر مهر رن</h3>';
 h+='<div class="sub">پیوند خاکستر تو '+faN(bond)+
  ' و کارمزد فروشت '+faN(feeOf(state))+'٪ است. تا '+
  faN(FLOOR)+' پیوند، کارمزد و سپر پژواک را نگه می‌دارد و '+
  'خرج نمی‌شود؛ هرچه بالای '+faN(FLOOR)+
  ' باشد مهر رن است و همین‌جا خرج می‌شود. مهر خرج‌کردنی تو: '+
  faN(excess)+'</div>';
 for(const r of rows1800(state))
  h+='<div class="item">'+r.icon+' <b>'+r.name+'</b> — '+
   r.gainName+' +'+faN(r.gainFull)+'<br>هزینه: '+
   faN(r.cost)+' مهر (داری '+faN(r.excess)+')'+
   ' <button class="btn gold"'+
   (r.can?'':' disabled style="opacity:.45"')+
   ' onclick="spendBond1800(\''+r.key+'\')">مهر کردن</button>'+
   (r.can?'':' <span class="sub">'+r.why+'</span>')+'</div>';
 return h;
}
/* pure: insert the ledger before the market close row */
function marketHtml1800(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 if(html.indexOf('بازار خاکستر رن')<0)return html;
 const sec=sectionHtml1800(state);
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
}
function toast1800(msg){
 try{if(typeof toast==='function')toast(msg)}catch(e){}}
try{
 if(typeof window!=='undefined')
  window.spendBond1800=function(key){
   const off=OFFERS.find(o=>o[0]===key);
   if(!off||typeof S==='undefined'||!S)
    return toast1800('این مهر وجود ندارد.');
   const st=status1800(S,off);
   if(st.excess<off[2])
    return toast1800('مهر کم است؛ '+faN(off[2])+
     ' پیوند بالای '+faN(FLOOR)+' لازم است و '+
     faN(st.excess)+' داری.');
   if(st.gain<=0)
    return toast1800(off[4]+
     ' به سقف رسیده؛ پیوند هدر نمی‌رود.');
   S.ashBond=Math.max(FLOOR,st.bond-off[2]);
   S[off[6]]=Math.min(off[7],
    qty(S[off[6]],off[7])+st.gain);
   try{if(typeof hud==='function')hud()}catch(e){}
   try{if(typeof save==='function')save()}catch(e){}
   try{if(typeof beep==='function')beep(880)}catch(e){}
   toast1800(off[1]+' '+off[3]+' مهر شد؛ '+off[4]+
    ' +'+faN(st.gain)+' (هزینه '+faN(off[2])+
    ' مهر، پیوندت '+faN(S.ashBond)+' ماند)');
   if(typeof showMarket==='function')showMarket();
  };
}catch(e){}
try{
 if(typeof showMarket==='function'){
  const prevShow1800=showMarket;
  showMarket=async function(){
   const out=await prevShow1800.apply(this,arguments);
   try{
    const p=(typeof $==='function')?$('panel'):
     (typeof document!=='undefined'?
      document.getElementById('panel'):null);
    if(p&&typeof p.innerHTML==='string'&&
       typeof S!=='undefined')
     p.innerHTML=marketHtml1800(p.innerHTML,S);
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__bondLedger1800={
  offers:OFFERS.map(o=>o[0]),floor:FLOOR,rows:rows1800,
  sectionHtml:sectionHtml1800,marketHtml:marketHtml1800,
  bondOf:bondOf,excessOf:excessOf,feeOf:feeOf,
  extraButton:false,newSql:false};
}catch(e){}
})();
