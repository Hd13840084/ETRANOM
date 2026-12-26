'use strict';
/* v1429 anim1429 roots: balanced-race final draw was one static cell + rectangle gun and bypassed customization/equipped items; skill cast stored no identity so body animation was generic; NPC idle/work/talk bands disabled. This final module: 120-frame walk/run/attack/idle deformation of the exact approved balanced cell (legs halves, coat strip, torso counter-sway, head), customization scale/tint/aura, equipped pieces composed behind/front at exact anchors via the existing atlas piece path, gunner detailed precut rifle (never rectangle/shield/bow), and per-skill signature animation (id/shape/color/class/heal/aoe -> anticipation, weapon path, release, recovery) driven by hero.skillAnim1429 set at cast start. */
(function(){
const RACES=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
const img=new Image();img.decoding='async';img.src='assets/races-balanced-v1412.webp?v=1412';
const cells=new Map();
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295}
function cell(idx){
 if(!img.complete||!img.naturalWidth)return null;
 if(cells.has(idx))return cells.get(idx);
 const cw=img.naturalWidth/6,ch=img.naturalHeight/5,col=idx%6,row=(idx/6)|0;
 const c=document.createElement('canvas');c.width=Math.ceil(cw);c.height=Math.ceil(ch);
 const g=c.getContext('2d');g.drawImage(img,col*cw,row*ch,cw,ch,0,0,c.width,c.height);
 let bb={x0:0,y0:0,x1:c.width,y1:c.height};
 try{const id=g.getImageData(0,0,c.width,c.height),d=id.data,Wd=c.width,Hd=c.height;
  /* v1442 approved-sheet cells bleed into neighbours; keep only the largest
     connected body so each of the 30 races is one distinct design */
  const seen=new Uint8Array(Wd*Hd);let best=null;
  for(let y=0;y<Hd;y++)for(let xx=0;xx<Wd;xx++){const i0=y*Wd+xx;
   if(seen[i0]||d[i0*4+3]<=24)continue;const stack=[i0];seen[i0]=1;const comp=[];
   let x0=xx,y0=y,x1=xx,y1=y;
   while(stack.length){const i=stack.pop();comp.push(i);const cx=i%Wd,cy=(i/Wd)|0;
    if(cx<x0)x0=cx;if(cx>x1)x1=cx;if(cy<y0)y0=cy;if(cy>y1)y1=cy;
    for(const j of[i-1,i+1,i-Wd,i+Wd]){if(j<0||j>=Wd*Hd||seen[j])continue;
     if(Math.abs((j%Wd)-cx)>1)continue;if(d[j*4+3]<=24)continue;seen[j]=1;stack.push(j)}}
   if(!best||comp.length>best.comp.length)best={comp,x0,y0,x1,y1}}
  if(best){/* v1446 live v1444 turquoise transparent whole body, stairs through
     legs: largest-component-only deletion (v1442) kept just 17-50% of many
     race bodies (dragonkin 17%, vampire 22%, orc 84%) because painted
     bodies split at alpha<=24 seams, and alpha<128 clearing (v1444) ate
     sheer limbs/gown. Keep every real body component; delete only small
     neighbour-bleed fragments touching the cell edge. Boost body alpha so
     sheer painted design reads opaque, never ghost. */
   const comps=[];const seen2=new Uint8Array(Wd*Hd);
   for(let y=0;y<Hd;y++)for(let xx=0;xx<Wd;xx++){const i0=y*Wd+xx;
    if(seen2[i0]||d[i0*4+3]<=24)continue;const stack=[i0];seen2[i0]=1;const comp=[];let edge=false;
    while(stack.length){const i=stack.pop();comp.push(i);const cx=i%Wd,cy=(i/Wd)|0;
     if(cx===0||cy===0||cx===Wd-1||cy===Hd-1)edge=true;
     for(const j of[i-1,i+1,i-Wd,i+Wd]){if(j<0||j>=Wd*Hd||seen2[j])continue;
      if(Math.abs((j%Wd)-cx)>1)continue;if(d[j*4+3]<=24)continue;seen2[j]=1;stack.push(j)}}
    comps.push({comp,edge})}
   const vis=comps.reduce((a,c)=>a+c.comp.length,0)||1;
   const keep=new Uint8Array(Wd*Hd);
   for(const c of comps){if(c.edge&&c.comp.length<vis*.02&&c.comp.length<best.comp.length)continue;
    for(const i of c.comp)keep[i]=1}
   for(let i=0;i<Wd*Hd;i++){if(!keep[i]){d[i*4+3]=0;continue}
    const a=d[i*4+3];d[i*4+3]=a<=24?0:Math.min(255,Math.round(90+a*1.5))} /* v1446 sheer design -> opaque body */
   g.putImageData(id,0,0);
   bb={x0:best.x0,y0:best.y0,x1:best.x1+1,y1:best.y1+1};
   /* bbox over kept body, not only largest component */
   let x0=Wd,y0=Hd,x1=0,y1=0;
   for(let y=0;y<Hd;y++)for(let xx=0;xx<Wd;xx++)if(keep[y*Wd+xx]){
    if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1>x0&&y1>y0)bb={x0,y0,x1:x1+1,y1:y1+1}}}catch(_){}
 c.__bb=bb;cells.set(idx,c);return c}

/* v1442 item4: every one of the 28 customization fields + class changes the
   whole design (proportions, colour grade, integrated features, aura),
   in creation preview, world and battle through this same draw path. */
const FIELDS1442=[['gender',2],['body',5],['height',4],['build',4],['skin',8],['face',6],['eyes',5],['eyeColor',8],['hetero',4],['brows',5],['nose',5],['lips',4],['ears',5],['horns',6],['hair',7],['hairColor',8],['highlights',6],['beard',5],['mustache',4],['scars',6],['tattoos',6],['markings',5],['wings',6],['tail',6],['aura',7],['outfit',8],['accessories',7],['voice',6]];
const OPTS1442={gender:['مرد','زن'],body:['متعادل','عضلانی','لاغر','تنومند','ظریف'],height:['کوتاه','متوسط','بلند','غول‌پیکر'],build:['باریک','ورزشی','پهن','سنگین'],skin:['روشن','گندمی','برنزه','تیره','خاکستری','سبز','آبی','سرخ'],face:['بیضی','زاویه‌دار','گرد','کشیده','وحشی','نجیب'],eyes:['بادامی','تیز','درشت','خواب‌آلود','گرگی'],eyeColor:['قهوه‌ای','آبی','سبز','کهربایی','سرخ','بنفش','طلایی','سفید'],hetero:['خاموش','سرخ/آبی','طلایی/بنفش','سبز/کهربایی'],brows:['طبیعی','ضخیم','تیز','کمانی','شکسته'],nose:['متوسط','باریک','پهن','عقابی','شکسته'],lips:['طبیعی','باریک','پر','تیره'],ears:['انسانی','الف بلند','الف کوتاه','حیوانی','پر'],horns:['بدون شاخ','قوچ','اژدها','گوزن','تک‌شاخ','اهریمن'],hair:['بلند موج‌دار','کوتاه','بافته','دم‌اسبی','موهاک','تراشیده','آشفته'],hairColor:['مشکی','سفید','نقره‌ای','قهوه‌ای','طلایی','سرخ','آبی','بنفش'],highlights:['بدون','سرخ','آبی','طلایی','بنفش','سفید'],beard:['بدون ریش','کوتاه','بلند','بافته','بزی'],mustache:['بدون سبیل','نازک','ضخیم','تاب‌دار'],scars:['بدون زخم','چشم','گونه','پیشانی','گردن','سوختگی'],tattoos:['بدون','اژدها','رون','قبیله‌ای','ستاره','مار'],markings:['بدون','رون پیشانی','خط چشم','نقش گردن','درخشش پوست'],wings:['بدون بال','اهریمن','فرشته','اژدها','پری','کلاغ'],tail:['بدون دم','اهریمن','گرگ','روباه','اژدها','گربه'],aura:['بدون هاله','آتش','یخ','برق','سایه','نور','ستاره'],outfit:['مشکی','سرخ','خاکستری','طلایی','آبی','سفید','سبز','بنفش'],accessories:['بدون','گردنبند','گوشواره','تاج','ماسک','حلقه','شنل'],voice:['عمیق','گرم','تیز','زمزمه','وحشی','نجیب']};
const CLASS1442={warrior:[1.10,1.02],paladin:[1.12,1.03],monk:[1.04,1.0],assassin:[.92,1.0],ranger:[.96,1.02],gunner:[1.0,1.0],wizard:[.94,1.04],priest:[.97,1.03],shaman:[1.05,1.01],summoner:[.95,1.03]};
function oi1442(cu,k){const o=OPTS1442[k],v=cu?cu[k]:undefined;const i=o.indexOf(v);return i>=0?i:(typeof v==='number'?((v%o.length)+o.length)%o.length:0)}
function design1442(cu,cls,race){cu=cu||{};const ix={};for(const[k]of FIELDS1442)ix[k]=oi1442(cu,k);
 const sig=FIELDS1442.map(([k])=>k+ix[k]).join('|')+'|'+cls+'|'+race;
 const h=hash(sig);
 const hScale=[.90,1,1.08,1.16][ix.height]*(CLASS1442[cls]?CLASS1442[cls][1]:1);
 const wScale=[1,.94,1.10,.90][ix.gender?0:0]*[1,1.07,.93,1.13,.91][ix.body]*[.94,1,1.09,1.15][ix.build]*(ix.gender?.94:1.04)*(CLASS1442[cls]?CLASS1442[cls][0]:1);
 const headW=[1,.94,1.08,.90,1.04,.96][ix.face]*(ix.gender?.95:1.02);
 const hueRaw=(ix.skin-3)*7+(ix.hairColor-3)*4+(ix.outfit-3)*5+(ix.eyeColor-3)*2+(ix.highlights)*3;
 const hue=Math.max(-10,Math.min(10,hueRaw)); /* v1444 v1442 hue up to 87deg turned green orc pale blue ghost; race identity colour preserved, customization colours live in features */
 const filter='hue-rotate('+hue+'deg) saturate('+(0.97+ix.skin*.008+ix.outfit*.004).toFixed(3)+') brightness('+(0.99+ix.skin*.003+ix.markings*.002).toFixed(3)+') contrast('+(0.99+ix.eyes*.004+ix.brows*.002).toFixed(3)+')';
 return{ix,sig,h,hScale,wScale,headW,filter,
  hair:['#111','#f5f5f5','#cfd8dc','#6d4c41','#ffd54f','#e53935','#42a5f5','#ab47bc'][ix.hairColor],
  eye:['#6d4c41','#42a5f5','#66bb6a','#ffb300','#e53935','#ab47bc','#ffd54f','#fff'][ix.eyeColor],
  aura:[null,'#ff7043','#80d8ff','#ffee58','#7c4dff','#fff1aa','#b388ff'][ix.aura],
  voicePulse:1+ix.voice*.35,featureSeed:h}}
function drawFeatures1442(d,W,H,now,part){const ix=d.ix;x.save();x.lineCap='round';const behind=part!=='front';
 /* wings + tail behind body, integrated at shoulder/hip anchors */
 if(behind&&ix.wings){x.fillStyle=['','#3a1030','#f5ead0','#5a1a1a','#9be7c4','#222'][ix.wings];x.globalAlpha=.88;
  for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.16,-H*.78);
   x.quadraticCurveTo(sd*W*.72,-H*(.92+ix.wings*.02),sd*W*.62,-H*.48);
   x.quadraticCurveTo(sd*W*.34,-H*.60,sd*W*.14,-H*.52);x.closePath();x.fill()}}
 if(behind&&ix.tail){x.strokeStyle=['','#7a1f3d','#6d4c41','#e07b39','#8e24aa','#424242'][ix.tail];x.lineWidth=4+ix.tail;
  x.beginPath();x.moveTo(-W*.18,-H*.34);x.quadraticCurveTo(-W*.62,-H*.30,-W*.58,-H*(.10+ix.tail*.03));x.stroke()}
 x.globalAlpha=1;
 if(behind){x.restore();return} /* v1444 face/hair features draw over body, wings/tail behind */
 /* ears + horns at head anchors */
 if(ix.ears){x.fillStyle=d.hair;for(const sd of[-1,1]){x.beginPath();
   x.moveTo(sd*W*.20*d.headW,-H*.90);x.lineTo(sd*W*(.34+ix.ears*.035),-H*(.98+ix.ears*.02));x.lineTo(sd*W*.18*d.headW,-H*.80);x.closePath();x.fill()}}
 if(ix.horns){x.strokeStyle=['','#d7ccc8','#37474f','#8d6e63','#fff8e1','#b71c1c'][ix.horns];x.lineWidth=3.5;
  for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.13,-H*.97);
   x.quadraticCurveTo(sd*W*(.24+ix.horns*.03),-H*1.10,sd*W*(.16+ix.horns*.045),-H*(1.04+ix.horns*.025));x.stroke()}}
 /* hair mass / beard / mustache in chosen colours */
 if(ix.hair!==5){x.fillStyle=d.hair;x.globalAlpha=.92;x.beginPath();
  x.ellipse(0,-H*.94,W*(.20+ix.hair*.012)*d.headW,H*(.055+ix.hair*.008),0,Math.PI,0);x.fill();
  if(ix.hair===0||ix.hair===2||ix.hair===3){x.fillRect(-W*.24,-H*.94,W*.09,H*(.20+ix.hair*.05));x.fillRect(W*.15,-H*.94,W*.09,H*(.20+ix.hair*.05))}}
 x.globalAlpha=1;
 if(ix.highlights){x.strokeStyle=['','#e53935','#42a5f5','#ffd54f','#ab47bc','#fff'][ix.highlights];x.lineWidth=2.5;
  x.beginPath();x.moveTo(-W*.16,-H*.99);x.quadraticCurveTo(0,-H*1.04,W*.16,-H*.97);x.stroke()}
 if(ix.beard){x.fillStyle=d.hair;x.beginPath();x.ellipse(0,-H*.80,W*.13,H*(.035+ix.beard*.022),0,0,Math.PI);x.fill()}
 if(ix.mustache){x.strokeStyle=d.hair;x.lineWidth=2+ix.mustache;x.beginPath();
  x.moveTo(-W*.09,-H*.825);x.quadraticCurveTo(0,-H*.81,W*.09,-H*.825);x.stroke()}
 /* eyes/brows/nose/lips/scar/marking: face design channels */
 x.fillStyle=d.eye;for(const sd of[-1,1]){x.beginPath();
  x.ellipse(sd*W*.085*d.headW,-H*.895,1.6+ix.eyes*.55,1.2+ix.eyes*.4,0,0,7);x.fill()}
 if(ix.hetero){x.fillStyle=['','#42a5f5','#ab47bc','#ffb300'][ix.hetero];x.beginPath();x.ellipse(W*.085*d.headW,-H*.895,2.4,1.8,0,0,7);x.fill()}
 x.strokeStyle='rgba(20,12,8,.85)';x.lineWidth=1+ix.brows*.55;
 for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.045,-H*.925);x.lineTo(sd*W*(.11+ix.brows*.012),-H*(.915+ix.brows*.006));x.stroke()}
 x.lineWidth=1.4;x.beginPath();x.moveTo(0,-H*.89);x.lineTo((ix.nose-2)*1.4,-H*.855);x.stroke();
 x.strokeStyle=['','#8d6e63','#e57373','#4a148c'][ix.lips];x.lineWidth=1.6+ix.lips*.8;
 x.beginPath();x.moveTo(-W*.05,-H*.835);x.quadraticCurveTo(0,-H*(.828+ix.lips*.004),W*.05,-H*.835);x.stroke();
 if(ix.scars){x.strokeStyle='rgba(255,205,190,.9)';x.lineWidth=1.8;x.beginPath();
  const sx=(ix.scars%3-1)*W*.09,sy=-H*(.96-ix.scars*.035);x.moveTo(sx,sy);x.lineTo(sx+W*.07,sy+H*.05);x.stroke()}
 if(ix.tattoos){x.strokeStyle=['','#263238','#7c4dff','#6d4c41','#ffb300','#2e7d32'][ix.tattoos];x.lineWidth=2;
  x.beginPath();x.arc(W*.20,-H*.62,4+ix.tattoos*1.6,0,4.4);x.stroke();
  x.beginPath();x.moveTo(-W*.24,-H*.58);x.lineTo(-W*.14,-H*(.50+ix.tattoos*.02));x.stroke()}
 if(ix.markings){x.fillStyle=['','#ffd54f','#80d8ff','#b388ff','#fff59d'][ix.markings];
  x.beginPath();x.arc(0,-H*.955,2+ix.markings,0,7);x.fill()}
 if(ix.accessories){x.strokeStyle='#ffd54f';x.lineWidth=2.4;
  if(ix.accessories===3){x.beginPath();x.moveTo(-W*.15,-H*1.0);x.lineTo(-W*.08,-H*1.08);x.lineTo(0,-H*1.01);x.lineTo(W*.08,-H*1.08);x.lineTo(W*.15,-H*1.0);x.stroke()}
  else if(ix.accessories===4){x.fillStyle='rgba(20,16,28,.88)';x.fillRect(-W*.17,-H*.93,W*.34,H*.07)}
  else if(ix.accessories===6){x.fillStyle='rgba(40,24,60,.75)';x.beginPath();x.moveTo(-W*.30,-H*.82);x.lineTo(W*.30,-H*.82);x.lineTo(W*.38,-H*.12);x.lineTo(-W*.38,-H*.12);x.closePath();x.fill()}
  else{x.beginPath();x.arc(0,-H*.78,5+ix.accessories*1.5,.3,2.8);x.stroke()}}
 /* voice: visible breath/aura pulse cadence, distinct per option */
 x.globalAlpha=.16+.08*Math.sin(now/(420/d.voicePulse));x.strokeStyle=d.aura||'#ffe9a8';x.lineWidth=1.6;
 x.beginPath();x.ellipse(0,-H*.84,W*(.24+ix.voice*.025),H*.05,0,0,7);x.stroke();
 x.restore()}
