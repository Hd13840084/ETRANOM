/* v1774 living monster animation, all 10 regions.
   Root found before this stage: every monster photo/atlas was deleted in
   v1767, so the whole painted/articulated drawMonsterFull chain returned
   false and every living monster fell back to visibleMonsterFallback1183:
   one generic body in 5 hash colours, no region identity, no attack/hurt
   pose of its own, and the v1516 death fall transform never reached it
   (the fallback was called after x.restore()), so corpses stood upright.
   This module is the final drawMonsterFull: a complete ground-planted
   body (head/torso/limbs/tail or wings, contact + foot shadows, never a
   picture in a circle, never an emoji body, no name plate) animated by
   state: idle breathing + blink, sleep droop, eat head-bob, roam/chase
   gait with planted stance foot and lifted swing foot, attack strike,
   hurt recoil/shake/flash, dead sprawl with closed eyes under the
   existing v1516 lingering fall. Each region keeps its own palette,
   motif (ember cracks, swamp fin, iron plates, salt shell, glass prism,
   glowing spores, brass gear + wind-up key, lava cracks, ice crystals,
   star halo) and rhythm (breath/tail/bob tempo + attack style), so the
   same category reads differently in every region. No per-frame heavy
   allocation: one reused pose scratch object, preallocated tables, no
   gradients, no new loop. If a real painted atlas ever returns ready,
   the previous renderer is used untouched. */
