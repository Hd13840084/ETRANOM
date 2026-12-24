/* v298 serialized cloud-save queue.
   The base saveCloudNow returned immediately while cloudSaving was
   true, so a caller awaiting a flush before a market/house RPC could
   proceed before the in-flight save landed, and state changed during
   that save was never queued for a trailing save. The v294/v295
   wrappers dedupe only while waiting for a server action; once the
   save RPC itself is running, a second request was dropped.
   Now requests serialize: one save runs, any number of requests
   during it collapse into exactly one trailing save carrying the
   latest state, and every caller's promise resolves only after its
   state has been carried. A manual save also clears the pending
   12s autosave timer so it cannot fire a duplicate right after.
   No extra button; no new SQL; rich-city design v291 not applied
   (pending Eron approval). */
if(typeof saveCloudNow==='function'){
  const _saveCloudNow298=saveCloudNow;
  let saveRunning298=null;
  let trailing298=null;
  saveCloudNow=function(opts1057){
    if(typeof cloudSaveTimer!=='undefined'&&cloudSaveTimer){
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer=null;
    }
    /* v1057 a keepalive save queued behind the running save dies
       with the page, and the running fetch itself is not
       keepalive. Start the latest snapshot immediately in
       parallel; the base save tracks both flights and the
       expected-revision guard keeps the older one from winning. */
    if(opts1057&&opts1057.keepalive)
      return _saveCloudNow298(opts1057);
    if(!saveRunning298){
      saveRunning298=(async()=>{
        try{await _saveCloudNow298(opts1057)}
        finally{
          saveRunning298=null;
          if(trailing298){
            const t=trailing298;trailing298=null;
            saveCloudNow(t.opts1057).then(t.resolve,t.reject);
          }
        }
      })();
      return saveRunning298;
    }
    if(!trailing298){
      trailing298={opts1057};
      trailing298.promise=new Promise((resolve,reject)=>{
        trailing298.resolve=resolve;trailing298.reject=reject;
      });
    }
    return trailing298.promise;
  };
}
window.__cloudSaveQueue298={
  serialized:true,trailingSaveCoalesced:true,
  manualSaveClearsAutosaveTimer:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
