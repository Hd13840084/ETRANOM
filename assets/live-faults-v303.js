/* v303 live-fault fixes from the v290-v302 browser check.
   Periodic safe position persistence (world map/minimap layers were
   superseded by v309 and removed in v311). Badge/cache, FPS adaptation,
   hero ring, fountain water,
   ground seams, readable fade, key-tap simulation steps, screen-true
   joystick, reload restore and auto-login retry are fixed at their
   roots in index.html and the earlier scene files.
   No extra button, no new SQL, Eron resources untouched, and the
   unapproved rich-city design v291 is NOT applied. */

/* --- periodic position persistence: local every 3s when moved,
   full save (cloud schedule) every 30s. Never during fresh start,
   battle, interior or boss room (stampPosition guards those). --- */
let _pos303={scene:'',x:0,y:0,lastSave:Date.now()};
setInterval(()=>{
  try{
    if(document.hidden)return; /* v317: no writes from a hidden tab */
    if(authOpen||window.__etranomFreshStart||!currentUser)return;
    if(scene==='in'||scene==='bossroom'||battle||entranceAnim)return;
    const moved=_pos303.scene!==scene
      ||Math.hypot(hero.x-_pos303.x,hero.y-_pos303.y)>40;
    if(!moved)return;
    stampPosition();
    try{localStorage.setItem('etranom-ashcity-v118',JSON.stringify(S))}catch(e){}
    _pos303={scene,x:hero.x,y:hero.y,lastSave:_pos303.lastSave};
    if(Date.now()-_pos303.lastSave>30000){
      _pos303.lastSave=Date.now();save();
    }
  }catch(e){}
},3000);

window.__liveFaults303={
  badgeBoundedRetryCleanUrl:true,
  fpsLargeScreenLightStart:true,fpsFloor:.12,canvasBudgetLarge:240000,
  visualNamedWorldMap:true,travelTeleportButton:false,
  namedMinimapLabels:true,
  heroRingSolidHighContrast:true,interactionRingDashed:true,
  fountainBrokenArcWaves:true,wellBrokenArcWaves:true,
  mirroredGroundPatterns:true,softPathEdges:true,noTileGridStrokes:true,
  fadeAlpha:{building:.58,stall:.60,gate:.60,wall:.62},
  envContactShadowOnly:true,
  keyTapSimulationSteps:18,
  joystickScreenTrueCardinalSnap:true,joystickDeadzone:.14,
  reloadPositionRestore:true,positionAccountGuard:true,
  autoLoginRetryNoTransientSignOut:true,
  richCityDesignApplied:false,newSql:false,extraButton:false};
