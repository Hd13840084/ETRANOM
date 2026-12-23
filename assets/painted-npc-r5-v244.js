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
const npcPaintedAtlas244=loadPlate(new Image(),
  'assets/npc-painted-v244.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW244={market:0,stable:1,pvp:2,'grain-mill':3};
const _drawNpc244=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW244[n.b.id];
  if(row===undefined||(scene!=='city'&&scene!=='grainfield')
    ||!plateReady(npcPaintedAtlas244)){_drawNpc244(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas244,idx,n.x,n.y,128,n.dir,1,0,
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
