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
const monstersR5Distinct=loadPlate(new Image(),
  'assets/monsters-r5-distinct-v244.webp?v='+BUILD,'high');
const R5_EXTRA_NAMES=['گراز شیشه‌ای','جغد بیابان','مارمولک آینه‌ای','غول قارچی بلوری',
  'اسکلت کوچ‌نشین','دیو سراب کوچک','گولم شیشه‌ای','گوزن شاخ‌دار بیابان',
  'شب‌پره شن','سگ کوره','قورباغه مذاب','ترول سنگی بیابان','مار سراب',
  'عقرب شیشه‌ای','اسب شن','جادوگر آینه','شاه کلاغ بیابان',
  'لاک‌پشت مذاب بیابان','اژدهای شیشه‌ای','تایتان بیابان'];
const _livingMonsterDef244=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef244(r,zi,slot);
  if(!def||r!==5)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR5Distinct;def.distinctAtlas=monstersR5Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R5_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
