/* v241 chain stage: wizard+ranger painted sheets (3/10 classes),
   16 settlement building sprites, Region 2 distinct monster bodies.
   Honest counts: hero classes 3/10, NPC sheets 0, buildings city11+
   settlements16, monsters distinct regions 1-2 (92 bodies, R1 43 clear
   + R2 46 clear), target 460 in 10 region stages. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger'],
  npcSheets:0,monsterRegions:{1:46,2:46},monsterUnambiguous:89,
  monsterTarget:460,buildings:{city:11,settlements:16}};

/* ---------- painted hero sheets: only selected class sheet is used ---------- */
const paintedSheets={warrior:paintedWarrior,
  wizard:loadPlate(new Image(),'assets/hero-wizard-painted-v241.webp?v='+BUILD),
  ranger:loadPlate(new Image(),'assets/hero-ranger-painted-v241.webp?v='+BUILD)};
paintedWarriorActive=function(){
  const sh=paintedSheets[S.cls];return !!(sh&&plateReady(sh))};
/* v314: painted-sheet selection unified in hero-painted-unified-v314.js */

/* ---------- settlement separate building sprites ---------- */
const settlementBuildingsAtlas=loadPlate(new Image(),
  'assets/settlement-buildings-v241.webp?v='+BUILD,'high');
/* v287: settlement atlas starts only inside a settlement */
const SETTLE_BUILDING_CELL={'grain-mill':0,'grain-granary':1,
  'grain-bakery':2,'grain-farmhouse':3,'grain-herbhouse':4,'grain-barn':5,
  'root-carpenter':6,'root-herbalist':7,'root-sawmill':8,'root-apiary':9,
  'root-hunters':10,'iron-mine':11,'iron-smelter':12,'iron-stonecutter':13,
  'iron-cartwright':14,'iron-hall':15};
/* v322: dead v241 drawBuilding/drawBuildingFront/drawSettlement layers
   deleted; final building renderer is v309, settlement renderer v250. */
