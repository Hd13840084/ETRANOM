/* v246: NPC Nima/Sorin/Kaveh/Roha (20 total), Region7 bodies,
   R1 near-duplicate bodies replaced (thorn mother/charcoal golem/ash
   titan). Monsters 322 bodies, all 322 unambiguous now. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:20,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46},
  monsterUnambiguous:322,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const monstersR7Distinct=loadPlate(new Image(),
  'assets/monsters-r7-distinct-v246.webp?v='+BUILD,'high');
const R7_EXTRA_NAMES=['گراز چرخ‌دنده‌ای','جغد ساعت','مارمولک زنگ‌زده','غول قارچی شهر',
  'اسکلت نگهبان','دیو ساعت کوچک','گولم چرخ‌دنده‌ای','گوزن شاخ‌دار شهر',
  'شب‌پره زنگوله‌ای','سگ زنجیری','قورباغه چرخ‌دنده‌ای','ترول سنگی شهر',
  'مار زمان','عقرب زنجیری','اسب ساعت','جادوگر ساعت','شاه کلاغ شهر',
  'لاک‌پشت مذاب شهر','اژدهای چرخ‌دنده‌ای','تایتان شهر'];
const _livingMonsterDef246=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef246(r,zi,slot);
  if(!def||r!==7)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR7Distinct;def.distinctAtlas=monstersR7Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R7_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
