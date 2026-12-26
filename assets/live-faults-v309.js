/* v309 live-fault fixes from the v303-v307 browser check.
   Badge cache-bust lives in live-faults-v290.js (the file a stale index
   still loads). Here: readable two-row world map with current settlement
   names, hi-res named minimap with a prompt red dot, smaller RTL signs,
   narrow building fade (no ghost in open yard), continuous wall segments
   and square gate arches, visible settlement well, volumetric building
   fallback, narrower building collision band so a key tap cannot stick
   beside guard/stall/building. No extra button, no new SQL, Eron
   resources untouched, rich-city design v291 NOT applied. */

/* --- signs: cap size, always RTL, never mirrored --- */
const _label309=label;
label=function(px,py,text,acc,size,noStack){
  x.save();x.direction='rtl';x.textAlign='center';
  try{const m=x.getTransform();if(m.a<0){x.translate(px,0);x.scale(-1,1);px=-px} /* v717 plate never mirrored/inverted by a sprite flip */
  if(m.d<0){x.translate(0,py);x.scale(1,-1);py=-py}}catch(e){}
  _label309(px,py,text,acc,Math.min(size||21,20),noStack);x.restore()}; /* v717 compact gate/building plate */

/* --- world map: regions in two rows of five, large labels, current
   settlement names only, no overlap; panel opens at top (index). --- */
