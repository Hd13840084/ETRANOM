/* v295 server-action lock, wider.
   v294 made the cloud save wait for market/house/outside RPCs, but
   the same autosave race remained for every other server action
   that adjusts coins, items or shared state: echo duel wagers,
   guild-hall contributions/upgrades, ash-home storage moves,
   world-boss strikes/claims and mail send/claim escrow. The 12s
   autosave (or pagehide/sign-out) could send the pre-action state
   over the server adjustment. Mail send/claim and the guild/home/
   world-boss action buttons also had no double-tap guard.
   Now saveCloudNow waits for those actions too (bounded, deduped
   by the v294 wrapper underneath), and the action entry points
   share per-system busy guards. No extra button; no new SQL;
   rich-city design v291 not applied (pending Eron approval). */
let serverRpcBusy295=0;
let saveWait295=null;
function trackRpc295(fn){
  return async function(...args){
    serverRpcBusy295++;
    try{return await fn(...args)}
    finally{serverRpcBusy295--}
  };
}
for(const name of ['echoRpc','guildHallRpc','ashHomeRpc','wbRpc']){
  if(typeof globalThis[name]==='function')
    globalThis[name]=trackRpc295(globalThis[name]);
}
if(typeof saveCloudNow==='function'){
  const _saveCloudNow295=saveCloudNow;
  saveCloudNow=function(opts1057){
    /* v1057 keepalive starts now (see v294): waiting behind an
       echo/guild/home/boss/mail RPC on pagehide loses the save
       with the page. */
    if(opts1057&&opts1057.keepalive)
      return _saveCloudNow295(opts1057);
    if(saveWait295)return saveWait295;
    saveWait295=(async()=>{
      for(let i=0;i<100&&serverRpcBusy295>0;i++)
        await new Promise(r=>setTimeout(r,100));
      return _saveCloudNow295(opts1057);
    })().finally(()=>{saveWait295=null});
    return saveWait295;
  };
}
const actionBusy295={};
function guardAction295(key,label,fn){
  return async function(...args){
    if(actionBusy295[key]){
      if(typeof toast==='function')
        toast('⏳ '+label+' در حال انجام است؛ کمی صبر کن.');
      return;
    }
    actionBusy295[key]=true;
    try{return await fn(...args)}
    finally{actionBusy295[key]=false}
  };
}
for(const [name,key,label] of [
  ['guildHallAct','guild','تالار انجمن'],
  ['ashHomeAct','home','خانه خاکستر'],
  ['wbStrike','wb','باس جهانی'],
  ['wbClaim','wb','باس جهانی'],
  ['sendMail','mail','نامه'],
  ['claimMail','mail','نامه']]){
  if(typeof globalThis[name]==='function')
    globalThis[name]=guardAction295(key,label,
      trackRpc295(globalThis[name]));
}
window.__serverActionLock295={
  saveWaitsForEchoGuildHomeWorldBossMail:true,
  actionDoubleTapGuard:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
