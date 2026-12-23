/* v293 market/house proof race guards.
   v292 flushed the cloud save before every market RPC, but the busy
   check lived inside the original mktRpc, after that flush. A second
   click during a running trade therefore flushed a full cloud save
   while the server was adjusting coins/items, racing the trade.
   Claim had no busy guard at all, so a double tap could run two
   claim/flush sequences over each other.
   Fresh-device empty plots: v292 only preserved type 0 when the local
   plot already matched. When cloud restore brought houseBuild but no
   plot, the server default house_type=1 again became a finished cabin.
   No extra button; no new SQL; rich-city design v291 not applied. */
const _mktRpc293=mktRpc;
mktRpc=async function(name,args,ok){
  if(typeof mktBusy!=='undefined'&&mktBusy)return toast('⏳ معامله قبلی هنوز در حال انجام است؛ کمی صبر کن.'); /* v459 busy feedback */
  return _mktRpc293(name,args,ok);
};
let claimBusy293=false;
const _claimPlot293=claimPlot;
claimPlot=async function(d,p){
  if(claimBusy293)return toast('⏳ خرید قطعه در حال انجام است؛ کمی صبر کن.'); /* v459 busy feedback */
  claimBusy293=true;
  try{return await _claimPlot293(d,p)}
  finally{claimBusy293=false}
};
const _loadOutsidePlots293=loadOutsidePlots;
loadOutsidePlots=async function(){
  const uid502=accountId502();
  const build=S.houseBuild?{...S.houseBuild}:null;
  await _loadOutsidePlots293();
  if(!accountCurrent502(uid502))return; /* v508 stale empty-plot repair dropped */
  const mine=outsidePlots.find(v=>v.mine);
  if(!mine||!build)return;
  const buildHere=build.district===mine.district&&build.plot===mine.plot;
  if(!buildHere)return;
  const emptyClaim=build.type===0;
  const firstBuildRunning=!build.complete&&build.type===1;
  if(emptyClaim||firstBuildRunning){
    /* Server house_type=1 is only the row default until the first
       five-stage build finishes; it is not a finished wooden cabin. */
    S.plot={district:mine.district,plot:mine.plot,type:0};
    if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
    save();
  }
};
window.__marketHouseRace293={
  marketBusyBeforeFlush:true,claimDoubleTapGuard:true,
  freshDeviceEmptyPlot:true,newSql:false,extraButton:false,
  richCityDesignApplied:false};
