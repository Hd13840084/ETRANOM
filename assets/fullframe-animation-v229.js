/* v229 full-frame animation (Eron approved 2026-12-23): no medallion/circle,
   transparent full-body monster sprites, 16-phase slice-warp in-between motion
   for hero/NPC/monsters at display rate, no live hue filter, FPS stats. */
const monsterVariantAtlases={};
function monsterVariantAtlas(r){if(!monsterVariantAtlases[r])monsterVariantAtlases[r]=loadPlate(new Image(),'assets/monsters-r'+r+'-variant-v229.webp');return monsterVariantAtlases[r]}
/* correct atlas layout: zones 1-4 five cells, zone 5 six cells incl. boss */
function monsterCellRect(cell){const zi=Math.floor(cell/6),mi=cell%6;return{x:mi*200+7,y:zi*200+7,w:186,h:186}}
/* v1180 deep full-body gait: the final painted monster renderer and
   hero/NPC drawFrame previously bypassed leg bands (whole-picture blit /
   generic sway), so arms never counter-swung and feet could slide.
   One articulated band renderer now drives head, chest, hips, both
   arms and both legs (four legs for quadruped/reptile/winged bodies);
   the stance foot stays planted at the ground point, the swing foot
   lifts, arms oppose the same-side leg, idle breathes with feet down. */
function bodyGait1180(phase,moving,run,size){
  const a=phase*Math.PI*2,stride=size*(run?.19:.16), /* v1193 stance foot tracks ground, no slide */
    lift=size*(run?.062:.045);
  const foot=k=>{const q=a+k*Math.PI;return{
    dx:moving?Math.sin(q)*stride:0,
    lift:moving?Math.max(0,Math.cos(q))*lift:0,
    planted:!moving||Math.cos(q)<=0}};
  const left=foot(0),right=foot(1);
  const arm=f=>({dx:moving?-f.dx*.72:Math.sin(a)*size*.006,
    lift:moving?Math.max(0,-Math.cos(a+(f===left?0:Math.PI)))*size*.018:0});
  return{left,right,armL:arm(left),armR:arm(right),
    hip:moving?Math.sin(a)*size*.018:0,
    chest:moving?-Math.sin(a)*size*.026:Math.sin(a)*size*.006,
    head:moving?-Math.sin(a-.7)*size*.032:Math.sin(a-.7)*size*.008,
    bob:moving?Math.abs(Math.sin(a))*size*(run?.042:.034):0,
    lean:moving?(run?size*.030:size*.014):0};}
function drawBodyBandsCore1180(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,run,lean,style,ctx,groundDrop){
  const g=ctx||x,bands=16,bh=sh/bands,dbh=dh/bands,
    gait=bodyGait1180(phase,moving,run,dw),
    quad=style==='quadruped'||style==='reptile'||style==='winged';
  const swayAt=v=>v<.34?gait.head*(1-v/.34)+gait.chest*(v/.34):
    v<.68?gait.chest+(gait.hip-gait.chest)*((v-.34)/.34):
    gait.hip*(1-(v-.68)/.32);
  for(let i=0;i<bands;i++){const v=i/(bands-1),sway=swayAt(v)+(lean||0)*(1-v);
    if(v<.68){
      g.drawImage(img,sx,sy+i*bh,sw,bh+1,dx+sway,dy+i*dbh,dw,dbh+1);
      if(!quad&&v>=.30){/* arm strips counter-swing over the torso sides */
        const q=(v-.30)/.38;
        for(const[k,arm]of[[0,gait.armL],[1,gait.armR]]){
          const aw=sw*.20;
          g.drawImage(img,sx+k*sw*.80,sy+i*bh,aw,bh+1,
            dx+k*dw*.80+sway+arm.dx*q,dy+i*dbh-arm.lift*q,dw*.20,dbh+1);}}
    }else{/* legs: halves (biped) or quarters (quadruped diagonal pairs) */
      const q=(v-.68)/.32,parts=quad?4:2;
      for(let k=0;k<parts;k++){
        const f=quad?(k===0||k===3?gait.left:gait.right):
          (k===0?gait.left:gait.right);
        const legSway=sway+(f.dx-gait.hip)*q;
        g.drawImage(img,sx+k*sw/parts,sy+i*bh,sw/parts,bh+1,
          dx+k*dw/parts+legSway,dy+i*dbh-f.lift*q+(groundDrop||0)*q,dw/parts,dbh+1);}}}
  return gait;}