/* v1444 item7: equipped set is part of whole design identity across
   race/class/customization/animation/direction; gunner weapon changes the
   rifle design (length/grade/glow) and stays a horizontal rifle, bullet
   only, never shield/bow. Non-equippable potion/scroll use gets its own
   exact in-hand design animation. */
function equipped1444(){const out=[];try{const eq=(S.sourcePack&&S.sourcePack.equipped)||{};
 for(const k of Object.keys(eq))if(eq[k])out.push(k+'='+eq[k]);
 const rg=(S.regionGear&&S.regionGear.equipped)||{};
 for(const k of Object.keys(rg))if(rg[k])out.push('rg:'+k+'='+rg[k])}catch(_){}
 return out.sort()}
function itemDesign1444(race,cls,customSig,dir,frame){
 const items=equipped1444();
 return{items,sig:race+'|'+cls+'|'+customSig+'|'+items.join(',')+'|dir'+dir+'|f'+frame}}
function gunDesign1444(){const w=equipped1444().find(i=>/سلاح اصلی|weapon/.test(i));
 if(!w)return{len:58,hue:0,glow:null,starter:true};
 const h=hash(w);return{len:54+Math.round(h*10),hue:Math.round((h-.5)*36),
  glow:['#ffd75e','#80d8ff','#b388ff','#69f0ae'][Math.floor(h*997)%4],starter:false}}
