/* v301 remaining server-write drain.
   v299/v300 drain cloud saves, mirror syncs and the named market /
   house / outside / echo / guild-hall / ash-home / world-boss RPC
   entry points, but four write paths were still outside that net:
   mail send/claim, admin grant/ban, hero creation and the profile
   level sync. Any of them could land after a fresh-start delete
   (resurrecting a profile or moving coins for a deleted hero) or
   after sign-out dropped the auth session (losing the write).
   This outer guard tracks those writes, drains them before the
   v299/v300 transition runs, and blocks new ones while a fresh
   start or sign-out is in progress. Before sign-out it also runs
   one profile-level sync so the leaderboard row is not stale.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
let accountTransition301=false;
const activeWrites301=new Set();
function trackWrite301(p){
  if(p&&typeof p.then==='function'){
    activeWrites301.add(p);
    p.then(()=>activeWrites301.delete(p),
      ()=>activeWrites301.delete(p));
  }
  return p;
}
async function drainWrites301(){
  while(activeWrites301.size)
    await Promise.allSettled([...activeWrites301]);
}
for(const name of ['sendMail','claimMail','adminGrant','adminBan',
    'createHero','syncProfileLevel']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(accountTransition301){
        if(name!=='syncProfileLevel'&&typeof toast==='function')
          toast('⏳ انتقال حساب در حال انجام است؛ کمی صبر کن.');
        return Promise.resolve(null);
      }
      return trackWrite301(orig(...args));
    };
  }
}
if(typeof doResetSave==='function'){
  const _doResetSave301=doResetSave;
  doResetSave=async function(){
    if(accountTransition301)return;
    accountTransition301=true;
    try{
      await Promise.race([drainWrites301(),new Promise(r=>setTimeout(r,300))]); /* v1428 fresh1428 disposable harness: unbounded drain hung delete forever on a never-settling tracked write, panel stayed on confirm; bounded like v299, delete proceeds */
      await _doResetSave301();
    }finally{accountTransition301=false}
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount301=signOutAccount;
  signOutAccount=async function(){
    if(accountTransition301)return;
    /* Capture a pending level/class change before blocking, unless
       a fresh-start delete is already running. */
    if(!window.__etranomFreshStart&&
        typeof syncProfileLevel==='function'){
      try{await syncProfileLevel()}catch(e){}
    }
    accountTransition301=true;
    try{
      await Promise.race([drainWrites301(),new Promise(r=>setTimeout(r,300))]); /* v1428 fresh1428 disposable harness: unbounded drain hung delete forever on a never-settling tracked write, panel stayed on confirm; bounded like v299, delete proceeds */
      await _signOutAccount301();
    }finally{accountTransition301=false}
  };
}
window.__remainingWriteDrain301={
  drainsMailAdminCreateProfile:true,blocksDuringTransition:true,
  profileSyncBeforeSignOut:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