const _bodyBandCache1180=new Map();
function drawBodyBands1180(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,run,lean,style,ctx,groundDrop){
  if(ctx||typeof document==='undefined')
    return drawBodyBandsCore1180(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,run,lean,style,ctx,groundDrop);
  const ph16=Math.round((((phase%1)+1)%1)*8)%8; /* v1193 8 phases: cache hits, FPS */
  /* v1228 live v1227 FPS4-8 measured root: exact dw/dh + ground/4 +
     lean/6 fragmented the band cache (frame6 x phase8 x ground x size
     per body), so first movement built a burst of 16-band canvases and
     steady play kept rebuilding evicted ones. Size quantizes to 4px
     (blit scales back to exact dw/dh), ground to 6, lean to 8. */
  const qw1228=Math.max(8,Math.round(dw/4)*4),qh1228=Math.max(8,Math.round(dh/4)*4);
  const leanQ1193=Math.round((lean||0)/8)*8,groundQ1193=Math.round((groundDrop||0)/6)*6;
  /* v1229 live v1228 FPS3-10 measured scale root: backing canvas is
     ~0.48px per world px on large screens, yet band canvases were
     built at full world size and downsampled every blit. Build at
     the backing scale bucket; gait/body size unchanged. */
  const bpw1229=((typeof viewBox!=='undefined'&&viewBox&&viewBox.z)||1)*
    ((typeof DPR!=='undefined'&&DPR)||1);
  const bs1229=1; /* v1232 live v1231 e spikes 22-57 once115 + centre soft: backing-scale bucket flips (.5/.75/1) invalidated every band canvas at once and rebuilt in bursts; band cache is always full-res sharp, one key per body/phase */
  if(!img._bid1249)img._bid1249=(window.__bid1249=(window.__bid1249||0)+1);
  const key=img._bid1249+'|'+sx+'|'+sy+'|'+sw+'|'+sh+'|'+ /* v1249 short numeric body key, no long src string per body per frame */
    qw1228+'|'+qh1228+'|'+ph16+'|'+(moving?1:0)+
    (run?1:0)+'|'+leanQ1193+'|'+style+'|'+groundQ1193+'|'+bs1229;
  let cv=_bodyBandCache1180.get(key);
  const prof1228=window.__bandProfile1228||(window.__bandProfile1228={builds:0,hits:0});
  if(cv)prof1228.hits++; /* v1249 no LRU delete/set churn per body per frame */
  if(!cv){/* v1232 entity spike root: entering a crowd built a burst
     of 16-band canvases in one frame (e115). At most 2 builds per
     16ms; excess misses draw the exact bands direct (no canvas
     alloc) and build on a later frame, gait/phase unchanged. */
    const _now1232=typeof performance!=='undefined'?performance.now():0;
    if(_now1232-(prof1228._win1232||0)>=16){prof1228._win1232=_now1232;prof1228._n1232=0}
    if((prof1228._n1232=(prof1228._n1232||0)+1)>2){
      prof1228.deferred1232=(prof1228.deferred1232||0)+1;
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
      return drawBodyBandsCore1180(img,sx,sy,sw,sh,dx,dy,dw,dh,ph16/8,
        moving,run,leanQ1193,style,null,groundQ1193)}
    prof1228.builds++;cv=document.createElement('canvas');
    const pad=Math.ceil(qw1228*.16+Math.abs(leanQ1193)+8);
    cv.width=Math.ceil((qw1228+pad*2)*bs1229);
    cv.height=Math.ceil((qh1228+groundQ1193+10)*bs1229);
    cv._pad=pad;cv._qw=qw1228;cv._qh=qh1228;cv._bs1229=bs1229;
    const g=cv.getContext('2d');g.scale(bs1229,bs1229);
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium'; /* v1232 band build cost */
    drawBodyBandsCore1180(img,sx,sy,sw,sh,pad,5,qw1228,qh1228,ph16/8,
      moving,run,leanQ1193,style,g,groundQ1193);
    while(_bodyBandCache1180.size>=512)
      _bodyBandCache1180.delete(_bodyBandCache1180.keys().next().value);
    _bodyBandCache1180.set(key,cv)}
  x.drawImage(cv,dx-cv._pad*(dw/cv._qw),dy-5*(dh/cv._qh),
    cv.width/(cv._bs1229||1)*(dw/cv._qw),
    cv.height/(cv._bs1229||1)*(dh/cv._qh));
  return bodyGait1180(phase,moving,run,dw);}
function drawSpriteBands(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,amp,lean){
  drawBodyBands1180(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,
    amp>dw*.012,amp>dw*.030,lean||0,'humanoid');}
function monsterGait1160(phase,moving,size){
  const g=bodyGait1180(phase,moving,false,size);
  return{left:g.left,right:g.right,armL:g.armL,armR:g.armR,
    hip:g.hip,chest:g.chest,head:g.head,bob:g.bob};}
