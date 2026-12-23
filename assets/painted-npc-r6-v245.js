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
const npcPaintedAtlas245=loadPlate(new Image(),
  'assets/npc-painted-v245.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW245={'grain-bakery':0,'grain-granary':1,
  'grain-herbhouse':2,'root-hunters':3};
const _drawNpc245=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW245[n.b.id];
  if(row===undefined||!plateReady(npcPaintedAtlas245)
    ||(scene!=='grainfield'&&scene!=='rootwood')){_drawNpc245(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas245,idx,n.x,n.y,140,n.dir,1,0,
    st.mode==='walk'?.014*n.dir:0,
    {cols:18,cell:160,phase:st.phase,moving:st.mode==='walk'});
  if(near&&near.type==='npc'&&near.b===n.b){
    const away=dist(hero.x,hero.y,n.x,n.y)<120?(hero.x<n.x?92:-92):0;
    label(n.x+away,n.y-168,n.b.icon+' '+n.b.npc,n.b.acc)}
  const q=S.quests[n.b.id];
  x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillStyle=q&&q.state==='ready'?'#7affa8':'#ffd75e';
  x.fillText(!q||q.state==='done'?'!':q.state==='ready'?'?':'',
    n.x+30,n.y-140+Math.sin(T*1.6+n.t)*2)};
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
