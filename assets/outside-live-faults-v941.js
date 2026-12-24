/* v941 outside live faults, priority FPS/body/fence/ground/quality.
   Live v940: hero+hall clear, ground repetitive mirror seam, FPS1,
   NPC bodies absent, fence floating, bench/trunk in water, joystick
   and minimap faint, cloud save returned the hero.
   Roots: pixel flood + tiny adaptation steps; time-TTL caches all
   expired every frame at FPS1; water drawn twice; NPC sheet low
   priority; fence crops included transparent foot + grey shadow;
   env sprite feet below ground point; mirrored ground/stone tiles;
   delayed own cloud save conflict teleported the hero.
   No extra button/state/SQL; SQL through v784 not rerun;
   rich-city v291 NOT applied; Eron resources untouched. */
(function(){
  window.__outsideLiveFaults941={
    emergencyFpsAdapt:true,cellKeyedCachesNoTtl:true,
    waterDrawnOnce:true,npcSheetHighPriority:true,
    npcSheetFallback:true,fenceFootCrop:true,
    fenceContactShadowLine:true,envFeetGrounded:true,
    benchLogOutOfWater:true,groundBrickOffsetNoMirror:true,
    groundDetailBaked:true,stoneCobbleFiner:true,
    joystickReadable:true,minimapReadable:true,
    cloudConflictKeepsHeroPlace:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