function drawMonsterBands1160(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,lean,style,groundDrop){
  return drawBodyBands1180(img,sx,sy,sw,sh,dx,dy,dw,dh,phase,moving,
    false,lean||0,style||'humanoid',null,groundDrop||0);}
function drawMonsterFull(def,px,py,size,dir,phase,state,alert){
  const img=def.variant?monsterVariantAtlas(def.region):def.atlas;
  if(!img||!plateReady(img))return false;
  const rc=monsterCellRect(def.cell),moving=state==='roam'||state==='chase'||state==='return';
  const gait1160=monsterGait1160(phase,moving,size);
  const bob=moving?gait1160.bob:Math.sin(T*2+phase)*size*.012;
  const squash=1+(moving?-Math.cos(phase*Math.PI*4)*.016:Math.sin(T*2+phase)*.006);
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,'+(.58-Math.min(.2,bob/size*2.2))+')';x.beginPath();
  x.ellipse(0,5,size*.30*(2-squash)*(1-bob/size*.5),size*.085,0,0,7);x.fill(); /* v1189 tighter contact shadow under the feet, never a detached oval */
  for(const[k1189,f]of[gait1160.left,gait1160.right].entries()){x.fillStyle='rgba(0,0,0,'+(f.planted?.5:.26)+')';x.beginPath();x.ellipse(moving?f.dx:(k1189?size*.10:-size*.10),6,size*.11,size*.034,0,0,7);x.fill()} /* v1189 idle foot shadows sit under each foot, not one centre oval */
  x.scale(1,squash);
  drawMonsterBands1160(img,rc.x,rc.y,rc.w,rc.h,-size/2,-size-bob,size,size,
    phase,moving,(state==='chase'?size*.05:0),
    typeof monsterCategory==='function'?monsterCategory(def):'humanoid',bob);
  x.restore();return true}
drawMonsterSprite=function(def,px,py,size){
  return drawMonsterFull(def,px,py,size*1.18,1,T*.55,'idle',0)};
