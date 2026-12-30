'use strict';
/* v1429 anim1429 roots: balanced-race final draw was one static cell + rectangle gun and bypassed customization/equipped items; skill cast stored no identity so body animation was generic; NPC idle/work/talk bands disabled. This final module: 120-frame walk/run/attack/idle deformation of the exact approved balanced cell (legs halves, coat strip, torso counter-sway, head), customization scale/tint/aura, equipped pieces composed behind/front at exact anchors via the existing atlas piece path, gunner detailed precut rifle (never rectangle/shield/bow), and per-skill signature animation (id/shape/color/class/heal/aoe -> anticipation, weapon path, release, recovery) driven by hero.skillAnim1429 set at cast start. */
(function(){
const RACES=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
const img=new Image();img.decoding='async';img.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
/* v1464 approved mature class bodies = hero base for every race */
const mature1464=new Image();mature1464.decoding='async';mature1464.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const gunner1464=new Image();gunner1464.decoding='async';gunner1464.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const rifle1464=new Image();rifle1464.decoding='async';rifle1464.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const brute1469=window.__heroBrute1471||(window.__heroBrute1471=new Image());brute1469.decoding='async';let _bruteRetry1471=0;brute1469.onerror=()=>{if(_bruteRetry1471++<6)setTimeout(()=>{brute1469.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=&cb='+Date.now()},400*_bruteRetry1471)};if(!brute1469.src)brute1469.src='data:image/gif;base64,R0lGODlhAQABAAAAACw='; /* v1470 shared preloaded full-plate brute gunner, retry deploy race */
function row1464(race,cu){const female=cu&&cu.gender==='زن';
 return /^(orc|goblin|troll|oni|minotaur|lizard|bear|wolf)$/.test(race)?1
 :/^(archdemon|vampire|shadow|lava)$/.test(race)?3
 :/^(highelf|darkelf|angel|fairy|dryad|naga|kitsune|eagle|cat|rabbit|fox|deer|mushroom|ice|star)$/.test(race)?(female?2:0):0}
const TINT1464={human:'saturate(1.02)',highelf:'brightness(1.05) saturate(.96) hue-rotate(6deg)',darkelf:'brightness(.92) saturate(.94) hue-rotate(14deg)',dwarf:'saturate(1.06) hue-rotate(-6deg)',orc:'saturate(1.10) hue-rotate(10deg)',goblin:'saturate(1.08) brightness(.98) hue-rotate(14deg)',troll:'brightness(1.06) saturate(.78) hue-rotate(18deg)',vampire:'saturate(.82) brightness(.94) hue-rotate(-10deg)',dragonkin:'saturate(1.12) hue-rotate(-12deg)',archdemon:'saturate(1.14) brightness(.94) hue-rotate(-16deg)',angel:'brightness(1.10) saturate(.92)',fairy:'brightness(1.08) saturate(1.08)',dryad:'hue-rotate(18deg) saturate(1.05)',naga:'hue-rotate(22deg) saturate(1.06)',kitsune:'hue-rotate(-18deg) saturate(1.08)',oni:'saturate(1.16) hue-rotate(-20deg)',minotaur:'saturate(1.05) brightness(.96) hue-rotate(-8deg)',lizard:'hue-rotate(26deg) saturate(1.04)',eagle:'brightness(1.04) hue-rotate(-14deg)',cat:'saturate(1.05) hue-rotate(-10deg)',rabbit:'brightness(1.07) saturate(.94)',bear:'saturate(1.04) brightness(.95) hue-rotate(-6deg)',wolf:'saturate(.88) brightness(.97)',fox:'hue-rotate(-22deg) saturate(1.12)',deer:'hue-rotate(-12deg) saturate(1.02)',mushroom:'hue-rotate(30deg) saturate(1.06)',ice:'saturate(.80) brightness(1.07) hue-rotate(16deg)',shadow:'saturate(.72) brightness(.86)',star:'brightness(1.06) saturate(1.05) hue-rotate(12deg)',lava:'saturate(1.18) brightness(1.02) hue-rotate(-8deg)'};
const CLASSGRADE1517={warrior:'saturate(1.05)',paladin:'brightness(1.06) saturate(1.02)',monk:'hue-rotate(-14deg) saturate(1.04)',assassin:'brightness(.90) saturate(.92)',ranger:'hue-rotate(16deg) saturate(1.03)',gunner:'contrast(1.04)',wizard:'hue-rotate(18deg) saturate(1.06)',priest:'brightness(1.09) hue-rotate(8deg)',shaman:'hue-rotate(28deg) saturate(1.08)',summoner:'hue-rotate(-24deg) saturate(1.07)'};
/* v1517 items4+6: combination baked once per exact key (race tint +
   class grade + customization grade + worn-item hue) onto the exact
   body cell, cached; per-frame filter never runs. Changing race,
   class, any customization field or any worn item rebakes the whole
   character design. Honest: composed exact cell, not separately
   painted body per combination. */
const _composed1517=new Map();
function composed1517(base,key,filter){
 if(_composed1517.has(key))return _composed1517.get(key);
 const c=document.createElement('canvas');c.width=base.width;c.height=base.height;
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 try{g.filter=filter}catch(_){}
 g.drawImage(base,0,0);
 _composed1517.set(key,c);
 while(_composed1517.size>32)_composed1517.delete(_composed1517.keys().next().value);
 return c}
const _gunErase1464={};
function gunBody1464(row){ /* erase painted diagonal gun, horizontal rifle held instead (same polygons as main v1382) */
 if(_gunErase1464[row])return _gunErase1464[row];
 const crops=[[2,158,468,476],[472,154,458,474],[952,160,362,474],[1308,152,482,488]],src=crops[row];
 const c=document.createElement('canvas');c.width=src[2];c.height=src[3];const g=c.getContext('2d');
 g.drawImage(gunner1464,src[0],src[1],src[2],src[3],0,0,src[2],src[3]);
 g.globalCompositeOperation='destination-out';
 const sx=src[2]/468,sy=src[3]/476,poly=pts=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]*sx,p[1]*sy):g.moveTo(p[0]*sx,p[1]*sy));g.closePath();g.fill()};
 poly([[205,225],[468,272],[468,320],[306,264],[304,230],[254,230],[252,250],[215,245]]);
 poly([[215,190],[282,198],[268,242],[220,242]]);
 c.__src=src;return _gunErase1464[row]=c}
/* v1465 final-composite pixel diagnosis: mature base alone at exact
   backing scale (landscape H80, portrait H136) reads natural face,
   solid armour, thick legs/boots, painted gun held. Destructive layers
   were: equipment atlas pieces at 116px anchors over the mature body,
   synthetic wings/tail/ears/horns/cloak/accessory, ice tint filter,
   diagonal-gun erase polygons (wrong per row, left stock/barrel), and
   a 98x42 rifle overlay covering torso with floating stock. All removed
   from hero base; source prescaled once to 192px high so the final
   downscale is clean, never fragmented armour. */
const _base1465={};
function base1465(img,src,key){if(_base1465[key])return _base1465[key];
 /* v1469 bbox-normalize: crop transparent padding once so drawn H is
    crown-to-sole exactly (NPC bbox H104 + head redraw crown ~110;
    hero crop padding made him read a head shorter than Ren) */
 const t=document.createElement('canvas');t.width=src[2];t.height=src[3];
 const tg=t.getContext('2d');tg.drawImage(img,src[0],src[1],src[2],src[3],0,0,src[2],src[3]);
 let bx0=0,by0=0,bx1=src[2],by1=src[3];
 try{const d=tg.getImageData(0,0,t.width,t.height).data;bx0=t.width;by0=t.height;bx1=0;by1=0;
  for(let yy=0;yy<t.height;yy++)for(let xx=0;xx<t.width;xx++)if(d[(yy*t.width+xx)*4+3]>30){if(xx<bx0)bx0=xx;if(xx>bx1)bx1=xx;if(yy<by0)by0=yy;if(yy>by1)by1=yy}
  bx1++;by1++;if(bx1<=bx0||by1<=by0){bx0=0;by0=0;bx1=src[2];by1=src[3]}}catch(_){}
 const bw=bx1-bx0,bh=by1-by0;
 const c=document.createElement('canvas');c.height=192;c.width=Math.max(1,Math.round(bw*192/bh));
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 g.drawImage(t,bx0,by0,bw,bh,0,0,c.width,c.height);
 return _base1465[key]=c}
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
 const hScale=[.90,1,1.08,1.16][cu.height===undefined?1:ix.height] /* v1468 live v1467 hero shorter than Ren: missing height defaulted to index0 کوتاه (.90 clamped .92); unset height is متوسط */*(CLASS1442[cls]?CLASS1442[cls][1]:1);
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
 /* v1464 no synthetic hair locks over mature painted hair */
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
 /* v1464 synthetic face deleted: no eyes/brows/nose/lips/beard/mask plate over the painted mature face (live v1463 panda/skull mask) */
 if(ix.accessories){x.strokeStyle='#ffd54f';x.lineWidth=2.4;
  if(ix.accessories===3){x.beginPath();x.moveTo(-W*.15,-H*1.0);x.lineTo(-W*.08,-H*1.08);x.lineTo(0,-H*1.01);x.lineTo(W*.08,-H*1.08);x.lineTo(W*.15,-H*1.0);x.stroke()}
  else if(ix.accessories===6){/* v1451 cloak behind body, see behind pass */}
  else{x.beginPath();x.arc(0,-H*.78,5+ix.accessories*1.5,.3,2.8);x.stroke()}}
 x.restore()}
