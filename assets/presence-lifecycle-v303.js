/* v303 presence lifecycle.
   startPresence created a fresh 30s heartbeat interval on every
   login/re-entry and never cleared the old one, and the removed
   presence channel stayed referenced after sign-out / fresh start,
   so chat, group broadcasts and presence tracking could still fire
   on a dead channel (or announce a deleted hero) until reload.
   This outer guard coalesces concurrent starts, owns exactly one
   heartbeat, blocks realtime sends while presence is stopped, and
   drops a stale channel if the account changed mid-start. A failed
   fresh start (the inner call returns instead of reloading)
   re-enables presence with a fresh heartbeat.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
let presenceActive303=false;window.__presenceActive1040=false;
let presenceGeneration303=0;
let presenceStarting303=null;
let presenceHeartbeat303=null;
function clearHeartbeat303(){
  if(presenceHeartbeat303!==null){
    clearInterval(presenceHeartbeat303);
    presenceHeartbeat303=null;
  }
}
function stopPresence303(){
  presenceActive303=false;window.__presenceActive1040=false;
  presenceGeneration303++;
  clearHeartbeat303();
}
for(const name of ['trackPresence','sendChat','grpSend']){
  if(typeof globalThis[name]==='function'){
    const orig=globalThis[name];
    globalThis[name]=function(...args){
      if(!presenceActive303){
        if(name==='sendChat'&&typeof toast==='function')
          toast('اتصال آنلاین برقرار نیست.');
        return Promise.resolve(null);
      }
      return orig(...args);
    };
  }
}
if(typeof startPresence==='function'){
  const _startPresence303=startPresence;
  startPresence=function(){
    if(presenceStarting303)return presenceStarting303;
    const gen=++presenceGeneration303;
    const userId=(typeof currentUser!=='undefined'&&currentUser)
      ?currentUser.id:null;
    presenceActive303=true;window.__presenceActive1040=true;
    clearHeartbeat303();
    const realSetInterval=globalThis.setInterval;
    globalThis.setInterval=function(fn,ms,...rest){
      const id=realSetInterval(fn,ms,...rest);
      if(ms===30000&&presenceHeartbeat303===null)
        presenceHeartbeat303=id;
      return id;
    };
    presenceStarting303=(async()=>{
      try{
        await _startPresence303();
      }finally{
        globalThis.setInterval=realSetInterval;
        presenceStarting303=null;
      }
      const stale=gen!==presenceGeneration303||
        !userId||typeof currentUser==='undefined'||!currentUser||
        currentUser.id!==userId;
      if(stale){
        stopPresence303();
        try{
          if(typeof presenceChannel!=='undefined'&&presenceChannel&&
              typeof supabase!=='undefined'&&supabase)
            await supabase.removeChannel(presenceChannel).catch(()=>{});
        }catch(e){}
        try{presenceChannel=null}catch(e){}
        try{
          if(typeof remotePlayers!=='undefined'&&remotePlayers)
            remotePlayers.clear();
        }catch(e){}
      }
    })();
    return presenceStarting303;
  };
}
if(typeof doResetSave==='function'){
  const _doResetSave303=doResetSave;
  doResetSave=async function(){
    stopPresence303();
    await _doResetSave303();
    /* Success reloads the page; returning with the fresh-start
       flag cleared means the delete definitively failed and the
       hero/channel are still alive, so restore presence. An
       unknown outcome (v1077) keeps the flag and presence off. */
    if(!window.__etranomFreshStart&&
        typeof currentUser!=='undefined'&&currentUser&&
        typeof presenceChannel!=='undefined'&&presenceChannel){
      presenceActive303=true;window.__presenceActive1040=true;
      clearHeartbeat303();
      presenceHeartbeat303=setInterval(
        ()=>trackPresence(false),30000);
    }
  };
}
if(typeof signOutAccount==='function'){
  const _signOutAccount303=signOutAccount;
  signOutAccount=async function(){
    stopPresence303();
    try{
      await _signOutAccount303();
    }finally{
      try{presenceChannel=null}catch(e){}
      try{
        if(typeof remotePlayers!=='undefined'&&remotePlayers)
          remotePlayers.clear();
      }catch(e){}
    }
  };
}
window.__presenceLifecycle303={
  singleHeartbeat:true,coalescedStart:true,
  blocksRealtimeWhenStopped:true,staleChannelDropped:true,
  failedFreshStartRestores:true,
  unknownFreshStartPresenceStopped1077:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