function worldMapHtml309(){
  const info=typeof sceneInfo==='function'?sceneInfo():null;
  const curRegion=info?info.r:(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom?bossRoom.r:0); /* v635 boss room marks its own region on the world map */
  const curPlace=scene==='in'&&typeof curB!=='undefined'&&curB?(curB.returnScene||'city'):scene; /* v636 interior marks its city/settlement, red dot never vanishes indoors */
  const node=(cx,cy,r,fill,stroke,icon,name,sub,active)=>`
    <g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"
      stroke="${active?'#ff5a5a':stroke}" stroke-width="${active?5:3}"/>
      <text x="${cx}" y="${cy+2}" text-anchor="middle" font-size="26">${icon}</text>
      <text x="${cx}" y="${cy+r+24}" text-anchor="middle" font-size="19"
        font-weight="900" fill="#ffe9a8">${name}</text>
      <text x="${cx}" y="${cy+r+46}" text-anchor="middle" font-size="14"
        fill="#cbb8ff">${sub}</text>
      ${active?`<circle cx="${cx+r*.72}" cy="${cy-r*.72}" r="9" fill="#ff5a5a"
        stroke="#fff" stroke-width="3"/>`:''}</g>`;
  const SAFE_ICON=['🔥','≈','▲','🌊','◆','🍄','◷','🌋','❄','👑']; /* v466 no tofu square when emoji font missing */
  const regionNode=(r,i)=>{const locked1251=r.n>1&&!(typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(r.n)); /* v1251 map shows boss-gate lock honestly, no teleport */
    const cx=84+(i%5)*146,cy=i<5?104:252 /* v318 region-10 name inside frame */,active=curRegion===r.n;
    return `<g><circle cx="${cx}" cy="${cy}" r="40" fill="#2a2438"
        stroke="${active?'#ff5a5a':locked1251?'#8a7a5a':'#d4af37'}" stroke-width="${active?5:3}" opacity="${locked1251?.72:1}"/>
      <text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="26" fill="#ffe9a8">${locked1251?'🔒':(SAFE_ICON[i]||r.icon)}</text>
      <text x="${cx}" y="${cy+24}" text-anchor="middle" font-size="16"
        font-weight="900" fill="#ffe9a8">${fa(r.n)}</text>
      <text x="${cx}" y="${cy+64}" text-anchor="middle" font-size="13"
        font-weight="800" fill="#e8dcc4">${r.name}</text>
      <text x="${cx}" y="${cy+86}" text-anchor="middle" font-size="13"
        fill="#9fe8ff">سطح ${fa((r.n-1)*10+1)}-${fa(r.n*10)}${r.n>1?(locked1251?' • باس منطقه '+fa(r.n-1):' • دروازه باز'):''}</text>
      ${active?`<circle cx="${cx+29}" cy="${cy-29}" r="9" fill="#ff5a5a"
        stroke="#fff" stroke-width="3"/>`:''}</g>`};
  const svg=`<svg viewBox="0 0 760 800" style="width:100%;height:auto;max-height:52dvh /* v551 map+cards fit panel */;display:block" /* v466 map fits panel, bottom card not cut */
    role="img" aria-label="نقشه جهان اترانوم">
    <rect x="4" y="4" width="752" height="792" rx="22" fill="#1d2b24"
      stroke="#d4af37" stroke-width="3"/>
    <text x="380" y="40" text-anchor="middle" font-size="21" font-weight="900"
      fill="#ffe9a8">مناطق خطر — هر منطقه از دروازه تالار باس منطقهٔ قبل</text>
    <path d="M86 104 L668 104 L84 252 L668 252" /* v702 travel order 1-5 then 6-10 */
      stroke="#8a7a5a" stroke-width="6" fill="none" stroke-linecap="round"
      stroke-dasharray="2 12"/>
    ${REGIONS.map(regionNode).join('')}
    <path d="M380 356 L380 424" stroke="#ffd75e" stroke-width="8" stroke-linecap="round"/>
    <text x="380" y="398" text-anchor="middle" font-size="15" fill="#ffe9a8">دروازه شمالی</text>
    <path d="M380 530 L380 574 M190 478 L300 478 M460 478 L570 478"
      stroke="#c9b489" stroke-width="8" stroke-linecap="round"/>
    <path d="M446 516 C540 548 584 578 628 604" stroke="#9a7d55"
      stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="12 8"/>
    ${node(380,478,44,'#3a2a18','#ffd75e','🏰','شهر خاکستر','فواره کریستال',curPlace==='city')}
    ${node(120,478,38,'#24402c','#7affa8','🌲','روت‌وود','چاه روت‌وود',curPlace==='rootwood')}
    ${node(640,478,38,'#3a3438','#ffb04a','⛏️','آیرون‌هالو','آتش مرکزی',curPlace==='ironhollow')}
    ${node(380,628,38,'#4a4020','#ffd75e','🌾','گرین‌فیلد','چاه گرین‌فیلد',curPlace==='grainfield')} /* v318 bottom note clear of nodes */
    ${node(640,628,38,'#2c3a24','#9fe8a8','🏡','بیرون شهر','۱۰ منطقه خانه',curPlace==='outside')}
    <text x="380" y="772" text-anchor="middle" font-size="15" fill="#cbb8ff">
      نقطه قرمز جای توست؛ سفر با راه رفتن از دروازه‌هاست، نه با دکمه سفر.</text>
  </svg>`;
  const curZone=info&&info.kind==='zone'?info.zi:(scene==='bossroom'&&bossRoom?bossRoom.zi:0); /* v645 exact current area, not only its region */
  const curDistrict=scene==='outside'&&typeof districtRect==='function'&&typeof DISTRICTS!=='undefined'?DISTRICTS.findIndex((d,i)=>{const r=districtRect(i+1);return hero.x>=r.x&&hero.x<r.x+r.w&&hero.y>=r.y&&hero.y<r.y+r.h})+1:0;
  const here=scene==='in'&&curB?'داخل '+curB.name:scene==='bossroom'&&bossRoom?(bossRoom.kind==='boss'?'تالار باس منطقه ':'اتاق مینی‌باس منطقه ')+fa(bossRoom.r)+' — محدوده '+fa(bossRoom.zi):info?(info.kind==='hub'?'مرکز منطقه '+fa(info.r)+' — '+REGIONS[info.r-1].name:'منطقه '+fa(info.r)+' — محدوده '+fa(info.zi)+' — '+REGIONS[info.r-1].zones[info.zi-1]):scene==='outside'?'بیرون شهر'+(curDistrict?' — منطقه خانه '+fa(curDistrict)+' — '+DISTRICTS[curDistrict-1][0]:''):SETTLEMENTS[scene]?SETTLEMENTS[scene].name:'شهر خاکستر';
  const zones='<div class="sub">📍 جای دقیق تو: <b>'+here+'</b></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:9px">'+REGIONS.map(r=>`<div class="item" style="margin-top:0${curRegion===r.n?';outline:2px solid #ff5a5a':''}">${SAFE_ICON[r.n-1]} <b>منطقه ${fa(r.n)} — ${r.name}</b>
    (سطح ${fa((r.n-1)*10+1)} تا ${fa(r.n*10)})<br>${
    r.zones.map((z,i)=>curRegion===r.n&&curZone===i+1?'<b style="color:#ff8a8a">📍 '+fa(i+1)+'. '+z+'</b>':fa(i+1)+'. '+z).join(' &nbsp; ')+(r.n>1?'<br>'+((typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(r.n))?'🔓 ورودی: دروازه داخل تالار باس نهایی محدوده ۵ منطقه '+fa(r.n-1)+' — برای تو باز است.':'🔒 ورودی: دروازه داخل تالار باس نهایی محدوده ۵ منطقه '+fa(r.n-1)+' — پس از شکست باس باز می‌شود.'):'<br>🔓 ورودی: دروازه شمالی شهر خاکستر.')}</div>`).join('')+'</div>'; /* v466 zone cards grid, less scroll; v645 current area highlighted */
  return '<h2>🌍 نقشه جهان</h2><div class="sub">شهر خاکستر، هر ۳ آبادی، بیرون شهر و هر ۱۰ منطقه جدا با ۵۰ محدوده جدا؛ از دروازه‌ها راه برو و وارد شو.</div>'
    +svg+zones+closeBtn;
}
showMap=function(){openPanel(worldMapHtml309())};

/* --- minimap: hi-res canvas, one title, named region/dungeon/settlement,
   red dot on the same mapping as the schematic, refreshed promptly. --- */
