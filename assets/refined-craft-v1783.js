/* v1783 refined materials usable in crafting + refined state
   survives reload (items/materials/drops/quests stage).
   Root before, two halves of the same dead-end:
   (a) v1782 made refined materials sellable, but the refine
       toast's other promise («در ساخت‌وساز و بازار ارزش بیشتری
       دارد») was still false: no recipe, upgrade or building
       anywhere consumed refined iron/wood/herb/crystal/salt.
       House-stage delivery is server-validated against raw
       mats in the cloud save, so the honest client-side home
       is the existing Ash Forge (کورهٔ خاکستر, showCraft),
       beside the region recipes and enchant rows.
   (b) Worse, refined stock did not even survive a reload:
       save spreads the whole state (world1257 included), but
       neither restore path (main restoreHouseState, cloud
       applyCloudCityState) ever read world1257 back, so every
       refined material silently vanished on load — the same
       class of bug v1780 fixed for gathered raw mats.
   This final module:
   - wraps showCraft (original exactly once) and inserts one
     «ساخت با مادهٔ پالوده» section before the close row:
     five recipes, one per refined material, exact Persian
     names, live counts, exact costs, disabled button with the
     exact missing amount or cap reason when impossible.
     Outputs are existing capped systems only (atkBonus /
     defBonus cap 5000 like craftItem, potions cap 9999,
     ماه‌سرا cap 999999, XP through gainXp with its own cap),
     priced in line with the v1782 sell prices and existing
     coin services, so crafting is a real choice beside
     selling, not a parallel economy. Partial cap grants only
     the honest remainder and toasts the actual gain, exactly
     like craftItem; at full cap nothing is deducted.
   - wraps restoreHouseState + applyCloudCityState like v1780:
     capture sanitized world1257 (refined counts, gathered
     days, guild territories) from the incoming save, call the
     original exactly once, then set (never add) the values
     back, so nothing is lost and nothing is duplicated. A
     save without world1257 leaves current state untouched.
   Refining, selling, region recipes, enchant, house building
   and every other panel are untouched. No new loop, no SQL,
   no gradients/blur. Any fault falls back untouched. */