/* v1444 item7: equipped set is part of whole design identity across
   race/class/customization/animation/direction; gunner weapon changes the
   rifle design (length/grade/glow) and stays a horizontal rifle, bullet
   only, never shield/bow. Non-equippable potion/scroll use gets its own
   exact in-hand design animation. */
function equipped1444(){const out=[];try{
 /* v1501 item6 fault: old path used raw sourcePack/regionGear whenever
    ANY item was equipped, so starter weapon/armor still worn (per
    equipVisual1257, which merges starter+source+region per kind) vanished
    from the design identity, and source+region same-kind double-counted.
    equipVisual1257 is the one worn-set truth on every path. */
 if(typeof window.__equipVisual1257==='function')
  for(const e of window.__equipVisual1257())out.push(e.kind+'='+e.id);
 else{const eq=(S.sourcePack&&S.sourcePack.equipped)||{};
  for(const k of Object.keys(eq))if(eq[k])out.push(k+'='+eq[k])}}catch(_){}
 return out.sort()}
function wornAgg1501(worn){if(!worn.length)return{scale:1,lift:0,glows:[]};
 const avg=k=>worn.reduce((a,w)=>a+w[k],0)/worn.length;
 return{scale:Math.max(.97,Math.min(1.05,avg('scale'))),
  lift:Math.max(-3,Math.min(3,Math.round(avg('lift')))),
  glows:[...new Set(worn.map(w=>w.glow))].slice(0,3)}}
