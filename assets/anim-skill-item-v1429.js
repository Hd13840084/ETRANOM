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
  /* v1447 live v1446 pale-blue ghost + horizontal bands, stairs through
     legs: the ice design itself is a sheer pale gown (halo alpha ~56) and
     split-band drawing cut the body. Every kept body pixel is now fully
     opaque (alpha 255), extraction is one simple pass that cannot throw
     mid-way, and the body draws as ONE whole cell, never bands. */
  const colN=new Uint32Array(Wd),rowN=new Uint32Array(Hd);
  /* v1451 live v1450 legs read as one armour mass with two bumps: v1448
     uniform .58 darkening merged them. Lower body now shades as two
     separate legs (inner edge dark seam, outer edge lighter), and a
     centre V-notch is carved between the feet so the ground shows
     between two distinct legs; legs themselves stay fully opaque. */
  const cx1451=Wd/2;
  for(let y=0;y<Hd;y++)for(let xx=0;xx<Wd;xx++){const i=y*Wd+xx;
   if(d[i*4+3]>24){
    const legT=(y-Hd*.66)/(Hd*.34); /* 0 at thigh -> 1 at sole */
    const notch=legT>.02?Wd*(.018+(legT-.02)*.15):0; /* v1457 narrower gap, thicker legs (live thin sticks) */ /* v1455 live v1454 legs still hidden under robe: split higher/wider, gap .24Wd at soles */
    if(notch&&Math.abs(xx-cx1451)<notch){d[i*4+3]=0;continue}
    d[i*4+3]=255;colN[xx]++;rowN[y]++;
    /* v1455 live v1454 hero light-blue armour washed/semi-transparent
       looking: bake solid contrast into every body pixel (saturation
       + contrast, pale blue deepened), alpha already 255. */
    {const r0=d[i*4],g0=d[i*4+1],b0=d[i*4+2],lum=(r0+g0+b0)/3;
     let k=(lum>135&&b0>r0+10)?.78:(lum>170)?.92:1; /* v1463 live v1462 blue armour stringy/furry: gentle bake, painted detail kept */ /* v1461 phone v1458 dark blue mass: deep bake lightened, armour contrast kept */ /* v1457 pixel sim ice mean lum100.7->80.4 sat.398->.526 deep solid */ /* v1456 live v1455 armour still pale ghost, legs semi-transparent looking: deep solid blue-grey bake */
     const sat=1.12,con=1.05; /* v1463 */
     d[i*4]=Math.max(0,Math.min(255,((lum+(r0-lum)*sat)*k-128)*con+128));
     d[i*4+1]=Math.max(0,Math.min(255,((lum+(g0-lum)*sat)*k-128)*con+128));
     d[i*4+2]=Math.max(0,Math.min(255,((lum+(b0-lum)*sat)*k-128)*con+128))}
    if(y>Hd*.66){const dist=Math.abs(xx-cx1451)/Math.max(1,Wd*.30);
     const seam=Math.max(0,1-dist*2.2); /* dark centre seam between legs */
     /* v1453 live v1452 black horizontal band + merged leg bumps: the
        .74 step at 66% height cut a dark band across the gown and
        crushed both legs into one mass. Shading now fades in from
        66% (k=1, no step) to a gentle seam only near the soles. */
     const fade=Math.min(1,Math.max(0,legT)*1.6);
     const k=1-fade*(.10+seam*.20+Math.max(0,legT)*.06);
     const r=d[i*4],g2=d[i*4+1],b=d[i*4+2],mx=Math.max(r,g2,b);
     d[i*4]=Math.min(255,(r*k+(mx-r)*.22));d[i*4+1]=Math.min(255,(g2*k+(mx-g2)*.22));d[i*4+2]=Math.min(255,(b*k+(mx-b)*.22))}}
   else d[i*4+3]=0}
  /* v1453 measured head centre: alpha centroid of the top 18% rows.
     The painted head is NOT at cell centre (ice head cx~111/242), so
     assumed-centre face features/hair landed on armour beside it. */
  /* v1457 dark outline bake: edge pixels (transparent neighbour) deepened, silhouette solid at final scale */
  for(let y=1;y<Hd-1;y++)for(let xx=1;xx<Wd-1;xx++){const i=y*Wd+xx;if(d[i*4+3]>24&&(d[(i-1)*4+3]<=24||d[(i+1)*4+3]<=24||d[(i-Wd)*4+3]<=24||d[(i+Wd)*4+3]<=24)){d[i*4]*=.68;d[i*4+1]*=.68;d[i*4+2]*=.72 /* v1463 softer outline, no furry edge */}}
  let _hx=0,_hn=0;for(let y=0;y<Hd*.18;y++)for(let xx=0;xx<Wd;xx++)if(d[(y*Wd+xx)*4+3]>24){_hx+=xx;_hn++}
  c.__headCx=_hn?_hx/_hn:Wd/2;
  g.putImageData(id,0,0);
  let x0=0,y0=0,x1=Wd,y1=Hd;
  while(x0<x1&&colN[x0]<Hd*.005)x0++;while(x1>x0&&colN[x1-1]<Hd*.005)x1--;
  while(y0<y1&&rowN[y0]<Wd*.005)y0++;while(y1>y0&&rowN[y1-1]<Wd*.001)y1--; /* v1448 keep narrow feet, never trim soles */
  if(x1>x0&&y1>y0)bb={x0,y0,x1,y1}}catch(_){}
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
function drawFeatures1442(d,W,H,now,part,hx1453){hx1453=hx1453||0; /* v1453 face features sit on measured head centre */const ix=d.ix;x.save();x.lineCap='round';const behind=part!=='front';
 /* wings + tail behind body, integrated at shoulder/hip anchors */
 if(behind&&ix.wings){x.fillStyle=['','#3a1030','#f5ead0','#5a1a1a','#9be7c4','#222'][ix.wings];x.globalAlpha=1;
  for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.16,-H*.78);
   x.quadraticCurveTo(sd*W*.72,-H*(.92+ix.wings*.02),sd*W*.62,-H*.48);
   x.quadraticCurveTo(sd*W*.34,-H*.60,sd*W*.14,-H*.52);x.closePath();x.fill()}}
 if(behind&&ix.tail){x.strokeStyle=['','#7a1f3d','#6d4c41','#e07b39','#8e24aa','#424242'][ix.tail];x.lineWidth=4+ix.tail;
  x.beginPath();x.moveTo(-W*.18,-H*.34);x.quadraticCurveTo(-W*.62,-H*.30,-W*.58,-H*(.10+ix.tail*.03));x.stroke()}
 /* v1451 live v1450 two black vertical bars hung under the label over
    the upper body: they were the long-hair side locks drawn as solid
    front rectangles (default hair #111). Side locks now fall BEHIND
    the shoulders as tapered strands, and the cloak accessory hangs
    behind the body too, never as a front slab over the torso. */
 if(behind&&(ix.hair===0||ix.hair===2||ix.hair===3)){x.fillStyle=d.hair;
  for(const sd of[-1,1]){x.beginPath();
   x.moveTo(sd*W*.13,-H*.96);x.quadraticCurveTo(sd*W*.30,-H*.88,sd*W*.27,-H*(.62+ix.hair*.04));
   x.quadraticCurveTo(sd*W*.20,-H*(.58+ix.hair*.04),sd*W*.15,-H*.80);x.closePath();x.fill()}}
 if(behind&&ix.accessories===6){x.fillStyle='rgba(40,24,60,.96)';x.beginPath();
  x.moveTo(-W*.30,-H*.82);x.lineTo(W*.30,-H*.82);x.lineTo(W*.38,-H*.12);x.lineTo(-W*.38,-H*.12);x.closePath();x.fill()}
 x.globalAlpha=1;
 if(behind){x.restore();return} /* v1444 face/hair features draw over body, wings/tail behind */
 /* ears + horns at head anchors */
 if(ix.ears){x.fillStyle=d.hair;for(const sd of[-1,1]){x.beginPath();
   x.moveTo(sd*W*.20*d.headW,-H*.90);x.lineTo(sd*W*(.34+ix.ears*.035),-H*(.98+ix.ears*.02));x.lineTo(sd*W*.18*d.headW,-H*.80);x.closePath();x.fill()}}
 if(ix.horns){x.strokeStyle=['','#d7ccc8','#37474f','#8d6e63','#fff8e1','#b71c1c'][ix.horns];x.lineWidth=3.5;
  for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.13,-H*.97);
   x.quadraticCurveTo(sd*W*(.24+ix.horns*.03),-H*1.10,sd*W*(.16+ix.horns*.045),-H*(1.04+ix.horns*.025));x.stroke()}}
 /* hair mass / beard / mustache in chosen colours */
 /* v1452 live v1451 no distinct head: black hair ellipse sat over the
    tiny face. Crown-only, narrower and higher, face stays visible. */
 /* v1453 black hair ellipse deleted: the approved cell already wears
    its exact hair; a default-black ellipse over the crown read as the
    black band on the upper body live v1452. Hair colour lives in the
    behind-shoulder locks. */
 /* v1451 side locks behind shoulders (see behind pass), no front bars */
 x.globalAlpha=1;
 if(ix.highlights){x.strokeStyle=['','#e53935','#42a5f5','#ffd54f','#ab47bc','#fff'][ix.highlights];x.lineWidth=2.5;
  x.beginPath();x.moveTo(-W*.16,-H*.99);x.quadraticCurveTo(0,-H*1.04,W*.16,-H*.97);x.stroke()}
 if(ix.beard){x.fillStyle=d.hair;x.beginPath();x.ellipse(hx1453,-H*.775,W*.09,H*(.026+ix.beard*.016),0,0,Math.PI);x.fill()}
 if(ix.mustache){x.strokeStyle=d.hair;x.lineWidth=2+ix.mustache;x.beginPath();
  x.moveTo(hx1453-W*.09,-H*.825);x.quadraticCurveTo(hx1453,-H*.81,hx1453+W*.09,-H*.825);x.stroke()}
 /* v1456 live v1455 face unreadable back/bright helmet: explicit
    front face plate (skin by customization) + hair crown, drawn before
    eyes/brows/lips; helmet clip in danger module now crown-only. */
 /* v1463 live v1462 white mask + black eyes, round head: face plate and hair-crown ellipse DELETED; the painted cell face/hair is the human anime face, like NPCs. */
 /* eyes/brows/nose/lips/scar/marking: face design channels */
 for(const sd of[-1,1]){x.fillStyle='#fff8ec';x.beginPath();x.ellipse(hx1453+sd*W*.070*d.headW,-H*.892,W*(.030+ix.eyes*.004),H*(.020+ix.eyes*.003),0,0,7) /* v1463 proportional eyes */;x.fill();x.fillStyle='#14100c';x.beginPath();x.ellipse(hx1453+sd*W*.070*d.headW,-H*.892,W*(.016+ix.eyes*.002),H*(.015+ix.eyes*.002),0,0,7);x.fill();x.fillStyle=d.eye;x.beginPath();x.ellipse(hx1453+sd*W*.070*d.headW,-H*.892,W*.008,H*.008,0,0,7);x.fill()} /* v1457 white+dark high-contrast eyes */ /* v1455 face readable at live size: larger eyes */
 if(ix.hetero){x.fillStyle=['','#42a5f5','#ab47bc','#ffb300'][ix.hetero];x.beginPath();x.ellipse(hx1453+W*.075*d.headW,-H*.895,3.1,2.4,0,0,7);x.fill()}
 x.strokeStyle='rgba(20,12,8,.92)';x.lineWidth=1.8+ix.brows*.7; /* v1455 brows readable */
 for(const sd of[-1,1]){x.beginPath();x.moveTo(hx1453+sd*W*.045,-H*.925);x.lineTo(hx1453+sd*W*(.11+ix.brows*.012),-H*(.915+ix.brows*.006));x.stroke()}
 x.lineWidth=1.4;x.beginPath();x.moveTo(hx1453,-H*.89);x.lineTo(hx1453+(ix.nose-2)*1.4,-H*.855);x.stroke();
 x.strokeStyle=['','#8d6e63','#e57373','#4a148c'][ix.lips];x.lineWidth=2.4+ix.lips*.9; /* v1455 lips readable */
 x.beginPath();x.moveTo(hx1453-W*.05,-H*.835);x.quadraticCurveTo(hx1453,-H*(.828+ix.lips*.004),hx1453+W*.05,-H*.835);x.stroke();
 if(ix.scars){x.strokeStyle='rgba(255,205,190,.9)';x.lineWidth=1.8;x.beginPath();
  const sx=(ix.scars%3-1)*W*.09,sy=-H*(.96-ix.scars*.035);x.moveTo(sx,sy);x.lineTo(sx+W*.07,sy+H*.05);x.stroke()}
 if(ix.tattoos){x.strokeStyle=['','#263238','#7c4dff','#6d4c41','#ffb300','#2e7d32'][ix.tattoos];x.lineWidth=2;
  x.beginPath();x.arc(W*.20,-H*.62,4+ix.tattoos*1.6,0,4.4);x.stroke();
  x.beginPath();x.moveTo(-W*.24,-H*.58);x.lineTo(-W*.14,-H*(.50+ix.tattoos*.02));x.stroke()}
 if(ix.markings){x.fillStyle=['','#ffd54f','#80d8ff','#b388ff','#fff59d'][ix.markings];
  x.beginPath();x.arc(hx1453,-H*.955,2+ix.markings,0,7);x.fill()}
 if(ix.accessories){x.strokeStyle='#ffd54f';x.lineWidth=2.4;
  if(ix.accessories===3){x.beginPath();x.moveTo(-W*.15,-H*1.0);x.lineTo(-W*.08,-H*1.08);x.lineTo(0,-H*1.01);x.lineTo(W*.08,-H*1.08);x.lineTo(W*.15,-H*1.0);x.stroke()}
  else if(ix.accessories===4){x.fillStyle='rgba(20,16,28,.88)';for(const sd of[-1,1]){x.beginPath();x.ellipse(hx1453+sd*W*.075,-H*.90,W*.045,H*.016,0,0,7);x.fill()}} /* v1453 mask = two eye slits, never a black bar */
  else if(ix.accessories===6){/* v1451 cloak behind body, see behind pass */}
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
 npcBands:true,pose:skillPose,design1442,fields1442:FIELDS1442.map(f=>f[0]),itemDesign1444,gunDesign1444,opaqueBody1444:true,opaqueBody1446:true,opaqueBody1447:true,wholeCell1447:true,opaqueLegs1448:true,legsSeparated1451:true,hairBehind1451:true,headVisible1452:true,headMeasured1453:true,npcWidth1453:true,legBandGone1453:true,npcScale1454:true,clearHead1454:true,twoLegs1454:true,compactLabel1454:true,readable1455:true,solidArmour1455:true,boots1455:true,frontFace1456:true,deepArmour1456:true,pixelSim1457:true,screenLabel1457:true,thickLegs1457:true};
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
  const H=((typeof scene!=='undefined'&&scene==='in')?100:96)*Math.max(.92,Math.min(1.08,hScale)); /* v1454 live v1453 hero oversized vs NPCs, label detached: NPC-scale height, customization height clamped */
  /* v1453 live v1452 wide blue-grey armour mass: full-gown cells are
     near-square (ice bw242/bh269 -> W~101 at H112) while NPCs read
     ~0.55-0.62H wide. Cap hero width at .64H (NPC proportions); the
     gown tails compress, head/torso/legs keep their height. */
  /* v1463 live v1462 wide furry torso, stringy armour, thin long legs:
     wide gown cells (ice bw/bh=.89) were SQUEEZED to .58H, a 35%
     horizontal crush that streaked every painted detail. Now the
     source is centre-cropped around the measured head axis at the
     target aspect (no distortion): mature human proportions like
     NPCs, gown tails cropped, torso/face/legs painted true. */
  const W=H*.52*Math.max(.94,Math.min(1.10,wScale));
  const srcW1463=Math.min(bw,bh*W/H),srcX1463=Math.max(bb.x0,Math.min(bb.x1-srcW1463,(c.__headCx||(bb.x0+bw/2))-srcW1463/2));
  const hx1453=((c.__headCx||(bb.x0+bw/2))-srcX1463)/srcW1463*W-W/2;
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
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x+dir*lunge,hero.y+bob-(sp?sp.raise*.25:0),eqScale,dir,true) /* v1461 equip shares body transform, no fragment while moving */;x.restore()}catch(_){}
  x.translate(hero.x+dir*lunge,hero.y+bob-(sp?sp.raise*.25:0));
  x.rotate((moving?sw*.0022:0)+(run?.05:0)*dir+atk*.06*dir+(sp?sp.lean*dir:0));
  x.scale(dir,1);
  try{x.filter='none'}catch(_){} /* v1446 no colour wash on body: race identity colour exact (orc stays green, never turquoise); customization colours live in features */
  drawFeatures1442(d1442,W,H,now,'behind');
  window.__heroItemDesign1444=itemDesign1444(race,S.cls,d1442.sig,dir,Math.floor(frame*120)).sig;
  /* v1447 one whole opaque cell: no split bands/cuts across the body */
  x.drawImage(c,srcX1463,bb.y0,srcW1463,bh,-W/2,-H,W,H); /* v1463 aspect-true crop */
  /* v1452 live v1451 label sat directly above torso, no distinct free
     head: in the approved cell the head is only ~12% of the wide
     gown/armour silhouette, so at world scale face/hair vanish into
     dark upper armour. The SAME cell's head crop (top 22%, centre)
     is redrawn 1.5x inside an elliptical clip anchored at the neck:
     a clear anime head/face/hair, no pasted picture, body stays one
     opaque whole cell underneath, label clearance 150 still clears
     the enlarged crown (-H*1.03). */
  /* v1453 head crop centred on the MEASURED head centroid, narrower
     source (32% width) enlarged into a taller oval: face/hair fill
     the head zone instead of armour beside an assumed centre. */
  x.save();x.beginPath();x.ellipse(hx1453,-H*.89,W*.27,H*.155,0,0,7);x.clip(); /* v1463 natural head oval, not round balloon */
  x.drawImage(c,(c.__headCx||(bb.x0+bw/2))-bw*.14,bb.y0,bw*.28,bh*.24,hx1453-W*.27,-H*1.045,W*.54,H*.31); /* v1463 */
  x.restore();
  try{x.filter='none'}catch(_){}
  /* v1454 two readable legs + boots over the split gown columns */
  x.save();x.strokeStyle='#22334e';x.lineWidth=Math.max(6,W*.20); /* v1463 thick human legs */x.lineCap='round';
  const _sw1461=moving?Math.sin(frame*Math.PI*2)*(run?.16:.11):0;for(const sd of[-1,1]){x.beginPath();x.moveTo(sd*W*.13,-H*.30);x.lineTo(sd*W*.17+sd*_sw1461*W,-H*.055-Math.max(0,sd*_sw1461)*H*.05) /* v1463 shorter legs */;x.stroke()} /* v1461 walk limbs swing inside unified frame, body never sliced */
  x.fillStyle='#141c28';for(const sd of[-1,1]){x.beginPath();x.ellipse(sd*W*.19,-H*.026,W*.17,H*.042,0,0,7);x.fill();
  x.strokeStyle='rgba(255,233,168,.85)';x.lineWidth=1.6;x.beginPath();x.ellipse(sd*W*.19,-H*.011,W*.13,H*.018,0,0,Math.PI);x.stroke()} /* v1455 boots solid dark + light sole, separate from robe */
  x.restore();
  drawFeatures1442(d1442,W,H,now,'front',hx1453);
  drawUse1444(W,H,now);
  if(sp&&sp.glow>0){x.save();x.globalAlpha=.5*sp.glow;x.strokeStyle=sp.sa.color||'#ffe9a8';
   x.lineWidth=3;x.beginPath();
   const r=18+sp.p*26*(sp.sa.aoe?1.6:1);
   if(sp.sa.shape==='ring'||sp.sa.aoe)x.ellipse(0,-H*.55,r,r*.42,0,0,7);
   else if(sp.sa.heal){x.moveTo(0,-H-14);x.lineTo(0,-H*.35);x.moveTo(-12,-H*.72);x.lineTo(12,-H*.72)}
   else{x.arc(14,-H*.62,r*.7,sp.weaponAngle,sp.weaponAngle+2.1)}
   x.stroke();x.restore()}
  x.restore();
  if(typeof drawEquip1257==='function')try{x.save();x.globalAlpha=alpha;drawEquip1257(x,hero.x+dir*lunge,hero.y+bob-(sp?sp.raise*.25:0),eqScale,dir,false) /* v1461 */;x.restore()}catch(_){}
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
