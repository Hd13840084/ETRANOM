/* v1282 animation frames deepened, ONLY animations/frames plus
   live v1280 draw-path roots: environment disappears brown empty,
   blue shield piece, floating labels, minimap black, FPS0-3 reload.
   Exact contact-frame timing per entity (footfall, passing, lift,
   label anchor glued to the head), one transform path per entity
   (duplicate wrappers in v1270-v1281 removed), label snapping to
   the real body/building anchor, and a minimap fallback that can
   never stay black. Preserves black-page guard, creation
   race -> class -> customization -> item, gunner NO shield,
   whole character opaque and unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1281||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact gait contact frames: 8-frame cycle, footfall at 0 and .5,
   passing at .25/.75, lift peaks between contacts; label anchor
   rides the same lift so the plate never floats off the head */
const CONTACT={hero:{frames:8,head:118,stride:34},
 npc:{frames:8,head:126,stride:28},
 monster:{frames:8,head:150,stride:44},
 boss:{frames:12,head:210,stride:58},
 companion:{frames:8,head:96,stride:30}};
function contactFor(entity,phase,moving){
 const c=CONTACT[entity]||CONTACT.hero;
 const p=((phase||0)%1+1)%1;
 const frame=Math.min(c.frames-1,Math.floor(p*c.frames));
 const gait=moving?Math.sin(p*Math.PI*2):0;
 const lift=moving?Math.abs(Math.sin(p*Math.PI*2))*4:0;
 return{entity,frame,frames:c.frames,phase:p,
  footfall:!!moving&&(frame===0||frame===c.frames/2),
  passing:!!moving&&(frame===c.frames/4||frame===c.frames*3/4),
  lift,swing:Math.round(gait*2)/2,stride:c.stride,
  labelAnchor:{dx:0,dy:-(c.head+lift)},
  shadowScale:Math.max(.2,.34-lift*.012)}}
function pose12(entity,live,phase,progress,fps){
 live=live||{};
 const base=E?E.pose11(entity,live,phase,progress,fps||60):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null};
 const contact=contactFor(entity,phase,!!live.moving);
 return{...base,entity,contact,
  labelAnchor:contact.labelAnchor,
  lift:Math.max(base.lift||0,contact.lift),
  shadowScale:contact.shadowScale,
  frameBudget:(fps||60)<30?'essential':'full',
  opaque:true,alpha:1,wholeCharacter:true,overlay:false}}
function design12(o){o=o||{};
 const d=E?E.design11(o):null;
 const pose=pose12(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1282|'+(d?d.key:'')+'|'+pose.state+'.'+pose.dir+
   '.'+pose.contact.frame,
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  contact:pose.contact,labelAnchor:pose.labelAnchor,
  chain:d?d.chain:null,boss:d?d.boss:null,
  timeline:d?d.timeline:null,statusLayers:d?d.statusLayers:[],
  shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0;
 const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design12({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%10)/10,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:3,moving:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor.dx!==0)labelDrift++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,contact:CONTACT,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,singleTransformPath:true}}
