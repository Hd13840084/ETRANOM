/* v244: priest+shaman (9/10 classes), NPC Ren/Mira/Kai/Omid (12 total,
   all 11 city NPCs painted), Region5 distinct bodies (230,227 clear). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman'],npcSheets:12,
  monsterRegions:{1:46,2:46,3:46,4:46,5:46},monsterUnambiguous:227,
  monsterTarget:460,buildings:{city:11,settlements:16}};
paintedSheets.priest=loadPlate(new Image(),
  'assets/hero-priest-painted-v244.webp?v='+BUILD);
paintedSheets.shaman=loadPlate(new Image(),
  'assets/hero-shaman-painted-v244.webp?v='+BUILD);
PAINTED_FILE.priest='hero-priest-painted-v244';
PAINTED_FILE.shaman='hero-shaman-painted-v244';
