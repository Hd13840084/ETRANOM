/* v303 live-fault fixes from the v290-v302 browser check.
   Visual named world map (no travel/teleport button: movement stays
   walk-through-gates), named minimap labels, periodic safe position
   persistence. Badge/cache, FPS adaptation, hero ring, fountain water,
   ground seams, readable fade, key-tap simulation steps, screen-true
   joystick, reload restore and auto-login retry are fixed at their
   roots in index.html and the earlier scene files.
   No extra button, no new SQL, Eron resources untouched, and the
   unapproved rich-city design v291 is NOT applied. */

/* --- visual world map: city, 3 settlements, gates/routes, outside
   housing and the 10 danger regions with all 50 named areas. --- */
function worldMapHtml303(){
  const info=typeof sceneInfo==='function'?sceneInfo():null;
  const curRegion=info?info.r:0;
  const node=(cx,cy,r,fill,stroke,icon,name,sub,active)=>`
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"
        stroke="${active?'#ff5a5a':stroke}" stroke-width="${active?5:3}"/>
      <text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="25">${icon}</text>
      <text x="${cx}" y="${cy+r+19}" text-anchor="middle" font-size="16"
        font-weight="800" fill="#ffe9a8">${name}</text>
      ${sub?`<text x="${cx}" y="${cy+r+38}" text-anchor="middle" font-size="12"
        fill="#cbb8ff">${sub}</text>`:''}
      ${active?`<circle cx="${cx+r*.72}" cy="${cy-r*.72}" r="8" fill="#ff5a5a"
        stroke="#fff" stroke-width="2.5"/>`:''}
    </g>`;
  const regionNodes=REGIONS.map((r,i)=>{
    const cx=64+i*70,cy=82,active=curRegion===r.n;
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="27" fill="#2a2438"
        stroke="${active?'#ff5a5a':'#d4af37'}" stroke-width="${active?5:2.5}"/>
      <text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="19">${r.icon}</text>
      <text x="${cx}" y="${cy+17}" text-anchor="middle" font-size="12"
        font-weight="800" fill="#ffe9a8">${fa(r.n)}</text>
      <text x="${cx}" y="${cy+48}" text-anchor="middle" font-size="11" textLength="66" lengthAdjust="spacingAndGlyphs"
        fill="#e8dcc4">${r.name}</text>
      <text x="${cx}" y="${cy+64}" text-anchor="middle" font-size="10"
        fill="#9fe8ff">سطح ${fa((r.n-1)*10+1)}-${fa(r.n*10)}</text>
      ${active?`<circle cx="${cx+20}" cy="${cy-20}" r="7" fill="#ff5a5a"
        stroke="#fff" stroke-width="2"/>`:''}
    </g>`}).join('');
  const svg=`<svg viewBox="0 0 760 560" style="width:100%;height:auto;display:block"
    role="img" aria-label="نقشه جهان اترانوم">
    <defs><linearGradient id="wm303" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#241a3d"/><stop offset=".55" stop-color="#1d3326"/>
      <stop offset="1" stop-color="#2c4632"/></linearGradient></defs>
    <rect x="4" y="4" width="752" height="552" rx="22" fill="url(#wm303)"
      stroke="#d4af37" stroke-width="3"/>
    <text x="380" y="34" text-anchor="middle" font-size="19" font-weight="900"
      fill="#ffe9a8">🌌 مناطق خطر — از دروازه شمالی، منطقه به منطقه</text>
    <path d="M64 82 L694 82" stroke="#8a7a5a" stroke-width="7"
      stroke-linecap="round" stroke-dasharray="2 12"/>
    ${regionNodes}
    <path d="M380 190 L380 258" stroke="#ffd75e" stroke-width="8" stroke-linecap="round"/>
    <text x="398" y="228" font-size="14" fill="#ffe9a8">دروازه شمالی</text>
    <path d="M380 342 L380 424" stroke="#c9b489" stroke-width="8" stroke-linecap="round"/>
    <path d="M172 300 L298 300 M462 300 L588 300" stroke="#c9b489"
      stroke-width="8" stroke-linecap="round"/>
    <path d="M430 338 C520 380 560 404 606 438" stroke="#9a7d55"
      stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="12 8"/>
    <text x="380" y="392" text-anchor="middle" font-size="13" fill="#ffe9a8">دروازه جنوبی</text>
    <text x="235" y="286" text-anchor="middle" font-size="13" fill="#ffe9a8">دروازه غربی</text>
    <text x="525" y="286" text-anchor="middle" font-size="13" fill="#ffe9a8">دروازه شرقی</text>
    ${node(380,300,42,'#3a2a18','#ffd75e','🏰','شهر خاکستر','فواره کریستال',scene==='city')}
    ${node(130,300,34,'#24402c','#7affa8','🌲','روت‌وود','چاه روت‌وود',scene==='rootwood')}
    ${node(630,300,34,'#3a3438','#ffb04a','⛏️','آیرون‌هالو','آتش مرکزی',scene==='ironhollow')}
    ${node(380,466,34,'#4a4020','#ffd75e','🌾','گرین‌فیلد','چاه گرین‌فیلد',scene==='grainfield')}
    ${node(630,466,34,'#2c3a24','#9fe8a8','🏡','بیرون شهر','۱۰ منطقه خانه',scene==='outside')}
    <text x="380" y="548" text-anchor="middle" font-size="13" fill="#cbb8ff">
      نقطه قرمز جای توست؛ سفر با راه رفتن از دروازه‌هاست، نه با دکمه سفر.</text>
  </svg>`;
  const zones=REGIONS.map(r=>`<div class="item">${r.icon} <b>منطقه ${fa(r.n)} — ${r.name}</b>
    (سطح ${fa((r.n-1)*10+1)} تا ${fa(r.n*10)})<br>${
    r.zones.map((z,i)=>fa(i+1)+'. '+z).join(' &nbsp; ')}</div>`).join('');
  return '<h2>🌍 نقشه جهان</h2><div class="sub">شهر خاکستر، هر ۳ آبادی، بیرون شهر و هر ۱۰ منطقه جدا با ۵۰ محدوده جدا؛ از دروازه‌ها راه برو و وارد شو.</div>'
    +svg+zones+closeBtn;
}
showMap=function(){openPanel(worldMapHtml303())};

/* --- named minimap labels over the cached schematic --- */
const _drawMini303=drawMini;
drawMini=function(){
  _drawMini303();
  const el=document.getElementById('miniCv');
  if(!el)return;
  const m=el.getContext('2d'),sz=sceneSize();
  const X=v=>15+v/sz.w*120,Y=v=>18+v/sz.h*94;
  const tag=(px,py,text,color)=>{
    m.save();m.font='900 8.5px Vazirmatn,Tahoma';m.textAlign='center';
    m.lineWidth=3;m.strokeStyle='rgba(10,8,20,.92)';
    m.strokeText(text,px,py);m.fillStyle=color||'#ffe9a8';
    m.fillText(text,px,py);m.restore()};
  if(scene==='city'){
    tag(X(FOUNTAIN.x),Y(FOUNTAIN.y)-7,'فواره','#9fe8ff');
    tag(X(1024),Y(340)-5,'شمال');
    tag(X(1024),Y(1680)+13,'جنوب');
    tag(X(266)+13,Y(1040)+3,'غرب');
    tag(X(1782)-13,Y(1040)+3,'شرق');
  }else if(SETTLEMENTS[scene]){
    const st=SETTLEMENTS[scene];
    tag(X(st.center[0]),Y(st.center[1])-7,
      scene==='ironhollow'?'آتش':'چاه','#9fe8ff');
    tag(X(st.gate[0]),Y(st.gate[1])+(st.gate[1]<700?-6:13),'دروازه');
    tag(75,110,st.name);
  }else{
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(info&&info.kind==='hub'){
      ZONE_GATES.forEach((g,i)=>tag(X(g[0]),Y(g[1])-6,fa(i+1)));
      tag(X(1024),Y(1780)+13,'برگشت');
    }else if(info){
      tag(X(1024),Y(300)-6,'خروج');
      tag(X(1024),Y(1780)+13,'ورودی');
      if(typeof BOSS_ROOM_POS!=='undefined')
        tag(X(BOSS_ROOM_POS.mini[0]),Y(BOSS_ROOM_POS.mini[1])-7,'مینی‌باس','#e0b3ff');
    }else if(scene==='outside'){
      tag(75,110,'بیرون شهر');
      tag(X(OUT_W/2),Y(OUT_H-600)-6,'دروازه');
    }else if(scene==='bossroom'){
      tag(X(1024),Y(470)-8,'باس','#ffb3b3');
      tag(X(1024),Y(1740)+13,'خروج');
    }
  }
};

/* --- periodic position persistence: local every 3s when moved,
   full save (cloud schedule) every 30s. Never during fresh start,
   battle, interior or boss room (stampPosition guards those). --- */
let _pos303={scene:'',x:0,y:0,lastSave:Date.now()};
setInterval(()=>{
  try{
    if(authOpen||window.__etranomFreshStart||!currentUser)return;
    if(scene==='in'||scene==='bossroom'||battle||entranceAnim)return;
    const moved=_pos303.scene!==scene
      ||Math.hypot(hero.x-_pos303.x,hero.y-_pos303.y)>40;
    if(!moved)return;
    stampPosition();
    try{localStorage.setItem('etranom-ashcity-v118',JSON.stringify(S))}catch(e){}
    _pos303={scene,x:hero.x,y:hero.y,lastSave:_pos303.lastSave};
    if(Date.now()-_pos303.lastSave>30000){
      _pos303.lastSave=Date.now();save();
    }
  }catch(e){}
},3000);

window.__liveFaults303={
  badgeBoundedRetryCleanUrl:true,
  fpsLargeScreenLightStart:true,fpsFloor:.12,canvasBudgetLarge:240000,
  visualNamedWorldMap:true,travelTeleportButton:false,
  namedMinimapLabels:true,
  heroRingSolidHighContrast:true,interactionRingDashed:true,
  fountainBrokenArcWaves:true,wellBrokenArcWaves:true,
  mirroredGroundPatterns:true,softPathEdges:true,noTileGridStrokes:true,
  fadeAlpha:{building:.58,stall:.60,gate:.60,wall:.62},
  envContactShadowOnly:true,
  keyTapSimulationSteps:18,
  joystickScreenTrueCardinalSnap:true,joystickDeadzone:.14,
  reloadPositionRestore:true,positionAccountGuard:true,
  autoLoginRetryNoTransientSignOut:true,
  richCityDesignApplied:false,newSql:false,extraButton:false};