function visibleMonsterFallback1183(e,size,moving){
  /* v1183 Eron: monster design/character disappeared. While either
     atlas loads (or a renderer faults) a full designed body stays
     visible: head, torso, arms/legs or quadruped legs, tail/wings,
     horns and eyes, animated by the same gait. Never name-only,
     never an invisible monster, never a picture in a circle. */
  const def=e.def||{},cat=typeof monsterCategory==='function'?
    monsterCategory(def):'humanoid';
  const gait=bodyGait1180(e.phase,moving,e.state==='chase',size);
  const bob=moving?gait.bob:Math.sin(T*2+e.phase)*size*.012;
  const cols=['#5a3a5e','#3a5e4a','#6e3a2a','#2a5e7a','#7a5a2a'];
  const body=cols[Math.abs((def.region||1)*3+(def.slot||0))%cols.length];
  x.save();x.translate(e.x,e.y);x.scale(e.dir||1,1);
  x.globalAlpha=1;
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  for(const f of[gait.left,gait.right]){x.fillStyle='rgba(0,0,0,'+
    (f.planted?.52:.26)+')';x.beginPath();
    x.ellipse(moving?f.dx:(f===gait.left?-size*.10:size*.10),6,
      size*.13,size*.038,0,0,7);x.fill()}
  x.translate(gait.hip,-bob);x.lineCap='round';
  const quad=cat==='quadruped'||cat==='reptile'||cat==='winged';
  x.strokeStyle=body;
  if(quad){
    x.lineWidth=size*.13;
    for(const[k,f]of[[0,gait.left],[1,gait.right],[2,gait.right],[3,gait.left]]){
      const lx=-size*.34+k*size*.22+(moving?f.dx*.7:0);
      x.beginPath();x.moveTo(-size*.34+k*size*.22,-size*.34);
      x.quadraticCurveTo(lx,-size*.16,lx,-f.lift);x.stroke()}
    x.fillStyle=body;x.beginPath();
    x.ellipse(0,-size*.52,size*.46,size*.30,gait.chest*.01,0,7);x.fill();
    x.fillStyle='rgba(255,240,210,.28)';x.beginPath();
    x.ellipse(-size*.08,-size*.62,size*.30,size*.17,-.25,0,7);x.fill();
    x.strokeStyle=body;x.lineWidth=size*.11;x.beginPath();
    x.moveTo(-size*.42,-size*.58);
    x.quadraticCurveTo(-size*.68,-size*.72+Math.sin(T*3+e.phase)*size*.05,
      -size*.76,-size*.40);x.stroke();
    if(cat==='winged'){x.fillStyle='rgba(220,230,255,.72)';
      for(const sgn of[-1,1]){x.beginPath();
        x.moveTo(-size*.05,-size*.72);
        x.quadraticCurveTo(sgn*size*.42,-size*1.02-Math.sin(T*6+e.phase)*size*.08,
          sgn*size*.58,-size*.66);
        x.quadraticCurveTo(sgn*size*.24,-size*.58,-size*.05,-size*.72);
        x.fill()}}
    x.fillStyle=body;x.beginPath();
    x.ellipse(size*.48+gait.head,-size*.72,size*.24,size*.21,0,0,7);x.fill();
    x.strokeStyle='#e8dcc0';x.lineWidth=size*.055;
    for(const sgn of[-1,1]){x.beginPath();
      x.moveTo(size*.42+gait.head,-size*.88);
      x.quadraticCurveTo(size*.48+gait.head,-size*1.04,
        size*(.42+sgn*.16)+gait.head,-size*1.08);x.stroke()}
    x.fillStyle='#ffe9a8';x.beginPath();
    x.arc(size*.58+gait.head,-size*.76,size*.035,0,7);x.fill();
  }else{
    x.lineWidth=size*.14;
    for(const[k,f]of[[0,gait.left],[1,gait.right]]){
      const lx=(k?size*.16:-size*.16)+(moving?f.dx:0);
      x.beginPath();x.moveTo(k?size*.14:-size*.14,-size*.42);
      x.quadraticCurveTo(lx,-size*.20,lx,-f.lift);x.stroke()}
    x.fillStyle=body;x.beginPath();
    x.moveTo(-size*.30,-size*.78);x.quadraticCurveTo(0,-size*.90,size*.30,-size*.78);
    x.lineTo(size*.22,-size*.34);x.quadraticCurveTo(0,-size*.26,-size*.22,-size*.34);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,240,210,.30)';x.beginPath();
    x.ellipse(0,-size*.62,size*.17,size*.22,0,0,7);x.fill();
    x.strokeStyle=body;x.lineWidth=size*.12;
    for(const[k,arm]of[[0,gait.armL],[1,gait.armR]]){
      const sx=k?size*.28:-size*.28;
      x.beginPath();x.moveTo(sx,-size*.72);
      x.quadraticCurveTo(sx+(moving?arm.dx:size*.05*(k?1:-1)),-size*.48,
        sx+(moving?arm.dx*1.25:size*.10*(k?1:-1)),-size*.30-arm.lift);x.stroke()}
    x.fillStyle=body;x.beginPath();
    x.ellipse(gait.head,-size*.98,size*.21,size*.20,0,0,7);x.fill();
    x.strokeStyle='#e8dcc0';x.lineWidth=size*.05;
    for(const sgn of[-1,1]){x.beginPath();
      x.moveTo(gait.head+sgn*size*.14,-size*1.10);
      x.quadraticCurveTo(gait.head+sgn*size*.26,-size*1.24,
        gait.head+sgn*size*.18,-size*1.32);x.stroke()}
    x.fillStyle='#ffe9a8';
    for(const sgn of[-1,1]){x.beginPath();
      x.arc(gait.head+sgn*size*.08,-size*1.00,size*.032,0,7);x.fill()}
  }
  x.restore();return true}