let _miniStatic389=null,_miniStaticKey389='';
drawMini=function(){
  const el=document.getElementById('miniCv');if(!el)return;
  if(el.width!==300){el.width=300;el.height=232}
  const wrap=document.getElementById('mini');
  if(wrap){wrap.classList.add('hud');
    wrap.style.display=innerHeight<=500?'none':'block'}
  const sz=sceneSize();
  const X=v=>14+v/sz.w*272,Y=v=>38+v/sz.h*184; /* v466 minimap uses full frame */
  const info=typeof sceneInfo==='function'?sceneInfo():null;
  const _fontOk1395=typeof document!=='undefined'&&document.fonts&&document.fonts.check?document.fonts.check('900 17px Vazirmatn','شهر خاکستر'):true; /* v1395 mini1395 live v1394 minimap place labels unreadable first frame: THIS v309 painter is the live city minimap (index drawMini font gate dead behind wrappers) and its static cache baked Vazirmatn tags before the Persian subset loaded, key never invalidated; font state with a Persian sample (latin sample check passes early) in key, Tahoma readable meanwhile */
  const _miniFont1395=_fontOk1395?'Vazirmatn,Tahoma':'Tahoma';
  const staticKey=scene+(_fontOk1395?'|F':'|f')+'|'+(scene==='bossroom'&&bossRoom?bossRoom.r+'_'+bossRoom.zi+'_'+bossRoom.kind:'')+
    '|'+(scene==='in'&&curB?curB.id+'@'+(curB.returnScene||'city'):'')+
    '|'+(scene==='outside'?Math.min(5,Math.floor(hero.x/(OUT_W/5))+1)+'_'+(hero.y<OUT_H/2?0:5)+'|'+(typeof S!=='undefined'&&S.plot?S.plot.district+'_'+S.plot.plot:''):''); /* v640 own-plot/boss/interior minimap never stale after claim or travel */
  if(staticKey!==_miniStaticKey389||!_miniStatic389){
    _miniStaticKey389=staticKey;
    _miniStatic389=_miniStatic389||document.createElement('canvas');
    _miniStatic389.width=300;_miniStatic389.height=232;
    const m=_miniStatic389.getContext('2d');
    m.fillStyle='#16241c';m.fillRect(0,0,300,232);
    m.fillStyle=scene==='city'?'#2c4632':
      info&&typeof REGION_GROUND!=='undefined'?REGION_GROUND[info.r-1].ground:
      scene==='outside'?'#24402c':
      scene==='bossroom'&&bossRoom&&typeof REGION_GROUND!=='undefined'?
        REGION_GROUND[bossRoom.r-1].ground:'#2c4632'; /* v713 region identity */
    m.fillRect(14,38,272,184);
    m.strokeStyle='rgba(255,233,168,.55)';m.lineWidth=3;
    m.strokeRect(14,38,272,184);
    const dot=(px,py,c,r)=>{m.fillStyle=c;m.beginPath();
      m.arc(X(px),Y(py),r||6,0,7);m.fill()};
    const path=(pts,c,w)=>{m.strokeStyle=c;m.lineWidth=w||6;
      m.lineCap='round';m.beginPath();
      pts.forEach((p,i)=>i?m.lineTo(X(p[0]),Y(p[1])):
        m.moveTo(X(p[0]),Y(p[1])));m.stroke()};
    const placedTags=[];
    const tag=(px,py,text,color)=>{m.save();
      m.font='900 17px '+_miniFont1395; /* v466 readable minimap tags */m.textAlign='center';
      m.direction='rtl';m.lineWidth=5;
      const tw=m.measureText(text).width;
      px=Math.max(tw/2+4,Math.min(296-tw/2,px));
      py=Math.max(48,Math.min(222,py));
      m.strokeStyle='rgba(10,8,20,.92)';m.strokeText(text,px,py);
      m.fillStyle=color||'#ffe9a8';m.fillText(text,px,py);placedTags.push({x0:px-tw/2,y0:py-17,x1:px+tw/2,y1:py+4});m.restore()}; /* v466 tags reserve space */
    const tagSmall=(px,py,text,color)=>{m.save();m.font='900 11px '+_miniFont1395;m.textAlign='center';m.direction='rtl';m.lineWidth=4;const tw=m.measureText(text).width;px=Math.max(tw/2+4,Math.min(296-tw/2,px));py=Math.max(47,Math.min(224,py));m.strokeStyle='rgba(10,8,20,.92)';m.strokeText(text,px,py);m.fillStyle=color||'#e8dcc4';m.fillText(text,px,py);placedTags.push({x0:px-tw/2,y0:py-12,x1:px+tw/2,y1:py+3});m.restore()}; /* v641 hub area names readable without covering gates */
    let title='شهر خاکستر';
    if(scene==='city'){
      path([[1024,340],[1024,1680]],'#8a7a5a',9);
      path([[266,1040],[1782,1040]],'#8a7a5a',9);
      m.strokeStyle='#c9b489';m.lineWidth=5;m.beginPath();
      WALL_POLY.forEach((p,i)=>i?m.lineTo(X(p[0]),Y(p[1])):
        m.moveTo(X(p[0]),Y(p[1])));m.closePath();m.stroke();
      dot(FOUNTAIN.x,FOUNTAIN.y,'#7fd4e8',9);
      for(const gt of GATES)dot(gt.x,gt.y,'#ffd75e',7);
      tag(X(FOUNTAIN.x),Y(FOUNTAIN.y)-14,'فواره','#9fe8ff');
      tag(X(1024),Y(340)-10,'شمال');tag(X(1024),Y(1680)+24,'جنوب');
      tag(X(266)+26,Y(1040)+6,'غرب');tag(X(1782)-26,Y(1040)+6,'شرق');
    }else if(SETTLEMENTS[scene]){
      const st=SETTLEMENTS[scene];title=st.name;
      path([st.gate,st.center],'#8a7a5a',9);
      for(const b of st.buildings)path([st.center,[b.x,b.y+58]],'#77684e',4);
      dot(st.center[0],st.center[1],'#7fd4e8',9);
      dot(st.gate[0],st.gate[1],'#ffd75e',7);
      tag(X(st.center[0]),Y(st.center[1])+36, /* v554 well tag below centre, red dot cannot cover it */
        scene==='ironhollow'?'آتش':'چاه','#9fe8ff');
      tag(X(st.gate[0]),Y(st.gate[1])+(st.gate[1]<700?-12:26),'دروازه شهر خاکستر'); /* v657 settlement gate destination named */
    }else if(info&&info.kind==='hub'){
      title='منطقه '+fa(info.r)+' — '+REGIONS[info.r-1].name;
      {const lay=typeof areaLayout==='function'?areaLayout(info.r,0):null;
       if(lay){for(const pts of lay.paths)path(pts,'#77684e',5);
         m.strokeStyle='rgba(255,233,168,.7)';m.lineWidth=3;m.beginPath();
         m.ellipse(X(1024),Y(1043),lay.plazaRx/2048*272,
           lay.plazaRy/2027*184,0,0,7);m.stroke();
         dot(1024,1048,'#ffe9a8',6)}}
      path([[1024,1013],[1024,1780]],'#8a7a5a',8);
      ZONE_GATES.forEach((g,i)=>{dot(g[0],g[1],'#ffd75e',7);
        tag(X(g[0]),Y(g[1])-12,fa(i+1));
        tagSmall(X(g[0]),Y(g[1])+24,REGIONS[info.r-1].zones[i],'#cbb8ff')}); /* v702 full area name on hub gate */
      dot(1024,1780,'#ffd75e',7);tag(X(1024),Y(1780)+24,info.r===1?'برگشت شهر خاکستر':'برگشت منطقه '+fa(info.r-1)); /* v658 hub return destination named */
    }else if(info){
      title='منطقه '+fa(info.r)+' — محدوده '+fa(info.zi)+' — '+REGIONS[info.r-1].zones[info.zi-1]; /* v1199 minimap current area numbered */
      {const lay=typeof areaLayout==='function'?areaLayout(info.r,info.zi):null;
       if(lay){for(const pts of lay.paths)path(pts,'#8a7a5a',7);
         m.strokeStyle='rgba(255,233,168,.7)';m.lineWidth=3;m.beginPath();
         m.ellipse(X(1024),Y(1043),lay.plazaRx/2048*272,
           lay.plazaRy/2027*184,0,0,7);m.stroke();
         dot(1024,1048,'#ffe9a8',6)}
       else path([[1024,1780],[1024,300]],'#8a7a5a',9)}
      dot(1024,1780,'#ffd75e',7);dot(1024,300,'#ffd75e',7);
      tag(X(1024),Y(300)-12,info.zi<5?'محدوده '+fa(info.zi+1):info.r<10?'منطقه '+fa(info.r+1):'پایان');tag(X(1024),Y(1780)+24,'مرکز منطقه '+fa(info.r)); /* v659 zone gates name both destinations */
      if(typeof BOSS_ROOM_POS!=='undefined'){
        dot(BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1],'#c07aff',9);
        tag(X(BOSS_ROOM_POS.mini[0]),Y(BOSS_ROOM_POS.mini[1])-14,'مینی‌باس','#e0b3ff');
        if(info.zi===5){dot(420,470,'#ffcf4d',9);
          tag(X(420),Y(470)-14,'باس','#ffb3b3')}
        if(typeof spawnLiving==='function'){const seen=new Set();for(const e of spawnLiving(info.r,info.zi)){if(e.pack<0||seen.has(e.pack))continue;seen.add(e.pack);dot(e.homeX,e.homeY,'#ff8a5a',4)}}} /* v642 living lairs on zone minimap, hero dot stays unique red */
    }else if(scene==='bossroom'){
      title=bossRoom?(bossRoom.kind==='boss'?'تالار باس':'اتاق مینی‌باس')+' منطقه '+fa(bossRoom.r)+' — محدوده '+fa(bossRoom.zi)+' — '+(bossRoom.def?bossRoom.def.name:''):'اتاق باس'; /* v660 bossroom minimap exact region/area/boss */
      m.strokeStyle=bossRoom&&bossRoom.kind==='boss'?'#ffcf4d':'#c07aff';
      m.lineWidth=5;m.beginPath();
      {const lay=bossRoom&&typeof areaLayout==='function'?
        areaLayout(bossRoom.r,bossRoom.zi,bossRoom.kind):null;
       m.ellipse(X(1024),Y(1050),lay?lay.arenaRx/2048*272:112,
         lay?lay.arenaRy/2027*184:64,0,0,7)}
      m.stroke(); /* v713 arena ellipse + kind colour */
      dot(1024,1740,'#ffd75e',7);
      tag(X(1024),Y(1740)+24,'خروج');
    }else if(scene==='outside'){
      title='بیرون شهر';
      if(typeof DISTRICTS!=='undefined')
        for(let d=1;d<=10;d++){const r=districtRect(d);
          m.fillStyle=DISTRICTS[d-1][1];m.globalAlpha=.72;
          m.fillRect(X(r.x),Y(r.y),X(r.x+r.w)-X(r.x),Y(r.y+r.h)-Y(r.y));
          m.globalAlpha=1}
      path([[OUT_W/2,0],[OUT_W/2,OUT_H]],'#9a7d55',7);
      path([[0,OUT_H/2],[OUT_W,OUT_H/2]],'#9a7d55',7);
      dot(OUT_W/2,OUT_H-420,'#ffd75e',7); /* v995 gate marker on drawn gate base */
      tag(X(OUT_W/2),Y(OUT_H-420)-12,'دروازه شهر خاکستر'); /* v661 outside gate destination named */
      /* v637 outside minimap: every housing district numbered, central
         plaza named, own plot marked so the huge land is navigable */
      if(typeof DISTRICTS!=='undefined')
        for(let d=1;d<=10;d++){const r=districtRect(d);
          tag(X(r.x+r.w/2),Y(r.y+r.h/2)+6,fa(d),'#ffe9a8')}
      dot(OUT_W/2,OUT_H/2,'#7fd4e8',8);
      tag(X(OUT_W/2),Y(OUT_H/2)-14,'میدان مرکزی','#9fe8ff');
      {const cd=Math.min(5,Math.floor(hero.x/(OUT_W/5))+1)+(hero.y<OUT_H/2?0:5),r=districtRect(cd); /* v646 current housing district named on minimap */
       m.strokeStyle='#ffd75e';m.lineWidth=3;m.strokeRect(X(r.x)+2,Y(r.y)+2,X(r.x+r.w)-X(r.x)-4,Y(r.y+r.h)-Y(r.y)-4);
       tagSmall(X(r.x+r.w/2),Y(r.y+r.h/2)+34,DISTRICTS[cd-1][0],'#ffe9a8')}
      if(typeof S!=='undefined'&&S.plot&&typeof plotPos==='function'){
        const pp=plotPos(S.plot.district,S.plot.plot);
        dot(pp.x,pp.y,'#7affa8',9);
        tag(X(pp.x),Y(pp.y)-14,'خانه تو','#7affa8')}
    }else if(scene==='in'){title=curB?curB.name:'داخل ساختمان';
      /* v554 interior schematic, never empty green */
      const z=indoorSize();m.strokeStyle='#d4af37';m.lineWidth=4;
      m.strokeRect(X(70),Y(300),X(z.w-70)-X(70),Y(1690)-Y(300));
      m.fillStyle='#4a3380';m.fillRect(X(z.cx-z.w*.28),Y(1018),X(z.cx+z.w*.28)-X(z.cx-z.w*.28),Math.max(8,Y(1128)-Y(1018))); /* v718 minimap counter = real collision */
      dot(z.keeper[0],z.keeper[1],'#ffd75e',8);tag(X(z.keeper[0]),Y(z.keeper[1])-14,curB?curB.npc:'نگهبان');
      dot(z.cx,1660,'#7affa8',8);tag(X(z.cx),Y(1660)-14,'خروج','#9fe8ff')}
    if(scene!=='in'&&scene!=='outside'&&scene!=='bossroom'){
      /* v389 every minimap square named, labels placed without overlap */
      const placed=[...placedTags]; /* v466 NPC labels avoid gate/fountain tags */
      const labels=placeBuildings().map(b=>({b,x:X(b.x),y:Y(b.y),
        text:({ 'grain-granary':'انبار وارو','grain-farmhouse':'خانه وارو'}[b.id]||b.npc||b.name)}) /* v554 duplicate Varo disambiguated */).sort((a,b)=>a.y-b.y||a.x-b.x);
      for(const b of placeBuildings()){
        m.fillStyle=b.roof||b.acc||'#d4af37';
        m.fillRect(X(b.x)-6,Y(b.y)-6,12,12)}
      m.save();m.font='900 13px '+_miniFont1395; /* v554 minimap names fit edges */m.textAlign='center';
      m.direction='rtl';m.lineWidth=4;
      for(const lb of labels){
        const tw=m.measureText(lb.text).width+6;
        let chosen=null;
        for(const [ox,oy] of [[0,22],[0,-15],[-44,22],[44,22],
            [-44,-15],[44,-15],[0,38],[0,-31],[-64,4],[64,4],[-64,24],[64,24],[-64,-18],[64,-18]]){
          const cx=Math.max(tw/2+3,Math.min(297-tw/2,lb.x+ox));
          const cy=Math.max(47,Math.min(224,lb.y+oy));
          const rect={x0:cx-tw/2,y0:cy-14,x1:cx+tw/2,y1:cy+4};
          if(!placed.some(r=>rect.x0<r.x1&&rect.x1>r.x0&&
              rect.y0<r.y1&&rect.y1>r.y0)){chosen={cx,cy,rect};break}}
        if(!chosen){let best=null,bestOv=1e18;for(const [ox,oy] of [[0,22],[0,-15],[-44,22],[44,22],[-64,4],[64,4],[0,38],[0,-31]]){const cx=Math.max(tw/2+3,Math.min(297-tw/2,lb.x+ox)),cy=Math.max(47,Math.min(224,lb.y+oy)),rect={x0:cx-tw/2,y0:cy-14,x1:cx+tw/2,y1:cy+4};let ov=0;for(const r of placed)ov+=Math.max(0,Math.min(rect.x1,r.x1)-Math.max(rect.x0,r.x0))*Math.max(0,Math.min(rect.y1,r.y1)-Math.max(rect.y0,r.y0));if(ov<bestOv){bestOv=ov;best={cx,cy,rect}}}chosen=best} /* v466 least-overlap fallback, never blind overlap */
        placed.push(chosen.rect);
        m.strokeStyle='rgba(10,8,20,.92)';
        m.strokeText(lb.text,chosen.cx,chosen.cy);
        m.fillStyle='#e8dcc4';m.fillText(lb.text,chosen.cx,chosen.cy)}
      m.restore()}
    /* v389 title shrinks to fit instead of clipping at the frame */
    m.save();let tfs=19;m.direction='rtl';m.textAlign='center';
    m.font='900 '+tfs+'px '+_miniFont1395;
    while(tfs>11&&m.measureText(title).width>286){
      tfs--;m.font='900 '+tfs+'px '+_miniFont1395}
    m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.92)';
    m.strokeText(title,150,24);m.fillStyle='#ffe9a8';
    m.fillText(title,150,24);m.restore();
  }
  const m=el.getContext('2d');
  m.drawImage(_miniStatic389,0,0); /* v389 static layer cached; only the dot moves */
  { /* v554 hero dot also inside buildings */
    m.fillStyle='#ff5a5a';m.beginPath();
    /* v318 red dot clamped inside the minimap frame, never outside */
    m.arc(Math.max(23,Math.min(277,X(hero.x))),
      Math.max(47,Math.min(213,Y(hero.y))),9,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=3;m.stroke()}
  if(scene==='in'&&typeof curB!=='undefined'&&curB){const z=indoorSize(),gp=z.guest,
    gc=(T*.085+B.indexOf(curB)*.19)%1,gt=gc<.4?gc/.4:gc<.58?1:1-(gc-.58)/.42,
    ge=gt*gt*(3-2*Math.min(1,Math.max(0,gt))),gx=gp[0]+(ge-.5)*132;
    m.fillStyle='#cbb8ff';m.beginPath();m.arc(X(gx),Y(gp[1]),6,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=2;m.stroke()} /* v718 guest dot moves with guest */
  if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom){ /* v702 moving boss dot, not fixed door point */
    m.fillStyle=bossRoom.kind==='boss'?'#ffcf4d':'#c07aff';m.beginPath();
    m.arc(Math.max(23,Math.min(277,X(bossRoom.x))),
      Math.max(47,Math.min(213,Y(bossRoom.y))),8,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=3;m.stroke() /* v713 boss dot != hero red */}};

/* --- building fade only when the hero is really behind the sprite body,
   not in the open yard beside it; readable alpha, hero stays visible. --- */
drawBuildingFront=function(b){
  const city=scene==='city'&&CITY_BUILDING_CELL[b.id]!==undefined;
  const settle=!!SETTLEMENTS[scene]&&
    SETTLE_BUILDING_CELL[b.id]!==undefined;
  if(!city&&!settle)return;
  const atlas=city?cityBuildingsAtlas:settlementBuildingsAtlas;
  if(!plateReady(atlas)){drawBuildingFallback(b);return}
  const cell=city?CITY_BUILDING_CELL[b.id]:SETTLE_BUILDING_CELL[b.id];
  const box=cityBuildingBox(b);
  const behind=hero.y<box.baseY-6&&hero.y>box.y+box.h*.30&& /* v706 fade only truly behind base */
    hero.x>box.x+box.w*.16&&hero.x<box.x+box.w*.84;
  x.save();
  x.fillStyle='rgba(0,0,0,.20)';x.beginPath();
  x.ellipse(b.x,box.baseY+5,box.w*.42,12,0,0,7);x.fill();
  if(behind)x.globalAlpha=.38; /* v650 hero never disappears behind clinic/building */
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low'; /* v389 building atlas smoothing was a frame cost */
  /* v706 alpha bbox bottom is cell y=374; shift down so the sprite feet
     land exactly on baseY instead of floating above its shadow. */
  x.drawImage(atlas,(cell%4)*384+4,Math.floor(cell/4)*384+4,376,376,
    box.x,box.y+box.h*10/376,box.w,box.h);
  x.restore()};

/* --- wall/gate: wall sprite is already isometric-diagonal, so rotate
   only part-way and overlap segments (no floating diagonal gaps);
   gate arches keep square aspect (no flat squashed arch). --- */
const _drawCityEntity309=drawCityEntity;
drawCityEntity=function(cell,px,py,w,h,rot){
  if(cell===4)_drawCityEntity309(cell,px,py,w+78,112,(rot||0)*.45); /* v319 wall segments overlap, no floating gaps */
  else if(cell===6)_drawCityEntity309(cell,px,py,196,196,0);
  else if(cell===7)_drawCityEntity309(cell,px,py,176,176,0);
  else _drawCityEntity309(cell,px,py,w,h,rot)};

/* --- settlement well: big, grounded, labelled above the roof, never
   invisible and never the city fountain. --- */
drawSettlementCentre=function(st){
  if(scene==='ironhollow'){
    x.save();x.translate(st.center[0],st.center[1]+70);
    x.fillStyle='rgba(0,0,0,.42)';x.beginPath();
    x.ellipse(6,8,118,30,0,0,7);x.fill();
    x.strokeStyle='#5d5148';x.lineWidth=17;x.beginPath();
    x.ellipse(0,0,104,34,0,0,7);x.stroke();
    x.strokeStyle='#6b4a2c';x.lineWidth=15;x.lineCap='round';
    for(const a of[-.5,.15,.75]){x.beginPath();
      x.moveTo(Math.cos(a)*-72,Math.sin(a)*-18);
      x.lineTo(Math.cos(a)*72,Math.sin(a)*18);x.stroke()}
    for(let i=0;i<3;i++){
      const fx=(i-1)*34,fh=86+Math.sin(T*7+i*2.1)*16-i*10;
      const gr=x.createRadialGradient(fx,-fh*.45,4,fx,-fh*.45,58);
      gr.addColorStop(0,'rgba(255,220,120,.95)');
      gr.addColorStop(.45,'rgba(255,128,42,.75)');
      gr.addColorStop(1,'rgba(255,80,20,0)');
      x.fillStyle=gr;x.beginPath();
      x.ellipse(fx,-fh*.45,34,fh*.58,Math.sin(T*5+i)*.12,0,7);x.fill()}
    x.restore();
    if(dist(hero.x,hero.y,st.center[0],st.center[1])<620)
      label(st.center[0],st.center[1]-150,st.centerLabel,'#ffb04a',20,true);
    return}
  const cx=st.center[0],cy=st.center[1]+30; /* v318 basin on its collision ellipse, no invisible wall north / water south */
  x.save();x.translate(cx,cy);
  x.fillStyle='rgba(0,0,0,.40)';x.beginPath();
  x.ellipse(6,10,124,32,0,0,7);x.fill();
  x.fillStyle=scene==='rootwood'?'#5d6658':'#7a6a52';x.beginPath();
  x.ellipse(0,0,118,40,0,0,7);x.fill();
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=4;x.beginPath();
  x.ellipse(0,0,118,40,0,0,7);x.stroke();
  x.fillStyle='#274b57';x.beginPath();
  x.ellipse(0,-8,92,28,0,0,7);x.fill();
  x.fillStyle='rgba(190,235,255,.35)';
  for(let i=0;i<10;i++){const px=-64+((i*41+T*18)%128),py=-16+((i*17)%18);
    x.beginPath();x.ellipse(px,py,6,1.8,0,0,7);x.fill()}
  /* v318 stone rim segments around the basin */
  x.strokeStyle='rgba(210,200,180,.55)';x.lineWidth=7;
  for(let i=0;i<9;i++){const a0=i/9*Math.PI*2;
    x.beginPath();x.ellipse(0,0,112,37,0,a0,a0+.55);x.stroke()}
  x.strokeStyle='#5d4026';x.lineWidth=14;x.lineCap='round';
  x.beginPath();x.moveTo(-104,10);x.lineTo(-104,-132);
  x.moveTo(104,10);x.lineTo(104,-132);x.stroke();
  x.lineWidth=12;x.beginPath();x.moveTo(-100,-132);x.lineTo(100,-132);x.stroke();
  x.fillStyle=scene==='rootwood'?'#2e5238':'#8a6a2e';x.beginPath();
  x.moveTo(-110,-130);x.lineTo(0,-184);x.lineTo(110,-130);
  x.lineTo(88,-114);x.lineTo(-88,-114);x.closePath();x.fill();
  x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.beginPath();
  x.moveTo(-110,-130);x.lineTo(0,-184);x.lineTo(110,-130);x.stroke();
  x.strokeStyle='#d8c9a8';x.lineWidth=3;x.beginPath();
  x.moveTo(0,-132);x.lineTo(0,-64);x.stroke();
  x.fillStyle='#6b4a2c';x.beginPath();
  x.moveTo(-25,-64);x.lineTo(25,-64);x.lineTo(18,-24);
  x.lineTo(-18,-24);x.closePath();x.fill();
  x.fillStyle='#3d6b74';x.fillRect(-22,-64,44,8);
  x.restore();
  if(dist(hero.x,hero.y,st.center[0],st.center[1])<620)
    label(cx,cy-224,scene==='rootwood'?'چاه روت‌وود':'چاه گرین‌فیلد','#9fe8ff',20,true)}; /* v318 short sign; full action stays on the button */

/* --- volumetric fallback while a building atlas loads: side wall, roof
   shading, foundation and windows, not a flat cartoon card. --- */
drawBuildingFallback=function(b){
  const box=cityBuildingBox(b),w=box.w,h=box.h;
  const behind=hero.y<box.baseY+6&&hero.y>box.y+h*.30&&
    hero.x>box.x+w*.16&&hero.x<box.x+w*.84;
  x.save();if(behind)x.globalAlpha=.38;
  x.fillStyle='rgba(0,0,0,.26)';x.beginPath();
  x.ellipse(b.x+8,box.baseY+5,w*.46,13,0,0,7);x.fill();
  /* side wall */
  x.fillStyle='rgba(0,0,0,.22)';x.beginPath();
  x.moveTo(box.x+w*.84,box.y+h*.40);x.lineTo(box.x+w*.96,box.y+h*.30);
  x.lineTo(box.x+w*.96,box.baseY-12);x.lineTo(box.x+w*.84,box.baseY);
  x.closePath();x.fill();
  /* front wall + foundation */
  x.fillStyle=b.wall||'#e8dcc4';x.beginPath(); /* v618 tapered loading walls */
  x.moveTo(box.x+w*.10,box.baseY);x.lineTo(box.x+w*.16,box.y+h*.40);x.lineTo(box.x+w*.82,box.y+h*.40);x.lineTo(box.x+w*.88,box.baseY);x.closePath();x.fill();
  x.fillStyle='rgba(70,58,44,.85)';x.beginPath();x.moveTo(box.x+w*.08,box.baseY);x.lineTo(box.x+w*.13,box.baseY-18);x.lineTo(box.x+w*.85,box.baseY-18);x.lineTo(box.x+w*.90,box.baseY);x.closePath();x.fill();
  x.fillStyle='rgba(255,242,196,.35)';for(let sx=box.x+w*.18;sx<box.x+w*.82;sx+=34){x.beginPath();x.ellipse(sx,box.baseY-8,13,5,0,0,7);x.fill()}
  x.strokeStyle='rgba(90,64,40,.35)';x.lineWidth=3;for(let ty=box.y+h*.48;ty<box.baseY-24;ty+=30){x.beginPath();x.moveTo(box.x+w*.15,ty);x.quadraticCurveTo(b.x,ty+7,box.x+w*.83,ty);x.stroke()}
  /* roof with ridge shading */
  x.fillStyle=b.roof||'#5a4632';x.beginPath();
  x.moveTo(box.x+w*.04,box.y+h*.42);x.lineTo(b.x,box.y+h*.06);
  x.lineTo(box.x+w*.92,box.y+h*.42);x.lineTo(box.x+w*.82,box.y+h*.50);
  x.lineTo(box.x+w*.14,box.y+h*.50);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.18)';x.beginPath();
  x.moveTo(box.x+w*.04,box.y+h*.42);x.lineTo(b.x,box.y+h*.06);
  x.lineTo(b.x,box.y+h*.50);x.lineTo(box.x+w*.14,box.y+h*.50);
  x.closePath();x.fill();
  /* entrance arch, part of the body, no separate door shape */
  x.fillStyle='#2c2016';x.beginPath();
  x.moveTo(b.x-25,box.baseY);x.lineTo(b.x-25,box.baseY-72);
  x.quadraticCurveTo(b.x,box.baseY-102,b.x+25,box.baseY-72);
  x.lineTo(b.x+25,box.baseY);x.closePath();x.fill();
  /* warm windows */
  x.fillStyle='#ffd75e';
  for(const dx of[-w*.28,w*.28])x.fillRect(b.x+dx-16,box.y+h*.56,32,42);
  x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=3;
  for(const dx of[-w*.28,w*.28])x.strokeRect(b.x+dx-16,box.y+h*.56,32,42);
  x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillText(b.icon||'🏠',b.x,box.y+h*.34);
  x.restore()};

