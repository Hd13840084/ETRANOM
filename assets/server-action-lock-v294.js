/* v294 server-action lock for market/house proof.
   v292/v293 flush the cloud save before a market or house RPC and
   guard a second market/claim click, but two races remained:
   1) The 12s autosave timer (and pagehide/sign-out) could fire while
      a market/house RPC was adjusting coins, items or materials on
      the server, sending the pre-trade state over the trade.
   2) Choose-plan / deliver-materials / build-stage had no busy
      guard, so a double tap ran two flush+RPC sequences together.
   Now saveCloudNow waits for any running market/house/outside RPC
   and then saves the fresh post-action state, and the three house
   actions share one busy guard. No extra button; no new SQL;
   rich-city design v291 not applied (pending Eron approval). */
let serverRpcBusy294=0;
let houseActionBusy294=false;
let saveWait294=null;
function serverActionBusy294(){
  return serverRpcBusy294>0||(window.__mktPending1525>0)|| /* v1525 optimistic market queue */
    (typeof mktBusy!=='undefined'&&!!mktBusy);
}
if(typeof houseRpc255==='function'){
  const _houseRpc294=houseRpc255;
  houseRpc255=async function(fn,args){
    serverRpcBusy294++;
    try{return await _houseRpc294(fn,args)}
    finally{serverRpcBusy294--}
  };
}
if(typeof outsideRpc==='function'){
  const _outsideRpc294=outsideRpc;
  outsideRpc=async function(fn,args){
    serverRpcBusy294++;
    try{return await _outsideRpc294(fn,args)}
    finally{serverRpcBusy294--}
  };
}
if(typeof saveCloudNow==='function'){
  const _saveCloudNow294=saveCloudNow;
  saveCloudNow=function(opts1057){
    /* v1057 pagehide/hidden keepalive cannot wait out a running
       RPC: the page may be gone before the wait ends. Start the
       latest snapshot now; the expected-revision guard in the
       base save prevents overwriting a server adjustment that
       lands first. Normal saves still wait for fresh state. */
    if(opts1057&&opts1057.keepalive)
      return _saveCloudNow294(opts1057);
    if(saveWait294)return saveWait294;
    saveWait294=(async()=>{
      /* Wait out a running trade/build instead of racing it; the
         save then carries the fresh coins/items/materials and the
         revision the RPC returned. Bounded so a stuck RPC cannot
         block saving forever. */
      for(let i=0;i<300&&serverActionBusy294();i++)
        await new Promise(r=>setTimeout(r,100));
      return _saveCloudNow294(opts1057);
    })().finally(()=>{saveWait294=null});
    return saveWait294;
  };
}
function guardHouseAction294(fn){
  return async function(...args){
    if(houseActionBusy294){
      if(typeof toast==='function')
        toast('⏳ ساخت خانه در حال انجام است؛ کمی صبر کن.');
      return;
    }
    houseActionBusy294=true;
    try{return await fn(...args)}
    finally{houseActionBusy294=false}
  };
}
if(typeof chooseHouseType253==='function'){
  chooseHouseType253=guardHouseAction294(chooseHouseType253);
  chooseHouseType=chooseHouseType253;
}
if(typeof deliverHouseMats253==='function')
  deliverHouseMats253=guardHouseAction294(deliverHouseMats253);
if(typeof buildHouseStage253==='function'){
  buildHouseStage253=guardHouseAction294(buildHouseStage253);
  if(typeof buildHouseStage!=='undefined')
    buildHouseStage=buildHouseStage253;
}
window.__serverActionLock294={
  saveWaitsForServerAction:true,houseDoubleTapGuard:true,
  newSql:false,extraButton:false,richCityDesignApplied:false};