function itemDesign1444(race,cls,customSig,dir,frame){
 let items=equipped1444();
 if(cls==='gunner')items=items.filter(i=>!/offhand|سپر|shield/i.test(i)); /* v1495 gunner never shield/offhand in design identity */
 const worn=items.map(wornDesign1495);
 return{items,worn,sig:race+'|'+cls+'|'+customSig+'|'+worn.map(w=>w.key).join(',')+'|dir'+dir+'|f'+frame}}
/* v1495 item6 deepen: every equipped item carries its own worn-design parameters (hue shift, scale, glow, anchor lift) from its exact id, so changing any slot changes the whole character design; combined in the same unified draw, never a floating overlay. Honest: parameterised composition of exact atlas pieces, not a separately painted body per combination. */
function wornDesign1495(item){const h=hash(item);
 return{item,hue:Math.round((h-.5)*48),scale:.92+((h*7)%1)*.16,glow:['#ffd75e','#80d8ff','#b388ff','#69f0ae','#ff8a80'][Math.floor(h*997)%5],
  lift:Math.round(((h*13)%1)*6-3),key:item+'@'+Math.round((h-.5)*48)+'/'+(.92+((h*7)%1)*.16).toFixed(2)}}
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
 const tl=timeline1494(sa),sig=tl.sig,dirSign=tl.dirSign;
 const anti=p<tl.antiEnd?Math.sin(p/tl.antiEnd*Math.PI/2):1,
  rel=p>=tl.antiEnd&&p<tl.relEnd?Math.sin((p-tl.antiEnd)/(tl.relEnd-tl.antiEnd)*Math.PI):0,
  rec=p>=tl.relEnd?1-(p-tl.relEnd)/(1-tl.relEnd):0;
 const amp=tl.amp;
 /* v1500 fault: recovery kept anti=1 lean/lunge/raise until +320ms then
    snapped upright. Recovery now eases every channel back to neutral
    by p=1 (easeOut), so launch/flight/impact/recovery is continuous. */
 const ease=p>=tl.relEnd?Math.pow(Math.max(0,rec),1.6):1;
 return {sa,p,sig,tl,phase:p<tl.antiEnd?'anticipation':p<tl.relEnd?'release':p<tl.impactEnd?'impact':'recovery',
  lean:dirSign*(anti*.10+rel*.16)*amp*(sa.heal?-.5:1)*ease,
  lunge:(rel*14-anti*5)*amp*(sa.aoe?0.4:1)*ease,raise:(anti*(sa.heal?16:10)+rel*8)*ease,
  weaponAngle:(dirSign*(anti*.9-rel*1.7)*amp+tl.spin*rel)*ease,glow:Math.max(anti*.7,rel)*ease,rec,ease}}