/* --- narrower building collision band + wider entrance notch, so a key
   tap beside guard/stall/building slides instead of sticking. --- */
colBuilding=function(px,py,b){const box=cityBuildingBox(b); /* v693 collision = visible sprite front, no invisible east wall / walk-through sides */
  if(px<box.x+18||px>box.x+box.w-18||py<b.y-8||py>b.y+44)return false;
  if(Math.abs(px-(typeof entranceX==='function'?entranceX(b):b.x))<52&&py>b.y+8)return false; /* v705 notch at measured door */
  return true};

/* preload the settlement atlas while approaching a settlement gate, so
   houses are painted on entry instead of the fallback card */
setInterval(()=>{try{
  if(document.hidden)return;
  if(scene==='city'&&!authOpen&&
    GATES.some(g=>g.id!=='north'&&dist(hero.x,hero.y,g.x,g.y)<460))
    plateReady(settlementBuildingsAtlas);
}catch(e){}},3000); /* v1238 preload poll batched */

window.__liveFaults309={
  badgeCacheBust:true,authHudHiddenUntilEnter:true,
  fpsFloor:.3,canvasBudgetLarge:430000,
  worldMapTwoRows:true,settlementNamesCurrent:true,
  minimapHiResNamed:true,minimapDotPrompt:true,
  signCap:22,signRtl:true,heroRingSolid:true,
  fountainNoScratchArcs:true,wallOverlap:true,gateSquare:true,
  buildingFadeNarrow:true,fadeAlpha:.68,
  settlementReturnAtGate:true,wellVisible:true,
  buildingFallbackVolumetric:true,buildingCollisionNarrow:true,
  joystickCardinalSnap:.46,panelOpensAtTop:true,
  richCityDesignApplied:false,newSql:false,extraButton:false};