function monsterPlate1189(e,size,boss){
  /* v1189 live: only 2 of 13 entrance names showed, displaced.
     Root: shared label() dedupes same-name plates near each other
     and viewport-clamps plates up to 72px off the body. Every
     visible monster/boss now gets its own exact plate glued
     above its body, plus a health bar for boss/damaged. */
  /* v1229 live v1228 plates stretched pixelated unreadable vs HUD
     sharp. Root measured: plate text was rasterised inside the
     low backing canvas (~0.48 backing px/world px, 21px world font
     = ~10 backing px stretched 3x), while HUD is DOM at full CSS
     resolution. Plates now size in screen px (15/17) and render as
     pooled DOM like HUD; canvas remains only as no-DOM fallback. */
  const name=(e.def&&e.def.name)||'هیولا';
  const z1229=(typeof viewBox!=='undefined'&&viewBox&&viewBox.z)||1;
  const fsPx1229=boss?17:15,fs=fsPx1229/z1229;
  x.save();x.font='800 '+fsPx1229+'px Vazirmatn,Tahoma';
  const wkey1193=name+'|'+fsPx1229;
  let wPx1229=monsterPlate1189._w&&monsterPlate1189._w.get(wkey1193);
  if(!wPx1229){wPx1229=Math.min(230,Math.max(64,
      x.measureText(name).width+20)); /* plate never compressed, exact text width */
    (monsterPlate1189._w=monsterPlate1189._w||new Map()).set(wkey1193,wPx1229)}
  const w=wPx1229/z1229;
  if(window.__plateQueue1196){window.__plateQueue1196.push({e,size,boss,w,fs});return}
  const px=e.x+(e._plateDx1199||0),py=e.y-size-16+(e._plateDy1196||0);
  if(e._plateDx1199||e._plateDy1196){x.strokeStyle='rgba(255,233,168,.85)';x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(px,py+fs*.72);x.lineTo(e.x,e.y-size+8);x.stroke()} /* v1225 plate attachment leader, never floats detached */
  x.fillStyle='rgba(26,18,48,.92)';
  x.beginPath();x.roundRect(px-w/2,py-fs*.72,w,fs*1.34,9);x.fill();
  x.strokeStyle=boss?'#ffd75e':'#ff9a9a';x.lineWidth=2.2;x.stroke();
  x.fillStyle='#ffe9a8';x.textAlign='center';x.textBaseline='middle';
  x.fillText(name,px,py-fs*.05);
  const hp=e.hpFrac===undefined?1:Math.max(0,Math.min(1,e.hpFrac));
  {const bw= /* v1193 world health bar on every monster */Math.max(64,w*.72),bx=px-bw/2,by=py+fs*.72;
    x.fillStyle='rgba(10,8,20,.88)';x.fillRect(bx-2,by-2,bw+4,11);
    x.fillStyle='#3a1420';x.fillRect(bx,by,bw,7);
    x.fillStyle=hp>.45?'#7affa8':hp>.2?'#ffd75e':'#ff5a5a';
    x.fillRect(bx,by,bw*hp,7)}
  x.restore()}
let _plateLayer1229=null;const _platePool1229=[];let _plateShown1229=0;
function domPlate1229(it,r){
  if(typeof document==='undefined'||!document.body||
     typeof viewBox==='undefined'||!viewBox||!viewBox.z)return false;
  if(!_plateLayer1229){_plateLayer1229=document.createElement('div');
    _plateLayer1229.id='plateLayer1229';
    _plateLayer1229.style.cssText='position:fixed;inset:0;z-index:9;'+
      'pointer-events:none;overflow:hidden';
    document.body.appendChild(_plateLayer1229)}
  const idx=_plateShown1229++;
  let el=_platePool1229[idx];
  if(!el){el=document.createElement('div');
    el.style.cssText='position:absolute;left:0;top:0;box-sizing:border-box;'+
      'background:rgba(26,18,48,.92);border:1.5px solid #ff9a9a;'+
      'border-radius:8px;color:#ffe9a8;font-family:Vazirmatn,Tahoma;'+
      'font-weight:800;text-align:center;white-space:nowrap;'+
      'padding:2px 6px 4px'; /* v1231 will-change on every pooled plate forced a compositor layer per plate; transform alone is enough */
    el.innerHTML='<div></div><div style="height:6px;margin-top:2px;'+
      'background:#3a1420;border-radius:3px;overflow:hidden">'+
      '<div style="height:100%;background:#7affa8"></div></div>';
    _platePool1229[idx]=el;_plateLayer1229.appendChild(el)}
  const z=viewBox.z,name=(it.e.def&&it.e.def.name)||'هیولا';
  const hp=it.e.hpFrac===undefined?1:Math.max(0,Math.min(1,it.e.hpFrac));
  const sig=name+'|'+it.boss+'|'+Math.round(r.w*z)+'|'+Math.round(it.fs*z);
  if(el._sig1229!==sig){el._sig1229=sig;
    el.firstChild.textContent=name;
    el.style.width=Math.round(r.w*z)+'px';
    el.style.fontSize=Math.round(it.fs*z)+'px';
    el.style.lineHeight='1.35';
    el.style.borderColor=it.boss?'#ffd75e':'#ff9a9a'}
  if(Math.abs((el._hp1229===undefined?-1:el._hp1229)-hp)>.01){
    el._hp1229=hp;const fill=el.lastChild.firstChild;
    fill.style.width=(hp*100)+'%';
    fill.style.background=hp>.45?'#7affa8':hp>.2?'#ffd75e':'#ff5a5a'}
  if(el.style.display!=='block')el.style.display='block'; /* v1230 no DOM style write per plate per frame */
  const _tx1231=Math.round((r.x-viewBox.x0)*z),
    _ty1231=Math.round((r.y-viewBox.y0)*z);
  if(el._tx1231!==_tx1231||el._ty1231!==_ty1231){ /* v1231 no DOM write when plate has not moved a screen px */
    el._tx1231=_tx1231;el._ty1231=_ty1231;
    el.style.transform='translate3d('+_tx1231+'px,'+_ty1231+'px,0)'}
  return true}
