/* v247: NPC Boran/herdsman/sawyer/herbalist (24 total), Region8 bodies
   (368 total, all unambiguous). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:24,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46},
  monsterUnambiguous:368,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const npcPaintedAtlas247=loadPlate(new Image(),
  'assets/npc-painted-v247.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW247={'iron-stonecutter':0,'grain-barn':1,
  'root-sawmill':2,'root-herbalist':3};
const _drawNpc247=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW247[n.b.id];
  if(row===undefined||!plateReady(npcPaintedAtlas247)
    ||!SETTLEMENTS[scene]){_drawNpc247(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas247,idx,n.x,n.y,140,n.dir,1,0,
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
