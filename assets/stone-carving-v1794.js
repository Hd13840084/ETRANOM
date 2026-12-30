/* v1794 stone dead-end fixed: ash stone-carving in the Ash Forge
   (items/materials/drops/quests stage).
   Root verified in code: stone (S.mats.stone) is gained on every
   battle victory (house-build-v231 battleVictoryHooks: 0-2, avg 1,
   forever), but its only sink anywhere was the finite five house
   stages (houseStageMats). Unlike wood/iron it is not refinable
   (danger-separate-v1161 refine list is iron/wood/herb/crystal/
   salt), not sellable at Ren (v1784 sells region/named loot,
   v1782 refined only) and used by no recipe or quest, so after
   the house it piled up forever with no use at all.
   Fix, ETRANOM-distinct: «سنگ‌تراشی خاکستر» inside the existing
   Ash Forge (showCraft, Bram/Roha) — the forge that already hosts
   region and refined crafting. Three carved works with names
   sharing no word with existing items, priced against the stone
   inflow and existing services, outputs only existing capped
   systems (defBonus cap 5000, XP through gainXp, coins cap
   999999999): لوح دیرپا (دفاع), سفرنامهٔ شبرو (تجربه),
   پیکرهٔ گام‌زن (سکه). Live stone count, disabled button with
   exact missing amount or cap reason, partial cap grants only
   the honest remainder, full cap deducts nothing. House building
   still consumes stone exactly as before; this is the repeatable
   sink after it. Wraps showCraft original exactly once, inserts
   before the close row, duplicate-guarded; any fault falls back
   untouched. No new loop/button/SQL/gradient/blur. */
