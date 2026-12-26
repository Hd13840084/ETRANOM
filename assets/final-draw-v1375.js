/* v1375 authoritative final draw layer, loaded LAST (module 243).
   Live v1374 root chain identified by static instrumentation:
   base index drawHero -> map-root front-arc wrapper -> danger
   precomposed wrapper (called undefined __drawDetailedHero1373, so
   gunner body was a no-op and the 96px emergency repaint won) ->
   animation-combos master overlay. Minimap chain was base ->
   live-faults green schematic -> city overlay -> outside/danger
   wrappers -> animation1282 green-cross fallback on any throw.
   This layer removes those overrides for hero/ring/interior minimap,
   records exact projected metrics, and never touches checker/SQL. */
(function(root){'use strict';
const prevHero=typeof drawHero==='function'?drawHero:null;
const prevNpc=typeof drawNpc==='function'?drawNpc:null;
const prevMini=typeof drawMini==='function'?drawMini:null;
const prevLabel=typeof label==='function'?label:null;
const metrics={version:'v1382',moduleOrder:243,hero:null,npc:null,
 ring:null,label:null,minimap:null,fpsRoot:'gunner-compose-bypass+single-sprite+label-cache+interior-minimap-bypass'};
root.__finalDraw1375=metrics;
function heroH(){return (typeof scene!=='undefined'&&scene==='in')?112:104}
function heroLabel(){
 const name=(typeof profileName!=='undefined'&&profileName)||
  (typeof S!=='undefined'&&S.heroName)||'قهرمان';
 const H=heroH(),y=hero.y-(H+12);
 metrics.label={x:hero.x,y,headY:hero.y-H,gap:12,text:name,path:'index-final-screen-sole'}; /* v1378 double label root: queued world plate + index screen plate; final layer never labels, index screen plate sole */
}
drawHeroRing=function(){
 /* v1394 ring1394 live v1393 bright ring on roof: this ring reset globalAlpha=1, defeating every depth fade; it now multiplies the caller's alpha and is drawn in the hero depth pass, occluded exactly with the body, never repainted above a building/gate */
 const _a1394=x.globalAlpha;
 x.save();x.setLineDash([]);x.lineCap='round';x.lineJoin='round';
 x.globalAlpha=_a1394;x.strokeStyle='rgba(20,12,0,.72)';x.lineWidth=5;
 x.beginPath();x.ellipse(hero.x,hero.y-2,40,11,0,0,7) /* v1447 ring not flattened line */;x.stroke();
 x.strokeStyle='rgba(255,225,77,.96)';x.lineWidth=3.2;
 x.beginPath();x.ellipse(hero.x,hero.y-2,40,11,0,0,7) /* v1447 ring not flattened line */; /* v1382 ring1382 live v1381 feet on upper edge, centre below soles: centre seated 2px up on soles, flatter */x.stroke();
 x.restore();
 metrics.ring={cx:hero.x,cy:hero.y-2,rx:40,ry:11,feetY:hero.y,
  centreOffsetY:-2,shadowCentreY:hero.y-2};
};
if(prevLabel)label=function(px,py,text,acc,size,noStack){
 /* v1394 label1394 single hero plate stamp incl. fallback+final paths: world hero plate swallowed, screen hero plate unqueued (index direct plate sole painter + stamp), everything else through */
 const hn=(typeof profileName!=='undefined'&&profileName)||
  (typeof S!=='undefined'&&S.heroName)||'قهرمان';
 if(text===hn||text.startsWith(hn+' • سطح '))
  return !root.__heroLabelScreen1332;
 return prevLabel(px,py,text,acc,size,noStack)};
drawHero=function(alpha){
 const _a1395=x.globalAlpha; /* v1395 ghost1395 hero behind gate/building fades as one body+ring; this reset to 1 defeated every depth fade */
 x.globalAlpha=_a1395;x.globalCompositeOperation='source-over';
 x.shadowBlur=0;x.setLineDash([]);
 const H=heroH(),gunner=typeof S!=='undefined'&&S.cls==='gunner';
 const direct=root.__drawDetailedHero1372||root.__drawDetailedHero1373;
 if(gunner&&direct&&direct(hero.x,hero.y,H,hero.dir,
   hero.moving?hero.phase:T*.18,hero.moving&&!hero.blocked1389,hero.running&&!hero.blocked1389)) /* v1392 treadmill1392 live v1389 cycle ran while blocked + run never reached final draw: displacement-blocked and running passed through */{
  const d=root.__heroDetailed1372||{};
  metrics.hero={path:'final-direct-detailed',H,W:d.W||null,
   bodyH:Math.round(H*.979*10)/10,npcInteriorH:104,
   ratioToNpc:Math.round(H*.979/104*1000)/1000,
   bands:false,masterOverlay:false,emergency:false};
  root.__heroPainted1332=performance.now();heroLabel();return true;
 }
 /* Non-gunner keeps composed race/class/customization/item design;
    danger path now single-sprite (no coat strips). */
 const r=prevHero?prevHero(alpha):false;
 metrics.hero={path:'composed-single-sprite',H,bands:false,
  masterOverlay:false,emergency:false};
 return r;
};
if(prevNpc)drawNpc=function(n){
 const r=prevNpc(n);
 metrics.npc={path:'danger-npc-single-sprite',H:104,bands:false,
  distinctSheets:['ash12','settlements12','settlement-extras3','sky12']};
 return r;
};
function interiorMini(){
 const el=document.getElementById('miniCv');if(!el)return false;
 if(el.width!==300){el.width=300;el.height=232}
 const m=el.getContext('2d');
 const z=typeof indoorSize==='function'?indoorSize():{w:1408,cx:704,keeper:[704,900],guest:[520,1200]};
 const X=v=>14+Math.max(0,Math.min(1,v/(z.w||1408)))*272;
 const Y=v=>38+Math.max(0,Math.min(1,v/1760))*184;
 /* v1393 fps1393 interior minimap static floor/rug/title cached per
    building once; per redraw only solids/dots/tags (live v1392
    interior FPS 19 start, 36-51 after: full schematic repaint +
    layout on every minimap tick). */
 const _fontOk1394=typeof document!=='undefined'&&document.fonts&&
  document.fonts.check?document.fonts.check('900 19px Vazirmatn','شهر خاکستر') /* v1395 mini1395 Persian sample: latin-sample check passes before the Persian subset loads */:true;
 const _bgKey1393=(typeof curB!=='undefined'&&curB?curB.id:'')+'|'+
  ((typeof curB!=='undefined'&&curB&&curB.name)||'')+
  (_fontOk1394?'|F':'|f'); /* v1394 tofu1394 live v1393 minimap labels tofu squares first frame: bg cache baked text before Vazirmatn was ready and the key never invalidated; font state in key rebuilds it, Tahoma fallback readable meanwhile, never tofu */
 let _bg1393=metrics._miniBg1393;
 if(!_bg1393||metrics._miniBgKey1393!==_bgKey1393){
  _bg1393=document.createElement('canvas');
  _bg1393.width=300;_bg1393.height=232;
  const g=_bg1393.getContext('2d');
  g.direction='rtl';g.textAlign='center';
  g.fillStyle='#171126';g.fillRect(0,0,300,232);
  g.fillStyle='#3a2c20';g.fillRect(14,38,272,184);
  g.fillStyle='#5a4630';g.fillRect(22,46,256,168);
  g.strokeStyle='rgba(138,106,66,.65)';g.lineWidth=2;
  for(let i=1;i<8;i++){g.beginPath();g.moveTo(22,46+i*21);g.lineTo(278,46+i*21);g.stroke()}
  g.fillStyle='#7a2436';g.fillRect(105,120,90,70);
  g.strokeStyle='#c9a86a';g.lineWidth=2;g.strokeRect(105,120,90,70);
  g.fillStyle='rgba(23,17,38,.96)';g.fillRect(4,1,292,34);
  g.fillStyle='#ffe9a8';g.font=_fontOk1394?'900 19px Vazirmatn,Tahoma':'900 19px Tahoma';
  g.fillText((typeof curB!=='undefined'&&curB&&curB.name)||'داخل ساختمان',150,25);
  metrics._miniBg1393=_bg1393;metrics._miniBgKey1393=_bgKey1393}
 m.save();m.direction='rtl';m.textAlign='center';
 m.drawImage(_bg1393,0,0);
 let keeper=z.keeper||[704,900],guest=z.guest||[520,1200],solids=[];
 try{
  const api=root.__cityInteriors862;
  if(api&&typeof curB!=='undefined'&&curB&&api.layout){
   const L=api.layout(curB);keeper=L.keeper;
   const g=api.guestPos?api.guestPos(curB):null;
   if(g)guest=[g.x,g.y];solids=(L.g&&L.g.solids)||[];
  }
 }catch(e){metrics.minimapError=String(e&&e.message||e)}
 m.fillStyle='rgba(90,64,40,.95)';m.strokeStyle='rgba(255,207,122,.75)';m.lineWidth=1;
 for(const r of solids){const _x=X(r[0]*1408),_y=Y(r[1]*1760),_w=Math.max(4,X(r[2]*1408)-_x),_h=Math.max(4,Y(r[3]*1760)-_y);m.fillRect(_x,_y,_w,_h);m.strokeRect(_x,_y,_w,_h)} /* v1379 furniture outlined, never cream blocks */
 const tag=(px,py,t,c)=>{m.font=_fontOk1394?'900 13px Vazirmatn,Tahoma':'900 13px Tahoma';
  m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.95)';
  m.strokeText(t,px,py);m.fillStyle=c;m.fillText(t,px,py)};
 const dot=(px,py,c,r)=>{m.fillStyle=c;m.beginPath();
  m.arc(px,py,r,0,7);m.fill();m.strokeStyle='#fff';m.lineWidth=2;m.stroke()};
 /* v1380 minimap-tags1380 live v1379 tiny labels clung to player marker:
    tags offset outward and pushed clear of the marker when hero is near */
 const hx0=X(hero.x),hy0=Y(hero.y);
 /* v1381 minimap1381 live v1380 tags still clustered on player marker:
    iterative separation from player (>=52) and each other, clamped */
 const placed1381=[[hx0,hy0]];
 const clear1380=(tx,ty)=>{let px=Math.max(36,Math.min(264,tx)),
   py=Math.max(54,Math.min(212,ty));
  for(let it=0;it<24;it++){let moved=false;
   for(const q of placed1381){const dx=px-q[0],dy=py-q[1],
     d=Math.hypot(dx,dy),need=q===placed1381[0]?52:56;
    if(d<need){const a=d>1?Math.atan2(dy,dx):-Math.PI/2;
     px=Math.max(36,Math.min(264,q[0]+Math.cos(a)*need));
     py=Math.max(54,Math.min(212,q[1]+Math.sin(a)*need*.62));
     moved=true}}
   if(!moved)break}
  placed1381.push([px,py]);return[px,py]};
 dot(X(keeper[0]),Y(keeper[1]),'#ffd75e',7);
 let tp=clear1380(X(keeper[0])-30,Y(keeper[1])-16);
 tag(tp[0],tp[1],(typeof curB!=='undefined'&&curB&&curB.npc)||'نگهبان','#ffe9a8');
 dot(X(guest[0]),Y(guest[1]),'#7de8ff',6);
 tp=clear1380(X(guest[0])+30,Y(guest[1])-16);tag(tp[0],tp[1],'مهمان','#c9f3ff');
 m.fillStyle='rgba(122,255,168,.92)';
 m.fillRect(X((z.cx||704)-90),Y(1628),X((z.cx||704)+90)-X((z.cx||704)-90),9);
 tp=clear1380(X(z.cx||704)-44,Y(1660)-16);tag(tp[0],tp[1],'خروج','#9fe8ff');
 /* Player marker last, ringed, exact interior mapping. */
 const hx=X(hero.x),hy=Y(hero.y);
 m.fillStyle='#ff3b30';m.beginPath();m.arc(hx,hy,9,0,7);m.fill();
 m.strokeStyle='#fff';m.lineWidth=3;m.stroke();
 m.fillStyle='#fff';m.beginPath();m.arc(hx,hy,3,0,7);m.fill();
 m.strokeStyle='rgba(255,90,90,.7)';m.lineWidth=2;
 m.beginPath();m.arc(hx,hy,14,0,7);m.stroke();
 m.restore(); /* v1393 title in cached bg */
 metrics.minimap={path:'final-interior-plan',scene:'in',
  player:{x:Math.round(hx),y:Math.round(hy)},keeper,guest,
  solids:solids.length,greenCross:false};
 return true;
}
drawMini=function(){
 if(typeof S!=='undefined'&&S.miniClosed1247)return;
 if(typeof scene!=='undefined'&&scene==='in')return interiorMini();
 let err=null;
 try{if(prevMini)prevMini()}catch(e){err=e}
 /* Guarantee a player marker even if an older wrapper throws after
    painting its schematic. Interior never reaches this chain. */
 try{
  const el=document.getElementById('miniCv');if(!el)return;
  const m=el.getContext('2d'),sz=typeof sceneSize==='function'?sceneSize():{w:2048,h:2027};
  const hx=14+Math.max(0,Math.min(1,hero.x/sz.w))*272;
  const hy=38+Math.max(0,Math.min(1,hero.y/sz.h))*184;
  m.save();m.fillStyle='#ff3b30';m.beginPath();m.arc(hx,hy,9,0,7);m.fill();
  m.strokeStyle='#fff';m.lineWidth=3;m.stroke();m.restore();
  metrics.minimap={path:err?'final-marker-after-chain-error':'chain+final-marker',
   scene:typeof scene!=='undefined'?scene:null,
   player:{x:Math.round(hx),y:Math.round(hy)},
   error:err?String(err.message||err):null,greenCross:false};
 }catch(e){metrics.minimapError=String(e&&e.message||e)}
};
})(typeof window!=='undefined'?window:globalThis);