function drawUse1444(W,H,now){const u=(typeof hero!=='undefined'&&hero.useAnim1444)||null;
 if(!u)return;const p=(now-u.start)/900;if(p>=1){hero.useAnim1444=null;return}
 const lift=Math.sin(Math.min(1,p)*Math.PI),hx=W*.30,hy=-H*(.52+lift*.34);
 x.save();x.globalAlpha=1;
 if(u.kind==='scroll'){x.fillStyle='#f3e2b3';x.strokeStyle='#8d6e63';x.lineWidth=2;
  x.beginPath();x.rect(hx-13,hy-17,26,34);x.fill();x.stroke();
  x.strokeStyle='#7c4dff';x.beginPath();x.arc(hx,hy,7+lift*5,0,7);x.stroke();
  x.fillStyle='#7c4dff';x.beginPath();x.arc(hx,hy,2.6,0,7);x.fill()}
 else{x.fillStyle='rgba(160,230,255,.55)';x.strokeStyle='#37474f';x.lineWidth=2;
  x.beginPath();x.moveTo(hx-4,hy-16);x.lineTo(hx+4,hy-16);x.lineTo(hx+4,hy-8);
  x.quadraticCurveTo(hx+11,hy,hx+9,hy+11);x.quadraticCurveTo(hx,hy+17,hx-9,hy+11);
  x.quadraticCurveTo(hx-11,hy,hx-4,hy-8);x.closePath();x.fill();x.stroke();
  x.fillStyle=u.kind==='food'?'#ffb74d':'#66bb6a';
  x.beginPath();x.ellipse(hx,hy+7,7.5,6,0,0,7);x.fill();
  x.fillStyle='#8d6e63';x.fillRect(hx-4.5,hy-20,9,5)}
 x.strokeStyle=u.kind==='scroll'?'#b388ff':'#a5d6a7';x.lineWidth=2;
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+now/240;
  x.beginPath();x.arc(hx+Math.cos(a)*(15+lift*8),hy+Math.sin(a)*(15+lift*8),2,0,7);x.stroke()}
 x.restore()}