(function(){
'use strict';
const RECIPES=[
 ['foundation','🗿',12,'لوح دیرپا','دفاع',3,'defBonus',5000],
 ['tablet','📜',8,'سفرنامهٔ شبرو','تجربه',90,'xp',0],
 ['statue','🏛️',15,'پیکرهٔ گام‌زن','سکه',120,'coins',999999999]];
const MARK='data-stone-carving1794';
function qty(v){return isFinite(v)?Math.max(0,Math.min(1000000,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
function stoneOf(state){
 return qty(state&&state.mats&&state.mats.stone)}
/* pure: XP headroom exactly as main gainXp computes it */
function xpCapacity1794(state){
 const lv=Math.max(1,Math.min(100,Math.floor(state&&state.lv)||1));
 const xp=Math.max(0,Math.min(1000000,
  Math.floor(state&&state.xp)||0));
 let cap=1000000-xp;
 for(let l=lv;l<100;l++)cap+=l*100;
 return Math.max(0,cap);
}
/* pure: honest gain a recipe would grant right now (cap-aware) */
function gainOf1794(state,rec){
 if(rec[6]==='xp')return Math.min(rec[5],xpCapacity1794(state));
 const cur=rec[6]==='coins'?
  Math.max(0,Math.floor(state&&state.coins)||0):
  qty(state&&state[rec[6]]);
 return Math.min(rec[5],Math.max(0,rec[7]-cur));
}
/* pure: one row's status for a state snapshot */
function status1794(state,rec){
 const have=stoneOf(state);
 const gain=gainOf1794(state,rec);
 const can=have>=rec[2]&&gain>0;
 const why=can?'':(have<rec[2]?
  faN(rec[2]-have)+' سنگ دیگر لازم است':
  rec[4]+' به سقف رسیده؛ سنگ هدر نمی‌رود');
 return{key:rec[0],have,cost:rec[2],gain,can,why};
}
function rows1794(state){
 return RECIPES.map(rec=>Object.assign(
  {icon:rec[1],name:rec[3],gainName:rec[4],gainFull:rec[5]},
  status1794(state,rec)));
}
function sectionHtml1794(state){
 const rows=rows1794(state);
 const have=stoneOf(state);
 let h='<h3 '+MARK+'="1">🗿 سنگ‌تراشی خاکستر</h3>';
 if(have<=0){
  h+='<div class="item">هنوز سنگ نداری؛ از هر پیروزی در نبرد '+
   'سنگ به دست می‌آید. برای ساخت خانه مصرفش کن، و هرچه پس از '+
   'خانه ماند اینجا در کورهٔ خاکستر تراشیده می‌شود.</div>';
  return h;
 }
 for(const r of rows)
  h+='<div class="item">'+r.icon+' <b>'+r.name+'</b> — '+
   r.gainName+' +'+faN(r.gainFull)+'<br>هزینه: سنگ '+
   faN(Math.min(r.have,r.cost))+' از '+faN(r.cost)+
   ' (داری '+faN(r.have)+')'+
   ' <button class="btn gold"'+
   (r.can?'':' disabled style="opacity:.45"')+
   ' onclick="carveStone1794(\''+r.key+'\')">تراشیدن</button>'+
   (r.can?'':' <span class="sub">'+r.why+'</span>')+'</div>';
 h+='<div class="sub">سنگ پس از ساخت خانه دیگر انبار نمی‌شود؛ '+
  'هر سه تراشه همین‌جا در کوره ساخته می‌شود و هزینه‌اش دقیق '+
  'از سنگ‌هایت کم می‌شود.</div>';
 return h;
}
/* pure: insert the carving section before the forge close row */
function forgeHtml1794(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 const sec=sectionHtml1794(state);
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
}
function toast1794(msg){
 try{if(typeof toast==='function')toast(msg)}catch(e){}}
try{
 if(typeof window!=='undefined')
  window.carveStone1794=function(key){
   const rec=RECIPES.find(r=>r[0]===key);
   if(!rec||typeof S==='undefined'||!S)
    return toast1794('این تراشه وجود ندارد.');
   const st=status1794(S,rec);
   if(st.have<rec[2])
    return toast1794('سنگ کم است؛ '+faN(rec[2])+
     ' لازم است و '+faN(st.have)+' داری.');
   if(st.gain<=0)
    return toast1794(rec[4]+' به سقف رسیده؛ سنگ هدر نمی‌رود.');
   S.mats=S.mats||{};
   S.mats.stone=st.have-rec[2];
   let got=st.gain;
   if(rec[6]==='xp'){
    got=0;
    try{if(typeof gainXp==='function')got=gainXp(rec[5])||0}
    catch(e){}
   }else if(rec[6]==='coins'){
    S.coins=Math.min(rec[7],
     Math.max(0,Math.floor(S.coins)||0)+st.gain);
   }else{
    S[rec[6]]=Math.min(rec[7],qty(S[rec[6]])+st.gain);
    try{if(typeof refreshHeroStats==='function')
     refreshHeroStats()}catch(e){}
   }
   try{if(typeof hud==='function')hud()}catch(e){}
   try{if(typeof save==='function')save()}catch(e){}
   try{if(typeof beep==='function')beep(880)}catch(e){}
   toast1794(rec[1]+' '+rec[3]+' تراشیده شد؛ '+rec[4]+
    ' +'+faN(got)+' (هزینه '+faN(rec[2])+' سنگ)');
   if(typeof showCraft==='function')showCraft();
  };
}catch(e){}
try{
 if(typeof showCraft==='function'){
  const prevShow1794=showCraft;
  showCraft=function(){
   const out=prevShow1794.apply(this,arguments);
   try{
    const p=(typeof $==='function')?$('panel'):
     (typeof document!=='undefined'?
      document.getElementById('panel'):null);
    if(p&&typeof p.innerHTML==='string'&&
       typeof S!=='undefined')
     p.innerHTML=forgeHtml1794(p.innerHTML,S);
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__stoneCarving1794={
  recipes:RECIPES.map(r=>r[0]),rows:rows1794,
  sectionHtml:sectionHtml1794,forgeHtml:forgeHtml1794,
  stoneOf:stoneOf,xpCapacity:xpCapacity1794,
  extraButton:false,newSql:false};
}catch(e){}
})();
