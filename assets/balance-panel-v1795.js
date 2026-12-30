/* v1795 Ash Balance panel reachable again at Arden's guardhouse.
   Root verified in code: showBalance (balance-security-v226, the
   10-class x 10-region balance simulation + save-cap security
   panel) was defined but called from nowhere in the whole repo —
   the only occurrence of its name was its own definition. The
   physical-systems directory (unified-physical-v847 SYSTEMS28)
   still promises «تراز خاکستر — بالانس و امنیت» at «نگهبانی
   آردن», and physical-systems-v842's own header says difficulty/
   balance/admin live at Arden's guardhouse, but its guard row
   only ever added showDifficulty and showAdmin. So one of the 28
   menu systems lost its physical place and could never be opened
   by a player, against the rule that no system is removed before
   its real place is built and findable.
   Fix, ETRANOM-distinct: one «⚖️ تراز خاکستر پیش آردن» button
   inside Arden's existing guardhouse service row, beside the
   difficulty and admin buttons already there — the panel itself,
   its simulation and the save caps are untouched. Wraps
   serviceBtns original exactly once, appends only for the guard
   building, duplicate-guarded; any fault falls back untouched.
   No new HUD/menu button, loop, SQL, gradient or blur. */
(function(){
'use strict';
const MARK='data-balance-panel1795';
const BTN1795='<button class="btn gold" '+MARK+'="1" '+
 'onclick="showBalance()">⚖️ تراز خاکستر — بالانس و امنیت '+
 'پیش آردن</button>';
/* pure: only Arden's guardhouse gets the balance button */
function isGuard1795(b){
 return !!(b&&(b.svc==='guard'||b.id==='guard'))}
/* pure: append the button once to a service-row html string */
function btnHtml1795(html,b){
 if(typeof html!=='string'||!isGuard1795(b))return html;
 if(html.indexOf(MARK)>=0||html.indexOf('showBalance()')>=0)
  return html;
 return html+BTN1795;
}
try{
 if(typeof serviceBtns==='function'){
  const prevServiceBtns1795=serviceBtns;
  serviceBtns=function(b){
   const out=prevServiceBtns1795.apply(this,arguments);
   try{return btnHtml1795(out,b)}catch(e){return out}
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__balancePanel1795={
  isGuard:isGuard1795,btnHtml:btnHtml1795,
  extraButton:false,newSql:false};
}catch(e){}
})();