window.__flushMonsterPlates1196=function(){
  /* v1196 live plates overlapped and south trees covered them:
     plates flush after every depth entity, stacked upward when
     their rects collide, each still glued over its own body. */
  const q=window.__plateQueue1196||[];window.__plateQueue1196=null;
  _plateShown1229=0;const _plateT1229=typeof performance!=='undefined'?performance.now():0;
  /* v1199 live plates clipped at view edge, overlapped each
     other and Eron's plate: measured widths, hero rect reserved
     first, plates clamped inside the view and stacked clear */
  const rects=[];
  if(typeof hero!=='undefined')
    rects.push({x:hero.x-58,y:hero.y-122,w:116,h:38});
  q.sort((a,b)=>(b.boss-a.boss)||
    (Math.hypot(a.e.x-hero.x,a.e.y-hero.y)-
     Math.hypot(b.e.x-hero.x,b.e.y-hero.y)));
  for(const it of q){let dy=0,dx=0;
    if(typeof viewBox!=='undefined'&&viewBox&&
      (it.e.x<viewBox.x0-30||it.e.x>viewBox.x1+30||
       it.e.y<viewBox.y0-30||it.e.y>viewBox.y1+30))continue;
    /* v1223 plate with body offscreen: skip, never clamp detached.
       v1225 live v1224 beetle plate clipped/overlap/high above
       tiny body: search attached offsets in every direction,
       inside view, no overlap, nearest to body first. */
    const w=it.w||Math.max(90,((it.e.def&&it.e.def.name)||'').length*11);
    const h=(it.fs||16)*1.34+13,baseTop=it.e.y-it.size-16-(it.fs||16)*.72;
    let baseDx=0,baseDy=0;
    const top1226=(typeof viewBox!=='undefined'&&viewBox)?viewBox.y0+(viewBox.top||0)+6:0; /* v1226 live v1225 top-edge plate clipped under HUD: reserve HUD inset */
    if(typeof viewBox!=='undefined'&&viewBox){
      const cx=Math.max(viewBox.x0+w/2+6,
        Math.min(viewBox.x1-w/2-6,it.e.x));
      baseDx=cx-it.e.x;
      if(baseTop<top1226)baseDy=top1226-baseTop;
      if(baseTop+h>viewBox.y1-8)baseDy=viewBox.y1-8-h-baseTop}
    /* v1227 live v1226 plates complete/readable but slight
       overlap: the 10 near candidates ran out in a crowd and the
       fallback placed on top of another plate. Search a wider
       attached grid (preordered by distance, no per-frame sort),
       and if every slot collides pick the least-overlap slot
       instead of the anchor. Plate stays complete and readable. */
    /* v1229 candidate offsets precomputed once, no per-plate
       allocation+sort every frame */
    const cand=window.__plateCand1229||(window.__plateCand1229=(()=>{const c=[];
      for(const oy of[0,1,-1,2,-2,3])
       for(const ox of[0,-.56,.56,-1.12,1.12,-.28,.28,-.84,.84])
        c.push([ox,oy,Math.abs(ox)*1.4+Math.abs(oy)]);
      return c.sort((a,b)=>a[2]-b[2])})());
    /* v1230 FPS: no 54-array map allocation per plate per frame */
    let placed=null,best1227=null;
    for(const _c1230 of cand){const cdx=baseDx+_c1230[0]*w,cdy=baseDy+_c1230[1]*(h+4);
      const r={x:it.e.x+cdx-w/2,y:baseTop+cdy,w,h};
      if(typeof viewBox!=='undefined'&&viewBox&&
        (r.x<viewBox.x0+4||r.x+r.w>viewBox.x1-4||
         r.y<top1226||r.y+r.h>viewBox.y1-4))continue;
      let ov1227=0;
      for(const o of rects){
        const ox2=Math.min(r.x+r.w,o.x+o.w)-Math.max(r.x,o.x);
        const oy2=Math.min(r.y+r.h,o.y+o.h)-Math.max(r.y,o.y);
        if(ox2>0&&oy2>0)ov1227+=ox2*oy2}
      if(ov1227===0){placed={r,dx:cdx,dy:cdy};break}
      if(!best1227||ov1227<best1227.ov)
        best1227={r,dx:cdx,dy:cdy,ov:ov1227}}
    if(!placed)placed=best1227||{r:{x:it.e.x+baseDx-w/2,
      y:baseTop+baseDy,w,h},dx:baseDx,dy:baseDy};
    dx=placed.dx;dy=placed.dy;rects.push(placed.r)
    if(dx||dy){x.save();x.strokeStyle='rgba(255,233,168,.85)';
      x.lineWidth=2.4;x.lineCap='round';x.beginPath();
      x.moveTo(it.e.x+dx,placed.r.y+placed.r.h);
      x.lineTo(it.e.x,it.e.y-it.size+8);x.stroke();x.restore()}
    if(!domPlate1229(it,placed.r)){
      it.e._plateDy1196=dy;it.e._plateDx1199=dx;
      monsterPlate1189(it.e,it.size,it.boss);
      it.e._plateDy1196=0;it.e._plateDx1199=0}}
  for(let i=_plateShown1229;i<_platePool1229.length;i++)
    if(_platePool1229[i])_platePool1229[i].style.display='none';
  window.__plateProfile1229={shown:_plateShown1229,
    ms:typeof performance!=='undefined'?
      Math.round((performance.now()-_plateT1229)*100)/100:0,
    backingPxPerWorld:Math.round(((viewBox&&viewBox.z)||1)*
      ((typeof DPR!=='undefined'&&DPR)||1)*100)/100,
    plateFontPx:15,dom:_plateShown1229>0};
  return rects};
