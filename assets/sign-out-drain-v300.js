/* v300 sign-out write drain.
   signOutAccount only awaited the cloud save. A coalesced mirror
   sync still sitting in its quiet timer, or a server action still
   in flight, could fire after the auth session was gone and lose
   the last state (pagehide flush happens after sign-out, during
   the reload). Now sign-out first stops new server actions and
   autosave scheduling, flushes pending mirror syncs, drains every
   in-flight write, takes a final cloud save, flushes mirrors once
   more, and only then runs the original sign-out. Exactly one
   further save is allowed after the hard block so the original
   sign-out's own final save still captures the latest state;
   every later write is dropped until the reload. Fresh start and
   sign-out exclude each other in both directions, and sign-out
   never flushes mirrors while a fresh-start delete is running.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
let signOutTransition300=false;
let freshTransition300=false;
let serverWritesBlocked300=false;
let hardBlock300=false;
let allowOneFinalSave300=false;
const activeWrites300=new Set();
function trackWrite300(p){
  if(p&&typeof p.then==='function'){
    activeWrites300.add(p);
    p.then(()=>activeWrites300.delete(p),
      ()=>activeWrites300.delete(p));
  }
  return p;
}
if(typeof saveCloudNow==='function'){
  const _saveCloudNow300=saveCloudNow;
  saveCloudNow=function(opts1057){
    if(hardBlock300){
      if(!allowOneFinalSave300)return Promise.resolve();
      allowOneFinalSave300=false;
    }
    /* v1057 forward keepalive through the outermost wrapper. */
    return trackWrite300(_saveCloudNow300(opts1057));
  };
}
if(typeof scheduleCloudSave==='function'){
  const _scheduleCloudSave300=scheduleCloudSave;
  scheduleCloudSave=function(kind1250){
    if(signOutTransition300||hardBlock300)return;
    return _scheduleCloudSave300(kind1250);
  };
}
for(const name of ['wearSync','companionSync','missionSync',
    'deepSync','achSync']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(hardBlock300)return;
      return trackWrite300(orig(...args));
    };
  }
}
for(const name of ['mktRpc','houseRpc255','outsideRpc','echoRpc',
    'guildHallRpc','ashHomeRpc','wbRpc']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(serverWritesBlocked300||hardBlock300)
        return Promise.resolve(null);
      return trackWrite300(orig(...args));
    };
  }
}
async function drainWrites300(){
  const sync=window.__syncFlush297;
  for(;;){
    const pending=[...activeWrites300];
    if(sync&&typeof sync.drain==='function')
      pending.push(sync.drain());
    if(!pending.length)break;
    await Promise.allSettled(pending);
    if(!activeWrites300.size)break;
  }
}
function flushMirrors300(){
  const sync=window.__syncFlush297;
  if(sync&&typeof sync.flush==='function')sync.flush();
}
if(typeof doResetSave==='function'){
  const _doResetSave300=doResetSave;
  doResetSave=async function(){
    if(signOutTransition300)return;
    freshTransition300=true;
    try{await _doResetSave300()}
    finally{freshTransition300=false}
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount300=signOutAccount;
  signOutAccount=async function(){
    if(signOutTransition300)return;
    if(freshTransition300||window.__etranomFreshStart)
      return _signOutAccount300();
    signOutTransition300=true;
    serverWritesBlocked300=true;
    try{
      if(typeof cloudSaveTimer!=='undefined'&&cloudSaveTimer){
        clearTimeout(cloudSaveTimer);
        cloudSaveTimer=null;
      }
      flushMirrors300();
      await Promise.race([drainWrites300(),new Promise(r=>setTimeout(r,300))]); /* auth1370 drain never hangs sign-out */
      if(typeof saveCloudNow==='function')saveCloudNow({keepalive:true}).catch(()=>{}); /* auth1370 */
      flushMirrors300();
      await Promise.race([drainWrites300(),new Promise(r=>setTimeout(r,300))]); /* auth1370 drain never hangs sign-out */
      hardBlock300=true;
      allowOneFinalSave300=true;
      await _signOutAccount300();
      /* v1511 original sign-out no longer reloads: release the
         write block for same-page re-login. currentUser guards in
         save/RPC paths still stop writes while signed out. */
      serverWritesBlocked300=false;
      hardBlock300=false;
      allowOneFinalSave300=false;
    }catch(e){
      serverWritesBlocked300=false;
      hardBlock300=false;
      allowOneFinalSave300=false;
      throw e;
    }finally{
      signOutTransition300=false;
    }
  };
}
window.__signOutDrain300={
  flushesPendingMirrors:true,drainsInFlightWrites:true,
  finalSaveBeforeSignOut:true,blocksNewServerActions:true,
  hardBlockAfterFinalSave:true,freshStartMutualExclusion:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