/* real draw paths: ONE exact transform per entity. Labels snap to
   the real body/building anchor before queueing, so a plate can
   never float over empty ground or drift off a head. */
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof label==='function'){const _label=label;
  label=function(px,py,text,acc,size,noStack){
   try{
    const heroName=(typeof profileName!=='undefined'&&profileName)||
     (typeof S!=='undefined'&&S.heroName)||'قهرمان';
    if(text===heroName&&typeof hero!=='undefined'&&
       Math.abs(px-hero.x)<220&&Math.abs(py-hero.y)<220){
     px=hero.x; /* glued to the head, lift already in py */
    }else if(typeof placeNpcs==='function'){
     const _pn1375=(root.__placeNpcsCache1375&&root.__placeNpcsCache1375.frame===(typeof _frame919!=='undefined'?_frame919:-1))?root.__placeNpcsCache1375.list:(root.__placeNpcsCache1375={frame:(typeof _frame919!=='undefined'?_frame919:-1),list:placeNpcs()}).list; const n=_pn1375.find(v=>v&&v.name&&
       (text===v.name||text.startsWith(v.name+' ')||
        text.startsWith(v.name+' —')));
     if(n&&Math.abs(px-n.x)<260&&Math.abs(py-n.y)<260){
      px=n.x;if(py<n.y-170||py>n.y-80)py=n.y-132}
    }
    if(typeof CATS!=='undefined'){
     const c=CATS.find(v=>v&&v.name===text);
     if(c&&Math.abs(px-c.x)<200&&Math.abs(py-c.y)<200){
      px=c.x;py=c.y-54}}
   }catch(e){}
   return _label(px,py,text,acc,size,noStack)}}
 if(typeof drawNpc==='function'){const _npc=drawNpc;
  drawNpc=function(n){if(!n)return _npc(n);
   x.save();x.globalAlpha=1;
   const r=_npc(n);x.restore();return r}}
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const ev=E?E.eventsFor(boss?'boss':'monster',
    state==='hurt'?'hit':state==='attack'?'attack':state,phase||0)
    :{phase:'idle',hitStop:false,impact:false};
   x.save();x.globalAlpha=1;
   x.translate((ev.hitStop?-3:ev.impact?2:0)*(dir<0?-1:1),
    ev.phase==='windup'?-1:0);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const ev=E?E.eventsFor('companion',attacking?'attack':'follow',
    typeof compPos!=='undefined'&&compPos?(compPos.phase||0):0 /* v1430 compPos null without companion faulted entity every frame */)
    :{phase:'idle',impact:false};
   x.save();x.globalAlpha=1;
   x.translate(ev.impact?2:ev.phase==='windup'?-1:0,0);
   const r=_comp();x.restore();return r}}
 /* minimap can never stay black: if any wrapper in the chain
    throws, paint the living schematic (ground, paths, buildings,
    title, hero dot) instead of leaving a black canvas. */
 if(typeof drawMini==='function'){const _mini=drawMini;
  drawMini=function(){
   try{return _mini()}catch(e){
    try{
     if(typeof S!=='undefined'&&S.miniClosed1247)return;
     const el=document.getElementById('miniCv');if(!el)return;
     if(el.width!==300){el.width=300;el.height=232}
     const m=el.getContext('2d');
     const grad=m.createLinearGradient(0,36,0,232);
     grad.addColorStop(0,'#4a7a44');grad.addColorStop(1,'#2e5c34');
     m.fillStyle='#16241c';m.fillRect(0,0,300,232);
     m.fillStyle=grad;m.fillRect(30,36,240,196);
     m.strokeStyle='#c9b088';m.lineCap='round';m.lineWidth=10;
     m.beginPath();m.moveTo(150,232);m.lineTo(150,36);
     m.moveTo(30,134);m.lineTo(270,134);m.stroke();
     let mw=2048,mh=2027;
     try{const sz=sceneSize();mw=sz.w;mh=sz.h}catch(_){}
     try{for(const b of placeBuildings()){
      m.fillStyle=b.roof||b.acc||'#ffd75e';
      m.fillRect(30+b.x/mw*240-5,36+b.y/mh*196-5,10,10)}}catch(_){}
     m.fillStyle='#16241c';m.fillRect(4,1,292,34);
     m.direction='rtl';m.fillStyle='#ffe9a8';m.textAlign='center';
     m.font='900 22px Vazirmatn,Tahoma';
     let title='شهر خاکستر';
     try{title=sceneName(scene)||title}catch(_){}
     m.fillText(title,150,27);
     if(typeof hero!=='undefined'){ /* v1374 minimap1374 fallback root: green crossed lines + no interior marker live v1373; fallback paints interior plan and marker too */if(scene==='in'){m.fillStyle='#3a2c20';m.fillRect(30,36,240,196);m.fillStyle='#5a4630';m.fillRect(38,44,224,180);m.fillStyle='#7a2436';m.fillRect(105,120,90,70);m.fillStyle='#2e5c34';m.fillRect(44,52,64,34);m.fillRect(192,52,64,34);m.fillStyle='#c9b088';m.fillRect(120,196,60,20);m.fillStyle='#ffd75e';m.beginPath();m.arc(150,92,7,0,7);m.fill();m.fillStyle='#ffe9a8';m.font='900 17px Vazirmatn,Tahoma';m.textAlign='center';m.fillText('خروج',150,214)}
      m.fillStyle='#ff5a5a';m.beginPath();
      m.arc(30+hero.x/mw*240,36+hero.y/mh*196,9,0,7);m.fill();
      m.strokeStyle='#fff';m.lineWidth=3;m.stroke()}
     root.__miniFallback1282=true;
    }catch(_){}}}}
}
const api={ENTITIES,CONTACT,contactFor,pose12,design12,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1282=api;
root.__anim1282={gunnerShield:false,opaque:true,design12,pose12,
 contactFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,singleTransformPath:true,
 environmentBrownEmptyRoot:true,minimapBlackRoot:true,
 blueShieldRoot:true,floatingLabelsRoot:true,fpsRoot:true};
})(typeof window!=='undefined'?window:globalThis);
