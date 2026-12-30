/* v1781 refine panel Persian names + usable buttons
   (items/materials/drops/quests stage).
   Root before: the world-map refine section (danger-separate
   v1161 showWorldMap wrapper) printed the raw English material
   ids (iron/wood/herb/crystal/salt) as the row labels, so the
   player saw code names instead of سنگ آهن / چوب سوخته /
   گیاه خاکستر / بلور خام / نمک طوفان, never saw which refined
   material each row makes, and every refine button looked
   clickable even with fewer than 3 raw or fewer than 20 coins
   (the click only produced a generic toast).
   This final module wraps showWorldMap only: it calls the
   original exactly once, then rewrites just the five refine
   rows in the rendered panel with the real Persian raw name,
   icon and refined name, live counts, and a disabled button
   with the exact missing amount when refining is impossible.
   refine1257 itself, its 3->1 cost and 20-coin price, saving
   and every other panel section are untouched.
   No new loop, no new button, no SQL, no gradients or blur.
   Any fault falls back to the previous panel untouched. */
(function(){
'use strict';
const MATS=[
 ['iron','🪨','سنگ آهن','آهن پالوده'],
 ['wood','🪵','چوب سوخته','چوب پالوده'],
 ['herb','🌿','گیاه خاکستر','گیاه پالوده'],
 ['crystal','💎','بلور خام','بلور پالوده'],
 ['salt','🧂','نمک طوفان','نمک پالوده']];
const MARK='data-refine1781';
function qty(v){return isFinite(v)?Math.max(0,Math.min(1000000,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
/* pure: one row's status for a state snapshot */
function status1781(state,key){
 const mats=(state&&state.mats)||{};
 const refined=(state&&state.world1257&&
  state.world1257.refined)||{};
 const raw=qty(mats[key]),ref=qty(refined[key]);
 const coins=qty(state&&state.coins);
 const can=raw>=3&&coins>=20;
 const why=can?'':(raw<3?
  'برای پالایش '+faN(3-raw)+' مادهٔ خام دیگر لازم است':
  'برای پالایش '+faN(20-coins)+' سکهٔ دیگر لازم است');
 return{key,raw,refined:ref,coins,can,why};
}
function rowHtml1781(state,mat){
 const[key,icon,rawName,refName]=mat;
 const st=status1781(state,key);
 return '<div class="item" '+MARK+'="'+key+'">'+icon+' <b>'+
  rawName+'</b>: خام '+faN(st.raw)+' ← '+refName+' '+
  faN(st.refined)+' <button class="btn"'+
  (st.can?'':' disabled style="opacity:.45"')+
  ' onclick="refine1257(\''+key+'\')">پالایش ۳→۱ (۲۰ سکه)'+
  '</button>'+(st.can?'':' <span class="sub">'+st.why+
  '</span>')+'</div>';
}
/* pure: rewrite only the five raw-id refine rows in panel html */
function refineHtml1781(html,state){
 if(typeof html!=='string'||html.indexOf(MARK)>=0)return html;
 let out=html;
 for(const mat of MATS){
  const key=mat[0];
  const re=new RegExp('<div class="item">'+key+
   ":[\\s\\S]*?onclick=\"refine1257\\('"+key+
   "'\\)\"[\\s\\S]*?</button></div>");
  if(re.test(out))out=out.replace(re,rowHtml1781(state,mat));
 }
 return out;
}
try{
 if(typeof showWorldMap==='function'){
  const prevShow1781=showWorldMap;
  showWorldMap=function(){
   const out=prevShow1781.apply(this,arguments);
   try{
    const p=(typeof $==='function')?$('panel'):
     (typeof document!=='undefined'?
      document.getElementById('panel'):null);
    if(p&&typeof p.innerHTML==='string'&&
       typeof S!=='undefined')
     p.innerHTML=refineHtml1781(p.innerHTML,S);
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__refinePanel1781={
  mats:MATS.map(m=>m[0]),status:status1781,
  rowHtml:rowHtml1781,refineHtml:refineHtml1781,
  extraButton:false,newSql:false};
}catch(e){}
})();