drawLivingMonster=function(e){
  const boss=e.slot>=8;
  const aquatic1183=typeof scene!=='undefined'&&((scene==='z1_4'&&e.slot<3)||
    (scene==='z9_3'&&(e.slot===0||e.slot===2))); /* v1224 mirror-lake dragon/fish sit in the lake */
  const beetle1225=e.def&&e.def.region===1&&e.def.zi===3&&e.def.slot===0;
  const size=boss?148:beetle1225?140:aquatic1183?(scene==='z9_3'&&e.slot===0?124:102+(e.slot%3)*5):118+(e.slot%4)*5; /* v1225 live v1224 tiny camouflaged body legs invisible: larger full readable body, beetle biggest */ /* v1193 coordinated scale */ /* v1189 live monsters huge/overlapping beside 96px hero: coordinated scale */
  const moving=e.state==='roam'||e.state==='chase'||e.state==='return';
  const lunge=e.atkT>0?Math.sin((.45-e.atkT)/.45*Math.PI)*26:0;
  let ok=false;
  try{ok=drawMonsterFull(e.def,e.x+(e.dir||1)*lunge,e.y,size,e.dir||1,
    e.phase+(moving?0:T*.16),e.state,e.alert)}catch(err){ok=false}
  if(!ok)visibleMonsterFallback1183(e,size,moving);
  if(aquatic1183){/* body sits in the river: rings + water over feet */
    x.strokeStyle='rgba(220,245,255,.72)';x.lineWidth=3.4;
    x.beginPath();x.ellipse(e.x,e.y+7,size*.46+Math.sin(T*3+e.phase)**2*10,
      size*.13,0,0,7);x.stroke();
    x.fillStyle='rgba(36,120,176,.42)';x.beginPath();
    x.ellipse(e.x,e.y+3,size*.42,size*.11,0,0,7);x.fill();}
  if(e.alert>0&&e.alert<1)label(e.x+size*.46,e.y-size-18,'❗','#ffd75e',26,true);
  else if(e.alert>=1)label(e.x+size*.46,e.y-size-18,'⚔️','#ff5a5a',24,true);
  else if(e.state==='sleep')label(e.x+size*.46,e.y-size-18,'💤','#cbb8ff',20,true);
  else if(e.state==='eat')label(e.x+size*.46,e.y-size-18,'🌿','#9fe8a8',18,true);
  monsterPlate1189(e,size,boss)};
