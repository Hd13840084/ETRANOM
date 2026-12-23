/* v296/v297 sync coalescing + pagehide flush (Supabase Disk IO guard).
   wearSync fired one RPC every battle round, achSync one upsert every
   battle victory, and companion/mission/deep syncs fired on every
   small change. Supabase already warned the project is running out
   of Disk IO budget, so these mirror syncs are coalesced: bursts
   collapse into one trailing call carrying the latest state, with a
   bounded max wait. On pagehide every pending mirror flushes at
   once so closing the tab cannot drop the last state. The cloud
   save itself is untouched. No extra button; no new SQL; rich-city
   design v291 not applied (pending Eron approval). */
const __syncFlushers297=[];
function coalesceSync296(fn,quietMs,maxMs){
  let timer=null,firstAt=0,pending=false,lastArgs=[];
  function fire(){
    if(timer)clearTimeout(timer);
    timer=null;pending=false;firstAt=0;
    fn(...lastArgs);
  }
  __syncFlushers297.push(()=>{if(pending)fire()});
  return function(...args){
    lastArgs=args;
    const now=Date.now();
    if(!pending){pending=true;firstAt=now}
    if(timer)clearTimeout(timer);
    const wait=Math.max(0,
      Math.min(quietMs,firstAt+maxMs-now));
    timer=setTimeout(fire,wait);
  };
}
for(const name of ['wearSync','companionSync','missionSync',
    'deepSync','achSync']){
  if(typeof globalThis[name]==='function')
    globalThis[name]=coalesceSync296(globalThis[name],8000,30000);
}
function flushCoalescedSyncs297(){
  for(const f of __syncFlushers297)f();
}
if(typeof addEventListener==='function')
  addEventListener('pagehide',flushCoalescedSyncs297);
window.__syncCoalesce296={
  wearCompanionMissionCoalesced:true,quietMs:8000,maxMs:30000,
  newSql:false,extraButton:false,richCityDesignApplied:false};
window.__syncFlush297={
  deepAchCoalesced:true,pagehideFlush:true,
  flush:flushCoalescedSyncs297,
  newSql:false,extraButton:false,richCityDesignApplied:false};
