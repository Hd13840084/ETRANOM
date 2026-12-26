/* v299 fresh-start write drain.
   doResetSave set __etranomFreshStart and deleted immediately, but a
   cloud save or mirror sync already in flight had passed its guard
   before the flag was set: it could land after the fresh-start RPC
   and resurrect the deleted save/rows. A coalesced mirror sync
   still sitting in its quiet timer could also fire during the
   delete. Now fresh start first blocks every new write (cloud save,
   autosave scheduling and the five mirror syncs), cancels pending
   coalesced syncs, waits for in-flight writes to settle, and only
   then runs the original delete. If the delete fails the block is
   lifted so play can continue; if it succeeds the block stays until
   the reload. Sign-out and fresh start also exclude each other.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
let writesBlocked299=false;
let accountTransition299=false;
const activeWrites299=new Set();
function trackWrite299(p){
  if(p&&typeof p.then==='function'){
    activeWrites299.add(p);
    p.then(()=>activeWrites299.delete(p),
      ()=>activeWrites299.delete(p));
  }
  return p;
}
if(typeof saveCloudNow==='function'){
  const _saveCloudNow299=saveCloudNow;
  saveCloudNow=function(opts1057){
    if(writesBlocked299)return Promise.resolve();
    /* v1057 forward keepalive: dropping opts here silently
       turned the pagehide save into an ordinary fetch. */
    return trackWrite299(_saveCloudNow299(opts1057));
  };
}
if(typeof scheduleCloudSave==='function'){
  const _scheduleCloudSave299=scheduleCloudSave;
  scheduleCloudSave=function(kind1250){
    if(writesBlocked299)return;
    return _scheduleCloudSave299(kind1250);
  };
}
for(const name of ['wearSync','companionSync','missionSync',
    'deepSync','achSync']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(writesBlocked299)return;
      return trackWrite299(orig(...args));
    };
  }
}
/* Server actions that write rows (market, house, outside plot, echo
   duel, guild halls, ash home, world boss) get the same treatment:
   no new action starts during the delete, and one already running
   is drained before it. */
for(const name of ['mktRpc','houseRpc255','outsideRpc','echoRpc',
    'guildHallRpc','ashHomeRpc','wbRpc']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(writesBlocked299)return Promise.resolve(null);
      return trackWrite299(orig(...args));
    };
  }
}
async function drainWrites299(){
  const sync=window.__syncFlush297;
  if(sync&&typeof sync.cancel==='function')sync.cancel();
  for(;;){
    const pending=[...activeWrites299];
    if(sync&&typeof sync.drain==='function')
      pending.push(sync.drain());
    if(!pending.length)break;
    await Promise.allSettled(pending);
    if(!activeWrites299.size)break;
  }
}
if(typeof doResetSave==='function'){
  const _doResetSave299=doResetSave;
  doResetSave=async function(){
    if(accountTransition299)return;
    accountTransition299=true;
    writesBlocked299=true;
    try{
      if(typeof cloudSaveTimer!=='undefined'&&cloudSaveTimer){
        clearTimeout(cloudSaveTimer);
        cloudSaveTimer=null;
      }
      await Promise.race([drainWrites299(),new Promise(r=>setTimeout(r,300))]); /* auth1370 drain never hangs fresh */
      await _doResetSave299();
    }finally{
      accountTransition299=false;
      /* On success __etranomFreshStart stays true until reload, so
         keep writes blocked; on failure the original cleared it. */
      if(!window.__etranomFreshStart)writesBlocked299=false;
    }
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount299=signOutAccount;
  signOutAccount=async function(){
    if(accountTransition299)return;
    accountTransition299=true;
    try{await _signOutAccount299()}
    finally{accountTransition299=false}
  };
}
window.__freshStartDrain299={
  blocksNewWrites:true,cancelsPendingSyncs:true,
  drainsInFlightWrites:true,unblocksOnDeleteFailure:true,
  signOutMutualExclusion:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