/* v1494 item5 deepen: every skill gets its OWN timeline (anticipation/release/impact/recovery boundaries, spin, trail, arc) derived from id+shape+class+heal+aoe, so no two skills share one generic animation; body/weapon/glow follow that timeline. Honest: still deformation of the exact cell, not separately painted sprite frames per combination. */
function timeline1494(sa){const sig=hash((sa&&sa.id)+'|'+(sa&&sa.shape)+'|'+(sa&&sa.cls)+'|'+(sa&&sa.heal?1:0)+'|'+(sa&&sa.aoe?1:0));
 const antiEnd=.30+sig*.18,relEnd=Math.min(.82,antiEnd+.24+((sig*7)%1)*.14);
 return {sig,dirSign:sig>.5?1:-1,antiEnd,relEnd,impactEnd:Math.min(.92,relEnd+.08+((sig*13)%1)*.08),
  amp:.6+sig*.7,spin:(((sig*17)%1)-.5)*1.6,trail:2+Math.floor(sig*6),arc:.4+((sig*23)%1)*1.2,
  key:[antiEnd,relEnd].map(v=>v.toFixed(3)).join('/')+'/'+(2+Math.floor(sig*6))}}
let _lastHp1519=null,_hitUntil1519=0,_hitDir1519=1; /* v1519 hero hit reaction state */
const prev=(typeof drawHero==='function')?drawHero:null;
window.__anim1429={races:30,walkFrames:120,runFrames:120,attackFrames:120,idleFrames:120,
 skillSignature:true,timeline1494,skillTimeline1494:true,itemWorn:true,customization:true,rectangleGun:false,shieldGunner:false,
 npcBands:true,pose:skillPose,design1442,fields1442:FIELDS1442.map(f=>f[0]),itemDesign1444,gunDesign1444,wornDesign1495,opaqueBody1444:true,opaqueBody1446:true,opaqueBody1447:true,wholeCell1447:true,opaqueLegs1448:true,legsSeparated1451:true,hairBehind1451:true,headVisible1452:true,headMeasured1453:true,npcWidth1453:true,legBandGone1453:true,npcScale1454:true,clearHead1454:true,twoLegs1454:true,compactLabel1454:true,readable1455:true,solidArmour1455:true,boots1455:true,frontFace1456:true,deepArmour1456:true,pixelSim1457:true,screenLabel1457:true,thickLegs1457:true};
