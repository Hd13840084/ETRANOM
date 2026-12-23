/* v285/v707: flat scene plates are never loaded for play, but the
   assets a destination really draws are warmed while approaching its
   gate: painted monster sheet of the destination zone, settlement
   building atlas, and the interior photo (started, not just created).
   Bounded caches downstream keep current+next only. No extra button. */
warmQ.length=0;warmSeen.clear();warmOn=false;
warmScene=function(){};
warmNeighbours=function(){};
startWarm=function(){};
warmNear=function(n){
  if(!n)return;
  const warmZone=(r,zi)=>{if(window.__warmMonsterPainted306)
    window.__warmMonsterPainted306(r,zi)};
  if(n.type==='entrance'&&n.b)plateReady(interiorPhoto(n.b));
  else if(n.type==='zoneGate')warmZone(n.r,n.zi);
  else if(n.type==='zoneNext'){
    if(n.zi<5)warmZone(n.r,n.zi+1);
    else if(n.r<10)warmZone(n.r+1,1)}
  else if(n.type==='regionGate'&&n.dest&&n.dest!=='city'){
    const i=typeof sceneInfo==='function'?sceneInfo(n.dest):null;
    if(i&&i.kind==='zone')warmZone(i.r,i.zi)}
  else if(n.type==='gate'){
    if(n.g&&n.g.id==='north')warmZone(1,1);
    else if(typeof settlementBuildingsAtlas!=='undefined')
      plateReady(settlementBuildingsAtlas)}
  else if(n.type==='bossGate')warmZone(n.r,n.zi)};
window.__noPlateLoad285={warmPlates:false,minimap:'v309-standalone',
  interiorWarm:true,monsterSheetWarm:true,settlementAtlasWarm:true};