/* Hero/NPC: 16 sub-phases per gait cycle, band in-between, feet stay planted */
const _drawFrame229=drawFrame;
drawFrame=function(img,idx,px,py,h,dir,alpha,bob,tilt,opts){
  const o=opts||{};
  if(!plateReady(img)){
    if(h>=72){/* v1180 loading body silhouette, never name alone */
      x.save();x.globalAlpha=(alpha===undefined?1:alpha);
      x.fillStyle='rgba(0,0,0,.45)';x.beginPath();
      x.ellipse(px+3,py+4,h*.20,h*.055,0,0,7);x.fill();
      x.translate(px,py-(bob||0));x.scale(dir<0?-1:1,1);
      x.fillStyle='#2c2440';x.beginPath();
      x.ellipse(0,-h*.78,h*.17,h*.20,0,0,7);x.fill();
      x.fillStyle='#4a3866';x.beginPath();
      x.moveTo(-h*.20,-h*.62);x.quadraticCurveTo(0,-h*.72,h*.20,-h*.62);
      x.lineTo(h*.15,-h*.08);x.lineTo(h*.05,-h*.08);x.lineTo(0,-h*.34);
      x.lineTo(-h*.05,-h*.08);x.lineTo(-h*.15,-h*.08);x.closePath();x.fill();
      x.strokeStyle='#6b5636';x.lineWidth=Math.max(3,h*.045);x.lineCap='round';
      x.beginPath();x.moveTo(-h*.17,-h*.56);x.lineTo(-h*.28,-h*.24);x.stroke();
      x.beginPath();x.moveTo(h*.17,-h*.56);x.lineTo(h*.28,-h*.24);x.stroke();
      x.restore();return}
    _drawFrame229(img,idx,px,py,h,dir,alpha,bob,tilt,o);return}
  if(!o.moving&&h<96){_drawFrame229(img,idx,px,py,h,dir,alpha,bob,tilt,o);return}
  const cell=o.cell||200,cols=o.cols||8,ph=o.moving?(o.phase||0):T*.22+px*.001+py*.0007;
  const gait1180=bodyGait1180(ph,!!o.moving,!!o.running,h);
  const feet=[gait1180.left,gait1180.right].map(f=>({
    dx:(o.moving?f.dx:(f===gait1180.left?-h*.07:h*.07))*(dir<0?-1:1),lift:f.lift/Math.max(1,h*.045)}));
  x.save();
  for(const f of feet){x.fillStyle='rgba(0,0,0,'+(.55-f.lift*.24)+')';x.beginPath();
    x.ellipse(px+f.dx+3,py+4,h*(.105+f.lift*.04),h*(.034+f.lift*.014),0,0,7);x.fill()}
  x.globalAlpha=(alpha===undefined?1:alpha);
  x.translate(px+(o.sway||0),py-(bob||0)+h*.02+2); /* v1180 stance foot at py, swing foot lifts */if(tilt)x.rotate(tilt);
  x.scale((dir<0?-1:1)*(o.sx||1),o.sy||1);
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.62)?'medium':'high' /* v938 sharp */; /* v1047 live city FPS1-3 avg2-3: body blit medium while struggling, sharp returns sustained */
  const ix=2,iy=3,sw=cell-2*ix,sh=cell-2*iy;
  const band1122=(id,a)=>{if(a<=0)return;x.globalAlpha=(alpha===undefined?1:alpha)*a;
    const sx=(id%cols)*cell+ix,sy=Math.floor(id/cols)*cell+iy;
    drawBodyBands1180(img,sx,sy,sw,sh,-h/2+h*ix/cell,-h+h*iy/cell,h*sw/cell,h*sh/cell,
      ph,!!o.moving,!!o.running,0,'humanoid',null,bob||0)};
  const mix1122=Math.max(0,Math.min(1,o.mix||0));
  if(typeof perfScale!=='undefined'&&perfScale<.62&&o.next!==undefined){
    /* v1228 under FPS pressure hero/NPC drew two alpha band canvases
       every frame; nearest frame only, gait bands unchanged */
    band1122(mix1122<.5?idx:o.next,1);
  }else{
    band1122(idx,1-mix1122);
    if(o.next!==undefined&&mix1122>0)band1122(o.next,mix1122); /* v1122 arm/leg in-between at frame change, no pop, no full ghost */
  }
  x.restore();x.globalAlpha=1};
/* FPS stats: average, stable low (p10), worst drop, per scene */
const fpsSamples=[];let fpsLastT=performance.now();
const _frame229=frame;
frame=function(now){const dt=now-fpsLastT;fpsLastT=now;
  if(_plateLayer1229&&frame._plateScene1238!==scene){frame._plateScene1238=scene;if(!/^(z([1-9]|10)_[1-5]|r([1-9]|10)|bossroom)$/.test(scene||''))for(const el of _platePool1229)if(el&&el.style.display!=='none')el.style.display='none'} /* v1238 no per-frame DOM writes */
  if(dt>0&&dt<1000){fpsSamples.push({t:now,dt,scene});
    /* v288: batch-trim instead of shifting a 900-item array every frame */
    if(fpsSamples.length>900)fpsSamples.splice(0,fpsSamples.length-600)}
  _frame229(now)};
function fpsStats(){const s=fpsSamples.filter(v=>v.t>performance.now()-10000).slice(-600); /* v802 recent 10s only, no misleading startup average */if(!s.length)return null;
  const dts=s.map(v=>v.dt).sort((a,b)=>a-b),avg=dts.reduce((a,b)=>a+b,0)/dts.length;
  return{avg:Math.round(1000/avg),low:Math.round(1000/dts[Math.floor(dts.length*.9)]),
    worst:Math.round(1000/dts[dts.length-1]),n:s.length,scene}}
window.__fpsStats=fpsStats;