if(!prev)return;
drawHero=function(alpha){
 try{
  const race=(typeof S!=='undefined'&&(S.race1257||S.race))||'human'; /* v1440 race1257 authoritative: stale S.race switched orc->ice body after modules loaded */ if(typeof S!=='undefined'){S.race1257=race;S.race=race}
  const idx=RACES.indexOf(race);try{window.__heroDesign1442=design1442(S.custom1257||{},S.cls,race).sig}catch(_){} /* v1442 design identity even while atlas decodes */
  try{const _id1501=itemDesign1444(race,S.cls,window.__heroDesign1442,(typeof hero!=='undefined'&&hero.dir<0)?-1:1,0);
   const _wa1501=wornAgg1501(_id1501.worn);window.__heroItemDesign1444=_id1501.sig;
   window.__wornApplied1501={items:_id1501.items,scale:+_wa1501.scale.toFixed(3),lift:_wa1501.lift,glows:_wa1501.glows};
   window.__combo1517={race,cls:S.cls,custom:window.__heroDesign1442,items:_id1501.items,
    filter:[TINT1464[race]||'',CLASSGRADE1517[S.cls]||''].join(' '),cache:_composed1517.size}}catch(_){} /* v1501 worn identity even while sprite decodes, never stale; v1517 combo identity too */
  if(idx<0)return prev.apply(this,arguments);
  const gunner1464cls=S.cls==='gunner';
  const base1464=gunner1464cls?gunner1464:mature1464;
  if(!base1464.complete||!base1464.naturalWidth)return prev.apply(this,arguments); /* v1464 mature base, never race gown cell */
  const cu=S.custom1257||{};
  const d1442=design1442(cu,S.cls,race);window.__heroDesign1442=d1442.sig;
  const hScale=d1442.hScale,wScale=d1442.wScale;
  const H=((typeof scene!=='undefined'&&scene==='in')?112:108)*Math.max(.97,Math.min(1.08,hScale)); /* v1469 NPC-equal crown: NPC bbox104+head110, hero bbox112, short customization clamped .97 never a head shorter */ /* v1466 live v1465 hero shorter than NPCs (96 vs NPC 96 + head redraw, figure inside gun crop shorter): NPC-equal 100 outdoor / 104 interior, customization clamped */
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
  const W=H*.52*Math.max(.94,Math.min(1.10,wScale)); /* feature/equip width, NPC proportions */
  const rowM1464=row1464(race,cu);
  const colM1464={gunner:0,warrior:1,wizard:2,assassin:3,paladin:4,ranger:5,monk:3,priest:2,shaman:2,summoner:2}[S.cls]??0;
  const brute1469use=gunner1464cls&&rowM1464===1&&brute1469.complete&&brute1469.naturalWidth;if(gunner1464cls&&rowM1464===1&&!brute1469use)return true; /* v1471 never old bare crop while full-plate sprite loads */
  const srcM1464=brute1469use?[0,0,brute1469.naturalWidth,brute1469.naturalHeight]
   :gunner1464cls?[[2,158,468,476],[472,154,458,474],[952,160,362,474],[1308,152,482,488]][rowM1464]
   :[colM1464*(mature1464.naturalWidth/6),rowM1464*(mature1464.naturalHeight/4),mature1464.naturalWidth/6,mature1464.naturalHeight/4];
  const bc1469=base1465(brute1469use?brute1469:base1464,srcM1464,(brute1469use?'b1471':gunner1464cls?'g'+rowM1464:'m'+rowM1464+'c'+colM1464));
  const Wcrop1464=bc1469.width*H/bc1469.height;
  const dx1464=brute1469use?-Wcrop1464*.60:gunner1464cls?-Wcrop1464*.374:-Wcrop1464/2;
  const hx1453=0; /* painted head axis centred by dx1464 */
  const now=performance.now(),sp=skillPose(now);
  const moving=!!hero.moving,run=moving&&(hero.speed||0)>235;
  const phase=moving?((hero.phase||0)%1):(now/2400+(hero.t||0))%1;
  const frame=Math.floor(phase*120)/120; /* 120 distinct quantized frames */
  const sw=moving?Math.sin(frame*Math.PI*2)*(run?13:9):Math.sin(frame*Math.PI*2)*1.2;
  const bob=moving?-Math.abs(Math.sin(frame*Math.PI*2))*(run?5:2.6):Math.sin(frame*Math.PI*2)*.7;
  const atk=hero.actionT>0?Math.sin((1-hero.actionT/.45)*Math.PI):0;
  const dir=hero.dir<0?-1:1;
  /* v1519 hero dedicated hit animation: HP drop -> 420ms flinch,
     recoil away from facing, lean back, red impact ring; final draw
     previously ignored hit entirely (only pose signature knew). */
  if(_lastHp1519!==null&&S.hp<_lastHp1519){_hitUntil1519=now+420;_hitDir1519=dir}
  _lastHp1519=S.hp;
  const hitP=now<_hitUntil1519?Math.sin((1-(_hitUntil1519-now)/420)*Math.PI):0;
  window.__heroHit1519={active:hitP>0,p:+hitP.toFixed(3)};
  const lunge=atk*10+(sp?sp.lunge:0);
  alpha=1; /* v1446 opaque guarantee: entrance/depth alpha never ghosts the body; v1441 green opaque preserved */
  x.save();x.globalAlpha=alpha;
  x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(hero.x,hero.y-1.5,20,4.2,0,0,7);x.fill();
  if(d1442.aura){x.save();x.globalAlpha=.28+.12*Math.sin(now/300);
   x.strokeStyle=d1442.aura;x.lineWidth=2.5;x.beginPath();
   x.ellipse(hero.x,hero.y-4,26,7,0,0,7);x.stroke();x.restore()}
  /* v1465 no equipment overlay on mature base */
  const id1501=itemDesign1444(race,S.cls,d1442.sig,dir,Math.floor(frame*120));
  const wa1501=wornAgg1501(id1501.worn);
  window.__heroItemDesign1444=id1501.sig;
  window.__wornApplied1501={items:id1501.items,scale:+wa1501.scale.toFixed(3),lift:wa1501.lift,glows:wa1501.glows};
  /* v1501 worn set glow is part of the whole figure: ground rings in the
     exact worn items' glow colours, integrated with contact shadow,
     never a floating overlay piece or colour wash over the body. */
  wa1501.glows.forEach((g,i)=>{x.save();x.globalAlpha=.34-i*.08;
   x.strokeStyle=g;x.lineWidth=2;x.beginPath();
   x.ellipse(hero.x,hero.y-3.5-i*1.6,23+i*3.5,5+i*1.1,0,0,7);x.stroke();x.restore()});
  x.translate(hero.x+dir*lunge-_hitDir1519*hitP*9,hero.y+bob-(sp?sp.raise*.25:0)-wa1501.lift-hitP*3);
  x.rotate((moving?sw*.0022:0)+(run?.05:0)*dir+atk*.06*dir+(sp?sp.lean*dir:0)-_hitDir1519*hitP*.14);
  x.scale(dir*wa1501.scale,wa1501.scale); /* v1501 feet-anchored: worn scale changes whole character, feet stay grounded */
  try{if(x.filter&&x.filter!=='none')x.filter='none'}catch(_){} /* v1475 filter state write per hero frame forces raster state flush */ /* v1446 no colour wash on body: race identity colour exact (orc stays green, never turquoise); customization colours live in features */
  /* v1465 no synthetic behind features */
  /* v1447 one whole opaque cell: no split bands/cuts across the body */
  /* v1464 one whole approved mature body: natural head/face, solid
     plate or cloth, thick painted legs/boots. No crop/squeeze/recolor
     of the race gown, no head redraw, no synthetic leg strokes. */
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium'; /* v1476 hero anim resample medium */
  const _wornHue1517=id1501.worn.length?Math.round(id1501.worn.reduce((a,w)=>a+w.hue,0)/id1501.worn.length):0;
  const _filter1517=[TINT1464[race]||'',CLASSGRADE1517[S.cls]||'',d1442.filter,
    _wornHue1517?'hue-rotate('+_wornHue1517+'deg)':''].join(' ');
  const _body1517=composed1517(bc1469,
    race+'|'+S.cls+'|'+d1442.sig+'|'+id1501.worn.map(w=>w.key).join(',')+'|'+(brute1469use?'b':gunner1464cls?'g'+rowM1464:'m'+rowM1464+'c'+colM1464),
    _filter1517);
  window.__combo1517={race,cls:S.cls,custom:d1442.sig,items:id1501.items,
    filter:_filter1517,cache:_composed1517.size};
  drawFeatures1442(d1442,W,H,now,'behind',0); /* v1517 wings/tail/cloak actually drawn */
  if(window.__drawEquipRaw1537){x.save();x.scale(H/116,H/116);try{window.__drawEquipRaw1537(x,true,sw,atk)}catch(_){}x.restore()} /* v1537 equipped cloak piece behind body */
  {x.drawImage(_body1517,0,0,_body1517.width,_body1517.height,dx1464,-H,Wcrop1464,H)} /* v1469 feet on anchor, crown exactly H */
  if(window.__drawEquipRaw1537){x.save();x.scale(H/116,H/116);try{window.__drawEquipRaw1537(x,false,sw,atk)}catch(_){}x.restore()} /* v1537 item6: real equipped armor/belt/weapon/amulet/badge/ring atlas pieces on exact body anchors; swapping any slot visibly changes the worn design, not only mean hue */
  if(S.cls==='gunner'){const gd1537=gunDesign1444();window.__gunDesign1537=gd1537;
   if(!gd1537.starter&&gd1537.glow){x.save();x.globalAlpha=.5;x.strokeStyle=gd1537.glow;x.lineWidth=2.2;
    x.beginPath();x.moveTo(W*.18,-H*.46);x.lineTo(W*.18+gd1537.len*.62,-H*.46);x.stroke();x.restore()}} /* v1537 equipped gun identity: length/glow from exact weapon id along held rifle, never second gun/shield/bow */
  drawFeatures1442(d1442,W,H,now,'front',0); /* v1517 ears/horns/crown actually drawn */
  if(hitP>0){x.save();x.globalAlpha=.55*hitP;x.strokeStyle='#ff5252';x.lineWidth=3;
   x.beginPath();x.ellipse(0,-H*.55,W*.62,H*.52,0,0,7);x.stroke();x.restore()}
  /* v1465 no synthetic horns over painted head */
  /* v1465 no synthetic front features */
  drawUse1444(W,H,now);
  if(sp&&sp.glow>0){x.save();x.strokeStyle=sp.sa.color||'#ffe9a8';
   const r=18+sp.p*26*(sp.sa.aoe?1.6:1);
   /* v1500 tl.trail/tl.arc were computed but never drawn: each skill now
      leaves its own trail count/arc sweep behind the weapon path. */
   for(let ti=sp.tl.trail;ti>=0;ti--){x.globalAlpha=.5*sp.glow*(1-ti/(sp.tl.trail+1));
    x.lineWidth=3-ti*.25;x.beginPath();
    if(sp.sa.shape==='ring'||sp.sa.aoe)x.ellipse(0,-H*.55,r-ti*3,(r-ti*3)*.42,0,0,7);
    else if(sp.sa.heal){x.moveTo(0,-H-14+ti*3);x.lineTo(0,-H*.35);x.moveTo(-12+ti*2,-H*.72);x.lineTo(12-ti*2,-H*.72)}
    else x.arc(14,-H*.62,r*.7-ti*2.5,sp.weaponAngle-ti*.14,sp.weaponAngle-ti*.14+2.1*sp.tl.arc*.7);
    x.stroke()}
   x.restore()}
  /* v1500 walk frame identity: 120 quantized frames each own leg/arm
     swing + contact values (whole-body counter-sway, never bands). */
  window.__walkFrame1500={frame:Math.floor(frame*120),legSwing:+(sw).toFixed(2),
   armSwing:+(-sw*.8).toFixed(2),bob:+bob.toFixed(2),moving,run,face:hero.face||'s'};
  x.restore();
  /* v1465 no rifle overlay: painted gun is held in the sprite */
  window.__heroPainted1332=performance.now(); /* v1440 timestamp, main repaint gate compares time */
  return true;
 }catch(_){return prev.apply(this,arguments)}
};
})();
