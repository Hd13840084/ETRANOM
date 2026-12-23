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
const monstersR6Distinct=loadPlate(new Image(),
  'assets/monsters-r6-distinct-v245.webp?v='+BUILD,'high');
const R6_EXTRA_NAMES=['گراز قارچی','جغد نورانی','مارمولک بلوری','غول قارچی بزرگ',
  'اسکلت جمع‌آور','دیو هاگ کوچک','گولم بلوری','گوزن شاخ‌دار جنگل',
  'شب‌پره نورانی','سگ ریشه‌ای جنگل','قورباغه نورانی','ترول پوستی جنگل',
  'مار هاگ','عقرب بلوری','اسب جنگل','جادوگر قارچ','شاه کلاغ جنگل',
  'لاک‌پشت مذاب جنگل','اژدهای هاگ','تایتان جنگل'];
const _livingMonsterDef245=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef245(r,zi,slot);
  if(!def||r!==6)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR6Distinct;def.distinctAtlas=monstersR6Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R6_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
