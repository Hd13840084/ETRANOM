/* v550-v557 live-fault fixes from the v533 browser check.
   v550 badge visible during auth-checking; returnIT chat crash fixed;
   window.currentUser root fix (let globals are not on window) for mail,
   admin, achievements and deep sync.
   v551 panel fits viewport, sticky close, no interact behind panel.
   v552 gentler joystick, click retargets free ground, stronger key tap.
   v553 NPC/building/hero/guest plates anchored, not on roofs.
   v554 interior minimap schematic + hero dot, well tag, duplicate Varo.
   v555 FPS adapt cooldown, no canvas realloc thrash, clearer canvas.
   v556 Tehran night inside buildings too. v557 audible music after resume.
   Rich-city design v291 NOT applied; no extra button; no new SQL;
   Eron resources untouched. */
window.__liveFaults557={badgeFirst:true,chatReturnItFixed:true,
  windowCurrentUserFixed:true,panelFits:true,stickyClose:true,
  joystickGentle:true,clickFreeTarget:true,platesAnchored:true,
  interiorMinimap:true,fpsCooldown:true,interiorNight:true,
  audioAudible:true,richCityDesignApplied:false,newSql:false,
  extraButton:false};