try{if(typeof drink==='function'&&!drink.__use1444){const _drink1444=drink;
 drink=function(){const before=(typeof S!=='undefined'&&S.pot)||0;const r=_drink1444.apply(this,arguments);
  if(typeof S!=='undefined'&&S.pot<before&&typeof hero!=='undefined')
   hero.useAnim1444={kind:'potion',start:performance.now()};return r};drink.__use1444=true}}catch(_){}
try{if(typeof useSkyScroll1237==='function'&&!useSkyScroll1237.__use1444){const _scroll1444=useSkyScroll1237;
 useSkyScroll1237=function(){if(typeof hero!=='undefined')hero.useAnim1444={kind:'scroll',start:performance.now()};
  return _scroll1444.apply(this,arguments)};useSkyScroll1237.__use1444=true}}catch(_){}
function skillPose(now){
 const sa=(typeof hero!=='undefined'&&hero.skillAnim1429)||null;if(!sa)return null;
 const total=Math.max(120,sa.dur||450),p=Math.min(1,(now-sa.start)/total);
 if(p>=1&&now-sa.start>total+320){hero.skillAnim1429=null;return null}
 const sig=hash(sa.id+'|'+sa.shape+'|'+sa.cls),dirSign=sig>.5?1:-1;
 const anti=p<.42?Math.sin(p/.42*Math.PI/2):1,rel=p>=.42&&p<.72?Math.sin((p-.42)/.3*Math.PI):0,rec=p>=.72?1-(p-.72)/.28:0;
 const amp=.6+sig*.7;
 return {sa,p,sig,lean:dirSign*(anti*.10+rel*.16)*amp*(sa.heal?-.5:1),
  lunge:(rel*14-anti*5)*amp*(sa.aoe?0.4:1),raise:anti*(sa.heal?16:10)+rel*8,
  weaponAngle:dirSign*(anti*.9-rel*1.7)*amp,glow:Math.max(anti*.7,rel),rec}}
