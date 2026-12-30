/* v1780 gathered-material visibility + persistence
   (items/materials/drops/quests stage).
   Root before: gathering nodes grant five raw materials into
   S.mats (iron/wood/herb/crystal/salt) and refining consumes
   3 raw -> 1 refined into S.world1257.refined, and the cloud
   save spreads the whole state so all of it is stored. But
   (a) the bag materials list only ever showed wood/stone/iron,
   so گیاه خاکستر / بلور خام / نمک طوفان and every refined
   material were invisible in the bag, and (b) both restore
   paths (restoreHouseState in main, applyCloudCityState wrapped
   by house-integrity-v255) rebuilt S.mats with wood/stone/iron
   only, silently deleting herb/crystal/salt on every load.
   This final module wraps existing functions only:
   - restoreHouseState / applyCloudCityState: capture the three
     gathered mats from the incoming save, call the original
     exactly once, then set (never add) the sanitized values
     back, so nothing is lost and nothing is duplicated.
   - openPanel: when the bag panel is rendered (including the
     lazy-catalog re-render), insert one materials section with
     the real Persian names and counts for raw herb/crystal/salt
     and all refined materials, before the close row. Counts are
     read live from state; nothing is granted or consumed here.
   No new loop, no button, no SQL, no gradients or blur (FPS).
   Any fault falls back to the previous behaviour untouched. */
(function(){
'use strict';
const RAW=[['herb','🌿','گیاه خاکستر'],['crystal','💎','بلور خام'],
 ['salt','🧂','نمک طوفان']];
const REFINED=[['iron','⛏️','آهن پالوده'],['wood','🪵','چوب پالوده'],
 ['herb','🌿','گیاه پالوده'],['crystal','💎','بلور پالوده'],
 ['salt','🧂','نمک پالوده']];
const MARK='data-mats1780';
function qty(v){return isFinite(v)?Math.max(0,Math.min(1000000,
 Math.floor(+v)||0)):0}
function faN(n){try{return typeof fa==='function'?fa(n):String(n)}
 catch(e){return String(n)}}
/* pure: rows for a state snapshot (also the proof-render source) */
function rows1780(state){
 const mats=(state&&state.mats)||{};
 const refined=(state&&state.world1257&&state.world1257.refined)||{};
 const rows=[];
 for(const[key,icon,name]of RAW){const q=qty(mats[key]);
  if(q>0)rows.push({key,icon,name,qty:q,kind:'raw'})}
 for(const[key,icon,name]of REFINED){const q=qty(refined[key]);
  if(q>0)rows.push({key,icon,name,qty:q,kind:'refined'})}
 return rows;
}
function sectionHtml1780(state){
 const rows=rows1780(state);
 if(!rows.length)return '';
 let h='<h3 '+MARK+'="1">⛏️ مواد جمع‌آوری‌شده</h3>';
 for(const r of rows)
  h+='<div class="item">'+r.icon+' <b>'+r.name+'</b> ×'+faN(r.qty)+
   (r.kind==='raw'&&r.qty>=3?' — آماده پالایش (۳ خام ← ۱ پالوده)':'')+
   '</div>';
 h+='<div class="sub">پالایش مواد در نقشهٔ جهان است؛ هر ۳ مادهٔ خام '+
  'با ۲۰ سکه یک مادهٔ پالوده می‌شود.</div>';
 return h;
}
function captureExtra1780(src){
 const m=src&&typeof src==='object'?src.mats:null;
 if(!m||typeof m!=='object'||Array.isArray(m))return null;
 const out={};
 for(const[key]of RAW)out[key]=qty(m[key]);
 return out;
}
function mergeExtra1780(extra){
 if(!extra)return;
 try{
  if(typeof S==='undefined'||!S)return;
  if(!S.mats||typeof S.mats!=='object'||Array.isArray(S.mats))
   S.mats={wood:0,stone:0,iron:0};
  for(const[key]of RAW)S.mats[key]=extra[key]; /* set, never add */
 }catch(e){}
}
try{
 if(typeof restoreHouseState==='function'){
  const prevRestore1780=restoreHouseState;
  restoreHouseState=function(o){
   const extra=captureExtra1780(o);
   const out=prevRestore1780.apply(this,arguments);
   mergeExtra1780(extra);
   return out;
  };
 }
}catch(e){}
try{
 if(typeof applyCloudCityState==='function'){
  const prevApply1780=applyCloudCityState;
  applyCloudCityState=function(city){
   const extra=captureExtra1780(city);
   const out=prevApply1780.apply(this,arguments);
   mergeExtra1780(extra);
   return out;
  };
 }
}catch(e){}
try{
 if(typeof openPanel==='function'){
  const prevOpen1780=openPanel;
  openPanel=function(html,kind){
   try{
    if(kind==='bag'&&typeof html==='string'&&
       html.indexOf(MARK)<0&&typeof S!=='undefined'){
     const sec=sectionHtml1780(S);
     if(sec){
      const close='<div class="row closeRow">';
      const at=html.lastIndexOf(close);
      html=at>=0?html.slice(0,at)+sec+html.slice(at):html+sec;
     }
    }
   }catch(e){}
   return prevOpen1780.call(this,html,kind);
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')window.__materialVisibility1780={
  rawMats:RAW.map(r=>r[0]),refinedMats:REFINED.map(r=>r[0]),
  rows:rows1780,sectionHtml:sectionHtml1780,
  captureExtra:captureExtra1780,extraButton:false,newSql:false};
}catch(e){}
})();
