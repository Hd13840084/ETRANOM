/* v292 market/house disposable-proof integrity.
   Two real faults blocked a trustworthy two-account proof:
   1) loadOutsidePlots copied the server row's default house_type=1 over
      a freshly claimed empty plot (local type 0), so a claimed plot
      silently became a finished wooden cabin and the carpenter/5-stage
      flow was skipped on reload or a fresh device.
   2) Market RPCs adjust the cloud save on the server, but the client
      never flushed a pending autosave first (the house flow already
      does), so freshly earned coins/items could be rejected as missing
      or overwritten by the older server state.
   Claim also flushes before the RPC and immediately after the coin
   deduction, so the paid empty plot is the state that survives reload.
   No extra button; no new SQL. */
async function proofFlush292(){
  if(typeof houseFlush255==='function'){await houseFlush255();return}
  if(typeof saveCloudNow==='function'){
    clearTimeout(cloudSaveTimer);
    for(let i=0;i<50&&cloudSaving;i++)
      await new Promise(r=>setTimeout(r,100));
    await saveCloudNow();
  }
}
const _loadOutsidePlots292=loadOutsidePlots;
loadOutsidePlots=async function(){
  const uid502=accountId502();
  const before=S.plot?{...S.plot}:null;
  const build=S.houseBuild?{...S.houseBuild}:null;
  await _loadOutsidePlots292();
  if(!accountCurrent502(uid502))return; /* v508 stale plot repair dropped */
  const mine=outsidePlots.find(v=>v.mine);
  if(!mine||!S.plot)return;
  const samePlot=before&&before.district===mine.district&&
    before.plot===mine.plot;
  const buildHere=build&&build.district===mine.district&&
    build.plot===mine.plot;
  if(samePlot&&before.type===0&&(!buildHere||!build.complete||!build.type)){
    /* Empty claimed plot: server default 1 is not a finished cabin. */
    S.plot={district:mine.district,plot:mine.plot,type:0};
    if(!buildHere||!build.type)
      S.houseBuild={district:mine.district,plot:mine.plot,type:0,
        stage:5,delivered:{},complete:true};
  }else if(buildHere&&!build.complete&&samePlot){
    /* Upgrade in progress: keep the last completed house type locally;
       the server row only advances on finish. */
    S.plot={district:mine.district,plot:mine.plot,type:before.type||0};
  }
  if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
  save();
};
const _claimPlot292=claimPlot;
claimPlot=async function(d,p){
  const uid502=accountId502();
  await proofFlush292();
  if(!accountCurrent502(uid502))return; /* v508 stale claim dropped */
  await _claimPlot292(d,p);
  if(!accountCurrent502(uid502))return;
  const mine=myPlot();
  if(mine&&mine.district===d&&mine.plot===p){
    if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
    if(legacySave&&legacySave.ashCityV150)
      legacySave.ashCityV150.coins=S.coins;
    save();
    await proofFlush292();
  }
};
const _mktRpc292=mktRpc;
mktRpc=async function(name,args,ok){
  const uid502=accountId502();
  await proofFlush292();
  if(!accountCurrent502(uid502))return; /* v508 stale market action never starts */
  return _mktRpc292(name,args,ok);
};
window.__marketHouseProof292={
  emptyPlotStaysEmpty:true,upgradeKeepsCompletedType:true,
  marketFlushBeforeRpc:true,claimFlushBeforeAndAfter:true,
  newSql:false,extraButton:false};
