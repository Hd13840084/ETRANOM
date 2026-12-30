/* v1787 Ancient Tower material drop is a real crafting
   material again (items/materials/drops/quests stage).
   Root before: SOURCE_TOWER_MATS1249 in source-chain-v830
   listed the encounter material of tower floors 6, 7 and 8
   as 'slagfang', but no such material exists: the 42 source
   materials (SOURCE_MAT_NAMES828, materials.json) and every
   recipe ingredient use 'slagfang_tooth' (روح‌شکن). So the
   30% encounter drop on those floors granted a junk id:
   the toast printed the raw English 'slagfang', the bag
   showed it as a nameless ماده, no recipe could ever spend
   it, and in sp0 restore it occupied one of the 42 material
   slots, so a full bag could silently lose a real material
   on load. Every other grant site (area drops, dungeons,
   ruins, side/main quests) already uses real ids.
   This final module, loaded last, wraps existing state only:
   - the tower table rows are corrected in place
     ('slagfang' -> 'slagfang_tooth'), so future floor 6-8
     drops are روح‌شکن with its Persian name and craft use;
   - restoreExtraState is wrapped (original exactly once):
     junk 'slagfang' already in a save is converted into
     slagfang_tooth up to the 999999 cap (any remainder over
     the cap stays, nothing is silently destroyed), and any
     real material the 42-slot restore dropped because the
     junk held a slot is set back from the incoming save
     (set from the save being applied, never added);
   - the same conversion runs once at load for a hero who is
     already in game when this module arrives.
   No new drop chance, reward, loop, button or SQL. Tower
   floors, recipes, prices and every other material are
   untouched. Any fault falls back to previous behaviour. */
(function(){
'use strict';
const JUNK1787='slagfang',REAL1787='slagfang_tooth',CAP1787=999999;
function qty1787(v){
 return isFinite(v)?Math.max(0,Math.min(CAP1787,
  Math.floor(+v)||0)):0;
}
function knownIds1787(){
 try{
  if(typeof SOURCE_MAT_NAMES828!=='undefined'&&
     SOURCE_MAT_NAMES828&&typeof SOURCE_MAT_NAMES828==='object')
   return Object.keys(SOURCE_MAT_NAMES828);
 }catch(e){}
 return [];
}
/* pure: corrected copy of one tower-material row */
function fixRow1787(row){
 if(!Array.isArray(row))return row;
 return row.map(id=>id===JUNK1787?REAL1787:id);
}
/* correct the live tower table in place; returns rows fixed */
function fixTable1787(table){
 let fixed=0;
 if(!Array.isArray(table))return 0;
 for(const row of table){
  if(!Array.isArray(row))continue;
  for(let i=0;i<row.length;i++)
   if(row[i]===JUNK1787){row[i]=REAL1787;fixed++}
 }
 return fixed;
}
/* pure: convert junk stock in a mats object (mutates it).
   Returns {converted,left}; over-cap remainder stays as junk
   so nothing is destroyed, and a second run converts 0. */
function convert1787(mats){
 const out={converted:0,left:0};
 if(!mats||typeof mats!=='object'||Array.isArray(mats))
  return out;
 const junk=qty1787(mats[JUNK1787]);
 if(!junk){delete mats[JUNK1787];return out}
 const room=Math.max(0,CAP1787-qty1787(mats[REAL1787]));
 out.converted=Math.min(junk,room);
 out.left=junk-out.converted;
 if(out.converted)
  mats[REAL1787]=qty1787(mats[REAL1787])+out.converted;
 if(out.left)mats[JUNK1787]=out.left;
 else delete mats[JUNK1787];
 return out;
}
/* capture incoming source mats before the original restore,
   so a real material evicted by the junk slot can be set
   back from this same save afterwards */
function capture1787(src){
 const p=src&&typeof src==='object'?src.sourcePack:null;
 const m=p&&typeof p==='object'&&!Array.isArray(p)?p.mats:null;
 if(!m||typeof m!=='object'||Array.isArray(m))return null;
 const out={};
 for(const id of knownIds1787())
  if(qty1787(m[id])>0)out[id]=qty1787(m[id]);
 if(qty1787(m[JUNK1787])>0)out[JUNK1787]=qty1787(m[JUNK1787]);
 return Object.keys(out).length?out:null;
}
function applyCapture1787(cap){
 if(!cap)return;
 try{
  if(typeof S==='undefined'||!S)return;
  if(!S.sourcePack||typeof S.sourcePack!=='object'||
     Array.isArray(S.sourcePack))return;
  if(!S.sourcePack.mats||typeof S.sourcePack.mats!=='object'||
     Array.isArray(S.sourcePack.mats))S.sourcePack.mats={};
  const mats=S.sourcePack.mats;
  /* set back real mats the 42-slot restore dropped; values
     come from the save being applied, never added on top */
  for(const id of Object.keys(cap)){
   if(id===JUNK1787)continue;
   if(!(qty1787(mats[id])>0))mats[id]=cap[id];
  }
  /* junk that survived restore, plus junk the restore may
     have dropped at the slot cap, becomes the real material */
  const junkHere=qty1787(mats[JUNK1787]);
  const junkTotal=Math.max(junkHere,qty1787(cap[JUNK1787]));
  if(junkTotal>0){
   mats[JUNK1787]=junkTotal;
   convert1787(mats);
  }
 }catch(e){}
}
let tableFixed1787=0;
try{
 if(typeof SOURCE_TOWER_MATS1249!=='undefined')
  tableFixed1787=fixTable1787(SOURCE_TOWER_MATS1249);
}catch(e){}
try{
 if(typeof restoreExtraState==='function'){
  const prevRestore1787=restoreExtraState;
  restoreExtraState=function(o){
   const cap=capture1787(o);
   const out=prevRestore1787.apply(this,arguments);
   applyCapture1787(cap);
   return out;
  };
 }
}catch(e){}
try{ /* hero already in game when this module arrives */
 if(typeof S!=='undefined'&&S&&S.sourcePack&&
    S.sourcePack.mats)convert1787(S.sourcePack.mats);
}catch(e){}
try{
 if(typeof window!=='undefined')
  window.__towerMaterial1787={junk:JUNK1787,real:REAL1787,
   cap:CAP1787,tableFixed:tableFixed1787,
   fixRow:fixRow1787,fixTable:fixTable1787,
   convert:convert1787,capture:capture1787,
   extraButton:false,newSql:false};
}catch(e){}
})();
