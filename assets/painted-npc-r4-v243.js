/* v243: monk+paladin sheets (7/10 classes), painted NPC Nara/Amon/Sena/
   Arden (8 NPC total), Region4 distinct bodies (184 total,181 clear). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin'],npcSheets:8,
  monsterRegions:{1:46,2:46,3:46,4:46},monsterUnambiguous:181,
  monsterTarget:460,buildings:{city:11,settlements:16}};
paintedSheets.monk=loadPlate(new Image(),
  'assets/hero-monk-painted-v243.webp?v='+BUILD);
paintedSheets.paladin=loadPlate(new Image(),
  'assets/hero-paladin-painted-v243.webp?v='+BUILD);
PAINTED_FILE.monk='hero-monk-painted-v243';
PAINTED_FILE.paladin='hero-paladin-painted-v243';
