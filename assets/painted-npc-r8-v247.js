/* v247: NPC Boran/herdsman/sawyer/herbalist (24 total), Region8 bodies
   (368 total, all unambiguous). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:24,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46},
  monsterUnambiguous:368,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const monstersR8Distinct=loadPlate(new Image(),
  'assets/monsters-r8-distinct-v247.webp?v='+BUILD,'high');
const R8_EXTRA_NAMES=['گراز آتشفشانی','جغد خاکستر','مارمولک گدازه‌ای','غول قارچی آتشفشان',
  'اسکلت معدنچی آتش','دیو آتش کوچک','گولم ابسیدین','گوزن شاخ‌دار آتشفشان',
  'شب‌پره خاکستر','سگ گدازه‌ای','قورباغه مذاب','ترول سنگی آتشفشان',
  'مار گدازه‌ای','عقرب ابسیدین','اسب خاکستر','جادوگر آتش','شاه کلاغ آتشفشان',
  'لاک‌پشت مذاب آتشفشان','اژدهای گدازه‌ای','تایتان آتشفشان'];
const _livingMonsterDef247=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef247(r,zi,slot);
  if(!def||r!==8)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR8Distinct;def.distinctAtlas=monstersR8Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R8_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
