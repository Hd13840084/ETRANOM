/* v248: NPC foreman/cartwright (26 total; cartwright work poses reuse
   clean walk frames, contaminated row rejected), Region9 bodies
   (414 total, all unambiguous). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:26,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46},
  monsterUnambiguous:414,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const monstersR9Distinct=loadPlate(new Image(),
  'assets/monsters-r9-distinct-v248.webp?v='+BUILD,'high');
const R9_EXTRA_NAMES=['گراز برفی','جغد یخی','مارمولک یخبندان','غول قارچی بلوری',
  'اسکلت نگهبان یخی','دیو یخ کوچک','گولم یخی','گوزن شاخ‌دار یخی',
  'شب‌پره برفی','سگ یخی','قورباغه یخی','ترول سنگی یخی','مار کولاک',
  'عقرب بلوری','اسب یخ‌زده','جادوگر یخ','شاه کلاغ یخی',
  'لاک‌پشت مذاب یخی','اژدهای یخی','تایتان یخی'];
const _livingMonsterDef248=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef248(r,zi,slot);
  if(!def||r!==9)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR9Distinct;def.distinctAtlas=monstersR9Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R9_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
