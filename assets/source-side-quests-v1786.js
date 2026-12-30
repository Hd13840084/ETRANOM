/* v1786 six Burnt Forest source side quests actually reach
   their NPC panels (items/materials/drops/quests stage).
   Root before: source-chain-v830 defined six named side
   quests (Mira/stable, Liora/alch, Bram/smith, Nara/clinic,
   Ella/inn, Amon/ench — hunt 3 of a named Region 1 monster
   + deliver 3 source materials, 45-100 coins, 70-150 xp)
   and wrapped npcPanel expecting a building-id STRING:
     SOURCE_SIDE1249.find(x=>x.b===id)
   But every live caller passes the building OBJECT
   (main interact npcPanel(near.b||curB), service/quest
   returns, Ren refresh v1784), and every wrapper in between
   passes the object through checking b.id. So x.b===id was
   always false and the quest row was never inserted: none
   of the six quests could ever be accepted, tracked,
   delivered or rewarded. The only string calls were inside
   accept/turn themselves, reachable only from the buttons
   of the never-shown row — and that string refresh would
   have rendered the main panel broken (b.npc undefined).
   The rest of the chain was already sound: kill counting in
   battleVictoryHooks, readiness, material consumption and
   rewards in source-chain-v830, all six materials droppable
   in Region 1 (source-pack-v828), quest panel listing
   active side quests. Only the door was shut.
   This final module wraps npcPanel (original exactly once):
   - a string argument (accept/turn refresh) is first
     resolved to its building object from ALL_B, so the
     refresh renders the real panel;
   - after the original, the building id is normalized
     ((b&&b.id)||b), its side quest is looked up in
     SOURCE_SIDE1249 and sourceSideHtml1249(def) is inserted
     before the close row, with a duplicate guard (quest id
     already in the panel => insert nothing).
   No new hunt/material/reward logic, no new loop, no new
   HUD button, no SQL. Keeper quests, services, Ren sale
   v1784, city/settlements/interiors/regions/monsters and
   every other NPC panel are untouched. Any fault falls
   back to the previous panel untouched. */
(function(){
'use strict';
function defs1786(){
 try{if(typeof SOURCE_SIDE1249!=='undefined'&&
   Array.isArray(SOURCE_SIDE1249))return SOURCE_SIDE1249}
 catch(e){}
 return [];
}
function buildingId1786(b){
 if(typeof b==='string')return b;
 return (b&&typeof b.id==='string')?b.id:null;
}
/* pure: side-quest def for a building object or id string */
function defFor1786(b){
 const id=buildingId1786(b);
 if(!id)return null;
 return defs1786().find(x=>x&&x.b===id)||null;
}
/* pure: resolve a string building id to its ALL_B object */
function resolve1786(b){
 if(typeof b!=='string')return b;
 try{
  if(typeof ALL_B!=='undefined'&&Array.isArray(ALL_B)){
   const found=ALL_B.find(v=>v&&v.id===b);
   if(found)return found;
  }
 }catch(e){}
 return b;
}
function questHtml1786(def){
 try{
  if(typeof sourceSideHtml1249==='function')
   return sourceSideHtml1249(def)||'';
 }catch(e){}
 return '';
}
/* pure: panel html with the side-quest row inserted once,
   before the close row; unchanged when no quest/done/dup */
function panelHtml1786(html,b){
 if(typeof html!=='string')return html;
 const def=defFor1786(b);
 if(!def)return html;
 if(html.includes("acceptSourceSide1249('"+def.id+"')")||
    html.includes("turnSourceSide1249('"+def.id+"')")||
    html.includes('مأموریت '+def.npc+': '+def.name))
  return html; /* already shown by an older path */
 const row=questHtml1786(def);
 if(!row)return html; /* done quest: honest empty */
 const close='<div class="row closeRow">';
 const at=html.lastIndexOf(close);
 return at>=0?html.slice(0,at)+row+html.slice(at):html+row;
}
try{
 if(typeof npcPanel==='function'){
  const prevNpc1786=npcPanel;
  npcPanel=function(b){
   const resolved=resolve1786(b);
   const out=prevNpc1786.call(this,resolved);
   try{
    if(defFor1786(resolved)){
     const p=(typeof $==='function')?$('panel'):
      (typeof document!=='undefined'?
       document.getElementById('panel'):null);
     if(p&&typeof p.innerHTML==='string')
      p.innerHTML=panelHtml1786(p.innerHTML,resolved);
    }
   }catch(e){}
   return out;
  };
 }
}catch(e){}
try{
 if(typeof window!=='undefined')
  window.__sourceSideQuests1786={defFor:defFor1786,
   resolve:resolve1786,panelHtml:panelHtml1786,
   extraButton:false,newSql:false};
}catch(e){}
})();
