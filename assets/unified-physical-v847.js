/* v847 unified physical world (Eron 2026-12-24 07:44-08:01):
   characters back to the one anime v207 family at one scale,
   every former menu system at a real map building/NPC/gate,
   menu keeps only essentials. No system removed before its real
   place exists, no extra button, no new SQL, Eron untouched. */
(function(){
  /* --- one anime family, one scale (hero 96 / NPC 108) v903 live plate scale everywhere --- */
  if(window.__heroPaintedSheet314)
    window.__heroPaintedSheet314=function(){return heroAnim};
  drawNpc=function(n){
    const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
    const settle=n.scene!=='city';
    const row=settle?(SETTLE_ROW[n.b.npc]||0):B.indexOf(n.b);
    const base=row*19;
    let f={idx:base,bob:0,sway:Math.sin(T*.45*n.tempo+n.t)*.5,
      sy:1+Math.sin(T*1.15*n.tempo+n.t)*.004};
    if(st.mode==='talk'){
      const gesture=Math.sin(st.q*Math.PI*3+n.seed*4);
      f={idx:gesture>.25?base+1:base,bob:0,sway:gesture*.8*n.dir};
    }else if(st.mode==='work'){
      const burst=Math.sin(st.q*Math.PI*4+n.seed*3);
      f={idx:burst>0?base+2:base+1,bob:0,sway:burst*1.1*n.dir};
    }else if(st.mode==='walk'){
      f={idx:base+3+(Math.floor(st.phase*8)%8),bob:0,
        sway:Math.sin(st.phase*Math.PI*2)*1.2*n.dir,
        phase:st.phase,moving:true};
      n.px=n.x;n.py=n.y}
    drawFrame(settle?settlementNpcAnim:npcGrounded,f.idx,n.x,n.y,108, /* v903 NPC exact plate people scale */
      n.dir,1,f.bob,
      st.mode==='walk'?.014*n.dir:Math.sin(T*.55*n.tempo+n.t)*.004,
      {cols:19,cell:160,sway:f.sway,sy:f.sy||1,phase:f.phase,
       moving:st.mode==='walk'});
    const q=S.quests[n.b.id];
    const qm=n.b.infoOnly?(window.__regionChainMarker867?window.__regionChainMarker867(n.b):''):!q||q.state==='done'?' !':
      q.state==='ready'?' ?':'';
    if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
      label(n.x,n.y-102,n.b.icon+' '+n.b.npc+qm,n.b.acc,19,true)};
  drawRemotePlayer=function(rp){
    const st=rp.style;let idx=64+(st?3:0);
    if(rp.moving){
      const row=(rp.face==='e'||rp.face==='w')
        ?st*2+(rp.running?1:0):4+st*2+(rp.face==='s'?0:1);
      idx=row*8+(Math.floor(rp.phase*8)%8)}
    drawFrame(heroAnim,idx,rp.x,rp.y,96,rp.dir,.96,0,0,
      {phase:rp.phase,moving:rp.moving,running:rp.running});
    label(rp.x,rp.y-90,'🟢 '+rp.name+' • سطح '+fa(rp.lv),'#4ade80',21)};

  /* --- button inventory: 28 menu systems, 6 always-on --- */
  const SYSTEMS28=[
    ['دفتر خاکستر — مأموریت روزانه و هفتگی','انجمن ماجراجویان، تورن'],
    ['کوره خاکستر — ساخت و افسون','آهنگری برام و کوره روها'],
    ['ژرفای خاکستر — سختی منطقه‌ها','نگهبانی آردن'],
    ['برج تغییر شغل و ارتقا و سلاح روح‌دار و نفرین','برج واقعی بیرون شهر کنار دروازه برگشت'],
    ['ژرفای خاکستر — سیاه‌چال و برج باستانی و راز پنهان','دروازه ژرفا مرکز هر منطقه خطر'],
    ['تاج دستاورد و حرفه‌های خاکستر','انجمن ماجراجویان، تورن'],
    ['پیک خاکستر و مرکب و روایت تاج','بازار رن، اصطبل میرا، معبد سنا'],
    ['پنل مدیریت خاکستر','نگهبانی آردن'],
    ['صدای زنده خاکستر','مسافرخانه الا'],
    ['تراز خاکستر — بالانس و امنیت','نگهبانی آردن'],
    ['شروع تازه','تنظیمات منو'],
    ['برگشت به فواره','راه‌رفتن تا فواره و دروازه‌ها'],
    ['نقشه','دکمه همیشه صفحه؛ تکراری منو حذف'],
    ['مأموریت‌ها','دکمه همیشه صفحه و NPCها؛ تکراری منو حذف'],
    ['تخصص','تنظیمات منو و برج تغییر شغل'],
    ['مهارت‌ها','تنظیمات منو'],
    ['ظاهر قهرمان','تنظیمات منو'],
    ['صدا','تنظیمات منو'],
    ['زوم','تنظیمات منو'],
    ['اجتماع و گفتگوی جهانی','مسافرخانه الا'],
    ['خروج از حساب','تنظیمات منو'],
    ['بازار خاکستر رن و پیوند خاکستر','بازار رن'],
    ['هم‌روح خاکستر','اصطبل میرا'],
    ['نبرد پژواک','تالار نبرد کای'],
    ['تالارهای خاکستر انجمن','انجمن ماجراجویان، تورن'],
    ['خانه خاکستر','نجاری نیما و قطعه بیرون شهر'],
    ['فرسودگی و تعمیر تجهیزات','آهنگری برام و کوره روها'],
    ['بیداری خاکستر — باس جهانی','معبد آتش سنا']];
  window.__buttonPlan847={
    menuSystemsBefore:28,alwaysOn:['کیف','مأموریت','نقشه','منو',
      'برگه قهرمان','معجون'],
    menuSettingsOnly:['مهارت‌ها','تخصص','ظاهر قهرمان','زوم','صدا',
      'خروج از حساب','شروع تازه'],
    systems:SYSTEMS28,systemsCount:SYSTEMS28.length,
    noSystemRemovedBeforePlace:true,extraButton:false,newSql:false};
  window.__unifiedPhysical847={animeV207:true,oneScale902:true,heroVisibleScale902:96,npcVisibleScale902:108,scale903:true,
    oneBodyEntranceTable:true,cleanInteriors16:true,
    towerPhysical:true,deepGatePhysical:true,menuEssentialOnly:true,
    richCityV291Applied:false,newSql:false,extraButton:false};

  /* v1176 physical-system directory inside the EXISTING menu panel:
     every former menu system names its real place, so nothing is
     menu-only or lost. No extra button; viewing changes nothing. */
  if(false)document.addEventListener('click',e=>{ /* v1247 28-system directory removed from menu */
    const btn=e.target&&e.target.closest?
      e.target.closest('[data-p="menu"]'):null;
    if(!btn)return;
    setTimeout(()=>{
      const pn=document.getElementById('panel');
      if(!pn||pn.querySelector('[data-physical-directory-v1176]'))
        return;
      if(!pn.innerHTML.includes('منو'))return;
      const rows=SYSTEMS28.map(([sys,place])=>
        '<div class="item">📍 <b>'+sys+'</b><br>جایش: '+place+
        '</div>').join('');
      const dir='<details data-physical-directory-v1176="1" '+
        'style="margin:8px 0"><summary style="cursor:pointer;'+
        'font-weight:900;color:#ffe9a8">🗺️ جای هر سیستم در نقشه — '+
        SYSTEMS28.length+' سیستم</summary>'+rows+'</details>';
      pn.innerHTML=pn.innerHTML.includes('<div class="row closeRow">')
        ?pn.innerHTML.replace('<div class="row closeRow">',
          dir+'<div class="row closeRow">')
        :pn.innerHTML+dir;
    },60);
  },true);
  window.__physicalDirectory1176={systems:SYSTEMS28.length,
    everySystemPlaced:true,menuOnlyMissing:false,extraButton:false,
    viewingChangesNothing:true,newSql:false};
})();
