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
/* v266 buildings never invisible: same-scale procedural body while the
   painted atlas loads (city 11 + settlements 16), atlas swaps in when ready */
function drawBuildingFallback(b){
  const box=cityBuildingBox(b),w=box.w,h=box.h;
  x.save();
  x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
  x.ellipse(b.x,box.baseY+4,w*.52,15,0,0,7);x.fill();
  x.fillStyle=b.wall||'#e8dcc4';
  x.fillRect(box.x+w*.10,box.y+h*.34,w*.80,h*.62);
  x.fillStyle='rgba(0,0,0,.18)';
  x.fillRect(box.x+w*.10,box.baseY-16,w*.80,16); /* stone foundation */
  x.fillStyle=b.roof||'#5a4632';x.beginPath();
  x.moveTo(box.x+w*.02,box.y+h*.38);x.lineTo(b.x,box.y+h*.04);
  x.lineTo(box.x+w*.98,box.y+h*.38);x.lineTo(box.x+w*.86,box.y+h*.46);
  x.lineTo(box.x+w*.14,box.y+h*.46);x.closePath();x.fill();
  x.fillStyle='#3a2a1c';x.beginPath(); /* entrance arch, part of body */
  x.moveTo(b.x-26,box.baseY);x.lineTo(b.x-26,box.baseY-74);
  x.quadraticCurveTo(b.x,box.baseY-104,b.x+26,box.baseY-74);
  x.lineTo(b.x+26,box.baseY);x.closePath();x.fill();
  x.fillStyle='#ffd75e';
  for(const dx of[-w*.30,w*.30])x.fillRect(b.x+dx-17,box.y+h*.52,34,44);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=3;
  for(const dx of[-w*.30,w*.30])x.strokeRect(b.x+dx-17,box.y+h*.52,34,44);
  x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillText(b.icon||'🏠',b.x,box.y+h*.30);
  x.restore()}
const _drawBuildingFront266=drawBuildingFront;
drawBuildingFront=function(b,photo,mw,mh){
  const cityB=scene==='city'&&CITY_BUILDING_CELL[b.id]!==undefined;
  const settleB=!!SETTLEMENTS[scene]&&SETTLE_BUILDING_CELL[b.id]!==undefined;
  if(cityB&&!plateReady(cityBuildingsAtlas)){drawBuildingFallback(b);return}
  if(settleB&&!plateReady(settlementBuildingsAtlas)){drawBuildingFallback(b);return}
  _drawBuildingFront266(b,photo,mw,mh)};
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
