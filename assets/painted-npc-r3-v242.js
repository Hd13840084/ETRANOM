/* v242 chain: assassin+gunner painted sheets (5/10 classes), painted NPC
   sheets for Bram/Ella/Liora/Toren (4 NPC, 18 frames each), Region 3
   distinct monster bodies. Counts: monsters regions1-3 =138 bodies,
   135 unambiguous; buildings 27; target 460 distinct in 10 stages. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner'],npcSheets:4,monsterRegions:{1:46,2:46,3:46},
  monsterUnambiguous:135,monsterTarget:460,
  buildings:{city:11,settlements:16}};
paintedSheets.assassin=loadPlate(new Image(),
  'assets/hero-assassin-painted-v242.webp?v='+BUILD);
paintedSheets.gunner=loadPlate(new Image(),
  'assets/hero-gunner-painted-v242.webp?v='+BUILD);
const PAINTED_FILE={warrior:'hero-warrior-painted-v239',
  wizard:'hero-wizard-painted-v241',ranger:'hero-ranger-painted-v241',
  assassin:'hero-assassin-painted-v242',gunner:'hero-gunner-painted-v242'};
drawHero=function(alpha){
  const sh=paintedSheets[S.cls],file=PAINTED_FILE[S.cls];
  const want=sh&&plateReady(sh)&&file?file:'movement-grounded-v207';
  if(!(heroAnim.src||'').includes(want)){
    heroAnim._ready=false;heroAnim.src='assets/'+want+'.webp?v='+BUILD}
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();
  x.ellipse(hero.x,hero.y+6,34,10,0,0,7);x.fill();
  _drawHero239(alpha)};

/* painted NPCs: Bram, Ella, Liora, Toren — 18 frames each */
const npcPaintedAtlas=loadPlate(new Image(),
  'assets/npc-painted-v242.webp?v='+BUILD,'high');
const NPC_PAINTED_ROW={smith:0,inn:1,alch:2,guild:3};
const _drawNpc242=drawNpc;
drawNpc=function(n){
  const row=NPC_PAINTED_ROW[n.b.id];
  if(row===undefined||scene!=='city'||!plateReady(npcPaintedAtlas)){
    _drawNpc242(n);return}
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  let idx=row*18;
  if(st.mode==='walk')idx=row*18+3+(Math.floor(st.phase*8)%8);
  else if(st.mode==='talk')idx=row*18+(Math.sin(st.q*Math.PI*3+n.seed*4)>.25?11:1);
  else if(st.mode==='work')idx=row*18+(Math.sin(st.q*Math.PI*4+n.seed*3)>0?12:2);
  drawFrame(npcPaintedAtlas,idx,n.x,n.y,140,n.dir,1,0,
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

/* Region 3 distinct bodies */
const monstersR3Distinct=loadPlate(new Image(),
  'assets/monsters-r3-distinct-v242.webp?v='+BUILD,'high');
const R3_EXTRA_NAMES=['گراز برفی','جغد یخی','مارمولک یخبندان','غول قارچی بلوری',
  'اسکلت معدنچی','دیو یخ کوچک','گولم آهنی','گوزن شاخ‌دار کوهستان',
  'شب‌پره برفی','سگ معدن','قورباغه یخی','ترول سنگی','مار کولاک',
  'عقرب بلوری','اسب یخ‌زده','جادوگر یخ','شاه کلاغ کوهستان',
  'لاک‌پشت مذاب کوه','اژدهای یخی','تایتان کوهستان'];
const _livingMonsterDef242=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef242(r,zi,slot);
  if(!def||r!==3)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR3Distinct;def.distinctAtlas=monstersR3Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R3_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
