/* v242 chain: assassin+gunner painted sheets (5/10 classes), painted NPC
   sheets for Bram/Ella/Liora/Toren (4 NPC, 18 frames each), Region 3
   distinct monster bodies. Counts: monsters regions1-3 =138 bodies,
   135 unambiguous; buildings 27; target 460 distinct in 10 stages. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner'],npcSheets:4,monsterRegions:{1:46,2:46,3:46},
  monsterUnambiguous:135,monsterTarget:460,
  buildings:{city:11,settlements:16}};
paintedSheets.assassin=loadPlate(new Image(),
  'assets/hero-assassin-painted-v242.webp?v='+BUILD);
paintedSheets.gunner=loadPlate(new Image(),
  'assets/hero-gunner-painted-v242.webp?v='+BUILD);
const PAINTED_FILE={warrior:'hero-warrior-painted-v239',
  wizard:'hero-wizard-painted-v241',ranger:'hero-ranger-painted-v241',
  assassin:'hero-assassin-painted-v242',gunner:'hero-gunner-painted-v242'};
drawHero=function(alpha){
  const sh=paintedSheets[S.cls],file=PAINTED_FILE[S.cls];
  const want=sh&&plateReady(sh)&&file?file:'movement-grounded-v207';
  if(!(heroAnim.src||'').includes(want)){
    heroAnim._ready=false;heroAnim.src='assets/'+want+'.webp?v='+BUILD}
  /* v269 one soft contact shadow only (drawFrame) */
  _drawHero239(alpha)};

/* Region 3 distinct bodies */
