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
const __syncCancellers297=[];
const __syncActive297=new Set();
function coalesceSync296(fn,quietMs,maxMs){
  let timer=null,firstAt=0,pending=false,lastArgs=[],owner510=null; /* v510 delayed mirror belongs to scheduling account */
  function fire(){
    if(timer)clearTimeout(timer);
    const owner=owner510;
    timer=null;pending=false;firstAt=0;owner510=null;
    if(owner&&!(typeof accountCurrent502==='function'&&accountCurrent502(owner)))return; /* v510 stale delayed mirror dropped, never writes new account */
    const r=fn(...lastArgs);
    if(r&&typeof r.then==='function'){
      __syncActive297.add(r);
      r.then(()=>__syncActive297.delete(r),
        ()=>__syncActive297.delete(r));
    }
    return r;
  }
  __syncFlushers297.push(()=>{if(pending)fire()});
  __syncCancellers297.push(()=>{
    if(timer)clearTimeout(timer);
    timer=null;pending=false;firstAt=0;owner510=null;
  });
  return function(...args){
    lastArgs=args;
    const now=Date.now(),owner=typeof accountId502==='function'?accountId502():null;
    if(!pending||owner510!==owner){pending=true;firstAt=now;owner510=owner} /* v510 new account gets its own quiet window */
    if(timer)clearTimeout(timer);
    const wait=Math.max(0,
      Math.min(quietMs,firstAt+maxMs-now));
    timer=setTimeout(fire,wait);
  };
}
for(const name of ['wearSync','companionSync','missionSync',
    'deepSync','achSync']){
  if(typeof globalThis[name]==='function')
    globalThis[name]=coalesceSync296(globalThis[name],20000,60000); /* v1250 Disk IO mirror quiet/max */
}
function flushCoalescedSyncs297(){
  for(const f of __syncFlushers297)f();
}
function cancelCoalescedSyncs297(){
  for(const f of __syncCancellers297)f();
}
async function drainCoalescedSyncs297(){
  while(__syncActive297.size)
    await Promise.allSettled([...__syncActive297]);
}
if(typeof addEventListener==='function')
  addEventListener('pagehide',flushCoalescedSyncs297);
window.__syncCoalesce296={
  wearCompanionMissionCoalesced:true,quietMs:20000,maxMs:60000,
  newSql:false,extraButton:false,richCityDesignApplied:false};
window.__syncFlush297={
  deepAchCoalesced:true,pagehideFlush:true,
  flush:flushCoalescedSyncs297,
  cancel:cancelCoalescedSyncs297,
  drain:drainCoalescedSyncs297,
  newSql:false,extraButton:false,richCityDesignApplied:false};
