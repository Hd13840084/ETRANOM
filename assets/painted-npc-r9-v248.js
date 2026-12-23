/* v248: NPC foreman/cartwright (26 total; cartwright work poses reuse
   clean walk frames, contaminated row rejected), Region9 bodies
   (414 total, all unambiguous). */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:26,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46},
  monsterUnambiguous:414,monsterTarget:460,
  buildings:{city:11,settlements:16}};
const npcPaintedAtlas248=loadPlate(new Image(),
  'assets/npc-painted-v248.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW248={'iron-hall':0,'iron-cartwright':1};
const _drawNpc248=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW248[n.b.id];
  if(row===undefined||scene!=='ironhollow'
    ||!plateReady(npcPaintedAtlas248)){_drawNpc248(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas248,idx,n.x,n.y,128,n.dir,1,0,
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