const prev=(typeof drawHero==='function')?drawHero:null;
window.__anim1429={races:30,walkFrames:120,runFrames:120,attackFrames:120,idleFrames:120,
 skillSignature:true,itemWorn:true,customization:true,rectangleGun:false,shieldGunner:false,
 npcBands:true,pose:skillPose,design1442,fields1442:FIELDS1442.map(f=>f[0]),itemDesign1444,gunDesign1444,opaqueBody1444:true,opaqueBody1446:true};
if(!prev)return;
drawHero=function(alpha){
 try{
  const race=(typeof S!=='undefined'&&(S.race1257||S.race))||'human'; /* v1440 race1257 authoritative: stale S.race switched orc->ice body after modules loaded */ if(typeof S!=='undefined'){S.race1257=race;S.race=race}
  const idx=RACES.indexOf(race);try{window.__heroDesign1442=design1442(S.custom1257||{},S.cls,race).sig}catch(_){} /* v1442 design identity even while atlas decodes */
  if(idx<0||(race==='human'&&S.cls==='gunner'&&!(typeof hero!=='undefined'&&hero.skillAnim1429)))return prev.apply(this,arguments);
  const c=cell(idx);if(!c)return prev.apply(this,arguments);
  const bb=c.__bb,bw=bb.x1-bb.x0,bh=bb.y1-bb.y0;
  const cu=S.custom1257||{};
  const d1442=design1442(cu,S.cls,race);window.__heroDesign1442=d1442.sig;
  const hScale=d1442.hScale,wScale=d1442.wScale;
  const H=((typeof scene!=='undefined'&&scene==='in')?112:104)*hScale /* v1440 interior hero=NPC 112 */,W=bw*H/bh*wScale;
  const now=performance.now(),sp=skillPose(now);
  const moving=!!hero.moving,run=moving&&(hero.speed||0)>235;
  const phase=moving?((hero.phase||0)%1):(now/2400+(hero.t||0))%1;
  const frame=Math.floor(phase*120)/120; /* 120 distinct quantized frames */
  const sw=moving?Math.sin(frame*Math.PI*2)*(run?13:9):Math.sin(frame*Math.PI*2)*1.2;
  const bob=moving?-Math.abs(Math.sin(frame*Math.PI*2))*(run?5:2.6):Math.sin(frame*Math.PI*2)*.7;
  const atk=hero.actionT>0?Math.sin((1-hero.actionT/.45)*Math.PI):0;
  const dir=hero.dir<0?-1:1;
  const lunge=atk*10+(sp?sp.lunge:0);
  alpha=1; /* v1446 opaque guarantee: entrance/depth alpha never ghosts the body; v1441 green opaque preserved */
  x.save();x.globalAlpha=alpha;
  x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(hero.x,hero.y-1.5,20,4.2,0,0,7);x.fill();
  if(d1442.aura){x.save();x.globalAlpha=.28+.12*Math.sin(now/300);
   x.strokeStyle=d1442.aura;x.lineWidth=2.5;x.beginPath();
   x.ellipse(hero.x,hero.y-4,26,7,0,0,7);x.stroke();x.restore()}
  const eqScale=H/116;
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x,hero.y,eqScale,dir,true);x.restore()}catch(_){}
  x.translate(hero.x+dir*lunge,hero.y+bob-(sp?sp.raise*.25:0));
  x.rotate((moving?sw*.0022:0)+(run?.05:0)*dir+atk*.06*dir+(sp?sp.lean*dir:0));
  x.scale(dir,1);
  try{x.filter='none'}catch(_){} /* v1446 no colour wash on body: race identity colour exact (orc stays green, never turquoise); customization colours live in features */
  drawFeatures1442(d1442,W,H,now,'behind');
  window.__heroItemDesign1444=itemDesign1444(race,S.cls,d1442.sig,dir,Math.floor(frame*120)).sig;
  const split=.54,ov=bw*.03,upperSway=-sw*.45;
  /* upper body counter-sway, centre coat strip, alternating leg halves with lift: real gait, soles stay grounded */
  for(let pass1446=0;pass1446<2;pass1446++){ /* v1446 double-draw: sheer painted alpha composites to opaque, stairs never show through legs */
  x.drawImage(c,bb.x0,bb.y0,bw,bh*split,-W/2+upperSway,-H,W,H*split);
  x.drawImage(c,bb.x0+bw*.42,bb.y0+bh*split,bw*.16,bh*(1-split),-W*.08,-H+H*split,W*.16,H*(1-split));
  x.drawImage(c,bb.x0,bb.y0+bh*split,bw/2+ov,bh*(1-split),-W/2+sw,-H+H*split-Math.max(0,sw)*.45,W/2+3,H*(1-split));
  x.drawImage(c,bb.x0+bw/2-ov,bb.y0+bh*split,bw/2+ov,bh*(1-split),-3-sw,-H+H*split-Math.max(0,-sw)*.45,W/2+3,H*(1-split))}
  try{x.filter='none'}catch(_){}
  drawFeatures1442(d1442,W,H,now,'front');
  drawUse1444(W,H,now);
  if(sp&&sp.glow>0){x.save();x.globalAlpha=.5*sp.glow;x.strokeStyle=sp.sa.color||'#ffe9a8';
   x.lineWidth=3;x.beginPath();
   const r=18+sp.p*26*(sp.sa.aoe?1.6:1);
   if(sp.sa.shape==='ring'||sp.sa.aoe)x.ellipse(0,-H*.55,r,r*.42,0,0,7);
   else if(sp.sa.heal){x.moveTo(0,-H-14);x.lineTo(0,-H*.35);x.moveTo(-12,-H*.72);x.lineTo(12,-H*.72)}
   else{x.arc(14,-H*.62,r*.7,sp.weaponAngle,sp.weaponAngle+2.1)}
   x.stroke();x.restore()}
  x.restore();
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x+dir*lunge,hero.y+bob,eqScale,dir,false);x.restore()}catch(_){}
  if(S.cls==='gunner'){
   const gun=window.__gunPrecut1359;
   if(gun&&gun.complete&&gun.naturalWidth){x.save();x.globalAlpha=alpha;
    const recoil=atk*5+(sp?sp.glow*6:0);
    x.translate(hero.x+dir*(16-recoil+lunge),hero.y-H*.52+bob-(sp?sp.raise*.4:0));
    x.rotate(dir*(sp?sp.weaponAngle*.25:-.04));x.scale(dir,1);
    const gd=gunDesign1444();window.__gunDesign1444=gd;
    try{x.filter='hue-rotate('+gd.hue+'deg)'}catch(_){}
    x.drawImage(gun,-14,-9,gd.len,18);
    try{x.filter='none'}catch(_){}
    if(gd.glow){x.strokeStyle=gd.glow;x.lineWidth=2;x.beginPath();
     x.moveTo(-10,7);x.lineTo(gd.len-18,7);x.stroke()}
    x.restore()}}
  window.__heroPainted1332=performance.now(); /* v1440 timestamp, main repaint gate compares time */
  return true;
 }catch(_){return prev.apply(this,arguments)}
};
})();
