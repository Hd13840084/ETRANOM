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
const npcPaintedAtlas243=loadPlate(new Image(),
  'assets/npc-painted-v243.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW243={clinic:0,ench:1,temple:2,guard:3};
const _drawNpc243=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW243[n.b.id];
  if(row===undefined||scene!=='city'||!plateReady(npcPaintedAtlas243)){
    _drawNpc243(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas243,idx,n.x,n.y,128,n.dir,1,0,
    st.mode==='walk'?.014*n.dir:0,
    {cols:18,cell:160,phase:st.phase,moving:st.mode==='walk'});
  if(near&&near.type==='npc'&&near.b===n.b){
    const away=dist(hero.x,hero.y,n.x,n.y)<120?(hero.x<n.x?92:-92):0;
    label(n.x+away,n.y-188,n.b.icon+' '+n.b.npc,n.b.acc)}
  const q=S.quests[n.b.id];
  x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillStyle=q&&q.state==='ready'?'#7affa8':'#ffd75e';
  x.fillText(!q||q.state==='done'?'!':q.state==='ready'?'?':'',
    n.x+34,n.y-128+Math.sin(T*1.6+n.t)*2)};
const monstersR4Distinct=loadPlate(new Image(),
  'assets/monsters-r4-distinct-v243.webp?v='+BUILD,'high');
const R4_EXTRA_NAMES=['گراز ساحلی','جغد طوفان','مارمولک نمکی','غول قارچی مرجانی',
  'اسکلت ملوان','دیو طوفان کوچک','گولم نمک','گوزن شاخ‌دار ساحل',
  'شب‌پره دریا','سگ کشتی‌شکسته','قورباغه برقی','ترول سنگی ساحل',
  'مار موج','عقرب مرجانی','اسب دریایی','جادوگر طوفان','شاه کلاغ ساحل',
  'لاک‌پشت مذاب ساحل','اژدهای دریا','تایتان ساحلی'];
const _livingMonsterDef243=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef243(r,zi,slot);
  if(!def||r!==4)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR4Distinct;def.distinctAtlas=monstersR4Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R4_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