(function(root){
'use strict';
/* region identity: body, belly, dark outline, accent, glow, tempo,
   bob, sway, tailRate, breathRate, motif, attackStyle */
var REG1774=[
null,
{body:'#5a3a34',belly:'#8a5f4a',dark:'#2c1a16',accent:'#ff7a2e',glow:'#ffb347',tempo:1.00,bob:1.00,sway:1.00,tail:1.10,breath:1.00,motif:'ember',atk:'bite'},
{body:'#2e6e5e',belly:'#7fbfa4',dark:'#123a30',accent:'#37d6b0',glow:'#a8ffe8',tempo:0.82,bob:0.80,sway:1.25,tail:0.80,breath:0.78,motif:'fin',atk:'snap'},
{body:'#5d6b7d',belly:'#aebdd0',dark:'#26303d',accent:'#c8d8ea',glow:'#e8f4ff',tempo:0.74,bob:0.72,sway:0.70,tail:0.65,breath:0.70,motif:'iron',atk:'slam'},
{body:'#8a7a52',belly:'#e8dcc0',dark:'#453a22',accent:'#fff3d6',glow:'#ffe9a8',tempo:1.12,bob:0.92,sway:1.10,tail:1.25,breath:1.08,motif:'shell',atk:'claw'},
{body:'#6a5aa8',belly:'#c9bdf2',dark:'#32265e',accent:'#7ce7ff',glow:'#d8fbff',tempo:1.22,bob:1.08,sway:0.90,tail:1.45,breath:1.18,motif:'prism',atk:'spit'},
{body:'#4a5e3a',belly:'#b8d89a',dark:'#22301a',accent:'#8affc1',glow:'#d2ffe2',tempo:0.88,bob:1.18,sway:1.35,tail:0.95,breath:0.90,motif:'spores',atk:'spit'},
{body:'#6e5636',belly:'#c9a86a',dark:'#382a16',accent:'#ffd75e',glow:'#fff0b0',tempo:0.96,bob:0.78,sway:0.62,tail:0.85,breath:0.84,motif:'gear',atk:'slam'},
{body:'#3d2c2c',belly:'#7a4a3a',dark:'#1c1214',accent:'#ff4a1e',glow:'#ffb347',tempo:0.90,bob:0.86,sway:0.80,tail:0.75,breath:0.94,motif:'lava',atk:'bite'},
{body:'#7d9ec4',belly:'#e6f2ff',dark:'#38506e',accent:'#bfe9ff',glow:'#ffffff',tempo:0.78,bob:0.82,sway:0.86,tail:0.70,breath:0.74,motif:'ice',atk:'claw'},
{body:'#4a356e',belly:'#a88fd6',dark:'#241640',accent:'#ffd75e',glow:'#fff3c4',tempo:1.16,bob:1.22,sway:1.15,tail:1.35,breath:1.12,motif:'star',atk:'snap'}
];
var POSE1774={region:1,state:'idle',moving:false,tempo:1,motif:'ember',
  atkStyle:'bite',bob:0,lean:0,breath:0,headX:0,headY:0,headTilt:0,
  tail:0,wing:0,armL:0,armR:0,legDxL:0,legDxR:0,legLiftL:0,legLiftR:0,
  eye:1,mouth:0,flash:0,glowPulse:0,squashY:1,stretchX:1,attackK:0,
  hurtK:0,deadK:0,sprawl:0};
function clamp1774(v,a,b){return v<a?a:v>b?b:v}
function pose1774(def,state,phase,time,alert,seed){
  var r=clamp1774((def&&def.region)|0||1,1,10),R=REG1774[r],p=POSE1774;
  var st=state||'idle',t=(+time||0),ph=+phase||0,sd=+seed||0;
  var moving=st==='roam'||st==='chase'||st==='return';
  var chase=st==='chase',dead=st==='dead'||st==='death';
  var hurt=st==='hurt',attack=st==='attack';
  var a=ph*Math.PI*2;
  p.region=r;p.state=st;p.moving=moving;p.tempo=R.tempo;
  p.motif=R.motif;p.atkStyle=R.atk;
  p.attackK=0;p.hurtK=0;p.deadK=0;p.sprawl=0;p.flash=0;
  p.glowPulse=dead?0.12:0.55+0.45*Math.sin(t*2.6*R.tempo+sd*3);
  /* gait: stance foot planted on the ground line, swing foot lifts;
     diagonal pairs share this in the quadruped draw below. */
  var stride=chase?0.20:0.16,lift=chase?0.075:0.05;
  p.legDxL=moving?Math.sin(a)*stride:0;
  p.legDxR=moving?Math.sin(a+Math.PI)*stride:0;
  p.legLiftL=moving?Math.max(0,Math.cos(a))*lift:0;
  p.legLiftR=moving?Math.max(0,Math.cos(a+Math.PI))*lift:0;
  p.armL=moving?-Math.sin(a)*0.13:Math.sin(t*1.7*R.tempo+sd)*0.012;
  p.armR=moving?Math.sin(a)*0.13:-Math.sin(t*1.7*R.tempo+sd)*0.012;
  p.bob=moving?Math.abs(Math.sin(a))*0.045*R.bob*(chase?1.35:1):0;
  p.lean=moving?(chase?0.055:0.022)*R.sway:Math.sin(t*0.9*R.tempo+sd)*0.006;
  p.breath=Math.sin(t*2.1*R.breath+sd*2);
  p.headX=moving?-Math.sin(a-0.7)*0.030:Math.sin(t*0.7*R.tempo+sd)*0.010;
  p.headY=0;p.headTilt=Math.sin(t*0.55*R.tempo+sd*1.7)*0.05;
  p.tail=Math.sin(t*2.4*R.tail+sd*2+(moving?ph*4:0))*(moving?0.55:0.35);
  p.wing=moving?Math.sin(a*2)*0.5:Math.sin(t*2.2*R.tempo+sd)*0.16;
  p.eye=1;p.mouth=chase?0.55:0.08;
  p.squashY=1+(moving?-Math.cos(a*2)*0.016*R.bob:p.breath*0.010);
  p.stretchX=1-(p.squashY-1)*0.7;
  if(alert>0&&!dead){p.headY-=0.030*clamp1774(alert,0,1);p.mouth=Math.max(p.mouth,0.35*alert)}
  /* idle blink: brief, seeded so a pack never blinks in unison */
  if(!moving&&!dead&&!hurt&&!attack){
    var bl=((t*0.21*R.tempo+sd*0.37)%1+1)%1;
    if(bl>0.972)p.eye=0.12;
  }
  if(st==='sleep'){
    p.breath=Math.sin(t*1.15*R.breath+sd*2);
    p.squashY=1+p.breath*0.014;p.stretchX=1-p.breath*0.008;
    p.headY=0.055;p.headTilt=0.22;p.eye=0.10;p.mouth=0;
    p.tail*=0.35;p.wing*=0.3;p.bob=0;
  }else if(st==='eat'){
    var chew=Math.sin(t*3.4*R.tempo+sd*2);
    p.headY=0.075+chew*0.030;p.headX+=0.030;p.headTilt=0.30;
    p.mouth=0.25+Math.max(0,chew)*0.55;p.eye=0.65;p.tail*=1.25;
  }else if(attack){
    var k=0.5+0.5*Math.sin(t*15*R.tempo+sd*5);
    p.attackK=k;p.mouth=0.45+k*0.55;p.eye=1;
    p.headX+=0.10*k;p.headY-=0.020*k;p.lean+=0.075*k;
    p.armR+=0.30*k;p.armL-=0.16*k;p.bob+=0.020*k;
    p.tail-=0.5*k;p.wing+=0.7*k;
    p.squashY=1-0.03*(1-k);p.stretchX=1+0.05*k;
  }else if(hurt){
    var sh=Math.sin(t*42+sd*9);
    p.hurtK=1;p.flash=0.35+0.30*Math.abs(sh);
    p.headX-=0.055;p.headY+=0.025;p.headTilt=-0.28;
    p.lean-=0.045+sh*0.012;p.eye=0.25;p.mouth=0.7;
    p.armL-=0.14;p.armR-=0.14;p.tail+=0.4;
    p.squashY=0.96;p.stretchX=1.04;
  }else if(dead){
    p.deadK=1;p.sprawl=1;p.eye=0;p.mouth=0.35;
    p.bob=0;p.lean=0;p.breath=0;p.headY=0.045;p.headTilt=0.5;
    p.legDxL=-0.20;p.legDxR=0.20;p.legLiftL=0;p.legLiftR=0;
    p.armL=-0.24;p.armR=0.24;p.tail=0.9;p.wing=-0.4;
    p.squashY=0.82;p.stretchX=1.14;
  }
  return p;
}
function category1774(def){
  if(typeof monsterCategory==='function'){
    try{return monsterCategory(def)}catch(e){}
  }
  return 'humanoid';
}
function ellipse1774(g,cx,cy,rx,ry,rot){
  g.beginPath();g.ellipse(cx,cy,Math.max(0.1,rx),Math.max(0.1,ry),rot||0,0,7);g.fill();
}
function limb1774(g,x0,y0,x1,y1,w,color){
  g.strokeStyle=color;g.lineWidth=w;g.lineCap='round';
  g.beginPath();g.moveTo(x0,y0);
  g.quadraticCurveTo((x0+x1)/2+ (y1-y0)*0.08,(y0+y1)/2,x1,y1);g.stroke();
}
function foot1774(g,fx,fy,s,dark,accent,sprawl){
  g.fillStyle=dark;ellipse1774(g,fx+s*0.035,fy-s*0.012,s*0.085,s*0.030,0);
  g.strokeStyle=accent;g.lineWidth=Math.max(1.6,s*0.016);g.lineCap='round';
  for(var i=-1;i<=1;i++){
    g.beginPath();
    g.moveTo(fx+s*0.075,fy-s*0.020+Math.abs(i)*s*0.008);
    g.lineTo(fx+s*(0.125+(sprawl?0.02:0)),fy-s*0.006+i*s*0.020);
    g.stroke();
  }
}
function motif1774(g,R,p,s,cx,cy,biped,time){
  var i,ang;
  g.save();
  if(R.motif==='ember'||R.motif==='lava'){
    g.globalAlpha=0.35+0.55*p.glowPulse;g.strokeStyle=R.accent;
    g.lineWidth=Math.max(1.8,s*0.020);g.lineCap='round';
    for(i=0;i<4;i++){
      var ox=cx+(i-1.5)*s*0.15,oy=cy-s*0.10+(i%2)*s*0.13;
      g.beginPath();g.moveTo(ox,oy);
      g.lineTo(ox+s*0.07,oy+s*0.07);g.lineTo(ox+s*0.03,oy+s*0.14);g.stroke();
    }
    g.fillStyle=R.glow;
    for(i=0;i<3;i++)ellipse1774(g,cx+(i-1)*s*0.20,cy+s*0.05,s*0.026,s*0.026,0);
  }else if(R.motif==='fin'){
    g.fillStyle=R.accent;g.globalAlpha=0.75;
    for(i=0;i<3;i++){
      var fx=cx-s*0.10+i*s*0.13,fy=cy-s*(biped?0.16:0.24);
      g.beginPath();g.moveTo(fx,fy);
      g.quadraticCurveTo(fx+s*0.05,fy-s*0.17,fx+s*0.13,fy-s*0.02);
      g.quadraticCurveTo(fx+s*0.05,fy+s*0.02,fx,fy);g.fill();
    }
    g.globalAlpha=0.8;g.fillStyle=R.glow;
    for(i=0;i<4;i++)ellipse1774(g,cx+(i-1.5)*s*0.16,cy+s*0.08,s*0.022,s*0.030,0);
  }else if(R.motif==='iron'){
    g.fillStyle=R.accent;g.globalAlpha=0.55;
    for(i=0;i<3;i++)ellipse1774(g,cx+(i-1)*s*0.17,cy-s*0.02,s*0.105,s*0.15,0.15);
    g.globalAlpha=1;g.fillStyle=R.dark;
    for(i=0;i<6;i++)ellipse1774(g,cx+(i%3-1)*s*0.17,cy-s*0.10+Math.floor(i/3)*s*0.17,s*0.016,s*0.016,0);
  }else if(R.motif==='shell'){
    g.strokeStyle=R.accent;g.globalAlpha=0.85;g.lineWidth=Math.max(2,s*0.024);
    for(i=0;i<3;i++){
      g.beginPath();g.arc(cx,cy+s*0.06,s*(0.16+i*0.085),Math.PI*1.08,Math.PI*1.92);g.stroke();
    }
    g.fillStyle='#ffffff';g.globalAlpha=0.9;
    for(i=0;i<5;i++)ellipse1774(g,cx+(i-2)*s*0.13,cy-s*0.20+(i%2)*s*0.05,s*0.020,s*0.014,0);
  }else if(R.motif==='prism'||R.motif==='ice'){
    g.fillStyle=R.accent;g.globalAlpha=0.72;
    for(i=0;i<4;i++){
      var px=cx+(i-1.5)*s*0.15,py=cy-s*(biped?0.14:0.22),hh=s*(0.20+(i%2)*0.10);
      g.beginPath();g.moveTo(px-s*0.055,py);g.lineTo(px,py-hh);
      g.lineTo(px+s*0.055,py);g.closePath();g.fill();
    }
    g.globalAlpha=0.35+0.6*p.glowPulse;g.fillStyle=R.glow;
    ellipse1774(g,cx+s*0.05,cy-s*0.34,s*0.024,s*0.024,0);
  }else if(R.motif==='spores'){
    g.fillStyle=R.accent;g.globalAlpha=0.9;
    ellipse1774(g,cx,cy-s*(biped?0.20:0.27),s*0.24,s*0.10,0);
    g.fillStyle=R.glow;g.globalAlpha=0.45+0.55*p.glowPulse;
    for(i=0;i<6;i++)ellipse1774(g,cx+(i%3-1)*s*0.15,cy-s*0.24+Math.floor(i/3)*s*0.07,s*0.024,s*0.024,0);
    for(i=0;i<4;i++)ellipse1774(g,cx+(i-1.5)*s*0.15,cy+s*0.09,s*0.020,s*0.020,0);
  }else if(R.motif==='gear'){
    var gx=cx,gy=cy,gr=s*0.16,rot=time*1.6*R.tempo;
    g.strokeStyle=R.accent;g.lineWidth=Math.max(2.4,s*0.034);
    g.beginPath();g.arc(gx,gy,gr,0,7);g.stroke();
    g.lineWidth=Math.max(2,s*0.026);
    for(i=0;i<8;i++){ang=rot+i*Math.PI/4;
      g.beginPath();g.moveTo(gx+Math.cos(ang)*gr,gy+Math.sin(ang)*gr);
      g.lineTo(gx+Math.cos(ang)*gr*1.28,gy+Math.sin(ang)*gr*1.28);g.stroke();}
    g.fillStyle=R.dark;ellipse1774(g,gx,gy,s*0.045,s*0.045,0);
    /* wind-up key on the back, turning with the same rhythm */
    var kx=cx-s*0.24,ky=cy-s*(biped?0.26:0.34);
    g.strokeStyle=R.accent;g.lineWidth=Math.max(2,s*0.024);
    g.beginPath();g.moveTo(kx,ky+s*0.10);g.lineTo(kx,ky);g.stroke();
    g.save();g.translate(kx,ky);g.rotate(Math.sin(time*2.2*R.tempo)*0.7);
    g.beginPath();g.ellipse(-s*0.055,0,s*0.055,s*0.038,0,0,7);g.stroke();
    g.beginPath();g.ellipse(s*0.055,0,s*0.055,s*0.038,0,0,7);g.stroke();
    g.restore();
  }else if(R.motif==='star'){
    g.fillStyle=R.accent;g.globalAlpha=0.45+0.55*p.glowPulse;
    for(i=0;i<5;i++){
      var sx=cx+(i%3-1)*s*0.18,sy=cy-s*0.10+Math.floor(i/3)*s*0.20,rr=s*0.035;
      g.beginPath();
      g.moveTo(sx,sy-rr);g.lineTo(sx+rr*0.28,sy-rr*0.28);g.lineTo(sx+rr,sy);
      g.lineTo(sx+rr*0.28,sy+rr*0.28);g.lineTo(sx,sy+rr);
      g.lineTo(sx-rr*0.28,sy+rr*0.28);g.lineTo(sx-rr,sy);
      g.lineTo(sx-rr*0.28,sy-rr*0.28);g.closePath();g.fill();
    }
  }
  g.restore();
}
function head1774(g,R,p,s,hx,hy,hr,boss){
  var i;
  /* ears / horns behind the skull */
  g.strokeStyle=R.dark;g.lineCap='round';
  g.lineWidth=Math.max(2.4,s*0.045);
  for(i=-1;i<=1;i+=2){
    g.beginPath();
    g.moveTo(hx+i*hr*0.55,hy-hr*0.72);
    g.quadraticCurveTo(hx+i*hr*1.05,hy-hr*1.25,hx+i*hr*(boss?0.55:0.85),hy-hr*(boss?1.75:1.45));
    g.stroke();
  }
  if(boss){ /* crown spikes: rank reads without a name plate */
    g.fillStyle=R.accent;
    for(i=-1;i<=1;i++){
      g.beginPath();
      g.moveTo(hx+i*hr*0.55-hr*0.20,hy-hr*0.88);
      g.lineTo(hx+i*hr*0.55,hy-hr*1.42);
      g.lineTo(hx+i*hr*0.55+hr*0.20,hy-hr*0.88);
      g.closePath();g.fill();
    }
  }
  if(R.motif==='fin'){
    g.fillStyle=R.accent;g.globalAlpha=0.7;
    g.beginPath();g.moveTo(hx-hr*0.7,hy-hr*0.2);
    g.quadraticCurveTo(hx-hr*1.7,hy-hr*0.9,hx-hr*1.55,hy+hr*0.35);
    g.quadraticCurveTo(hx-hr*1.0,hy+hr*0.25,hx-hr*0.7,hy-hr*0.2);g.fill();
    g.globalAlpha=1;
  }
  if(R.motif==='star'&&!p.deadK){
    g.strokeStyle=R.accent;g.globalAlpha=0.55+0.4*p.glowPulse;
    g.lineWidth=Math.max(2,s*0.026);
    g.beginPath();g.ellipse(hx,hy-hr*1.55,hr*0.95,hr*0.30,-0.12,0,7);g.stroke();
    g.globalAlpha=1;
  }
  g.fillStyle=R.body;ellipse1774(g,hx,hy,hr,hr*0.92,p.headTilt*0.4);
  g.fillStyle=R.belly;g.globalAlpha=0.85;
  ellipse1774(g,hx+hr*0.42,hy+hr*0.34,hr*0.62,hr*0.46,0);
  g.globalAlpha=1;
  /* jaw + teeth, opens with mouth (attack/eat/chase) */
  var jaw=p.mouth*hr*0.34;
  g.fillStyle=R.dark;
  ellipse1774(g,hx+hr*0.62,hy+hr*0.38+jaw*0.4,hr*0.42,hr*0.16+jaw*0.5,0);
  g.fillStyle='#fff6e0';
  for(i=0;i<3;i++){
    var tx=hx+hr*(0.34+i*0.30);
    g.beginPath();g.moveTo(tx,hy+hr*0.30+jaw*0.2);
    g.lineTo(tx+hr*0.10,hy+hr*0.30+jaw*0.2);
    g.lineTo(tx+hr*0.05,hy+hr*(0.52+p.mouth*0.10));g.closePath();g.fill();
  }
  /* eye: open / blink / sleep / dead-cross */
  var ex=hx+hr*0.34,ey=hy-hr*0.22;
  if(p.deadK){
    g.strokeStyle=R.dark;g.lineWidth=Math.max(2,s*0.028);g.lineCap='round';
    g.beginPath();g.moveTo(ex-hr*0.16,ey-hr*0.16);g.lineTo(ex+hr*0.16,ey+hr*0.16);
    g.moveTo(ex+hr*0.16,ey-hr*0.16);g.lineTo(ex-hr*0.16,ey+hr*0.16);g.stroke();
  }else{
    g.fillStyle='#fff8e6';
    ellipse1774(g,ex,ey,hr*0.20,hr*0.20*Math.max(0.08,p.eye),0);
    if(p.eye>0.3){
      g.fillStyle=R.dark;ellipse1774(g,ex+hr*0.05,ey,hr*0.095,hr*0.13,0);
      g.fillStyle=R.glow;ellipse1774(g,ex+hr*0.09,ey-hr*0.05,hr*0.035,hr*0.035,0);
    }
    if(p.hurtK||p.attackK){ /* brow line: pain / aggression */
      g.strokeStyle=R.dark;g.lineWidth=Math.max(2,s*0.030);g.lineCap='round';
      g.beginPath();g.moveTo(ex-hr*0.24,ey-hr*0.34);
      g.lineTo(ex+hr*0.24,ey-hr*(p.attackK?0.16:0.44));g.stroke();
    }
  }
  /* nostril breath puff on strong exhale (idle/sleep) */
  if(!p.moving&&!p.deadK&&p.breath>0.86){
    g.fillStyle=R.glow;g.globalAlpha=0.28;
    ellipse1774(g,hx+hr*1.05,hy+hr*0.18,hr*0.20,hr*0.12,0);
    g.globalAlpha=1;
  }
}
function draw1774(def,px,py,size,dir,phase,state,alert){
  if(!def||typeof x==='undefined'||!x)return false;
  var s=Math.max(24,+size||118);
  var time=(typeof T!=='undefined'&&isFinite(T))?T:
    (typeof performance!=='undefined'?performance.now()/1000:0);
  var p=pose1774(def,state,phase,time,alert,(px+py)*0.001);
  var R=REG1774[p.region],cat=category1774(def);
  var biped=cat==='humanoid'||cat==='giant';
  var boss=def.slot>=8||def.rank==='boss'||def.rank==='miniboss';
  var g=x,i;
  g.save();g.translate(px,py);g.scale(dir<0?-1:1,1);
  /* ground contact: body shadow + one shadow under each foot pair */
  var shW=biped?s*0.34:s*0.46;
  g.fillStyle='rgba(0,0,0,'+(p.deadK?0.62:0.52-Math.min(0.16,p.bob*2.4))+')';
  ellipse1774(g,0,s*0.045,shW*(p.deadK?1.18:1),s*0.085,0);
  g.fillStyle='rgba(0,0,0,0.42)';
  if(biped){
    ellipse1774(g,-s*0.16+p.legDxL*s,s*0.055,s*0.115,s*0.034,0);
    ellipse1774(g,s*0.16+p.legDxR*s,s*0.055,s*0.115,s*0.034,0);
  }else{
    ellipse1774(g,-s*0.32+p.legDxR*s,s*0.055,s*0.10,s*0.032,0);
    ellipse1774(g,s*0.34+p.legDxL*s,s*0.055,s*0.10,s*0.032,0);
  }
  if(boss&&!p.deadK){ /* rank ring on the ground, subtle */
    g.strokeStyle=R.accent;g.globalAlpha=0.30+0.18*p.glowPulse;
    g.lineWidth=Math.max(2,s*0.020);
    g.beginPath();g.ellipse(0,s*0.05,shW*1.22,s*0.115,0,0,7);g.stroke();
    g.globalAlpha=1;
  }
  g.translate(p.lean*s,-p.bob*s);
  g.rotate(p.lean*0.55); /* chase/attack tilt from the ground point */
  g.scale(p.stretchX,p.squashY);
  var breathe=1+p.breath*0.018;
  if(biped){
    var hipY=-s*0.40,shY=-s*0.74;
    /* far arm + far leg (darker, behind torso) */
    limb1774(g,-s*0.24,shY,-s*0.30+p.armL*s,-s*0.34,s*0.115,R.dark);
    limb1774(g,-s*0.13,hipY,-s*0.16+p.legDxL*s,-p.legLiftL*s,s*0.135,R.dark);
    foot1774(g,-s*0.16+p.legDxL*s,-p.legLiftL*s,s,R.dark,R.accent,p.sprawl);
    /* torso: chest, belly, outline shade */
    g.fillStyle=R.body;
    g.beginPath();
    g.moveTo(-s*0.30,shY-s*0.04);
    g.quadraticCurveTo(0,-s*0.92*breathe,s*0.30,shY-s*0.04);
    g.lineTo(s*0.23,hipY+s*0.05);
    g.quadraticCurveTo(0,hipY+s*0.13,-s*0.23,hipY+s*0.05);
    g.closePath();g.fill();
    g.strokeStyle=R.dark;g.lineWidth=Math.max(2,s*0.022);g.stroke();
    g.fillStyle=R.belly;g.globalAlpha=0.9;
    ellipse1774(g,0,-s*0.56,s*0.175,s*0.21*breathe,0);g.globalAlpha=1;
    motif1774(g,R,p,s,0,-s*0.58,true,time);
    /* near leg + near arm (attack arm reaches forward/up) */
    limb1774(g,s*0.13,hipY,s*0.16+p.legDxR*s,-p.legLiftR*s,s*0.145,R.body);
    foot1774(g,s*0.16+p.legDxR*s,-p.legLiftR*s,s,R.dark,R.accent,p.sprawl);
    var handX=s*0.32+p.armR*s,handY=-s*0.34-p.attackK*s*0.20;
    limb1774(g,s*0.25,shY,handX,handY,s*0.125,R.body);
    g.fillStyle=R.dark;ellipse1774(g,handX,handY,s*0.075,s*0.065,0);
    if(p.attackK>0.05){ /* claw arcs in front of the striking hand */
      g.strokeStyle=R.accent;g.globalAlpha=0.35+0.6*p.attackK;
      g.lineWidth=Math.max(2,s*0.026);g.lineCap='round';
      for(i=-1;i<=1;i++){
        g.beginPath();
        g.arc(handX+s*0.10,handY+i*s*0.07,s*0.13,-0.9,0.9);g.stroke();
      }
      g.globalAlpha=1;
    }
    head1774(g,R,p,s,p.headX*s,-s*0.98*breathe+p.headY*s,s*0.21,boss);
  }else{
    var reptile=cat==='reptile',winged=cat==='winged';
    var bodyY=reptile?-s*0.40:-s*0.52,bodyRx=s*0.46,
        bodyRy=(reptile?s*0.225:s*0.30)*breathe;
    /* tail behind body, wagging / drooping by state */
    var tailBaseX=-bodyRx*0.92,tailBaseY=bodyY+s*0.02;
    var tailTipX=tailBaseX-s*(reptile?0.38:0.26),
        tailTipY=tailBaseY-s*0.10+p.tail*s*0.16+(p.deadK?s*0.16:0);
    g.strokeStyle=R.body;g.lineWidth=s*(reptile?0.13:0.105);g.lineCap='round';
    g.beginPath();g.moveTo(tailBaseX,tailBaseY);
    g.quadraticCurveTo(tailBaseX-s*0.22,tailBaseY-s*0.16+p.tail*s*0.10,
      tailTipX,tailTipY);g.stroke();
    g.fillStyle=R.accent;
    ellipse1774(g,tailTipX,tailTipY,s*0.040,s*0.058,p.tail*0.5);
    /* wings behind body (winged), flap from gait/breath */
    if(winged){
      for(i=-1;i<=1;i+=2){
        g.save();g.translate(-s*0.02,bodyY-s*0.16);
        g.rotate(i*(0.25+p.wing*0.55)*(i<0?1:0.72));
        g.fillStyle=R.accent;g.globalAlpha=i<0?0.55:0.78;
        g.beginPath();g.moveTo(0,0);
        g.quadraticCurveTo(i*s*0.34,-s*0.34,i*s*0.58,-s*0.30);
        g.quadraticCurveTo(i*s*0.36,-s*0.10,i*s*0.20,s*0.02);
        g.quadraticCurveTo(i*s*0.08,-s*0.02,0,0);g.fill();
        g.restore();
      }
      g.globalAlpha=1;
    }
    /* far legs (diagonal pair, darker) */
    var hipYs=bodyY+bodyRy*0.55;
    limb1774(g,-s*0.30,hipYs,-s*0.32+p.legDxR*s,-p.legLiftR*s,s*0.115,R.dark);
    foot1774(g,-s*0.32+p.legDxR*s,-p.legLiftR*s,s,R.dark,R.accent,p.sprawl);
    limb1774(g,s*0.26,hipYs,s*0.28+p.legDxL*s,-p.legLiftL*s,s*0.115,R.dark);
    foot1774(g,s*0.28+p.legDxL*s,-p.legLiftL*s,s,R.dark,R.accent,p.sprawl);
    /* torso + belly + back shade */
    g.fillStyle=R.body;ellipse1774(g,0,bodyY,bodyRx,bodyRy,-0.04);
    g.strokeStyle=R.dark;g.lineWidth=Math.max(2,s*0.022);
    g.beginPath();g.ellipse(0,bodyY,bodyRx,bodyRy,-0.04,0,7);g.stroke();
    g.fillStyle=R.belly;g.globalAlpha=0.88;
    ellipse1774(g,s*0.04,bodyY+bodyRy*0.38,bodyRx*0.72,bodyRy*0.55,0);
    g.globalAlpha=1;
    if(reptile){ /* back spikes along the spine */
      g.fillStyle=R.accent;
      for(i=0;i<5;i++){
        var spx=-s*0.34+i*s*0.17,spy=bodyY-bodyRy*0.92+Math.abs(i-2)*s*0.018;
        g.beginPath();g.moveTo(spx-s*0.045,spy);
        g.lineTo(spx,spy-s*0.11);g.lineTo(spx+s*0.045,spy);
        g.closePath();g.fill();
      }
    }
    motif1774(g,R,p,s,-s*0.02,bodyY,false,time);
    /* near legs */
    limb1774(g,-s*0.20,hipYs,-s*0.22+p.legDxL*s,-p.legLiftL*s,s*0.13,R.body);
    foot1774(g,-s*0.22+p.legDxL*s,-p.legLiftL*s,s,R.dark,R.accent,p.sprawl);
    limb1774(g,s*0.36,hipYs,s*0.38+p.legDxR*s,-p.legLiftR*s,s*0.13,R.body);
    foot1774(g,s*0.38+p.legDxR*s,-p.legLiftR*s,s,R.dark,R.accent,p.sprawl);
    /* neck + head lunging on attack */
    var hx=s*0.50+p.headX*s,hy=(reptile?-s*0.56:-s*0.74)+p.headY*s;
    limb1774(g,s*0.34,bodyY-s*0.10,hx-s*0.08,hy+s*0.06,s*0.20,R.body);
    head1774(g,R,p,s,hx,hy,s*0.20,boss);
    if(p.attackK>0.05&&R.atk==='spit'){
      g.fillStyle=R.glow;g.globalAlpha=0.35+0.6*p.attackK;
      ellipse1774(g,hx+s*(0.30+p.attackK*0.22),hy+s*0.10,
        s*(0.045+p.attackK*0.05),s*(0.045+p.attackK*0.05),0);
      g.globalAlpha=1;
    }
  }
  if(p.flash>0){ /* hurt flash over the body, never a rectangle */
    g.fillStyle='rgba(255,255,255,'+(p.flash*0.38)+')';
    ellipse1774(g,s*0.06,-s*0.55,s*0.35,s*0.38,0);
  }
  g.restore();
  return true;
}
var prev1774=(typeof drawMonsterFull==='function')?drawMonsterFull:null;
root.drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  /* a real ready painted atlas (none since v1767) keeps its renderer */
  if(def&&prev1774){
    var img=def.distinctAtlas||def.atlas;
    if(img&&typeof plateReady==='function'&&plateReady(img))
      return prev1774(def,px,py,size,dir,phase,state,alert);
  }
  return draw1774(def,px,py,size,dir,phase,state,alert);
};
root.__monsterAnim1774={
  version:'v1774',regions:10,
  states:['idle','sleep','eat','roam','chase','return','attack','hurt','dead'],
  pose:function(def,state,phase,time,alert,seed){
    var p=pose1774(def,state,phase,time,alert,seed),out={},k;
    for(k in p)out[k]=p[k];
    return out;
  },
  region:function(r){
    var R=REG1774[clamp1774(r|0||1,1,10)];
    return{motif:R.motif,atkStyle:R.atk,tempo:R.tempo,bob:R.bob,
      sway:R.sway,tail:R.tail,breath:R.breath,body:R.body,accent:R.accent};
  },
  draw:draw1774
};
if(typeof module!=='undefined'&&module.exports)
  module.exports=root.__monsterAnim1774;
})(typeof window!=='undefined'?window:globalThis);
