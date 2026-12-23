/* v246: NPC Nima/Sorin/Kaveh/Roha (20 total), Region7 bodies,
   R1 near-duplicate bodies replaced (thorn mother/charcoal golem/ash
   titan). Monsters 322 bodies, all 322 unambiguous now. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:20,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46},
  monsterUnambiguous:322,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const npcPaintedAtlas246=loadPlate(new Image(),
  'assets/npc-painted-v246.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW246={'root-carpenter':0,'root-apiary':1,
  'iron-mine':2,'iron-smelter':3};
const _drawNpc246=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW246[n.b.id];
  if(row===undefined||(scene!=='rootwood'&&scene!=='ironhollow')
    ||!plateReady(npcPaintedAtlas246)){_drawNpc246(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas246,idx,n.x,n.y,128,n.dir,1,0,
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
