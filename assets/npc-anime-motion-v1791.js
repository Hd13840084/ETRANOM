/* v1791 NPC anime motion, whole body.
   Eron approved the anime motion-video style (2026-12-30) and
   rejected v1789 segmented parts as fragmented. This module
   removes the part-cut rig completely. Each approved sprite is
   drawn as ONE continuous triangulated mesh: smooth control
   points move breath/chest, shoulders, head, torso lean/twist,
   hip sway, walk bob/sway/hem flow, hair/cloak flow and the
   arm/tool gesture region, with no cuts, seams or separated
   limbs. Identity effect overlays, blink/mouth, contact shadow
   and footstep dust complete the motion. Honest method: this is
   continuous mesh anime motion, not painted frame-by-frame.
   Hero temp traveler kept. No button, no SQL, no new loop. */
(function(){
'use strict';
const D=[
['guild','تورن','page','normal',361,1.0,'glow','#ffd75e'],
['pvp','کای','sword','armor',411,1.0,'trail','#ff8a6b'],
['stable','میرا','brush','normal',282,1.0,'leaves','#9fe8a8'],
['smith','برام','hammer','bulky',376,1.0,'sparks','#ffb347'],
['inn','الا','serve','dress',419,1.0,'steam','#ffe9a8'],
['alch','لیورا','stir','robe',448,1.0,'bubbles','#c99aff'],
['clinic','نارا','heal','dress',441,1.0,'glow','#8affc9'],
['ench','آمون','orb','robe',487,1.0,'orbs','#8ab8ff'],
['temple','سنا','orbs','dress',487,1.0,'orbs','#ffd75e'],
['guard','آردن','salute','armor',487,1.0,'glow','#a8c8ff'],
['market','رن','scale','normal',487,1.0,'coins','#ffd75e'],
['grain-mill','امید','carry','normal',289,1.0,'leaves','#ffe9a8'],
['grain-bakery','تالا','serve','dress',364,1.0,'steam','#ffcf9e'],
['grain-granary','وارو','page','bulky',340,1.0,'glow','#e8d8a8'],
['grain-farmhouse','وارو','lantern','normal',350,1.0,'glow','#ffcf7a'],
['grain-herbhouse','وسا','water','dress',355,1.0,'leaves','#9fe8a8'],
['grain-barn','دامدار','brush','normal',343,1.0,'leaves','#d8b88a'],
['root-hunters','داران','bow','normal',335,1.0,'leaves','#8ad88a'],
['root-sawmill','اره‌کش','saw','bulky',330,1.0,'dust','#e8d8b8'],
['root-carpenter','نیما','carve','normal',267,1.0,'dust','#ffd8a8'],
['root-apiary','سورین','honey','dress',310,1.0,'coins','#ffcf5e'],
['root-herbalist','گیاه‌شناس','write','dress',321,1.0,'leaves','#8affa8'],
['iron-smelter','روها','hammer','armor',304,1.0,'sparks','#ff9a4d'],
['iron-mine','کاوه','dig','bulky',316,1.0,'sparks','#ffcf7a'],
['iron-stonecutter','بوران','chisel','bulky',304,1.0,'dust','#b8d8ff'],
['iron-hall','سرکارگر معدن','bell','dress',309,1.0,'glow','#ffb8c8'],
['iron-cartwright','گاری‌ساز','wrench','normal',304,1.0,'sparks','#ffd8a8'],
['sky-library','استاد دفتر آسمان','page','robe',125,1.8,'orbs','#a8c8ff'],
['sky-forge','استاد آذرین','orb','robe',141,1.8,'sparks','#ff8a4d'],
['sky-alchemy','بانو مهتاب','stir','dress',141,1.8,'bubbles','#b8d8ff'],
['sky-stable','مهتر باد','brush','normal',141,1.8,'leaves','#8affd8'],
['sky-guild','سردار صنف سپیده','salute','armor',142,1.8,'glow','#ffe9a8'],
['sky-market','سودابهٔ آسمان','scale','dress',142,1.8,'coins','#8affd8'],
['sky-temple','موبد ستاره','orb','robe',141,1.8,'orbs','#c99aff'],
['sky-clinic','بانو شفا','heal','dress',141,1.8,'glow','#a8ffd8'],
['sky-inn','عموی نسیم','serve','normal',141,1.8,'steam','#ffd8a8'],
['outside-carpenter','دارا','map','normal',337,1.0,'leaves','#d8c8a8'],
['outside-architect','مهرا','gather','dress',272,1.0,'leaves','#8affa8'],
['region-guard','نگهبان منطقه','salute','armor',405,1.0,'glow','#a8e8a8'],
['bossroom-guard','نگهبان اتاق باس','guard','armor',405,1.0,'orbs','#c99aff'],
['guest','مهمان','lute','normal',399,1.0,'notes','#8affd8'],
['stall-bread','فروشنده نان','serve','dress',344,1.0,'steam','#ffcf9e'],
['stall-fruit','فروشنده میوه','present','normal',359,1.0,'leaves','#ff9a8a'],
['stall-cloth','فروشنده پارچه','present','dress',391,1.0,'petals','#ff9ad8'],
['stall-tools','فروشنده ابزار','present','normal',312,1.0,'sparks','#ffd8a8'],
['stall-flower','فروشنده گل','present','dress',397,1.0,'petals','#ffb8e8'],
['stall-honey','فروشنده عسل','honey','dress',323,1.0,'coins','#ffcf5e'],
['stall-stone','فروشنده سنگ','present','normal',405,1.0,'orbs','#8ad8ff'],
['stall-book','فروشنده کتاب','page','robe',405,1.0,'glow','#ffd8a8']];
const BY_ID={},BY_NAME={};
for(const d of D){BY_ID[d[0]]=d;if(!BY_NAME[d[1]])BY_NAME[d[1]]=d}
const STALL=['stall-bread','stall-fruit','stall-cloth','stall-tools',
 'stall-flower','stall-honey','stall-stone','stall-book'];
function hash(s){let h=2166136261;for(const c of String(s)){
 h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
function designFor(id,name){
 const key=String(id||'');
 if(BY_ID[key])return BY_ID[key];
 if(key.startsWith('region-guard'))return BY_ID['region-guard'];
 if(key.startsWith('outside-stall'))
  return BY_ID[STALL[(+key.split('-').pop()||0)%8]];
 const nm=String(name||'').replace(/^[^؀-ۿ]+/,'').split(' — ')[0].trim();
 for(const k of Object.keys(BY_NAME))if(nm.startsWith(k))return BY_NAME[k];
 if(/آسمان|ستاره|ابر/.test(nm))return BY_ID['sky-temple'];
 if(/نگهبان/.test(nm))return BY_ID['region-guard'];
 return BY_ID.guest;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const smooth=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
const easeOut=k=>1-Math.pow(1-clamp(k,0,1),3);
const easeIn=k=>Math.pow(clamp(k,0,1),2.2);
/* work loop helper: anticipation -> action -> follow-through */
function strikeCycle(c){ /* c 0..1, returns -1 raised .. 1 struck */
 if(c<.42)return -easeOut(c/.42);           /* slow raise */
 if(c<.55)return lerp(-1,1,easeIn((c-.42)/.13)); /* fast strike */
 if(c<.68)return 1-.18*Math.sin((c-.55)/.13*Math.PI); /* recoil */
 return lerp(.82,0,smooth((c-.68)/.32));    /* recover */
}
function poseFor(action,phase,t,seed,work,cls){
 t=t||0;seed=seed||0;
 const p={pelvisX:0,pelvisY:0,torso:0,head:0,headX:0,headY:0,
  shL:.06,shR:-.06,elL:-.18,elR:.18,hipL:0,hipR:0,kneeL:.04,
  kneeR:.04,ankL:0,ankR:0,skirt:0,cloak:0,breath:0,mouth:0,
  blink:0,gaze:0,squash:1,hop:0,fx:0,lean:0,step:0};
 const ph=seed*37.7;
 /* blink: brief closure every ~3.4s, offset per NPC */
 const bt=(t+seed*9)%3.4;
 p.blink=bt<.13?Math.sin(bt/.13*Math.PI):0;
 const breeze=Math.sin(t*.9+ph)*.5+Math.sin(t*.37+ph*2)*.5;
 p.cloak=breeze*.05;p.skirt=breeze*.035;
 if(action==='walk'){
  const a=(phase||0)*Math.PI*2;
  const amp=cls==='dress'?.3:cls==='bulky'?.36:.42;
  p.step=1;
  p.hipL=Math.sin(a)*amp;p.hipR=Math.sin(a+Math.PI)*amp;
  /* knee bends while leg swings forward, straight at plant */
  p.kneeL=.12+Math.max(0,Math.sin(a-1.15))*.85;
  p.kneeR=.12+Math.max(0,Math.sin(a+Math.PI-1.15))*.85;
  /* ankle roll heel-toe */
  p.ankL=Math.sin(a+.7)*.35;p.ankR=Math.sin(a+Math.PI+.7)*.35;
  p.shL=Math.sin(a+Math.PI)*.48-.04;p.shR=Math.sin(a)*.48+.04;
  p.elL=-.35-Math.max(0,Math.sin(a))*.4;
  p.elR=.35+Math.max(0,Math.sin(a+Math.PI))*.4;
  p.pelvisY=-Math.abs(Math.cos(a))*2.4+Math.sin(a*2)*.5;
  p.pelvisX=Math.sin(a)*1.5;
  p.torso=Math.sin(a)*.075+.07;p.lean=.07;
  p.head=-Math.sin(a)*.05;p.headY=Math.abs(Math.cos(a))*1.1;
  p.skirt+=Math.sin(a-0.8)*.09;p.cloak+=Math.sin(a-1.1)*.11;
  p.breath=.014;p.squash=1-Math.abs(Math.cos(a))*.012;
 }else if(action==='talk'||action==='interact'){
  const g=Math.sin(t*2.7+ph),g2=Math.sin(t*1.9+ph*1.7);
  p.head=g*.09;p.headX=g*1.6;p.headY=Math.abs(Math.sin(t*2.3+ph))*-1.2;
  p.torso=g2*.045+.05;p.lean=.05;
  p.shR=-.55-g*.38;p.elR=.7+Math.sin(t*3.4+ph)*.45;
  p.shL=.3+g2*.3;p.elL=-.6-Math.cos(t*2.9+ph)*.4;
  p.mouth=.3+.7*Math.abs(Math.sin(t*5.6+ph*3));
  p.breath=.02;p.pelvisX=g2*1.1;p.gaze=g*.6;
  p.hipL=.05;p.hipR=-.05;p.kneeL=.1;p.kneeR=.14;
 }else if(action==='work'||action==='gather'){
  const speed={hammer:.62,sword:.8,saw:1.15,stir:.9,serve:.5,
   page:.45,brush:.95,heal:.5,orb:.5,orbs:.5,salute:.4,scale:.55,
   carry:.6,lantern:.5,water:.7,bow:.55,carve:1.05,honey:.6,
   write:.8,dig:.7,chisel:.95,bell:.8,wrench:1.0,map:.45,
   gather:.75,guard:.35,lute:1.1,present:.55}[work]||.7;
  const c=(t*speed+seed)%1, s=strikeCycle(c);
  const wave=Math.sin(c*Math.PI*2);
  p.fx=.35+.65*Math.max(0,s);
  switch(work){
   case 'hammer':case 'chisel':case 'dig':
    p.shR=-.4-s*.95;p.elR=.5+Math.max(0,-s)*.9-Math.max(0,s)*.25;
    p.shL=.25+s*.3;p.elL=-.5;
    p.torso=.1+s*.17;p.head=s*.1;p.pelvisY=Math.max(0,s)*1.8;
    p.kneeL=.16+Math.max(0,s)*.14;p.kneeR=.2+Math.max(0,s)*.1;
    p.hipL=.07;p.hipR=-.09;break;
   case 'sword':
    p.shR=-.5-s*1.15;p.elR=.4+Math.max(0,-s)*.8;
    p.shL=.55+s*.35;p.elL=-.7;
    p.torso=s*.16;p.pelvisX=s*2.6;p.hipL=.22+s*.16;
    p.hipR=-.22-s*.1;p.kneeL=.3;p.kneeR=.18;
    p.head=-s*.06;p.fx=Math.max(0,s);break;
   case 'saw':case 'wrench':case 'carve':
    p.shR=-.75+wave*.42;p.elR=.55+wave*.3;
    p.shL=.6-wave*.3;p.elL=-.55-wave*.2;
    p.torso=.14+wave*.07;p.head=wave*.05;
    p.pelvisX=wave*1.6;p.kneeL=.18;p.kneeR=.22;break;
   case 'stir':
    p.shR=-.62+Math.sin(c*Math.PI*4)*.16;
    p.elR=.85+Math.cos(c*Math.PI*4)*.3;
    p.shL=.35;p.elL=-.75;p.torso=.13+Math.sin(c*Math.PI*4)*.03;
    p.head=.1+Math.sin(c*Math.PI*2)*.05;p.fx=.8;break;
   case 'serve':case 'honey':case 'present':
    p.shR=-.72+Math.sin(t*1.7+ph)*.07;p.elR=.28;
    p.shL=.42+Math.sin(t*2.1+ph)*.16;p.elL=-.85;
    p.torso=.04+Math.sin(t*1.4+ph)*.03;p.head=Math.sin(t*1.8+ph)*.07;
    p.pelvisY=Math.sin(t*2.2+ph)*.7;p.fx=.55;break;
   case 'page':case 'write':case 'map':
    p.shR=-.5+Math.sin(c*Math.PI*6)*.13;
    p.elR=.75+Math.cos(c*Math.PI*6)*.22;
    p.shL=.48;p.elL=-.7;p.head=.16+Math.sin(c*Math.PI*2)*.04;
    p.torso=.1;p.fx=.4;break;
   case 'brush':case 'water':case 'gather':
    p.shR=-.55+wave*.34;p.elR=.6+wave*.25;
    p.shL=.3-wave*.18;p.elL=-.5;
    p.torso=.12+wave*.06;p.head=wave*.06;p.fx=.6;break;
   case 'heal':case 'orb':case 'orbs':
    p.shR=-.95+Math.sin(t*1.6+ph)*.14;p.elR=.35;
    p.shL=.8+Math.cos(t*1.6+ph)*.14;p.elL=-.35;
    p.torso=Math.sin(t*1.3+ph)*.04;p.head=Math.sin(t*1.1+ph)*.06;
    p.pelvisY=Math.sin(t*1.8+ph)*1.1;p.fx=1;break;
   case 'salute':case 'guard':
    p.shR=-2.05+Math.sin(t*1.2+ph)*.05;p.elR=.25;
    p.shL=.08;p.elL=-.1;p.torso=-.02;p.head=-.04;
    p.hipL=.06;p.hipR=-.06;p.fx=.35;break;
   case 'scale':
    p.shR=-.85+Math.sin(t*1.9+ph)*.1;p.elR=.3;
    p.shL=.55+Math.sin(t*2.6+ph)*.2;p.elL=-.8;
    p.head=Math.sin(t*1.7+ph)*.08;p.torso=.05;p.fx=.7;break;
   case 'bow':
    p.shL=1.25;p.elL=-.12;p.shR=-.4-s*.55;
    p.elR=.9+Math.max(0,-s)*.5;p.torso=.08+s*.05;
    p.hipL=.18;p.hipR=-.14;p.kneeL=.24;p.fx=Math.max(0,s);break;
   case 'bell':
    p.shR=-1.5+wave*.4;p.elR=.4+wave*.2;
    p.shL=.4;p.elL=-.7;p.head=wave*.07;p.fx=.8;break;
   case 'lute':
    p.shR=-.6+Math.sin(c*Math.PI*8)*.2;p.elR=.8;
    p.shL=.95;p.elL=-.45;p.head=Math.sin(t*2+ph)*.09;
    p.torso=Math.sin(t*2+ph)*.05;p.fx=.8;break;
   default: /* carry lantern etc */
    p.shR=-.45+wave*.2;p.elR=.55;p.shL=.35-wave*.15;p.elL=-.55;
    p.torso=.07+wave*.04;p.head=wave*.05;p.fx=.5;
  }
  p.breath=.024;p.skirt+=Math.sin(t*2.2+ph)*.03;
  p.cloak+=Math.sin(t*1.9+ph)*.04;
 }else if(action==='greet'){
  const k=clamp(phase||0,0,1),s=Math.sin(k*Math.PI);
  p.torso=s*.18;p.head=s*.18;p.lean=s*.18;
  p.shR=-1.85+Math.sin(t*9+ph)*.3*s;p.elR=.3;
  p.shL=.25*s;p.elL=-.3*s;p.pelvisY=s*1.4;
  p.kneeL=.12*s+.05;p.kneeR=.12*s+.05;p.fx=s;
 }else if(action==='startle'){
  const k=clamp(phase||0,0,1),s=Math.sin(k*Math.PI);
  p.hop=s*7;p.torso=-s*.16;p.head=-s*.14;
  p.shL=1.05*s;p.shR=-1.05*s;p.elL=-.5*s;p.elR=.5*s;
  p.hipL=.3*s;p.hipR=-.3*s;p.kneeL=.5*s;p.kneeR=.5*s;
  p.squash=1-s*.06;p.fx=s;
 }else if(action==='grief'){
  const s=.5+.5*Math.sin(t*1.5+ph);
  p.torso=.2+.1*s;p.head=.3+.12*s;p.lean=.2;
  p.shL=.15;p.shR=-.15;p.elL=-.25;p.elR=.25;
  p.pelvisY=1.2+s;p.breath=.012;p.fx=.5;
 }else if(action==='celebrate'){
  const k=clamp(phase||0,0,1);
  p.hop=Math.abs(Math.sin(k*Math.PI*2))*9*(1-k*.35);
  p.shL=1.95;p.shR=-1.95;p.elL=-.3+Math.sin(t*10)*.2;
  p.elR=.3-Math.sin(t*10)*.2;p.head=Math.sin(t*6+ph)*.1;
  p.kneeL=.3;p.kneeR=.3;p.fx=1;
 }else if(action==='point'){
  p.shR=-1.45;p.elR=.06;p.shL=.3;p.elL=-.6;
  p.head=.06;p.torso=.06;p.gaze=1;
 }else{ /* idle life */
  const b=Math.sin(t*1.45+ph);
  p.breath=.03*(.5+.5*b);p.pelvisY=b*.8;
  p.pelvisX=Math.sin(t*.32+ph)*1.7; /* weight shift */
  p.torso=Math.sin(t*.32+ph)*.028;
  p.head=Math.sin(t*.55+ph*1.3)*.075;
  p.headX=Math.sin(t*.55+ph*1.3)*1.3;
  p.gaze=Math.sin(t*.55+ph*1.3);
  p.shL=.07+b*.05;p.shR=-.07-b*.05;
  p.elL=-.2-b*.06;p.elR=.2+b*.06;
  p.hipL=.045+Math.sin(t*.32+ph)*.03;
  p.hipR=-.045-Math.sin(t*.32+ph)*.03;
  p.kneeL=.09;p.kneeR=.13;
  /* occasional micro-action: look around / stretch / yawn */
  const mc=(t*.09+seed*3)%1;
  if(mc<.1){const s=Math.sin(mc/.1*Math.PI);
   p.head+=s*.22;p.gaze+=s;p.shR-=s*.5;p.elR+=s*.4}
  else if(mc>.55&&mc<.63){const s=Math.sin((mc-.55)/.08*Math.PI);
   p.shL+=s*2.2;p.shR-=s*2.2;p.pelvisY-=s*1.6;p.mouth=s*.8}
 }
 return p;
}

/* ---- continuous whole-body mesh ---- */
const IMGS={},METRICS={};
function imgFor(d){
 let im=IMGS[d[0]];
 if(!im){im=new Image();im.src='assets/npc-anime-v1788/'+d[0]+'.webp';
  IMGS[d[0]]=im}
 return im;
}
function metricsFor(d,im){
 let m=METRICS[d[0]];if(m)return m;
 m={shift:0,headCx:.5};
 try{
  const cv=document.createElement('canvas');cv.width=64;cv.height=64;
  const c=cv.getContext('2d');c.drawImage(im,0,0,64,64);
  const px=c.getImageData(0,0,64,64).data;
  let sx=0,n=0,hx=0,hn=0;
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){
   if(px[(y*64+x)*4+3]<40)continue;
   if(y>=19&&y<38){sx+=x;n++}
   if(y<13){hx+=x;hn++}
  }
  if(n)m.shift=clamp(sx/n/64-.5,-.22,.22);
  if(hn)m.headCx=clamp(hx/hn/64,.2,.8);
 }catch(e){}
 METRICS[d[0]]=m;return m;
}
const gauss=(v,s)=>Math.exp(-(v*v)/(2*s*s));
/* Smooth displacement field over normalized sprite space.
   Returns [dx,dy] in sprite units (112 = body height).
   Every term is continuous in x and y: no cuts anywhere. */
function displace(nx,ny,p,action,phase,t,seed,work,cls){
 const cx=.5+(p.shift||0),dx0=nx-cx;
 let dx=0,dy=0;
 /* pelvis / weight / walk bob */
 dx+=p.pelvisX*1.8*(0.35+0.65*ny);
 dy+=p.pelvisY*1.7*(0.25+0.75*ny);
 /* breath: chest expands, shoulders rise */
 const chest=gauss(ny-.32,.16);
 dx+=dx0*p.breath*2.2*chest;
 dy-=p.breath*14*gauss(ny-.24,.12);
 /* torso lean + counter twist: upper body shifts, feet planted */
 const upper=clamp((.62-ny)/.62,0,1);
 dx+=(p.torso*44+p.lean*16)*upper*upper;
 dy+=Math.abs(p.torso)*4*upper;
 /* head tilt/turn illusion + gaze, smooth neck falloff */
 const headW=clamp((.30-ny)/.30,0,1);
 dx+=p.headX*1.8*headW+dx0*p.head*2.4*headW+p.gaze*2*headW;
 dy+=p.headY*headW+Math.abs(dx0)*p.head*8*headW;
 /* hair / cloak / skirt flow at edges, lagging breeze */
 const edge=clamp((Math.abs(dx0)-.18)/.32,0,1);
 const flowY=clamp((ny-.18)/.82,0,1);
 dx+=(p.cloak*78*edge*flowY)+(p.skirt*58*edge*clamp((ny-.45)/.55,0,1));
 dy+=Math.sin(t*2.3+seed*20+ny*5)*edge*flowY*.8;
 /* walk: alternating lower-body sway, hem wave, side lift */
 if(action==='walk'){
  const a=(phase||0)*Math.PI*2;
  const lower=clamp((ny-.5)/.5,0,1);
  dx+=Math.sin(a-ny*2.2)*6.2*lower*lower;
  dx+=Math.sin(a*2-ny*4)*2.0*lower;
  /* left/right hem lift, continuous across centre */
  const sideW=clamp(Math.abs(dx0)/.3,0,1);
  const lift=(dx0<0?Math.max(0,Math.sin(a)):Math.max(0,-Math.sin(a)));
  dy-=lift*5.4*lower*lower*sideW;
  dy-=Math.abs(Math.cos(a))*1.2*lower;
 }
 /* arm/tool gesture regions: smooth bend around shoulders.
    Right region carries work/talk/greet; left counter-gestures. */
 const armZone=(sx,sh,el)=>{
  const ddx=nx-(cx+sx*.27),ddy=ny-.26;
  const w=gauss(ddx,.27)*gauss(ddy-.22,.38);
  const ang=clamp((sh+(sx>0?.06:-.06))*.55+el*.18,-.48,.48);
  return[(-ddy*ang*112)*w*1.05,(Math.abs(ddx)*ang*112)*w*.55];
 };
 let g=armZone(1,p.shR,p.elR);dx+=g[0];dy+=g[1];
 g=armZone(-1,p.shL,p.elL);dx+=g[0];dy+=g[1];
 /* work strike: whole upper body commits, tool side leads */
 if(action==='work'||action==='gather'){
  const commit=p.fx;
  dx+=commit*4.2*upper;dy+=commit*2.6*clamp((ny-.3)/.7,0,1);
 }
 if(action==='greet'){
  const w=gauss(nx-(cx+.34),.18)*gauss(ny-.16,.22);
  dx+=Math.sin(t*9+seed*30)*7*w;dy-=5*w;
 }
 if(action==='startle'){
  dx+=dx0*7*clamp((.7-ny)/.7,0,1);dy-=2*upper;
 }
 if(action==='celebrate'){
  dx+=dx0*4*upper;dy-=2.5*upper;
 }
 if(action==='grief'){
  dx+=3*upper*upper;dy+=4*upper;
 }
 return[14*Math.tanh(dx/14),10*Math.tanh(dy/10)];
}
/* affine texture triangle: source tri -> dest tri */
function tri(c,im,sx,sy,dx,dy){
 const [x0,y0]=[sx[0],sy[0]],[x1,y1]=[sx[1],sy[1]],[x2,y2]=[sx[2],sy[2]];
 const [u0,v0]=[dx[0],dy[0]],[u1,v1]=[dx[1],dy[1]],[u2,v2]=[dx[2],dy[2]];
 const den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);
 if(!den)return;
 const a=((y1-y2)*(u0-u2)+(x2-x1)*(v0-v2))/den;
 const b=((y2-y0)*(u0-u2)+(x0-x2)*(v0-v2))/den;
 const cc=((y1-y2)*(v0-v2)+(x2-x1)*(u0-u2))/den;
 const d=((y2-y0)*(v0-v2)+(x0-x2)*(u0-u2))/den;
 const e=u0-a*x0-b*y0,f=v0-cc*x0-d*y0;
 c.save();
 c.beginPath();c.moveTo(u0,v0);c.lineTo(u1,v1);c.lineTo(u2,v2);
 c.closePath();c.clip();
 c.transform(a,cc,b,d,e,f);
 c.drawImage(im,0,0);
 c.restore();
}
const COLS=8,ROWS=12;
function drawMesh(c,im,d,W,H,p,action,phase,t,seed){
 const iw=im.naturalWidth,ih=im.naturalHeight,u=H/112;
 const pts=[];
 for(let r=0;r<=ROWS;r++){
  pts.push([]);
  for(let col=0;col<=COLS;col++){
   const nx=col/COLS,ny=r/ROWS;
   const[ddx,ddy]=displace(nx,ny,p,action,phase,t,seed,d[2],d[3]);
   pts[r].push([(nx-.5)*W+ddx*u,(ny-1)*H+ddy*u]);
  }
 }
 for(let r=0;r<ROWS;r++)for(let col=0;col<COLS;col++){
  const sx=[col/COLS*iw,(col+1)/COLS*iw,col/COLS*iw,(col+1)/COLS*iw];
  const sy=[r/ROWS*ih,r/ROWS*ih,(r+1)/ROWS*ih,(r+1)/ROWS*ih];
  const A=pts[r][col],B=pts[r][col+1],C=pts[r+1][col],Dd=pts[r+1][col+1];
  tri(c,im,[sx[0],sx[1],sx[2]],[sy[0],sy[1],sy[2]],
      [A[0],B[0],C[0]],[A[1],B[1],C[1]]);
  tri(c,im,[sx[1],sx[3],sx[2]],[sy[1],sy[3],sy[2]],
      [B[0],Dd[0],C[0]],[B[1],Dd[1],C[1]]);
 }
}
function drawSprite(c,d,px,py,H,dir,action,phase,now,seed){
 const im=imgFor(d),p=poseFor(action,phase,now,seed,d[2],d[3]);
 const W=H*(d[4]/512)*d[5],u=H/112;
 c.save();
 const shK=1-clamp(p.hop/26,0,.4);
 c.fillStyle='rgba(0,0,0,.36)';c.beginPath();
 c.ellipse(px,py+2,21*u*shK,4.6*u*shK,0,0,7);c.fill();
 /* alternating footstep shadows + dust while walking */
 if(action==='walk'){
  const a=(phase||0)*Math.PI*2;
  for(const s of[-1,1]){
   const lift=Math.max(0,Math.sin(a+(s<0?0:Math.PI)));
   c.fillStyle='rgba(0,0,0,'+(0.30-lift*.17)+')';
   c.beginPath();
   c.ellipse(px+s*9*u+Math.cos(a)*3*u*s,py+2.5*u,
    (8-lift*2.5)*u,2.6*u,0,0,7);c.fill();
   if(lift<.18){
    c.fillStyle='rgba(230,215,190,.20)';
    c.beginPath();
    c.ellipse(px+s*11*u,py+1*u,5*u,1.8*u,0,0,7);c.fill();
   }
  }
 }
 if(!im.complete||!im.naturalWidth){
  c.fillStyle='rgba(60,50,80,.85)';c.beginPath();
  c.ellipse(px,py-H*.45,W*.24,H*.45,0,0,7);c.fill();
  c.restore();return p;
 }
 const met=metricsFor(d,im);p.shift=met.shift;
 c.translate(px,py-p.hop*u);
 c.scale(dir<0?-1:1,p.squash);
 drawMesh(c,im,d,W,H,p,action,phase,now,seed);
 /* face: blink + talk mouth over whole head */
 const fx=(met.headCx-.5)*W+(p.headX+p.gaze*1.6)*u,fy=-H*.885+p.headY*u;
 c.save();c.translate(fx,fy);c.rotate(p.head+p.torso*.5);
 if(p.blink>.25){
  c.strokeStyle='rgba(40,26,30,.85)';c.lineWidth=1.5*u;
  c.lineCap='round';
  for(const s of[-1,1]){
   c.beginPath();
   c.moveTo(s*4.6*u-2.4*u,0);
   c.quadraticCurveTo(s*4.6*u,1.6*u*p.blink,s*4.6*u+2.4*u,0);
   c.stroke();
  }
 }
 if(p.mouth>.08){
  c.fillStyle='rgba(120,50,60,.9)';
  c.beginPath();
  c.ellipse(0,6.4*u,2.1*u,(1+2.6*p.mouth)*u,0,0,7);c.fill();
 }
 c.restore();
 drawParticles(c,d,p,H,now,seed);
 c.restore();return p;
}
function drawParticles(c,d,p,H,t,seed){
 if(p.fx<=.05)return;
 const u=H/112,kind=d[6];
 c.save();c.fillStyle=d[7];c.strokeStyle=d[7];
 const N=kind==='orbs'?6:12;
 for(let i=0;i<N;i++){
  const r1=hash(d[0]+i),r2=hash(i+d[0]);
  const cyc=(t*(.35+r1*.5)+r2)%1;
  let px,py,sz;
  if(kind==='orbs'){
   const a=t*1.7+i*(Math.PI*2/N)+seed*9;
   px=Math.cos(a)*26*u;py=-H*.62+Math.sin(a)*13*u;sz=(2.2+Math.sin(t*3+i)*.8)*u;
  }else if(kind==='sparks'){
   px=(14+r1*22)*u+Math.sin(i*7+t*9)*3*u;
   py=-H*.34-cyc*30*u;sz=(1.6*(1-cyc)+.5)*u;
  }else if(kind==='bubbles'||kind==='steam'){
   px=(10+r1*18)*u+Math.sin(t*2.4+i*2.2)*3.4*u;
   py=-H*.42-cyc*34*u;sz=(1.4+cyc*2.2)*u;
  }else if(kind==='coins'){
   px=(12+r1*20)*u;py=-H*.5+Math.sin(t*3.2+i*1.9)*5*u;
   sz=1.9*u;
  }else{ /* leaves petals dust notes glow */
   px=(r1-.5)*52*u+Math.sin(t*1.6+i*2.6)*5*u;
   py=-H*(.25+r2*.6)+Math.sin(t*2.1+i)*4*u;sz=1.7*u;
  }
  c.globalAlpha=p.fx*(kind==='orbs'?.95:.75)*(1-cyc*.55);
  if(kind==='notes'){
   c.font='bold '+(9*u)+'px sans-serif';
   c.fillText(i%2?'♪':'♫',px,py);
  }else if(kind==='petals'||kind==='leaves'){
   c.save();c.translate(px,py);c.rotate(t*2+i);
   c.beginPath();c.ellipse(0,0,sz*1.5,sz*.7,0,0,7);c.fill();
   c.restore();
  }else{
   c.beginPath();c.arc(px,py,Math.max(.6,sz),0,7);c.fill();
  }
 }
 c.restore();
}
function nowS(){try{return typeof T!=='undefined'?T:
 performance.now()/1000}catch(e){return Date.now()/1000}}
if(typeof drawNpc==='function'){
 drawNpc=function(n){
  if(!n||!n.b)return;
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const action=st.mode==='walk'?'walk':st.mode==='work'?'work':
   st.mode==='talk'?'talk':'idle';
  const d=designFor(n.b.id,n.b.npc);
  drawSprite(x,d,n.x,n.y,108,n.dir,action,st.phase||0,nowS(),
   hash(n.b.id+'|'+n.b.npc));
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-120,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir,walking,phase){
 drawSprite(x,designFor(role,''),nx,ny,116,dir||1,
  walking?'walk':'talk',phase||0,nowS(),hash(role));return 116;
};
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir,walking,phase){
 drawSprite(x,designFor(role,name),nx,ny,116,dir||1,
  walking?'walk':'talk',phase||0,nowS(),hash(role+'|'+name));
 if(name)label(nx,ny-128,name,'#ffe9a8',20,true);
 return true;
};
window.__drawMatureNpc1296=function(nx,ny,name){
 drawSprite(x,designFor('',name),nx,ny,108,1,'talk',0,nowS(),hash(name));
 if(dist(hero.x,hero.y,nx,ny)<860)
  label(nx,ny-120,name,'#ffe9a8',20,true);
 return true;
};
/* Hero redesign not ordered yet: honest temporary traveler. */
function drawHeroTemp(px,py,H,dir,phase,moving){
 const u=H/112,bob=moving?-Math.abs(Math.cos((phase||0)*6.28))*2.4:0;
 x.save();x.translate(px,py+bob*u);x.scale((dir<0?-1:1)*u,u);
 x.fillStyle='rgba(0,0,0,.36)';x.beginPath();
 x.ellipse(0,2,20,4.4,0,0,7);x.fill();
 x.strokeStyle='#241a2e';x.lineCap='round';x.lineWidth=9;
 const s=moving?Math.sin((phase||0)*6.28):0;
 x.beginPath();x.moveTo(-6,-50);x.lineTo(-6+s*11,-4);
 x.moveTo(6,-50);x.lineTo(6-s*11,-4);x.stroke();
 x.fillStyle='#2c3448';x.beginPath();
 x.moveTo(-15,-84);x.lineTo(15,-84);x.lineTo(18,-42);
 x.lineTo(-18,-42);x.closePath();x.fill();
 x.strokeStyle='#2c3448';x.lineWidth=8;
 x.beginPath();x.moveTo(-14,-80);x.lineTo(-20-s*8,-52);
 x.moveTo(14,-80);x.lineTo(20+s*8,-52);x.stroke();
 x.fillStyle='#f2c49b';x.beginPath();x.arc(0,-96,13,0,7);x.fill();
 x.fillStyle='#241a2e';x.beginPath();
 x.arc(0,-101,13,Math.PI,0);x.fill();
 x.restore();
 try{window.__heroPainted1332=performance.now()}catch(e){}
 return true;
}
window.__drawDetailedHero1372=function(px,py,H,dir,phase,moving){
 return drawHeroTemp(px,py,H||112,dir,phase,moving)};
window.__drawDetailedHero1373=window.__drawDetailedHero1372;
if(typeof drawHero==='function'){
 drawHero=function(){
  const H=(typeof scene!=='undefined'&&scene==='in')?116:112;
  drawHeroTemp(hero.x,hero.y,H,hero.dir,hero.phase,
   hero.moving&&!hero.blocked1389);
  label(hero.x,hero.y-122,
   (typeof profileName!=='undefined'&&profileName)||
   S.heroName||'قهرمان','#ffd75e',20,true);
 };
}
window.__npcAnimeMotion1791={version:'v1791',designs:D.length,
 designFor,poseFor,drawSprite,designsList:D,mesh:true,wholeBody:true,partCuts:false,displace,
 actions:['idle','walk','talk','work','greet','startle','grief',
  'celebrate','point'],
 continuousMesh:true,heroTemp:true,extraButton:false,newSql:false};
})();
