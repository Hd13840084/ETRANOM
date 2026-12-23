/* v510-v517 delayed writes belong to the account that scheduled
   or confirmed them. Mirror syncs coalesce for 8-30s and cloud
   saves for 12s; fresh start and sign-out first drain in-flight
   writes. If the auth account changes during any of those waits,
   the delayed write/delete/sign-out must not land on the new
   account. This outermost layer records the confirming account
   before the drain wrappers run; the inner fresh-start/sign-out
   gates in index.html refuse to act for a different account.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron explicit design approval). */
if(typeof doResetSave==='function'){
  const _doResetSave517=doResetSave;
  doResetSave=async function(){
    window.__freshStartOwner517=
      (typeof currentUser!=='undefined'&&currentUser)
        ?currentUser.id:null;
    try{await _doResetSave517()}
    finally{window.__freshStartOwner517=null}
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount517=signOutAccount;
  signOutAccount=async function(){
    window.__signOutOwner517=
      (typeof currentUser!=='undefined'&&currentUser)
        ?currentUser.id:null;
    try{await _signOutAccount517()}
    finally{window.__signOutOwner517=null}
  };
}
window.__delayedWriteOwner517={
  mirrorOwner:true,cloudScheduleOwner:true,localSnapshot:true,
  bossExitOwner:true,presenceChannelOwner:true,
  groupChannelOwner:true,chatFailureOwner:true,
  freshStartOwner:true,signOutOwner:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
