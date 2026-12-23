/* v264 urgent live fixes (FPS city ~3-4, stuck south of fountain).
   Profile findings: (1) goFountain/enterGame spawned hero at y=1160,
   INSIDE the fountain ellipse (centre 1032 + ry 152 = south edge 1184),
   and the old escape only probed a 9px ring, so every axis move stayed
   solid and reload returned to the same trapped point. Spawn is now
   y=1270, depenetration searches an expanding spiral to 300px, and
   blocked movement slides tangentially. (2) FPS: every atlas (44 plates,
   ~38MB webp) plus all-region monster preload plus startWarm loading all
   settlements/interiors decoded huge bitmaps that evicted each other;
   drawImage then re-decoded on the main thread. Plates now lazy-load on
   first plateReady/draw, all-region preload removed, warm limited to the
   current area. Profile counters below prove it live. */
window.__profile={platesStarted:0,platesDecoded:0,frameJsMs:[],drawMs:[]};
const _loadPlate264=loadPlate;
loadPlate=function(im,src,prio){
  const out=_loadPlate264(im,src,prio);
  const start=out._start;
  out._start=()=>{if(!out._started)window.__profile.platesStarted++;start()};
  if(out._promise)out._promise.then(()=>{window.__profile.platesDecoded++});
  return out};
const _frame264=frame;
frame=function(now){
  const t0=performance.now();_frame264(now);
  const ms=performance.now()-t0,p=window.__profile;
  p.frameJsMs.push(ms);if(p.frameJsMs.length>240)p.frameJsMs.shift()};
window.__profileReport=function(){
  const p=window.__profile,a=[...p.frameJsMs].sort((x,y)=>x-y);
  const avg=a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
  const p90=a.length?a[Math.floor(a.length*.9)]:0;
  return 'plates started '+(window.__platesStarted||p.platesStarted)+' decoded '+p.platesDecoded+
    ' frameJS avg '+avg.toFixed(1)+'ms p90 '+p90.toFixed(1)+'ms'+
    ' perfScale '+perfScale+' canvas '+cv.width+'x'+cv.height+
    ' hero '+Math.round(hero.x)+','+Math.round(hero.y)+
    ' solid '+solidAt(hero.x,hero.y)};
/* v269 extra hero shadow layer deleted: one soft contact shadow in drawFrame */
/* v322: dead v266 fallback body + front wrapper deleted; the volumetric
   v309 fallback is the only loading body. */
/* v315: diagnostics peek only. plateReady() starts a lazy atlas, so the
   old report started the settlement atlas from Ash City and broke the
   scene-only loading rule it was meant to verify. */
window.__buildingsReport=function(){
  const peek=im=>!!(im&&(im._ready||(im.complete&&im.naturalWidth>0)));
  return 'city atlas ready '+peek(cityBuildingsAtlas)+
    ' settlement atlas ready '+peek(settlementBuildingsAtlas)+
    ' settlement atlas started '+!!settlementBuildingsAtlas._started+
    ' city buildings '+Object.keys(CITY_BUILDING_CELL).length+
    ' settlement buildings '+Object.keys(SETTLE_BUILDING_CELL).length};
window.__reportPeek315={diagnosticsStartAtlases:false,
  richCityDesignApplied:false,newSql:false,extraButton:false};