(function(){
'use strict';
const RECIPES=[
 ['iron','⛏️','آهن پالوده',2,'تیغهٔ آهن پالوده','حمله',3,
  'atkBonus',5000],
 ['wood','🪵','چوب پالوده',2,'سپر چوب پالوده','دفاع',3,
  'defBonus',5000],
 ['herb','🌿','گیاه پالوده',1,'معجون گیاه پالوده',
  'معجون غبار‌ملکه',3,'pot',9999],
 ['crystal','💎','بلور پالوده',1,'دانش بلور پالوده','تجربه',
  130,'xp',0],
 ['salt','🧂','نمک پالوده',2,'نمک‌سود ماه‌سرا','ماه‌سرا',3,
  'skin',999999]];
const MARK='data-refined-craft1783';
function qty(v){return isFinite(v)?Math.max(0,Math.min(1000000,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
function refinedOf(state){
 return (state&&state.world1257&&state.world1257.refined)||{}}
/* pure: XP headroom exactly as main gainXp computes it */
function xpCapacity1783(state){
 const lv=Math.max(1,Math.min(100,Math.floor(state&&state.lv)||1));
 const xp=Math.max(0,Math.min(1000000,
  Math.floor(state&&state.xp)||0));
 let cap=1000000-xp;
 for(let l=lv;l<100;l++)cap+=l*100;
 return Math.max(0,cap);
}
/* pure: honest gain a recipe would grant right now (cap-aware) */
function gainOf1783(state,rec){
 if(rec[7]==='xp')return Math.min(rec[6],xpCapacity1783(state));
 const cur=qty(state&&state[rec[7]]);
 return Math.min(rec[6],Math.max(0,rec[8]-cur));
}
/* pure: one row's status for a state snapshot */
function status1783(state,rec){
 const have=qty(refinedOf(state)[rec[0]]);
 const gain=gainOf1783(state,rec);
 const can=have>=rec[3]&&gain>0;
 const why=can?'':(have<rec[3]?
  faN(rec[3]-have)+' '+rec[2]+' دیگر لازم است':
  rec[5]+' به سقف رسیده؛ ماده هدر نمی‌رود');
 return{key:rec[0],have,cost:rec[3],gain,can,why};
}
function rows1783(state){
 return RECIPES.map(rec=>Object.assign(
  {icon:rec[1],matName:rec[2],name:rec[4],gainName:rec[5],
   gainFull:rec[6]},status1783(state,rec)));
}
function sectionHtml1783(state){
 const rows=rows1783(state);
 let h='<h3 '+MARK+'="1">⚒️ ساخت با مادهٔ پالوده</h3>';
 if(!rows.some(r=>r.have>0)){
  h+='<div class="item">هنوز مادهٔ پالوده نداری؛ در نقشهٔ '+
   'جهان هر ۳ مادهٔ خام با ۲۰ سکه یک مادهٔ پالوده می‌شود و '+
   'اینجا در کورهٔ خاکستر مصرفش می‌کنی، یا نزد رن در کیف '+
   'می‌فروشی.</div>';
  return h;
 }
 for(const r of rows)
  h+='<div class="item">'+r.icon+' <b>'+r.name+'</b> — '+
   r.gainName+' +'+faN(r.gainFull)+'<br>هزینه: '+r.matName+
   ' '+faN(Math.min(r.have,r.cost))+' از '+faN(r.cost)+
   ' (داری '+faN(r.have)+')'+
   ' <button class="btn gold"'+
   (r.can?'':' disabled style="opacity:.45"')+
   ' onclick="craftRefined1783(\''+r.key+'\')">ساختن</button>'+
   (r.can?'':' <span class="sub">'+r.why+'</span>')+'</div>';
 h+='<div class="sub">مادهٔ پالوده یا اینجا در کوره ساخته '+
  'می‌شود یا نزد رن در کیف فروخته؛ هر دو راه واقعی است و '+
  'انتخاب با توست.</div>';
 return h;
}
/* pure: insert the craft section before the forge close row */
function forgeHtml1783(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 const sec=sectionHtml1783(state);
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
}
/* pure: sanitized world1257 from an incoming save, or null */
function captureWorld1783(src){
 const w=src&&typeof src==='object'?src.world1257:null;
 if(!w||typeof w!=='object'||Array.isArray(w))return null;
 const refined={},gathered={},territories={};
 const r=w.refined&&typeof w.refined==='object'&&
  !Array.isArray(w.refined)?w.refined:{};
 for(const rec of RECIPES){
  const q=qty(r[rec[0]]);if(q>0)refined[rec[0]]=q;
 }
 const g=w.gathered&&typeof w.gathered==='object'&&
  !Array.isArray(w.gathered)?w.gathered:{};
 for(const k of Object.keys(g).slice(0,400))
  if(/^[a-z0-9_-]{1,40}$/.test(k)&&
     /^\d{4}-\d{2}-\d{2}$/.test(g[k]))gathered[k]=g[k];
 const t=w.territories&&typeof w.territories==='object'&&
  !Array.isArray(w.territories)?w.territories:{};
 for(const k of Object.keys(t).slice(0,64)){
  const v=t[k];
  if(/^[a-z0-9_-]{1,40}$/.test(k)&&v&&typeof v==='object'&&
     typeof v.guild==='string'&&v.guild.length<=64)
   territories[k]={guild:v.guild,
    at:isFinite(v.at)?Math.max(0,+v.at):0};
 }
 return{gathered,chests:{},territories,refined};
}
function mergeWorld1783(world){
 if(!world)return;
 try{
  if(typeof S==='undefined'||!S)return;
  S.world1257=world; /* set, never add: no loss, no duplicate */
 }catch(e){}
}
function toast1783(msg){
 try{if(typeof toast==='function')toast(msg)}catch(e){}}
try{
 if(typeof window!=='undefined')
  window.craftRefined1783=function(key){
   const rec=RECIPES.find(r=>r[0]===key);
   if(!rec||typeof S==='undefined'||!S)
    return toast1783('این دستور ساخت پالوده وجود ندارد.');
   const st=status1783(S,rec);
   if(st.have<rec[3])
    return toast1783(rec[2]+' کم است؛ '+faN(rec[3])+
     ' لازم است و '+faN(st.have)+' داری.');
   if(st.gain<=0)
    return toast1783(rec[5]+' به سقف رسیده؛ '+rec[2]+
     ' هدر نمی‌رود.');
   const refined=refinedOf(S);
   if(st.have-rec[3]>0)refined[key]=st.have-rec[3];
   else delete refined[key];
   let got=st.gain;
   if(rec[7]==='xp'){
    got=0;
    try{if(typeof gainXp==='function')got=gainXp(rec[6])||0}
    catch(e){}
   }else{
    S[rec[7]]=Math.min(rec[8],qty(S[rec[7]])+st.gain);
    if(rec[7]==='atkBonus'||rec[7]==='defBonus')
     try{if(typeof refreshHeroStats==='function')
      refreshHeroStats()}catch(e){}
   }
   try{if(typeof hud==='function')hud()}catch(e){}
   try{if(typeof save==='function')save()}catch(e){}
   try{if(typeof beep==='function')beep(990)}catch(e){}
   toast1783(rec[1]+' '+rec[4]+' ساخته شد؛ '+rec[5]+
    ' +'+faN(got)+' (هزینه '+faN(rec[3])+' '+rec[2]+')');
   if(typeof showCraft==='function')showCraft();
  };
}catch(e){}
try{
 if(typeof showCraft==='function'){
  const prevShow1783=showCraft;
  showCraft=function(){
   const out=prevShow1783.apply(this,arguments);
   try{
    const p=(typeof $==='function')?$('panel'):
     (typeof document!=='undefined'?
      document.getElementById('panel'):null);
    if(p&&typeof p.innerHTML==='string'&&
       typeof S!=='undefined')
     p.innerHTML=forgeHtml1783(p.innerHTML,S);
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof restoreHouseState==='function'){
  const prevRestore1783=restoreHouseState;
  restoreHouseState=function(o){
   const world=captureWorld1783(o);
   const out=prevRestore1783.apply(this,arguments);
   if(out!==false)mergeWorld1783(world);
   return out;
  };
 }
}catch(e){}
try{
 if(typeof applyCloudCityState==='function'){
  const prevApply1783=applyCloudCityState;
  applyCloudCityState=function(city){
   const world=captureWorld1783(city);
   const out=prevApply1783.apply(this,arguments);
   if(out!==false)mergeWorld1783(world); /* stale cloud rejected by original never overwrites refined stock */
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__refinedCraft1783={
  recipes:RECIPES.map(r=>r[0]),rows:rows1783,
  sectionHtml:sectionHtml1783,forgeHtml:forgeHtml1783,
  captureWorld:captureWorld1783,xpCapacity:xpCapacity1783,
  extraButton:false,newSql:false};
}catch(e){}
})();

