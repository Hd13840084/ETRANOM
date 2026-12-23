/* v245: summoner sheet completes 10/10 classes, settlement NPC
   Tala/Varo/Vesa/Daran (16 NPC total), Region6 bodies (276,273 clear). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:16,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46},
  monsterUnambiguous:273,monsterTarget:460,
  buildings:{city:11,settlements:16}};
paintedSheets.summoner=loadPlate(new Image(),
  'assets/hero-summoner-painted-v245.webp?v='+BUILD);
PAINTED_FILE.summoner='hero-summoner-painted-v245';
