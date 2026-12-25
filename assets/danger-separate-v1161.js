/* v1161 danger redesign 10x5 separate entities (Eron: danger areas
   are pasted pictures, redesign everything separate, full content,
   own traversal per area). Audit: every hub/zone drew ONE plate
   assets/regions/z*-*.webp whole-map (region-masterpiece-v809)
   with depth slices of the same picture. Region1 area1 Burnt
   Forest now: NO whole-map picture. Ground = hashed ash-soil
   patches + individual path stones; every tree/rock/stump/vent/
   shrine/sign/campfire is its own depth entity with foundation,
   contact shadow and exact footprint collision. Traversal: ash
   ravine across the map crossed only on a fallen-log bridge
   (log flexes/sways under the hero, dust falls), and a climbable
   root slope up the east rocks (root handholds, hero leans and
   dust puffs while climbing). Monsters keep full-frame gait
   (v1160). No extra button, no SQL, v291/sky untouched. */
(function(){
'use strict';
const AREAS={}; /* filled per stage: 'z1_1' v1161, 'z1_2' v1162 */
function hash(a,b){let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)}
function shadowE(px,py,rx){x.fillStyle='rgba(0,0,0,.38)';x.beginPath();x.ellipse(px,py,rx,rx*.30,0,0,7);x.fill()}
function groundAsh(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.fillStyle='#3a2c22';x.fillRect(vx,vy,cam.viewW,cam.viewH);
  const s=(typeof perfScale!=='undefined'&&perfScale<.62)?320:205; /* v1216 live v1215 FPS5-8 avg6-7 worst4-6 final7: ash ground patches coarser under pressure */
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s,gy/s);
    x.fillStyle=h<.33?'rgba(84,62,44,.55)':h<.66?'rgba(58,44,34,.6)':'rgba(104,84,60,.42)';
    x.beginPath();x.ellipse(gx+h*90,gy+hash(gy,gx)*90,120+h*70,74+h*40,h*3,0,7);x.fill();
    if(h>.72){x.fillStyle='rgba(190,170,140,.20)';x.beginPath();
      x.ellipse(gx+40,gy+60,52,26,h*2,0,7);x.fill()} /* ash drifts */
   }
  /* individual path stones south gate -> log -> north gate */
  for(let py=1760;py>330;py-=64){
    const px=1024+Math.sin(py*.004)*46;
    if(px<vx-90||px>vx+cam.viewW+90||py<vy-90||py>vy+cam.viewH+90)continue;
    if(py>940&&py<1160)continue; /* ravine: log instead */
    shadowE(px,py+16,52);
    x.fillStyle='#8a7a64';x.beginPath();x.ellipse(px,py,54,30,hash(px,py)*.6-.3,0,7);x.fill();
    x.fillStyle='#a89478';x.beginPath();x.ellipse(px-8,py-7,38,19,.2,0,7);x.fill();
    x.strokeStyle='rgba(40,28,18,.55)';x.lineWidth=3;x.beginPath();
    x.moveTo(px-30,py+4);x.lineTo(px+6,py-6);x.lineTo(px+32,py+8);x.stroke();
  }
}
function ashPathStones(cam,pts){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  for(let i=0;i<pts.length-1;i++){
    const [ax,ay]=pts[i],[bx,by]=pts[i+1],d=Math.hypot(bx-ax,by-ay),
      n=Math.max(2,Math.floor(d/((typeof perfScale!=='undefined'&&perfScale<.62)?116:58))); /* v1216 path stones sparse under pressure */
    for(let k=0;k<=n;k++){const q=k/n,px=ax+(bx-ax)*q+Math.sin(q*9+i)*10,
      py=ay+(by-ay)*q;
      if(px<vx-80||px>vx+cam.viewW+80||py<vy-80||py>vy+cam.viewH+80)continue;
      shadowE(px,py+13,44);
      x.fillStyle=k%2?'#7d6a52':'#8d7960';x.beginPath();
      x.ellipse(px,py,46,25,hash(px,py)*.7-.35,0,7);x.fill();
      x.fillStyle='rgba(214,192,158,.5)';x.beginPath();
      x.ellipse(px-7,py-6,29,14,.2,0,7);x.fill();}}
}
function richAshDetail1180(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:146; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  /* branch paths to the main landmarks, never empty simple ground */
  ashPathStones(cam,[[1024,1660],[760,1610],[560,1586]]);
  ashPathStones(cam,[[1024,1600],[1280,1580],[1606,1620],[1606,1560]]);
  ashPathStones(cam,[[980,1280],[700,1260],[520,1246]]);
  ashPathStones(cam,[[1024,820],[1024,640]]);
  ashPathStones(cam,[[900,760],[620,680],[510,640]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+31,gy/s+7),px=gx+24+h*72,py=gy+26+hash(gy,gx+5)*70;
    if(py>946&&py<1154)continue;
    if(h<.30){/* charred grass tufts with ember seeds */
      x.strokeStyle='rgba(38,28,18,.9)';x.lineWidth=3;x.lineCap='round';
      for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(px+k*6,py);
        x.quadraticCurveTo(px+k*9,py-18-Math.abs(k)*2,px+k*13,py-30+Math.abs(k)*5);x.stroke()}
      x.fillStyle='rgba(255,150,70,.75)';
      x.beginPath();x.arc(px+8,py-24,2.6,0,7);x.fill();
    }else if(h<.52){/* pebble cluster + ash drift */
      x.fillStyle='rgba(196,174,142,.28)';x.beginPath();
      x.ellipse(px,py,44,17,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){x.fillStyle=k%2?'#6e5a46':'#857157';
        x.beginPath();x.ellipse(px-24+k*13,py+((k*17)%13)-6,8,5,k,0,7);x.fill()}
    }else if(h<.62){/* v1200 live orange zigzag cracks too loud: rarer, thinner, dimmer */
      const f=.55+.45*Math.sin(T*2.1+gx*.01+gy*.02);
      x.strokeStyle='rgba(255,'+(105+Math.floor(60*f))+',38,'+(.16+.18*f)+')';
      x.lineWidth=1.8;x.beginPath();x.moveTo(px-34,py);
      x.lineTo(px-10,py-8);x.lineTo(px+8,py+5);x.lineTo(px+36,py-6);x.stroke();
      x.strokeStyle='rgba(30,20,12,.8)';x.lineWidth=1.6;
      x.beginPath();x.moveTo(px-10,py-8);x.lineTo(px-18,py+12);x.stroke();
    }else if(h<.86){/* exposed roots */
      x.strokeStyle='#2c1c10';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px-42,py+8);
      x.quadraticCurveTo(px,py-14,px+44,py+6);x.stroke();
      x.lineWidth=4;x.beginPath();x.moveTo(px-8,py-4);
      x.quadraticCurveTo(px+4,py+10,px+22,py+16);x.stroke();
    }else{/* ember mushrooms */
      for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#cbb490';x.fillRect(mx-2,my-9,4,10);
        x.fillStyle=k%2?'#a34a28':'#c96a34';x.beginPath();
        x.ellipse(mx,my-11,10,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(255,210,140,.9)';
        x.beginPath();x.arc(mx+3,my-14,1.8,0,7);x.fill()}}
   }
  /* drifting ash + rising embers, view-culled */
  for(let k=0;k<30;k++){
    const px=vx+((hash(k,3)*cam.viewW+T*(18+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,9)*cam.viewH+T*(10+k%4*3))%(cam.viewH+60))-30;
    x.fillStyle=k%4?'rgba(225,205,175,.5)':'rgba(255,160,80,.8)';
    x.beginPath();x.arc(px,py,k%4?2.2:2.8,0,7);x.fill();}
}
function ravine(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1180||vy+cam.viewH<900)return;
  x.fillStyle='#160d08';x.beginPath();x.moveTo(vx,962);
  for(let px=vx;px<=vx+cam.viewW;px+=90)x.lineTo(px,962+Math.sin(px*.006)*22);
  for(let px=vx+cam.viewW;px>=vx;px-=90)x.lineTo(px,1138+Math.sin(px*.005+2)*22);
  x.closePath();x.fill();
  /* ember glow deep in ravine, flickering */
  for(let px=Math.floor(vx/150)*150;px<vx+cam.viewW+150;px+=150){
    const f=.5+.5*Math.sin(T*2.4+px*.05);
    const g=x.createRadialGradient(px,1060,4,px,1060,46);
    g.addColorStop(0,'rgba(255,120,40,'+(.16+.14*f)+')');
    g.addColorStop(1,'rgba(255,80,20,0)');
    x.fillStyle=g;x.beginPath();x.ellipse(px,1060,46,18,0,0,7);x.fill(); /* v1193 lava glow narrow */
  }
  /* lava river threading the chasm floor */
  x.strokeStyle='rgba(255,96,28,.85)';x.lineCap='round';
  for(const off of[-18,6,26]){x.lineWidth=off===6?9:4; /* v1193 lava bands narrow */x.beginPath();
    for(let px=vx-40;px<=vx+cam.viewW+40;px+=70){
      const py=1052+off+Math.sin(px*.008+off)*17;
      px===vx-40?x.moveTo(px,py):x.lineTo(px,py)}x.stroke()}
  x.strokeStyle='rgba(255,214,140,.9)';x.lineWidth=2.4;x.beginPath();
  for(let px=vx-40;px<=vx+cam.viewW+40;px+=70){
    const py=1060+Math.sin(px*.008+8)*17;
    px===vx-40?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();
  /* jagged lip stones both banks, separate */
  for(let px=Math.floor(vx/86)*86;px<vx+cam.viewW+86;px+=86){
    for(const by of[952+Math.sin(px*.006)*22,1148+Math.sin(px*.005+2)*22]){
      if(Math.abs(px-1024)<110)continue; /* log landing clear */
      const h=hash(px,by);
      shadowE(px,by+12,40);
      x.fillStyle=h<.5?'#5c4c3c':'#6e5a46';x.beginPath();
      x.moveTo(px-42,by+14);x.lineTo(px-18,by-22-h*16);x.lineTo(px+16,by-28-h*10);
      x.lineTo(px+44,by+14);x.closePath();x.fill();
      x.fillStyle='rgba(255,190,130,.25)';x.beginPath();
      x.moveTo(px-18,by-22-h*16);x.lineTo(px+16,by-28-h*10);x.lineTo(px+8,by-2);x.lineTo(px-24,by);x.closePath();x.fill();
    }
  }
}
function logBridge(){
  const onLog=Math.abs(hero.x-1024)<60&&hero.y>930&&hero.y<1170;
  const flex=onLog?Math.sin(T*7)*3.2+Math.sin((hero.y-930)/240*Math.PI)*7:Math.sin(T*1.3)*1.2;
  return{y:1146,x:1024,f:()=>{
    shadowE(1024,1164,86);
    x.save();x.translate(1024,1050+flex);
    /* fallen trunk: bark bands, broken branches, root flare south */
    x.fillStyle='#4c3624';x.beginPath();
    x.moveTo(-44,-128);x.quadraticCurveTo(-52,0,-40,128);
    x.lineTo(40,128);x.quadraticCurveTo(52,0,44,-128);x.closePath();x.fill();
    x.fillStyle='#66482e';x.beginPath();x.ellipse(0,0,34,126,0,0,7);x.fill();
    x.strokeStyle='rgba(30,18,10,.65)';x.lineWidth=5;
    for(let py=-112;py<120;py+=34){x.beginPath();x.moveTo(-36,py);
      x.quadraticCurveTo(0,py+12+flex*.4,36,py);x.stroke()}
    x.strokeStyle='#3a2818';x.lineWidth=13;x.lineCap='round';
    x.beginPath();x.moveTo(-38,-70);x.lineTo(-96,-112);x.stroke();
    x.beginPath();x.moveTo(38,44);x.lineTo(92,6);x.stroke();
    x.beginPath();x.moveTo(-34,118);x.lineTo(-84,156);x.stroke();
    x.beginPath();x.moveTo(34,118);x.lineTo(82,152);x.stroke();
    /* cut rings at north end + moss/ash patches */
    x.fillStyle='#c8a878';x.beginPath();x.ellipse(0,-126,42,17,0,0,7);x.fill();
    x.strokeStyle='#8a6c44';x.lineWidth=3;
    x.beginPath();x.ellipse(0,-126,28,11,0,0,7);x.stroke();
    x.beginPath();x.ellipse(0,-126,14,6,0,0,7);x.stroke();
    x.fillStyle='rgba(200,180,150,.35)';
    x.beginPath();x.ellipse(-14,-30,18,40,.2,0,7);x.fill();
    x.beginPath();x.ellipse(16,66,15,34,-.2,0,7);x.fill();
    x.restore();
    if(onLog){ /* dust shakes off while crossing */
      x.fillStyle='rgba(210,190,155,.55)';
      for(let k=0;k<5;k++){const dy=((T*90+k*47)%110);
        x.beginPath();x.ellipse(1024+Math.sin(k*9+T*3)*40,hero.y+16+dy*.4,5+dy*.05,3,0,0,7);x.fill()}
      label(1024,880,'🪵 پل تنهٔ افتاده','#ffd75e',19,true);
    }
  }};
}
function burntTree(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,54*s);
    const sway=Math.sin(T*1.1+seed)*2.2;
    x.strokeStyle='#241610';x.lineCap='round';
    x.lineWidth=26*s;x.beginPath();x.moveTo(px,py+6);
    x.quadraticCurveTo(px+sway*.4,py-90*s,px+sway,py-168*s);x.stroke();
    x.lineWidth=13*s;
    for(const[dx,dy]of[[-74,-208],[66,-224],[-40,-262],[44,-278],[0,-300]]){
      x.beginPath();x.moveTo(px+sway*.7,py-140*s);
      x.quadraticCurveTo(px+dx*.6*s+sway,py+dy*.72*s,px+dx*s+sway,py+dy*s);x.stroke();
      /* ember tips flicker */
      const f=.5+.5*Math.sin(T*3.1+seed+dx);
      x.fillStyle='rgba(255,'+(110+Math.floor(70*f))+',36,'+(.55+.4*f)+')';
      x.beginPath();x.arc(px+dx*s+sway,py+dy*s,5.5*s,0,7);x.fill();
    }
    /* root flare + foundation stones */
    x.lineWidth=11*s;
    for(const dx of[-46,-16,18,48]){x.beginPath();x.moveTo(px,py-6);
      x.quadraticCurveTo(px+dx*s*.6,py+8,px+dx*s,py+16);x.stroke()}
    x.fillStyle='#6e5a46';
    for(const dx of[-58,54]){x.beginPath();x.ellipse(px+dx*s,py+14,17*s,10*s,.3,0,7);x.fill()}
  }};
}
function rock(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+10,58*s);
    x.fillStyle='#5c4c3e';x.beginPath();
    x.moveTo(px-58*s,py+12);x.lineTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-78*s);
    x.lineTo(px+48*s,py-44*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
    x.fillStyle='#77634e';x.beginPath();
    x.moveTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-78*s);x.lineTo(px+20*s,py-16*s);
    x.lineTo(px-22*s,py-8*s);x.closePath();x.fill();
    x.strokeStyle='rgba(255,140,60,.5)';x.lineWidth=3;
    x.beginPath();x.moveTo(px-20*s,py-40*s);x.lineTo(px+2*s,py-18*s);x.lineTo(px-8*s,py+4);x.stroke();
  }};
}
function vent(px,py,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,44);
    x.fillStyle='#33241a';x.beginPath();x.ellipse(px,py,46,20,0,0,7);x.fill();
    const f=.5+.5*Math.sin(T*2.8+seed);
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,150,70,.26)';x.beginPath();x.ellipse(px,py-8,46,24,0,0,7);x.fill()} /* v1216 vent glow flat under pressure */
    else{const g=x.createRadialGradient(px,py-6,3,px,py-6,58);
    g.addColorStop(0,'rgba(255,170,70,'+(.55+.35*f)+')');
    g.addColorStop(1,'rgba(255,90,25,0)');
    x.fillStyle=g;x.beginPath();x.ellipse(px,py-8,58,30,0,0,7);x.fill()}
    x.fillStyle='rgba(255,220,160,.9)';x.beginPath();x.ellipse(px,py-4,17,7,0,0,7);x.fill();
    /* rising ember sparks */
    x.fillStyle='rgba(255,180,90,.85)';
    for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?2:4);k++){const rise=((T*46+seed*37+k*29)%86);
      x.beginPath();x.arc(px+Math.sin(seed+k*7+T)*14,py-14-rise,2.6,0,7);x.fill()}
  }};
}
function shrine(px,py){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+12,84);
    x.fillStyle='#6e5a46';x.beginPath();x.ellipse(px,py+6,88,30,0,0,7);x.fill();
    x.fillStyle='#86725762';x.beginPath();x.ellipse(px,py,72,23,0,0,7);x.fill();
    for(const[dx,h]of[[-58,118],[58,104],[0,152]]){
      x.fillStyle='#4e3e30';x.beginPath();
      x.moveTo(px+dx-20,py+4);x.lineTo(px+dx-12,py-h);x.lineTo(px+dx+14,py-h-16);
      x.lineTo(px+dx+20,py+4);x.closePath();x.fill();
      x.fillStyle='rgba(255,190,130,.28)';x.beginPath();
      x.moveTo(px+dx-12,py-h);x.lineTo(px+dx+14,py-h-16);x.lineTo(px+dx+6,py-30);
      x.lineTo(px+dx-14,py-24);x.closePath();x.fill();
    }
    const f=.5+.5*Math.sin(T*2.2);
    x.fillStyle='rgba(255,'+(140+Math.floor(60*f))+',60,.95)';
    x.beginPath();x.ellipse(px,py-58,13,22+5*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,180,.95)';
    x.beginPath();x.ellipse(px,py-52,6,12,0,0,7);x.fill();
    if(dist(hero.x,hero.y,px,py)<980)label(px,py-196,'🔥 زیارتگاه خاکستر','#ffd75e',19,true);
  }};
}
function signPost(px,py,txt){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,28);
    x.fillStyle='#4c3624';x.fillRect(px-5,py-84,10,90);
    x.fillStyle='#7a5a38';x.beginPath();
    /* v1199 live signs oversized and clipped at view edge:
       compact 176px board, text wrapped to two fitted lines */
    x.moveTo(px-80,py-122);x.lineTo(px+80,py-122);x.lineTo(px+88,py-92);
    x.lineTo(px+80,py-62);x.lineTo(px-80,py-62);x.closePath();x.fill();
    x.strokeStyle='#3a2818';x.lineWidth=3.4;x.stroke();
    x.save();x.fillStyle='#2c1c10';x.textAlign='center';x.textBaseline='middle';
    const words1199=String(txt).split(' ');let lines1199=['',''];
    for(const w1199 of words1199){
      const trial1199=lines1199[0]?lines1199[0]+' '+w1199:w1199;
      if(trial1199.length<=17||!lines1199[0])lines1199[0]=trial1199;
      else lines1199[1]=lines1199[1]?lines1199[1]+' '+w1199:w1199}
    lines1199=lines1199.filter(Boolean);
    let fs1199=17;x.font='800 '+fs1199+'px Vazirmatn,Tahoma';
    while(fs1199>12&&Math.max(...lines1199.map(t=>(x.measureText(t)||{}).width||t.length*8))>152){
      fs1199--;x.font='800 '+fs1199+'px Vazirmatn,Tahoma'}
    if(lines1199.length>1){x.fillText(lines1199[0],px,py-106);
      x.fillText(lines1199[1],px,py-80)}
    else x.fillText(lines1199[0],px,py-92);
    x.restore();
  }};
}
function rootSlope(){
  /* east rocks x1480-1900 y430-860, climb corridor x1600-1760 */
  const climbing=hero.x>1580&&hero.x<1780&&hero.y>430&&hero.y<880;
  return{y:880,x:1680,f:()=>{
    shadowE(1680,872,240);
    x.fillStyle='#544234';x.beginPath();
    x.moveTo(1460,880);x.lineTo(1520,470);x.lineTo(1660,392);
    x.lineTo(1860,430);x.lineTo(1920,880);x.closePath();x.fill();
    x.fillStyle='#6a5540';x.beginPath();
    x.moveTo(1520,470);x.lineTo(1660,392);x.lineTo(1860,430);
    x.lineTo(1800,640);x.lineTo(1560,660);x.closePath();x.fill();
    /* plateau top with ember grass */
    x.fillStyle='#7d684c';x.beginPath();x.ellipse(1680,452,196,54,0,0,7);x.fill();
    /* thick roots as handholds down the corridor */
    x.strokeStyle='#3a2818';x.lineCap='round';
    for(let k=0;k<6;k++){
      const ry=520+k*62,off=Math.sin(k*2.1)*36;
      x.lineWidth=17-k;
      x.beginPath();x.moveTo(1606+off,ry+26);
      x.quadraticCurveTo(1680+off,ry-14,1754-off,ry+22);x.stroke();
      x.lineWidth=7;
      x.beginPath();x.moveTo(1640+off,ry+8);x.lineTo(1618+off,ry+44);x.stroke();
      x.beginPath();x.moveTo(1720-off,ry+8);x.lineTo(1744-off,ry+42);x.stroke();
    }
    if(climbing){
      x.fillStyle='rgba(215,195,160,.6)';
      for(let k=0;k<5;k++){const dy=((T*80+k*41)%90);
        x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*26,hero.y+20+dy*.35,6,3.4,0,0,7);x.fill()}
      label(1680,352,'🧗 شیب ریشه‌ای','#ffd75e',19,true);
    }
  }};
}

/* v1180 Burnt Forest main landmarks: Eron saw only simple ground.
   Camp, ruins, broken watchtower, root gate and shrine ring are
   separate depth entities with foundation/contact/exact collision. */
function ashCamp1180(){
  return{y:1620,x:430,f:()=>{
    shadowE(430,1618,250);
    x.fillStyle='rgba(96,72,48,.55)';x.beginPath();
    x.ellipse(430,1588,252,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[300,1560,1],[548,1546,-1]]){
      shadowE(tx,ty+54,104);
      x.fillStyle='#5c4630';x.beginPath();
      x.moveTo(tx-104,ty+54);x.lineTo(tx,ty-118);x.lineTo(tx+104,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#77593a';x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx+104,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#1c120a';x.beginPath();
      x.moveTo(tx-34*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+34*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#33220f';x.lineWidth=6;x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx,ty-146);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#a33c22';x.beginPath();x.moveTo(tx,ty-146);
      x.quadraticCurveTo(tx+44*flip,ty-138+wave,tx+62*flip,ty-122+wave);
      x.quadraticCurveTo(tx+30*flip,ty-116,tx,ty-112);x.closePath();x.fill();}
    /* campfire, log seats, crates, barrels, drying rack */
    shadowE(430,1604,72);
    x.fillStyle='#33241a';x.beginPath();x.ellipse(430,1596,58,24,0,0,7);x.fill();
    x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*34,1598+Math.sin(a)*12);
      x.lineTo(430-Math.cos(a)*30,1592-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5.2);
    x.fillStyle='rgba(255,120,36,.95)';x.beginPath();
    x.ellipse(430,1572,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,224,160,.98)';x.beginPath();
    x.ellipse(430,1582,11,24+7*f,0,0,7);x.fill();
    for(let k=0;k<6;k++){const rise=((T*58+k*31)%92);
      x.fillStyle='rgba(255,180,90,.9)';x.beginPath();
      x.arc(430+Math.sin(k*7+T*2)*18,1552-rise,2.8,0,7);x.fill()}
    x.strokeStyle='#4c3624';x.lineWidth=17;
    x.beginPath();x.moveTo(322,1648);x.lineTo(520,1658);x.stroke();
    x.beginPath();x.moveTo(330,1518);x.lineTo(512,1508);x.stroke();
    for(const[cx,cy]of[[238,1632],[282,1652],[618,1628]]){
      shadowE(cx,cy+30,42);x.fillStyle='#7a5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#4c3624';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[196,1568],[656,1560]]){
      shadowE(cx,cy+36,36);x.fillStyle='#66482e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,1580)<980)
      label(430,1368,'⛺ اردوگاه خاکسترپیمایان','#ffd75e',20,true);
  }};}
function ashRuins1180(){
  return{y:1580,x:1600,f:()=>{
    shadowE(1600,1578,270);
    x.fillStyle='rgba(92,74,54,.5)';x.beginPath();
    x.ellipse(1600,1546,272,88,0,0,7);x.fill();
    /* broken back wall + arch, centre open */
    for(const[wx,wh]of[[1408,190],[1510,250],[1702,232],[1804,168]]){
      shadowE(wx,1548,58);x.fillStyle='#66513c';x.beginPath();
      x.moveTo(wx-48,1548);x.lineTo(wx-40,1548-wh);x.lineTo(wx+6,1528-wh);
      x.lineTo(wx+44,1548-wh+34);x.lineTo(wx+50,1548);x.closePath();x.fill();
      x.fillStyle='rgba(255,196,140,.24)';x.beginPath();
      x.moveTo(wx-40,1548-wh);x.lineTo(wx+6,1528-wh);x.lineTo(wx+16,1450);
      x.lineTo(wx-24,1462);x.closePath();x.fill();
      x.strokeStyle='rgba(38,26,16,.65)';x.lineWidth=4;
      for(let ry=1496;ry>1548-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}}
    x.strokeStyle='#66513c';x.lineCap='round';x.lineWidth=34;
    x.beginPath();x.moveTo(1510,1318);x.quadraticCurveTo(1606,1248,1702,1338);x.stroke();
    x.strokeStyle='rgba(255,150,70,.55)';x.lineWidth=5;
    x.beginPath();x.moveTo(1540,1308);x.quadraticCurveTo(1606,1266,1672,1324);x.stroke();
    /* fallen columns, statue, rubble, braziers */
    for(const[cx,cy,rot]of[[1452,1608,.4],[1748,1618,-.3],[1606,1662,.1]]){
      shadowE(cx,cy+18,76);x.save();x.translate(cx,cy);x.rotate(rot);
      x.fillStyle='#77634e';x.fillRect(-76,-24,152,48);
      x.fillStyle='#8d7960';x.fillRect(-76,-24,152,15);
      x.strokeStyle='rgba(38,26,16,.6)';x.lineWidth=4;
      for(let k=-52;k<70;k+=30){x.beginPath();x.moveTo(k,-24);x.lineTo(k,24);x.stroke()}
      x.restore()}
    shadowE(1606,1488,52);x.fillStyle='#4e3e30';x.beginPath();
    x.moveTo(1572,1488);x.lineTo(1582,1378);x.lineTo(1606,1348);
    x.lineTo(1632,1378);x.lineTo(1640,1488);x.closePath();x.fill();
    x.fillStyle='rgba(255,150,70,.9)';x.beginPath();
    x.arc(1606,1396,7+Math.sin(T*3)*1.6,0,7);x.fill();
    for(const bx of[1468,1744]){
      shadowE(bx,1518,38);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1496,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.4+bx);
      x.fillStyle='rgba(255,130,42,.95)';x.beginPath();
      x.ellipse(bx,1472,15,28+8*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1600,1520)<980)
      label(1600,1208,'🏛️ ویرانهٔ تاج سوخته','#ffd75e',20,true);
  }};}
function ashWatchtower1180(){
  return{y:720,x:360,f:()=>{
    shadowE(360,716,150);
    x.fillStyle='#5c4a38';x.beginPath();
    x.moveTo(252,716);x.lineTo(278,420);x.lineTo(360,368);
    x.lineTo(452,420);x.lineTo(472,716);x.closePath();x.fill();
    x.fillStyle='#77634e';x.beginPath();
    x.moveTo(278,420);x.lineTo(360,368);x.lineTo(392,716);x.lineTo(306,716);
    x.closePath();x.fill();
    x.fillStyle='#241610';x.fillRect(330,492,62,86);
    x.fillStyle='rgba(255,170,80,.9)';x.fillRect(342,510,38,48);
    x.fillStyle='#1c120a';x.beginPath();
    x.moveTo(322,716);x.lineTo(360,612);x.lineTo(402,716);x.closePath();x.fill();
    x.strokeStyle='#33220f';x.lineWidth=9;x.lineCap='round';
    for(const[ax,ay,bx,by]of[[278,420,220,330],[452,420,522,338],[360,368,360,282]]){
      x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();
      const f=.5+.5*Math.sin(T*3.4+ax);
      x.fillStyle='rgba(255,140,50,'+(.6+.35*f)+')';x.beginPath();
      x.arc(bx,by,7,0,7);x.fill()}
    x.strokeStyle='rgba(38,26,16,.6)';x.lineWidth=4;
    for(let ry=660;ry>440;ry-=52){x.beginPath();
      x.moveTo(268,ry);x.lineTo(464,ry-16);x.stroke()}
    if(dist(hero.x,hero.y,360,620)<980)
      label(360,238,'🗼 برج دیده‌بانی سوخته','#ffd75e',20,true);
  }};}
function rootGate1180(){
  return{y:660,x:1024,f:()=>{
    shadowE(874,654,92);shadowE(1174,654,92);
    for(const side of[-1,1]){
      const px=1024+side*150,sway=Math.sin(T*1.2+side)*3;
      x.strokeStyle='#20130b';x.lineCap='round';x.lineWidth=42;
      x.beginPath();x.moveTo(px,660);
      x.quadraticCurveTo(px+side*26,470,1024+side*54+sway,330);x.stroke();
      x.lineWidth=18;
      for(const[dx,dy]of[[side*118,420],[side*76,318],[-side*36,300]]){
        x.beginPath();x.moveTo(px,500);
        x.quadraticCurveTo(px+dx*.6,dy+70,px+dx,dy);x.stroke();
        const f=.5+.5*Math.sin(T*3+dx);
        x.fillStyle='rgba(255,145,55,'+(.6+.35*f)+')';x.beginPath();
        x.arc(px+dx,dy,6.5,0,7);x.fill()}
      x.lineWidth=16;
      for(const dx of[-72,-24,30,78]){x.beginPath();x.moveTo(px,642);
        x.quadraticCurveTo(px+dx*.6,672,px+dx,690);x.stroke()}}
    x.strokeStyle='#2c1c10';x.lineWidth=26;x.lineCap='round';
    x.beginPath();x.moveTo(916,356);
    x.quadraticCurveTo(1024,292,1132,356);x.stroke();
    /* hanging ember lanterns over the open centre */
    for(const lx of[962,1024,1086]){
      const sway=Math.sin(T*1.8+lx)*7;
      x.strokeStyle='rgba(30,20,12,.9)';x.lineWidth=3;
      x.beginPath();x.moveTo(lx,330);x.lineTo(lx+sway,392);x.stroke();
      const f=.5+.5*Math.sin(T*4+lx);
      const g=x.createRadialGradient(lx+sway,408,3,lx+sway,408,44);
      g.addColorStop(0,'rgba(255,190,90,'+(.75+.2*f)+')');
      g.addColorStop(1,'rgba(255,120,40,0)');
      x.fillStyle=g;x.beginPath();x.arc(lx+sway,408,44,0,7);x.fill();
      x.fillStyle='#3a2818';x.fillRect(lx+sway-11,392,22,32);
      x.fillStyle='#ffd9a0';x.fillRect(lx+sway-6,398,12,20)}
    if(dist(hero.x,hero.y,1024,560)<980)
      label(1024,252,'🌳 دروازهٔ ریشه‌ای جنگل سوخته','#ffd75e',20,true);
  }};}
function shrineRing1180(){
  return{y:1330,x:420,f:()=>{
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      const px=420+Math.cos(a)*168,py=1246+Math.sin(a)*72;
      shadowE(px,py+12,34);x.fillStyle=k%2?'#66513c':'#77634e';
      x.beginPath();x.moveTo(px-24,py+12);x.lineTo(px-14,py-44-(k%3)*12);
      x.lineTo(px+16,py-52-(k%2)*14);x.lineTo(px+26,py+12);
      x.closePath();x.fill()}
    for(const bx of[292,548]){
      shadowE(bx,1308,36);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1288,34,16,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,130,42,.95)';x.beginPath();
      x.ellipse(bx,1264,14,27+8*f,0,0,7);x.fill()}
  }};}
function lanternPost1180(px,py,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,30);
    x.strokeStyle='#33220f';x.lineCap='round';x.lineWidth=10;
    x.beginPath();x.moveTo(px,py+6);x.lineTo(px,py-104);x.stroke();
    x.lineWidth=7;x.beginPath();x.moveTo(px,py-104);
    x.quadraticCurveTo(px+34,py-116,px+48,py-92);x.stroke();
    const sway=Math.sin(T*2+seed)*4,f=.5+.5*Math.sin(T*4.2+seed);
    const g=x.createRadialGradient(px+48+sway,py-72,3,px+48+sway,py-72,52);
    g.addColorStop(0,'rgba(255,190,90,'+(.7+.25*f)+')');
    g.addColorStop(1,'rgba(255,120,40,0)');
    x.fillStyle=g;x.beginPath();x.arc(px+48+sway,py-72,52,0,7);x.fill();
    x.fillStyle='#3a2818';x.fillRect(px+37+sway,py-90,22,34);
    x.fillStyle='#ffd9a0';x.fillRect(px+42+sway,py-84,12,22);
  }};}
function stumpLog1180(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+12,62*s);
    if(seed%2){x.fillStyle='#4c3624';x.beginPath();
      x.ellipse(px,py,34*s,30*s,0,0,7);x.fill();
      x.fillStyle='#c8a878';x.beginPath();x.ellipse(px,py-24*s,34*s,15*s,0,0,7);x.fill();
      x.strokeStyle='#8a6c44';x.lineWidth=3;x.beginPath();
      x.ellipse(px,py-24*s,20*s,8*s,0,0,7);x.stroke();
      x.fillStyle='rgba(255,145,55,.9)';x.beginPath();
      x.arc(px+22*s,py-34*s,4.5*s,0,7);x.fill();
    }else{x.save();x.translate(px,py);x.rotate(Math.sin(seed)*.5);
      x.fillStyle='#4c3624';x.beginPath();x.ellipse(0,0,82*s,25*s,0,0,7);x.fill();
      x.fillStyle='#66482e';x.beginPath();x.ellipse(0,-7*s,76*s,18*s,0,0,7);x.fill();
      x.fillStyle='#c8a878';x.beginPath();x.ellipse(78*s,0,15*s,23*s,0,0,7);x.fill();
      x.restore()}
  }};}
const TREES=[[300,620,1.05],[560,430,.9],[760,700,.8],[1330,560,.95],[420,1420,1.1],
 [700,1560,.85],[1400,1480,1.0],[1660,1240,.9],[260,1080,.8],[1790,700,.75]];
const ROCKS=[[480,880,1],[1520,980,.9],[880,380,.8],[1180,1620,.95],[320,1680,.8],[1720,1620,1.05]];
const VENTS=[[620,1180],[1450,760],[900,1420]];
const TREES1180=[[210,420,1],[470,760,.9],[620,980,.8],[830,560,.85],[1240,760,.9],
 [1420,430,.8],[1880,980,.95],[1760,1320,.9],[240,880,.9],[560,1320,.8],
 [760,1740,.9],[1320,1760,.95],[1880,1760,.9],[180,1760,1],[900,240,.8],
 [1180,240,.85],[300,240,.9],[1740,240,.9],[660,360,.75],[1360,1180,.8],
 [240,1180,.75],[820,1180,.7],[1220,1360,.75],[700,700,.7],[1560,1180,.7]];
const ROCKS1180=[[620,560,.8],[760,1320,.75],[1260,560,.8],[1880,560,.9],
 [220,1460,.8],[900,1760,.7],[1160,1760,.75],[560,1760,.7],[1440,1760,.8],
 [360,980,.7],[1680,880,.7],[760,240,.7]];
const VENTS1180=[[760,860],[1280,860],[560,1080],[1500,1080],[1180,1420]];
const STUMPS1180=[[520,860,1],[1320,980,.9],[760,1500,.85],[1240,1500,.9],
 [300,700,.8],[1740,700,.85],[620,240,.8],[1420,240,.8]];
const LANTERNS1180=[[900,1720],[1150,1560],[900,1380],[1150,1220],
 [900,820],[1150,700],[760,1620],[1300,1520]];
AREAS.z1_1={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
    /* ravine solid except log bridge corridor */
    if(py>946&&py<1154&&Math.abs(px-1024)>52)return true;
    /* root-slope rock solid except climb corridor + plateau */
    if(px>1460&&px<1920&&py>430&&py<880){
      const corridor=px>1592&&px<1768;
      const plateau=py<520&&px>1500&&px<1870;
      if(!corridor&&!plateau)return true;
    }
    for(const t of TREES)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const v of VENTS)if(dist(px,py,v[0],v[1])<56)return true;
    if(dist(px,py,420,1240)<82)return true; /* shrine fire, hero not inside flame */
    for(const t of TREES1180)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS1180)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const v of VENTS1180)if(dist(px,py,v[0],v[1])<44)return true;
    for(const t of STUMPS1180)if(dist(px,py,t[0],t[1])<40*t[2])return true;
    for(const l of LANTERNS1180)if(dist(px,py,l[0],l[1])<20)return true;
    /* camp tents/fire/crates/barrels, east entrance open */
    if(dist(px,py,300,1548)<86||dist(px,py,548,1534)<86||
       dist(px,py,430,1592)<48)return true;
    for(const c of[[238,1632],[282,1652],[618,1628],[196,1568],[656,1560]])
      if(dist(px,py,c[0],c[1])<40)return true;
    /* ruins walls/statue/braziers, arch centre open */
    for(const wx of[1408,1510,1702,1804])
      if(Math.abs(px-wx)<52&&py>1290&&py<1560)return true;
    if(dist(px,py,1606,1450)<46||dist(px,py,1468,1496)<38||
       dist(px,py,1744,1496)<38)return true;
    /* watchtower body + root-gate pillars, centres open */
    if(px>252&&px<472&&py>430&&py<716)return true;
    if(dist(px,py,874,620)<54||dist(px,py,1174,620)<54)return true;
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      if(dist(px,py,420+Math.cos(a)*168,1246+Math.sin(a)*72)<26)return true}
    return false;
  },
  draw(cam,ents){
    groundAsh(cam);richAshDetail1180(cam);ravine(cam);
    ents.push(logBridge(),rootSlope(),shrine(420,1240),
      signPost(880,1640,'جنگل سوخته — از تنهٔ افتاده رد شو'),
      signPost(1520,940,'شیب ریشه‌ای ↗'));
    TREES.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.7)));
    ROCKS.forEach((r,k)=>ents.push(rock(r[0],r[1],r[2],k)));
    VENTS.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.3)));
    /* v1180 dense forest + main landmarks */
    TREES1180.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.31+21)));
    ROCKS1180.forEach((r,k)=>ents.push(rock(r[0],r[1],r[2],k+9)));
    VENTS1180.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.7+5)));
    STUMPS1180.forEach((t,k)=>ents.push(stumpLog1180(t[0],t[1],t[2],k)));
    LANTERNS1180.forEach((l,k)=>ents.push(lanternPost1180(l[0],l[1],k*1.9)));
    ents.push(ashCamp1180(),ashRuins1180(),ashWatchtower1180(),
      rootGate1180(),shrineRing1180());
  }
};
/* v1162 region1 area2 Thorn Grove separate: thorn hedge walls with
   real gaps, poison pools, thorn-arch squeeze, vine-ramp climb. */
function groundThorn(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.fillStyle='#2e3320';x.fillRect(vx,vy,cam.viewW,cam.viewH);
  const s=160;
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+9,gy/s);
    x.fillStyle=h<.4?'rgba(62,74,38,.55)':h<.75?'rgba(44,52,30,.6)':'rgba(84,92,52,.4)';
    x.beginPath();x.ellipse(gx+h*80,gy+hash(gy,gx+3)*80,112+h*60,68+h*36,h*3,0,7);x.fill();
    if(h>.8){x.fillStyle='rgba(196,120,150,.5)';
      for(let k=0;k<5;k++){x.beginPath();
        x.arc(gx+20+k*22,gy+34+hash(k,gx)*40,5,0,7);x.fill()}}
   }
  for(let py=1760;py>330;py-=62){
    const px=1024+Math.sin(py*.005)*70;
    if(px<vx-90||px>vx+cam.viewW+90||py<vy-90||py>vy+cam.viewH+90)continue;
    shadowE(px,py+14,48);
    x.fillStyle='#7d7460';x.beginPath();x.ellipse(px,py,50,27,hash(px,py)*.5,0,7);x.fill();
    x.fillStyle='#9a9078';x.beginPath();x.ellipse(px-7,py-6,34,16,.2,0,7);x.fill();
  }
}
const HEDGES=[[180,760,860,830],[1180,760,1870,830],[180,1240,760,1310],[1260,1240,1870,1310]];
function hedge(h){
  return{y:h[3],x:(h[0]+h[2])/2,f:()=>{
    shadowE((h[0]+h[2])/2,h[3]+16,(h[2]-h[0])/2);
    for(let px=h[0]+30;px<h[2];px+=58){
      const sway=Math.sin(T*1.4+px*.02)*3;
      x.strokeStyle='#26331c';x.lineCap='round';x.lineWidth=15;
      x.beginPath();x.moveTo(px,h[3]);x.quadraticCurveTo(px+sway,h[1]+30,px+sway*1.6,h[1]-26);x.stroke();
      x.lineWidth=8;
      x.beginPath();x.moveTo(px,h[1]+44);x.lineTo(px-38,h[1]-8);x.stroke();
      x.beginPath();x.moveTo(px,h[1]+30);x.lineTo(px+40,h[1]-20);x.stroke();
      x.fillStyle='#d8d2b8';
      for(let k=0;k<4;k++){const ty=h[1]-14+k*24;
        x.beginPath();x.moveTo(px+sway,ty);x.lineTo(px+sway+17,ty+8);x.lineTo(px+sway,ty+15);x.closePath();x.fill();
        x.beginPath();x.moveTo(px+sway,ty+8);x.lineTo(px+sway-17,ty+15);x.lineTo(px+sway,ty+22);x.closePath();x.fill()}
      if(hash(px,h[1])>.62){x.fillStyle='#c46a92';x.beginPath();
        x.arc(px+sway,h[1]-30,9,0,7);x.fill();
        x.fillStyle='#e8b7cc';x.beginPath();x.arc(px+sway,h[1]-30,4,0,7);x.fill()}
    }
  }};
}
function poisonPool(px,py,rx,seed){
  return{y:py+rx*.4,x:px,f:()=>{
    shadowE(px,py+rx*.42,rx);
    x.fillStyle='#3d4a24';x.beginPath();x.ellipse(px,py,rx+18,rx*.52+12,0,0,7);x.fill();
    const g=x.createRadialGradient(px-rx*.3,py-10,8,px,py,rx);
    g.addColorStop(0,'#8fae4a');g.addColorStop(.7,'#5d7a30');g.addColorStop(1,'#3c5422');
    x.fillStyle=g;x.beginPath();x.ellipse(px,py,rx,rx*.48,0,0,7);x.fill();
    x.fillStyle='rgba(220,240,170,.75)';
    for(let k=0;k<6;k++){const bx=px+Math.sin(seed+k*2.4)*rx*.62;
      const rise=((T*26+k*31+seed*17)%44);
      x.beginPath();x.arc(bx,py+18-rise*.7,4+rise*.09,0,7);x.fill()}
    if(dist(hero.x,hero.y,px,py)<980)label(px,py-rx*.62,'☠️ حوض سم خار','#b7d977',18,true);
  }};
}
function thornArch(){
  const inside=Math.abs(hero.x-1024)<130&&hero.y>700&&hero.y<900;
  return{y:900,x:1024,f:()=>{
    shadowE(1024,892,150);
    x.strokeStyle='#26331c';x.lineCap='round';
    for(const side of[-1,1]){
      x.lineWidth=26;x.beginPath();
      x.moveTo(1024+side*132,892);
      x.quadraticCurveTo(1024+side*150,700,1024+side*40,612);x.stroke();
      x.lineWidth=13;x.beginPath();
      x.moveTo(1024+side*120,760);x.quadraticCurveTo(1024+side*196,690,1024+side*170,600);x.stroke();
    }
    x.lineWidth=20;x.beginPath();
    x.moveTo(944,628);x.quadraticCurveTo(1024,566,1104,628);x.stroke();
    x.fillStyle='#d8d2b8';
    for(let k=0;k<12;k++){const a=k/11*Math.PI;
      const px=1024+Math.cos(a)*-128,py=760-Math.sin(a)*150;
      x.beginPath();x.moveTo(px,py);x.lineTo(px+15,py+9);x.lineTo(px,py+18);x.closePath();x.fill()}
    x.fillStyle='#c46a92';
    for(let k=0;k<7;k++){const a=k/6*Math.PI;
      x.beginPath();x.arc(1024-Math.cos(a)*128,748-Math.sin(a)*148,9,0,7);x.fill()}
    if(inside)label(1024,540,'🌹 طاق خار — آرام رد شو','#ffd75e',19,true);
  }};
}
function vineRamp(){
  const climbing=hero.x>250&&hero.x<470&&hero.y>430&&hero.y<900;
  return{y:900,x:360,f:()=>{
    shadowE(360,892,190);
    x.fillStyle='#4a5232';x.beginPath();
    x.moveTo(170,900);x.lineTo(240,500);x.lineTo(360,430);
    x.lineTo(500,480);x.lineTo(550,900);x.closePath();x.fill();
    x.fillStyle='#5d683e';x.beginPath();x.ellipse(365,482,158,46,0,0,7);x.fill();
    x.strokeStyle='#33401f';x.lineCap='round';
    for(let k=0;k<6;k++){
      const ry=540+k*60,off=Math.sin(k*1.9)*30;
      x.lineWidth=15-k;
      x.beginPath();x.moveTo(286+off,ry+24);
      x.quadraticCurveTo(360+off,ry-16,434-off,ry+20);x.stroke();
      x.fillStyle='#7d9a4a';
      for(let j=0;j<4;j++){x.beginPath();
        x.ellipse(306+j*38+off,ry+2,13,7,j*.7,0,7);x.fill()}
    }
    if(climbing){
      x.fillStyle='rgba(190,210,150,.6)';
      for(let k=0;k<5;k++){const dy=((T*76+k*37)%84);
        x.beginPath();x.ellipse(hero.x+Math.sin(k*7+T*4)*24,hero.y+20+dy*.35,6,3.4,0,0,7);x.fill()}
      label(360,392,'🧗 شیب تاک','#ffd75e',19,true);
    }
  }};
}

/* v1181 Thorn Grove main environment: Eron saw simple ground in
   danger areas. Dense thorn forest, camp, ruins, rose shrine,
   lookout, extra poison pools, branch paths, lanterns, spores.
   Every landmark/prop separate depth entity, foundation/contact/
   exact footprint, arch/hedge gaps and climb centre stay open. */
function thornPathStones1181(cam,pts){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  for(let i=0;i<pts.length-1;i++){
    const [ax,ay]=pts[i],[bx,by]=pts[i+1],d=Math.hypot(bx-ax,by-ay),
      n=Math.max(2,Math.floor(d/56));
    for(let k=0;k<=n;k++){const q=k/n,px=ax+(bx-ax)*q+Math.sin(q*8+i)*9,
      py=ay+(by-ay)*q;
      if(px<vx-80||px>vx+cam.viewW+80||py<vy-80||py>vy+cam.viewH+80)continue;
      shadowE(px,py+12,42);
      x.fillStyle=k%2?'#6d7057':'#7d8062';x.beginPath();
      x.ellipse(px,py,44,24,hash(px,py)*.7-.35,0,7);x.fill();
      x.fillStyle='rgba(214,220,170,.42)';x.beginPath();
      x.ellipse(px-7,py-6,27,13,.2,0,7);x.fill();
      x.fillStyle='rgba(196,106,146,.75)';x.beginPath();
      x.arc(px+18,py-10,3.2,0,7);x.fill();}}
}
function richThornDetail1181(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  thornPathStones1181(cam,[[1024,1660],[1320,1600],[1620,1600]]);
  thornPathStones1181(cam,[[1024,1600],[760,1540],[520,1480],[430,1460]]);
  thornPathStones1181(cam,[[1024,1080],[760,1060],[520,1040],[420,1040]]);
  thornPathStones1181(cam,[[1024,620],[1280,580],[1500,560],[1620,560]]);
  thornPathStones1181(cam,[[900,620],[700,620]]);
  thornPathStones1181(cam,[[1024,900],[1024,1080]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+47,gy/s+11),px=gx+22+h*70,py=gy+24+hash(gy,gx+9)*68;
    if((py>742&&py<848&&(px<880||px>1160))||
       (py>1222&&py<1328&&(px<780||px>1240)))continue;
    if(h<.28){x.strokeStyle='rgba(42,58,28,.95)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(px+k*6,py);
        x.quadraticCurveTo(px+k*10,py-20-Math.abs(k)*2,px+k*15,py-34+Math.abs(k)*5);x.stroke()}
      x.fillStyle='#c46a92';x.beginPath();x.arc(px+10,py-27,4.5,0,7);x.fill();
    }else if(h<.48){for(let k=0;k<7;k++){const fx=px-30+k*11,
        fy=py+((k*13)%17)-8;
        x.fillStyle=k%3?'#d98cae':'#e8d98a';x.beginPath();x.arc(fx,fy,4.6,0,7);x.fill();
        x.fillStyle='#fff2c8';x.beginPath();x.arc(fx,fy,1.7,0,7);x.fill()}
    }else if(h<.66){x.fillStyle='rgba(174,190,132,.24)';x.beginPath();
      x.ellipse(px,py,46,18,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){x.fillStyle=k%2?'#5d6248':'#767a5c';
        x.beginPath();x.ellipse(px-25+k*13,py+((k*17)%13)-6,8,5,k,0,7);x.fill()}
    }else if(h<.83){x.strokeStyle='#2c3a1e';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px-44,py+8);
      x.quadraticCurveTo(px,py-16,px+46,py+6);x.stroke();
      x.fillStyle='#d8d2b8';
      for(const dx of[-26,0,26]){x.beginPath();x.moveTo(px+dx,py-8);
        x.lineTo(px+dx+12,py-1);x.lineTo(px+dx,py+5);x.closePath();x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#d8cfae';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#7d9a4a':'#a86a92';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(220,240,170,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<52;k++){
    const px=vx+((hash(k,17)*cam.viewW+T*(15+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,23)*cam.viewH+T*(9+k%4*3))%(cam.viewH+60))-30;
    x.fillStyle=k%5===0?'rgba(255,190,215,.85)':
      k%3?'rgba(220,240,170,.55)':'rgba(190,230,140,.9)';
    x.beginPath();x.arc(px,py,k%5===0?3:2.3,0,7);x.fill();}
}
function thornTree1181(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+9,58*s);
    const sway=Math.sin(T*1.15+seed)*2.4;
    x.strokeStyle='#2b331d';x.lineCap='round';x.lineWidth=25*s;
    x.beginPath();x.moveTo(px,py+7);
    x.quadraticCurveTo(px+sway*.4,py-92*s,px+sway,py-172*s);x.stroke();
    x.lineWidth=12*s;
    for(const[dx,dy]of[[-82,-214],[74,-230],[-46,-272],[50,-286],[2,-310]]){
      x.beginPath();x.moveTo(px+sway*.7,py-142*s);
      x.quadraticCurveTo(px+dx*.58*s+sway,py+dy*.72*s,px+dx*s+sway,py+dy*s);x.stroke();
      x.fillStyle='#d8d2b8';
      for(const q of[.45,.72,.94]){const tx=px+dx*q*s+sway,ty=py+dy*q*s;
        x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+15*s,ty+8*s);
        x.lineTo(tx,ty+15*s);x.closePath();x.fill()}
      x.fillStyle='#c46a92';x.beginPath();
      x.arc(px+dx*s+sway,py+dy*s,8*s,0,7);x.fill();
      x.fillStyle='#e8b7cc';x.beginPath();
      x.arc(px+dx*s+sway,py+dy*s,3.6*s,0,7);x.fill();}
    x.strokeStyle='rgba(70,92,44,.9)';x.lineWidth=5*s;
    for(const dx of[-58,-18,28,64]){x.beginPath();
      x.moveTo(px+dx*s*.7+sway,py-188*s);
      x.quadraticCurveTo(px+dx*s+Math.sin(T*1.6+seed+dx)*5,py-118*s,
        px+dx*s*.82,py-64*s);x.stroke();
      x.fillStyle='#7d9a4a';x.beginPath();
      x.ellipse(px+dx*s*.82,py-60*s,10*s,6*s,dx*.02,0,7);x.fill()}
    x.lineWidth=10*s;x.strokeStyle='#26331c';
    for(const dx of[-48,-16,18,50]){x.beginPath();x.moveTo(px,py-5);
      x.quadraticCurveTo(px+dx*s*.6,py+9,px+dx*s,py+17);x.stroke()}
    x.fillStyle='#5d6248';
    for(const dx of[-60,56]){x.beginPath();
      x.ellipse(px+dx*s,py+15,17*s,10*s,.3,0,7);x.fill()}
  }};}
function thornCamp1181(){
  return{y:1640,x:1620,f:()=>{
    shadowE(1620,1638,252);
    x.fillStyle='rgba(74,88,48,.5)';x.beginPath();
    x.ellipse(1620,1606,254,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[1490,1562,1],[1750,1550,-1]]){
      shadowE(tx,ty+54,104);
      x.fillStyle='#46542e';x.beginPath();
      x.moveTo(tx-104,ty+54);x.lineTo(tx,ty-118);x.lineTo(tx+104,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#5d6e3c';x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx+104,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#16200f';x.beginPath();
      x.moveTo(tx-34*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+34*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#2c3a1e';x.lineWidth=6;x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#c46a92';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+44*flip,ty-140+wave,tx+62*flip,ty-124+wave);
      x.quadraticCurveTo(tx+30*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(1620,1624,70);
    x.fillStyle='#2e3a20';x.beginPath();x.ellipse(1620,1616,58,24,0,0,7);x.fill();
    x.strokeStyle='#33401f';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(1620+Math.cos(a)*34,1618+Math.sin(a)*12);
      x.lineTo(1620-Math.cos(a)*30,1612-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(1620,1592,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(1620,1602,11,24+7*f,0,0,7);x.fill();
    for(let k=0;k<6;k++){const rise=((T*54+k*29)%90);
      x.fillStyle=k%2?'rgba(255,190,215,.9)':'rgba(220,240,170,.9)';
      x.beginPath();x.arc(1620+Math.sin(k*7+T*2)*18,1572-rise,2.8,0,7);x.fill()}
    x.strokeStyle='#3d4a28';x.lineWidth=17;
    x.beginPath();x.moveTo(1512,1668);x.lineTo(1712,1678);x.stroke();
    for(const[cx,cy]of[[1408,1652],[1452,1672],[1838,1648]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[1378,1588],[1868,1580]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#33401f';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,1620,1600)<980)
      label(1620,1388,'⛺ اردوگاه خارپیمایان','#ffd75e',20,true);
  }};}
function thornRuins1181(){
  return{y:640,x:1620,f:()=>{
    shadowE(1620,638,268);
    x.fillStyle='rgba(84,96,58,.48)';x.beginPath();
    x.ellipse(1620,606,270,84,0,0,7);x.fill();
    for(const[wx,wh]of[[1428,176],[1530,238],[1712,220],[1814,156]]){
      shadowE(wx,608,58);x.fillStyle='#5d6248';x.beginPath();
      x.moveTo(wx-48,608);x.lineTo(wx-40,608-wh);x.lineTo(wx+6,588-wh);
      x.lineTo(wx+44,608-wh+34);x.lineTo(wx+50,608);x.closePath();x.fill();
      x.fillStyle='rgba(220,240,170,.2)';x.beginPath();
      x.moveTo(wx-40,608-wh);x.lineTo(wx+6,588-wh);x.lineTo(wx+16,510);
      x.lineTo(wx-24,522);x.closePath();x.fill();
      x.strokeStyle='rgba(34,44,24,.65)';x.lineWidth=4;
      for(let ry=556;ry>608-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}
      x.strokeStyle='#33401f';x.lineWidth=6;x.beginPath();
      x.moveTo(wx-38,608);x.quadraticCurveTo(wx+8,500,wx+38,608-wh+20);x.stroke();
      x.fillStyle='#c46a92';x.beginPath();x.arc(wx+18,520,7,0,7);x.fill();}
    x.strokeStyle='#5d6248';x.lineCap='round';x.lineWidth=32;
    x.beginPath();x.moveTo(1530,382);x.quadraticCurveTo(1620,314,1712,396);x.stroke();
    x.strokeStyle='#33401f';x.lineWidth=9;
    x.beginPath();x.moveTo(1548,376);x.quadraticCurveTo(1620,330,1694,386);x.stroke();
    for(const[cx,cy,rot]of[[1472,668,.4],[1768,678,-.3],[1620,716,.1]]){
      shadowE(cx,cy+18,74);x.save();x.translate(cx,cy);x.rotate(rot);
      x.fillStyle='#6d7057';x.fillRect(-74,-23,148,46);
      x.fillStyle='#858a6a';x.fillRect(-74,-23,148,15);
      x.strokeStyle='rgba(34,44,24,.6)';x.lineWidth=4;
      for(let k=-50;k<68;k+=30){x.beginPath();x.moveTo(k,-23);x.lineTo(k,23);x.stroke()}
      x.restore()}
    shadowE(1620,548,52);x.fillStyle='#46542e';x.beginPath();
    x.moveTo(1586,548);x.lineTo(1596,438);x.lineTo(1620,408);
    x.lineTo(1646,438);x.lineTo(1654,548);x.closePath();x.fill();
    x.fillStyle='rgba(190,230,140,.95)';x.beginPath();
    x.arc(1620,456,7+Math.sin(T*3)*1.6,0,7);x.fill();
    for(const bx of[1488,1752]){
      shadowE(bx,578,38);x.fillStyle='#2e3a20';x.beginPath();
      x.ellipse(bx,556,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.4+bx);
      x.fillStyle='rgba(150,210,90,.95)';x.beginPath();
      x.ellipse(bx,532,15,28+8*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,560)<980)
      label(1620,282,'🏛️ ویرانهٔ باغ خار','#ffd75e',20,true);
  }};}
function roseShrine1181(){
  return{y:1540,x:430,f:()=>{
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      const px=430+Math.cos(a)*168,py=1460+Math.sin(a)*72;
      shadowE(px,py+12,34);x.fillStyle=k%2?'#5d6248':'#6d7057';
      x.beginPath();x.moveTo(px-24,py+12);x.lineTo(px-14,py-44-(k%3)*12);
      x.lineTo(px+16,py-52-(k%2)*14);x.lineTo(px+26,py+12);
      x.closePath();x.fill();
      x.fillStyle='#c46a92';x.beginPath();x.arc(px,py-50-(k%2)*10,6,0,7);x.fill()}
    shadowE(430,1472,76);
    x.fillStyle='#46542e';x.beginPath();x.ellipse(430,1462,82,28,0,0,7);x.fill();
    for(const[dx,h]of[[-52,104],[52,92],[0,136]]){
      x.strokeStyle='#26331c';x.lineCap='round';x.lineWidth=17;
      x.beginPath();x.moveTo(430+dx,1464);
      x.quadraticCurveTo(430+dx*.7,1464-h*.6,430+dx*.35,1464-h);x.stroke();
      x.fillStyle='#c46a92';x.beginPath();
      x.arc(430+dx*.35,1464-h,10,0,7);x.fill();}
    const f=.5+.5*Math.sin(T*2.4);
    x.fillStyle='rgba(190,230,140,.95)';x.beginPath();
    x.ellipse(430,1408,13,22+5*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,240,200,.98)';x.beginPath();
    x.ellipse(430,1414,6,12,0,0,7);x.fill();
    for(const bx of[302,558]){
      shadowE(bx,1518,36);x.fillStyle='#2e3a20';x.beginPath();
      x.ellipse(bx,1498,34,16,0,0,7);x.fill();
      const ff=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(150,210,90,.95)';x.beginPath();
      x.ellipse(bx,1474,14,27+8*ff,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,430,1460)<980)
      label(430,1288,'🌹 زیارتگاه رز خار','#ffd75e',20,true);
  }};}
function thornLookout1181(){
  return{y:520,x:365,f:()=>{
    shadowE(365,516,104);
    x.fillStyle='#5d4a2e';x.beginPath();
    x.moveTo(282,516);x.lineTo(306,356);x.lineTo(365,322);
    x.lineTo(428,356);x.lineTo(448,516);x.closePath();x.fill();
    x.fillStyle='#6e5a38';x.beginPath();
    x.moveTo(306,356);x.lineTo(365,322);x.lineTo(390,516);x.lineTo(326,516);
    x.closePath();x.fill();
    x.fillStyle='#16200f';x.fillRect(338,392,54,72);
    x.fillStyle='rgba(255,220,150,.92)';x.fillRect(348,406,34,42);
    x.strokeStyle='#33401f';x.lineCap='round';x.lineWidth=10;
    x.beginPath();x.moveTo(282,366);x.quadraticCurveTo(365,300,448,366);x.stroke();
    for(let k=0;k<7;k++){const px=300+k*22;
      x.fillStyle=k%2?'#c46a92':'#7d9a4a';x.beginPath();
      x.arc(px,344-Math.sin(k/6*Math.PI)*24,7,0,7);x.fill()}
    if(dist(hero.x,hero.y,365,480)<980)
      label(365,282,'🛖 کلبهٔ دیده‌بانی تاک','#ffd75e',19,true);
  }};}
function thornLantern1181(px,py,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,30);
    x.strokeStyle='#2c3a1e';x.lineCap='round';x.lineWidth=10;
    x.beginPath();x.moveTo(px,py+6);x.lineTo(px,py-104);x.stroke();
    x.lineWidth=7;x.beginPath();x.moveTo(px,py-104);
    x.quadraticCurveTo(px+34,py-116,px+48,py-92);x.stroke();
    const sway=Math.sin(T*2+seed)*4,f=.5+.5*Math.sin(T*4.2+seed);
    const g=x.createRadialGradient(px+48+sway,py-72,3,px+48+sway,py-72,52);
    g.addColorStop(0,'rgba(190,230,140,'+(.68+.25*f)+')');
    g.addColorStop(1,'rgba(120,190,80,0)');
    x.fillStyle=g;x.beginPath();x.arc(px+48+sway,py-72,52,0,7);x.fill();
    x.fillStyle='#33401f';x.fillRect(px+37+sway,py-90,22,34);
    x.fillStyle='#e8f5c8';x.fillRect(px+42+sway,py-84,12,22);
    x.fillStyle='#c46a92';x.beginPath();x.arc(px,py-112,6,0,7);x.fill();
  }};}
const TREES1181=[[220,420,1],[620,360,.9],[1320,360,.9],[1880,420,.95],
 [240,980,.9],[620,1180,.8],[820,1180,.75],[1220,1180,.8],[1880,980,.9],
 [180,1460,.95],[620,1740,.9],[820,1740,.85],[1220,1740,.9],[1880,1760,.95],
 [760,560,.8],[1280,700,.75],[760,900,.7],[1280,900,.7],[420,700,.75],
 [1680,700,.8],[300,1180,.75],[1740,1180,.8],[560,1460,.7],[1120,1460,.7],
 [900,240,.8],[1160,240,.85]];
const ROCKS1181=[[620,700,.8],[1420,700,.85],[240,700,.75],[1880,700,.8],
 [760,1460,.75],[1280,1460,.7],[360,1740,.8],[1760,1740,.75],
 [700,240,.7],[1360,240,.75],[560,980,.7],[1560,1180,.7]];
const LANTERNS1181=[[900,1720],[1150,1560],[900,1380],[1150,1180],
 [900,900],[1150,700],[760,1600],[1320,1600],[760,1060],[1320,580]];
const POOLS1181=[[420,1040,82],[1320,1480,78],[700,620,76]];
const T2=[[1720,1020,.9],[620,1020,.85],[820,470,.8]];
const P2=[[700,1480,120],[1420,1040,105]];
AREAS.z1_2={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
    for(const h of HEDGES)if(px>h[0]&&px<h[2]&&py>h[1]-6&&py<h[3])return true;
    /* arch pillars solid, centre squeeze open */
    if(dist(px,py,892,850)<44||dist(px,py,1156,850)<44)return true;
    for(const p of P2)
      if(((px-p[0])/p[2])**2+((py-p[1])/(p[2]*.48))**2<1)return true;
    if(px>170&&px<550&&py>430&&py<900){
      const corridor=px>272&&px<452,top=py<530&&px>220&&px<520;
      if(!corridor&&!top)return true;
    }
    for(const t of T2)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const t of TREES1181)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS1181)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const l of LANTERNS1181)if(dist(px,py,l[0],l[1])<20)return true;
    for(const p of POOLS1181)
      if(((px-p[0])/p[2])**2+((py-p[1])/(p[2]*.48))**2<1)return true;
    if(dist(px,py,1490,1550)<86||dist(px,py,1750,1538)<86||
       dist(px,py,1620,1612)<48)return true;
    for(const c of[[1408,1652],[1452,1672],[1838,1648],[1378,1588],[1868,1580]])
      if(dist(px,py,c[0],c[1])<40)return true;
    for(const wx of[1428,1530,1712,1814])
      if(Math.abs(px-wx)<52&&py>360&&py<620)return true;
    if(dist(px,py,1620,510)<46||dist(px,py,1488,556)<38||
       dist(px,py,1752,556)<38)return true;
    if(dist(px,py,430,1452)<78)return true;
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      if(dist(px,py,430+Math.cos(a)*168,1460+Math.sin(a)*72)<26)return true}
    if(px>282&&px<448&&py>356&&py<516)return true;
    return false;
  },
  draw(cam,ents){
    groundThorn(cam);richThornDetail1181(cam);
    HEDGES.forEach(h=>ents.push(hedge(h)));
    ents.push(thornArch(),vineRamp(),
      signPost(900,1640,'بیشه خارزار — از طاق خار رد شو'),
      signPost(560,940,'شیب تاک ↖'));
    P2.forEach((p,k)=>ents.push(poisonPool(p[0],p[1],p[2],k*2.1)));
    POOLS1181.forEach((p,k)=>ents.push(poisonPool(p[0],p[1],p[2],k*2.7+5)));
    T2.forEach((t,k)=>ents.push(thornTree1181(t[0],t[1],t[2],k*1.3+4)));
    TREES1181.forEach((t,k)=>ents.push(thornTree1181(t[0],t[1],t[2],k*1.37+31)));
    ROCKS1181.forEach((r,k)=>ents.push(rock(r[0],r[1],r[2],k+19)));
    LANTERNS1181.forEach((l,k)=>ents.push(thornLantern1181(l[0],l[1],k*1.9)));
    ents.push(thornCamp1181(),thornRuins1181(),roseShrine1181(),
      thornLookout1181(),
      signPost(1320,1660,'اردوگاه خارپیمایان ←'),
      signPost(1320,680,'ویرانهٔ باغ خار ←'),
      signPost(700,1400,'زیارتگاه رز خار ↙'));
  }
};

/* v1163 region1 area3 Ash Hills: terraced massif, switchback climb
   beside handhold rocks; area4 Vardash River + Southern Plains:
   stepping stones + bobbing boat; area5 Rootbound Ruins boss area:
   root gate, ruined walls, broken-tower climb, boss arena. */
function distSeg(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy)));
  return dist(px,py,a[0]+dx*t,a[1]+dy*t)}
function groundGen(cam,base,c1,c2,pathSkip){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.fillStyle=base;x.fillRect(vx,vy,cam.viewW,cam.viewH);
  const s=(typeof perfScale!=='undefined'&&perfScale<.5)?320:165; /* v1205 live FPS8-13: ground patches coarser still when struggling */
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+31,gy/s);
    x.fillStyle=h<.5?c1:c2;
    x.beginPath();x.ellipse(gx+h*84,gy+hash(gy,gx+7)*84,116+h*62,70+h*38,h*3,0,7);x.fill();
   }
  for(let py=1760;py>330;py-=62){
    const px=1024+Math.sin(py*.0045)*54;
    if(pathSkip&&pathSkip(px,py))continue;
    if(px<vx-90||px>vx+cam.viewW+90||py<vy-90||py>vy+cam.viewH+90)continue;
    shadowE(px,py+14,48);
    x.fillStyle='#857257';x.beginPath();x.ellipse(px,py,50,27,hash(px,py)*.5,0,7);x.fill();
    x.fillStyle='#a38a68';x.beginPath();x.ellipse(px-7,py-6,34,16,.2,0,7);x.fill();
  }
}
const CLIMB3=[[1024,950],[812,792],[1026,646],[836,504],[1024,392]];
function onClimb3(px,py){for(let k=0;k<CLIMB3.length-1;k++)
  if(distSeg(px,py,CLIMB3[k],CLIMB3[k+1])<72)return true;return false}
function ashMassif(){
  const climbing=onClimb3(hero.x,hero.y)&&hero.y<960;
  return{y:960,x:1024,f:()=>{
    shadowE(1024,952,560);
    const tiers=[[470,960,1580,960,1460,700,590,700,'#4c3a2c'],
                 [590,720,1460,720,1360,540,690,540,'#5d4836'],
                 [690,560,1360,560,1270,420,780,420,'#6e5840']];
    for(const t of tiers){x.fillStyle=t[8];x.beginPath();
      x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
      x.closePath();x.fill();
      x.fillStyle='rgba(255,190,130,.16)';x.beginPath();
      x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-40,t[5]+34);x.lineTo(t[6]+40,t[7]+34);
      x.closePath();x.fill()}
    x.fillStyle='#7d684c';x.beginPath();x.ellipse(1024,428,270,58,0,0,7);x.fill();
    /* switchback climb path carved beside handhold rocks */
    x.strokeStyle='#977c58';x.lineCap='round';x.lineWidth=64;
    x.beginPath();x.moveTo(CLIMB3[0][0],CLIMB3[0][1]);
    for(const p of CLIMB3.slice(1))x.lineTo(p[0],p[1]);x.stroke();
    x.strokeStyle='rgba(60,44,30,.5)';x.lineWidth=4;x.setLineDash([16,20]);
    x.beginPath();x.moveTo(CLIMB3[0][0],CLIMB3[0][1]);
    for(const p of CLIMB3.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
    for(let k=0;k<14;k++){const t=k/13,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
      const px=CLIMB3[seg][0]+(CLIMB3[seg+1][0]-CLIMB3[seg][0])*u+(k%2?64:-64);
      const py=CLIMB3[seg][1]+(CLIMB3[seg+1][1]-CLIMB3[seg][1])*u;
      x.fillStyle='#5c4c3e';x.beginPath();
      x.moveTo(px-30,py+14);x.lineTo(px-12,py-30);x.lineTo(px+18,py-38);x.lineTo(px+32,py+14);
      x.closePath();x.fill();
      x.strokeStyle='#8a6c44';x.lineWidth=7;x.beginPath();
      x.moveTo(px,py-24);x.lineTo(px+(k%2?-30:30),py-16);x.stroke() /* peg handhold */}
    /* lookout flag + cairn on summit */
    x.strokeStyle='#3a2818';x.lineWidth=9;x.beginPath();
    x.moveTo(1150,430);x.lineTo(1150,300);x.stroke();
    const wav=Math.sin(T*4)*7;
    x.fillStyle='#c0392b';x.beginPath();x.moveTo(1150,302);
    x.quadraticCurveTo(1206,292+wav,1246,308+wav);x.lineTo(1150,336);x.closePath();x.fill();
    if(climbing){
      x.fillStyle='rgba(215,195,160,.65)';
      for(let k=0;k<6;k++){const dy=((T*84+k*39)%92);
        x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,6.5,3.6,0,0,7);x.fill()}
      label(1024,300,'🧗 بالا رفتن از تپه خاکستر','#ffd75e',19,true);
    }
  }};
}

/* v1182 Ash Hills main environment: Eron saw simple ground in
   danger areas. Terraced climb kept, plus camp, ruins, shrine,
   summit watch tower, dense burnt trees/rocks/vents/lanterns,
   branch paths and ash particles. Every landmark/prop separate
   depth entity, foundation/contact/exact footprint; climb
   switchbacks, summit and main south path stay open. */
function richAshHillsDetail1182(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1660],[760,1620],[560,1606]]);
  ashPathStones(cam,[[1024,1600],[1280,1620],[1480,1640]]);
  ashPathStones(cam,[[1024,1240],[760,1200],[540,1160]]);
  ashPathStones(cam,[[1024,1180],[1280,1200],[1480,1240]]);
  ashPathStones(cam,[[360,1120],[320,900],[300,720]]);
  ashPathStones(cam,[[1680,1240],[1740,1000],[1760,760]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+53,gy/s+19),px=gx+22+h*70,py=gy+24+hash(gy,gx+13)*68;
    if(px>470&&px<1580&&py>392&&py<960)continue; /* massif body */
    if(h<.28){x.strokeStyle='rgba(42,30,20,.95)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(px+k*6,py);
        x.quadraticCurveTo(px+k*10,py-20-Math.abs(k)*2,px+k*15,py-34+Math.abs(k)*5);x.stroke()}
      x.fillStyle='rgba(255,150,70,.8)';x.beginPath();x.arc(px+10,py-27,3,0,7);x.fill();
    }else if(h<.48){x.fillStyle='rgba(196,174,142,.30)';x.beginPath();
      x.ellipse(px,py,48,18,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#6e5a46':'#857157';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
    }else if(h<.66){const f=.55+.45*Math.sin(T*2.2+gx*.01+gy*.02);
      x.strokeStyle='rgba(255,'+(105+Math.floor(60*f))+',38,'+(.45+.4*f)+')';
      x.lineWidth=3.6;x.beginPath();x.moveTo(px-36,py);x.lineTo(px-10,py-9);
      x.lineTo(px+10,py+6);x.lineTo(px+38,py-7);x.stroke();
      x.strokeStyle='rgba(30,20,12,.85)';x.lineWidth=1.8;
      x.beginPath();x.moveTo(px-10,py-9);x.lineTo(px-20,py+13);x.stroke();
    }else if(h<.83){x.strokeStyle='#2c1c10';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px-44,py+8);
      x.quadraticCurveTo(px,py-15,px+46,py+6);x.stroke();
      x.fillStyle='#d8c8a8';
      for(const dx of[-24,2,26]){x.beginPath();x.ellipse(px+dx,py-6,9,5,dx*.03,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#cbb490';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#a34a28':'#c96a34';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(255,210,140,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<52;k++){
    const px=vx+((hash(k,29)*cam.viewW+T*(17+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,37)*cam.viewH+T*(10+k%4*3))%(cam.viewH+60))-30;
    x.fillStyle=k%4?'rgba(225,205,175,.5)':'rgba(255,160,80,.85)';
    x.beginPath();x.arc(px,py,k%4?2.2:2.9,0,7);x.fill();}
}
function ashCamp1182(){
  return{y:1640,x:430,f:()=>{
    shadowE(430,1638,252);
    x.fillStyle='rgba(96,74,52,.5)';x.beginPath();
    x.ellipse(430,1606,254,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[310,1562,1],[550,1550,-1]]){
      shadowE(tx,ty+54,104);
      x.fillStyle='#5d4630';x.beginPath();
      x.moveTo(tx-104,ty+54);x.lineTo(tx,ty-118);x.lineTo(tx+104,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#77603e';x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx+104,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#1c120a';x.beginPath();
      x.moveTo(tx-34*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+34*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=6;x.beginPath();
      x.moveTo(tx,ty-118);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#c0392b';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+44*flip,ty-140+wave,tx+62*flip,ty-124+wave);
      x.quadraticCurveTo(tx+30*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(430,1624,70);
    x.fillStyle='#33241a';x.beginPath();x.ellipse(430,1616,58,24,0,0,7);x.fill();
    x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*34,1618+Math.sin(a)*12);
      x.lineTo(430-Math.cos(a)*30,1612-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1592,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1602,11,24+7*f,0,0,7);x.fill();
    for(let k=0;k<6;k++){const rise=((T*54+k*29)%90);
      x.fillStyle='rgba(255,180,90,.9)';
      x.beginPath();x.arc(430+Math.sin(k*7+T*2)*18,1572-rise,2.8,0,7);x.fill()}
    x.strokeStyle='#4c3624';x.lineWidth=17;
    x.beginPath();x.moveTo(322,1668);x.lineTo(522,1678);x.stroke();
    for(const[cx,cy]of[[218,1652],[262,1672],[648,1648]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[188,1588],[678,1580]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,1600)<980)
      label(430,1388,'⛺ اردوگاه کوه‌پیمایان خاکستر','#ffd75e',20,true);
  }};}
function ashRuins1182(){
  return{y:1680,x:1620,f:()=>{
    shadowE(1620,1678,268);
    x.fillStyle='rgba(96,74,52,.48)';x.beginPath();
    x.ellipse(1620,1646,270,84,0,0,7);x.fill();
    for(const[wx,wh]of[[1428,176],[1530,238],[1712,220],[1814,156]]){
      shadowE(wx,1648,58);x.fillStyle='#6e5a46';x.beginPath();
      x.moveTo(wx-48,1648);x.lineTo(wx-40,1648-wh);x.lineTo(wx+6,1628-wh);
      x.lineTo(wx+44,1648-wh+34);x.lineTo(wx+50,1648);x.closePath();x.fill();
      x.fillStyle='rgba(255,190,130,.22)';x.beginPath();
      x.moveTo(wx-40,1648-wh);x.lineTo(wx+6,1628-wh);x.lineTo(wx+16,1550);
      x.lineTo(wx-24,1562);x.closePath();x.fill();
      x.strokeStyle='rgba(40,28,18,.65)';x.lineWidth=4;
      for(let ry=1596;ry>1648-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}
      x.strokeStyle='rgba(255,140,60,.55)';x.lineWidth=3;x.beginPath();
      x.moveTo(wx-18,1640);x.lineTo(wx+4,1560);x.lineTo(wx-8,1500);x.stroke();}
    x.strokeStyle='#6e5a46';x.lineCap='round';x.lineWidth=32;
    x.beginPath();x.moveTo(1530,1422);x.quadraticCurveTo(1620,1354,1712,1436);x.stroke();
    x.strokeStyle='#4c3624';x.lineWidth=9;
    x.beginPath();x.moveTo(1548,1416);x.quadraticCurveTo(1620,1370,1694,1426);x.stroke();
    for(const[cx,cy,rot]of[[1472,1708,.4],[1768,1718,-.3],[1620,1756,.1]]){
      shadowE(cx,cy+18,74);x.save();x.translate(cx,cy);x.rotate(rot);
      x.fillStyle='#7d6a52';x.fillRect(-74,-23,148,46);
      x.fillStyle='#97835f';x.fillRect(-74,-23,148,15);
      x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;
      for(let k=-50;k<68;k+=30){x.beginPath();x.moveTo(k,-23);x.lineTo(k,23);x.stroke()}
      x.restore()}
    shadowE(1620,1588,52);x.fillStyle='#5d4630';x.beginPath();
    x.moveTo(1586,1588);x.lineTo(1596,1478);x.lineTo(1620,1448);
    x.lineTo(1646,1478);x.lineTo(1654,1588);x.closePath();x.fill();
    x.fillStyle='rgba(255,170,70,.95)';x.beginPath();
    x.arc(1620,1496,7+Math.sin(T*3)*1.6,0,7);x.fill();
    for(const bx of[1488,1752]){
      shadowE(bx,1618,38);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1596,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.4+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,1572,15,28+8*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1600)<980)
      label(1620,1322,'🏛️ ویرانهٔ دیده‌بان کهن','#ffd75e',20,true);
  }};}
function ashShrine1182(){
  return{y:1200,x:360,f:()=>{
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      const px=360+Math.cos(a)*168,py=1120+Math.sin(a)*72;
      shadowE(px,py+12,34);x.fillStyle=k%2?'#6e5a46':'#7d6a52';
      x.beginPath();x.moveTo(px-24,py+12);x.lineTo(px-14,py-44-(k%3)*12);
      x.lineTo(px+16,py-52-(k%2)*14);x.lineTo(px+26,py+12);
      x.closePath();x.fill();
      x.fillStyle='rgba(255,160,80,.9)';x.beginPath();
      x.arc(px,py-50-(k%2)*10,4.5,0,7);x.fill()}
    shadowE(360,1132,76);
    x.fillStyle='#5d4630';x.beginPath();x.ellipse(360,1122,82,28,0,0,7);x.fill();
    for(const[dx,h]of[[-52,104],[52,92],[0,136]]){
      x.fillStyle='#4e3e30';x.beginPath();
      x.moveTo(360+dx-20,1124);x.lineTo(360+dx-12,1124-h);
      x.lineTo(360+dx+14,1108-h);x.lineTo(360+dx+20,1124);x.closePath();x.fill();}
    const f=.5+.5*Math.sin(T*2.4);
    x.fillStyle='rgba(255,150,60,.95)';x.beginPath();
    x.ellipse(360,1068,13,22+5*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,240,200,.98)';x.beginPath();
    x.ellipse(360,1074,6,12,0,0,7);x.fill();
    for(const bx of[232,488]){
      shadowE(bx,1178,36);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1158,34,16,0,0,7);x.fill();
      const ff=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,1134,14,27+8*ff,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,360,1120)<980)
      label(360,948,'🔥 زیارتگاه قلهٔ خاکستر','#ffd75e',20,true);
  }};}
function ashWatch1182(){
  return{y:470,x:790,f:()=>{
    shadowE(790,466,104);
    x.fillStyle='#6e5a46';x.beginPath();
    x.moveTo(706,470);x.lineTo(722,300);x.lineTo(790,268);
    x.lineTo(858,300);x.lineTo(874,470);x.closePath();x.fill();
    x.fillStyle='#857157';x.beginPath();
    x.moveTo(722,300);x.lineTo(790,268);x.lineTo(816,470);x.lineTo(748,470);
    x.closePath();x.fill();
    x.strokeStyle='rgba(40,28,18,.6)';x.lineWidth=4;
    for(let ry=430;ry>310;ry-=40){x.beginPath();
      x.moveTo(716,ry);x.lineTo(866,ry-10);x.stroke()}
    x.fillStyle='#1c120a';x.fillRect(762,336,56,74);
    x.fillStyle='rgba(255,190,110,.95)';x.fillRect(772,350,36,44);
    x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=12;
    x.beginPath();x.moveTo(700,306);x.quadraticCurveTo(790,238,880,306);x.stroke();
    x.lineWidth=8;x.beginPath();x.moveTo(790,262);x.lineTo(790,196);x.stroke();
    const wave=Math.sin(T*3.6)*7;
    x.fillStyle='#c0392b';x.beginPath();x.moveTo(790,198);
    x.quadraticCurveTo(838,190+wave,872,206+wave);
    x.quadraticCurveTo(830,220,790,228);x.closePath();x.fill();
    const f=.5+.5*Math.sin(T*4.8);
    x.fillStyle='rgba(255,150,60,.95)';x.beginPath();
    x.ellipse(790,322,12,20+6*f,0,0,7);x.fill();
    if(dist(hero.x,hero.y,790,440)<980)
      label(790,168,'🗼 برج دیده‌بانی قله','#ffd75e',19,true);
  }};}
function ashLantern1182(px,py,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,30);
    x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=10;
    x.beginPath();x.moveTo(px,py+6);x.lineTo(px,py-104);x.stroke();
    x.lineWidth=7;x.beginPath();x.moveTo(px,py-104);
    x.quadraticCurveTo(px+34,py-116,px+48,py-92);x.stroke();
    const sway=Math.sin(T*2+seed)*4,f=.5+.5*Math.sin(T*4.2+seed);
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,170,80,.24)';x.beginPath();x.arc(px+48+sway,py-72,40,0,7);x.fill()} /* v1216 ash lantern glow flat under pressure */
    else{const g=x.createRadialGradient(px+48+sway,py-72,3,px+48+sway,py-72,52);
    g.addColorStop(0,'rgba(255,190,110,'+(.68+.25*f)+')');
    g.addColorStop(1,'rgba(255,120,40,0)');
    x.fillStyle=g;x.beginPath();x.arc(px+48+sway,py-72,52,0,7);x.fill()}
    x.fillStyle='#3a2818';x.fillRect(px+37+sway,py-90,22,34);
    x.fillStyle='#ffe2b0';x.fillRect(px+42+sway,py-84,12,22);
  }};}
const TREES1182=[[220,420,.95],[360,360,.85],[1680,360,.9],[1880,460,.95],
 [240,720,.9],[1880,760,.9],[620,1120,.8],[1420,1120,.85],
 [240,1320,.9],[1880,1320,.9],[620,1360,.75],[1420,1360,.75],
 [180,1760,.95],[700,1760,.85],[1340,1760,.85],[1880,1760,.95],
 [760,1480,.7],[1280,1480,.7],[420,1240,.7],[1680,1240,.75],
 [900,1320,.65],[1150,1240,.65],[300,980,.8],[1760,980,.8],
 [560,1820,.8],[1500,1820,.8]];
const ROCKS1182=[[360,560,.8],[1700,560,.85],[240,900,.75],[1880,900,.8],
 [760,1160,.7],[1280,1160,.75],[560,1320,.7],[1500,1320,.7],
 [220,1500,.75],[1840,1480,.75],[820,1760,.7],[1220,1760,.7],
 [680,1880,.75],[1380,1880,.75]];
const LANTERNS1182=[[900,1720],[1150,1560],[900,1380],[1150,1180],
 [900,1020],[760,1620],[1320,1620],[620,1240],[1420,1240],[1240,470]];
const VENTS1182=[[240,1240],[1760,1220],[760,1880],[1320,1880]];
const T3=[[300,560,1],[1720,620,.95],[420,1420,1.05],[1620,1460,1],[760,1180,.8],[1320,1220,.85]];
const V3=[[560,1020],[1500,1060],[900,1580]];
AREAS.z1_3={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
    if(px>470&&px<1580&&py>392&&py<960){
      const summit=py<486&&px>740&&px<1310;
      if(!onClimb3(px,py)&&!summit)return true;
    }
    for(const t of T3)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const v of V3)if(dist(px,py,v[0],v[1])<44)return true;
    for(const t of TREES1182)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS1182)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const l of LANTERNS1182)if(dist(px,py,l[0],l[1])<20)return true;
    for(const v of VENTS1182)if(dist(px,py,v[0],v[1])<44)return true;
    if(dist(px,py,310,1550)<86||dist(px,py,550,1538)<86||
       dist(px,py,430,1612)<48)return true;
    for(const c of[[218,1652],[262,1672],[648,1648],[188,1588],[678,1580]])
      if(dist(px,py,c[0],c[1])<40)return true;
    for(const wx of[1428,1530,1712,1814])
      if(Math.abs(px-wx)<52&&py>1400&&py<1660)return true;
    if(dist(px,py,1620,1550)<46||dist(px,py,1488,1596)<38||
       dist(px,py,1752,1596)<38)return true;
    if(dist(px,py,360,1112)<78)return true;
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      if(dist(px,py,360+Math.cos(a)*168,1120+Math.sin(a)*72)<26)return true}
    if(dist(px,py,232,1158)<38||dist(px,py,488,1158)<38)return true;
    if(px>730&&px<850&&py>390&&py<470)return true; /* watch footprint, climb clear */
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#46352a','rgba(96,74,52,.55)','rgba(64,48,36,.6)',
      (px,py)=>py>380&&py<970);
    richAshHillsDetail1182(cam);
    ents.push(ashMassif(),
      signPost(900,1080,'تپه‌های خاکستر — از مسیر پیچ‌درپیچ بالا برو'),
      signPost(1420,1580,'دیده‌بان قله ↗'),
      signPost(760,1660,'اردوگاه کوه‌پیمایان ↙'),
      signPost(1280,1660,'ویرانهٔ دیده‌بان کهن ↘'),
      signPost(620,1200,'زیارتگاه قلهٔ خاکستر ↙'));
    T3.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.9+8)));
    TREES1182.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.37+41)));
    V3.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.7+3)));
    VENTS1182.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.9+11)));
    ROCKS1182.forEach((r,k)=>ents.push(rock(r[0],r[1],r[2],k+29)));
    LANTERNS1182.forEach((l,k)=>ents.push(ashLantern1182(l[0],l[1],k*1.9+3)));
    ents.push(ashCamp1182(),ashRuins1182(),ashShrine1182(),ashWatch1182());
  }
};
const STONES4=[[690,1196],[782,1118],[700,1038],[792,958],[716,884]];
/* v1183 Vardash River + Southern Plain main environment: the river
   was a thin strip and the plain simple ground. Full wide river
   with banks/reeds/fish/lily pads, five stepping stones, long boat
   and docks, camp, ruins, shrine, fishing hut, dense living trees,
   rocks, lanterns, branch paths and particles. Every landmark/prop
   separate depth entity, foundation/contact/exact footprint;
   stepping stones, boat corridor, dock decks and paths stay open.
   Aquatic monsters live in the water at coordinated scale. */
function richVardashDetail1183(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1660],[760,1580],[560,1540]]);
  ashPathStones(cam,[[1024,1600],[1300,1560],[1500,1540]]);
  ashPathStones(cam,[[900,1320],[760,1260],[700,1210]]);
  ashPathStones(cam,[[1150,1340],[1320,1280],[1360,1240]]);
  ashPathStones(cam,[[716,850],[760,720],[620,650],[470,620]]);
  ashPathStones(cam,[[1360,830],[1460,720],[1560,650]]);
  ashPathStones(cam,[[300,720],[280,980],[300,1320]]);
  ashPathStones(cam,[[1760,720],[1780,980],[1760,1320]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+71,gy/s+23),px=gx+22+h*70,py=gy+24+hash(gy,gx+17)*68;
    if(py>846&&py<1254)continue; /* river body */
    if(h<.30){x.strokeStyle='rgba(58,92,42,.95)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(px+k*6,py);
        x.quadraticCurveTo(px+k*10,py-22-Math.abs(k)*2,px+k*15,py-38+Math.abs(k)*5);x.stroke()}
      x.fillStyle=h<.15?'#e8c85a':'#d88ab0';
      for(let k=0;k<4;k++){x.beginPath();
        x.arc(px-18+k*13,py-24-((k*13)%17),5,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(214,196,150,.30)';x.beginPath();
      x.ellipse(px,py,50,18,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7260':'#94876e';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
    }else if(h<.68){for(let k=0;k<7;k++){
        const fx=px-30+hash(k,px)*62,fy=py-16+hash(py,k)*34;
        x.strokeStyle='#4d6b34';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#e8c85a','#d88ab0','#f2ead8','#b48ad8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.6,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,3,0,7);x.fill()}
    }else if(h<.84){x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px-44,py+8);
      x.quadraticCurveTo(px,py-15,px+46,py+6);x.stroke();
      x.fillStyle='#5d7a3a';
      for(const dx of[-28,0,28]){x.beginPath();
        x.ellipse(px+dx,py-10,17,8,dx*.02,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#7a9a4a':'#a86a3a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(255,240,200,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<42;k++){ /* pollen, petals and fireflies */
    const px=vx+((hash(k,41)*cam.viewW+T*(15+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,43)*cam.viewH+T*(8+k%4*3))%(cam.viewH+60))-30;
    x.fillStyle=k%4?'rgba(240,230,180,.55)':'rgba(190,230,255,.8)';
    x.beginPath();x.arc(px,py,k%4?2.2:2.8,0,7);x.fill();}
}
function river4(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1280||vy+cam.viewH<820)return;
  /* sandy banks under the full river body, never a thin strip */
  x.fillStyle='#a89068';x.beginPath();x.moveTo(vx,842);
  for(let px=vx;px<=vx+cam.viewW;px+=90)x.lineTo(px,842+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=90)x.lineTo(px,1258+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  const g=x.createLinearGradient(0,858,0,1242);
  g.addColorStop(0,'#3d9ac8');g.addColorStop(.28,'#2478b0');
  g.addColorStop(.55,'#175f96');g.addColorStop(.8,'#2478b0');
  g.addColorStop(1,'#3d9ac8');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,862);
  for(let px=vx;px<=vx+cam.viewW;px+=90)x.lineTo(px,862+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=90)x.lineTo(px,1238+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  /* deep channel + shallow shelves */
  x.strokeStyle='rgba(10,52,92,.45)';x.lineCap='round';x.lineWidth=92;
  x.beginPath();for(let px=vx-40;px<=vx+cam.viewW+40;px+=80){
    const py=1050+Math.sin(px*.004)*34;
    px===vx-40?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();
  x.strokeStyle='rgba(150,220,245,.30)';x.lineWidth=34;
  for(const off of[-142,142]){x.beginPath();
    for(let px=vx-40;px<=vx+cam.viewW+40;px+=80){
      const py=1050+off+Math.sin(px*.005+off)*22;
      px===vx-40?x.moveTo(px,py):x.lineTo(px,py)}x.stroke()}
  /* animated current streaks, foam and sparkle */
  x.strokeStyle='rgba(215,245,255,.58)';x.lineCap='round';
  for(let k=0;k<42;k++){
    const px=vx+((hash(k,7)*1800+T*145)%(cam.viewW+260))-130;
    const py=896+hash(k,13)*308;
    x.lineWidth=3.4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+38,py+Math.sin(T*3+k)*5,px+82,py);x.stroke();}
  for(let k=0;k<26;k++){
    const px=vx+((hash(k,19)*1700+T*70)%(cam.viewW+160))-80;
    const py=900+hash(k,29)*300,f=.5+.5*Math.sin(T*4+k*2.1);
    x.fillStyle='rgba(240,252,255,'+(.35+.45*f)+')';
    x.beginPath();x.ellipse(px,py,9+5*f,2.6,0,0,7);x.fill();}
  /* lily pads with flowers, clear of crossings */
  for(let k=0;k<18;k++){
    const px=240+hash(k,53)*1560,py=916+hash(k,59)*268;
    if(Math.abs(px-740)<150||Math.abs(px-1360)<150)continue;
    if(px<vx-60||px>vx+cam.viewW+60)continue;
    x.fillStyle=k%2?'#3f7a3a':'#4d8a42';x.beginPath();
    x.ellipse(px,py,30,15,hash(k,61)*.8,0,7);x.fill();
    x.fillStyle='#65a855';x.beginPath();
    x.ellipse(px-6,py-4,19,9,.2,0,7);x.fill();
    if(k%3===0){x.fillStyle='#e8a8c8';x.beginPath();
      x.arc(px+8,py-8,7,0,7);x.fill();
      x.fillStyle='#fff3b0';x.beginPath();x.arc(px+8,py-8,3,0,7);x.fill()}}
  /* jumping fish with rings */
  for(let k=0;k<5;k++){const ph=(T*.5+k*.23)%1;
    if(ph<.34){const bx=380+k*330,by=962+(k%3)*88;
      const px=bx+ph*150,py=by-Math.sin(ph/.34*Math.PI)*74;
      x.save();x.translate(px,py);x.rotate(-.7+ph*3.4);
      x.fillStyle='#cfe8f4';x.beginPath();x.ellipse(0,0,24,9,0,0,7);x.fill();
      x.fillStyle='#7fb8d8';x.beginPath();x.ellipse(2,-3,15,5,0,0,7);x.fill();
      x.beginPath();x.moveTo(-22,0);x.lineTo(-38,-12);x.lineTo(-38,12);
      x.closePath();x.fill();x.restore();
      x.strokeStyle='rgba(220,245,255,.72)';x.lineWidth=3;
      x.beginPath();x.ellipse(bx,by+5,18+ph*82,6+ph*19,0,0,7);x.stroke()}}
  /* bank stones, reeds and cattails separate, crossings clear */
  for(let px=Math.floor(vx/84)*84;px<vx+cam.viewW+84;px+=84){
    for(const by of[854+Math.sin(px*.005)*20,1246+Math.sin(px*.004+2)*20]){
      if(Math.abs(px-730)<165||Math.abs(px-1360)<150)continue;
      const h=hash(px,by);
      shadowE(px,by+11,40);
      x.fillStyle=h<.5?'#6e6252':'#7f7260';x.beginPath();
      x.ellipse(px,by,42,20,h*.6,0,7);x.fill();
      x.fillStyle='rgba(255,240,210,.28)';x.beginPath();
      x.ellipse(px-8,by-6,24,10,.2,0,7);x.fill();
      x.strokeStyle='#4d6b34';x.lineWidth=5;x.lineCap='round';
      for(let j=-2;j<3;j++){const sway=Math.sin(T*2+px*.03+j)*6;
        x.beginPath();x.moveTo(px+j*13,by+5);
        x.quadraticCurveTo(px+j*13+sway,by-40,px+j*13+sway*1.7,by-72);x.stroke();
        if(j===0){x.fillStyle='#6e4a2a';x.beginPath();
          x.ellipse(px+sway*1.7,by-78,6,15,sway*.02,0,7);x.fill()}}
    }
  }
  /* dragonflies over the water */
  for(let k=0;k<6;k++){
    const px=vx+((hash(k,67)*cam.viewW+T*(52+k*7))%(cam.viewW+160))-80;
    const py=930+hash(k,71)*240+Math.sin(T*3+k*2)*18;
    x.strokeStyle='rgba(220,245,255,.75)';x.lineWidth=2.4;
    for(const sgn of[-1,1]){x.beginPath();x.moveTo(px,py);
      x.quadraticCurveTo(px+sgn*22,py-14,px+sgn*34,py-4);x.stroke()}
    x.fillStyle='#2a7a9a';x.beginPath();x.ellipse(px,py,13,4,.2,0,7);x.fill();}
}
function steppingStones(){
  const on=STONES4.some(s=>dist(hero.x,hero.y,s[0],s[1])<66);
  return{y:1240,x:740,f:()=>{
    for(const s of STONES4){
      shadowE(s[0],s[1]+24,64);
      x.strokeStyle='rgba(220,245,255,.68)';x.lineWidth=4;
      x.beginPath();x.ellipse(s[0],s[1]+17,68+Math.sin(T*2.6+s[0])**2*11,21,0,0,7);x.stroke();
      x.strokeStyle='rgba(220,245,255,.38)';
      x.beginPath();x.ellipse(s[0],s[1]+17,88+Math.sin(T*2.1+s[0])**2*13,27,0,0,7);x.stroke();
      x.fillStyle='#6e6252';x.beginPath();x.ellipse(s[0],s[1],62,35,.12,0,7);x.fill();
      x.fillStyle='#94876e';x.beginPath();x.ellipse(s[0]-8,s[1]-8,44,22,.12,0,7);x.fill();
      x.fillStyle='rgba(90,130,70,.58)';x.beginPath();
      x.ellipse(s[0]+19,s[1]+7,21,9,.4,0,7);x.fill();
      x.strokeStyle='rgba(50,40,28,.5)';x.lineWidth=3;x.beginPath();
      x.moveTo(s[0]-34,s[1]+8);x.lineTo(s[0]-4,s[1]-6);x.lineTo(s[0]+30,s[1]+10);x.stroke();
    }
    if(on)label(740,790,'🪨 سنگ‌های گذر رود ورداش','#ffd75e',19,true);
  }};}
function boat4(){
  const onBoat=Math.abs(hero.x-1360)<60&&hero.y>830&&hero.y<1270;
  const bob=Math.sin(T*1.8)*5,tilt=Math.sin(T*1.4)*.032;
  return{y:1276,x:1360,f:()=>{
    for(const dy of[842,1258]){ /* docks both banks, decks open */
      shadowE(1360,dy+20,116);
      x.fillStyle='#6b4c2e';x.fillRect(1264,dy-18,192,46);
      x.fillStyle='#7d5c38';x.fillRect(1264,dy-18,192,13);
      x.strokeStyle='rgba(40,26,14,.7)';x.lineWidth=4;
      for(let px=1286;px<1450;px+=34){x.beginPath();
        x.moveTo(px,dy-18);x.lineTo(px,dy+28);x.stroke()}
      for(const px of[1284,1436]){x.fillStyle='#4c3624';
        x.beginPath();x.ellipse(px,dy+34,14,10,0,0,7);x.fill();
        x.fillRect(px-7,dy-42,14,72)}
      /* crates, barrel, net and lantern on each dock */
      const cx=dy<1050?1218:1502;
      shadowE(cx,dy+24,40);x.fillStyle='#6e5a38';
      x.fillRect(cx-32,dy-26,64,54);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-32,dy-26,64,54);
      x.beginPath();x.moveTo(cx-32,dy-26);x.lineTo(cx+32,dy+28);
      x.moveTo(cx+32,dy-26);x.lineTo(cx-32,dy+28);x.stroke();
      shadowE(cx+(dy<1050?-62:62),dy+28,34);
      x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx+(dy<1050?-62:62),dy,30,40,0,0,7);x.fill();
      x.strokeStyle='rgba(220,245,255,.55)';x.lineWidth=2.4;
      for(let k=0;k<4;k++){x.beginPath();
        x.moveTo(cx-30,dy+34+k*7);
        x.quadraticCurveTo(cx,dy+44+k*7,cx+34,dy+34+k*7);x.stroke()}
    }
    x.save();x.translate(1360,1050+bob);x.rotate(tilt);
    shadowE(0,196,82);
    x.strokeStyle='rgba(220,245,255,.55)';x.lineWidth=4;
    x.beginPath();x.ellipse(0,178,84+Math.sin(T*2.4)**2*12,22,0,0,7);x.stroke();
    x.fillStyle='#5d4026';x.beginPath();
    x.moveTo(-58,-176);x.quadraticCurveTo(-76,0,-48,176);
    x.quadraticCurveTo(0,208,48,176);x.quadraticCurveTo(76,0,58,-176);
    x.quadraticCurveTo(0,-146,-58,-176);x.closePath();x.fill();
    x.fillStyle='#7a5a38';x.beginPath();x.ellipse(0,0,46,158,0,0,7);x.fill();
    x.strokeStyle='rgba(40,26,14,.65)';x.lineWidth=5;
    for(let py=-132;py<140;py+=40){x.beginPath();x.moveTo(-44,py);
      x.quadraticCurveTo(0,py+13,44,py);x.stroke()}
    for(const py of[-104,0,104]){x.fillStyle='#6b4c2e';
      x.fillRect(-46,py-11,92,22);
      x.strokeStyle='#3d2c18';x.strokeRect(-46,py-11,92,22)}
    x.strokeStyle='#4c3624';x.lineWidth=11;x.lineCap='round';
    x.beginPath();x.moveTo(42,-44);x.lineTo(112,58);x.stroke();
    x.fillStyle='#8a6c44';x.beginPath();x.ellipse(121,72,22,12,.7,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=8;
    x.beginPath();x.moveTo(-42,72);x.lineTo(-104,-18);x.stroke();
    x.fillStyle='#8a6c44';x.beginPath();x.ellipse(-112,-30,20,11,-.7,0,7);x.fill();
    x.fillStyle='#c0392b';x.beginPath();x.arc(-36,-158,10,0,7);x.fill();
    const f=.5+.5*Math.sin(T*4.4);
    x.fillStyle='rgba(255,210,130,'+(.75+.25*f)+')';
    x.beginPath();x.arc(36,-158,8,0,7);x.fill();
    x.restore();
    if(onBoat)label(1360,772,'⛵ قایق رود ورداش','#ffd75e',19,true);
  }};}
function plainTree1183(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+9,58*s);
    const sway=Math.sin(T*1.15+seed)*2.4;
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=24*s;
    x.beginPath();x.moveTo(px,py+7);
    x.quadraticCurveTo(px+sway*.4,py-84*s,px+sway,py-150*s);x.stroke();
    x.lineWidth=11*s;
    for(const[dx,dy]of[[-70,-190],[64,-202],[-36,-238],[42,-252],[0,-268]]){
      x.beginPath();x.moveTo(px+sway*.7,py-126*s);
      x.quadraticCurveTo(px+dx*.6*s+sway,py+dy*.72*s,px+dx*s+sway,py+dy*s);x.stroke()}
    x.lineWidth=10*s;
    for(const dx of[-44,-15,17,46]){x.beginPath();x.moveTo(px,py-6);
      x.quadraticCurveTo(px+dx*s*.6,py+8,px+dx*s,py+16);x.stroke()}
    const blobs=[[-72,-196,62],[66,-208,66],[-34,-252,72],[42,-262,70],[0,-292,62],[0,-218,82]];
    blobs.forEach((b,k)=>{
      x.fillStyle=['#3f6b32','#4d7d3a','#5d8f44','#6fa354'][k%4];
      x.beginPath();x.ellipse(px+b[0]*s+sway,py+b[1]*s,b[2]*s,b[2]*.72*s,seed+k,0,7);x.fill();
      x.fillStyle='rgba(190,230,150,.34)';x.beginPath();
      x.ellipse(px+(b[0]-16)*s+sway,py+(b[1]-18)*s,b[2]*.48*s,b[2]*.30*s,.3,0,7);x.fill();});
    x.fillStyle='#e8c85a';
    for(let k=0;k<7;k++){x.beginPath();
      x.arc(px+Math.sin(seed+k*2.4)*76*s+sway,py-(190+((k*37)%92))*s,4.2*s,0,7);x.fill()}
    x.fillStyle='#7f7260';
    for(const dx of[-58,54]){x.beginPath();
      x.ellipse(px+dx*s,py+14,17*s,10*s,.3,0,7);x.fill()}
  }};}
function plainRock1183(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+10,58*s);
    x.fillStyle='#6e6252';x.beginPath();
    x.moveTo(px-58*s,py+12);x.lineTo(px-38*s,py-50*s);x.lineTo(px+4*s,py-76*s);
    x.lineTo(px+48*s,py-42*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
    x.fillStyle='#8a7c66';x.beginPath();
    x.moveTo(px-38*s,py-50*s);x.lineTo(px+4*s,py-76*s);x.lineTo(px+20*s,py-14*s);
    x.lineTo(px-22*s,py-7*s);x.closePath();x.fill();
    x.fillStyle='rgba(93,122,58,.72)';x.beginPath();
    x.ellipse(px-8*s,py-48*s,30*s,13*s,-.25,0,7);x.fill();
    x.strokeStyle='rgba(50,40,28,.55)';x.lineWidth=3;x.beginPath();
    x.moveTo(px-20*s,py-38*s);x.lineTo(px+2*s,py-16*s);x.lineTo(px-8*s,py+4);x.stroke();
  }};}
function vardashCamp1183(){
  return{y:1560,x:430,f:()=>{
    shadowE(430,1558,254);
    x.fillStyle='rgba(150,124,84,.48)';x.beginPath();
    x.ellipse(430,1526,256,88,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[310,1482,1],[550,1470,-1]]){
      shadowE(tx,ty+56,106);
      x.fillStyle='#8a6c4a';x.beginPath();
      x.moveTo(tx-106,ty+56);x.lineTo(tx,ty-120);x.lineTo(tx+106,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#6e5638';x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx+106,ty+56);x.lineTo(tx+18,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#2e2118';x.beginPath();
      x.moveTo(tx-34*flip,ty+56);x.lineTo(tx,ty-36);x.lineTo(tx+34*flip,ty+56);
      x.closePath();x.fill();
      x.strokeStyle='#4c3624';x.lineWidth=6;x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx,ty-152);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#2a7a9a';x.beginPath();x.moveTo(tx,ty-152);
      x.quadraticCurveTo(tx+44*flip,ty-144+wave,tx+62*flip,ty-128+wave);
      x.quadraticCurveTo(tx+30*flip,ty-122,tx,ty-118);x.closePath();x.fill();}
    shadowE(430,1544,70);
    x.fillStyle='#33241a';x.beginPath();x.ellipse(430,1536,58,24,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*34,1538+Math.sin(a)*12);
      x.lineTo(430-Math.cos(a)*30,1532-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1512,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1522,11,24+7*f,0,0,7);x.fill();
    for(let k=0;k<6;k++){const rise=((T*54+k*29)%90);
      x.fillStyle='rgba(255,180,90,.9)';
      x.beginPath();x.arc(430+Math.sin(k*7+T*2)*18,1492-rise,2.8,0,7);x.fill()}
    x.strokeStyle='#4c3624';x.lineWidth=17;
    x.beginPath();x.moveTo(322,1588);x.lineTo(522,1598);x.stroke();
    for(const[cx,cy]of[[218,1572],[262,1592],[648,1568]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[188,1508],[678,1500]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,1520)<980)
      label(430,1308,'⛺ اردوگاه ماهیگیران ورداش','#ffd75e',20,true);
  }};}
function vardashRuins1183(){
  return{y:1600,x:1620,f:()=>{
    shadowE(1620,1598,270);
    x.fillStyle='rgba(150,124,84,.44)';x.beginPath();
    x.ellipse(1620,1566,272,86,0,0,7);x.fill();
    for(const[wx,wh]of[[1428,176],[1530,238],[1712,220],[1814,156]]){
      shadowE(wx,1568,58);x.fillStyle='#7d7260';x.beginPath();
      x.moveTo(wx-48,1568);x.lineTo(wx-40,1568-wh);x.lineTo(wx+6,1548-wh);
      x.lineTo(wx+44,1568-wh+34);x.lineTo(wx+50,1568);x.closePath();x.fill();
      x.fillStyle='rgba(255,240,210,.24)';x.beginPath();
      x.moveTo(wx-40,1568-wh);x.lineTo(wx+6,1548-wh);x.lineTo(wx+16,1470);
      x.lineTo(wx-24,1482);x.closePath();x.fill();
      x.strokeStyle='rgba(50,40,28,.62)';x.lineWidth=4;
      for(let ry=1516;ry>1568-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}
      x.strokeStyle='#4d6b34';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(wx-18,1560);
      x.quadraticCurveTo(wx+8,1490,wx-10,1420);x.stroke();
      x.fillStyle='#5d7a3a';
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(wx-8+k*12,1510-k*42,14,7,k,0,7);x.fill()}}
    x.strokeStyle='#7d7260';x.lineCap='round';x.lineWidth=32;
    x.beginPath();x.moveTo(1530,1342);x.quadraticCurveTo(1620,1274,1712,1356);x.stroke();
    x.strokeStyle='#4d6b34';x.lineWidth=9;
    x.beginPath();x.moveTo(1548,1336);x.quadraticCurveTo(1620,1290,1694,1346);x.stroke();
    for(const[cx,cy,rot]of[[1472,1628,.4],[1768,1638,-.3],[1620,1676,.1]]){
      shadowE(cx,cy+18,74);x.save();x.translate(cx,cy);x.rotate(rot);
      x.fillStyle='#8a7c66';x.fillRect(-74,-23,148,46);
      x.fillStyle='#a89478';x.fillRect(-74,-23,148,15);
      x.strokeStyle='rgba(50,40,28,.58)';x.lineWidth=4;
      for(let k=-50;k<68;k+=30){x.beginPath();x.moveTo(k,-23);x.lineTo(k,23);x.stroke()}
      x.restore()}
    shadowE(1620,1508,52);x.fillStyle='#6e6252';x.beginPath();
    x.moveTo(1586,1508);x.lineTo(1596,1398);x.lineTo(1620,1368);
    x.lineTo(1646,1398);x.lineTo(1654,1508);x.closePath();x.fill();
    x.fillStyle='#8a7c66';x.beginPath();x.arc(1620,1408,24,0,7);x.fill();
    x.strokeStyle='#4d6b34';x.lineWidth=7;x.beginPath();
    x.moveTo(1602,1440);x.quadraticCurveTo(1620,1470,1640,1442);x.stroke();
    x.fillStyle='rgba(140,220,245,.95)';x.beginPath();
    x.arc(1620,1416,7+Math.sin(T*3)*1.6,0,7);x.fill();
    for(const bx of[1488,1752]){
      shadowE(bx,1538,38);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1516,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.4+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,1492,15,28+8*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1520)<980)
      label(1620,1242,'🏛️ ویرانهٔ پل‌بانان ورداش','#ffd75e',20,true);
  }};}
function vardashShrine1183(){
  return{y:700,x:360,f:()=>{
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      const px=360+Math.cos(a)*168,py=620+Math.sin(a)*72;
      shadowE(px,py+12,34);x.fillStyle=k%2?'#7d7260':'#8a7c66';
      x.beginPath();x.moveTo(px-24,py+12);x.lineTo(px-14,py-44-(k%3)*12);
      x.lineTo(px+16,py-52-(k%2)*14);x.lineTo(px+26,py+12);
      x.closePath();x.fill();
      x.fillStyle='rgba(140,220,245,.92)';x.beginPath();
      x.arc(px,py-50-(k%2)*10,4.5,0,7);x.fill()}
    shadowE(360,632,76);
    x.fillStyle='#6e6252';x.beginPath();x.ellipse(360,622,82,28,0,0,7);x.fill();
    x.fillStyle='#2a7a9a';x.beginPath();x.ellipse(360,616,58,18,0,0,7);x.fill();
    x.strokeStyle='rgba(220,245,255,.72)';x.lineWidth=3;
    x.beginPath();x.ellipse(360,616,34+Math.sin(T*2.8)**2*10,10,0,0,7);x.stroke();
    for(const[dx,h]of[[-52,104],[52,92],[0,136]]){
      x.fillStyle='#5d5346';x.beginPath();
      x.moveTo(360+dx-20,624);x.lineTo(360+dx-12,624-h);
      x.lineTo(360+dx+14,608-h);x.lineTo(360+dx+20,624);x.closePath();x.fill();}
    const f=.5+.5*Math.sin(T*2.4);
    x.fillStyle='rgba(140,220,245,.95)';x.beginPath();
    x.ellipse(360,568,13,22+5*f,0,0,7);x.fill();
    x.fillStyle='rgba(240,252,255,.98)';x.beginPath();
    x.ellipse(360,574,6,12,0,0,7);x.fill();
    for(const bx of[232,488]){
      shadowE(bx,678,36);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,658,34,16,0,0,7);x.fill();
      const ff=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,634,14,27+8*ff,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,360,620)<980)
      label(360,448,'💧 زیارتگاه رود ورداش','#ffd75e',20,true);
  }};}
function fishingHut1183(){
  return{y:680,x:1640,f:()=>{
    shadowE(1640,676,150);
    x.fillStyle='rgba(150,124,84,.46)';x.beginPath();
    x.ellipse(1640,650,168,58,0,0,7);x.fill();
    x.fillStyle='#7a5a38';x.fillRect(1532,520,216,150);
    x.fillStyle='#8a6c44';x.fillRect(1532,520,216,34);
    x.strokeStyle='rgba(50,34,18,.65)';x.lineWidth=5;
    for(let px=1566;px<1740;px+=42){x.beginPath();
      x.moveTo(px,520);x.lineTo(px,670);x.stroke()}
    x.fillStyle='#4d6b34';x.beginPath();
    x.moveTo(1500,532);x.lineTo(1640,424);x.lineTo(1780,532);
    x.lineTo(1718,532);x.lineTo(1640,472);x.lineTo(1562,532);
    x.closePath();x.fill();
    x.fillStyle='#2e2118';x.fillRect(1606,574,68,96);
    x.fillStyle='rgba(255,210,130,.95)';x.fillRect(1688,556,42,48);
    x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(1688,556,42,48);
    x.beginPath();x.moveTo(1709,556);x.lineTo(1709,604);x.stroke();
    for(const[cx,cy]of[[1492,640],[1792,636]]){
      shadowE(cx,cy+28,38);x.fillStyle='#6e5a38';
      x.fillRect(cx-31,cy-26,62,54);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-31,cy-26,62,54)}
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=7;
    x.beginPath();x.moveTo(1518,660);x.quadraticCurveTo(1440,560,1388,470);x.stroke();
    x.strokeStyle='rgba(240,252,255,.72)';x.lineWidth=2.4;
    x.beginPath();x.moveTo(1388,470);x.quadraticCurveTo(1408,560,1396,640);x.stroke();
    x.fillStyle='#c0392b';x.beginPath();x.arc(1396,646,7,0,7);x.fill();
    const wave=Math.sin(T*3.4)*7;
    x.strokeStyle='#3d2c18';x.lineWidth=7;x.beginPath();
    x.moveTo(1640,424);x.lineTo(1640,386);x.stroke();
    x.fillStyle='#2a7a9a';x.beginPath();x.moveTo(1640,388);
    x.quadraticCurveTo(1684,380+wave,1710,396+wave);
    x.quadraticCurveTo(1676,408,1640,414);x.closePath();x.fill();
    if(dist(hero.x,hero.y,1640,620)<980)
      label(1640,356,'🎣 کلبهٔ ماهیگیر ورداش','#ffd75e',20,true);
  }};}
const TREES1183=[[220,420,.95],[620,380,.85],[1420,380,.9],[1880,460,.95],
 [240,760,.85],[1880,760,.9],[760,640,.72],[1280,620,.75],
 [240,1380,.9],[1880,1380,.9],[760,1420,.72],[1280,1420,.75],
 [180,1780,.95],[700,1780,.85],[1340,1780,.85],[1880,1780,.95],
 [900,1560,.65],[1150,1500,.65],[420,820,.7],[1680,820,.72],
 [560,1880,.8],[1500,1880,.8]];
const ROCKS1183=[[360,820,.78],[1700,820,.82],[240,700,.72],[1880,700,.78],
 [820,760,.68],[1220,760,.7],[820,1360,.68],[1220,1360,.7],
 [220,1660,.72],[1840,1660,.72],[820,1780,.68],[1220,1780,.68]];
const LANTERNS1183=[[900,1740],[1150,1600],[880,1320],[1220,1320],
 [620,820],[860,820],[1220,820],[1480,820],[760,700],[1320,700]];
const T4=[[320,560,.95],[1680,520,1],[420,1560,.9],[1700,1580,.95],[980,1420,.8]];
AREAS.z1_4={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
    if(py>858&&py<1242){
      const stones=STONES4.some(s=>dist(px,py,s[0],s[1])<62);
      const boat=Math.abs(px-1360)<50;
      if(!stones&&!boat)return true;
    }
    for(const t of TREES1183)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS1183)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const l of LANTERNS1183)if(dist(px,py,l[0],l[1])<20)return true;
    if(dist(px,py,310,1470)<88||dist(px,py,550,1458)<88||
       dist(px,py,430,1532)<48)return true;
    for(const c of[[218,1572],[262,1592],[648,1568],[188,1508],[678,1500]])
      if(dist(px,py,c[0],c[1])<40)return true;
    for(const wx of[1428,1530,1712,1814])
      if(Math.abs(px-wx)<52&&py>1320&&py<1580)return true;
    if(dist(px,py,1620,1470)<46||dist(px,py,1488,1516)<38||
       dist(px,py,1752,1516)<38)return true;
    if(dist(px,py,360,612)<78)return true;
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      if(dist(px,py,360+Math.cos(a)*168,620+Math.sin(a)*72)<26)return true}
    if(dist(px,py,232,658)<38||dist(px,py,488,658)<38)return true;
    if(px>1540&&px<1740&&py>500&&py<670)return true; /* hut footprint */
    for(const c of[[1492,640],[1792,636]])
      if(dist(px,py,c[0],c[1])<38)return true;
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#4a5a34','rgba(104,128,66,.55)','rgba(70,92,46,.6)',
      (px,py)=>py>820&&py<1280);
    richVardashDetail1183(cam);
    river4(cam);
    ents.push(steppingStones(),boat4(),vardashCamp1183(),
      vardashRuins1183(),vardashShrine1183(),fishingHut1183(),
      signPost(880,1320,'رود ورداش — سنگ گذر یا قایق'),
      signPost(1520,760,'دشت جنوبی ↓'),
      signPost(760,1580,'اردوگاه ماهیگیران ↙'),
      signPost(1280,1580,'ویرانهٔ پل‌بانان ↘'),
      signPost(620,700,'زیارتگاه رود ↙'),
      signPost(1460,700,'کلبهٔ ماهیگیر ↗'));
    TREES1183.forEach((t,k)=>ents.push(plainTree1183(t[0],t[1],t[2],k*1.37+47)));
    ROCKS1183.forEach((r,k)=>ents.push(plainRock1183(r[0],r[1],r[2],k+37)));
    LANTERNS1183.forEach((l,k)=>ents.push(ashLantern1182(l[0],l[1],k*1.9+7)));
  }
};

/* v1184 Rootbound Ruins boss main environment: Eron saw simple
   ground and monsters/boss design disappeared. Dense root forest,
   camp, ruined hall, root shrine, enriched gate/tower/arena and a
   visible designed boss guardian at the throne. Every landmark/prop
   is a separate depth entity with foundation/contact/exact footprint;
   gate centre, wall gaps, tower climb and arena paths stay open. */
function richRootDetail1184(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1660],[760,1600],[560,1560]]);
  ashPathStones(cam,[[1024,1600],[1300,1580],[1520,1560]]);
  ashPathStones(cam,[[1024,1400],[760,1400],[700,1460]]);
  ashPathStones(cam,[[1024,1120],[760,1080],[620,1040]]);
  ashPathStones(cam,[[1024,1120],[1280,1080],[1460,1040]]);
  ashPathStones(cam,[[1024,850],[1024,640],[1024,470]]);
  ashPathStones(cam,[[900,700],[700,640],[560,600]]);
  ashPathStones(cam,[[1150,700],[1280,650],[1360,620]]);
  ashPathStones(cam,[[300,980],[300,1320],[360,1500]]);
  ashPathStones(cam,[[1760,980],[1760,1320],[1700,1500]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+91,gy/s+37),px=gx+22+h*70,py=gy+24+hash(gy,gx+29)*68;
    if(h<.28){x.strokeStyle='rgba(62,82,38,.95)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(px+k*6,py);
        x.quadraticCurveTo(px+k*10,py-22-Math.abs(k)*2,px+k*15,py-38+Math.abs(k)*5);x.stroke()}
      x.fillStyle=h<.14?'#c9a44a':'#8fae5a';
      for(let k=0;k<4;k++){x.beginPath();
        x.arc(px-18+k*13,py-24-((k*13)%17),4.6,0,7);x.fill()}
    }else if(h<.48){x.fillStyle='rgba(196,174,142,.26)';x.beginPath();
      x.ellipse(px,py,50,18,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#6e6252':'#857157';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
    }else if(h<.68){x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=9;
      x.beginPath();x.moveTo(px-48,py+10);
      x.quadraticCurveTo(px,py-18,px+50,py+8);x.stroke();
      x.lineWidth=5;x.beginPath();x.moveTo(px-12,py-6);
      x.quadraticCurveTo(px+4,py+12,px+28,py+18);x.stroke();
      x.fillStyle='#5d7a3a';
      for(const dx of[-30,0,30]){x.beginPath();
        x.ellipse(px+dx,py-12,17,8,dx*.02,0,7);x.fill()}
    }else if(h<.84){for(let k=0;k<6;k++){
        const fx=px-28+hash(k,px)*58,fy=py-14+hash(py,k)*32;
        x.strokeStyle='#4d6b34';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#e8c85a','#d88ab0','#f2ead8','#a8d88a'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#7a9a4a':'#a86a3a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(190,255,170,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<44;k++){ /* spores, leaves and embers */
    const px=vx+((hash(k,83)*cam.viewW+T*(14+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,89)*cam.viewH+T*(8+k%4*3))%(cam.viewH+60))-30;
    x.fillStyle=k%4?'rgba(210,235,170,.55)':'rgba(255,170,90,.82)';
    x.beginPath();x.arc(px,py,k%4?2.2:2.8,0,7);x.fill();}
}
function rootTree1184(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+9,60*s);
    const sway=Math.sin(T*1.12+seed)*2.6;
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=27*s;
    x.beginPath();x.moveTo(px,py+7);
    x.quadraticCurveTo(px+sway*.4+10*s,py-88*s,px+sway,py-158*s);x.stroke();
    x.lineWidth=12*s;
    for(const[dx,dy]of[[-76,-198],[68,-212],[-38,-248],[44,-262],[0,-282]]){
      x.beginPath();x.moveTo(px+sway*.7,py-132*s);
      x.quadraticCurveTo(px+dx*.6*s+sway,py+dy*.72*s,px+dx*s+sway,py+dy*s);x.stroke();
      x.strokeStyle='rgba(93,122,58,.9)';x.lineWidth=5*s;
      x.beginPath();x.moveTo(px+dx*s+sway,py+dy*s);
      x.quadraticCurveTo(px+dx*s+sway+8*s,py+dy*s+44*s,px+dx*s+sway-4*s,py+dy*s+82*s);x.stroke();
      x.strokeStyle='#33241a';x.lineWidth=12*s;}
    x.lineWidth=11*s;
    for(const dx of[-52,-20,20,54]){x.beginPath();x.moveTo(px,py-6);
      x.quadraticCurveTo(px+dx*s*.6,py+9,px+dx*s,py+18);x.stroke()}
    const blobs=[[-76,-204,64],[68,-218,68],[-36,-260,74],[44,-270,72],[0,-300,64],[0,-228,86]];
    blobs.forEach((b,k)=>{
      x.fillStyle=['#3d5a2c','#4d6b34','#5d7a3a','#6f8f44'][k%4];
      x.beginPath();x.ellipse(px+b[0]*s+sway,py+b[1]*s,b[2]*s,b[2]*.72*s,seed+k,0,7);x.fill();
      x.fillStyle='rgba(200,235,160,.32)';x.beginPath();
      x.ellipse(px+(b[0]-16)*s+sway,py+(b[1]-18)*s,b[2]*.48*s,b[2]*.30*s,.3,0,7);x.fill();});
    x.fillStyle='#e8c85a';
    for(let k=0;k<7;k++){x.beginPath();
      x.arc(px+Math.sin(seed+k*2.4)*78*s+sway,py-(198+((k*37)%96))*s,4.2*s,0,7);x.fill()}
    x.fillStyle='#7f7260';
    for(const dx of[-60,56]){x.beginPath();
      x.ellipse(px+dx*s,py+15,17*s,10*s,.3,0,7);x.fill()}
  }};}
function rootRock1184(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+10,58*s);
    x.fillStyle='#5f5346';x.beginPath();
    x.moveTo(px-58*s,py+12);x.lineTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-80*s);
    x.lineTo(px+48*s,py-44*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
    x.fillStyle='#7d7260';x.beginPath();
    x.moveTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-80*s);x.lineTo(px+20*s,py-14*s);
    x.lineTo(px-22*s,py-7*s);x.closePath();x.fill();
    x.fillStyle='rgba(93,122,58,.74)';x.beginPath();
    x.ellipse(px-8*s,py-50*s,31*s,13*s,-.25,0,7);x.fill();
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=7*s;
    x.beginPath();x.moveTo(px-52*s,py+10);
    x.quadraticCurveTo(px-10*s,py-24*s,px+42*s,py+8*s);x.stroke();
    x.strokeStyle='rgba(255,150,70,.55)';x.lineWidth=3;
    x.beginPath();x.moveTo(px-18*s,py-38*s);x.lineTo(px+2*s,py-16*s);
    x.lineTo(px-7*s,py+4);x.stroke();
  }};}
function rootCamp1184(){
  return{y:1560,x:430,f:()=>{
    shadowE(430,1558,254);
    x.fillStyle='rgba(130,104,70,.46)';x.beginPath();
    x.ellipse(430,1526,256,88,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[310,1482,1],[550,1470,-1]]){
      shadowE(tx,ty+56,106);
      x.fillStyle='#6e5638';x.beginPath();
      x.moveTo(tx-106,ty+56);x.lineTo(tx,ty-120);x.lineTo(tx+106,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#54402a';x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx+106,ty+56);x.lineTo(tx+18,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#1c120a';x.beginPath();
      x.moveTo(tx-34*flip,ty+56);x.lineTo(tx,ty-36);x.lineTo(tx+34*flip,ty+56);
      x.closePath();x.fill();
      x.strokeStyle='#33241a';x.lineWidth=7;x.lineCap='round';
      x.beginPath();x.moveTo(tx-70,ty+48);
      x.quadraticCurveTo(tx,ty-70,tx+64,ty+42);x.stroke();
      x.strokeStyle='#4c3624';x.lineWidth=6;x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx,ty-152);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#5d7a3a';x.beginPath();x.moveTo(tx,ty-152);
      x.quadraticCurveTo(tx+44*flip,ty-144+wave,tx+62*flip,ty-128+wave);
      x.quadraticCurveTo(tx+30*flip,ty-122,tx,ty-118);x.closePath();x.fill();}
    shadowE(430,1544,70);
    x.fillStyle='#33241a';x.beginPath();x.ellipse(430,1536,58,24,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*34,1538+Math.sin(a)*12);
      x.lineTo(430-Math.cos(a)*30,1532-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1512,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1522,11,24+7*f,0,0,7);x.fill();
    for(let k=0;k<6;k++){const rise=((T*54+k*29)%90);
      x.fillStyle='rgba(255,180,90,.9)';
      x.beginPath();x.arc(430+Math.sin(k*7+T*2)*18,1492-rise,2.8,0,7);x.fill()}
    x.strokeStyle='#4c3624';x.lineWidth=17;
    x.beginPath();x.moveTo(322,1588);x.lineTo(522,1598);x.stroke();
    for(const[cx,cy]of[[218,1572],[262,1592],[648,1568]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[188,1508],[678,1500]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,1520)<980)
      label(430,1308,'⛺ اردوگاه ریشه‌پیمایان','#ffd75e',20,true);
  }};}
function rootHall1184(){
  return{y:1100,x:1620,f:()=>{
    shadowE(1620,1098,270);
    x.fillStyle='rgba(130,104,70,.42)';x.beginPath();
    x.ellipse(1620,1066,272,86,0,0,7);x.fill();
    for(const[wx,wh]of[[1428,176],[1530,238],[1712,220],[1814,156]]){
      shadowE(wx,1068,58);x.fillStyle='#6e6252';x.beginPath();
      x.moveTo(wx-48,1068);x.lineTo(wx-40,1068-wh);x.lineTo(wx+6,1048-wh);
      x.lineTo(wx+44,1068-wh+34);x.lineTo(wx+50,1068);x.closePath();x.fill();
      x.fillStyle='rgba(255,240,210,.22)';x.beginPath();
      x.moveTo(wx-40,1068-wh);x.lineTo(wx+6,1048-wh);x.lineTo(wx+16,970);
      x.lineTo(wx-24,982);x.closePath();x.fill();
      x.strokeStyle='rgba(50,40,28,.62)';x.lineWidth=4;
      for(let ry=1016;ry>1068-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}
      x.strokeStyle='#3d4a26';x.lineCap='round';x.lineWidth=9;
      x.beginPath();x.moveTo(wx-18,1060);
      x.quadraticCurveTo(wx+10,980,wx-12,900);x.stroke();
      x.fillStyle='#5d7a3a';
      for(let k=0;k<4;k++){x.beginPath();
        x.ellipse(wx-8+k*12,1010-k*42,15,7,k,0,7);x.fill()}}
    x.strokeStyle='#6e6252';x.lineCap='round';x.lineWidth=32;
    x.beginPath();x.moveTo(1530,842);x.quadraticCurveTo(1620,774,1712,856);x.stroke();
    x.strokeStyle='#3d4a26';x.lineWidth=10;
    x.beginPath();x.moveTo(1548,836);x.quadraticCurveTo(1620,790,1694,846);x.stroke();
    for(const[cx,cy,rot]of[[1472,1128,.4],[1768,1138,-.3],[1620,1176,.1]]){
      shadowE(cx,cy+18,74);x.save();x.translate(cx,cy);x.rotate(rot);
      x.fillStyle='#7d7260';x.fillRect(-74,-23,148,46);
      x.fillStyle='#94876e';x.fillRect(-74,-23,148,15);
      x.strokeStyle='rgba(50,40,28,.58)';x.lineWidth=4;
      for(let k=-50;k<68;k+=30){x.beginPath();x.moveTo(k,-23);x.lineTo(k,23);x.stroke()}
      x.restore()}
    shadowE(1620,1008,52);x.fillStyle='#5f5346';x.beginPath();
    x.moveTo(1586,1008);x.lineTo(1596,898);x.lineTo(1620,868);
    x.lineTo(1646,898);x.lineTo(1654,1008);x.closePath();x.fill();
    x.fillStyle='#7d7260';x.beginPath();x.arc(1620,908,24,0,7);x.fill();
    x.strokeStyle='#3d4a26';x.lineWidth=8;x.beginPath();
    x.moveTo(1600,940);x.quadraticCurveTo(1620,972,1642,942);x.stroke();
    x.fillStyle='rgba(190,255,170,.95)';x.beginPath();
    x.arc(1620,916,7+Math.sin(T*3)*1.6,0,7);x.fill();
    for(const bx of[1488,1752]){
      shadowE(bx,1038,38);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1016,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.4+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,992,15,28+8*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1020)<980)
      label(1620,742,'🏛️ تالار ویران ریشه‌پوش','#ffd75e',20,true);
  }};}
function rootShrine1184(){
  return{y:1620,x:1620,f:()=>{
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      const px=1620+Math.cos(a)*168,py=1540+Math.sin(a)*72;
      shadowE(px,py+12,34);x.fillStyle=k%2?'#6e6252':'#7d7260';
      x.beginPath();x.moveTo(px-24,py+12);x.lineTo(px-14,py-44-(k%3)*12);
      x.lineTo(px+16,py-52-(k%2)*14);x.lineTo(px+26,py+12);
      x.closePath();x.fill();
      x.fillStyle='rgba(190,255,170,.92)';x.beginPath();
      x.arc(px,py-50-(k%2)*10,4.5,0,7);x.fill()}
    shadowE(1620,1552,80);
    x.fillStyle='#5f5346';x.beginPath();x.ellipse(1620,1542,84,29,0,0,7);x.fill();
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=18;
    for(const side of[-1,1]){x.beginPath();
      x.moveTo(1620+side*58,1546);
      x.quadraticCurveTo(1620+side*88,1430,1620+side*28,1360);x.stroke()}
    x.lineWidth=13;x.beginPath();
    x.moveTo(1578,1384);x.quadraticCurveTo(1620,1338,1662,1384);x.stroke();
    x.fillStyle='#5d7a3a';
    for(let k=0;k<7;k++){const a=k/6*Math.PI;
      x.beginPath();x.ellipse(1620-Math.cos(a)*62,1470-Math.sin(a)*104,15,7,a,0,7);x.fill()}
    const f=.5+.5*Math.sin(T*2.6);
    x.fillStyle='rgba(255,150,70,.96)';x.beginPath();
    x.ellipse(1620,1488,15,27+7*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,236,180,.98)';x.beginPath();
    x.ellipse(1620,1496,7,15+4*f,0,0,7);x.fill();
    for(const bx of[1492,1748]){
      shadowE(bx,1598,36);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,1578,34,16,0,0,7);x.fill();
      const ff=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,1554,14,27+8*ff,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1540)<980)
      label(1620,1308,'🌿 زیارتگاه ریشهٔ کهن','#ffd75e',20,true);
  }};}
function rootBossGuardian1184(){
  return{y:606,x:1420,f:()=>{
    /* visible designed boss body at the throne, never name-only;
       painted atlas when ready, animated fallback while loading */
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(1,5,9),slot:9,
        x:1420,y:606,dir:-1,state:'idle',phase:T*.16,alert:0,atkT:0});
    }
  }};}
const TREES1184=[[220,420,.95],[700,360,.85],[1880,420,.95],
 [240,980,.9],[1880,980,.9],[620,1180,.75],[1220,1180,.78],
 [240,1420,.85],[760,1420,.68],[1280,1420,.7],[1880,1420,.9],
 [180,1780,.95],[700,1780,.85],[1340,1780,.85],[1880,1780,.95],
 [900,1560,.62],[1150,1500,.62],[420,900,.7],[620,900,.68],
 [1420,900,.68],[1680,700,.72],[560,1880,.8],[1500,1880,.8],
 [760,560,.7],[1280,560,.7]];
const ROCKS1184=[[360,700,.75],[700,700,.7],[1340,700,.7],[1880,700,.78],
 [240,1180,.72],[820,1040,.68],[1220,1040,.68],[1880,1180,.72],
 [820,1660,.68],[1220,1660,.68],[240,1660,.72],[1840,1660,.72]];
const LANTERNS1184=[[900,1740],[1150,1600],[900,1380],[1150,1220],
 [900,980],[1150,980],[900,700],[1150,700],[760,1580],[1280,1580]];
const WALLS5=[[240,760,820,820],[1228,760,1808,820],[240,1280,700,1340],[1348,1280,1808,1340]];
function ruinWall(w){
  return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
    shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
    for(let px=w[0];px<w[2];px+=76){
      const h=64+hash(px,w[1])*86;
      x.fillStyle=hash(px,3)<.5?'#6e6252':'#7f7260';
      x.fillRect(px,w[3]-h,72,h);
      x.fillStyle='rgba(255,230,190,.20)';x.fillRect(px,w[3]-h,72,13);
      x.strokeStyle='rgba(36,28,20,.6)';x.lineWidth=3;
      x.strokeRect(px+3,w[3]-h+16,66,34);x.strokeRect(px+3,w[3]-46,66,40);
      x.strokeStyle='#3d4a26';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px+12,w[3]-h+4);
      x.quadraticCurveTo(px+38,w[3]-h+52,px+22,w[3]-8);x.stroke();
      x.fillStyle='#5d7a3a';
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px+18+k*18,w[3]-h+26+k*26,12,6,k,0,7);x.fill()}
    }
  }};
}
function rootGate(){
  const inside=Math.abs(hero.x-1024)<150&&hero.y>660&&hero.y<900;
  return{y:880,x:1024,f:()=>{
    shadowE(1024,872,190);
    x.strokeStyle='#33241a';x.lineCap='round';
    for(const side of[-1,1]){
      x.lineWidth=42;x.beginPath();
      x.moveTo(1024+side*168,872);
      x.quadraticCurveTo(1024+side*196,650,1024+side*64,540);x.stroke();
      x.lineWidth=20;x.beginPath();
      x.moveTo(1024+side*150,740);
      x.quadraticCurveTo(1024+side*262,660,1024+side*238,540);x.stroke();
      x.lineWidth=15;
      for(const dx of[-52,0,52]){x.beginPath();
        x.moveTo(1024+side*168,862);
        x.quadraticCurveTo(1024+side*168+dx,896,1024+side*168+dx*1.7,916);x.stroke()}
    }
    x.lineWidth=30;x.beginPath();
    x.moveTo(936,566);x.quadraticCurveTo(1024,492,1112,566);x.stroke();
    x.fillStyle='#5d7a3a';
    for(let k=0;k<9;k++){const a=k/8*Math.PI;
      x.beginPath();x.ellipse(1024-Math.cos(a)*150,700-Math.sin(a)*168,17,8,a,0,7);x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    x.fillStyle='rgba(255,'+(140+Math.floor(60*f))+',60,.95)';
    x.beginPath();x.ellipse(1024,548,17,30+8*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,236,180,.98)';
    x.beginPath();x.ellipse(1024,556,8,17+5*f,0,0,7);x.fill();
    for(const side of[-1,1]){ /* hanging lanterns + vines, centre open */
      const lx=1024+side*132,ly=646+Math.sin(T*2+side)*5;
      x.strokeStyle='#33241a';x.lineWidth=5;x.beginPath();
      x.moveTo(1024+side*150,600);x.quadraticCurveTo(lx,622,lx,ly-24);x.stroke();
      const g=x.createRadialGradient(lx,ly,3,lx,ly,54);
      g.addColorStop(0,'rgba(255,210,130,.72)');g.addColorStop(1,'rgba(255,170,80,0)');
      x.fillStyle=g;x.beginPath();x.arc(lx,ly,54,0,7);x.fill();
      x.strokeStyle='#2e2418';x.lineWidth=5;x.strokeRect(lx-16,ly-22,32,42);
      x.fillStyle='rgba(255,224,160,.96)';x.fillRect(lx-11,ly-17,22,32);
      x.strokeStyle='#3d4a26';x.lineWidth=7;x.beginPath();
      x.moveTo(1024+side*178,860);
      x.quadraticCurveTo(1024+side*214,720,1024+side*170,590);x.stroke();}
    for(let k=0;k<7;k++){const rise=((T*46+k*31)%96);
      x.fillStyle='rgba(255,180,90,.88)';x.beginPath();
      x.arc(1024+Math.sin(k*7+T*2)*34,548-rise,2.8,0,7);x.fill()}
    if(inside)label(1024,462,'🌳 دروازه ریشه‌پوش','#ffd75e',20,true);
  }};
}
function towerClimb(){
  const climbing=hero.x>300&&hero.x<520&&hero.y>380&&hero.y<820;
  return{y:820,x:410,f:()=>{
    shadowE(410,812,170);
    x.fillStyle='#6e6252';x.beginPath();
    x.moveTo(268,820);x.lineTo(306,470);x.lineTo(410,404);
    x.lineTo(524,462);x.lineTo(552,820);x.closePath();x.fill();
    x.fillStyle='#7f7260';x.beginPath();x.ellipse(414,452,116,38,0,0,7);x.fill();
    x.strokeStyle='rgba(36,28,20,.55)';x.lineWidth=4;
    for(let py=520;py<800;py+=58){x.beginPath();
      x.moveTo(292+(py-520)*-.04,py);x.lineTo(540-(py-520)*.03,py);x.stroke()}
    /* broken stair treads up the front */
    for(let k=0;k<7;k++){const py=768-k*46,px=352+(k%2)*72;
      x.fillStyle='#94876e';x.fillRect(px-58,py,116,20);
      x.fillStyle='rgba(255,230,190,.25)';x.fillRect(px-58,py,116,6);
      x.strokeStyle='#3d4a26';x.lineWidth=7;x.lineCap='round';
      x.beginPath();x.moveTo(px+44,py+4);
      x.quadraticCurveTo(px+70,py-30,px+52,py-58);x.stroke()}
    x.fillStyle='rgba(255,210,130,.95)';x.fillRect(386,512,48,62);
    x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(386,512,48,62);
    x.beginPath();x.moveTo(410,512);x.lineTo(410,574);x.stroke();
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=13;
    x.beginPath();x.moveTo(300,812);x.quadraticCurveTo(360,700,330,560);x.stroke();
    x.beginPath();x.moveTo(536,812);x.quadraticCurveTo(486,690,522,548);x.stroke();
    x.strokeStyle='#3d2c18';x.lineWidth=7;x.beginPath();
    x.moveTo(410,404);x.lineTo(410,356);x.stroke();
    const wave=Math.sin(T*3.2)*8;
    x.fillStyle='#5d7a3a';x.beginPath();x.moveTo(410,358);
    x.quadraticCurveTo(462,350+wave,492,368+wave);
    x.quadraticCurveTo(456,382,410,386);x.closePath();x.fill();
    if(climbing){
      x.fillStyle='rgba(215,205,180,.65)';
      for(let k=0;k<5;k++){const dy=((T*78+k*41)%88);
        x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*24,hero.y+20+dy*.35,6,3.4,0,0,7);x.fill()}
      label(410,356,'🧗 برج شکسته ویرانه','#ffd75e',19,true);
    }
  }};
}
function bossArena(){
  return{y:620,x:1420,f:()=>{
    shadowE(1420,612,250);
    x.fillStyle='#54483a';x.beginPath();x.ellipse(1420,560,252,96,0,0,7);x.fill();
    x.strokeStyle='#c9a44a';x.lineWidth=7;
    x.beginPath();x.ellipse(1420,560,226,82,0,0,7);x.stroke();
    x.strokeStyle='rgba(255,120,50,.55)';x.lineWidth=4;
    x.beginPath();x.ellipse(1420,560,188,64,0,0,7);x.stroke();
    /* root throne north of arena */
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=26;
    for(const side of[-1,1]){x.beginPath();
      x.moveTo(1420+side*86,520);
      x.quadraticCurveTo(1420+side*130,380,1420+side*44,300);x.stroke()}
    x.fillStyle='#4e3e30';x.fillRect(1362,452,116,76);
    x.fillStyle='#c9a44a';x.beginPath();x.arc(1420,486,17,0,7);x.fill();
    for(let k=0;k<12;k++){const a=k/12*Math.PI*2;
      const px=1420+Math.cos(a)*226,py=560+Math.sin(a)*82;
      x.fillStyle=k%2?'#c9a44a':'#8fae5a';x.beginPath();
      x.arc(px,py,5+Math.sin(T*3+k)*1.4,0,7);x.fill()}
    for(const[px,py]of[[1196,500],[1644,500],[1196,628],[1644,628]]){
      shadowE(px,py+14,42);x.fillStyle='#5f5346';x.beginPath();
      x.moveTo(px-30,py+14);x.lineTo(px-20,py-92);x.lineTo(px+8,py-112);
      x.lineTo(px+28,py-84);x.lineTo(px+32,py+14);x.closePath();x.fill();
      x.strokeStyle='#3d4a26';x.lineCap='round';x.lineWidth=7;
      x.beginPath();x.moveTo(px-12,py+8);
      x.quadraticCurveTo(px+12,py-42,px-6,py-88);x.stroke();
      x.fillStyle='rgba(190,255,170,.92)';x.beginPath();
      x.arc(px,py-96,5,0,7);x.fill()}
    for(const bx of[1260,1580]){
      shadowE(bx,646,38);x.fillStyle='#33241a';x.beginPath();
      x.ellipse(bx,626,36,17,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
      x.ellipse(bx,600,15,29+8*f,0,0,7);x.fill()}
    x.strokeStyle='#33241a';x.lineCap='round';x.lineWidth=17;
    for(const side of[-1,1]){x.beginPath();
      x.moveTo(1420+side*96,528);
      x.quadraticCurveTo(1420+side*210,430,1420+side*246,330);x.stroke();
      x.fillStyle='#5d7a3a';
      for(let k=0;k<4;k++){x.beginPath();
        x.ellipse(1420+side*(150+k*28),470-k*38,17,8,side*.5,0,7);x.fill()}}
    if(dist(hero.x,hero.y,1420,560)<980)
      label(1420,262,'👑 میدان نگهبان واپسین ریشه‌پوش','#ffd75e',20,true);
  }};
}
const T5=[[700,1040,1],[1560,1040,.95],[420,1560,1.05],[1620,1580,1]];
AREAS.z1_5={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62)return true;
    for(const w of WALLS5)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
    if(dist(px,py,856,840)<52||dist(px,py,1192,840)<52)return true; /* gate roots */
    if(px>268&&px<552&&py>404&&py<820){
      const corridor=px>318&&px<506,top=py<500&&px>300&&px<530;
      if(!corridor&&!top)return true;
    }
    if(dist(px,py,1420,486)<66)return true; /* throne */
    if(dist(px,py,1420,606)<58)return true; /* visible boss guardian */
    for(const t of T5)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const t of TREES1184)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    for(const r of ROCKS1184)if(dist(px,py,r[0],r[1])<52*r[2])return true;
    for(const l of LANTERNS1184)if(dist(px,py,l[0],l[1])<20)return true;
    if(dist(px,py,310,1470)<88||dist(px,py,550,1458)<88||
       dist(px,py,430,1532)<48)return true;
    for(const c of[[218,1572],[262,1592],[648,1568],[188,1508],[678,1500]])
      if(dist(px,py,c[0],c[1])<40)return true;
    for(const wx of[1428,1530,1712,1814])
      if(Math.abs(px-wx)<52&&py>820&&py<1080)return true;
    if(dist(px,py,1620,970)<46||dist(px,py,1488,1016)<38||
       dist(px,py,1752,1016)<38)return true;
    if(dist(px,py,1620,1532)<82)return true;
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
      if(dist(px,py,1620+Math.cos(a)*168,1540+Math.sin(a)*72)<26)return true}
    if(dist(px,py,1492,1578)<38||dist(px,py,1748,1578)<38)return true;
    for(const px2 of[1196,1644])for(const py2 of[500,628])
      if(dist(px,py,px2,py2)<38)return true;
    if(dist(px,py,1260,626)<38||dist(px,py,1580,626)<38)return true;
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#3d3226','rgba(88,72,50,.55)','rgba(56,46,34,.6)',null);
    richRootDetail1184(cam);
    WALLS5.forEach(w=>ents.push(ruinWall(w)));
    ents.push(rootGate(),towerClimb(),bossArena(),rootBossGuardian1184(),
      rootCamp1184(),rootHall1184(),rootShrine1184(),
      shrine(700,1480),
      signPost(900,1460,'ویرانه‌های ریشه‌پوش — دروازه ریشه‌ای ↑'),
      signPost(600,900,'برج شکسته ↖'),
      signPost(760,1580,'اردوگاه ریشه‌پیمایان ↙'),
      signPost(1280,1580,'زیارتگاه ریشهٔ کهن ↘'),
      signPost(1280,1080,'تالار ویران ریشه‌پوش ↗'),
      signPost(1280,700,'میدان نگهبان واپسین ↗'));
    TREES1184.forEach((t,k)=>ents.push(rootTree1184(t[0],t[1],t[2],k*1.37+57)));
    ROCKS1184.forEach((r,k)=>ents.push(rootRock1184(r[0],r[1],r[2],k+47)));
    LANTERNS1184.forEach((l,k)=>ents.push(ashLantern1182(l[0],l[1],k*1.9+11)));
    VENTS.forEach((v,k)=>ents.push(vent(v[0]+500,v[1]+300,k*3.1+6)));
  }
};


/* v1164 region2 Echo Swamp all5: boardwalk, rope sway bridge,
   lily stepping, mud climb, echo boss arena. Separate entities. */
function swampPool(px,py,rx,seed){return{y:py+rx*.4,x:px,f:()=>{
  shadowE(px,py+rx*.42,rx+16);
  x.fillStyle='#243d33';x.beginPath();x.ellipse(px,py,rx+20,rx*.54+12,0,0,7);x.fill();
  const g=x.createRadialGradient(px-rx*.3,py-12,8,px,py,rx);
  g.addColorStop(0,'#4f8f7d');g.addColorStop(.65,'#2f665c');g.addColorStop(1,'#1d463f');
  x.fillStyle=g;x.beginPath();x.ellipse(px,py,rx,rx*.5,0,0,7);x.fill();
  x.strokeStyle='rgba(190,240,220,.55)';x.lineWidth=3.4;
  for(let k=0;k<3;k++){const ph=(T*.35+k*.33+seed)%1;
    x.beginPath();x.ellipse(px+Math.sin(seed+k*4)*rx*.4,py,12+ph*rx*.55,4+ph*rx*.2,0,0,7);x.stroke()}
  x.strokeStyle='#527a3e';x.lineCap='round';x.lineWidth=6;
  for(let j=-3;j<4;j++){const sway=Math.sin(T*1.9+seed+j)*6;
    x.beginPath();x.moveTo(px+j*rx*.24,py+rx*.34);
    x.quadraticCurveTo(px+j*rx*.24+sway,py-rx*.28,px+j*rx*.24+sway*1.8,py-rx*.62);x.stroke();
    x.fillStyle='#7a5a38';x.beginPath();x.ellipse(px+j*rx*.24+sway*1.8,py-rx*.66,6,15,sway*.04,0,7);x.fill()}
  x.fillStyle='rgba(220,255,235,.8)';
  for(let k=0;k<4;k++){const rise=((T*24+k*29+seed*19)%52);
    x.beginPath();x.arc(px+Math.sin(seed+k*7+T)*rx*.5,py-8-rise,3,0,7);x.fill()}
}}}
function willow(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+10,66*s);
  x.strokeStyle='#3d3326';x.lineCap='round';x.lineWidth=30*s;
  x.beginPath();x.moveTo(px,py+8);x.quadraticCurveTo(px+16*s,py-92*s,px-8*s,py-176*s);x.stroke();
  x.lineWidth=12*s;
  for(const dx of[-52,-16,22,54]){x.beginPath();x.moveTo(px,py-4);
    x.quadraticCurveTo(px+dx*s*.65,py+10,px+dx*s,py+18);x.stroke()}
  for(let k=0;k<15;k++){const dx=(k-7)*15*s,sway=Math.sin(T*1.5+seed+k)*9;
    x.strokeStyle=k%3?'rgba(74,122,72,.92)':'rgba(112,158,88,.92)';x.lineWidth=7*s;
    x.beginPath();x.moveTo(px+dx*.45,py-196*s+Math.abs(k-7)*7*s);
    x.quadraticCurveTo(px+dx+sway,py-128*s,px+dx*1.12+sway*1.6,py-58*s-Math.abs(k-7)*-4*s);x.stroke()}
  x.fillStyle='rgba(190,230,170,.75)';
  for(let k=0;k<7;k++){x.beginPath();x.arc(px+(k-3)*30*s,py-(188-Math.abs(k-3)*12)*s,9*s,0,7);x.fill()}
}}}
function lanternPost(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+8,30);
  x.fillStyle='#4c3a28';x.fillRect(px-6,py-118,12,124);
  x.fillRect(px-28,py-126,56,10);
  const f=.5+.5*Math.sin(T*2.6+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(150,255,214,'+(.14+.12*f)+')';
    x.beginPath();x.arc(px,py-92,44,0,7);x.fill()} /* v1208 FPS flat lantern glow */
  else{const g=x.createRadialGradient(px,py-92,3,px,py-92,58);
  g.addColorStop(0,'rgba(170,255,220,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(120,220,190,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-92,58,0,7);x.fill()}
  x.strokeStyle='#2e2418';x.lineWidth=5;x.strokeRect(px-17,py-112,34,42);
  x.fillStyle='rgba(190,255,226,.95)';x.fillRect(px-12,py-107,24,32);
}}}

/* v1185 Whispering Reedbed main environment: Eron saw simple
   ground and monsters disappeared. Dense willow/reed swamp,
   boardwalk spurs to camp, sunken ruins, echo shrine and watch
   hut; every landmark/prop is a separate depth entity with
   foundation/contact/exact footprint. Boardwalk and spur centres
   stay open, pools beside them stay closed. */
function richReedDetail1185(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1720],[1280,1680],[1480,1660]]);
  ashPathStones(cam,[[900,1400],[700,1460],[560,1500]]);
  ashPathStones(cam,[[1080,600],[1300,560],[1460,560]]);
  ashPathStones(cam,[[860,880],[640,920],[500,980]]);
  ashPathStones(cam,[[300,1180],[300,1500],[360,1700]]);
  ashPathStones(cam,[[1760,1180],[1760,1500],[1700,1700]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+53,gy/s+71),px=gx+22+h*70,py=gy+24+hash(gy,gx+43)*68;
    if(h<.30){x.strokeStyle='rgba(82,138,88,.95)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.8+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-34,px+k*16+sway*1.7,py-62+Math.abs(k)*6);x.stroke();
        x.fillStyle='#8a6a42';x.beginPath();
        x.ellipse(px+k*16+sway*1.7,py-66+Math.abs(k)*6,4.6,11,sway*.03,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(32,74,66,.55)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(170,240,220,.42)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){const ph=(T*.3+k*.33+h)%1;
        x.beginPath();x.ellipse(px,py,10+ph*44,3+ph*13,0,0,7);x.stroke()}
      for(let k=0;k<4;k++){const lx=px-34+k*22,ly=py+((k*13)%15)-7;
        x.fillStyle=k%2?'#3f7a4e':'#548c58';x.beginPath();
        x.ellipse(lx,ly,14,7,k*.8,0,7);x.fill();
        if(k===1){x.fillStyle='#e8a8c8';x.beginPath();x.arc(lx,ly-5,5,0,7);x.fill()}}
    }else if(h<.68){x.fillStyle='rgba(96,78,54,.34)';x.beginPath();
      x.ellipse(px,py,52,19,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6a60':'#718276';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
    }else if(h<.84){for(let k=0;k<6;k++){
        const fx=px-28+hash(k,px+9)*58,fy=py-14+hash(py,k+4)*32;
        x.strokeStyle='#4d7a4a';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#b8e6d8','#e8a8c8','#f2ead8','#9ad8e8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#4a8a7a':'#7a9a5a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(170,255,220,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* mist motes and fireflies */
    const px=vx+((hash(k,97)*cam.viewW+T*(10+k%5*3))%(cam.viewW+80))-40;
    const py=vy+((hash(k,103)*cam.viewH+Math.sin(T+k)*18)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,240,220,.42)':'rgba(220,255,170,.85)';
    x.beginPath();x.arc(px,py,k%3?2.4:3,0,7);x.fill();}
}
function swampRock1185(px,py,s,seed){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+10,58*s);
    x.fillStyle='#4c5a52';x.beginPath();
    x.moveTo(px-58*s,py+12);x.lineTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-80*s);
    x.lineTo(px+48*s,py-44*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
    x.fillStyle='#687a6c';x.beginPath();
    x.moveTo(px-38*s,py-52*s);x.lineTo(px+4*s,py-80*s);x.lineTo(px+20*s,py-14*s);
    x.lineTo(px-22*s,py-7*s);x.closePath();x.fill();
    x.fillStyle='rgba(82,138,88,.78)';x.beginPath();
    x.ellipse(px-8*s,py-50*s,31*s,13*s,-.25,0,7);x.fill();
    x.strokeStyle='#3f6b4a';x.lineCap='round';x.lineWidth=6*s;
    for(const dx of[-42,38]){x.beginPath();x.moveTo(px+dx*s,py+10);
      x.quadraticCurveTo(px+dx*s+8,py-30*s,px+dx*s-4,py-58*s);x.stroke()}
    x.fillStyle='rgba(170,255,220,.9)';
    x.beginPath();x.arc(px+16*s,py-38*s,3.4*s,0,7);x.fill();
  }};}
function reedCamp1185(){
  return{y:1660,x:1620,f:()=>{
    shadowE(1620,1658,254);
    x.fillStyle='rgba(110,88,58,.46)';x.beginPath();
    x.ellipse(1620,1626,256,88,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[1500,1582,1],[1740,1570,-1]]){
      shadowE(tx,ty+56,106);
      x.fillStyle='#5d6b4a';x.beginPath();
      x.moveTo(tx-106,ty+56);x.lineTo(tx,ty-120);x.lineTo(tx+106,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#46543a';x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx+106,ty+56);x.lineTo(tx+18,ty+56);
      x.closePath();x.fill();
      x.fillStyle='#14201a';x.beginPath();
      x.moveTo(tx-34*flip,ty+56);x.lineTo(tx,ty-36);x.lineTo(tx+34*flip,ty+56);
      x.closePath();x.fill();
      x.strokeStyle='#3d3326';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-120);x.lineTo(tx,ty-152);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#4f8f7d';x.beginPath();x.moveTo(tx,ty-152);
      x.quadraticCurveTo(tx+44*flip,ty-144+wave,tx+62*flip,ty-128+wave);
      x.quadraticCurveTo(tx+30*flip,ty-122,tx,ty-118);x.closePath();x.fill();}
    shadowE(1620,1644,70);
    x.fillStyle='#2c3a34';x.beginPath();x.ellipse(1620,1636,58,24,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(1620+Math.cos(a)*34,1638+Math.sin(a)*12);
      x.lineTo(1620-Math.cos(a)*30,1632-Math.sin(a)*10);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(1620,1612,24,42+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(1620,1622,11,24+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=17;
    x.beginPath();x.moveTo(1512,1688);x.lineTo(1712,1698);x.stroke();
    for(const[cx,cy]of[[1408,1672],[1452,1692],[1838,1668]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[1378,1608],[1868,1600]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,1620,1620)<980)
      label(1620,1408,'⛺ اردوگاه نیزارپیمایان','#c9ffe4',20,true);
  }};}
function reedRuins1185(){
  return{y:620,x:430,f:()=>{
    shadowE(430,618,270);
    x.fillStyle='rgba(96,110,92,.42)';x.beginPath();
    x.ellipse(430,586,272,86,0,0,7);x.fill();
    for(const[wx,wh]of[[238,176],[340,238],[522,220],[624,156]]){
      shadowE(wx,588,58);x.fillStyle='#5d6a60';x.beginPath();
      x.moveTo(wx-48,588);x.lineTo(wx-40,588-wh);x.lineTo(wx+6,568-wh);
      x.lineTo(wx+44,588-wh+34);x.lineTo(wx+50,588);x.closePath();x.fill();
      x.fillStyle='rgba(190,240,220,.22)';x.beginPath();
      x.moveTo(wx-40,588-wh);x.lineTo(wx+6,568-wh);x.lineTo(wx+16,490);
      x.lineTo(wx-24,502);x.closePath();x.fill();
      x.strokeStyle='rgba(24,38,34,.62)';x.lineWidth=4;
      for(let ry=536;ry>588-wh+36;ry-=44){x.beginPath();
        x.moveTo(wx-42,ry);x.lineTo(wx+44,ry-8);x.stroke()}
      x.strokeStyle='#3f6b4a';x.lineCap='round';x.lineWidth=9;
      x.beginPath();x.moveTo(wx-18,588-wh+16);
      x.quadraticCurveTo(wx+22,588-wh+92,wx-8,576);x.stroke();
      x.fillStyle='#6f9a62';
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(wx-8+k*16,588-wh+52+k*36,13,7,k,0,7);x.fill()}}
    x.strokeStyle='#687a6c';x.lineWidth=30;x.lineCap='round';
    x.beginPath();x.moveTo(340,430);x.quadraticCurveTo(430,352,522,438);x.stroke();
    x.strokeStyle='rgba(190,240,220,.35)';x.lineWidth=8;
    x.beginPath();x.moveTo(348,418);x.quadraticCurveTo(430,348,514,426);x.stroke();
    shadowE(430,592,58);
    x.fillStyle='#54665c';x.beginPath();
    x.moveTo(398,592);x.lineTo(408,470);x.lineTo(430,438);
    x.lineTo(454,470);x.lineTo(464,592);x.closePath();x.fill();
    x.fillStyle='#7a8a7c';x.beginPath();x.arc(430,428,24,0,7);x.fill();
    x.fillStyle='rgba(170,255,220,.95)';
    x.beginPath();x.arc(422,426,4,0,7);x.arc(440,426,4,0,7);x.fill();
    for(const bx of[292,568]){shadowE(bx,596,40);
      x.fillStyle='#3d3326';x.beginPath();x.ellipse(bx,584,34,18,0,0,7);x.fill();
      const f=.5+.5*Math.sin(T*4+bx);
      x.fillStyle='rgba(110,230,190,.95)';x.beginPath();
      x.ellipse(bx,562,14,27+7*f,0,0,7);x.fill();
      x.fillStyle='rgba(230,255,240,.98)';x.beginPath();
      x.ellipse(bx,570,6,15+4*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,430,560)<980)
      label(430,318,'🏛 ویرانهٔ غرق‌شدهٔ نیزار','#c9ffe4',20,true);
  }};}
function reedShrine1185(){
  return{y:620,x:1620,f:()=>{
    shadowE(1620,618,238);
    x.fillStyle='rgba(96,110,92,.40)';x.beginPath();
    x.ellipse(1620,588,240,82,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
      px=1620+Math.cos(a)*178,py=588+Math.sin(a)*58,h=76+((k*37)%54);
      shadowE(px,py+8,34);x.fillStyle=k%2?'#54665c':'#687a6c';
      x.beginPath();x.moveTo(px-24,py+8);x.lineTo(px-16,py-h);
      x.lineTo(px+8,py-h-16);x.lineTo(px+24,py+8);x.closePath();x.fill();
      x.fillStyle='rgba(170,255,220,.30)';x.beginPath();
      x.moveTo(px-16,py-h);x.lineTo(px+8,py-h-16);x.lineTo(px+12,py-28);
      x.lineTo(px-10,py-22);x.closePath();x.fill()}
    shadowE(1620,596,76);
    x.fillStyle='#46584e';x.beginPath();x.ellipse(1620,586,82,28,0,0,7);x.fill();
    x.fillStyle='#5d7264';x.fillRect(1568,512,104,66);
    x.fillStyle='#718276';x.fillRect(1554,496,132,22);
    for(const[dx,h]of[[-34,92],[0,132],[34,104]]){
      const g=x.createLinearGradient(1620+dx,496-h,1620+dx,496);
      g.addColorStop(0,'rgba(220,255,240,.98)');g.addColorStop(1,'rgba(70,190,160,.9)');
      x.fillStyle=g;x.beginPath();x.moveTo(1620+dx-17,496);
      x.lineTo(1620+dx,496-h);x.lineTo(1620+dx+17,496);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    const g=x.createRadialGradient(1620,430,4,1620,430,120);
    g.addColorStop(0,'rgba(170,255,220,'+(.42+.28*f)+')');
    g.addColorStop(1,'rgba(120,220,190,0)');
    x.fillStyle=g;x.beginPath();x.arc(1620,430,120,0,7);x.fill();
    x.strokeStyle='rgba(190,240,220,.55)';x.lineWidth=3.4;
    for(let k=0;k<2;k++){const ph=(T*.4+k*.5)%1;
      x.beginPath();x.ellipse(1620,452,30+ph*118,11+ph*38,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,1620,560)<980)
      label(1620,318,'✦ زیارتگاه پژواک نیزار','#c9ffe4',20,true);
  }};}
function reedWatch1185(){
  return{y:1080,x:360,f:()=>{
    shadowE(360,1078,190);
    x.fillStyle='rgba(110,88,58,.42)';x.beginPath();
    x.ellipse(360,1048,192,66,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
      x.beginPath();x.moveTo(360+dx,1048+dy);x.lineTo(360+dx*.82,872);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();
      x.ellipse(360+dx,1054+dy,24,11,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(272,1006);x.lineTo(448,926);x.stroke();
    x.beginPath();x.moveTo(448,1006);x.lineTo(272,926);x.stroke();
    shadowE(360,884,142);
    x.fillStyle='#5d4a2e';x.fillRect(238,724,244,164);
    x.fillStyle='#6e5a38';x.fillRect(238,724,244,26);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=270;px<482;px+=42){x.beginPath();
      x.moveTo(px,750);x.lineTo(px,888);x.stroke()}
    x.fillStyle='#2c4638';x.beginPath();
    x.moveTo(208,736);x.lineTo(360,612);x.lineTo(512,736);
    x.lineTo(470,760);x.lineTo(360,664);x.lineTo(250,760);x.closePath();x.fill();
    x.fillStyle='#3d5f4a';x.beginPath();
    x.moveTo(360,612);x.lineTo(512,736);x.lineTo(470,760);
    x.lineTo(360,664);x.closePath();x.fill();
    x.fillStyle='#17241e';x.fillRect(326,772,68,116);
    x.fillStyle='rgba(190,255,226,.95)';x.fillRect(258,770,42,52);
    x.fillRect(420,770,42,52);
    x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(258,770,42,52);x.strokeRect(420,770,42,52);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-28,28]){x.beginPath();
      x.moveTo(360+dx,1084);x.lineTo(360+dx,888);x.stroke()}
    for(let py=918;py<1080;py+=36){x.beginPath();
      x.moveTo(332,py);x.lineTo(388,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(360,612);x.lineTo(360,552);x.stroke();
    const wave=Math.sin(T*3.2)*7;
    x.fillStyle='#4f8f7d';x.beginPath();x.moveTo(360,552);
    x.quadraticCurveTo(404,560+wave,424,578+wave);
    x.quadraticCurveTo(392,586,360,582);x.closePath();x.fill();
    if(dist(hero.x,hero.y,360,1010)<980)
      label(360,520,'🛖 کلبهٔ دیده‌بانی نیزار','#c9ffe4',20,true);
  }};}
const SPURS1185=[[[940,1580],[1240,1640],[1360,1660]],
 [[860,1320],[640,1420],[500,1500]],
 [[1020,700],[1280,620],[1380,620]],
 [[880,900],[620,980],[500,1020]]];
const TREES1185=[[220,420,1],[620,360,.9],[1320,360,.9],[1880,420,.95],
 [240,760,.85],[1880,760,.9],[240,1320,.9],[1880,1320,.85],
 [620,1620,.8],[760,1180,.75],[1280,1180,.8],[1420,1620,.75],
 [700,240,.8],[1360,240,.8],[300,1820,.9],[1740,1820,.9],
 [560,900,.7],[1480,900,.7],[760,760,.7],[1280,760,.7],
 [420,1180,.65],[1620,1180,.65],[900,1820,.7],[1160,1820,.7],
 [180,1040,.75],[1860,1040,.75]];
const ROCKS1185=[[620,700,.8],[1420,700,.85],[240,700,.75],[1880,700,.8],
 [700,240,.7],[1360,240,.75],[560,1180,.7],[1560,1180,.7],
 [420,1820,.8],[1620,1820,.8],[820,1620,.65],[1220,1500,.65],
 [300,1500,.7],[1740,1500,.7]];
const LANTERNS1185=[[700,1510],[1240,1220],[700,930],[1240,650],
 [900,1720],[1150,1560],[900,1380],[1150,1040],[900,860],[1150,500],
 [560,1660],[1480,1660]];
const POOLS1185=[[760,1040,86],[1280,1040,86],[760,500,78]];
const WALK1=[[1024,1760],[830,1450],[1100,1160],[860,880],[1080,600],[1024,360]];
function onWalk1(px,py){for(let k=0;k<WALK1.length-1;k++)if(distSeg(px,py,WALK1[k],WALK1[k+1])<66)return true;
  for(const sp of SPURS1185)for(let k=0;k<sp.length-1;k++)
    if(distSeg(px,py,sp[k],sp[k+1])<54)return true;return false}
function boardwalk(){const on=onWalk1(hero.x,hero.y);return{y:1760,x:1024,f:()=>{
  for(let k=0;k<WALK1.length-1;k++){const a=WALK1[k],b=WALK1[k+1];
    const len=dist(a[0],a[1],b[0],b[1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    x.save();x.translate(a[0],a[1]);x.rotate(ang);
    shadowE(len/2,26,len/2);
    x.fillStyle='#5d4630';x.fillRect(0,-48,len,96);
    for(let px=8;px<len;px+=46){x.fillStyle=(px/46)%2?'#775a3c':'#6b4f34';
      x.fillRect(px,-44,40,88);
      x.strokeStyle='rgba(38,26,16,.65)';x.lineWidth=3;x.strokeRect(px,-44,40,88);
      x.fillStyle='#3a2a1c';x.beginPath();x.arc(px+8,-32,3.4,0,7);x.arc(px+32,32,3.4,0,7);x.fill()}
    x.strokeStyle='#8a6c48';x.lineWidth=9;x.lineCap='round';
    x.beginPath();x.moveTo(0,-52);x.lineTo(len,-52);x.stroke();
    x.beginPath();x.moveTo(0,52);x.lineTo(len,52);x.stroke();
    for(let px=30;px<len;px+=150)for(const sy of[-52,52]){
      x.fillStyle='#4c3624';x.fillRect(px-7,sy-28,14,58);
      x.beginPath();x.ellipse(px,sy+34,16,8,0,0,7);x.fill()}
    x.restore()}
  for(const sp of SPURS1185)for(let k=0;k<sp.length-1;k++){
    const a=sp[k],b=sp[k+1],len=dist(a[0],a[1],b[0],b[1]),
      ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    x.save();x.translate(a[0],a[1]);x.rotate(ang);
    shadowE(len/2,22,len/2);
    x.fillStyle='#5d4630';x.fillRect(0,-40,len,80);
    for(let px=8;px<len;px+=42){x.fillStyle=(px/42)%2?'#775a3c':'#6b4f34';
      x.fillRect(px,-37,36,74);
      x.strokeStyle='rgba(38,26,16,.65)';x.lineWidth=3;x.strokeRect(px,-37,36,74)}
    x.strokeStyle='#8a6c48';x.lineWidth=8;x.lineCap='round';
    x.beginPath();x.moveTo(0,-44);x.lineTo(len,-44);x.stroke();
    x.beginPath();x.moveTo(0,44);x.lineTo(len,44);x.stroke();
    x.restore()}
  if(on)label(1024,hero.y-150,'🪵 گذرگاه چوبی نیزار','#c9ffe4',19,true);
}}}
const POOL1=[[520,1320,150],[1500,1260,170],[560,720,145],[1520,680,160],[1024,980,120]];
const WIL1=[[320,500,1],[1720,460,.95],[360,1620,1.05],[1680,1640,1]];
const LAMP1=[[700,1510],[1240,1220],[700,930],[1240,650]];
AREAS.z2_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(!onWalk1(px,py)){
    for(const p of POOL1)if(((px-p[0])/(p[2]+14))**2+((py-p[1])/(p[2]*.52+10))**2<1)return true;
    for(const p of POOLS1185)if(((px-p[0])/(p[2]+14))**2+((py-p[1])/(p[2]*.52+10))**2<1)return true;
  }
  for(const t of WIL1)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1185)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1185)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1185)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of[[1408,1672],[1452,1692],[1838,1668],[1378,1608],[1868,1600]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-1620)/238)**2+((py-1610)/72)**2<1)return true; /* camp */
  for(const wx of[238,340,522,624])
    if(Math.abs(px-wx)<52&&py>350&&py<592)return true; /* ruins walls */
  if(dist(px,py,430,560)<52)return true; /* ruins statue */
  if(((px-1620)/196)**2+((py-574)/66)**2<1)return true; /* shrine ring */
  if(px>238&&px<482&&py>724&&py<1092)return true; /* watch hut+stilts */
  return false},
 draw(cam,ents){groundGen(cam,'#2c4638','rgba(62,102,78,.55)','rgba(38,70,54,.62)',()=>true);
  richReedDetail1185(cam);
  POOL1.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*1.8)));
  POOLS1185.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*2.3+7)));
  ents.push(boardwalk(),signPost(900,1640,'نیزار نجواگر — روی گذرگاه چوبی بمان'),
    signPost(1220,470,'صدای ناقوس از مه ↑'),
    signPost(1240,1740,'اردوگاه نیزارپیمایان →'),
    signPost(640,700,'ویرانهٔ غرق‌شده ←'),
    signPost(1400,700,'زیارتگاه پژواک →'),
    signPost(620,1080,'کلبهٔ دیده‌بانی ←'));
  WIL1.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.1)));
  TREES1185.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*1.37+31)));
  ROCKS1185.forEach((r,k)=>ents.push(swampRock1185(r[0],r[1],r[2],k+23)));
  LANTERNS1185.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.9)));
  ents.push(reedCamp1185(),reedRuins1185(),reedShrine1185(),reedWatch1185());
 }};

/* v1186 Sunken Ruins main environment: echo canal and rope bridge
   kept, dense willow/moss swamp around them, camp, echo shrine
   and watch hut as separate depth entities with foundation,
   contact shadow and exact footprint. Canal beside the bridge,
   sunken walls and landmark footprints stay closed; bridge centre,
   wall gaps and branch-path centres stay open. */
function richSunkenDetail1186(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1460],[1024,1260]]);
  ashPathStones(cam,[[1024,820],[1024,620],[1024,420]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[1130,500],[1280,470],[1400,460]]);
  ashPathStones(cam,[[920,1480],[760,1480],[650,1480]]);
  ashPathStones(cam,[[1130,560],[1280,560],[1400,560]]);
  ashPathStones(cam,[[920,430],[760,430],[560,430]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+67,gy/s+83),px=gx+22+h*70,py=gy+24+hash(gy,gx+59)*68;
    if(py>890&&py<1190)continue; /* echo canal owns this band */
    if(h<.28){x.strokeStyle='rgba(76,130,82,.95)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-32,px+k*16+sway*1.7,py-58+Math.abs(k)*6);x.stroke();
        x.fillStyle='#7a5c38';x.beginPath();
        x.ellipse(px+k*16+sway*1.7,py-62+Math.abs(k)*6,4.4,10,sway*.03,0,7);x.fill()}
    }else if(h<.48){x.fillStyle='rgba(30,70,62,.52)';x.beginPath();
      x.ellipse(px,py,56,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(170,240,220,.45)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){const ph=(T*.32+k*.33+h)%1;
        x.beginPath();x.ellipse(px,py,9+ph*42,3+ph*12,0,0,7);x.stroke()}
      for(let k=0;k<4;k++){const lx=px-32+k*21,ly=py+((k*13)%15)-7;
        x.fillStyle=k%2?'#3f7a4e':'#548c58';x.beginPath();
        x.ellipse(lx,ly,13,6.5,k*.8,0,7);x.fill();
        if(k===2){x.fillStyle='#e8a8c8';x.beginPath();x.arc(lx,ly-5,4.6,0,7);x.fill()}}
    }else if(h<.66){x.fillStyle='rgba(92,74,50,.34)';x.beginPath();
      x.ellipse(px,py,52,19,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6a60':'#718276';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
      x.strokeStyle='rgba(70,110,66,.8)';x.lineWidth=4;x.lineCap='round';
      x.beginPath();x.moveTo(px-38,py+10);
      x.quadraticCurveTo(px,py-8,px+40,py+8);x.stroke();
    }else if(h<.84){for(let k=0;k<6;k++){
        const fx=px-28+hash(k,px+13)*58,fy=py-14+hash(py,k+7)*32;
        x.strokeStyle='#4d7a4a';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#b8e6d8','#e8a8c8','#f2ead8','#9ad8e8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#4a8a7a':'#7a9a5a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(170,255,220,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* mist, fireflies and drifting echo motes */
    const px=vx+((hash(k,107)*cam.viewW+T*(9+k%5*3))%(cam.viewW+80))-40;
    const py=vy+((hash(k,113)*cam.viewH+Math.sin(T+k)*18)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,240,220,.40)':'rgba(220,255,170,.85)';
    x.beginPath();x.arc(px,py,k%3?2.4:3,0,7);x.fill();}
}
function sunkenCamp1186(label1187='⛺ اردوگاه ویرانه‌پیمایان',cx1187=430,cy1187=1650){
  return{y:1690,x:430,f:()=>{
    shadowE(430,1688,244);
    x.fillStyle='rgba(110,88,58,.46)';x.beginPath();
    x.ellipse(430,1656,246,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
      shadowE(tx,ty+54,102);
      x.fillStyle='#5d6b4a';x.beginPath();
      x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#46543a';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#14201a';x.beginPath();
      x.moveTo(tx-33*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#3d3326';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3+tx)*7;
      x.fillStyle='#4f8f7d';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+42*flip,ty-140+wave,tx+60*flip,ty-124+wave);
      x.quadraticCurveTo(tx+28*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(430,1674,68);
    x.fillStyle='#2c3a34';x.beginPath();x.ellipse(430,1666,56,23,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
      x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1642,23,40+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=16;
    x.beginPath();x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
    for(const[cx,cy]of[[226,1700],[640,1696]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[206,1628],[664,1596]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.strokeStyle='#3a2818';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,cx1187,cy1187)<980)
      label(430,1438,label1187,'#c9ffe4',20,true);
  }};}
function sunkenShrine1186(label1187='✦ زیارتگاه پژواک غرق‌شده',cx1187=1620,cy1187=440){
  return{y:500,x:1620,f:()=>{
    shadowE(1620,498,228);
    x.fillStyle='rgba(96,110,92,.40)';x.beginPath();
    x.ellipse(1620,468,230,80,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
      px=1620+Math.cos(a)*170,py=468+Math.sin(a)*55,h=72+((k*37)%52);
      shadowE(px,py+8,33);x.fillStyle=k%2?'#54665c':'#687a6c';
      x.beginPath();x.moveTo(px-23,py+8);x.lineTo(px-15,py-h);
      x.lineTo(px+8,py-h-15);x.lineTo(px+23,py+8);x.closePath();x.fill();
      x.fillStyle='rgba(170,255,220,.30)';x.beginPath();
      x.moveTo(px-15,py-h);x.lineTo(px+8,py-h-15);x.lineTo(px+12,py-27);
      x.lineTo(px-10,py-21);x.closePath();x.fill()}
    shadowE(1620,476,74);
    x.fillStyle='#46584e';x.beginPath();x.ellipse(1620,466,80,27,0,0,7);x.fill();
    x.fillStyle='#5d7264';x.fillRect(1570,394,100,64);
    x.fillStyle='#718276';x.fillRect(1556,378,128,22);
    for(const[dx,h]of[[-33,88],[0,126],[33,100]]){
      const g=x.createLinearGradient(1620+dx,378-h,1620+dx,378);
      g.addColorStop(0,'rgba(220,255,240,.98)');g.addColorStop(1,'rgba(70,190,160,.9)');
      x.fillStyle=g;x.beginPath();x.moveTo(1620+dx-16,378);
      x.lineTo(1620+dx,378-h);x.lineTo(1620+dx+16,378);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    const g=x.createRadialGradient(1620,314,4,1620,314,116);
    g.addColorStop(0,'rgba(170,255,220,'+(.42+.28*f)+')');
    g.addColorStop(1,'rgba(120,220,190,0)');
    x.fillStyle=g;x.beginPath();x.arc(1620,314,116,0,7);x.fill();
    x.strokeStyle='rgba(190,240,220,.58)';x.lineWidth=3.4;
    for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
      x.beginPath();x.ellipse(1620,336,28+ph*128,10+ph*40,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,cx1187,cy1187)<980)
      label(1620,202,label1187,'#c9ffe4',20,true);
  }};}
function sunkenWatch1186(label1187='🛖 کلبهٔ دیده‌بانی ویرانه',cx1187=1620,cy1187=1690){
  return{y:1760,x:1620,f:()=>{
    shadowE(1620,1758,186);
    x.fillStyle='rgba(110,88,58,.42)';x.beginPath();
    x.ellipse(1620,1728,188,64,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
      x.beginPath();x.moveTo(1620+dx,1728+dy);x.lineTo(1620+dx*.82,1552);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();
      x.ellipse(1620+dx,1734+dy,24,11,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(1532,1686);x.lineTo(1708,1606);x.stroke();
    x.beginPath();x.moveTo(1708,1686);x.lineTo(1532,1606);x.stroke();
    shadowE(1620,1564,140);
    x.fillStyle='#5d4a2e';x.fillRect(1498,1404,244,164);
    x.fillStyle='#6e5a38';x.fillRect(1498,1404,244,26);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=1530;px<1742;px+=42){x.beginPath();
      x.moveTo(px,1430);x.lineTo(px,1568);x.stroke()}
    x.fillStyle='#2c4638';x.beginPath();
    x.moveTo(1468,1416);x.lineTo(1620,1292);x.lineTo(1772,1416);
    x.lineTo(1730,1440);x.lineTo(1620,1344);x.lineTo(1510,1440);x.closePath();x.fill();
    x.fillStyle='#3d5f4a';x.beginPath();
    x.moveTo(1620,1292);x.lineTo(1772,1416);x.lineTo(1730,1440);
    x.lineTo(1620,1344);x.closePath();x.fill();
    x.fillStyle='#17241e';x.fillRect(1586,1452,68,116);
    x.fillStyle='rgba(190,255,226,.95)';x.fillRect(1518,1450,42,52);
    x.fillRect(1680,1450,42,52);
    x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(1518,1450,42,52);x.strokeRect(1680,1450,42,52);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-28,28]){x.beginPath();
      x.moveTo(1620+dx,1764);x.lineTo(1620+dx,1568);x.stroke()}
    for(let py=1598;py<1760;py+=36){x.beginPath();
      x.moveTo(1592,py);x.lineTo(1648,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(1620,1292);x.lineTo(1620,1232);x.stroke();
    const wave=Math.sin(T*3.2)*7;
    x.fillStyle='#4f8f7d';x.beginPath();x.moveTo(1620,1232);
    x.quadraticCurveTo(1664,1240+wave,1684,1258+wave);
    x.quadraticCurveTo(1652,1266,1620,1262);x.closePath();x.fill();
    if(dist(hero.x,hero.y,cx1187,cy1187)<980)
      label(1620,1200,label1187,'#c9ffe4',20,true);
  }};}
const TREES1186=[[220,420,1],[620,360,.9],[900,360,.8],[1320,360,.85],
 [1880,420,.95],[240,620,.85],[760,620,.7],[1280,620,.7],
 [1880,620,.9],[240,820,.8],[620,840,.75],[1420,840,.75],
 [1880,820,.85],[240,1260,.8],[620,1260,.75],[1420,1260,.75],
 [1880,1260,.85],[220,1500,.85],[700,1500,.7],[1340,1500,.7],
 [1880,1500,.85],[620,1820,.8],[820,1820,.7],[1240,1820,.7],
 [1420,1820,.75],[360,1820,.8],[1740,1820,.85]];
const ROCKS1186=[[620,520,.75],[820,500,.65],[1240,520,.7],[1880,560,.8],
 [300,840,.7],[760,860,.65],[1280,860,.65],[1740,840,.75],
 [300,1240,.7],[760,1240,.65],[1280,1240,.65],[1740,1240,.75],
 [900,1820,.65],[1160,1820,.65]];
const LANTERNS1186=[[900,1700],[1150,1700],[900,1380],[1150,1380],
 [900,1260],[1150,1260],[900,820],[1150,820],[860,560],[1190,560],
 [700,1580],[1360,1580]];
const POOLS1186=[[760,560,72],[1280,1500,72]];
function echoChannel(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1240||vy+cam.viewH<840)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#173f3c');g.addColorStop(.5,'#0f2e30');g.addColorStop(1,'#173f3c');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  x.strokeStyle='rgba(170,240,220,.5)';x.lineCap='round';
  for(let k=0;k<22;k++){const px=vx+((hash(k,21)*1500+T*92)%(cam.viewW+220))-110;
    const py=952+hash(k,9)*176;x.lineWidth=3.2;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+36,py+Math.sin(T*2.6+k)*5,px+76,py);x.stroke()}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+10,40);
    x.fillStyle=hash(px,by)<.5?'#54665c':'#687a6c';x.beginPath();
    x.ellipse(px,by,42,20,hash(px,by)*.6,0,7);x.fill();
    x.strokeStyle='#527a3e';x.lineWidth=5;
    for(let j=-1;j<2;j++){const sway=Math.sin(T*2+px*.03+j)*5;
      x.beginPath();x.moveTo(px+j*14,by+4);
      x.quadraticCurveTo(px+j*14+sway,by-36,px+j*14+sway*1.7,by-60);x.stroke()}}
}
function ropeBridge(){const on=Math.abs(hero.x-1024)<62&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*3.4)*13:Math.sin(T*1.2)*5;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+18,118);
    x.fillStyle='#5d6a60';x.beginPath();x.ellipse(1024,dy,122,34,0,0,7);x.fill();
    x.fillStyle='#7a8a7c';x.beginPath();x.ellipse(1024,dy-8,96,24,0,0,7);x.fill();
    for(const px of[918,1130]){x.fillStyle='#4c3624';x.fillRect(px-9,dy-74,18,92);
      x.beginPath();x.ellipse(px,dy+22,20,10,0,0,7);x.fill()}}
  x.save();x.translate(1024+sway*.35,1040);
  for(let py=-138;py<=138;py+=34){const bend=Math.sin((py+138)/276*Math.PI)*sway;
    x.save();x.translate(bend,py);x.rotate(sway*.0022);
    shadowE(0,18,62);x.fillStyle=(py/34)%2?'#7a5a38':'#68492c';
    x.fillRect(-58,-13,116,26);x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=3;
    x.strokeRect(-58,-13,116,26);x.restore()}
  x.strokeStyle='#a8895c';x.lineCap='round';
  for(const sx of[-62,62]){x.lineWidth=8;x.beginPath();x.moveTo(sx,-150);
    x.quadraticCurveTo(sx+sway,0,sx,150);x.stroke();
    x.lineWidth=5;x.beginPath();x.moveTo(sx,-150);
    x.quadraticCurveTo(sx+sway*.8,0,sx,150);x.stroke();
    for(let py=-120;py<=120;py+=48){const bend=Math.sin((py+138)/276*Math.PI)*sway;
      x.beginPath();x.moveTo(sx+bend,py-34);x.lineTo(sx+bend,py+8);x.stroke()}}
  x.restore();
  if(on){x.fillStyle='rgba(190,240,220,.6)';
    for(let k=0;k<5;k++){const dy=((T*84+k*37)%96);
      x.beginPath();x.ellipse(1024+Math.sin(k*8+T*4)*44,hero.y+24+dy*.4,6,3.4,0,0,7);x.fill()}
    label(1024,812,'🌉 پل طنابی تاب‌خور','#c9ffe4',19,true)}
 }}}
const WALL2=[[220,700,760,760],[1288,700,1828,760],[220,1320,700,1380],[1348,1320,1828,1380]];
function sunkenWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=74){const h=58+hash(px,w[1])*92;
    x.fillStyle=hash(px,5)<.5?'#5d6a60':'#718276';x.fillRect(px,w[3]-h,70,h);
    x.fillStyle='rgba(190,240,220,.22)';x.fillRect(px,w[3]-h,70,12);
    x.strokeStyle='rgba(24,38,34,.62)';x.lineWidth=3;
    x.strokeRect(px+3,w[3]-h+15,64,32);x.strokeRect(px+3,w[3]-44,64,38);
    x.strokeStyle='#3f6b4a';x.lineCap='round';x.lineWidth=8;
    x.beginPath();x.moveTo(px+14,w[3]-h+4);
    x.quadraticCurveTo(px+40,w[3]-h+54,px+24,w[3]-8);x.stroke();
    x.fillStyle='#6f9a62';for(let k=0;k<3;k++){x.beginPath();
      x.ellipse(px+18+k*18,w[3]-h+28+k*24,12,6,k,0,7);x.fill()}}
}}}
function echoBell(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,62*s);
  x.fillStyle='#54665c';x.beginPath();x.ellipse(px,py+6,68*s,24*s,0,0,7);x.fill();
  x.strokeStyle='#3d3326';x.lineCap='round';x.lineWidth=16*s;
  for(const side of[-1,1]){x.beginPath();x.moveTo(px+side*52*s,py+4);
    x.quadraticCurveTo(px+side*58*s,py-104*s,px+side*18*s,py-150*s);x.stroke()}
  x.lineWidth=12*s;x.beginPath();x.moveTo(px-58*s,py-148*s);x.lineTo(px+58*s,py-148*s);x.stroke();
  const swing=Math.sin(T*1.7+seed)*.14;
  x.save();x.translate(px,py-148*s);x.rotate(swing);
  x.strokeStyle='#6b5636';x.lineWidth=7*s;x.beginPath();x.moveTo(0,0);x.lineTo(0,30*s);x.stroke();
  const g=x.createLinearGradient(-34*s,30*s,34*s,104*s);
  g.addColorStop(0,'#d8b96a');g.addColorStop(.55,'#a8843e');g.addColorStop(1,'#6e5626');
  x.fillStyle=g;x.beginPath();x.moveTo(-16*s,30*s);
  x.quadraticCurveTo(-38*s,72*s,-44*s,102*s);x.lineTo(44*s,102*s);
  x.quadraticCurveTo(38*s,72*s,16*s,30*s);x.closePath();x.fill();
  x.fillStyle='#4c3a1c';x.beginPath();x.ellipse(0,104*s,44*s,10*s,0,0,7);x.fill();
  x.restore();
  x.strokeStyle='rgba(190,240,220,.55)';x.lineWidth=3.4;
  for(let k=0;k<2;k++){const ph=(T*.42+k*.5+seed)%1;
    x.beginPath();x.ellipse(px,py-66*s,26+ph*92*s,10+ph*34*s,0,0,7);x.stroke()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-196*s,'🔔 ناقوس پژواک','#c9ffe4',19,true);
}}}
const WIL2=[[360,520,1],[1690,500,.95],[420,1580,1],[1630,1600,.95]];
AREAS.z2_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true;
  for(const w of WALL2)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  if(dist(px,py,520,1480)<58||dist(px,py,1520,560)<58)return true;
  if(dist(px,py,760,1660)<42||dist(px,py,1280,430)<42)return true;
  for(const t of WIL2)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1186)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1186)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1186)if(dist(px,py,l[0],l[1])<20)return true;
  for(const p of POOLS1186)
    if(((px-p[0])/(p[2]+14))**2+((py-p[1])/(p[2]*.52+10))**2<1)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>1404&&py<1772)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#2a4238','rgba(58,96,76,.55)','rgba(36,66,52,.62)',
    (px,py)=>py>890&&py<1190);
  richSunkenDetail1186(cam);echoChannel(cam);
  POOLS1186.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*2.7+11)));
  WALL2.forEach(w=>ents.push(sunkenWall(w)));
  ents.push(ropeBridge(),echoBell(520,1480,1,1.2),echoBell(1520,560,.9,3.4),
    echoBell(760,1660,.7,5.1),echoBell(1280,430,.7,6.3),
    signPost(900,1300,'ویرانه غرق‌شده — پل طنابی ↑'),
    signPost(1300,620,'ناقوس دوم ↗'),
    signPost(760,1760,'اردوگاه ویرانه‌پیمایان ←'),
    signPost(1300,1760,'کلبهٔ دیده‌بانی →'),
    signPost(1300,360,'زیارتگاه پژواک →'),
    signPost(760,360,'ناقوس‌های مه ←'));
  WIL2.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.4+5)));
  TREES1186.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*1.31+47)));
  ROCKS1186.forEach((r,k)=>ents.push(swampRock1185(r[0],r[1],r[2],k+41)));
  LANTERNS1186.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+3)));
  ents.push(sunkenCamp1186(),sunkenShrine1186(),sunkenWatch1186());
 }};

/* v1187 Floating Roots Forest main environment: lily lake and
   bobbing pads kept, dense willow/root swamp around both shores,
   camp, root ruins, lily shrine and watch hut as separate depth
   entities with foundation, contact shadow and exact footprint.
   Lake beside pads and landmark footprints stay closed; pad route,
   shore and branch-path centres stay open. */
function richFloatingDetail1187(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320]]);
  ashPathStones(cam,[[1024,620],[1024,500],[1024,360]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[920,460],[760,460],[660,460]]);
  ashPathStones(cam,[[1130,460],[1300,460],[1400,460]]);
  ashPathStones(cam,[[760,1320],[560,1320],[360,1320]]);
  ashPathStones(cam,[[1290,1320],[1500,1320],[1700,1320]]);
  ashPathStones(cam,[[760,600],[560,600],[360,600]]);
  ashPathStones(cam,[[1290,600],[1500,600],[1700,600]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+71,gy/s+89),px=gx+22+h*70,py=gy+24+hash(gy,gx+61)*68;
    if(py>640&&py<1260)continue; /* lily lake owns this band */
    if(h<.28){x.strokeStyle='rgba(76,130,82,.95)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-32,px+k*16+sway*1.7,py-58+Math.abs(k)*6);x.stroke();
        x.fillStyle='#7a5c38';x.beginPath();
        x.ellipse(px+k*16+sway*1.7,py-62+Math.abs(k)*6,4.4,10,sway*.03,0,7);x.fill()}
    }else if(h<.48){x.fillStyle='rgba(30,70,62,.52)';x.beginPath();
      x.ellipse(px,py,56,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(170,240,220,.45)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){const ph=(T*.32+k*.33+h)%1;
        x.beginPath();x.ellipse(px,py,9+ph*42,3+ph*12,0,0,7);x.stroke()}
      for(let k=0;k<4;k++){const lx=px-32+k*21,ly=py+((k*13)%15)-7;
        x.fillStyle=k%2?'#3f7a4e':'#548c58';x.beginPath();
        x.ellipse(lx,ly,13,6.5,k*.8,0,7);x.fill();
        if(k===2){x.fillStyle='#e8a8c8';x.beginPath();x.arc(lx,ly-5,4.6,0,7);x.fill()}}
    }else if(h<.66){x.fillStyle='rgba(92,74,50,.34)';x.beginPath();
      x.ellipse(px,py,52,19,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6a60':'#718276';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
      x.strokeStyle='rgba(70,110,66,.8)';x.lineWidth=5;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-40,py+8-k*7);
        x.quadraticCurveTo(px,py-14-k*5,px+42,py+6-k*7);x.stroke()}
    }else if(h<.84){for(let k=0;k<6;k++){
        const fx=px-28+hash(k,px+17)*58,fy=py-14+hash(py,k+11)*32;
        x.strokeStyle='#4d7a4a';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#e8a8c8','#b8e6d8','#f2ead8','#9ad8e8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#4a8a7a':'#7a9a5a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(170,255,220,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* mist, fireflies and drifting spores */
    const px=vx+((hash(k,127)*cam.viewW+T*(9+k%5*3))%(cam.viewW+80))-40;
    const py=vy+((hash(k,131)*cam.viewH+Math.sin(T+k)*18)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,240,220,.40)':'rgba(255,220,170,.85)';
    x.beginPath();x.arc(px,py,k%3?2.4:3,0,7);x.fill();}
}
function floatingCamp1187(){const e=sunkenCamp1186('⛺ اردوگاه ریشه‌پیمایان',430,1650);
  return{y:e.y,x:e.x,f:()=>e.f()};}
function floatingShrine1187(){const e=sunkenShrine1186('🪷 زیارتگاه نیلوفر شناور',430,440);
  return{y:e.y,x:430,f:()=>{x.save();x.translate(-1190,0);e.f();x.restore()}};}
function floatingWatch1187(){const e=sunkenWatch1186('🛖 کلبهٔ دیده‌بانی ریشه‌ها',1620,500);
  return{y:612,x:1620,f:()=>{x.save();x.translate(0,-1148);e.f();x.restore()}};}
function floatingRuins1187(label1188='🏛 ویرانهٔ ریشه‌های شناور'){
  return{y:1690,x:1620,f:()=>{
    shadowE(1620,1688,248);
    x.fillStyle='rgba(96,110,92,.42)';x.beginPath();
    x.ellipse(1620,1656,250,88,0,0,7);x.fill();
    for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],
        [1480,1588,110,84],[1690,1588,110,104]]){
      shadowE(wx+ww/2,wy+12,ww/2);
      x.fillStyle='#5d6a60';x.fillRect(wx,wy-wh,ww,wh);
      x.fillStyle='rgba(190,240,220,.22)';x.fillRect(wx,wy-wh,ww,14);
      x.strokeStyle='rgba(24,38,34,.62)';x.lineWidth=3.4;
      for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();
        x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
      x.strokeStyle='#3f6b4a';x.lineCap='round';x.lineWidth=9;
      x.beginPath();x.moveTo(wx+18,wy-wh+6);
      x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-8);x.stroke();
      x.fillStyle='#6f9a62';for(let k=0;k<4;k++){x.beginPath();
        x.ellipse(wx+24+k*28,wy-wh+34+k*26,13,7,k,0,7);x.fill()}}
    shadowE(1620,1674,76);
    x.fillStyle='#54665c';x.beginPath();x.ellipse(1620,1666,82,28,0,0,7);x.fill();
    x.fillStyle='#718276';x.fillRect(1592,1518,56,142);
    x.fillStyle='rgba(190,240,220,.28)';x.fillRect(1592,1518,18,142);
    x.fillStyle='#5d6a60';x.fillRect(1578,1494,84,28);x.fillRect(1578,1638,84,26);
    x.strokeStyle='#3d3326';x.lineCap='round';
    for(let k=0;k<5;k++){x.lineWidth=15-k*2;x.beginPath();
      x.moveTo(1548,1668-k*12);
      x.quadraticCurveTo(1620,1588-k*18+Math.sin(T*1.5+k)*4,1694,1662-k*12);x.stroke()}
    x.fillStyle='#e8a8c8';
    for(let k=0;k<6;k++){x.beginPath();
      x.ellipse(1620+Math.cos(k*1.05)*17,1478+Math.sin(k*1.05)*9,14,8,k*1.05,0,7);x.fill()}
    x.fillStyle='#f2d878';x.beginPath();x.arc(1620,1478,8,0,7);x.fill();
    for(const bx of[1510,1730]){shadowE(bx,1712,42);
      x.fillStyle='#46584e';x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
      x.fillStyle='#2c3a34';x.fillRect(bx-24,1668,48,34);
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(120,255,200,.92)';x.beginPath();
      x.ellipse(bx,1652,15,28+9*f,0,0,7);x.fill();
      x.fillStyle='rgba(240,255,230,.98)';x.beginPath();
      x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1650)<980)
      label(1620,1438,label1188,'#c9ffe4',20,true);
  }};}
const TREES1187=[[220,420,1],[620,260,.85],[1420,260,.85],[1880,420,.95],
 [240,600,.8],[1880,600,.85],[240,760,.75],[1808,760,.75],
 [240,960,.8],[1808,960,.8],[240,1160,.75],[1808,1160,.75],
 [240,1320,.8],[1880,1320,.85],[220,1500,.85],[620,1820,.8],
 [820,1820,.7],[1240,1820,.7],[1420,1820,.75],[360,1820,.8],
 [1740,1820,.85],[620,1500,.7],[1420,1500,.7],[900,340,.7],
 [1160,340,.7],[700,600,.65],[1360,600,.65]];
const ROCKS1187=[[620,520,.7],[1420,520,.7],[300,840,.7],[1740,840,.75],
 [300,1240,.7],[1740,1240,.75],[900,1820,.65],[1160,1820,.65],
 [760,360,.6],[1290,360,.6],[760,1500,.6],[1290,1500,.6],
 [420,1320,.65],[1630,1320,.65]];
const LANTERNS1187=[[900,1700],[1150,1700],[860,1380],[1190,1380],
 [860,620],[1190,620],[900,360],[1150,360],[700,1580],[1360,1580],
 [700,500],[1360,500]];
const POOLS1187=[[620,360,64],[1420,1820,64]];
const ROOTS1187=[[520,960,1,1.4],[1500,940,.95,3.8],[360,820,.8,5.2],
 [1690,820,.8,6.6],[360,1100,.8,8.1],[1690,1100,.8,9.5]];

function lilyLanding1187(cy){return{y:cy+28,x:1024,f:()=>{
  shadowE(1024,cy+30,150);
  x.fillStyle='#4c3624';
  for(const px of[918,1130]){x.fillRect(px-10,cy-58,20,104);
    x.beginPath();x.ellipse(px,cy+48,22,11,0,0,7);x.fill()}
  for(let py=cy-52;py<=cy+44;py+=32){
    x.fillStyle=((py-cy)/32)%2?'#7a5a38':'#68492c';
    x.fillRect(902,py-13,244,26);
    x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=3;
    x.strokeRect(902,py-13,244,26)}
  x.strokeStyle='#3d3326';x.lineCap='round';x.lineWidth=13;
  for(const sx of[902,1146]){x.beginPath();x.moveTo(sx,cy-58);
    x.quadraticCurveTo(sx+(sx<1024?-16:16),cy,sx,cy+58);x.stroke()}
  x.fillStyle='#548c58';
  for(let k=0;k<6;k++){x.beginPath();
    x.ellipse(930+k*38,cy-58+Math.sin(T*1.7+k)*3,17,8,k*.6,0,7);x.fill()}
}};}
const PADS3=[[1024,1186],[900,1086],[1030,986],[892,886],[1018,786],[1024,690]];
function lilyLake(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1320||vy+cam.viewH<600)return;
  const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#245c58');g.addColorStop(.5,'#173f42');g.addColorStop(1,'#245c58');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,664);
  for(let px=vx;px<=vx+cam.viewW;px+=88)x.lineTo(px,664+Math.sin(px*.004)*22);
  for(let px=vx+cam.viewW;px>=vx;px-=88)x.lineTo(px,1236+Math.sin(px*.004+2)*22);
  x.closePath();x.fill();
  x.strokeStyle='rgba(190,240,220,.5)';x.lineCap='round';
  for(let k=0;k<24;k++){const px=vx+((hash(k,31)*1500+T*76)%(cam.viewW+220))-110;
    const py=700+hash(k,17)*500;x.lineWidth=3.2;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+34,py+Math.sin(T*2.4+k)*5,px+70,py);x.stroke()}
  for(let gx=220;gx<1900;gx+=190)for(let gy=730;gy<1200;gy+=150){
    if(PADS3.some(p=>dist(gx,gy,p[0],p[1])<150))continue;
    const h=hash(gx,gy);if(h<.35)continue;
    x.fillStyle=h<.7?'#3f7a4e':'#548c58';x.beginPath();
    x.ellipse(gx,gy+Math.sin(T*1.6+gx)*3,42+h*26,17+h*9,h,0,7);x.fill();
    if(h>.82){x.fillStyle='#e8a8c8';for(let k=0;k<5;k++){x.beginPath();
      x.ellipse(gx+Math.cos(k*1.26)*13,gy+Math.sin(k*1.26)*7-4,11,6,k*1.26,0,7);x.fill()}
      x.fillStyle='#f2d878';x.beginPath();x.arc(gx,gy-4,6,0,7);x.fill()}}
}
function lilyPads(){const on=PADS3.some(p=>dist(hero.x,hero.y,p[0],p[1])<70);
  return{y:1246,x:960,f:()=>{
  PADS3.forEach((p,k)=>{const bob=Math.sin(T*1.9+k*1.3)*4;
    shadowE(p[0],p[1]+24,72);
    x.strokeStyle='rgba(210,245,230,.65)';x.lineWidth=4;
    x.beginPath();x.ellipse(p[0],p[1]+16,76+Math.sin(T*2.4+k)**2*12,24,0,0,7);x.stroke();
    x.fillStyle=k%2?'#4d8c52':'#3f7a4e';x.beginPath();
    x.ellipse(p[0],p[1]+bob,72,36,.08,0,7);x.fill();
    x.fillStyle='#68a866';x.beginPath();x.ellipse(p[0]-12,p[1]-8+bob,48,22,.08,0,7);x.fill();
    x.strokeStyle='rgba(28,66,40,.6)';x.lineWidth=3;
    for(let j=0;j<6;j++){x.beginPath();x.moveTo(p[0],p[1]+bob);
      x.lineTo(p[0]+Math.cos(j*1.05)*62,p[1]+bob+Math.sin(j*1.05)*29);x.stroke()}
    if(k%2===0){x.fillStyle='#e8a8c8';for(let j=0;j<6;j++){x.beginPath();
      x.ellipse(p[0]+34+Math.cos(j*1.05)*14,p[1]-16+bob+Math.sin(j*1.05)*8,13,7,j*1.05,0,7);x.fill()}
      x.fillStyle='#f2d878';x.beginPath();x.arc(p[0]+34,p[1]-16+bob,7,0,7);x.fill()}});
  if(on)label(960,600,'🪷 برگ‌های نیلوفر شناور','#c9ffe4',19,true);
 }}}
function floatRoot(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+16,96*s);
  x.strokeStyle='#3d3326';x.lineCap='round';
  for(let k=0;k<5;k++){x.lineWidth=(20-k*2.4)*s;x.beginPath();
    x.moveTo(px-104*s,py+(k-2)*17*s);
    x.quadraticCurveTo(px,py-42*s+(k-2)*22*s+Math.sin(T*1.5+seed+k)*5,px+108*s,py+(k-2)*13*s);x.stroke()}
  x.fillStyle='#548c58';
  for(let k=0;k<8;k++){x.beginPath();
    x.ellipse(px+(k-3.5)*26*s,py-34*s+Math.sin(T*1.7+seed+k)*5,17*s,8*s,k*.6,0,7);x.fill()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-96*s,'🌿 ریشه شناور','#c9ffe4',18,true);
}}}
const WIL3=[[330,1320,1],[1710,1320,.95],[330,600,1.05],[1710,600,1]];
AREAS.z2_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>656&&py<1244){
    const pad=PADS3.some(p=>dist(px,py,p[0],p[1])<66);
    const landing=px>902&&px<1146&&((py>1176&&py<1284)||(py>616&&py<724));
    if(!pad&&!landing)return true; /* lake/roots closed, pads+landings open */
  }
  for(const t of WIL3)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1187)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1187)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1187)if(dist(px,py,l[0],l[1])<20)return true;
  for(const p of POOLS1187)
    if(((px-p[0])/(p[2]+14))**2+((py-p[1])/(p[2]*.52+10))**2<1)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#2e4a3a','rgba(66,106,80,.55)','rgba(40,72,54,.62)',
    (px,py)=>py>640&&py<1260);
  richFloatingDetail1187(cam);lilyLake(cam);
  POOLS1187.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*2.7+23)));
  ents.push(lilyPads(),lilyLanding1187(1232),lilyLanding1187(668));
  ROOTS1187.forEach(r=>ents.push(floatRoot(r[0],r[1],r[2],r[3])));
  ents.push(signPost(900,1340,'جنگل ریشه شناور — از نیلوفرها بپر'),
    signPost(1240,560,'دریاچه آینه سیاه ↑'),
    signPost(760,1760,'اردوگاه ریشه‌پیمایان ←'),
    signPost(1300,1760,'ویرانهٔ ریشه‌ها →'),
    signPost(760,360,'زیارتگاه نیلوفر ←'),
    signPost(1300,360,'کلبهٔ دیده‌بانی →'));
  WIL3.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.7+9)));
  TREES1187.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*1.31+71)));
  ROCKS1187.forEach((r,k)=>ents.push(swampRock1185(r[0],r[1],r[2],k+67)));
  LANTERNS1187.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+7)));
  ents.push(floatingCamp1187(),floatingShrine1187(),
    floatingWatch1187(),floatingRuins1187());
 }};
const CLIMB4=[[1024,1010],[806,858],[1032,712],[824,566],[1024,420]];
function onClimb4(px,py){for(let k=0;k<CLIMB4.length-1;k++)if(distSeg(px,py,CLIMB4[k],CLIMB4[k+1])<74)return true;return false}
function mudSlope(){const climbing=onClimb4(hero.x,hero.y)&&hero.y<1020;
  return{y:1020,x:1024,f:()=>{
  shadowE(1024,1012,560);
  const tiers=[[452,1020,1596,1020,1480,742,568,742,'#4a3d2c'],
               [568,762,1480,762,1380,584,668,584,'#5a4a34'],
               [668,604,1380,604,1288,452,760,452,'#6a583e']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(190,240,220,.13)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+36);x.lineTo(t[6]+42,t[7]+36);
    x.closePath();x.fill()}
  x.fillStyle='#77644a';x.beginPath();x.ellipse(1024,460,272,58,0,0,7);x.fill();
  /* wet mud slide channels beside climb */
  x.strokeStyle='rgba(38,52,44,.72)';x.lineCap='round';x.lineWidth=42;
  for(const sx of[620,1428]){x.beginPath();x.moveTo(sx,470);
    x.quadraticCurveTo(sx+(sx<1024?-70:70),740,sx,1000);x.stroke();
    x.strokeStyle='rgba(190,240,220,.4)';x.lineWidth=6;x.beginPath();
    x.moveTo(sx-10,486);x.quadraticCurveTo(sx+(sx<1024?-78:62),740,sx-8,982);x.stroke();
    x.strokeStyle='rgba(38,52,44,.72)';x.lineWidth=42}
  x.strokeStyle='#8a7452';x.lineWidth=68;x.beginPath();
  x.moveTo(CLIMB4[0][0],CLIMB4[0][1]);
  for(const p of CLIMB4.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(46,36,24,.55)';x.lineWidth=5;x.setLineDash([18,22]);
  x.beginPath();x.moveTo(CLIMB4[0][0],CLIMB4[0][1]);
  for(const p of CLIMB4.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  /* rope handholds + root pegs */
  for(let k=0;k<14;k++){const t=k/13,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB4[seg][0]+(CLIMB4[seg+1][0]-CLIMB4[seg][0])*u+(k%2?68:-68);
    const py=CLIMB4[seg][1]+(CLIMB4[seg+1][1]-CLIMB4[seg][1])*u;
    x.fillStyle='#4c3d2c';x.beginPath();
    x.moveTo(px-30,py+16);x.lineTo(px-12,py-34);x.lineTo(px+20,py-40);x.lineTo(px+34,py+16);
    x.closePath();x.fill();
    x.strokeStyle='#a8895c';x.lineWidth=8;x.lineCap='round';x.beginPath();
    x.moveTo(px,py-26);x.lineTo(px+(k%2?-38:38),py-14);x.stroke();
    x.fillStyle='#6f9a62';x.beginPath();x.ellipse(px+10,py-30,15,7,.5,0,7);x.fill()}
  x.strokeStyle='#3d3326';x.lineWidth=9;x.beginPath();
  x.moveTo(1160,462);x.lineTo(1160,330);x.stroke();
  const wav=Math.sin(T*4.2)*7;x.fillStyle='#2f8f7d';x.beginPath();
  x.moveTo(1160,332);x.quadraticCurveTo(1218,322+wav,1258,340+wav);
  x.lineTo(1160,368);x.closePath();x.fill();
  if(climbing){x.fillStyle='rgba(120,96,66,.75)';
    for(let k=0;k<6;k++){const dy=((T*86+k*39)%94);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,7,3.8,0,0,7);x.fill()}
    label(1024,330,'🧗 بالا رفتن از شیب گِلی','#c9ffe4',19,true)}
 }}}
/* v1188 Black Mirror Lake main environment: terraced mud slope,
   switchback climb, wet slide channels, summit flag and black
   pools kept; dense willow shores, camp, mirror ruins, shrine and
   watch hut as separate depth entities with foundation, contact
   shadow and exact footprint. Slope beside climb/summit, pools and
   landmark footprints stay closed; climb, summit and branch-path
   centres stay open. */
function richMirrorDetail1188(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320],[1024,1120]]);
  ashPathStones(cam,[[1024,420],[1024,360]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[820,460],[700,360]]);
  ashPathStones(cam,[[1230,460],[1350,360]]);
  ashPathStones(cam,[[760,1320],[560,1400],[360,1460]]);
  ashPathStones(cam,[[1290,1320],[1500,1400],[1700,1460]]);
  ashPathStones(cam,[[360,760],[320,560],[360,460]]);
  ashPathStones(cam,[[1690,760],[1730,560],[1690,460]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+83,gy/s+97),px=gx+22+h*70,py=gy+24+hash(gy,gx+67)*68;
    if(px>430&&px<1620&&py>400&&py<1040)continue; /* mud slope owns centre */
    if(h<.28){x.strokeStyle='rgba(76,130,82,.95)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-32,px+k*16+sway*1.7,py-58+Math.abs(k)*6);x.stroke();
        x.fillStyle='#7a5c38';x.beginPath();
        x.ellipse(px+k*16+sway*1.7,py-62+Math.abs(k)*6,4.4,10,sway*.03,0,7);x.fill()}
    }else if(h<.48){x.fillStyle='rgba(18,38,42,.62)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,240,230,.52)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){const ph=(T*.3+k*.33+h)%1;
        x.beginPath();x.ellipse(px,py,9+ph*44,3+ph*13,0,0,7);x.stroke()}
      x.strokeStyle='rgba(230,255,250,.65)';x.lineWidth=3;x.beginPath();
      x.moveTo(px-34,py-5);x.quadraticCurveTo(px,py-13,px+36,py-4);x.stroke();
      for(let k=0;k<3;k++){const lx=px-26+k*26,ly=py+((k*13)%13)-6;
        x.fillStyle=k%2?'#3f7a4e':'#548c58';x.beginPath();
        x.ellipse(lx,ly,12,6,k*.8,0,7);x.fill()}
    }else if(h<.66){x.fillStyle='rgba(92,74,50,.36)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6a60':'#718276';
        x.beginPath();x.ellipse(px-28+k*12,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
      x.strokeStyle='rgba(70,110,66,.82)';x.lineWidth=5;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-42,py+8-k*7);
        x.quadraticCurveTo(px,py-15-k*5,px+44,py+6-k*7);x.stroke()}
    }else if(h<.84){for(let k=0;k<6;k++){
        const fx=px-28+hash(k,px+19)*58,fy=py-14+hash(py,k+13)*32;
        x.strokeStyle='#4d7a4a';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#b8e6d8','#e8a8c8','#f2ead8','#9ad8e8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-20+k*14,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#4a8a7a':'#7a9a5a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(170,255,220,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* mist, fireflies and drifting mirror motes */
    const px=vx+((hash(k,139)*cam.viewW+T*(9+k%5*3))%(cam.viewW+80))-40;
    const py=vy+((hash(k,149)*cam.viewH+Math.sin(T+k)*18)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,240,230,.42)':'rgba(255,220,170,.86)';
    x.beginPath();x.arc(px,py,k%3?2.4:3,0,7);x.fill();}
}
function mirrorCamp1188(){const e=sunkenCamp1186('⛺ اردوگاه آینه‌پیمایان',430,1650);
  return{y:e.y,x:e.x,f:()=>e.f()};}
function mirrorShrine1188(){const e=sunkenShrine1186('✦ زیارتگاه آینهٔ سیاه',430,440);
  return{y:e.y,x:430,f:()=>{x.save();x.translate(-1190,0);e.f();x.restore()}};}
function mirrorWatch1188(){const e=sunkenWatch1186('🛖 کلبهٔ دیده‌بانی آینه',1620,500);
  return{y:612,x:1620,f:()=>{x.save();x.translate(0,-1148);e.f();x.restore()}};}
function mirrorRuins1188(){return floatingRuins1187('🏛 ویرانهٔ آینهٔ سیاه');}
const TREES1188=[[220,420,1],[620,260,.85],[1420,260,.85],[1880,420,.95],
 [240,600,.8],[1880,600,.85],[240,760,.75],[1808,760,.75],
 [240,960,.8],[1808,960,.8],[240,1160,.75],[1808,1160,.75],
 [240,1460,.8],[1880,1460,.85],[220,1500,.85],[620,1820,.8],
 [820,1820,.7],[1240,1820,.7],[1420,1820,.75],[360,1820,.8],
 [1740,1820,.85],[620,1500,.7],[1420,1500,.7],[900,340,.7],
 [1160,340,.7],[700,600,.65],[1360,600,.65]];
const ROCKS1188=[[620,520,.7],[1420,520,.7],[300,840,.7],[1740,840,.75],
 [300,1240,.7],[1740,1240,.75],[900,1820,.65],[1160,1820,.65],
 [760,360,.6],[1290,360,.6],[760,1500,.6],[1290,1500,.6],
 [420,1460,.65],[1630,1460,.65]];
const LANTERNS1188=[[900,1700],[1150,1700],[900,1380],[1150,1380],
 [900,1160],[1150,1160],[900,360],[1150,360],[700,1580],[1360,1580],
 [700,500],[1360,500]];
const POOL4=[[520,1280,120],[1520,1280,135],[360,1120,82],[1680,1120,82]];
const WIL4=[[320,560,1],[1720,580,.95],[400,1660,1],[1640,1660,.95]];
AREAS.z2_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>452&&px<1596&&py>420&&py<1020){
    const summit=py<516&&px>742&&px<1306;
    if(!onClimb4(px,py)&&!summit)return true;
  }
  for(const p of POOL4)if(((px-p[0])/(p[2]+12))**2+((py-p[1])/(p[2]*.52+9))**2<1)return true;
  for(const t of WIL4)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1188)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1188)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1188)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#33463a','rgba(72,104,78,.55)','rgba(46,72,54,.62)',
    (px,py)=>py>410&&py<1030);
  richMirrorDetail1188(cam);
  POOL4.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*2.2+4)));
  ents.push(mudSlope(),signPost(900,1120,'دریاچه آینه سیاه — از شیب گِلی بالا برو'),
    signPost(1460,1580,'پرچم قله ↗'),
    signPost(760,1760,'اردوگاه آینه‌پیمایان ←'),
    signPost(1300,1760,'ویرانهٔ آینه →'),
    signPost(760,360,'زیارتگاه آینه ←'),
    signPost(1300,360,'کلبهٔ دیده‌بانی →'));
  WIL4.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*3.1+13)));
  TREES1188.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*1.31+83)));
  ROCKS1188.forEach((r,k)=>ents.push(swampRock1185(r[0],r[1],r[2],k+79)));
  LANTERNS1188.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+11)));
  ents.push(mirrorCamp1188(),mirrorShrine1188(),
    mirrorWatch1188(),mirrorRuins1188());
 }};
const WALL5B=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function templePillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,58*s);
  x.fillStyle='#54665c';x.beginPath();x.ellipse(px,py+6,62*s,22*s,0,0,7);x.fill();
  x.fillStyle='#718276';x.fillRect(px-34*s,py-168*s,68*s,174*s);
  x.fillStyle='rgba(190,240,220,.24)';x.fillRect(px-34*s,py-168*s,20*s,174*s);
  x.fillStyle='#5d6a60';x.fillRect(px-46*s,py-190*s,92*s,28*s);
  x.fillRect(px-46*s,py-18*s,92*s,24*s);
  x.strokeStyle='rgba(24,38,34,.6)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-34*s,py-(132-k*34)*s);
    x.lineTo(px+34*s,py-(132-k*34)*s);x.stroke()}
  x.strokeStyle='#3f6b4a';x.lineCap='round';x.lineWidth=8*s;
  x.beginPath();x.moveTo(px-26*s,py-184*s);
  x.quadraticCurveTo(px+30*s,py-96*s,px-14*s,py-16*s);x.stroke();
  x.fillStyle='#6f9a62';
  for(let k=0;k<4;k++){x.beginPath();
    x.ellipse(px-12*s+k*10*s,py-(150-k*38)*s,13*s,6*s,k,0,7);x.fill()}
  /* echo rune ring on the pillar face */
  x.strokeStyle='rgba(170,255,220,.75)';x.lineWidth=3.4;
  for(let k=0;k<2;k++){const ph=(T*.5+k*.5+seed)%1;
    x.beginPath();x.ellipse(px,py-96*s,6+ph*22*s,4+ph*13*s,0,0,7);x.stroke()}
}}}
function echoArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,330);
  x.fillStyle='#42584e';x.beginPath();x.ellipse(1024,574,332,122,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,302,106,0,0,7);x.stroke();
  x.strokeStyle='rgba(150,240,215,.65)';x.lineWidth=4.4;
  for(let k=0;k<3;k++){const ph=(T*.34+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,44+ph*248,16+ph*84,0,0,7);x.stroke()}
  /* lost-sound temple throne */
  x.strokeStyle='#33291e';x.lineCap='round';x.lineWidth=28;
  for(const side of[-1,1]){x.beginPath();x.moveTo(1024+side*104,536);
    x.quadraticCurveTo(1024+side*154,390,1024+side*52,306);x.stroke()}
  x.fillStyle='#4e4234';x.fillRect(958,462,132,82);
  x.fillStyle='#c9a44a';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(190,240,220,.7)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,34+Math.sin(T*3)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,252,'👑 معبد صدای گمشده — پژواک‌خوار اعظم','#c9ffe4',20,true);
}}}
/* v1189 Swamp Heart / Lost Sound Temple main environment: boss
   arena pillars, echo bells, throne and sound rings kept; camp,
   temple ruins, echo shrine and watch hut, dense willow shores,
   pools, branch paths and mist as separate depth entities with
   foundation, contact shadow and exact footprint. Wall gaps, arena
   south, bell gaps and branch-path centres stay open; walls,
   pillars, bells, pools and landmark footprints stay closed.
   Visible designed boss stands at the throne, never name-only. */
function richEchoDetail1189(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320],[1024,1120],[1024,920],[1024,760]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[820,520],[700,440],[660,440]]);
  ashPathStones(cam,[[1230,520],[1350,440],[1390,440]]);
  ashPathStones(cam,[[760,1080],[560,1120],[380,1180]]);
  ashPathStones(cam,[[1290,1080],[1500,1120],[1680,1180]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+91,gy/s+103),px=gx+26+h*88,py=gy+28+hash(gy,gx+71)*84;
    if(((px-1024)/360)**2+((py-574)/150)**2<1)continue; /* arena owns centre */
    if(py>740&&py<840&&(px<780||px>1268))continue; /* temple walls */
    if(py>1280&&py<1380&&(px<720||px>1328))continue;
    if(h<.30){x.strokeStyle='rgba(76,130,82,.95)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*8,py);
        x.quadraticCurveTo(px+k*12+sway,py-32,px+k*17+sway*1.7,py-58+Math.abs(k)*6);x.stroke();
        x.fillStyle='#7a5c38';x.beginPath();
        x.ellipse(px+k*17+sway*1.7,py-62+Math.abs(k)*6,4.4,10,sway*.03,0,7);x.fill()}
    }else if(h<.52){x.fillStyle='rgba(18,38,42,.60)';x.beginPath();
      x.ellipse(px,py,62,25,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,240,230,.52)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){const ph=(T*.3+k*.33+h)%1;
        x.beginPath();x.ellipse(px,py,9+ph*46,3+ph*14,0,0,7);x.stroke()}
      for(let k=0;k<3;k++){const lx=px-28+k*28,ly=py+((k*13)%13)-6;
        x.fillStyle=k%2?'#3f7a4e':'#548c58';x.beginPath();
        x.ellipse(lx,ly,13,6.5,k*.8,0,7);x.fill()}
    }else if(h<.70){x.fillStyle='rgba(92,74,50,.36)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6a60':'#718276';
        x.beginPath();x.ellipse(px-30+k*13,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill()}
      x.strokeStyle='rgba(70,110,66,.82)';x.lineWidth=5;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-44,py+8-k*7);
        x.quadraticCurveTo(px,py-15-k*5,px+46,py+6-k*7);x.stroke()}
    }else if(h<.86){for(let k=0;k<5;k++){
        const fx=px-30+hash(k,px+23)*62,fy=py-14+hash(py,k+17)*34;
        x.strokeStyle='#4d7a4a';x.lineWidth=2.6;x.beginPath();
        x.moveTo(fx,fy+12);x.quadraticCurveTo(fx+3,fy,fx,fy-12);x.stroke();
        x.fillStyle=['#b8e6d8','#e8a8c8','#f2ead8','#9ad8e8'][k%4];
        for(let q=0;q<5;q++){x.beginPath();
          x.arc(fx+Math.cos(q*1.26)*6,fy-14+Math.sin(q*1.26)*6,4.4,0,7);x.fill()}
        x.fillStyle='#fff3b0';x.beginPath();x.arc(fx,fy-14,2.8,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-21+k*15,my=py+((k*11)%9);
        x.fillStyle='#e8dcc0';x.fillRect(mx-2,my-10,4,11);
        x.fillStyle=k%2?'#4a8a7a':'#7a9a5a';x.beginPath();
        x.ellipse(mx,my-12,11,7,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(170,255,220,.95)';x.beginPath();
        x.arc(mx+3,my-15,2,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* mist, fireflies and drifting echo motes */
    const px=vx+((hash(k,151)*cam.viewW+T*(9+k%5*3))%(cam.viewW+80))-40;
    const py=vy+((hash(k,157)*cam.viewH+Math.sin(T+k)*18)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,240,230,.40)':'rgba(255,220,170,.84)';
    x.beginPath();x.arc(px,py,k%3?2.4:3,0,7);x.fill();}
}
function echoCamp1189(){const e=sunkenCamp1186('⛺ اردوگاه قلب باتلاق',430,1650);
  return{y:e.y,x:e.x,f:()=>e.f()};}
function echoShrine1189(){const e=sunkenShrine1186('✦ زیارتگاه صدای گمشده',430,440);
  return{y:e.y,x:430,f:()=>{x.save();x.translate(-1190,0);e.f();x.restore()}};}
function echoWatch1189(){const e=sunkenWatch1186('🛖 کلبهٔ دیده‌بانی معبد',1620,500);
  return{y:612,x:1620,f:()=>{x.save();x.translate(0,-1148);e.f();x.restore()}};}
function echoRuins1189(){return floatingRuins1187('🏛 ویرانهٔ معبد صدا');}
function echoBossGuardian1189(){
  return{y:560,x:1340,f:()=>{
    /* visible designed boss body beside the throne, never
       name-only; painted atlas when ready, animated fallback
       while loading, exact name + health plate above the body */
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(2,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
const PIL5=[[560,520,1],[1490,520,1],[520,940,.92],[1528,940,.92],
 [820,720,.8],[1228,720,.8]];
const WIL5=[[340,1540,1.05],[1700,1540,1],[360,440,.9],[1690,440,.9]];
const TREES1189=[[220,420,1],[620,300,.85],[1420,300,.85],[1880,420,.95],
 [240,620,.8],[1808,620,.85],[240,980,.8],[1808,980,.8],
 [240,1160,.75],[1808,1160,.75],[620,1820,.8],[820,1820,.7],
 [1240,1820,.7],[1420,1820,.75],[360,1820,.8],[1740,1820,.85],
 [620,1080,.65],[1420,1080,.65],[760,900,.6],[1290,900,.6],
 [900,340,.7],[1160,340,.7],[700,1500,.65],[1360,1500,.65],
 [300,760,.7],[1750,760,.7]];
const ROCKS1189=[[620,520,.65],[1420,520,.65],[300,840,.7],[1740,840,.75],
 [300,1240,.7],[1740,1240,.75],[900,1820,.65],[1160,1820,.65],
 [760,360,.6],[1290,360,.6],[420,1460,.6],[1630,1460,.6],
 [640,1240,.6],[1410,1240,.6]];
const LANTERNS1189=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [900,1120],[1150,1120],[900,860],[1150,860],[700,1580],[1360,1580],
 [700,520],[1360,520]];
const POOL5=[[360,1120,82],[1680,1120,82],[520,620,64],[1520,620,64]];
AREAS.z2_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL5B)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL5)if(dist(px,py,p[0],p[1])<46*p[2])return true;
  if(dist(px,py,1024,498)<72)return true;
  if(dist(px,py,1340,560)<58)return true; /* visible boss guardian */
  if(dist(px,py,520,1480)<58||dist(px,py,1520,1480)<58)return true;
  if(dist(px,py,700,1020)<50||dist(px,py,1348,1020)<50)return true;
  for(const p of POOL5)if(((px-p[0])/(p[2]+12))**2+((py-p[1])/(p[2]*.52+9))**2<1)return true;
  for(const t of WIL5)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1189)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1189)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1189)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#2c443a','rgba(62,100,80,.55)','rgba(38,68,54,.62)',null);
  richEchoDetail1189(cam);
  POOL5.forEach((p,k)=>ents.push(swampPool(p[0],p[1],p[2],k*2.2+6)));
  WALL5B.forEach(w=>ents.push(sunkenWall(w)));
  PIL5.forEach((p,k)=>ents.push(templePillar(p[0],p[1],p[2],k*1.9)));
  ents.push(echoArena(),echoBossGuardian1189(),
    echoBell(520,1480,1,2.6),echoBell(1520,1480,1,4.8),
    echoBell(700,1020,.82,1.4),echoBell(1348,1020,.82,3.8),
    signPost(900,1460,'قلب باتلاق — معبد صدای گمشده ↑'),
    signPost(1240,1080,'حلقه پژواک ↑'),
    signPost(760,1760,'اردوگاه قلب باتلاق ←'),
    signPost(1300,1760,'ویرانهٔ معبد →'),
    signPost(760,380,'زیارتگاه صدا ←'),
    signPost(1300,380,'کلبهٔ دیده‌بانی →'));
  WIL5.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*3.4+17)));
  TREES1189.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*1.31+89)));
  ROCKS1189.forEach((r,k)=>ents.push(swampRock1185(r[0],r[1],r[2],k+83)));
  LANTERNS1189.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+13)));
  ents.push(echoCamp1189(),echoShrine1189(),
    echoWatch1189(),echoRuins1189());
 }};

/* v1165 region3 Cold Iron Mountain all5: valley bridge, mountain
   climb beside rocks, mine elevator, ice slide, boss peak arena.
   Every pine/rock/crystal/tower/cart/pillar is its own depth entity
   with foundation stones, contact shadow, exact footprint. No plate. */
function snowfall(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.strokeStyle='rgba(235,248,255,.55)';x.lineCap='round';x.lineWidth=3;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:22);k++){const px=vx+((hash(k,seed)*1700 /* v1201 FPS heat haze lighter when struggling */+T*(120+hash(k,seed+2)*90))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+T*74)%(cam.viewH+140))-70;
    x.beginPath();x.moveTo(px,py);x.lineTo(px+16,py+7);x.stroke();
    x.fillStyle='rgba(250,253,255,.9)';x.beginPath();x.arc(px,py,3.2,0,7);x.fill()}}
function snowPine(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,62*s);
  x.fillStyle='#5d6874';x.beginPath();x.ellipse(px,py+8,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#e8f2f8';x.beginPath();x.ellipse(px,py+2,48*s,15*s,0,0,7);x.fill();
  x.strokeStyle='#3a2c20';x.lineCap='round';x.lineWidth=22*s;
  x.beginPath();x.moveTo(px,py+8);x.lineTo(px,py-92*s);x.stroke();
  x.lineWidth=10*s;for(const dx of[-44,-14,18,46]){x.beginPath();
    x.moveTo(px,py+2);x.quadraticCurveTo(px+dx*s*.6,py+14,px+dx*s,py+20);x.stroke()}
  for(let k=0;k<4;k++){const w=(104-k*19)*s,top=py-(96+k*48)*s,sway=Math.sin(T*1.4+seed+k)*3;
    x.fillStyle=k%2?'#24483e':'#2d5a4a';x.beginPath();
    x.moveTo(px-w,top+58*s);x.quadraticCurveTo(px+sway,top-16*s,px+w,top+58*s);
    x.quadraticCurveTo(px,top+34*s,px-w,top+58*s);x.closePath();x.fill();
    x.fillStyle='rgba(238,248,255,.92)';x.beginPath();
    x.moveTo(px-w*.72,top+42*s);x.quadraticCurveTo(px+sway,top-8*s,px+w*.72,top+42*s);
    x.quadraticCurveTo(px,top+24*s,px-w*.72,top+42*s);x.closePath();x.fill()}
  x.fillStyle='#f4fbff';x.beginPath();x.arc(px,py-292*s,9*s,0,7);x.fill();
}}}
function ironRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+14,66*s);
  x.fillStyle='#46525e';x.beginPath();x.ellipse(px,py+10,64*s,22*s,0,0,7);x.fill();
  x.fillStyle=seed%2?'#5d6874':'#6b7885';x.beginPath();
  x.moveTo(px-58*s,py+12);x.lineTo(px-34*s,py-58*s);x.lineTo(px+8*s,py-86*s);
  x.lineTo(px+52*s,py-42*s);x.lineTo(px+62*s,py+12);x.closePath();x.fill();
  x.fillStyle='rgba(190,220,240,.35)';x.beginPath();
  x.moveTo(px-34*s,py-58*s);x.lineTo(px+8*s,py-86*s);x.lineTo(px+18*s,py-18*s);
  x.lineTo(px-18*s,py-8*s);x.closePath();x.fill();
  x.fillStyle='#eef7fc';x.beginPath();
  x.moveTo(px-30*s,py-56*s);x.lineTo(px+8*s,py-86*s);x.lineTo(px+34*s,py-58*s);
  x.quadraticCurveTo(px,py-42*s,px-30*s,py-56*s);x.closePath();x.fill();
  x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=6*s;
  for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-(34-k*24)*s,py-(6+k*12)*s);
    x.lineTo(px-(8-k*20)*s,py-(30+k*10)*s);x.stroke()}
  x.fillStyle='#d89a5a';for(let k=0;k<4;k++){x.beginPath();
    x.arc(px+(-28+k*18)*s,py-(18+hash(seed,k)*34)*s,4.4*s,0,7);x.fill()}
}}}
function iceCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,54*s);
  x.fillStyle='#46525e';x.beginPath();x.ellipse(px,py+8,54*s,19*s,0,0,7);x.fill();
  x.fillStyle='#dfeef8';x.beginPath();x.ellipse(px,py+2,44*s,14*s,0,0,7);x.fill();
  const glow=.5+.5*Math.sin(T*2.2+seed);
  const g=x.createRadialGradient(px,py-70*s,4,px,py-70*s,92*s);
  g.addColorStop(0,'rgba(150,225,255,'+(.34+.24*glow)+')');
  g.addColorStop(1,'rgba(120,200,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-70*s,92*s,0,7);x.fill();
  for(const c of[[-34,92,-.32],[0,142,0],[36,104,.3],[-12,72,-.14],[18,66,.16]]){
    x.save();x.translate(px+c[0]*s,py+4);x.rotate(c[2]);
    const cg=x.createLinearGradient(0,-c[1]*s,0,0);
    cg.addColorStop(0,'#eaf8ff');cg.addColorStop(.55,'#8fd4f2');cg.addColorStop(1,'#4a90c4');
    x.fillStyle=cg;x.beginPath();x.moveTo(-17*s,0);x.lineTo(0,-c[1]*s);
    x.lineTo(17*s,0);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.75)';x.beginPath();
    x.moveTo(-6*s,-8*s);x.lineTo(0,-c[1]*s);x.lineTo(5*s,-10*s);x.closePath();x.fill();
    x.restore()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-178*s,'💎 بلور سرد','#dff4ff',18,true);
}}}
function valleyGorge(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#2c3844');g.addColorStop(.5,'#101820');g.addColorStop(1,'#2c3844');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  x.strokeStyle='rgba(170,220,250,.5)';x.lineCap='round';
  for(let k=0;k<20;k++){const px=vx+((hash(k,41)*1500+T*150)%(cam.viewW+220))-110;
    const py=990+hash(k,19)*104;x.lineWidth=3.4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+38,py+Math.sin(T*3+k)*5,px+80,py);x.stroke()}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,42);
    x.fillStyle=hash(px,by)<.5?'#54626e':'#687684';x.beginPath();
    x.moveTo(px-44,by+14);x.lineTo(px-18,by-24-hash(px,by)*14);
    x.lineTo(px+18,by-28);x.lineTo(px+46,by+14);x.closePath();x.fill();
    x.fillStyle='#eef7fc';x.beginPath();x.ellipse(px,by-20,28,9,0,0,7);x.fill()}}
function valleyBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const flex=on?Math.sin(T*6)*2.6+Math.sin((hero.y-880)/330*Math.PI)*5:Math.sin(T*1.2);
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+20,150);
    x.fillStyle='#46525e';x.beginPath();x.ellipse(1024,dy+8,154,38,0,0,7);x.fill();
    x.fillStyle='#e8f2f8';x.beginPath();x.ellipse(1024,dy-2,132,27,0,0,7);x.fill();
    for(const px of[918,1130]){shadowE(px,dy+16,48);
      x.fillStyle='#5d6874';x.fillRect(px-30,dy-118,60,132);
      x.fillStyle='#7c8a96';x.fillRect(px-38,dy-136,76,24);
      x.fillStyle='#eef7fc';x.fillRect(px-38,dy-142,76,10);
      x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3.4;
      for(let k=0;k<3;k++)x.strokeRect(px-26,dy-104+k*38,52,32);
      x.fillStyle='#2c3844';x.beginPath();x.arc(px,dy-88,11,0,7);x.fill()}}
  x.save();x.translate(1024,1040+flex);
  shadowE(0,142,76);
  for(let py=-150;py<=150;py+=36){const arch=-Math.cos(py/150*Math.PI/2)*13;
    x.fillStyle=(py/36)%2?'#7a5a38':'#68492c';x.fillRect(-58,py+arch-14,116,28);
    x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=3;x.strokeRect(-58,py+arch-14,116,28);
    x.fillStyle='#3a2a1c';x.beginPath();x.arc(-42,py+arch,3.4,0,7);
    x.arc(42,py+arch,3.4,0,7);x.fill()}
  x.strokeStyle='#39434e';x.lineCap='round';
  for(const sx of[-64,64]){x.lineWidth=8;x.beginPath();x.moveTo(sx,-158);
    x.quadraticCurveTo(sx,0,sx,158);x.stroke();
    x.lineWidth=4.4;x.beginPath();x.moveTo(sx,-158);
    x.quadraticCurveTo(sx,-40,sx,158);x.stroke();
    for(let py=-126;py<=126;py+=42){x.beginPath();x.moveTo(sx,py-28);
      x.lineTo(sx,py+8);x.stroke()}}
  x.restore();
  if(on){x.fillStyle='rgba(240,250,255,.75)';
    for(let k=0;k<6;k++){const dy=((T*92+k*41)%104);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*34,hero.y+24+dy*.42,6,3.4,0,0,7);x.fill()}
    label(1024,800,'🌉 پل دره یخ‌زده','#dff4ff',19,true)}
 }}}
/* v1190 Frozen Gorge main environment: valley bridge towers and
   chains kept; snow camp, gorge ruins, ice shrine and watch hut,
   dense snow pines, iron rocks, crystals and lanterns as separate
   depth entities with foundation, contact shadow and exact
   footprint. Gorge beside the bridge, towers and landmark
   footprints stay closed; bridge centre and branch paths open. */
function richFrozenDetail1190(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1340]]);
  ashPathStones(cam,[[1024,760],[1024,560],[1024,380]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[340,760],[360,640],[400,560]]);
  ashPathStones(cam,[[1830,760],[1800,640],[1780,560]]);
  ashPathStones(cam,[[760,1320],[560,1320],[380,1320]]);
  ashPathStones(cam,[[1290,1320],[1500,1320],[1700,1320]]);
  ashPathStones(cam,[[760,760],[560,760],[380,760]]);
  ashPathStones(cam,[[1290,760],[1500,760],[1700,760]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+113,gy/s+127),px=gx+24+h*86,py=gy+26+hash(gy,gx+83)*82;
    if(py>872&&py<1208)continue; /* frozen gorge owns this band */
    if(h<.30){x.fillStyle='rgba(240,250,255,.88)';x.beginPath();
      x.ellipse(px,py,64,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(196,220,238,.72)';x.beginPath();
      x.ellipse(px-12,py+7,42,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,48,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
    }else if(h<.50){x.fillStyle='rgba(150,205,240,.46)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(235,250,255,.72)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){x.beginPath();
        x.moveTo(px-38+k*18,py+8-k*7);
        x.lineTo(px-8+k*20,py-8+k*5);x.lineTo(px+24+k*12,py+4-k*6);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<4;k++){x.beginPath();
        x.arc(px-30+k*20,py-10+hash(k,px)*18,2.4,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(92,108,124,.38)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6874':'#7c8a96';
        x.beginPath();x.ellipse(px-30+k*13,py+((k*17)%15)-7,9,5.5,k,0,7);x.fill();
        x.fillStyle='#eef7fc';x.beginPath();
        x.ellipse(px-30+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
      x.strokeStyle='#b87333';x.lineWidth=4;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-34+k*26,py+8);
        x.lineTo(px-12+k*26,py-12);x.stroke()}
    }else if(h<.85){x.strokeStyle='rgba(92,140,140,.92)';x.lineWidth=3.2;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.8+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-28,px+k*16+sway*1.6,py-50+Math.abs(k)*5);x.stroke();
        x.fillStyle='#eaf8ff';x.beginPath();
        x.arc(px+k*16+sway*1.6,py-53+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#dfeef8';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-24-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(150,225,255,.9)';x.beginPath();
        x.arc(mx,my-16-k*4,2.4,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* wind-blown snow and ice motes */
    const px=vx+((hash(k,163)*cam.viewW+T*(16+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,167)*cam.viewH+Math.sin(T+k)*16)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(240,250,255,.55)':'rgba(170,225,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.3:3,0,7);x.fill();}
}
function frozenCamp1190(label1220){
  return{y:1690,x:430,f:()=>{
    shadowE(430,1688,244);
    x.fillStyle='rgba(214,232,244,.52)';x.beginPath();
    x.ellipse(430,1656,246,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
      shadowE(tx,ty+54,102);
      x.fillStyle='#4a6076';x.beginPath();
      x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#38506a';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
      x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
      x.fillStyle='#101c28';x.beginPath();
      x.moveTo(tx-33*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#3a2c20';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3.4+tx)*7;
      x.fillStyle='#3a7ca8';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+42*flip,ty-140+wave,tx+60*flip,ty-124+wave);
      x.quadraticCurveTo(tx+28*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(430,1674,68);
    x.fillStyle='#2c3844';x.beginPath();x.ellipse(430,1666,56,23,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
      x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1642,23,40+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=16;
    x.beginPath();x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
    for(const[cx,cy]of[[226,1700],[640,1696]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.fillStyle='#eef7fc';x.fillRect(cx-34,cy-34,68,10);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[206,1628],[664,1596]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(cx,cy-40,28,9,0,0,7);x.fill();
      x.strokeStyle='#39434e';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,1650)<980)
      label(430,1438,label1220||'⛺ اردوگاه درهٔ یخ‌زده','#dff4ff',20,true);
  }};}
function frozenShrine1190(label1220){
  return{y:500,x:430,f:()=>{
    shadowE(430,498,228);
    x.fillStyle='rgba(214,232,244,.48)';x.beginPath();
    x.ellipse(430,468,230,80,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
      px=430+Math.cos(a)*170,py=468+Math.sin(a)*55,h=72+((k*37)%52);
      shadowE(px,py+8,33);x.fillStyle=k%2?'#54626e':'#687684';
      x.beginPath();x.moveTo(px-23,py+8);x.lineTo(px-15,py-h);
      x.lineTo(px+8,py-h-15);x.lineTo(px+23,py+8);x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(px-15,py-h);x.lineTo(px+8,py-h-15);x.lineTo(px+14,py-h+4);
      x.quadraticCurveTo(px,py-h-4,px-15,py-h);x.closePath();x.fill()}
    shadowE(430,476,74);
    x.fillStyle='#46525e';x.beginPath();x.ellipse(430,466,80,27,0,0,7);x.fill();
    x.fillStyle='#5d6874';x.fillRect(380,394,100,64);
    x.fillStyle='#e8f2f8';x.fillRect(366,378,128,22);
    for(const[dx,h]of[[-33,88],[0,126],[33,100]]){
      const g=x.createLinearGradient(430+dx,378-h,430+dx,378);
      g.addColorStop(0,'rgba(240,252,255,.98)');g.addColorStop(1,'rgba(90,180,230,.92)');
      x.fillStyle=g;x.beginPath();x.moveTo(430+dx-16,378);
      x.lineTo(430+dx,378-h);x.lineTo(430+dx+16,378);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    const g=x.createRadialGradient(430,314,4,430,314,116);
    g.addColorStop(0,'rgba(170,225,255,'+(.42+.28*f)+')');
    g.addColorStop(1,'rgba(120,200,255,0)');
    x.fillStyle=g;x.beginPath();x.arc(430,314,116,0,7);x.fill();
    x.strokeStyle='rgba(200,240,255,.58)';x.lineWidth=3.4;
    for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
      x.beginPath();x.ellipse(430,336,28+ph*128,10+ph*40,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,440)<980)
      label(430,202,label1220||'✦ زیارتگاه آهن سرد','#dff4ff',20,true);
  }};}
function frozenWatch1190(label1220){
  return{y:612,x:1620,f:()=>{
    shadowE(1620,610,186);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,580,188,64,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
      x.beginPath();x.moveTo(1620+dx,580+dy);x.lineTo(1620+dx*.82,404);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();
      x.ellipse(1620+dx,586+dy,24,11,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.ellipse(1620+dx,580+dy,20,7,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(1532,538);x.lineTo(1708,458);x.stroke();
    x.beginPath();x.moveTo(1708,538);x.lineTo(1532,458);x.stroke();
    shadowE(1620,416,140);
    x.fillStyle='#5d4a2e';x.fillRect(1498,256,244,164);
    x.fillStyle='#6e5a38';x.fillRect(1498,256,244,26);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=1530;px<1742;px+=42){x.beginPath();
      x.moveTo(px,282);x.lineTo(px,420);x.stroke()}
    x.fillStyle='#38506a';x.beginPath();
    x.moveTo(1468,268);x.lineTo(1620,144);x.lineTo(1772,268);
    x.lineTo(1730,292);x.lineTo(1620,196);x.lineTo(1510,292);x.closePath();x.fill();
    x.fillStyle='#eef7fc';x.beginPath();
    x.moveTo(1504,238);x.lineTo(1620,144);x.lineTo(1736,238);
    x.quadraticCurveTo(1620,196,1504,238);x.closePath();x.fill();
    x.fillStyle='#101c28';x.fillRect(1586,304,68,116);
    x.fillStyle='rgba(255,226,160,.96)';x.fillRect(1518,302,42,52);
    x.fillRect(1680,302,42,52);
    x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(1518,302,42,52);x.strokeRect(1680,302,42,52);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-28,28]){x.beginPath();
      x.moveTo(1620+dx,616);x.lineTo(1620+dx,420);x.stroke()}
    for(let py=450;py<612;py+=36){x.beginPath();
      x.moveTo(1592,py);x.lineTo(1648,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(1620,144);x.lineTo(1620,84);x.stroke();
    const wave=Math.sin(T*3.6)*7;
    x.fillStyle='#3a7ca8';x.beginPath();x.moveTo(1620,84);
    x.quadraticCurveTo(1664,92+wave,1684,110+wave);
    x.quadraticCurveTo(1652,118,1620,114);x.closePath();x.fill();
    if(dist(hero.x,hero.y,1620,500)<980)
      label(1620,52,label1220||'🛖 کلبهٔ دیده‌بانی دره','#dff4ff',20,true);
  }};}
function frozenRuins1190(label1220){
  return{y:1690,x:1620,f:()=>{
    shadowE(1620,1688,248);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,1656,250,88,0,0,7);x.fill();
    for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],
        [1480,1588,110,84],[1690,1588,110,104]]){
      shadowE(wx+ww/2,wy+12,ww/2);
      x.fillStyle='#5d6874';x.fillRect(wx,wy-wh,ww,wh);
      x.fillStyle='#eef7fc';x.fillRect(wx,wy-wh,ww,14);
      x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3.4;
      for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();
        x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=7;
      x.beginPath();x.moveTo(wx+18,wy-wh+18);
      x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-10);x.stroke();
      x.fillStyle='#d89a5a';for(let k=0;k<4;k++){x.beginPath();
        x.arc(wx+24+k*28,wy-wh+34+k*26,4.4,0,7);x.fill()}}
    shadowE(1620,1674,76);
    x.fillStyle='#54626e';x.beginPath();x.ellipse(1620,1666,82,28,0,0,7);x.fill();
    x.fillStyle='#7c8a96';x.fillRect(1592,1518,56,142);
    x.fillStyle='rgba(220,240,252,.34)';x.fillRect(1592,1518,18,142);
    x.fillStyle='#5d6874';x.fillRect(1578,1494,84,28);x.fillRect(1578,1638,84,26);
    x.fillStyle='#eef7fc';x.fillRect(1578,1486,84,12);
    x.strokeStyle='#39434e';x.lineCap='round';
    for(let k=0;k<4;k++){x.lineWidth=8-k;x.beginPath();
      x.moveTo(1548,1668-k*14);
      x.quadraticCurveTo(1620,1596-k*18+Math.sin(T*1.5+k)*3,1694,1662-k*14);x.stroke()}
    for(const bx of[1510,1730]){shadowE(bx,1712,42);
      x.fillStyle='#46525e';x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
      x.fillStyle='#2c3844';x.fillRect(bx-24,1668,48,34);
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(140,220,255,.92)';x.beginPath();
      x.ellipse(bx,1652,15,28+9*f,0,0,7);x.fill();
      x.fillStyle='rgba(255,255,255,.98)';x.beginPath();
      x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1650)<980)
      label(1620,1438,label1220||'🏛 ویرانهٔ پل‌بانان آهن سرد','#dff4ff',20,true);
  }};}
const TREES1190=[[220,420,1],[620,260,.85],[1420,260,.85],[1880,420,.95],
 [240,620,.8],[1808,620,.85],[240,760,.75],[1808,760,.75],
 [240,1320,.8],[1808,1320,.8],[220,1500,.85],[1880,1500,.85],
 [620,1820,.8],[820,1820,.7],[1240,1820,.7],[1420,1820,.75],
 [360,1820,.8],[1740,1820,.85],[620,820,.65],[1420,820,.65],
 [620,1260,.65],[1420,1260,.65],[900,340,.7],[1160,340,.7],
 [320,520,.9],[1720,500,.85]];
const ROCKS1190=[[620,520,.7],[1420,520,.7],[300,840,.7],[1740,840,.75],
 [300,1240,.7],[1740,1240,.75],[900,1820,.65],[1160,1820,.65],
 [760,360,.6],[1290,360,.6],[420,1460,.6],[1630,1460,.6],
 [640,1240,.6],[1410,1240,.6]];
const LANTERNS1190=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [900,1260],[1150,1260],[900,820],[1150,820],[900,620],[1150,620],
 [700,1580],[1360,1580],[700,520],[1360,520]];
const CRY1190=[[760,730,.75],[1300,730,.75],[760,1320,.7],
 [1300,1320,.7],[520,360,.65],[1420,360,.65]];
AREAS.z3_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true;
  if(dist(px,py,918,902)<42||dist(px,py,1130,902)<42||
     dist(px,py,918,1178)<42||dist(px,py,1130,1178)<42)return true;
  for(const t of TREES1190)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1190)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1190)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRY1190)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#778695','rgba(196,216,230,.55)','rgba(112,130,146,.62)',
    (px,py)=>py>890&&py<1190);
  richFrozenDetail1190(cam);valleyGorge(cam);snowfall(cam,31);
  ents.push(valleyBridge(),
    signPost(900,1300,'گذرگاه یخ‌زده — پل دره ↑'),
    signPost(1260,640,'معدن آهن ↗'),
    signPost(760,1760,'اردوگاه دره ←'),
    signPost(1300,1760,'ویرانهٔ پل‌بانان →'),
    signPost(760,380,'زیارتگاه آهن سرد ←'),
    signPost(1300,380,'کلبهٔ دیده‌بانی →'));
  TREES1190.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.31+97)));
  ROCKS1190.forEach((r,k)=>ents.push(ironRock(r[0],r[1],r[2],k+89)));
  LANTERNS1190.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+17)));
  CRY1190.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.7+5)));
  ents.push(frozenCamp1190(),frozenShrine1190(),
    frozenWatch1190(),frozenRuins1190());
 }};
const CLIMB_R3=[[1024,1010],[790,850],[1040,700],[820,550],[1024,420]];
function onClimbR3(px,py){for(let k=0;k<CLIMB_R3.length-1;k++)
  if(distSeg(px,py,CLIMB_R3[k],CLIMB_R3[k+1])<74)return true;return false}
function mountainSlope(){const climbing=onClimbR3(hero.x,hero.y)&&hero.y<1020;
  return{y:1020,x:1024,f:()=>{
  shadowE(1024,1012,575);
  const tiers=[[448,1020,1600,1020,1484,742,564,742,'#4c5864'],
               [564,762,1484,762,1384,584,664,584,'#5d6c7a'],
               [664,604,1384,604,1292,452,756,452,'#71808e']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(238,248,255,.34)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-44,t[5]+38);
    x.lineTo(t[6]+44,t[7]+38);x.closePath();x.fill();
    x.strokeStyle='rgba(30,42,54,.5)';x.lineWidth=4;
    for(let k=0;k<7;k++){const px=t[6]+70+k*((t[4]-t[6]-140)/6);
      x.beginPath();x.moveTo(px,t[7]+44);x.lineTo(px-26,t[1]-34);x.stroke()}
    x.strokeStyle='#b87333';x.lineCap='round';
    for(let k=0;k<5;k++){const px=t[6]+90+k*((t[4]-t[6]-180)/4);
      x.lineWidth=6;x.beginPath();x.moveTo(px,t[1]-26);
      x.quadraticCurveTo(px+34,(t[1]+t[7])/2,px+8,t[7]+52);x.stroke();
      x.fillStyle='#d89a5a';for(let j=0;j<3;j++){x.beginPath();
        x.arc(px+10+j*12,t[1]-52-j*30,4.6,0,7);x.fill()}}}
  x.fillStyle='#e6f1f8';x.beginPath();x.ellipse(1024,460,276,60,0,0,7);x.fill();
  x.strokeStyle='#8a97a4';x.lineCap='round';x.lineWidth=68;x.beginPath();
  x.moveTo(CLIMB_R3[0][0],CLIMB_R3[0][1]);
  for(const p of CLIMB_R3.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(250,253,255,.82)';x.lineWidth=42;x.beginPath();
  x.moveTo(CLIMB_R3[0][0],CLIMB_R3[0][1]);
  for(const p of CLIMB_R3.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(70,88,104,.55)';x.lineWidth=5;x.setLineDash([18,22]);
  x.beginPath();x.moveTo(CLIMB_R3[0][0],CLIMB_R3[0][1]);
  for(const p of CLIMB_R3.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB_R3[seg][0]+(CLIMB_R3[seg+1][0]-CLIMB_R3[seg][0])*u+(k%2?72:-72);
    const py=CLIMB_R3[seg][1]+(CLIMB_R3[seg+1][1]-CLIMB_R3[seg][1])*u;
    shadowE(px,py+14,38);x.fillStyle='#54626e';x.beginPath();
    x.moveTo(px-34,py+14);x.lineTo(px-14,py-38);x.lineTo(px+20,py-46);
    x.lineTo(px+38,py+14);x.closePath();x.fill();
    x.fillStyle='#eef7fc';x.beginPath();x.ellipse(px+2,py-36,24,9,0,0,7);x.fill();
    x.strokeStyle='#a8895c';x.lineWidth=8;x.lineCap='round';x.beginPath();
    x.moveTo(px,py-28);x.lineTo(px+(k%2?-42:42),py-14);x.stroke();
    x.strokeStyle='#b87333';x.lineWidth=5;x.beginPath();
    x.moveTo(px-16,py+2);x.lineTo(px+8,py-20);x.stroke()}
  shadowE(900,472,64);x.fillStyle='#54626e';
  for(const[dx,dy,w]of[[0,0,96],[-8,-30,72],[4,-56,48]]){
    x.beginPath();x.ellipse(900+dx,462+dy,w/2,17,0,0,7);x.fill();
    x.fillStyle='#eef7fc';x.beginPath();
    x.ellipse(900+dx,452+dy,w/2-8,8,0,0,7);x.fill();x.fillStyle='#5d6874'}
  for(let k=0;k<6;k++){x.fillStyle=k%2?'#7c8a96':'#5d6874';x.beginPath();
    x.arc(1052+k*17,470-hash(k,7)*16,10,0,7);x.fill();
    x.fillStyle='#d89a5a';x.beginPath();x.arc(1056+k*17,466-hash(k,7)*16,3.6,0,7);x.fill()}
  x.strokeStyle='#3a2818';x.lineWidth=9;x.beginPath();
  x.moveTo(1164,462);x.lineTo(1164,330);x.stroke();
  const wav=Math.sin(T*4.4)*7;x.fillStyle='#3a7ca8';x.beginPath();
  x.moveTo(1164,332);x.quadraticCurveTo(1224,322+wav,1264,340+wav);
  x.lineTo(1164,368);x.closePath();x.fill();
  if(climbing){x.fillStyle='rgba(240,250,255,.8)';
    for(let k=0;k<7;k++){const dy=((T*88+k*37)%96);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*30,hero.y+22+dy*.36,7,3.8,0,0,7);x.fill()}
    label(1024,330,'🧗 بالا رفتن کنار سنگ‌های کوه','#dff4ff',19,true)}
 }}}

/* v1191 Abandoned Iron Mine climb main environment: switchback
   beside handhold rocks, wooden pegs and copper/iron veins kept;
   miners camp, mine ruins with headframe, iron-vein shrine and
   watch hut, dense snow pines, iron rocks, crystals and lanterns
   as separate depth entities with foundation, contact shadow and
   exact footprint. Slope beside the climb and landmark footprints
   stay closed; climb, summit and branch paths stay open. */
function richMineDetail1191(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1300],[1024,1100]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[340,760],[360,640],[400,560]]);
  ashPathStones(cam,[[1830,760],[1800,640],[1780,560]]);
  ashPathStones(cam,[[760,1320],[560,1320],[380,1320]]);
  ashPathStones(cam,[[1290,1320],[1500,1320],[1700,1320]]);
  ashPathStones(cam,[[340,1180],[300,980],[260,820]]);
  ashPathStones(cam,[[1710,1180],[1760,980],[1800,820]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+131,gy/s+137),px=gx+24+h*86,py=gy+26+hash(gy,gx+89)*82;
    if(px>420&&px<1630&&py>390&&py<1050)continue; /* slope owns centre */
    if(h<.28){x.fillStyle='rgba(240,250,255,.88)';x.beginPath();
      x.ellipse(px,py,64,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(196,220,238,.72)';x.beginPath();
      x.ellipse(px-12,py+7,42,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,48,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
    }else if(h<.48){x.fillStyle='rgba(92,108,124,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6874':'#7c8a96';
        x.beginPath();x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#eef7fc';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=4.4;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-36+k*28,py+9);
        x.lineTo(px-12+k*28,py-13);x.stroke()}
      x.fillStyle='#d89a5a';for(let k=0;k<4;k++){x.beginPath();
        x.arc(px-28+k*19,py-6+hash(k,px)*12,3.8,0,7);x.fill()}
    }else if(h<.66){x.fillStyle='rgba(150,205,240,.44)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(235,250,255,.72)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){x.beginPath();
        x.moveTo(px-38+k*18,py+8-k*7);
        x.lineTo(px-8+k*20,py-8+k*5);x.lineTo(px+24+k*12,py+4-k*6);x.stroke()}
    }else if(h<.84){x.strokeStyle='rgba(70,116,96,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.6,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#eaf8ff';x.beginPath();
        x.arc(px+k*16+sway*1.6,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#dfeef8';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(150,225,255,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* snow and iron-dust motes */
    const px=vx+((hash(k,173)*cam.viewW+T*(18+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,179)*cam.viewH+Math.sin(T+k)*16)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(240,250,255,.55)':'rgba(216,154,90,.9)';
    x.beginPath();x.arc(px,py,k%3?2.3:3,0,7);x.fill();}
}
function mineCamp1191(){
  return{y:1690,x:430,f:()=>{
    shadowE(430,1688,244);
    x.fillStyle='rgba(214,232,244,.52)';x.beginPath();
    x.ellipse(430,1656,246,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
      shadowE(tx,ty+54,102);
      x.fillStyle='#54626e';x.beginPath();
      x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#46525e';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
      x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
      x.fillStyle='#101c28';x.beginPath();
      x.moveTo(tx-33*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#3a2c20';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3.4+tx)*7;
      x.fillStyle='#b87333';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+42*flip,ty-140+wave,tx+60*flip,ty-124+wave);
      x.quadraticCurveTo(tx+28*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(430,1674,68);
    x.fillStyle='#2c3844';x.beginPath();x.ellipse(430,1666,56,23,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
      x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1642,23,40+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=16;
    x.beginPath();x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
    for(const[cx,cy]of[[226,1700],[640,1696]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.fillStyle='#eef7fc';x.fillRect(cx-34,cy-34,68,10);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[206,1628],[664,1596]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(cx,cy-40,28,9,0,0,7);x.fill();
      x.strokeStyle='#39434e';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    for(const[px,py,flip]of[[360,1740,1],[512,1746,-1]]){ /* pickaxes */
      x.strokeStyle='#6b4f34';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px,py);x.lineTo(px+34*flip,py-52);x.stroke();
      x.strokeStyle='#7c8a96';x.lineWidth=7;x.beginPath();
      x.moveTo(px+6*flip,py-66);x.quadraticCurveTo(px+38*flip,py-78,px+62*flip,py-52);x.stroke()}
    for(let k=0;k<7;k++){x.fillStyle=k%2?'#7c8a96':'#5d6874';x.beginPath();
      x.arc(292+k*16,1762-hash(k,3)*14,10,0,7);x.fill();
      x.fillStyle='#d89a5a';x.beginPath();x.arc(296+k*16,1758-hash(k,3)*14,3.4,0,7);x.fill()}
    if(dist(hero.x,hero.y,430,1650)<980)
      label(430,1438,'⛺ اردوگاه معدنچیان رها شده','#dff4ff',20,true);
  }};}
function mineShrine1191(){
  return{y:500,x:430,f:()=>{
    shadowE(430,498,228);
    x.fillStyle='rgba(214,232,244,.48)';x.beginPath();
    x.ellipse(430,468,230,80,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
      px=430+Math.cos(a)*170,py=468+Math.sin(a)*55,h=72+((k*37)%52);
      shadowE(px,py+8,33);x.fillStyle=k%2?'#54626e':'#687684';
      x.beginPath();x.moveTo(px-23,py+8);x.lineTo(px-15,py-h);
      x.lineTo(px+8,py-h-15);x.lineTo(px+23,py+8);x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(px-15,py-h);x.lineTo(px+8,py-h-15);x.lineTo(px+14,py-h+4);
      x.quadraticCurveTo(px,py-h-4,px-15,py-h);x.closePath();x.fill();
      x.strokeStyle='#b87333';x.lineWidth=4;x.beginPath();
      x.moveTo(px-10,py-8);x.lineTo(px+4,py-h+16);x.stroke()}
    shadowE(430,476,74);
    x.fillStyle='#46525e';x.beginPath();x.ellipse(430,466,80,27,0,0,7);x.fill();
    x.fillStyle='#5d6874';x.fillRect(380,394,100,64);
    x.fillStyle='#e8f2f8';x.fillRect(366,378,128,22);
    for(const[dx,h]of[[-33,88],[0,126],[33,100]]){
      const g=x.createLinearGradient(430+dx,378-h,430+dx,378);
      g.addColorStop(0,'rgba(240,252,255,.98)');g.addColorStop(1,'rgba(184,115,51,.92)');
      x.fillStyle=g;x.beginPath();x.moveTo(430+dx-16,378);
      x.lineTo(430+dx,378-h);x.lineTo(430+dx+16,378);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    const g=x.createRadialGradient(430,314,4,430,314,116);
    g.addColorStop(0,'rgba(216,154,90,'+(.4+.28*f)+')');
    g.addColorStop(1,'rgba(184,115,51,0)');
    x.fillStyle=g;x.beginPath();x.arc(430,314,116,0,7);x.fill();
    x.strokeStyle='rgba(240,200,150,.58)';x.lineWidth=3.4;
    for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
      x.beginPath();x.ellipse(430,336,28+ph*128,10+ph*40,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,440)<980)
      label(430,202,'✦ زیارتگاه رگهٔ آهن','#dff4ff',20,true);
  }};}
function mineWatch1191(){
  return{y:612,x:1620,f:()=>{
    shadowE(1620,610,186);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,580,188,64,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
      x.beginPath();x.moveTo(1620+dx,580+dy);x.lineTo(1620+dx*.82,404);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();
      x.ellipse(1620+dx,586+dy,24,11,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.ellipse(1620+dx,580+dy,20,7,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(1532,538);x.lineTo(1708,458);x.stroke();
    x.beginPath();x.moveTo(1708,538);x.lineTo(1532,458);x.stroke();
    shadowE(1620,416,140);
    x.fillStyle='#5d4a2e';x.fillRect(1498,256,244,164);
    x.fillStyle='#6e5a38';x.fillRect(1498,256,244,26);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=1530;px<1742;px+=42){x.beginPath();
      x.moveTo(px,282);x.lineTo(px,420);x.stroke()}
    x.fillStyle='#46525e';x.beginPath();
    x.moveTo(1468,268);x.lineTo(1620,144);x.lineTo(1772,268);
    x.lineTo(1730,292);x.lineTo(1620,196);x.lineTo(1510,292);x.closePath();x.fill();
    x.fillStyle='#eef7fc';x.beginPath();
    x.moveTo(1504,238);x.lineTo(1620,144);x.lineTo(1736,238);
    x.quadraticCurveTo(1620,196,1504,238);x.closePath();x.fill();
    x.fillStyle='#101c28';x.fillRect(1586,304,68,116);
    x.fillStyle='rgba(255,226,160,.96)';x.fillRect(1518,302,42,52);
    x.fillRect(1680,302,42,52);
    x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(1518,302,42,52);x.strokeRect(1680,302,42,52);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-28,28]){x.beginPath();
      x.moveTo(1620+dx,616);x.lineTo(1620+dx,420);x.stroke()}
    for(let py=450;py<612;py+=36){x.beginPath();
      x.moveTo(1592,py);x.lineTo(1648,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(1620,144);x.lineTo(1620,84);x.stroke();
    const wave=Math.sin(T*3.6)*7;
    x.fillStyle='#b87333';x.beginPath();x.moveTo(1620,84);
    x.quadraticCurveTo(1664,92+wave,1684,110+wave);
    x.quadraticCurveTo(1652,118,1620,114);x.closePath();x.fill();
    if(dist(hero.x,hero.y,1620,500)<980)
      label(1620,52,'🛖 کلبهٔ دیده‌بانی معدن','#dff4ff',20,true);
  }};}
function mineRuins1191(){
  return{y:1690,x:1620,f:()=>{
    shadowE(1620,1688,248);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,1656,250,88,0,0,7);x.fill();
    for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],
        [1480,1588,110,84],[1690,1588,110,104]]){
      shadowE(wx+ww/2,wy+12,ww/2);
      x.fillStyle='#5d6874';x.fillRect(wx,wy-wh,ww,wh);
      x.fillStyle='#eef7fc';x.fillRect(wx,wy-wh,ww,14);
      x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3.4;
      for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();
        x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=7;
      x.beginPath();x.moveTo(wx+18,wy-wh+18);
      x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-10);x.stroke();
      x.fillStyle='#d89a5a';for(let k=0;k<4;k++){x.beginPath();
        x.arc(wx+24+k*28,wy-wh+34+k*26,4.4,0,7);x.fill()}}
    /* abandoned headframe with wheel, cable and hanging cage */
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=15;
    for(const dx of[-64,64]){x.beginPath();
      x.moveTo(1620+dx,1674);x.lineTo(1620+dx*.42,1468);x.stroke()}
    x.lineWidth=10;x.beginPath();x.moveTo(1568,1580);x.lineTo(1672,1500);x.stroke();
    x.beginPath();x.moveTo(1672,1580);x.lineTo(1568,1500);x.stroke();
    const sway=Math.sin(T*1.3)*5;
    x.strokeStyle='#39434e';x.lineWidth=8;x.beginPath();
    x.arc(1620,1452,34,T*.4,T*.4+5.4);x.stroke();
    x.strokeStyle='#6b5636';x.lineWidth=5;x.beginPath();
    x.moveTo(1620,1452);x.lineTo(1620+sway,1568);x.stroke();
    shadowE(1620+sway,1648,52);
    x.strokeStyle='#39434e';x.lineWidth=7;
    x.strokeRect(1578+sway,1568,84,74);
    for(let px=-28;px<=28;px+=28){x.beginPath();
      x.moveTo(1620+sway+px,1568);x.lineTo(1620+sway+px,1642);x.stroke()}
    x.fillStyle='#5d4630';x.fillRect(1572+sway,1638,96,14);
    for(const bx of[1510,1730]){shadowE(bx,1712,42);
      x.fillStyle='#46525e';x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
      x.fillStyle='#2c3844';x.fillRect(bx-24,1668,48,34);
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(255,160,80,.92)';x.beginPath();
      x.ellipse(bx,1652,15,28+9*f,0,0,7);x.fill();
      x.fillStyle='rgba(255,255,255,.98)';x.beginPath();
      x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1650)<980)
      label(1620,1398,'🏛 ویرانهٔ معدن آهن رها شده','#dff4ff',20,true);
  }};}
const TREES1191=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,620,.8],[1808,620,.85],
 [240,900,.75],[1808,900,.75],[220,1320,.8],[1830,1320,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1120,.65],[1420,1120,.65],[520,1320,.65],[1530,1320,.65],
 [320,520,.9],[1860,500,.85]];
const ROCKS1191=[[360,760,.7],[1690,760,.75],[360,1040,.7],[1690,1040,.75],
 [900,1840,.65],[1160,1840,.65],[760,360,.6],[1290,360,.6],
 [420,1460,.6],[1630,1460,.6],[640,1240,.6],[1410,1240,.6],
 [240,1680,.65],[1860,1680,.65]];
const LANTERNS1191=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [700,1580],[1360,1580],[330,700],[1720,700],[340,1320],[1760,1320],
 [900,1120],[1150,1120]];
const CRY1191=[[520,360,.7],[1760,300,.65],[300,1420,.7],
 [1750,1420,.7],[540,1200,.65],[1510,1200,.65]];
AREAS.z3_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>448&&px<1600&&py>420&&py<1020){
    const summit=py<516&&px>742&&px<1306;
    if(!onClimbR3(px,py)&&!summit)return true;
  }
  for(const t of TREES1191)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1191)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1191)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRY1191)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#6e7f8e','rgba(188,210,226,.55)','rgba(104,122,138,.62)',
    (px,py)=>py>410&&py<1030);
  richMineDetail1191(cam);snowfall(cam,32);
  ents.push(mountainSlope(),
    signPost(820,1080,'معدن رها شده آهن — کنار سنگ‌ها بالا برو'),
    signPost(760,1760,'اردوگاه معدنچیان ←'),
    signPost(1300,1760,'ویرانهٔ معدن →'),
    signPost(700,420,'زیارتگاه رگهٔ آهن ←'),
    signPost(1360,380,'کلبهٔ دیده‌بانی →'),
    signPost(1460,1560,'پرچم کوه ↗'));
  TREES1191.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.31+103)));
  ROCKS1191.forEach((r,k)=>ents.push(ironRock(r[0],r[1],r[2],k+97)));
  LANTERNS1191.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+19)));
  CRY1191.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.7+7)));
  ents.push(mineCamp1191(),mineShrine1191(),
    mineWatch1191(),mineRuins1191());
 }};
function mineShaft(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#26313c');g.addColorStop(.5,'#0c1218');g.addColorStop(1,'#26313c');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,918+Math.sin(px*.005+1)*18);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,1162+Math.sin(px*.004)*18);
  x.closePath();x.fill();
  x.fillStyle='rgba(150,225,255,.75)';
  for(let k=0;k<18;k++){const px=vx+hash(k,53)*(cam.viewW+80)-40;
    const py=960+hash(k,29)*160;x.beginPath();
    x.moveTo(px,py-14);x.lineTo(px+8,py+10);x.lineTo(px-8,py+10);x.closePath();x.fill()}
  for(let px=Math.floor(vx/92)*92;px<vx+cam.viewW+92;px+=92)
   for(const by of[910+Math.sin(px*.005+1)*18,1170+Math.sin(px*.004)*18]){
    if(Math.abs(px-1024)<170)continue;shadowE(px,by+12,44);
    x.fillStyle=hash(px,by)<.5?'#4c5864':'#5f6d7a';x.beginPath();
    x.moveTo(px-46,by+14);x.lineTo(px-20,by-26);x.lineTo(px+20,by-30);
    x.lineTo(px+48,by+14);x.closePath();x.fill();
    x.fillStyle='#dfeef8';x.beginPath();x.ellipse(px,by-22,29,9,0,0,7);x.fill()}}
function mineElevator(){const on=Math.abs(hero.x-1024)<58&&hero.y>880&&hero.y<1210;
  const cageY=on?Math.max(950,Math.min(1130,hero.y)):1040+Math.sin(T*.7)*54;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+20,168);
    x.fillStyle='#46525e';x.beginPath();x.ellipse(1024,dy+8,172,40,0,0,7);x.fill();
    x.fillStyle='#dfeef8';x.beginPath();x.ellipse(1024,dy-2,148,28,0,0,7);x.fill();
    for(const px of[884,1164]){shadowE(px,dy+16,52);
      x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=20;
      x.beginPath();x.moveTo(px,dy+14);x.lineTo(px+(px<1024?34:-34),dy-150);x.stroke();
      x.fillStyle='#5d6874';x.beginPath();x.ellipse(px,dy+12,42,17,0,0,7);x.fill()}
    x.strokeStyle='#5d4630';x.lineWidth=17;x.beginPath();
    x.moveTo(884,dy-150);x.lineTo(1164,dy-150);x.stroke();
    x.fillStyle='#39434e';x.beginPath();x.arc(1024,dy-150,27,0,7);x.fill();
    x.strokeStyle='#a8895c';x.lineWidth=6;x.beginPath();
    x.arc(1024,dy-150,18,T,T+4.4);x.stroke()}
  x.strokeStyle='#2c343c';x.lineCap='round';
  for(const sx of[958,1090]){x.lineWidth=9;x.beginPath();x.moveTo(sx,752);
    x.lineTo(sx,1328);x.stroke();
    x.lineWidth=4;x.beginPath();x.moveTo(sx+(sx<1024?-16:16),752);
    x.lineTo(sx+(sx<1024?-16:16),1328);x.stroke()}
  x.strokeStyle='#6b5636';x.lineWidth=6;
  for(const sx of[990,1058]){x.beginPath();x.moveTo(sx,752);
    x.lineTo(sx,cageY-92);x.stroke()}
  const cwY=1040-(cageY-1040);
  shadowE(1196,cwY+72,48);x.fillStyle='#39434e';x.fillRect(1162,cwY-58,68,126);
  x.fillStyle='#b87333';x.fillRect(1162,cwY-58,68,16);x.fillRect(1162,cwY+42,68,14);
  x.strokeStyle='#6b5636';x.lineWidth=6;x.beginPath();x.moveTo(1196,752);
  x.lineTo(1196,cwY-58);x.stroke();
  x.save();x.translate(1024,cageY);
  shadowE(0,96,88);
  x.fillStyle='#5d4630';x.fillRect(-78,58,156,30);
  x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=4;
  for(let px=-58;px<70;px+=32){x.beginPath();x.moveTo(px,58);x.lineTo(px,88);x.stroke()}
  x.strokeStyle='#39434e';x.lineWidth=10;
  for(const sx of[-76,76]){x.beginPath();x.moveTo(sx,66);x.lineTo(sx,-92);x.stroke()}
  x.beginPath();x.moveTo(-84,-92);x.lineTo(84,-92);x.stroke();
  x.lineWidth=5;for(let px=-52;px<=52;px+=26){x.beginPath();
    x.moveTo(px,-88);x.lineTo(px,58);x.stroke()}
  x.fillStyle='#7a5a38';x.beginPath();x.moveTo(-92,-92);x.lineTo(0,-132);
  x.lineTo(92,-92);x.closePath();x.fill();
  x.fillStyle='#eef7fc';x.beginPath();x.moveTo(-92,-92);x.lineTo(0,-132);
  x.lineTo(92,-92);x.lineTo(58,-92);x.lineTo(0,-116);x.lineTo(-58,-92);
  x.closePath();x.fill();
  const f=.5+.5*Math.sin(T*2.8);
  const g=x.createRadialGradient(0,-56,3,0,-56,58);
  g.addColorStop(0,'rgba(255,210,120,'+(.55+.3*f)+')');g.addColorStop(1,'rgba(255,180,80,0)');
  x.fillStyle=g;x.beginPath();x.arc(0,-56,58,0,7);x.fill();
  x.strokeStyle='#2e2418';x.lineWidth=5;x.strokeRect(-16,-76,32,40);
  x.fillStyle='rgba(255,226,160,.95)';x.fillRect(-11,-71,22,30);
  x.restore();
  if(on)label(1024,800,'🛗 آسانسور معدن آهن','#dff4ff',19,true);
 }}}
function mineCart(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+18,92);
  x.strokeStyle='#39434e';x.lineCap='round';x.lineWidth=7;
  for(const dy of[-24,28]){x.beginPath();x.moveTo(px-150,py+dy);
    x.lineTo(px+150,py+dy);x.stroke()}
  x.strokeStyle='#5d4630';x.lineWidth=10;
  for(let dx=-132;dx<=132;dx+=44){x.beginPath();x.moveTo(px+dx,py-34);
    x.lineTo(px+dx,py+38);x.stroke()}
  x.fillStyle='#46525e';x.beginPath();x.moveTo(px-74,py-48);x.lineTo(px+74,py-48);
  x.lineTo(px+56,py+28);x.lineTo(px-56,py+28);x.closePath();x.fill();
  x.fillStyle='#71808e';x.fillRect(px-80,py-60,160,18);
  x.fillStyle='#2c3844';for(const dx of[-44,44]){x.beginPath();
    x.arc(px+dx,py+42,19,0,7);x.fill();
    x.fillStyle='#a8895c';x.beginPath();x.arc(px+dx,py+42,6,0,7);x.fill();
    x.fillStyle='#2c3844'}
  for(let k=0;k<7;k++){const ox=px-52+k*17,oy=py-62-hash(seed,k)*24;
    x.fillStyle=k%2?'#5d6874':'#7c8a96';x.beginPath();
    x.moveTo(ox-16,oy+14);x.lineTo(ox-6,oy-14);x.lineTo(ox+14,oy-8);
    x.lineTo(ox+18,oy+14);x.closePath();x.fill();
    x.fillStyle='#d89a5a';x.beginPath();x.arc(ox+2,oy-2,4,0,7);x.fill()}
  x.fillStyle='#eef7fc';x.beginPath();x.ellipse(px-24,py-72,42,11,.12,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-126,'⛏️ واگن سنگ آهن','#dff4ff',18,true);
}}}
function mineMouth(px,py){return{y:py,x:px,f:()=>{
  shadowE(px,py+16,190);
  x.fillStyle='#46525e';x.beginPath();x.moveTo(px-196,py+18);x.lineTo(px-128,py-150);
  x.lineTo(px,py-212);x.lineTo(px+140,py-146);x.lineTo(px+198,py+18);x.closePath();x.fill();
  x.fillStyle='#e8f2f8';x.beginPath();x.moveTo(px-128,py-150);x.lineTo(px,py-212);
  x.lineTo(px+140,py-146);x.quadraticCurveTo(px,py-104,px-128,py-150);x.closePath();x.fill();
  x.fillStyle='#0c1218';x.beginPath();x.moveTo(px-76,py+16);x.lineTo(px-76,py-72);
  x.quadraticCurveTo(px,py-142,px+76,py-72);x.lineTo(px+76,py+16);x.closePath();x.fill();
  x.strokeStyle='#5d4630';x.lineCap='round';x.lineWidth=22;
  for(const sx of[-88,88]){x.beginPath();x.moveTo(px+sx,py+16);
    x.lineTo(px+sx,py-104);x.stroke()}
  x.lineWidth=19;x.beginPath();x.moveTo(px-104,py-104);x.lineTo(px+104,py-104);x.stroke();
  const f=.5+.5*Math.sin(T*2.5);
  x.fillStyle='rgba(255,'+(190+Math.floor(40*f))+',110,.95)';
  x.beginPath();x.ellipse(px,py-78,11,17+4*f,0,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-252,'⛏️ دهانه معدن آهن','#dff4ff',19,true);
}}}
/* v1192 Crystal Cave mine elevator main environment: cage,
   counterweight, rails, carts and crystals kept; crystal-miners
   camp, crystal-mine ruins, cold-crystal shrine and cave watch
   hut, dense snow pines, iron rocks, crystals and lanterns as
   separate depth entities with foundation, contact shadow and
   exact footprint. Shaft beside the cage, cave mouth sides and
   landmark footprints stay closed; cage corridor, branch paths
   and both banks stay open. */
function richCrystalDetail1192(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1340]]);
  ashPathStones(cam,[[1024,820],[1024,700],[1024,560],[1024,380]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[340,760],[360,640],[400,560]]);
  ashPathStones(cam,[[1830,760],[1800,640],[1780,560]]);
  ashPathStones(cam,[[760,1320],[560,1320],[380,1320]]);
  ashPathStones(cam,[[1290,1320],[1500,1320],[1700,1320]]);
  ashPathStones(cam,[[760,820],[560,820],[380,820]]);
  ashPathStones(cam,[[1290,820],[1500,820],[1700,820]]);
  /* mine rails: south cart to elevator bank, north cart to mouth */
  x.strokeStyle='#39434e';x.lineCap='round';
  for(const[rx1,ry1,rx2,ry2]of[[410,1496,900,1246],[410,1544,900,1294],
      [1280,596,1150,700],[1280,644,1150,748]]){
    x.lineWidth=6;x.beginPath();x.moveTo(rx1,ry1);x.lineTo(rx2,ry2);x.stroke()}
  x.strokeStyle='#5d4630';x.lineWidth=9;
  for(let k=0;k<=12;k++){const t=k/12,px=410+(900-410)*t,py=1520+(1270-1520)*t;
    x.beginPath();x.moveTo(px-12,py-22);x.lineTo(px+12,py+22);x.stroke()}
  for(let k=0;k<=4;k++){const t=k/4,px=1280+(1150-1280)*t,py=620+(724-620)*t;
    x.beginPath();x.moveTo(px-22,py-10);x.lineTo(px+22,py+10);x.stroke()}
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+139,gy/s+149),px=gx+24+h*86,py=gy+26+hash(gy,gx+97)*82;
    if(py>890&&py<1190)continue; /* crystal shaft owns this band */
    if(h<.28){x.fillStyle='rgba(240,250,255,.88)';x.beginPath();
      x.ellipse(px,py,64,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(196,220,238,.72)';x.beginPath();
      x.ellipse(px-12,py+7,42,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,48,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
    }else if(h<.48){x.fillStyle='rgba(150,205,240,.46)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(235,250,255,.72)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){x.beginPath();
        x.moveTo(px-38+k*18,py+8-k*7);
        x.lineTo(px-8+k*20,py-8+k*5);x.lineTo(px+24+k*12,py+4-k*6);x.stroke()}
      x.fillStyle='rgba(190,240,255,.95)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-34+k*17,py+8);x.lineTo(px-28+k*17,py-14-hash(k,px)*12);
        x.lineTo(px-20+k*17,py+8);x.closePath();x.fill()}
    }else if(h<.66){x.fillStyle='rgba(92,108,124,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6874':'#7c8a96';
        x.beginPath();x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#eef7fc';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
      x.strokeStyle='#57b8d8';x.lineCap='round';x.lineWidth=4.2;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-36+k*28,py+9);
        x.lineTo(px-12+k*28,py-13);x.stroke()}
      x.fillStyle='#bfeaff';for(let k=0;k<4;k++){x.beginPath();
        x.arc(px-28+k*19,py-6+hash(k,px)*12,3.8,0,7);x.fill()}
    }else if(h<.84){x.strokeStyle='rgba(70,116,96,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*1.7+px*.02+k)*5;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.6,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#eaf8ff';x.beginPath();
        x.arc(px+k*16+sway*1.6,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#dfeef8';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(150,225,255,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<30;k++){ /* snow and crystal motes */
    const px=vx+((hash(k,181)*cam.viewW+T*(18+k%5*4))%(cam.viewW+80))-40;
    const py=vy+((hash(k,191)*cam.viewH+Math.sin(T+k)*16)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(240,250,255,.55)':'rgba(150,225,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.3:3,0,7);x.fill();}
}
function crystalCamp1192(){
  return{y:1690,x:430,f:()=>{
    shadowE(430,1688,244);
    x.fillStyle='rgba(214,232,244,.52)';x.beginPath();
    x.ellipse(430,1656,246,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
      shadowE(tx,ty+54,102);
      x.fillStyle='#3f6472';x.beginPath();
      x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#33525e';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
      x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
      x.fillStyle='#0c1c26';x.beginPath();
      x.moveTo(tx-33*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);
      x.closePath();x.fill();
      x.strokeStyle='#3a2c20';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx,ty-148);x.stroke();
      const wave=Math.sin(T*3.4+tx)*7;
      x.fillStyle='#57b8d8';x.beginPath();x.moveTo(tx,ty-148);
      x.quadraticCurveTo(tx+42*flip,ty-140+wave,tx+60*flip,ty-124+wave);
      x.quadraticCurveTo(tx+28*flip,ty-118,tx,ty-114);x.closePath();x.fill();}
    shadowE(430,1674,68);
    x.fillStyle='#2c3844';x.beginPath();x.ellipse(430,1666,56,23,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
      x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
    const f=.5+.5*Math.sin(T*5);
    x.fillStyle='rgba(255,140,60,.95)';x.beginPath();
    x.ellipse(430,1642,23,40+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=16;
    x.beginPath();x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
    for(const[cx,cy]of[[226,1700],[640,1696]]){
      shadowE(cx,cy+30,42);x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.fillStyle='#eef7fc';x.fillRect(cx-34,cy-34,68,10);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[206,1628],[664,1596]]){
      shadowE(cx,cy+36,36);x.fillStyle='#5d4a2e';x.beginPath();
      x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(cx,cy-40,28,9,0,0,7);x.fill();
      x.strokeStyle='#39434e';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    for(const[px,py,flip]of[[360,1740,1],[512,1746,-1]]){ /* pickaxes */
      x.strokeStyle='#6b4f34';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(px,py);x.lineTo(px+34*flip,py-52);x.stroke();
      x.strokeStyle='#7c8a96';x.lineWidth=7;x.beginPath();
      x.moveTo(px+6*flip,py-66);x.quadraticCurveTo(px+38*flip,py-78,px+62*flip,py-52);x.stroke()}
    for(let k=0;k<7;k++){const mx=292+k*16,my=1762-hash(k,3)*14;
      x.fillStyle='rgba(190,240,255,.95)';x.beginPath();
      x.moveTo(mx-10,my+10);x.lineTo(mx,my-24-hash(k,5)*16);x.lineTo(mx+10,my+10);
      x.closePath();x.fill();
      x.fillStyle='#57b8d8';x.beginPath();x.arc(mx,my-4,3.4,0,7);x.fill()}
    if(dist(hero.x,hero.y,430,1650)<980)
      label(430,1438,'⛺ اردوگاه بلورکاوان','#dff4ff',20,true);
  }};}
function crystalShrine1192(){
  return{y:500,x:430,f:()=>{
    shadowE(430,498,228);
    x.fillStyle='rgba(214,232,244,.48)';x.beginPath();
    x.ellipse(430,468,230,80,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
      px=430+Math.cos(a)*170,py=468+Math.sin(a)*55,h=72+((k*37)%52);
      shadowE(px,py+8,33);x.fillStyle=k%2?'#54626e':'#687684';
      x.beginPath();x.moveTo(px-23,py+8);x.lineTo(px-15,py-h);
      x.lineTo(px+8,py-h-15);x.lineTo(px+23,py+8);x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(px-15,py-h);x.lineTo(px+8,py-h-15);x.lineTo(px+14,py-h+4);
      x.quadraticCurveTo(px,py-h-4,px-15,py-h);x.closePath();x.fill();
      x.strokeStyle='#57b8d8';x.lineWidth=4;x.beginPath();
      x.moveTo(px-10,py-8);x.lineTo(px+4,py-h+16);x.stroke()}
    shadowE(430,476,74);
    x.fillStyle='#46525e';x.beginPath();x.ellipse(430,466,80,27,0,0,7);x.fill();
    x.fillStyle='#5d6874';x.fillRect(380,394,100,64);
    x.fillStyle='#e8f2f8';x.fillRect(366,378,128,22);
    for(const[dx,h]of[[-33,88],[0,126],[33,100]]){
      const g=x.createLinearGradient(430+dx,378-h,430+dx,378);
      g.addColorStop(0,'rgba(240,252,255,.98)');g.addColorStop(1,'rgba(87,184,216,.92)');
      x.fillStyle=g;x.beginPath();x.moveTo(430+dx-16,378);
      x.lineTo(430+dx,378-h);x.lineTo(430+dx+16,378);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.4);
    const g=x.createRadialGradient(430,314,4,430,314,116);
    g.addColorStop(0,'rgba(150,225,255,'+(.4+.28*f)+')');
    g.addColorStop(1,'rgba(87,184,216,0)');
    x.fillStyle=g;x.beginPath();x.arc(430,314,116,0,7);x.fill();
    x.strokeStyle='rgba(190,240,255,.58)';x.lineWidth=3.4;
    for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
      x.beginPath();x.ellipse(430,336,28+ph*128,10+ph*40,0,0,7);x.stroke()}
    if(dist(hero.x,hero.y,430,440)<980)
      label(430,202,'✦ زیارتگاه بلور سرد','#dff4ff',20,true);
  }};}
function crystalWatch1192(){
  return{y:612,x:1620,f:()=>{
    shadowE(1620,610,186);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,580,188,64,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
      x.beginPath();x.moveTo(1620+dx,580+dy);x.lineTo(1620+dx*.82,404);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();
      x.ellipse(1620+dx,586+dy,24,11,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();
      x.ellipse(1620+dx,580+dy,20,7,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(1532,538);x.lineTo(1708,458);x.stroke();
    x.beginPath();x.moveTo(1708,538);x.lineTo(1532,458);x.stroke();
    shadowE(1620,416,140);
    x.fillStyle='#5d4a2e';x.fillRect(1498,256,244,164);
    x.fillStyle='#6e5a38';x.fillRect(1498,256,244,26);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=1530;px<1742;px+=42){x.beginPath();
      x.moveTo(px,282);x.lineTo(px,420);x.stroke()}
    x.fillStyle='#33525e';x.beginPath();
    x.moveTo(1468,268);x.lineTo(1620,144);x.lineTo(1772,268);
    x.lineTo(1730,292);x.lineTo(1620,196);x.lineTo(1510,292);x.closePath();x.fill();
    x.fillStyle='#eef7fc';x.beginPath();
    x.moveTo(1504,238);x.lineTo(1620,144);x.lineTo(1736,238);
    x.quadraticCurveTo(1620,196,1504,238);x.closePath();x.fill();
    for(const dx of[-84,0,84]){x.fillStyle='rgba(190,240,255,.95)';
      x.beginPath();x.moveTo(1620+dx-11,238-Math.abs(dx)*.35);
      x.lineTo(1620+dx,196-Math.abs(dx)*.35);
      x.lineTo(1620+dx+11,238-Math.abs(dx)*.35);x.closePath();x.fill()}
    x.fillStyle='#101c28';x.fillRect(1586,304,68,116);
    x.fillStyle='rgba(255,226,160,.96)';x.fillRect(1518,302,42,52);
    x.fillRect(1680,302,42,52);
    x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(1518,302,42,52);x.strokeRect(1680,302,42,52);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-28,28]){x.beginPath();
      x.moveTo(1620+dx,616);x.lineTo(1620+dx,420);x.stroke()}
    for(let py=450;py<612;py+=36){x.beginPath();
      x.moveTo(1592,py);x.lineTo(1648,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(1620,144);x.lineTo(1620,84);x.stroke();
    const wave=Math.sin(T*3.6)*7;
    x.fillStyle='#57b8d8';x.beginPath();x.moveTo(1620,84);
    x.quadraticCurveTo(1664,92+wave,1684,110+wave);
    x.quadraticCurveTo(1652,118,1620,114);x.closePath();x.fill();
    if(dist(hero.x,hero.y,1620,500)<980)
      label(1620,52,'🛖 کلبهٔ دیده‌بانی غار بلور','#dff4ff',20,true);
  }};}
function crystalRuins1192(){
  return{y:1690,x:1620,f:()=>{
    shadowE(1620,1688,248);
    x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,1656,250,88,0,0,7);x.fill();
    for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],
        [1480,1588,110,84],[1690,1588,110,104]]){
      shadowE(wx+ww/2,wy+12,ww/2);
      x.fillStyle='#5d6874';x.fillRect(wx,wy-wh,ww,wh);
      x.fillStyle='#eef7fc';x.fillRect(wx,wy-wh,ww,14);
      x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3.4;
      for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();
        x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
      x.strokeStyle='#57b8d8';x.lineCap='round';x.lineWidth=7;
      x.beginPath();x.moveTo(wx+18,wy-wh+18);
      x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-10);x.stroke();
      x.fillStyle='#bfeaff';for(let k=0;k<4;k++){x.beginPath();
        x.arc(wx+24+k*28,wy-wh+34+k*26,4.4,0,7);x.fill()}}
    /* broken crystal arch and fallen column */
    x.strokeStyle='#46525e';x.lineCap='round';x.lineWidth=26;
    x.beginPath();x.moveTo(1568,1674);x.quadraticCurveTo(1620,1488,1672,1674);x.stroke();
    x.strokeStyle='rgba(190,240,255,.85)';x.lineWidth=7;
    x.beginPath();x.moveTo(1568,1660);x.quadraticCurveTo(1620,1496,1672,1660);x.stroke();
    for(const[dx,h]of[[-44,74],[0,104],[44,84]]){
      const g=x.createLinearGradient(1620+dx,1568-h,1620+dx,1568);
      g.addColorStop(0,'rgba(240,252,255,.98)');g.addColorStop(1,'rgba(87,184,216,.9)');
      x.fillStyle=g;x.beginPath();x.moveTo(1620+dx-15,1568);
      x.lineTo(1620+dx,1568-h);x.lineTo(1620+dx+15,1568);x.closePath();x.fill()}
    shadowE(1620,1732,120);
    x.fillStyle='#687684';x.save();x.translate(1620,1722);x.rotate(.06);
    x.fillRect(-118,-22,236,44);x.fillStyle='#eef7fc';x.fillRect(-118,-30,236,12);
    x.strokeStyle='rgba(24,34,44,.6)';x.lineWidth=4;
    for(let px=-84;px<110;px+=42){x.beginPath();x.moveTo(px,-22);x.lineTo(px,22);x.stroke()}
    x.restore();
    for(const bx of[1510,1730]){shadowE(bx,1712,42);
      x.fillStyle='#46525e';x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
      x.fillStyle='#2c3844';x.fillRect(bx-24,1668,48,34);
      const f=.5+.5*Math.sin(T*4.6+bx);
      x.fillStyle='rgba(120,210,255,.92)';x.beginPath();
      x.ellipse(bx,1652,15,28+9*f,0,0,7);x.fill();
      x.fillStyle='rgba(255,255,255,.98)';x.beginPath();
      x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1650)<980)
      label(1620,1398,'🏛 ویرانهٔ معدن بلور','#dff4ff',20,true);
  }};}
const TREES1192=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,620,.8],[1808,620,.85],
 [240,820,.75],[1808,820,.75],[220,1320,.8],[1830,1320,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1280,.65],[1420,1280,.65],[520,1320,.65],[1530,1320,.65],
 [320,520,.9],[1860,500,.85]];
const ROCKS1192=[[360,760,.7],[1690,760,.75],[360,1280,.7],[1690,1280,.75],
 [900,1840,.65],[1160,1840,.65],[760,360,.6],[1290,360,.6],
 [420,1460,.6],[1630,1460,.6],[640,1240,.6],[1410,1240,.6],
 [240,1680,.65],[1860,1680,.65]];
const LANTERNS1192=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [700,1580],[1360,1580],[330,700],[1720,700],[340,1320],[1760,1320],
 [900,820],[1150,820]];
const CRY1192=[[520,720,1],[1528,720,.95],[520,1400,.9],
 [1528,1400,.9],[300,840,.7],[1750,840,.7],[760,240,.65],[1290,240,.65]];
AREAS.z3_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>56)return true; /* shaft beside cage */
  if(dist(px,py,1196,1040)<52)return true; /* counterweight */
  if(dist(px,py,560,1520)<86||dist(px,py,1428,620)<86)return true; /* carts */
  if(px>838&&px<1210&&py>392&&py<612&&Math.abs(px-1024)>82)return true; /* mouth sides */
  for(const t of TREES1192)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1192)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1192)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRY1192)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-452)/62)**2<1)return true; /* shrine */
  if(px>1498&&px<1742&&py>256&&py<624)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#667586','rgba(178,202,220,.55)','rgba(96,114,130,.62)',
    (px,py)=>py>890&&py<1190);
  mineShaft(cam);richCrystalDetail1192(cam);snowfall(cam,33);
  ents.push(mineElevator(),mineMouth(1024,612),mineCart(560,1520,3),mineCart(1428,620,7),
    signPost(900,1300,'غار بلور سرد — آسانسور معدن ↑'),
    signPost(760,1760,'اردوگاه بلورکاوان ←'),
    signPost(1300,1760,'ویرانهٔ معدن بلور →'),
    signPost(700,420,'زیارتگاه بلور سرد ←'),
    signPost(1360,380,'کلبهٔ دیده‌بانی →'),
    signPost(1320,1420,'واگن بلور ↙'));
  TREES1192.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.31+109)));
  ROCKS1192.forEach((r,k)=>ents.push(ironRock(r[0],r[1],r[2],k+103)));
  LANTERNS1192.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+23)));
  CRY1192.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.7+11)));
  ents.push(crystalCamp1192(),crystalShrine1192(),
    crystalWatch1192(),crystalRuins1192());
 }};

/* v1193 Windward Fortress ice slide main environment: four
   fortress towers, winding slide and snow spray kept; windward
   camp, fortress ruins, wind shrine and fortress watch hut,
   dense snow pines, iron rocks, crystals and lanterns as
   separate depth entities with foundation, contact shadow and
   exact footprint. Slide banks beside the channel, towers and
   landmark footprints stay closed; slide, top/bottom aprons,
   branch paths and entrance stay open. */
function richWindDetail1193(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1400],[1024,1280]]);
  ashPathStones(cam,[[1024,430],[1024,360],[1024,300]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[760,1320],[560,1320],[380,1320]]);
  ashPathStones(cam,[[1290,1320],[1500,1320],[1700,1320]]);
  ashPathStones(cam,[[430,1320],[400,1120],[360,980]]);
  ashPathStones(cam,[[1620,1320],[1660,1120],[1700,980]]);
  ashPathStones(cam,[[700,360],[560,420],[460,560]]);
  ashPathStones(cam,[[1360,360],[1500,420],[1600,560]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+163,gy/s+167),px=gx+24+h*86,py=gy+26+hash(gy,gx+113)*82;
    if(px>500&&px<1550&&py>380&&py<1260)continue; /* slide owns centre */
    if(h<.30){x.fillStyle='rgba(240,250,255,.9)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(190,216,236,.72)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.strokeStyle='rgba(120,170,205,.55)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-48+k*12,py+12-k*9);
        x.quadraticCurveTo(px,py-2-k*8,px+52-k*8,py+4-k*10);x.stroke()}
    }else if(h<.50){x.fillStyle='rgba(150,205,240,.46)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(235,250,255,.72)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-38+k*18,py+8-k*7);
        x.lineTo(px-8+k*20,py-8+k*5);x.lineTo(px+24+k*12,py+4-k*6);x.stroke()}
      x.fillStyle='rgba(190,240,255,.95)';
      for(let k=0;k<5;k++){x.beginPath();x.moveTo(px-34+k*17,py+8);
        x.lineTo(px-28+k*17,py-14-hash(k,px)*12);x.lineTo(px-20+k*17,py+8);
        x.closePath();x.fill()}
    }else if(h<.68){x.fillStyle='rgba(92,108,124,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6874':'#7c8a96';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#eef7fc';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=4.2;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-36+k*28,py+9);
        x.lineTo(px-12+k*28,py-13);x.stroke()}
    }else if(h<.85){x.strokeStyle='rgba(70,116,96,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#eaf8ff';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#dfeef8';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(150,225,255,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* wind-blown snow streaks and motes */
    const px=vx+((hash(k,199)*cam.viewW+T*(46+k%5*11))%(cam.viewW+160))-80;
    const py=vy+((hash(k,211)*cam.viewH+Math.sin(T*1.6+k)*22)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(240,250,255,.5)':'rgba(170,225,255,.82)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+26+k%4*9,py-5);x.stroke();}
}
function windCamp1193(title1194='⛺ اردوگاه بادگیر'){
  return{y:1690,x:430,f:()=>{
    shadowE(430,1688,244);
    x.fillStyle='rgba(214,232,244,.52)';x.beginPath();
    x.ellipse(430,1656,246,86,0,0,7);x.fill();
    for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
      shadowE(tx,ty+54,102);x.fillStyle='#315d78';x.beginPath();
      x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
      x.closePath();x.fill();x.fillStyle='#264a61';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
      x.closePath();x.fill();x.fillStyle='#eef7fc';x.beginPath();
      x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
      x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
      x.fillStyle='#0c1c26';x.beginPath();x.moveTo(tx-33*flip,ty+54);
      x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
      x.strokeStyle='#3a2c20';x.lineWidth=6;x.lineCap='round';x.beginPath();
      x.moveTo(tx,ty-116);x.lineTo(tx,ty-150);x.stroke();
      const wave=Math.sin(T*4.6+tx)*9;x.fillStyle='#c0392b';x.beginPath();
      x.moveTo(tx,ty-150);x.quadraticCurveTo(tx+46*flip,ty-142+wave,tx+66*flip,ty-124+wave);
      x.quadraticCurveTo(tx+30*flip,ty-118,tx,ty-114);x.closePath();x.fill()}
    shadowE(430,1674,68);x.fillStyle='#2c3844';x.beginPath();
    x.ellipse(430,1666,56,23,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
    for(const a of[.4,2.4,4.2]){x.beginPath();
      x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
      x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
    const f=.5+.5*Math.sin(T*5.4);x.fillStyle='rgba(255,140,60,.95)';
    x.beginPath();x.ellipse(430+Math.sin(T*3)*5,1642,23,40+12*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,230,170,.98)';x.beginPath();
    x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=16;x.beginPath();
    x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
    for(const[cx,cy]of[[226,1700],[640,1696]]){shadowE(cx,cy+30,42);
      x.fillStyle='#6e5a38';x.fillRect(cx-34,cy-28,68,58);
      x.fillStyle='#eef7fc';x.fillRect(cx-34,cy-34,68,10);
      x.strokeStyle='#3d2c18';x.lineWidth=5;x.strokeRect(cx-34,cy-28,68,58);
      x.beginPath();x.moveTo(cx-34,cy-28);x.lineTo(cx+34,cy+30);
      x.moveTo(cx+34,cy-28);x.lineTo(cx-34,cy+30);x.stroke()}
    for(const[cx,cy]of[[206,1628],[664,1596]]){shadowE(cx,cy+36,36);
      x.fillStyle='#5d4a2e';x.beginPath();x.ellipse(cx,cy,32,42,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(cx,cy-40,28,9,0,0,7);x.fill();
      x.strokeStyle='#39434e';x.lineWidth=5;
      x.beginPath();x.ellipse(cx,cy-16,31,11,0,0,7);x.stroke();
      x.beginPath();x.ellipse(cx,cy+16,31,11,0,0,7);x.stroke()}
    for(const[px,py,flip]of[[352,1746,1],[516,1746,-1]]){ /* spears and shields */
      x.strokeStyle='#6b4f34';x.lineCap='round';x.lineWidth=7;x.beginPath();
      x.moveTo(px,py);x.lineTo(px+30*flip,py-104);x.stroke();
      x.fillStyle='#bfeaff';x.beginPath();x.moveTo(px+30*flip,py-126);
      x.lineTo(px+20*flip,py-98);x.lineTo(px+42*flip,py-98);x.closePath();x.fill();
      shadowE(px+58*flip,py+4,34);x.fillStyle='#3a7ca8';x.beginPath();
      x.ellipse(px+58*flip,py-34,30,42,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(px+58*flip,py-72,26,9,0,0,7);x.fill();
      x.fillStyle='#c9a44a';x.beginPath();x.arc(px+58*flip,py-34,9,0,7);x.fill()}
    /* sled with runners */
    shadowE(430,1780,92);x.strokeStyle='#39434e';x.lineCap='round';x.lineWidth=8;
    for(const dy of[-18,18]){x.beginPath();x.moveTo(348,1772+dy);
      x.quadraticCurveTo(492,1764+dy,526,1744+dy);x.stroke()}
    x.fillStyle='#6e5a38';x.fillRect(366,1738,128,34);
    x.fillStyle='#eef7fc';x.fillRect(366,1732,128,10);
    if(dist(hero.x,hero.y,430,1650)<980)
      label(430,1438,title1194,'#dff4ff',20,true);
  }};}
function windShrine1193(title1194='✦ زیارتگاه باد سرد',lx1194=330,ly1194=650,hx1194=330,hy1194=860){
  return{y:920,x:330,f:()=>{
    shadowE(330,918,196);x.fillStyle='rgba(214,232,244,.48)';x.beginPath();
    x.ellipse(330,890,198,72,0,0,7);x.fill();
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,px=330+Math.cos(a)*146,
      py=890+Math.sin(a)*48,h=66+((k*37)%48);
      shadowE(px,py+8,30);x.fillStyle=k%2?'#54626e':'#687684';x.beginPath();
      x.moveTo(px-21,py+8);x.lineTo(px-13,py-h);x.lineTo(px+8,py-h-14);
      x.lineTo(px+21,py+8);x.closePath();x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.moveTo(px-13,py-h);
      x.lineTo(px+8,py-h-14);x.lineTo(px+13,py-h+4);
      x.quadraticCurveTo(px,py-h-4,px-13,py-h);x.closePath();x.fill();
      x.strokeStyle='#3a7ca8';x.lineWidth=4;x.beginPath();
      x.moveTo(px-9,py-8);x.lineTo(px+4,py-h+14);x.stroke()}
    shadowE(330,898,68);x.fillStyle='#46525e';x.beginPath();
    x.ellipse(330,888,72,25,0,0,7);x.fill();
    x.fillStyle='#5d6874';x.fillRect(286,820,88,58);
    x.fillStyle='#e8f2f8';x.fillRect(274,806,112,20);
    for(const dx of[-52,52]){x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=8;
      x.beginPath();x.moveTo(330+dx,884);x.lineTo(330+dx,700);x.stroke();
      const wave=Math.sin(T*4.8+dx)*10;x.fillStyle=dx<0?'#3a7ca8':'#c0392b';
      x.beginPath();x.moveTo(330+dx,700);
      x.quadraticCurveTo(330+dx+54,692+wave,330+dx+76,712+wave);
      x.quadraticCurveTo(330+dx+36,724,330+dx,732);x.closePath();x.fill()}
    const f=.5+.5*Math.sin(T*2.8);
    const g=x.createRadialGradient(330,766,4,330,766,104);
    g.addColorStop(0,'rgba(170,230,255,'+(.38+.26*f)+')');
    g.addColorStop(1,'rgba(87,184,216,0)');
    x.fillStyle=g;x.beginPath();x.arc(330,766,104,0,7);x.fill();
    x.strokeStyle='rgba(210,245,255,.66)';x.lineWidth=3.4;x.lineCap='round';
    for(let k=0;k<4;k++){const ph=(T*.55+k*.25)%1;
      x.beginPath();x.moveTo(238+ph*44,806-k*24);
      x.quadraticCurveTo(330,776-k*24,424-ph*30,806-k*24);x.stroke()}
    if(dist(hero.x,hero.y,hx1194,hy1194)<980)
      label(lx1194,ly1194,title1194,'#dff4ff',20,true);
  }};}
function windWatch1193(title1194='🛖 کلبهٔ دیده‌بانی دژ بادگیر',lx1194=1720,ly1194=462,hx1194=1720,hy1194=900){
  return{y:1010,x:1720,f:()=>{
    shadowE(1720,1008,176);x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1720,980,178,60,0,0,7);x.fill();
    x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=17;
    for(const[dx,dy]of[[-88,30],[88,30],[-72,-8],[72,-8]]){
      x.beginPath();x.moveTo(1720+dx,980+dy);x.lineTo(1720+dx*.82,806);x.stroke();
      x.fillStyle='#3d2c18';x.beginPath();x.ellipse(1720+dx,986+dy,23,11,0,0,7);x.fill();
      x.fillStyle='#eef7fc';x.beginPath();x.ellipse(1720+dx,980+dy,19,7,0,0,7);x.fill()}
    x.strokeStyle='#6b4f34';x.lineWidth=10;
    x.beginPath();x.moveTo(1636,940);x.lineTo(1804,862);x.stroke();
    x.beginPath();x.moveTo(1804,940);x.lineTo(1636,862);x.stroke();
    shadowE(1720,818,132);x.fillStyle='#5d4a2e';x.fillRect(1604,660,232,158);
    x.fillStyle='#6e5a38';x.fillRect(1604,660,232,25);
    x.strokeStyle='rgba(38,26,16,.62)';x.lineWidth=4;
    for(let px=1634;px<1836;px+=40){x.beginPath();x.moveTo(px,685);x.lineTo(px,818);x.stroke()}
    x.fillStyle='#315d78';x.beginPath();x.moveTo(1576,672);x.lineTo(1720,552);
    x.lineTo(1864,672);x.lineTo(1824,696);x.lineTo(1720,604);x.lineTo(1616,696);
    x.closePath();x.fill();x.fillStyle='#eef7fc';x.beginPath();
    x.moveTo(1610,642);x.lineTo(1720,552);x.lineTo(1830,642);
    x.quadraticCurveTo(1720,604,1610,642);x.closePath();x.fill();
    x.fillStyle='#101c28';x.fillRect(1688,708,64,110);
    x.fillStyle='rgba(255,226,160,.96)';x.fillRect(1624,706,40,50);
    x.fillRect(1776,706,40,50);x.strokeStyle='#3d2c18';x.lineWidth=5;
    x.strokeRect(1624,706,40,50);x.strokeRect(1776,706,40,50);
    x.strokeStyle='#6b4f34';x.lineWidth=9;
    for(const dx of[-27,27]){x.beginPath();x.moveTo(1720+dx,1014);x.lineTo(1720+dx,818);x.stroke()}
    for(let py=848;py<1010;py+=36){x.beginPath();x.moveTo(1693,py);x.lineTo(1747,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
    x.moveTo(1720,552);x.lineTo(1720,494);x.stroke();
    const wave=Math.sin(T*4.8)*9;x.fillStyle='#c0392b';x.beginPath();
    x.moveTo(1720,494);x.quadraticCurveTo(1768,502+wave,1790,520+wave);
    x.quadraticCurveTo(1756,528,1720,524);x.closePath();x.fill();
    if(dist(hero.x,hero.y,hx1194,hy1194)<980)
      label(lx1194,ly1194,title1194,'#dff4ff',20,true);
  }};}
function windRuins1193(title1194='🏛 ویرانهٔ دژ بادگیر'){
  return{y:1690,x:1620,f:()=>{
    shadowE(1620,1688,248);x.fillStyle='rgba(214,232,244,.46)';x.beginPath();
    x.ellipse(1620,1656,250,88,0,0,7);x.fill();
    for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],
        [1480,1588,110,84],[1690,1588,110,104]]){
      shadowE(wx+ww/2,wy+12,ww/2);x.fillStyle='#5d6874';x.fillRect(wx,wy-wh,ww,wh);
      x.fillStyle='#eef7fc';x.fillRect(wx,wy-wh,ww,14);
      x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3.4;
      for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();
        x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=7;
      x.beginPath();x.moveTo(wx+18,wy-wh+18);
      x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-10);x.stroke();
      x.fillStyle='#d89a5a';for(let k=0;k<4;k++){x.beginPath();
        x.arc(wx+24+k*28,wy-wh+34+k*26,4.4,0,7);x.fill()}}
    x.strokeStyle='#46525e';x.lineCap='round';x.lineWidth=26;
    x.beginPath();x.moveTo(1568,1674);x.quadraticCurveTo(1620,1498,1672,1674);x.stroke();
    x.strokeStyle='rgba(190,240,255,.85)';x.lineWidth=7;
    x.beginPath();x.moveTo(1568,1660);x.quadraticCurveTo(1620,1506,1672,1660);x.stroke();
    for(const dx of[-54,54]){x.strokeStyle='#4c3624';x.lineWidth=8;x.beginPath();
      x.moveTo(1620+dx,1668);x.lineTo(1620+dx,1518);x.stroke();
      const wave=Math.sin(T*4.6+dx)*9;x.fillStyle='#3a7ca8';x.beginPath();
      x.moveTo(1620+dx,1518);x.quadraticCurveTo(1620+dx+48,1510+wave,1620+dx+68,1528+wave);
      x.quadraticCurveTo(1620+dx+32,1538,1620+dx,1546);x.closePath();x.fill()}
    shadowE(1620,1732,120);x.fillStyle='#687684';x.save();
    x.translate(1620,1722);x.rotate(.06);x.fillRect(-118,-22,236,44);
    x.fillStyle='#eef7fc';x.fillRect(-118,-30,236,12);
    x.strokeStyle='rgba(24,34,44,.6)';x.lineWidth=4;
    for(let px=-84;px<110;px+=42){x.beginPath();x.moveTo(px,-22);x.lineTo(px,22);x.stroke()}
    x.restore();
    for(const bx of[1510,1730]){shadowE(bx,1712,42);x.fillStyle='#46525e';
      x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
      x.fillStyle='#2c3844';x.fillRect(bx-24,1668,48,34);
      const f=.5+.5*Math.sin(T*4.8+bx);x.fillStyle='rgba(255,150,70,.94)';
      x.beginPath();x.ellipse(bx+Math.sin(T*3+bx)*5,1652,15,28+9*f,0,0,7);x.fill();
      x.fillStyle='rgba(255,240,190,.98)';x.beginPath();
      x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
    if(dist(hero.x,hero.y,1620,1650)<980)
      label(1620,1398,title1194,'#dff4ff',20,true);
  }};}
const TREES1193=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,560,.8],[1808,560,.85],
 [240,760,.75],[1808,760,.75],[220,1120,.8],[1830,1120,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1320,.65],[1420,1320,.65],[520,1460,.65],[1530,1460,.65],
 [320,420,.9],[1860,420,.85]];
const ROCKS1193=[[360,760,.7],[1690,760,.75],[360,1280,.7],[1690,1280,.75],
 [900,1840,.65],[1160,1840,.65],[760,360,.6],[1290,360,.6],
 [420,1460,.6],[1630,1460,.6],[640,1240,.6],[1410,1240,.6],
 [240,1680,.65],[1860,1680,.65]];
const LANTERNS1193=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [700,1580],[1360,1580],[330,700],[1720,700],[340,1320],[1760,1320],
 [900,360],[1150,360]];
const CRY1193=[[520,720,1],[1528,720,.95],[520,1400,.9],
 [1528,1400,.9],[300,840,.7],[1750,840,.7],[760,240,.65],[1290,240,.65]];
const SLIDE34=[[1024,430],[820,620],[1060,810],[850,1000],[1024,1180]];
function onSlide34(px,py){for(let k=0;k<SLIDE34.length-1;k++)
  if(distSeg(px,py,SLIDE34[k],SLIDE34[k+1])<72)return true;return false}
function iceSlide(){const on=onSlide34(hero.x,hero.y);
  return{y:1180,x:1024,f:()=>{
  shadowE(1024,1172,540);
  x.fillStyle='#546a7e';x.beginPath();x.moveTo(520,1240);x.lineTo(650,430);
  x.quadraticCurveTo(1024,330,1398,430);x.lineTo(1528,1240);
  x.quadraticCurveTo(1024,1330,520,1240);x.closePath();x.fill();
  const g=x.createLinearGradient(0,380,0,1240);
  g.addColorStop(0,'#cfeaf8');g.addColorStop(.55,'#9fd0ea');g.addColorStop(1,'#c4e4f4');
  x.fillStyle=g;x.beginPath();x.moveTo(566,1218);x.lineTo(686,452);
  x.quadraticCurveTo(1024,362,1362,452);x.lineTo(1482,1218);
  x.quadraticCurveTo(1024,1296,566,1218);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.72)';x.lineCap='round';
  for(let k=0;k<22;k++){const px=650+hash(k,61)*750,py=470+hash(k,37)*700;
    if(onSlide34(px,py))continue;x.lineWidth=4;x.beginPath();x.moveTo(px,py);
    x.lineTo(px+54+hash(k,7)*70,py+12);x.stroke()}
  x.strokeStyle='#eaf8ff';x.lineWidth=92;x.beginPath();
  x.moveTo(SLIDE34[0][0],SLIDE34[0][1]);
  for(const p of SLIDE34.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='#bfe6f8';x.lineWidth=64;x.beginPath();
  x.moveTo(SLIDE34[0][0],SLIDE34[0][1]);
  for(const p of SLIDE34.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(90,160,205,.65)';x.lineWidth=5;x.setLineDash([22,26]);
  x.beginPath();x.moveTo(SLIDE34[0][0],SLIDE34[0][1]);
  for(const p of SLIDE34.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=SLIDE34[seg][0]+(SLIDE34[seg+1][0]-SLIDE34[seg][0])*u+(k%2?86:-86);
    const py=SLIDE34[seg][1]+(SLIDE34[seg+1][1]-SLIDE34[seg][1])*u;
    shadowE(px,py+12,36);x.fillStyle='#eef7fc';x.beginPath();
    x.ellipse(px,py,42,24,hash(k,3)*.5,0,7);x.fill();
    x.strokeStyle='#3a2818';x.lineWidth=7;x.lineCap='round';x.beginPath();
    x.moveTo(px,py-8);x.lineTo(px,py-76);x.stroke();
    const wav=Math.sin(T*5+k)*5;x.fillStyle=k%2?'#c0392b':'#3a7ca8';x.beginPath();
    x.moveTo(px,py-76);x.quadraticCurveTo(px+34,py-82+wav,px+58,py-68+wav);
    x.lineTo(px,py-52);x.closePath();x.fill()}
  x.fillStyle='#eaf8ff';x.beginPath();x.ellipse(1024,446,190,48,0,0,7);x.fill();
  x.beginPath();x.ellipse(1024,1196,220,54,0,0,7);x.fill();
  if(on){x.fillStyle='rgba(250,253,255,.9)';
    for(let k=0;k<9;k++){const dy=((T*128+k*43)%118);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*5)*42,hero.y+24+dy*.42,8,4.2,0,0,7);x.fill()}
    label(1024,330,'🛷 سرسره یخی دژ بادگیر','#dff4ff',19,true)}
 }}}
function fortTower(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+14,86*s);
  x.fillStyle='#46525e';x.beginPath();x.ellipse(px,py+10,88*s,27*s,0,0,7);x.fill();
  x.fillStyle='#dfeef8';x.beginPath();x.ellipse(px,py+3,74*s,20*s,0,0,7);x.fill();
  x.fillStyle=seed%2?'#5d6874':'#687684';x.fillRect(px-58*s,py-218*s,116*s,228*s);
  x.fillStyle='rgba(200,230,248,.28)';x.fillRect(px-58*s,py-218*s,30*s,228*s);
  x.strokeStyle='rgba(24,34,44,.6)';x.lineWidth=3.6;
  for(let k=0;k<5;k++){x.beginPath();x.moveTo(px-58*s,py-(176-k*42)*s);
    x.lineTo(px+58*s,py-(176-k*42)*s);x.stroke()}
  x.fillStyle='#54626e';
  for(let dx=-58;dx<58;dx+=29)x.fillRect(px+dx*s,py-252*s,22*s,38*s);
  x.fillStyle='#eef7fc';x.fillRect(px-64*s,py-258*s,128*s,12*s);
  x.fillStyle='#16202a';x.fillRect(px-15*s,py-158*s,30*s,54*s);
  x.beginPath();x.arc(px,py-158*s,15*s,Math.PI,0);x.fill();
  const f=.5+.5*Math.sin(T*2.7+seed);
  x.fillStyle='rgba(255,'+(196+Math.floor(36*f))+',120,.95)';
  x.beginPath();x.ellipse(px,py-132*s,7*s,12*s,0,0,7);x.fill();
  x.strokeStyle='#3a2818';x.lineWidth=8*s;x.lineCap='round';x.beginPath();
  x.moveTo(px+38*s,py-252*s);x.lineTo(px+38*s,py-330*s);x.stroke();
  const wav=Math.sin(T*4.6+seed)*6;
  x.fillStyle='#3a7ca8';x.beginPath();x.moveTo(px+38*s,py-330*s);
  x.quadraticCurveTo(px+88*s,py-338*s+wav,px+118*s,py-320*s+wav);
  x.lineTo(px+38*s,py-302*s);x.closePath();x.fill();
}}}
const TOW34=[[560,520,1],[1488,520,1],[560,1160,.92],[1488,1160,.92]];
AREAS.z3_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>520&&px<1528&&py>400&&py<1240){
    const top=py<500&&px>820&&px<1228,bottom=py>1120&&px>790&&px<1258;
    if(!onSlide34(px,py)&&!top&&!bottom)return true;
  }
  for(const t of TOW34)if(dist(px,py,t[0],t[1])<66*t[2])return true;
  for(const t of TREES1193)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1193)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1193)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRY1193)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-330)/164)**2+((py-872)/58)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>660&&py<1024)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#718394','rgba(198,220,234,.55)','rgba(110,128,144,.62)',
    (px,py)=>py>390&&py<1250);
  richWindDetail1193(cam);snowfall(cam,34);
  ents.push(iceSlide(),signPost(900,1340,'دژ ویرانه بادگیر — سرسره یخی ↑'),
    signPost(1320,1420,'قله آهنین ↑'),
    signPost(760,1760,'اردوگاه بادگیر ←'),
    signPost(1300,1760,'ویرانهٔ دژ بادگیر →'),
    signPost(500,980,'زیارتگاه باد سرد ←'),
    signPost(1550,980,'کلبهٔ دیده‌بانی →'));
  TOW34.forEach((t,k)=>ents.push(fortTower(t[0],t[1],t[2],k*1.8)));
  TREES1193.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.31+127)));
  ROCKS1193.forEach((r,k)=>ents.push(ironRock(r[0],r[1],r[2],k+121)));
  LANTERNS1193.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+29)));
  CRY1193.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.7+13)));
  ents.push(windCamp1193(),windShrine1193(),windWatch1193(),windRuins1193());
 }};
/* v1194 Iron Peak boss arena main environment: ice ring,
   crystal pillars, snow walls and throne kept; peak camp,
   peak ruins, cold-iron shrine and peak watch hut, dense snow
   pines, iron rocks, crystals and lanterns as separate depth
   entities with foundation, contact shadow and exact footprint.
   Wall gaps, arena south and branch-path centres stay open;
   walls, pillars, throne, boss and landmark footprints stay
   closed. Visible designed boss stands beside the throne,
   never name-only, with exact name and health plate. */
function richPeakDetail1194(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320],[1024,1120],[1024,920],[1024,760]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[820,520],[700,460],[620,460]]);
  ashPathStones(cam,[[1230,520],[1400,560],[1500,560]]);
  ashPathStones(cam,[[760,1080],[560,1120],[380,1180]]);
  ashPathStones(cam,[[1290,1080],[1500,1120],[1680,1180]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+179,gy/s+181),px=gx+24+h*88,py=gy+26+hash(gy,gx+127)*84;
    if(((px-1024)/360)**2+((py-574)/150)**2<1)continue; /* arena owns centre */
    if(py>740&&py<840&&(px<780||px>1268))continue; /* snow walls */
    if(py>1280&&py<1380&&(px<720||px>1328))continue;
    if(h<.30){x.fillStyle='rgba(240,250,255,.9)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(190,216,236,.72)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.strokeStyle='rgba(120,170,205,.55)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-48+k*12,py+12-k*9);
        x.quadraticCurveTo(px,py-2-k*8,px+52-k*8,py+4-k*10);x.stroke()}
    }else if(h<.50){x.fillStyle='rgba(150,205,240,.46)';x.beginPath();
      x.ellipse(px,py,58,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(235,250,255,.72)';x.lineWidth=2.6;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-38+k*18,py+8-k*7);
        x.lineTo(px-8+k*20,py-8+k*5);x.lineTo(px+24+k*12,py+4-k*6);x.stroke()}
      x.fillStyle='rgba(190,240,255,.95)';
      for(let k=0;k<5;k++){x.beginPath();x.moveTo(px-34+k*17,py+8);
        x.lineTo(px-28+k*17,py-14-hash(k,px)*12);x.lineTo(px-20+k*17,py+8);
        x.closePath();x.fill()}
    }else if(h<.68){x.fillStyle='rgba(92,108,124,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#5d6874':'#7c8a96';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#eef7fc';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
      x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=4.2;
      for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-36+k*28,py+9);
        x.lineTo(px-12+k*28,py-13);x.stroke()}
      x.fillStyle='#d89a5a';
      for(let k=0;k<4;k++){x.beginPath();x.arc(px-28+k*18,py-6+((k*7)%9),3.4,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(70,116,96,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#eaf8ff';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#dfeef8';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(150,225,255,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* wind-blown snow streaks and crystal motes */
    const px=vx+((hash(k,223)*cam.viewW+T*(46+k%5*11))%(cam.viewW+160))-80;
    const py=vy+((hash(k,227)*cam.viewH+Math.sin(T*1.6+k)*22)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(240,250,255,.5)':'rgba(170,225,255,.82)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+26+k%4*9,py-5);x.stroke();}
}
function peakCamp1194(){return windCamp1193('⛺ اردوگاه قلهٔ آهن');}
function peakRuins1194(){return windRuins1193('🏛 ویرانهٔ قلهٔ آهن');}
function peakShrine1194(){
  const e=windShrine1193('✦ زیارتگاه آهن سرد',330,650,430,410);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-450);e.f();x.restore()}};}
function peakWatch1194(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی قله',1720,462,1720,540);
  return{y:650,x:1720,f:()=>{x.save();x.translate(0,-360);e.f();x.restore()}};}
function peakBossGuardian1194(){
  return{y:560,x:1340,f:()=>{
    /* visible designed boss body beside the throne, never
       name-only; painted atlas when ready, animated fallback
       while loading, exact name + health plate above the body */
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(3,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
const TREES1194=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,560,.8],[1808,700,.85],
 [240,980,.75],[1808,980,.75],[220,1120,.8],[1830,1120,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1080,.65],[1420,1080,.65],[700,1500,.65],[1360,1500,.65],
 [300,700,.7],[1750,700,.7]];
const ROCKS1194=[[620,520,.65],[1420,720,.65],[300,980,.7],[1740,1240,.75],
 [300,1240,.7],[900,1840,.65],[1160,1840,.65],[760,360,.6],
 [1290,360,.6],[420,1460,.6],[1630,1460,.6],[640,1240,.6],
 [1410,1240,.6],[240,1680,.65]];
const LANTERNS1194=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [900,1120],[1150,1120],[900,860],[1150,860],[700,1580],[1360,1580],
 [700,520],[1360,520]];
const CRY1194=[[520,700,1],[1528,700,.95],[520,1400,.9],
 [1528,1400,.9],[300,840,.7],[1750,840,.7],[760,1120,.85],[1290,1120,.85]];
const WALL35=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function snowWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=66+hash(px,w[1])*92;
    x.fillStyle=hash(px,7)<.5?'#5d6874':'#71808e';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='#eef7fc';x.fillRect(px-2,w[3]-h-8,76,14);
    x.strokeStyle='rgba(24,34,44,.62)';x.lineWidth=3;
    x.strokeRect(px+3,w[3]-h+16,66,34);x.strokeRect(px+3,w[3]-46,66,40);
    x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=6;
    x.beginPath();x.moveTo(px+14,w[3]-h+22);
    x.quadraticCurveTo(px+38,w[3]-h+62,px+24,w[3]-10);x.stroke();
    x.fillStyle='#d89a5a';x.beginPath();x.arc(px+24,w[3]-28,4.4,0,7);x.fill()}
}}}
function peakPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,60*s);
  x.fillStyle='#46525e';x.beginPath();x.ellipse(px,py+7,64*s,22*s,0,0,7);x.fill();
  x.fillStyle='#dfeef8';x.beginPath();x.ellipse(px,py+1,52*s,16*s,0,0,7);x.fill();
  x.fillStyle='#687684';x.fillRect(px-34*s,py-176*s,68*s,182*s);
  x.fillStyle='rgba(210,238,252,.34)';x.fillRect(px-34*s,py-176*s,20*s,182*s);
  x.fillStyle='#54626e';x.fillRect(px-47*s,py-198*s,94*s,28*s);
  x.fillRect(px-47*s,py-18*s,94*s,24*s);
  x.fillStyle='#eef7fc';x.fillRect(px-47*s,py-206*s,94*s,11*s);
  x.strokeStyle='rgba(24,34,44,.6)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-34*s,py-(140-k*36)*s);
    x.lineTo(px+34*s,py-(140-k*36)*s);x.stroke()}
  x.strokeStyle='#b87333';x.lineCap='round';x.lineWidth=7*s;
  x.beginPath();x.moveTo(px-24*s,py-188*s);
  x.quadraticCurveTo(px+28*s,py-96*s,px-12*s,py-16*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.6+seed);
  const g=x.createRadialGradient(px,py-224*s,3,px,py-224*s,54*s);
  g.addColorStop(0,'rgba(170,230,255,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(140,210,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-224*s,54*s,0,7);x.fill();
  x.fillStyle='#bfeaff';x.beginPath();x.moveTo(px-13*s,py-204*s);
  x.lineTo(px,py-248*s);x.lineTo(px+13*s,py-204*s);x.closePath();x.fill();
}}}
function peakArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,342);
  x.fillStyle='#5d7182';x.beginPath();x.ellipse(1024,574,344,126,0,0,7);x.fill();
  const g=x.createRadialGradient(1024,574,20,1024,574,330);
  g.addColorStop(0,'#e8f6fc');g.addColorStop(.62,'#b9dcee');g.addColorStop(1,'#7fa8c4');
  x.fillStyle=g;x.beginPath();x.ellipse(1024,574,322,114,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,302,104,0,0,7);x.stroke();
  x.strokeStyle='rgba(90,170,220,.68)';x.lineWidth=4.4;
  for(let k=0;k<3;k++){const ph=(T*.36+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,42+ph*248,15+ph*82,0,0,7);x.stroke()}
  x.strokeStyle='rgba(255,255,255,.78)';x.lineCap='round';x.lineWidth=4;
  for(let k=0;k<14;k++){const px=760+hash(k,71)*530,py=506+hash(k,43)*132;
    x.beginPath();x.moveTo(px,py);x.lineTo(px+48,py+9);x.stroke()}
  x.strokeStyle='#39434e';x.lineCap='round';x.lineWidth=27;
  for(const side of[-1,1]){x.beginPath();x.moveTo(1024+side*104,536);
    x.quadraticCurveTo(1024+side*158,392,1024+side*52,302);x.stroke();
    x.lineWidth=13;x.beginPath();x.moveTo(1024+side*126,448);
    x.quadraticCurveTo(1024+side*196,392,1024+side*178,310);x.stroke();x.lineWidth=27}
  x.fillStyle='#46525e';x.fillRect(956,460,136,84);
  x.fillStyle='#71808e';x.fillRect(956,460,136,18);
  x.fillStyle='#eef7fc';x.fillRect(950,450,148,13);
  x.fillStyle='#c9a44a';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(170,230,255,.8)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,34+Math.sin(T*3)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,246,'👑 قله آهنین برفی — آهن‌سرد، پادشاه قله خاموش','#dff4ff',20,true);
}}}
const PIL35=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
const PINE35=[[340,1540,1.05],[1700,1540,1],[360,440,.9],[1690,440,.9]];
const CRY35=[[760,1120,.85],[1290,1120,.85]];
AREAS.z3_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL35)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL35)if(dist(px,py,p[0],p[1])<47*p[2])return true;
  if(dist(px,py,1024,498)<73)return true;
  if(dist(px,py,1340,560)<58)return true; /* visible boss guardian */
  for(const t of TREES1194)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1194)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1194)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRY1194)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>300&&py<664)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#718394','rgba(202,224,238,.55)','rgba(112,130,146,.62)',null);
  richPeakDetail1194(cam);snowfall(cam,35);
  WALL35.forEach(w=>ents.push(snowWall(w)));
  PIL35.forEach((p,k)=>ents.push(peakPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(peakArena(),peakBossGuardian1194(),
    signPost(900,1460,'قله آهنین برفی — میدان پادشاه خاموش ↑'),
    signPost(1240,1080,'حلقه یخی ↑'),
    signPost(760,1760,'اردوگاه قلهٔ آهن ←'),
    signPost(1300,1760,'ویرانهٔ قله →'),
    signPost(760,380,'زیارتگاه آهن سرد ←'),
    signPost(1400,380,'کلبهٔ دیده‌بانی →'));
  TREES1194.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.31+131)));
  ROCKS1194.forEach((r,k)=>ents.push(ironRock(r[0],r[1],r[2],k+127)));
  LANTERNS1194.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+31)));
  CRY1194.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.7+15)));
  ents.push(peakCamp1194(),peakShrine1194(),
    peakWatch1194(),peakRuins1194());
 }};
/* v1166 region4 Salt Storm Coast all5: pier+boat, wreck cliff climb,
   salt-flat stepping under lightning rods, lighthouse stairs, storm-eye
   boss arena. Every palm/rock/crate/crystal/pillar is its own depth
   entity with foundation, contact shadow, exact footprint. No plate. */
function stormSpray(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.strokeStyle='rgba(220,245,255,.48)';x.lineCap='round';x.lineWidth=3;
  for(let k=0;k<30;k++){const px=vx+((hash(k,seed)*1700+T*(170+hash(k,seed+2)*110))%(cam.viewW+200))-100;
    const py=vy+((hash(k,seed+5)*1200+T*96)%(cam.viewH+150))-75;
    x.beginPath();x.moveTo(px,py);x.lineTo(px+24,py+10);x.stroke();
    x.fillStyle='rgba(245,252,255,.85)';x.beginPath();x.arc(px,py,2.8,0,7);x.fill()}
  /* gulls riding the storm wind */
  x.strokeStyle='rgba(250,252,252,.9)';x.lineWidth=4;
  for(let k=0;k<5;k++){const gx=vx+((hash(k,seed+9)*1500+T*(66+k*13))%(cam.viewW+260))-130;
    const gy=vy+90+hash(k,seed+3)*(cam.viewH*.42)+Math.sin(T*2.2+k*2)*16;
    const flap=Math.sin(T*7+k*2.4)*9;
    x.beginPath();x.moveTo(gx-24,gy+flap);x.quadraticCurveTo(gx-8,gy-8,gx,gy);
    x.quadraticCurveTo(gx+8,gy-8,gx+24,gy+flap);x.stroke()}}
function saltPalm(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,62*s);
  x.fillStyle='#8a7a5c';x.beginPath();x.ellipse(px,py+8,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#e8e2d2';x.beginPath();x.ellipse(px,py+2,46*s,14*s,0,0,7);x.fill();
  const bend=Math.sin(T*1.6+seed)*7;
  x.strokeStyle='#6b5636';x.lineCap='round';x.lineWidth=21*s;
  x.beginPath();x.moveTo(px,py+8);
  x.quadraticCurveTo(px+34*s,py-92*s,px+58*s+bend,py-178*s);x.stroke();
  x.strokeStyle='rgba(60,44,26,.65)';x.lineWidth=5*s;
  for(let k=0;k<5;k++){const t=k/4;
    x.beginPath();x.moveTo(px+(8+t*48)*s-12*s,py-(18+t*148)*s);
    x.lineTo(px+(8+t*48)*s+13*s,py-(30+t*148)*s);x.stroke()}
  x.lineWidth=10*s;x.strokeStyle='#5d4630';
  for(const dx of[-46,-14,20,48]){x.beginPath();x.moveTo(px,py-2);
    x.quadraticCurveTo(px+dx*s*.65,py+12,px+dx*s,py+19);x.stroke()}
  const tx=px+58*s+bend,ty=py-182*s;
  for(let k=0;k<9;k++){const ang=-.25-k*.36,sway=Math.sin(T*2.3+seed+k)*10;
    x.strokeStyle=k%2?'#2f7a5c':'#3f9470';x.lineWidth=9*s;
    x.beginPath();x.moveTo(tx,ty);
    x.quadraticCurveTo(tx+Math.cos(ang)*92*s,ty+Math.sin(ang)*66*s-34*s+sway,
      tx+Math.cos(ang)*148*s+sway*1.6,ty+Math.sin(ang)*96*s+34*s);x.stroke()}
  x.fillStyle='#7a5a38';
  for(const dx of[-16,14]){x.beginPath();x.arc(tx+dx*s,ty+16*s,13*s,0,7);x.fill()}
  x.fillStyle='rgba(250,252,248,.9)';
  x.beginPath();x.ellipse(tx-24*s,ty-22*s,34*s,10*s,-.4,0,7);x.fill();
}}}
function saltRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,64*s);
  x.fillStyle='#6e6252';x.beginPath();x.ellipse(px,py+9,62*s,21*s,0,0,7);x.fill();
  x.fillStyle=seed%2?'#7d7264':'#8a7d6c';x.beginPath();
  x.moveTo(px-56*s,py+12);x.lineTo(px-32*s,py-54*s);x.lineTo(px+10*s,py-82*s);
  x.lineTo(px+50*s,py-40*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
  x.fillStyle='rgba(190,230,240,.3)';x.beginPath();
  x.moveTo(px-32*s,py-54*s);x.lineTo(px+10*s,py-82*s);x.lineTo(px+18*s,py-16*s);
  x.lineTo(px-18*s,py-8*s);x.closePath();x.fill();
  x.fillStyle='#f2eee2';x.beginPath();
  x.moveTo(px-28*s,py-52*s);x.lineTo(px+10*s,py-82*s);x.lineTo(px+34*s,py-54*s);
  x.quadraticCurveTo(px,py-38*s,px-28*s,py-52*s);x.closePath();x.fill();
  x.strokeStyle='rgba(250,252,248,.85)';x.lineCap='round';x.lineWidth=5*s;
  for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-(32-k*22)*s,py-(4+k*11)*s);
    x.lineTo(px-(8-k*18)*s,py-(26+k*9)*s);x.stroke()}
  x.fillStyle='#e8c8b0';
  for(let k=0;k<3;k++){x.beginPath();
    x.ellipse(px+(-24+k*24)*s,py+14*s,11*s,6*s,k,0,7);x.fill()}
}}}
function saltCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,52*s);
  x.fillStyle='#7d7264';x.beginPath();x.ellipse(px,py+8,52*s,18*s,0,0,7);x.fill();
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px,py+2,42*s,13*s,0,0,7);x.fill();
  const glow=.5+.5*Math.sin(T*2.4+seed);
  const g=x.createRadialGradient(px,py-66*s,4,px,py-66*s,88*s);
  g.addColorStop(0,'rgba(190,240,255,'+(.3+.22*glow)+')');
  g.addColorStop(1,'rgba(160,225,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-66*s,88*s,0,7);x.fill();
  for(const c of[[-32,88,-.3],[0,136,0],[34,100,.28],[-11,68,-.13],[17,62,.15]]){
    x.save();x.translate(px+c[0]*s,py+4);x.rotate(c[2]);
    const cg=x.createLinearGradient(0,-c[1]*s,0,0);
    cg.addColorStop(0,'#ffffff');cg.addColorStop(.55,'#cfeaf2');cg.addColorStop(1,'#7fb8c9');
    x.fillStyle=cg;x.beginPath();x.moveTo(-16*s,0);x.lineTo(0,-c[1]*s);
    x.lineTo(16*s,0);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.85)';x.beginPath();
    x.moveTo(-5*s,-8*s);x.lineTo(0,-c[1]*s);x.lineTo(5*s,-10*s);x.closePath();x.fill();
    x.restore()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-170*s,'🧂 بلور نمک','#eafcff',18,true);
}}}
function seaBand(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#1d6f8c');g.addColorStop(.5,'#144e6e');g.addColorStop(1,'#1d6f8c');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  x.strokeStyle='rgba(220,248,255,.62)';x.lineCap='round';
  for(let k=0;k<26;k++){const px=vx+((hash(k,43)*1500+T*132)%(cam.viewW+240))-120;
    const py=950+hash(k,23)*182;x.lineWidth=4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+34,py-9+Math.sin(T*3.2+k)*4,px+72,py);x.stroke();
    x.fillStyle='rgba(250,253,255,.8)';x.beginPath();
    x.ellipse(px+72,py,9,4,0,0,7);x.fill()}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,42);
    x.fillStyle=hash(px,by)<.5?'#7d7264':'#8a7d6c';x.beginPath();
    x.moveTo(px-44,by+14);x.lineTo(px-18,by-24-hash(px,by)*14);
    x.lineTo(px+18,by-28);x.lineTo(px+46,by+14);x.closePath();x.fill();
    x.fillStyle='#f6f2e6';x.beginPath();x.ellipse(px,by-20,28,9,0,0,7);x.fill();
    x.strokeStyle='rgba(250,253,255,.85)';x.lineWidth=5;
    x.beginPath();x.ellipse(px,by+18,46+Math.sin(T*2.6+px*.04)**2*12,13,0,0,7);x.stroke()}}
function pierBoat(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const bob=Math.sin(T*1.9)*7,rock=Math.sin(T*1.5)*.045;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+20,150);
    x.fillStyle='#8a7a5c';x.beginPath();x.ellipse(1024,dy+8,154,38,0,0,7);x.fill();
    x.fillStyle='#efe9da';x.beginPath();x.ellipse(1024,dy-2,132,27,0,0,7);x.fill();
    for(const px of[918,1130]){shadowE(px,dy+14,34);
      x.fillStyle='#4c3624';x.fillRect(px-10,dy-66,20,84);
      x.fillStyle='#7a5a38';x.fillRect(px-16,dy-76,32,14);
      const f=.5+.5*Math.sin(T*2.7+px);
      const g=x.createRadialGradient(px,dy-96,3,px,dy-96,52);
      g.addColorStop(0,'rgba(255,214,130,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(255,190,90,0)');
      x.fillStyle=g;x.beginPath();x.arc(px,dy-96,52,0,7);x.fill();
      x.strokeStyle='#2e2418';x.lineWidth=5;x.strokeRect(px-15,dy-116,30,38);
      x.fillStyle='rgba(255,232,170,.95)';x.fillRect(px-10,dy-111,20,28)}}
  /* pier deck over the sea, posts down into the water */
  for(let py=902;py<=1178;py+=38){
    x.fillStyle='#4c3624';
    for(const sx of[962,1086]){x.fillRect(sx-9,py-6,18,44);
      x.strokeStyle='rgba(250,253,255,.7)';x.lineWidth=4;
      x.beginPath();x.ellipse(sx,py+38,24+Math.sin(T*2.8+py)**2*8,8,0,0,7);x.stroke()}
    x.fillStyle=(py/38)%2?'#7a5a38':'#68492c';x.fillRect(954,py-16,140,32);
    x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=3;x.strokeRect(954,py-16,140,32);
    x.fillStyle='#3a2a1c';x.beginPath();x.arc(976,py,3.4,0,7);
    x.arc(1072,py,3.4,0,7);x.fill()}
  x.strokeStyle='#a8895c';x.lineCap='round';x.lineWidth=8;
  for(const sx of[948,1100]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+Math.sin(T*2)*4,1040,sx,1190);x.stroke();
    x.lineWidth=5;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx,py-30);x.lineTo(sx,py+14);x.stroke()}x.lineWidth=8}
  /* moored boat bobbing beside the pier, hull solid */
  x.save();x.translate(1276,1046+bob);x.rotate(rock);
  shadowE(0,64,118);
  x.strokeStyle='rgba(250,253,255,.75)';x.lineWidth=5;
  x.beginPath();x.ellipse(0,58,126+Math.sin(T*2.4)**2*16,26,0,0,7);x.stroke();
  x.fillStyle='#5d3d26';x.beginPath();
  x.moveTo(-118,-24);x.quadraticCurveTo(-104,52,-38,66);
  x.lineTo(72,66);x.quadraticCurveTo(122,34,128,-34);
  x.quadraticCurveTo(0,4,-118,-24);x.closePath();x.fill();
  x.fillStyle='#7a5232';x.beginPath();x.ellipse(2,-22,112,25,0,0,7);x.fill();
  x.fillStyle='#4c3624';x.beginPath();x.ellipse(2,-24,92,17,0,0,7);x.fill();
  x.strokeStyle='#3a2818';x.lineWidth=5;
  for(let px=-84;px<96;px+=36){x.beginPath();x.moveTo(px,-8);
    x.quadraticCurveTo(px+8,34,px+2,60);x.stroke()}
  x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
  x.beginPath();x.moveTo(0,-24);x.lineTo(0,-196);x.stroke();
  const flap=Math.sin(T*3.4)*12;
  x.fillStyle='#efe6d2';x.beginPath();x.moveTo(6,-192);
  x.quadraticCurveTo(86+flap,-140,74+flap,-58);x.lineTo(6,-58);x.closePath();x.fill();
  x.fillStyle='rgba(190,170,140,.55)';x.beginPath();x.moveTo(6,-192);
  x.quadraticCurveTo(48+flap*.6,-140,42+flap*.6,-58);x.lineTo(6,-58);x.closePath();x.fill();
  x.strokeStyle='#a8895c';x.lineWidth=5;
  x.beginPath();x.moveTo(0,-196);x.lineTo(118,-36);x.stroke();
  x.beginPath();x.moveTo(0,-196);x.lineTo(-108,-30);x.stroke();
  x.fillStyle='#8a5a34';x.fillRect(-72,-46,44,34);
  x.strokeStyle='rgba(38,26,16,.7)';x.lineWidth=4;x.strokeRect(-72,-46,44,34);
  x.restore();
  x.strokeStyle='#a8895c';x.lineWidth=6;x.lineCap='round';
  x.beginPath();x.moveTo(1100,1010);x.quadraticCurveTo(1150,1046+bob*.6,1164,1024+bob);x.stroke();
  if(on)label(1024,800,'⚓ اسکله و قایق ساحل نمک','#eafcff',19,true);
 }}}
function crateBarrel(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+14,72);
  x.fillStyle='#8a7a5c';x.beginPath();x.ellipse(px,py+8,74,22,0,0,7);x.fill();
  x.fillStyle='#7a5a38';x.fillRect(px-58,py-64,72,72);
  x.strokeStyle='rgba(38,26,16,.75)';x.lineWidth=5;x.strokeRect(px-58,py-64,72,72);
  x.beginPath();x.moveTo(px-58,py-64);x.lineTo(px+14,py+8);
  x.moveTo(px+14,py-64);x.lineTo(px-58,py+8);x.stroke();
  x.fillStyle='#8a5a34';x.beginPath();
  x.moveTo(px+22,py+10);x.quadraticCurveTo(px+8,py-42,px+28,py-66);
  x.lineTo(px+66,py-66);x.quadraticCurveTo(px+86,py-42,px+72,py+10);x.closePath();x.fill();
  x.strokeStyle='#39434e';x.lineWidth=7;
  for(const dy of[-52,-24,2]){x.beginPath();x.moveTo(px+18,py+dy);
    x.quadraticCurveTo(px+47,py+dy+9,px+76,py+dy);x.stroke()}
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px-22,py-68,36,10,.1,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-104,'📦 بار ساحل','#eafcff',17,true);
}}}
/* v1195 Salt Shore pier main environment: deck, moored boat,
   waves, gulls and palms kept; saltfarers camp, pier-keepers
   ruins, salt shrine and shore watch hut, dense palms, salt
   rocks, salt crystals and lanterns as separate depth entities
   with foundation, contact shadow and exact footprint. Pier
   centre and branch-path centres stay open; sea beside the
   pier, boat hull and landmark footprints stay closed.
   Aquatic monsters live in the sea, land monsters on banks. */
function richSaltDetail1195(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320],[1024,1240]]);
  ashPathStones(cam,[[1024,840],[1024,700],[1024,520],[1024,380]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1300,1660],[1380,1660]]);
  ashPathStones(cam,[[820,520],[700,460],[620,460]]);
  ashPathStones(cam,[[1230,520],[1400,560],[1500,560]]);
  ashPathStones(cam,[[760,800],[560,820],[380,840]]);
  ashPathStones(cam,[[1290,800],[1500,820],[1680,840]]);
  ashPathStones(cam,[[760,1280],[560,1260],[380,1240]]);
  ashPathStones(cam,[[1290,1280],[1500,1260],[1680,1240]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+191,gy/s+193),px=gx+24+h*88,py=gy+26+hash(gy,gx+131)*84;
    if(py>870&&py<1210)continue; /* sea owns the band */
    if(h<.30){x.fillStyle='rgba(246,242,230,.92)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(222,212,190,.75)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='#ffffff';
      for(let k=0;k<6;k++){x.beginPath();
        x.arc(px-38+k*15,py+((k*13)%13)-6,3.2,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(232,200,176,.55)';x.beginPath();
      x.ellipse(px,py,58,22,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){const sx=px-34+k*17,sy=py+((k*11)%11)-5;
        x.fillStyle=k%2?'#f2d8c8':'#e8b8a0';x.beginPath();
        x.ellipse(sx,sy,10,6,k*.7,0,7);x.fill();
        x.strokeStyle='rgba(160,110,90,.7)';x.lineWidth=2;
        x.beginPath();x.arc(sx,sy,5,Math.PI,0);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(125,114,100,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7264':'#8a7d6c';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#f6f2e6';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(63,148,112,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#f2eee2';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#ffffff';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(170,230,245,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* salt spray and foam motes */
    const px=vx+((hash(k,239)*cam.viewW+T*(52+k%5*11))%(cam.viewW+160))-80;
    const py=vy+((hash(k,241)*cam.viewH+Math.sin(T*1.6+k)*22)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(245,252,255,.5)':'rgba(190,240,255,.82)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+26+k%4*9,py-5);x.stroke();}
}
function saltCamp1195(){return windCamp1193('⛺ اردوگاه نمک‌کاران');}
function saltRuins1195(){return windRuins1193('🏛 ویرانهٔ اسکله‌بانان');}
function saltShrine1195(){
  const e=windShrine1193('✦ زیارتگاه نمک',330,650,430,410);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-450);e.f();x.restore()}};}
function saltWatch1195(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی ساحل',1720,462,1720,540);
  return{y:650,x:1720,f:()=>{x.save();x.translate(0,-360);e.f();x.restore()}};}
const PALMS1195=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,700,.8],[1808,700,.85],
 [240,820,.75],[1808,820,.75],[220,1260,.8],[1830,1260,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,760,.65],[1420,760,.65],[700,1500,.65],[1360,1500,.65],
 [330,520,.7],[1750,560,.7]];
const ROCKS1195=[[620,520,.65],[1420,720,.65],[300,820,.7],[1740,1260,.75],
 [300,1260,.7],[900,1840,.65],[1160,1840,.65],[760,360,.6],
 [1290,360,.6],[420,1460,.6],[1630,1460,.6],[640,1320,.6],
 [1410,1320,.6],[240,1680,.65]];
const LANTERNS1195=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [900,760],[1150,760],[900,560],[1150,560],[700,1580],[1360,1580],
 [700,520],[1360,520]];
const SALT1195=[[520,700,1],[1528,700,.95],[520,1400,.9],
 [1528,1400,.9],[300,760,.7],[1750,760,.7],[760,1320,.85],[1290,1320,.85]];
const CRATE41=[[840,820],[1210,820],[620,1280],[1440,1280]];
AREAS.z4_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true;
  if(dist(px,py,1276,1046)<96)return true;
  for(const t of PALMS1195)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1195)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1195)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of SALT1195)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of CRATE41)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>300&&py<664)return true; /* watch hut */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  return false},
 draw(cam,ents){groundGen(cam,'#9a8a68','rgba(222,212,190,.6)','rgba(170,154,122,.62)',
    (px,py)=>py>890&&py<1190);
  richSaltDetail1195(cam);seaBand(cam);stormSpray(cam,41);
  ents.push(pierBoat(),signPost(900,1310,'ساحل نمک‌پوش — از اسکله رد شو'),
    signPost(1270,650,'قایق پهلوگرفته ↘'),
    signPost(760,1760,'اردوگاه نمک‌کاران ←'),
    signPost(1300,1760,'ویرانهٔ اسکله‌بانان →'),
    signPost(760,380,'زیارتگاه نمک ←'),
    signPost(1400,380,'کلبهٔ دیده‌بانی →'));
  PALMS1195.forEach((t,k)=>ents.push(saltPalm(t[0],t[1],t[2],k*1.31+137)));
  ROCKS1195.forEach((r,k)=>ents.push(saltRock(r[0],r[1],r[2],k+139)));
  LANTERNS1195.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+37)));
  SALT1195.forEach((c,k)=>ents.push(saltCrystal(c[0],c[1],c[2],k*2.7+17)));
  CRATE41.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(saltCamp1195(),saltShrine1195(),
    saltWatch1195(),saltRuins1195());
 }};
const CLIMB42=[[1024,1010],[796,852],[1042,702],[818,552],[1024,420]];
function onClimb42(px,py){for(let k=0;k<CLIMB42.length-1;k++)
  if(distSeg(px,py,CLIMB42[k],CLIMB42[k+1])<74)return true;return false}
function wreckCliff(){const climbing=onClimb42(hero.x,hero.y)&&hero.y<1020;
  return{y:1020,x:1024,f:()=>{
  shadowE(1024,1012,572);
  const tiers=[[452,1020,1596,1020,1480,742,568,742,'#6a5c4a'],
               [568,762,1480,762,1380,584,668,584,'#7d6c56'],
               [668,604,1380,604,1288,452,760,452,'#8f7d64']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(246,242,230,.4)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-44,t[5]+38);
    x.lineTo(t[6]+44,t[7]+38);x.closePath();x.fill();
    x.strokeStyle='rgba(52,42,30,.5)';x.lineWidth=4;
    for(let k=0;k<7;k++){const px=t[6]+70+k*((t[4]-t[6]-140)/6);
      x.beginPath();x.moveTo(px,t[7]+44);x.lineTo(px-26,t[1]-34);x.stroke()}}
  x.fillStyle='#e6dfca';x.beginPath();x.ellipse(1024,460,274,58,0,0,7);x.fill();
  x.strokeStyle='#a89478';x.lineCap='round';x.lineWidth=68;x.beginPath();
  x.moveTo(CLIMB42[0][0],CLIMB42[0][1]);
  for(const p of CLIMB42.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(246,242,230,.85)';x.lineWidth=42;x.beginPath();
  x.moveTo(CLIMB42[0][0],CLIMB42[0][1]);
  for(const p of CLIMB42.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(90,74,54,.55)';x.lineWidth=5;x.setLineDash([18,22]);
  x.beginPath();x.moveTo(CLIMB42[0][0],CLIMB42[0][1]);
  for(const p of CLIMB42.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB42[seg][0]+(CLIMB42[seg+1][0]-CLIMB42[seg][0])*u+(k%2?72:-72);
    const py=CLIMB42[seg][1]+(CLIMB42[seg+1][1]-CLIMB42[seg][1])*u;
    shadowE(px,py+14,38);x.fillStyle='#7d7264';x.beginPath();
    x.moveTo(px-34,py+14);x.lineTo(px-14,py-38);x.lineTo(px+20,py-46);
    x.lineTo(px+38,py+14);x.closePath();x.fill();
    x.fillStyle='#f6f2e6';x.beginPath();x.ellipse(px+2,py-36,24,9,0,0,7);x.fill();
    x.strokeStyle='#a8895c';x.lineWidth=8;x.lineCap='round';x.beginPath();
    x.moveTo(px,py-28);x.lineTo(px+(k%2?-42:42),py-14);x.stroke()}
  x.strokeStyle='#3a2818';x.lineWidth=9;x.beginPath();
  x.moveTo(1164,462);x.lineTo(1164,330);x.stroke();
  const wav=Math.sin(T*4.6)*8;x.fillStyle='#1d6f8c';x.beginPath();
  x.moveTo(1164,332);x.quadraticCurveTo(1224,320+wav,1266,340+wav);
  x.lineTo(1164,368);x.closePath();x.fill();
  if(climbing){x.fillStyle='rgba(240,236,220,.8)';
    for(let k=0;k<7;k++){const dy=((T*88+k*37)%96);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*30,hero.y+22+dy*.36,7,3.8,0,0,7);x.fill()}
    label(1024,330,'🧗 بالا رفتن از صخره کنار کشتی شکسته','#eafcff',19,true)}
 }}}
function shipWreck(px,py){return{y:py,x:px,f:()=>{
  shadowE(px,py+26,220);
  x.fillStyle='#8a7a5c';x.beginPath();x.ellipse(px,py+16,224,46,0,0,7);x.fill();
  x.fillStyle='#e6dfca';x.beginPath();x.ellipse(px,py+6,196,34,0,0,7);x.fill();
  x.save();x.translate(px,py);x.rotate(-.1);
  x.fillStyle='#4e3520';x.beginPath();
  x.moveTo(-210,-30);x.quadraticCurveTo(-190,66,-90,86);
  x.lineTo(120,86);x.quadraticCurveTo(196,52,214,-58);
  x.quadraticCurveTo(40,-6,-210,-30);x.closePath();x.fill();
  x.fillStyle='#6b4a2c';x.beginPath();x.ellipse(0,-34,196,38,0,0,7);x.fill();
  x.fillStyle='#38261a';x.beginPath();x.ellipse(0,-38,168,27,0,0,7);x.fill();
  x.strokeStyle='rgba(30,20,12,.7)';x.lineWidth=6;
  for(let ox=-160;ox<180;ox+=52){x.beginPath();x.moveTo(ox,-16);
    x.quadraticCurveTo(ox+10,42,ox+2,80);x.stroke()}
  x.fillStyle='#2c1e14';x.beginPath();
  x.moveTo(58,20);x.lineTo(116,-6);x.lineTo(132,44);x.lineTo(76,72);x.closePath();x.fill();
  x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=17;
  x.beginPath();x.moveTo(-30,-38);x.lineTo(-64,-286);x.stroke();
  x.lineWidth=11;x.beginPath();x.moveTo(-150,-196);x.lineTo(38,-228);x.stroke();
  const flap=Math.sin(T*3.1)*14;
  x.fillStyle='rgba(238,230,212,.94)';x.beginPath();
  x.moveTo(-148,-192);x.quadraticCurveTo(-70+flap,-150,-44+flap,-84);
  x.lineTo(-96,-78);x.quadraticCurveTo(-124,-132,-148,-192);x.closePath();x.fill();
  x.fillStyle='rgba(190,170,140,.6)';x.beginPath();
  x.moveTo(-110,-196);x.quadraticCurveTo(-52+flap*.7,-148,-38+flap*.7,-88);
  x.lineTo(-72,-84);x.quadraticCurveTo(-92,-140,-110,-196);x.closePath();x.fill();
  x.strokeStyle='#a8895c';x.lineWidth=6;
  x.beginPath();x.moveTo(-64,-286);x.lineTo(196,-66);x.stroke();
  x.beginPath();x.moveTo(-64,-286);x.lineTo(-196,-40);x.stroke();
  x.strokeStyle='#39434e';x.lineWidth=9;
  x.beginPath();x.arc(168,64,30,.4,5.4);x.stroke();
  x.beginPath();x.moveTo(168,34);x.lineTo(168,96);x.stroke();
  x.beginPath();x.moveTo(140,52);x.lineTo(196,52);x.stroke();
  x.restore();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-330,'🚢 کشتی شکسته غرقاب','#eafcff',19,true);
}}}
/* v1196 Shipwreck cliff climb main environment: mast, torn
   sail, anchor, handhold rocks and rope kept; wreckfarers
   camp, ship-keepers ruins, salt-wreck shrine and cliff watch
   hut, dense palms, salt rocks, salt crystals and lanterns
   as separate depth entities with foundation, contact shadow
   and exact footprint. Climb centre, summit and branch-path
   centres stay open; cliff beside the climb, ship hull and
   landmark footprints stay closed. */
function richWreckDetail1196(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1520],[1024,1320],[1024,1120]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[900,1280],[760,1280],[700,1280]]);
  ashPathStones(cam,[[1130,1420],[1220,1420],[1280,1420]]);
  ashPathStones(cam,[[900,380],[760,380],[620,380]]);
  ashPathStones(cam,[[1290,460],[1450,380],[1600,380]]);
  ashPathStones(cam,[[380,1120],[380,900],[380,700]]);
  ashPathStones(cam,[[1680,1120],[1680,900],[1680,760]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+211,gy/s+223),px=gx+24+h*88,py=gy+26+hash(gy,gx+149)*84;
    if(px>430&&px<1620&&py>400&&py<1040)continue; /* cliff owns the band */
    if(h<.30){x.fillStyle='rgba(246,242,230,.92)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(222,212,190,.75)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='#ffffff';
      for(let k=0;k<6;k++){x.beginPath();
        x.arc(px-38+k*15,py+((k*13)%13)-6,3.2,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(232,200,176,.55)';x.beginPath();
      x.ellipse(px,py,58,22,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){const sx=px-34+k*17,sy=py+((k*11)%11)-5;
        x.fillStyle=k%2?'#f2d8c8':'#e8b8a0';x.beginPath();
        x.ellipse(sx,sy,10,6,k*.7,0,7);x.fill();
        x.strokeStyle='rgba(160,110,90,.7)';x.lineWidth=2;
        x.beginPath();x.arc(sx,sy,5,Math.PI,0);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(125,114,100,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7264':'#8a7d6c';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#f6f2e6';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(63,148,112,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#f2eee2';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#ffffff';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(170,230,245,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* salt spray and foam motes */
    const px=vx+((hash(k,251)*cam.viewW+T*(52+k%5*11))%(cam.viewW+160))-80;
    const py=vy+((hash(k,257)*cam.viewH+Math.sin(T*1.6+k)*22)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(245,252,255,.5)':'rgba(190,240,255,.82)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+26+k%4*9,py-5);x.stroke();}
}
function wreckCamp1196(){return windCamp1193('⛺ اردوگاه کشتی‌شکسته‌روان');}
function wreckRuins1196(){
  const e=windRuins1193('🏛 ویرانهٔ کشتی‌بانان');
  return{y:1330,x:430,f:()=>{x.save();x.translate(-1190,-360);e.f();x.restore()}};}
function wreckShrine1196(){
  const e=windShrine1193('✦ زیارتگاه نمک و کشتی',330,650,430,410);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-450);e.f();x.restore()}};}
function wreckWatch1196(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی صخره',1720,462,1720,540);
  return{y:650,x:1720,f:()=>{x.save();x.translate(0,-360);e.f();x.restore()}};}
const PALMS1196=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,700,.8],[1808,700,.85],
 [240,920,.75],[1808,920,.75],[220,1120,.7],[1830,1120,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1120,.6],[1420,1120,.6],[700,1500,.6],[1880,700,.7],
 [330,520,.65],[1750,560,.65]];
const ROCKS1196=[[620,520,.6],[1420,720,.6],[300,820,.65],[1740,1260,.7],
 [300,1500,.6],[900,1840,.6],[1160,1840,.6],[760,360,.55],
 [1290,360,.55],[420,1120,.55],[1630,1460,.6],[640,1320,.55],
 [1410,1640,.6],[240,1680,.6]];
const LANTERNS1196=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1040],[1170,1040],[700,1200],[1280,1340],[620,540],[1500,640],
 [460,900],[1600,900]];
const SALT1196=[[520,700,1],[1528,700,.95],[520,1120,.85],
 [1528,1120,.85],[300,760,.7],[1750,820,.7],[760,1760,.8],[1290,1760,.8]];
const CRATE42=[[840,1120],[1210,1120],[620,1500],[1440,1640]];
AREAS.z4_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>452&&px<1596&&py>420&&py<1020){
    const summit=py<516&&px>742&&px<1306;
    if(!onClimb42(px,py)&&!summit)return true;
  }
  if(dist(px,py,1510,1420)<190)return true;
  for(const t of PALMS1196)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1196)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1196)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of SALT1196)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of CRATE42)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/238)**2+((py-1280)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>300&&py<664)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#96876a','rgba(218,208,186,.6)','rgba(164,148,118,.62)',
    (px,py)=>py>410&&py<1030);
  richWreckDetail1196(cam);stormSpray(cam,42);
  ents.push(wreckCliff(),shipWreck(1510,1420),
    signPost(900,1120,'کشتی شکسته — کنار صخره‌ها بالا برو'),
    signPost(1460,1580,'لنگر کشتی ↗'),
    signPost(760,1760,'اردوگاه کشتی‌شکسته‌روان ←'),
    signPost(760,1400,'ویرانهٔ کشتی‌بانان ←'),
    signPost(760,380,'زیارتگاه نمک و کشتی ←'),
    signPost(1400,380,'کلبهٔ دیده‌بانی صخره →'));
  PALMS1196.forEach((t,k)=>ents.push(saltPalm(t[0],t[1],t[2],k*1.37+149)));
  ROCKS1196.forEach((r,k)=>ents.push(saltRock(r[0],r[1],r[2],k+151)));
  LANTERNS1196.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+41)));
  SALT1196.forEach((c,k)=>ents.push(saltCrystal(c[0],c[1],c[2],k*2.7+19)));
  CRATE42.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(wreckCamp1196(),wreckRuins1196(),
    wreckShrine1196(),wreckWatch1196());
 }};
const SALTSTEPS=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function saltFlat(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1320||vy+cam.viewH<600)return;
  const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#2a7d96');g.addColorStop(.5,'#1a5c78');g.addColorStop(1,'#2a7d96');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,664);
  for(let px=vx;px<=vx+cam.viewW;px+=88)x.lineTo(px,664+Math.sin(px*.004)*22);
  for(let px=vx+cam.viewW;px>=vx;px-=88)x.lineTo(px,1236+Math.sin(px*.004+2)*22);
  x.closePath();x.fill();
  /* white salt crust polygons floating on the brine */
  for(let gx=200;gx<1900;gx+=210)for(let gy=716;gy<1210;gy+=142){
    if(SALTSTEPS.some(p=>dist(gx,gy,p[0],p[1])<165))continue;
    const h=hash(gx,gy);if(h<.3)continue;
    x.fillStyle=h<.7?'rgba(246,242,230,.92)':'rgba(232,238,238,.9)';
    x.beginPath();
    for(let k=0;k<7;k++){const ang=k/7*Math.PI*2,rr=(52+h*44)*(0.72+hash(gx+k,gy)*.5);
      const ox=gx+Math.cos(ang)*rr,oy=gy+Math.sin(ang)*rr*.46;
      if(k===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}
    x.closePath();x.fill();
    x.strokeStyle='rgba(140,190,205,.7)';x.lineWidth=3;x.stroke()}
  x.strokeStyle='rgba(225,248,255,.55)';x.lineCap='round';
  for(let k=0;k<22;k++){const px=vx+((hash(k,37)*1500+T*104)%(cam.viewW+220))-110;
    const py=700+hash(k,19)*500;x.lineWidth=3.4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+34,py-8+Math.sin(T*3+k)*4,px+70,py);x.stroke()}}
function saltSteps(){const on=SALTSTEPS.some(p=>dist(hero.x,hero.y,p[0],p[1])<72);
  return{y:1246,x:960,f:()=>{
  SALTSTEPS.forEach((p,k)=>{const bob=Math.sin(T*1.7+k*1.4)*3;
    shadowE(p[0],p[1]+24,74);
    x.strokeStyle='rgba(230,250,255,.7)';x.lineWidth=4;
    x.beginPath();x.ellipse(p[0],p[1]+16,78+Math.sin(T*2.5+k)**2*13,25,0,0,7);x.stroke();
    x.fillStyle='#f6f2e6';x.beginPath();
    for(let j=0;j<8;j++){const ang=j/8*Math.PI*2;
      const rr=74*(0.82+hash(k,j)*.3);
      const ox=p[0]+Math.cos(ang)*rr,oy=p[1]+bob+Math.sin(ang)*rr*.48;
      if(j===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}
    x.closePath();x.fill();
    x.fillStyle='#e2ecec';x.beginPath();x.ellipse(p[0]-10,p[1]-8+bob,46,21,.08,0,7);x.fill();
    x.strokeStyle='rgba(120,175,195,.75)';x.lineWidth=3.4;
    for(let j=0;j<6;j++){x.beginPath();x.moveTo(p[0],p[1]+bob);
      x.lineTo(p[0]+Math.cos(j*1.05)*60,p[1]+bob+Math.sin(j*1.05)*28);x.stroke()}
    x.fillStyle='#ffffff';
    for(let j=0;j<4;j++){x.beginPath();
      x.moveTo(p[0]-30+j*20,p[1]+4+bob);x.lineTo(p[0]-22+j*20,p[1]-20+bob);
      x.lineTo(p[0]-14+j*20,p[1]+4+bob);x.closePath();x.fill()}});
  if(on)label(960,598,'🧂 سنگ‌های نمکی شناور','#eafcff',19,true);
 }}}
function lightningRod(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,58*s);
  x.fillStyle='#6e6252';x.beginPath();x.ellipse(px,py+8,60*s,21*s,0,0,7);x.fill();
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px,py+2,48*s,15*s,0,0,7);x.fill();
  x.strokeStyle='#39434e';x.lineCap='round';x.lineWidth=15*s;
  x.beginPath();x.moveTo(px,py+6);x.lineTo(px,py-238*s);x.stroke();
  x.lineWidth=8*s;
  for(const side of[-1,1]){x.beginPath();x.moveTo(px,py-70*s);
    x.lineTo(px+side*52*s,py+10);x.stroke()}
  x.strokeStyle='#b87333';x.lineWidth=7*s;
  x.beginPath();x.moveTo(px-44*s,py-188*s);x.lineTo(px+44*s,py-188*s);x.stroke();
  x.beginPath();x.moveTo(px-32*s,py-132*s);x.lineTo(px+32*s,py-132*s);x.stroke();
  for(const dx of[-44,44]){x.fillStyle='#d8eef8';x.beginPath();
    x.arc(px+dx*s,py-188*s,11*s,0,7);x.fill()}
  const strike=Math.sin(T*5.3+seed*7)>.86;
  const glow=strike?1:.45+.3*Math.sin(T*3+seed);
  const g=x.createRadialGradient(px,py-252*s,3,px,py-252*s,76*s);
  g.addColorStop(0,'rgba(190,235,255,'+(.55*glow+.2)+')');
  g.addColorStop(1,'rgba(150,220,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-252*s,76*s,0,7);x.fill();
  x.fillStyle='#eaf8ff';x.beginPath();
  x.moveTo(px-10*s,py-238*s);x.lineTo(px,py-284*s);x.lineTo(px+10*s,py-238*s);
  x.closePath();x.fill();
  /* v1199 live lightning zigzags floated with no arcs: arcs now
     run tip -> crossbar balls -> ground beside the base, with a
     ground flash where each arc lands */
  const arc1199=(x1,y1,x2,y2,seed1199)=>{
    x.beginPath();x.moveTo(x1,y1);
    for(let k=1;k<5;k++){const t=k/5;
      x.lineTo(x1+(x2-x1)*t+Math.sin(seed1199+k*2.4)*16*s,
        y1+(y2-y1)*t)}
    x.lineTo(x2,y2);x.stroke()};
  x.strokeStyle='rgba(170,225,255,.55)';x.lineWidth=2.6*s;x.lineCap='round';
  arc1199(px,py-284*s,px-44*s,py-188*s,seed);
  arc1199(px,py-284*s,px+44*s,py-188*s,seed+3);
  if(strike){x.strokeStyle='rgba(225,250,255,.97)';x.lineWidth=4.6*s;
    arc1199(px,py-284*s,px-58*s,py+6,seed+7);
    x.strokeStyle='rgba(150,220,255,.8)';x.lineWidth=3*s;
    arc1199(px,py-284*s,px+64*s,py+8,seed+11);
    for(const gx of[px-58*s,px+64*s]){
      const gg=x.createRadialGradient(gx,py+6,2,gx,py+6,44*s);
      gg.addColorStop(0,'rgba(220,248,255,.85)');
      gg.addColorStop(1,'rgba(150,220,255,0)');
      x.fillStyle=gg;x.beginPath();
      x.ellipse(gx,py+6,44*s,14*s,0,0,7);x.fill()}}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-318*s,'⚡ برق‌گیر صخره','#eafcff',18,true);
}}}
/* v1197 Lightning Rocks salt stones main environment: brine,
   bobbing salt stones, lightning rods and sparks kept;
   lightning-farers camp, rod-keepers ruins, salt-lightning
   shrine and lightning watch hut, dense palms, salt rocks,
   salt crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Stone
   centres and branch-path centres stay open; brine beside the
   stones, rods and landmark footprints stay closed. */
function richLightningDetail1197(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1380]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[900,380],[760,380],[620,380]]);
  ashPathStones(cam,[[1290,420],[1450,420],[1580,420]]);
  ashPathStones(cam,[[360,1320],[360,1480]]);
  ashPathStones(cam,[[1690,1320],[1690,1480]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+227,gy/s+233),px=gx+24+h*88,py=gy+26+hash(gy,gx+151)*84;
    if(py>620&&py<1280)continue; /* brine owns the band */
    if(h<.30){x.fillStyle='rgba(246,242,230,.92)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(222,212,190,.75)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='#ffffff';
      for(let k=0;k<6;k++){x.beginPath();
        x.arc(px-38+k*15,py+((k*13)%13)-6,3.2,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(232,200,176,.55)';x.beginPath();
      x.ellipse(px,py,58,22,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){const sx=px-34+k*17,sy=py+((k*11)%11)-5;
        x.fillStyle=k%2?'#f2d8c8':'#e8b8a0';x.beginPath();
        x.ellipse(sx,sy,10,6,k*.7,0,7);x.fill();
        x.strokeStyle='rgba(160,110,90,.7)';x.lineWidth=2;
        x.beginPath();x.arc(sx,sy,5,Math.PI,0);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(125,114,100,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7264':'#8a7d6c';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#f6f2e6';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(63,148,112,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#f2eee2';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#ffffff';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(170,230,245,.92)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* lightning spark and salt motes */
    const px=vx+((hash(k,263)*cam.viewW+T*(58+k%5*13))%(cam.viewW+160))-80;
    const py=vy+((hash(k,269)*cam.viewH+Math.sin(T*1.9+k)*24)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(245,252,255,.5)':'rgba(150,225,255,.9)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+18+k%4*7,py-8);x.lineTo(px+30+k%4*7,py-3);x.stroke();}
}
function lightningCamp1197(){return windCamp1193('⛺ اردوگاه برق‌روان');}
function lightningRuins1197(){return windRuins1193('🏛 ویرانهٔ برق‌گیربانان');}
function lightningShrine1197(){
  const e=windShrine1193('✦ زیارتگاه نمک و برق',430,250,430,442);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-470);e.f();x.restore()}};}
function lightningWatch1197(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی برق',1720,270,1720,540);
  return{y:590,x:1720,f:()=>{x.save();x.translate(0,-420);e.f();x.restore()}};}
const ROD43=[[520,960,1],[1500,940,.95],[300,780,.8],[1740,1160,.8]];
const PALMS1197=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,560,.8],[1808,560,.85],
 [360,600,.65],[1700,620,.65],[220,1420,.8],[1830,1420,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1400,.6],[1420,1400,.6],[700,1500,.6],[1350,1500,.6],
 [260,600,.65],[1790,640,.65]];
const ROCKS1197=[[620,520,.6],[1420,560,.6],[300,820,.65],[1740,820,.65],
 [300,1500,.6],[900,1840,.6],[1160,1840,.6],[760,360,.55],
 [1290,360,.55],[420,1400,.55],[1630,1400,.6],[640,1320,.55],
 [1320,1760,.6],[220,1760,.6]];
const LANTERNS1197=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,620],[1170,620],[700,1380],[1350,1380],[620,540],[1500,600],
 [460,620],[1600,620]];
const SALT1197=[[520,1400,1],[1528,1400,.95],[520,600,.85],
 [1528,600,.85],[300,760,.7],[1750,760,.7],[760,1760,.8],[1290,1760,.8]];
const CRATE43=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
AREAS.z4_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>656&&py<1236){ /* v1197 south shore open at entrance pack */
    const step=SALTSTEPS.some(p=>dist(px,py,p[0],p[1])<68);
    const rod=ROD43.some(r=>dist(px,py,r[0],r[1])<58*r[2]);
    if(!step)return true;
    if(rod)return true;
  }
  for(const t of PALMS1197)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1197)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1197)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of SALT1197)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of CRATE43)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#9a8a68','rgba(224,214,192,.6)','rgba(172,156,124,.62)',
    (px,py)=>py>640&&py<1260);
  saltFlat(cam);richLightningDetail1197(cam);stormSpray(cam,43);
  ents.push(saltSteps(),
    signPost(900,1340,'صخره برق‌گیر — از سنگ‌های نمکی بپر'),
    signPost(1240,560,'خلیج طوفان ↑'),
    signPost(760,1760,'اردوگاه برق‌روان ←'),
    signPost(1240,1760,'ویرانهٔ برق‌گیربانان →'),
    signPost(760,380,'زیارتگاه نمک و برق ←'),
    signPost(1400,380,'کلبهٔ دیده‌بانی برق →'));
  ROD43.forEach((r,k)=>ents.push(lightningRod(r[0],r[1],r[2],k*2.6+1.3)));
  PALMS1197.forEach((t,k)=>ents.push(saltPalm(t[0],t[1],t[2],k*1.43+157)));
  ROCKS1197.forEach((r,k)=>ents.push(saltRock(r[0],r[1],r[2],k+163)));
  LANTERNS1197.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+43)));
  SALT1197.forEach((c,k)=>ents.push(saltCrystal(c[0],c[1],c[2],k*2.7+21)));
  CRATE43.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(lightningCamp1197(),lightningRuins1197(),
    lightningShrine1197(),lightningWatch1197());
 }};
const STAIR44=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onStair44(px,py){for(let k=0;k<STAIR44.length-1;k++)
  if(distSeg(px,py,STAIR44[k],STAIR44[k+1])<72)return true;return false}
function lighthouseRock(){const on=onStair44(hero.x,hero.y)&&hero.y<1050;
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,566);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#66584a'],
               [574,788,1474,788,1374,612,674,612,'#786852'],
               [674,632,1374,632,1282,478,766,478,'#8a7a60']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(246,242,230,.38)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-44,t[5]+38);
    x.lineTo(t[6]+44,t[7]+38);x.closePath();x.fill();
    x.strokeStyle='rgba(52,42,30,.5)';x.lineWidth=4;
    for(let k=0;k<7;k++){const px=t[6]+70+k*((t[4]-t[6]-140)/6);
      x.beginPath();x.moveTo(px,t[7]+44);x.lineTo(px-26,t[1]-34);x.stroke()}
    /* foam where rock meets the bay */
    x.strokeStyle='rgba(250,253,255,.75)';x.lineCap='round';x.lineWidth=6;
    x.beginPath();x.moveTo(t[0]+30,t[1]-8);
    x.quadraticCurveTo(1024,t[1]+26+Math.sin(T*2.4)**2*10,t[2]-30,t[1]-8);x.stroke()}
  x.fillStyle='#e6dfca';x.beginPath();x.ellipse(1024,488,272,57,0,0,7);x.fill();
  /* stone stair switchbacks with real treads */
  for(let k=0;k<STAIR44.length-1;k++){const a=STAIR44[k],b=STAIR44[k+1];
    const len=dist(a[0],a[1],b[0],b[1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    x.save();x.translate(a[0],a[1]);x.rotate(ang);
    shadowE(len/2,24,len/2);
    x.fillStyle='#7d7264';x.fillRect(0,-46,len,92);
    for(let px=6;px<len;px+=42){x.fillStyle=(px/42)%2?'#a89a82':'#96876e';
      x.fillRect(px,-42,36,84);
      x.strokeStyle='rgba(52,42,30,.65)';x.lineWidth=3;x.strokeRect(px,-42,36,84);
      x.fillStyle='#f2eee2';x.fillRect(px,-42,36,9)}
    x.strokeStyle='#5d4630';x.lineCap='round';x.lineWidth=8;
    x.beginPath();x.moveTo(0,-52);x.lineTo(len,-52);x.stroke();
    x.beginPath();x.moveTo(0,52);x.lineTo(len,52);x.stroke();
    for(let px=36;px<len;px+=132)for(const sy of[-52,52]){
      x.fillStyle='#4c3624';x.fillRect(px-7,sy-30,14,60);
      x.beginPath();x.ellipse(px,sy+34,16,8,0,0,7);x.fill()}
    x.restore()}
  if(on){x.fillStyle='rgba(240,236,220,.8)';
    for(let k=0;k<6;k++){const dy=((T*86+k*39)%94);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,7,3.8,0,0,7);x.fill()}
    label(1024,360,'🗼 پله‌های فانوس دریایی','#eafcff',19,true)}
 }}}
function lighthouse(px,py){return{y:py,x:px,f:()=>{
  shadowE(px,py+16,118);
  x.fillStyle='#6e6252';x.beginPath();x.ellipse(px,py+10,120,36,0,0,7);x.fill();
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px,py+2,100,27,0,0,7);x.fill();
  /* rotating beam first, behind the lamp room */
  const ang=T*.55;
  for(const dir of[0,Math.PI]){const a=ang+dir;
    const g=x.createLinearGradient(px,py-330,px+Math.cos(a)*560,py-330+Math.sin(a)*150);
    g.addColorStop(0,'rgba(255,240,180,.5)');g.addColorStop(1,'rgba(255,240,180,0)');
    x.fillStyle=g;x.beginPath();x.moveTo(px,py-330);
    x.lineTo(px+Math.cos(a-.13)*560,py-330+Math.sin(a-.13)*170);
    x.lineTo(px+Math.cos(a+.13)*560,py-330+Math.sin(a+.13)*170);
    x.closePath();x.fill()}
  for(let k=0;k<5;k++){const w=92-k*10,top=py-(k+1)*58;
    x.fillStyle=k%2?'#c0392b':'#f2eee2';x.beginPath();
    x.moveTo(px-w,py-k*58+8);x.lineTo(px-w+8,top);
    x.lineTo(px+w-8,top);x.lineTo(px+w,py-k*58+8);x.closePath();x.fill();
    x.strokeStyle='rgba(70,52,38,.55)';x.lineWidth=3.4;x.stroke();
    if(k<4){x.fillStyle='#24313c';x.fillRect(px-13,top+16,26,36);
      x.beginPath();x.arc(px,top+16,13,Math.PI,0);x.fill();
      const f=.5+.5*Math.sin(T*2.5+k);
      x.fillStyle='rgba(255,'+(205+Math.floor(34*f))+',130,.95)';
      x.beginPath();x.ellipse(px,top+36,6,10,0,0,7);x.fill()}}
  x.fillStyle='#39434e';x.fillRect(px-66,py-306,132,20);
  for(let dx=-60;dx<=60;dx+=20){x.fillRect(px+dx-3,py-336,6,32)}
  x.fillRect(px-66,py-340,132,8);
  const f=.5+.5*Math.sin(T*3.2);
  const g=x.createRadialGradient(px,py-330,4,px,py-330,86);
  g.addColorStop(0,'rgba(255,246,200,'+(.65+.3*f)+')');g.addColorStop(1,'rgba(255,240,180,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-330,86,0,7);x.fill();
  x.strokeStyle='#2e2418';x.lineWidth=6;x.strokeRect(px-30,py-362,60,58);
  x.fillStyle='rgba(255,244,196,.97)';x.fillRect(px-24,py-356,48,46);
  x.fillStyle='#39434e';x.beginPath();x.moveTo(px-46,py-362);
  x.lineTo(px,py-412);x.lineTo(px+46,py-362);x.closePath();x.fill();
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px,py-386,28,9,0,0,7);x.fill();
  x.fillStyle='#38261a';x.fillRect(px-22,py-66,44,72);
  x.beginPath();x.arc(px,py-66,22,Math.PI,0);x.fill();
  x.fillStyle='#c9a44a';x.beginPath();x.arc(px+12,py-30,5,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<520)label(px,py-452,'🗼 فانوس خلیج طوفان','#eafcff',20,true);
}}}
/* v1198 Lighthouse stairs main environment: stone stair
   switchbacks with rails and the rotating beam kept;
   lighthouse-farers camp, keeper ruins, salt-light shrine
   and lighthouse watch hut, dense palms, salt rocks, salt
   crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Stair
   centre, summit and branch-path centres stay open; rock
   beside the stairs, lighthouse body and landmarks closed. */
function richLighthouseDetail1198(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts like newer areas */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1380],[1024,1180]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1320],[360,1480]]);
  ashPathStones(cam,[[1690,1320],[1690,1480]]);
  ashPathStones(cam,[[360,620],[360,480]]);
  ashPathStones(cam,[[1690,620],[1690,480]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+239,gy/s+241),px=gx+24+h*88,py=gy+26+hash(gy,gx+157)*84;
    if(px>440&&px<1610&&py>430&&py<1070)continue; /* rock owns the band */
    if(h<.30){x.fillStyle='rgba(246,242,230,.92)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(222,212,190,.75)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='#ffffff';
      for(let k=0;k<6;k++){x.beginPath();
        x.arc(px-38+k*15,py+((k*13)%13)-6,3.2,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(232,200,176,.55)';x.beginPath();
      x.ellipse(px,py,58,22,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){const sx=px-34+k*17,sy=py+((k*11)%11)-5;
        x.fillStyle=k%2?'#f2d8c8':'#e8b8a0';x.beginPath();
        x.ellipse(sx,sy,10,6,k*.7,0,7);x.fill();
        x.strokeStyle='rgba(160,110,90,.7)';x.lineWidth=2;
        x.beginPath();x.arc(sx,sy,5,Math.PI,0);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(125,114,100,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7264':'#8a7d6c';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#f6f2e6';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(63,148,112,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.1+px*.02+k)*7;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#f2eee2';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#ffffff';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,180,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* lighthouse light and salt motes */
    const px=vx+((hash(k,271)*cam.viewW+T*(58+k%5*13))%(cam.viewW+160))-80;
    const py=vy+((hash(k,277)*cam.viewH+Math.sin(T*1.9+k)*24)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(245,252,255,.5)':'rgba(255,240,180,.9)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+18+k%4*7,py-8);x.lineTo(px+30+k%4*7,py-3);x.stroke();}
}
function lighthouseCamp1198(){return windCamp1193('⛺ اردوگاه فانوس‌روان');}
function lighthouseRuins1198(){return windRuins1193('🏛 ویرانهٔ فانوس‌بانان');}
function lighthouseShrine1198(){
  const e=windShrine1193('✦ زیارتگاه نمک و نور',430,250,430,442);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-470);e.f();x.restore()}};}
function lighthouseWatch1198(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی فانوس',1720,270,1720,540);
  return{y:590,x:1720,f:()=>{x.save();x.translate(0,-420);e.f();x.restore()}};}
const PALMS1198=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,760,.8],[1808,760,.85],
 [240,980,.65],[1808,980,.65],[220,1420,.8],[1830,1420,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1400,.6],[1420,1400,.6],[700,1500,.6],[1350,1500,.6],
 [260,1180,.65],[1790,1180,.65]];
const ROCKS1198=[[540,1250,.7],[1510,1250,.7],[300,820,.6],[1740,820,.6],
 [300,1500,.6],[900,1840,.6],[1160,1840,.6],[760,360,.55],
 [1290,360,.55],[420,1400,.55],[1630,1400,.6],[640,1320,.5],
 [1320,1760,.6],[220,1760,.6]];
const LANTERNS1198=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[700,1380],[1350,1380],[360,700],[1690,700],
 [460,620],[1600,620]];
const SALT1198=[[520,1400,1],[1528,1400,.95],[300,600,.85],
 [1750,600,.85],[300,1080,.7],[1750,1080,.7],[760,1760,.8],[1290,1760,.8]];
const CRATE44=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
AREAS.z4_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298;
    if(!onStair44(px,py)&&!top)return true;
  }
  if(dist(px,py,1024,470)<86&&py<500)return true;
  for(const t of PALMS1198)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1198)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1198)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of SALT1198)if(dist(px,py,c[0],c[1])<42*c[2])return true;
  for(const c of CRATE44)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#8f8064','rgba(212,202,180,.6)','rgba(158,142,112,.62)',
    (px,py)=>py>440&&py<1060);
  saltFlat(cam);richLighthouseDetail1198(cam);stormSpray(cam,44);
  ents.push(lighthouseRock(),lighthouse(1024,470),
    signPost(900,1150,'خلیج طوفان نمکی — از پله‌های فانوس بالا برو'),
    signPost(1460,1580,'نور فانوس ↗'),
    signPost(760,1760,'اردوگاه فانوس‌روان ←'),
    signPost(1240,1760,'ویرانهٔ فانوس‌بانان →'),
    signPost(360,620,'زیارتگاه نمک و نور ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی فانوس ↑'));
  PALMS1198.forEach((t,k)=>ents.push(saltPalm(t[0],t[1],t[2],k*1.43+171)));
  ROCKS1198.forEach((r,k)=>ents.push(saltRock(r[0],r[1],r[2],k+179)));
  LANTERNS1198.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+44)));
  SALT1198.forEach((c,k)=>ents.push(saltCrystal(c[0],c[1],c[2],k*2.7+29)));
  CRATE44.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(lighthouseCamp1198(),lighthouseRuins1198(),
    lighthouseShrine1198(),lighthouseWatch1198());
 }};
const WALL45=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function stormWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=66+hash(px,w[1])*92;
    x.fillStyle=hash(px,9)<.5?'#7d7264':'#8f8272';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='#f6f2e6';x.fillRect(px-2,w[3]-h-8,76,14);
    x.strokeStyle='rgba(52,42,30,.62)';x.lineWidth=3;
    x.strokeRect(px+3,w[3]-h+16,66,34);x.strokeRect(px+3,w[3]-46,66,40);
    x.strokeStyle='rgba(250,252,248,.85)';x.lineCap='round';x.lineWidth=6;
    x.beginPath();x.moveTo(px+14,w[3]-h+22);
    x.quadraticCurveTo(px+38,w[3]-h+62,px+24,w[3]-10);x.stroke();
    x.fillStyle='#e8c8b0';x.beginPath();x.ellipse(px+44,w[3]-24,10,6,.5,0,7);x.fill()}
}}}
function stormPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,60*s);
  x.fillStyle='#6e6252';x.beginPath();x.ellipse(px,py+7,64*s,22*s,0,0,7);x.fill();
  x.fillStyle='#f2eee2';x.beginPath();x.ellipse(px,py+1,52*s,16*s,0,0,7);x.fill();
  x.fillStyle='#8f8272';x.fillRect(px-34*s,py-176*s,68*s,182*s);
  x.fillStyle='rgba(220,248,255,.3)';x.fillRect(px-34*s,py-176*s,20*s,182*s);
  x.fillStyle='#7d7264';x.fillRect(px-47*s,py-198*s,94*s,28*s);
  x.fillRect(px-47*s,py-18*s,94*s,24*s);
  x.fillStyle='#f6f2e6';x.fillRect(px-47*s,py-206*s,94*s,11*s);
  x.strokeStyle='rgba(52,42,30,.6)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-34*s,py-(140-k*36)*s);
    x.lineTo(px+34*s,py-(140-k*36)*s);x.stroke()}
  x.strokeStyle='rgba(250,252,248,.9)';x.lineCap='round';x.lineWidth=7*s;
  x.beginPath();x.moveTo(px-24*s,py-188*s);
  x.quadraticCurveTo(px+28*s,py-96*s,px-12*s,py-16*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.8+seed);
  const g=x.createRadialGradient(px,py-224*s,3,px,py-224*s,54*s);
  g.addColorStop(0,'rgba(190,240,255,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(160,225,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-224*s,54*s,0,7);x.fill();
  x.fillStyle='#eaf8ff';x.beginPath();x.moveTo(px-13*s,py-204*s);
  x.lineTo(px,py-248*s);x.lineTo(px+13*s,py-204*s);x.closePath();x.fill();
}}}
function stormArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,342);
  x.fillStyle='#5d6e66';x.beginPath();x.ellipse(1024,574,344,126,0,0,7);x.fill();
  const g=x.createRadialGradient(1024,574,20,1024,574,330);
  g.addColorStop(0,'#dff4f8');g.addColorStop(.55,'#7fb8cc');g.addColorStop(1,'#2a6d8c');
  x.fillStyle=g;x.beginPath();x.ellipse(1024,574,322,114,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,302,104,0,0,7);x.stroke();
  /* whirlpool spiral of the storm eye */
  x.strokeStyle='rgba(245,252,255,.8)';x.lineCap='round';
  for(let arm=0;arm<3;arm++){x.lineWidth=6-arm;
    x.beginPath();
    for(let k=0;k<=42;k++){const t=k/42,ang=arm*2.1+t*5.2-T*1.5;
      const rr=26+t*258,ox=1024+Math.cos(ang)*rr,oy=574+Math.sin(ang)*rr*.36;
      if(k===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}
    x.stroke()}
  x.strokeStyle='rgba(190,240,255,.65)';x.lineWidth=4.4;
  for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,42+ph*248,15+ph*82,0,0,7);x.stroke()}
  /* wave throne of the salt wave-eater */
  x.strokeStyle='#1d5c78';x.lineCap='round';x.lineWidth=30;
  for(const side of[-1,1]){x.beginPath();x.moveTo(1024+side*104,536);
    x.quadraticCurveTo(1024+side*166,396,1024+side*56,298);x.stroke();
    x.strokeStyle='rgba(245,252,255,.9)';x.lineWidth=11;
    x.beginPath();x.moveTo(1024+side*128,446);
    x.quadraticCurveTo(1024+side*196,384,1024+side*176,302);x.stroke();
    x.strokeStyle='#1d5c78';x.lineWidth=30}
  x.fillStyle='#f6f2e6';
  for(const side of[-1,1]){x.beginPath();
    x.ellipse(1024+side*58,292,34,16,side*.5,0,7);x.fill()}
  x.fillStyle='#4e4234';x.fillRect(956,460,136,84);
  x.fillStyle='#7d7264';x.fillRect(956,460,136,18);
  x.fillStyle='#f6f2e6';x.fillRect(950,450,148,13);
  x.fillStyle='#c9a44a';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(220,248,255,.85)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,34+Math.sin(T*3.2)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,240,'👑 چشم طوفان — موج‌خوار نمکی، پادشاه چشم طوفان','#eafcff',20,true);
}}}
/* v1199 Eye of Storm main environment: vortex, walls,
   pillars, lightning rods and wave throne kept; storm-farers
   camp, eye-keepers ruins, salt-storm shrine and storm watch
   hut, dense palms, salt rocks, salt crystals and lanterns
   as separate depth entities with foundation, contact shadow
   and exact footprint. Wall gaps, arena south and branch-path
   centres stay open; walls, pillars, rods, throne, boss and
   landmarks closed. Detail/particles drawn only in view. */
function richStormDetail1199(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:164; /* v1210 live FPS4-7: early rich detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1380],[1024,1180],[1024,980],[1024,820]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1080],[360,1240]]);
  ashPathStones(cam,[[1690,1080],[1690,1240]]);
  ashPathStones(cam,[[360,620],[360,480]]);
  ashPathStones(cam,[[1690,620],[1690,480]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+281,gy/s+283),px=gx+24+h*88,py=gy+26+hash(gy,gx+181)*84;
    if(px>650&&px<1400&&py>420&&py<730)continue; /* vortex owns arena */
    if(h<.30){x.fillStyle='rgba(246,242,230,.92)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.fillStyle='rgba(222,212,190,.75)';x.beginPath();
      x.ellipse(px-12,py+7,43,14,h*2,0,7);x.fill();
      x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;
      x.beginPath();x.ellipse(px,py-4,49,15,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='#ffffff';
      for(let k=0;k<6;k++){x.beginPath();
        x.arc(px-38+k*15,py+((k*13)%13)-6,3.2,0,7);x.fill()}
    }else if(h<.50){x.fillStyle='rgba(232,200,176,.55)';x.beginPath();
      x.ellipse(px,py,58,22,h*3,0,7);x.fill();
      for(let k=0;k<5;k++){const sx=px-34+k*17,sy=py+((k*11)%11)-5;
        x.fillStyle=k%2?'#f2d8c8':'#e8b8a0';x.beginPath();
        x.ellipse(sx,sy,10,6,k*.7,0,7);x.fill();
        x.strokeStyle='rgba(160,110,90,.7)';x.lineWidth=2;
        x.beginPath();x.arc(sx,sy,5,Math.PI,0);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(125,114,100,.4)';x.beginPath();
      x.ellipse(px,py,56,21,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7d7264':'#8a7d6c';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-7,9.5,5.5,k,0,7);x.fill();
        x.fillStyle='#f6f2e6';x.beginPath();
        x.ellipse(px-32+k*13,py+((k*17)%15)-11,7,3.4,k,0,7);x.fill()}
    }else if(h<.85){x.strokeStyle='rgba(63,148,112,.94)';x.lineWidth=3.4;x.lineCap='round';
      for(let k=-4;k<=4;k++){const sway=Math.sin(T*2.3+px*.02+k)*8;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*11+sway,py-30,px+k*16+sway*1.7,py-54+Math.abs(k)*5);x.stroke();
        x.fillStyle='#f2eee2';x.beginPath();
        x.arc(px+k*16+sway*1.7,py-57+Math.abs(k)*5,3.6,0,7);x.fill()}
    }else{for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='#ffffff';x.beginPath();x.moveTo(mx-7,my+8);
        x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(170,230,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
   }
  for(let k=0;k<34;k++){ /* storm spray and salt motes */
    const px=vx+((hash(k,293)*cam.viewW+T*(72+k%5*15))%(cam.viewW+180))-90;
    const py=vy+((hash(k,307)*cam.viewH+Math.sin(T*2.2+k)*28)%(cam.viewH+60))-30;
    x.strokeStyle=k%3?'rgba(220,245,255,.55)':'rgba(255,255,255,.92)';
    x.lineWidth=k%3?2.2:3;x.lineCap='round';x.beginPath();
    x.moveTo(px,py);x.lineTo(px+30+k%4*8,py-12);x.stroke();} /* v1199 rain streak, no floating zigzag */
}
function stormCamp1199(){return windCamp1193('⛺ اردوگاه طوفان‌روان');}
function stormRuins1199(){return windRuins1193('🏛 ویرانهٔ چشم‌بانان');}
function stormShrine1199(){
  const e=windShrine1193('✦ زیارتگاه نمک و طوفان',430,250,430,442);
  return{y:470,x:430,f:()=>{x.save();x.translate(100,-470);e.f();x.restore()}};}
function stormWatch1199(){
  const e=windWatch1193('🛖 کلبهٔ دیده‌بانی طوفان',1720,270,1720,540);
  return{y:590,x:1720,f:()=>{x.save();x.translate(0,-420);e.f();x.restore()}};}
function stormBossGuardian1199(){
  return{y:560,x:1340,f:()=>{
    /* visible designed boss body beside the throne, never
       name-only; painted atlas when ready, animated fallback
       while loading, exact name + health plate above body */
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(4,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
const PIL45=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
const PALMS1199=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,980,.8],[1808,980,.85],
 [240,1120,.65],[1808,1120,.65],[220,1420,.8],[1830,1420,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1500,.6],[1420,1500,.6],[700,1760,.6],[1350,1760,.6],
 [260,620,.65],[1790,620,.65]];
const ROCKS1199=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.6],[1160,1840,.6],[760,360,.55],[1290,360,.55],
 [420,1080,.55],[1630,1080,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1199=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[700,1380],[1350,1380],[360,700],[1690,700],
 [460,620],[1600,620]];
const SALT1199=[[520,1400,1],[1528,1400,.95],[300,600,.85],
 [1750,600,.85],[300,1240,.7],[1750,1240,.7],[760,1120,.85],[1290,1120,.85]];
const RODS1199=[[520,1480,.92,2.4],[1520,1480,.92,4.6],
 [360,1120,.72,1.2],[1690,1120,.72,3.4]];
const CRATE45=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
AREAS.z4_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL45)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL45)if(dist(px,py,p[0],p[1])<47*p[2])return true;
  if(dist(px,py,1024,498)<73)return true;
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  for(const r of RODS1199)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of SALT1199)if(dist(px,py,c[0],c[1])<43*c[2])return true;
  for(const t of PALMS1199)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1199)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const l of LANTERNS1199)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE45)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of[[226,1700],[640,1696],[206,1628],[664,1596]])
    if(dist(px,py,c[0],c[1])<44)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#94876c','rgba(216,206,184,.6)','rgba(162,146,116,.62)',null);
  saltFlat(cam);richStormDetail1199(cam);stormSpray(cam,45);
  WALL45.forEach(w=>ents.push(stormWall(w)));
  PIL45.forEach((p,k)=>ents.push(stormPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(stormArena(),stormBossGuardian1199(),
    signPost(900,1460,'چشم طوفان — میدان موج‌خوار نمکی ↑'),
    signPost(1240,1080,'گرداب چشم ↑'),
    signPost(760,1760,'اردوگاه طوفان‌روان ←'),
    signPost(1240,1760,'ویرانهٔ چشم‌بانان →'),
    signPost(360,620,'زیارتگاه نمک و طوفان ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی طوفان ↑'));
  RODS1199.forEach(r=>ents.push(lightningRod(r[0],r[1],r[2],r[3])));
  SALT1199.forEach((c,k)=>ents.push(saltCrystal(c[0],c[1],c[2],k*2.6+8)));
  PALMS1199.forEach((t,k)=>ents.push(saltPalm(t[0],t[1],t[2],k*1.37+181)));
  ROCKS1199.forEach((r,k)=>ents.push(saltRock(r[0],r[1],r[2],k+191)));
  LANTERNS1199.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+52)));
  CRATE45.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(stormCamp1199(),stormRuins1199(),
    stormShrine1199(),stormWatch1199());
 }};
/* v1167 region5 Glass Desert all5: glass canyon bridge, mirror
   maze ruins, molten-glass oasis stepping, mirage dune climb,
   burnt-mirror boss arena. Every shard/palm/rock/mirror/pillar is
   its own depth entity with foundation, contact shadow, exact
   footprint. No whole-map plate. */
function heatHaze(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  x.strokeStyle='rgba(255,226,170,.42)';x.lineCap='round';
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:22);k++){const px=vx+((hash(k,seed)*1700 /* v1201 FPS heat haze lighter when struggling */+T*(120+hash(k,seed+2)*90))%(cam.viewW+220))-110;
    const py=vy+((hash(k,seed+5)*1200+T*54)%(cam.viewH+160))-80;
    x.lineWidth=3;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+22,py-8+Math.sin(T*4+k)*5,px+48,py-2);x.stroke();
    x.fillStyle='rgba(255,244,205,.8)';x.beginPath();x.arc(px,py,2.5,0,7);x.fill()}
  /* sun glints crawling over mirror sand */
  x.strokeStyle='rgba(255,250,220,.75)';x.lineWidth=3.4;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?4:10);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*3.4+k*2.2);
    const r=6+ph*13;x.beginPath();
    x.moveTo(px-r,py);x.lineTo(px+r,py);x.moveTo(px,py-r*.62);x.lineTo(px,py+r*.62);x.stroke()}}
function glassShard(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,54*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+8,56*s,19*s,0,0,7);x.fill();
  x.fillStyle='#c9a869';x.beginPath();x.ellipse(px,py+2,45*s,14*s,0,0,7);x.fill();
  const glow=.5+.5*Math.sin(T*2.6+seed);
  const g=x.createRadialGradient(px,py-62*s,4,px,py-62*s,84*s);
  g.addColorStop(0,'rgba(255,226,160,'+(.28+.22*glow)+')');
  g.addColorStop(1,'rgba(255,205,120,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-62*s,84*s,0,7);x.fill();
  for(const c of[[-31,86,-.3],[0,132,0],[33,98,.27],[-11,64,-.13],[17,58,.15]]){
    x.save();x.translate(px+c[0]*s,py+4);x.rotate(c[2]);
    const cg=x.createLinearGradient(0,-c[1]*s,0,0);
    cg.addColorStop(0,'#fff6da');cg.addColorStop(.5,'#bfe3e8');cg.addColorStop(1,'#5f93a8');
    x.fillStyle=cg;x.beginPath();x.moveTo(-15*s,0);x.lineTo(0,-c[1]*s);
    x.lineTo(15*s,0);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.9)';x.beginPath();
    x.moveTo(-5*s,-8*s);x.lineTo(0,-c[1]*s);x.lineTo(5*s,-10*s);x.closePath();x.fill();
    x.strokeStyle='rgba(90,70,44,.5)';x.lineWidth=2.4;x.beginPath();
    x.moveTo(-15*s,0);x.lineTo(0,-c[1]*s);x.lineTo(15*s,0);x.stroke();
    x.restore()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-166*s,'🪞 خرده‌آینهٔ بیابان','#fff3cf',18,true);
}}}
function desertPalm(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,62*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+8,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#d9b878';x.beginPath();x.ellipse(px,py+2,46*s,14*s,0,0,7);x.fill();
  const bend=Math.sin(T*1.4+seed)*6;
  x.strokeStyle='#6b4a2c';x.lineCap='round';x.lineWidth=20*s;
  x.beginPath();x.moveTo(px,py+8);
  x.quadraticCurveTo(px+30*s,py-92*s,px+54*s+bend,py-176*s);x.stroke();
  x.strokeStyle='rgba(56,38,22,.65)';x.lineWidth=5*s;
  for(let k=0;k<5;k++){const t=k/4;
    x.beginPath();x.moveTo(px+(7+t*45)*s-12*s,py-(18+t*146)*s);
    x.lineTo(px+(7+t*45)*s+13*s,py-(30+t*146)*s);x.stroke()}
  x.lineWidth=10*s;x.strokeStyle='#5d3d26';
  for(const dx of[-46,-14,20,48]){x.beginPath();x.moveTo(px,py-2);
    x.quadraticCurveTo(px+dx*s*.65,py+12,px+dx*s,py+19);x.stroke()}
  const tx=px+54*s+bend,ty=py-180*s;
  for(let k=0;k<9;k++){const ang=-.25-k*.36,sway=Math.sin(T*2.1+seed+k)*9;
    x.strokeStyle=k%2?'#3f7a4c':'#57995e';x.lineWidth=9*s;
    x.beginPath();x.moveTo(tx,ty);
    x.quadraticCurveTo(tx+Math.cos(ang)*90*s,ty+Math.sin(ang)*64*s-34*s+sway,
      tx+Math.cos(ang)*146*s+sway*1.5,ty+Math.sin(ang)*94*s+36*s);x.stroke()}
  x.fillStyle='#8a5a26';
  for(const dx of[-16,14]){x.beginPath();x.arc(tx+dx*s,ty+16*s,13*s,0,7);x.fill()}
  x.fillStyle='rgba(255,246,218,.92)';
  x.beginPath();x.ellipse(tx-22*s,ty-22*s,32*s,10*s,-.4,0,7);x.fill();
}}}
function sandRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,64*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+9,62*s,21*s,0,0,7);x.fill();
  x.fillStyle=seed%2?'#a87f52':'#b9905e';x.beginPath();
  x.moveTo(px-56*s,py+12);x.lineTo(px-32*s,py-54*s);x.lineTo(px+10*s,py-82*s);
  x.lineTo(px+50*s,py-40*s);x.lineTo(px+60*s,py+12);x.closePath();x.fill();
  x.fillStyle='rgba(255,232,185,.42)';x.beginPath();
  x.moveTo(px-32*s,py-54*s);x.lineTo(px+10*s,py-82*s);x.lineTo(px+18*s,py-16*s);
  x.lineTo(px-18*s,py-8*s);x.closePath();x.fill();
  x.fillStyle='#e8cf9e';x.beginPath();
  x.moveTo(px-28*s,py-52*s);x.lineTo(px+10*s,py-82*s);x.lineTo(px+34*s,py-54*s);
  x.quadraticCurveTo(px,py-38*s,px-28*s,py-52*s);x.closePath();x.fill();
  x.strokeStyle='rgba(120,90,54,.6)';x.lineCap='round';x.lineWidth=4*s;
  for(let k=0;k<3;k++){x.beginPath();x.moveTo(px-(32-k*22)*s,py-(4+k*11)*s);
    x.lineTo(px-(8-k*18)*s,py-(26+k*9)*s);x.stroke()}
  x.fillStyle='rgba(190,230,240,.75)';
  for(let k=0;k<3;k++){x.beginPath();
    x.moveTo(px+(-26+k*26)*s,py+16*s);x.lineTo(px+(-18+k*26)*s,py-6*s);
    x.lineTo(px+(-10+k*26)*s,py+16*s);x.closePath();x.fill()}
}}}
function sunObelisk(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,58*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+8,62*s,22*s,0,0,7);x.fill();
  x.fillStyle='#c9a869';x.beginPath();x.ellipse(px,py+2,50*s,16*s,0,0,7);x.fill();
  x.fillStyle='#7d5f3c';x.beginPath();
  x.moveTo(px-30*s,py+8);x.lineTo(px-20*s,py-196*s);x.lineTo(px+20*s,py-196*s);
  x.lineTo(px+30*s,py+8);x.closePath();x.fill();
  x.fillStyle='rgba(255,232,185,.4)';x.beginPath();
  x.moveTo(px-20*s,py-196*s);x.lineTo(px+2*s,py-196*s);x.lineTo(px+6*s,py+8);
  x.lineTo(px-14*s,py+8);x.closePath();x.fill();
  x.strokeStyle='rgba(70,50,30,.65)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-24*s,py-(44+k*40)*s);
    x.lineTo(px+24*s,py-(44+k*40)*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.8+seed);
  const g=x.createRadialGradient(px,py-226*s,3,px,py-226*s,62*s);
  g.addColorStop(0,'rgba(255,226,150,'+(.55+.3*f)+')');g.addColorStop(1,'rgba(255,205,110,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-226*s,62*s,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=6*s;x.beginPath();x.arc(px,py-226*s,25*s,0,7);x.stroke();
  for(let k=0;k<8;k++){const ang=k*Math.PI/4+T*.35;
    x.beginPath();x.moveTo(px+Math.cos(ang)*31*s,py-226*s+Math.sin(ang)*31*s);
    x.lineTo(px+Math.cos(ang)*(44+7*f)*s,py-226*s+Math.sin(ang)*(44+7*f)*s);x.stroke()}
  x.fillStyle='#fff0bc';x.beginPath();x.arc(px,py-226*s,15*s,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-300*s,'☀️ ستون خورشید','#fff3cf',18,true);
}}}
function glassCanyon(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#4a3220');g.addColorStop(.5,'#241610');g.addColorStop(1,'#4a3220');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  /* molten glass glow deep in the canyon, flickering */
  for(let px=Math.floor(vx/160)*160;px<vx+cam.viewW+160;px+=160){
    const f=.5+.5*Math.sin(T*2.2+px*.04);
    const gg=x.createRadialGradient(px,1052,4,px,1052,96);
    gg.addColorStop(0,'rgba(255,190,90,'+(.3+.24*f)+')');
    gg.addColorStop(1,'rgba(255,150,60,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,1052,96,36,0,0,7);x.fill();
    x.fillStyle='rgba(210,240,248,.8)';
    for(let k=0;k<3;k++){const rise=((T*40+px+k*31)%92);
      x.beginPath();x.moveTo(px-30+k*30,1096-rise);
      x.lineTo(px-22+k*30,1072-rise);x.lineTo(px-14+k*30,1096-rise);
      x.closePath();x.fill()}}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,42);
    x.fillStyle=hash(px,by)<.5?'#a87f52':'#b9905e';x.beginPath();
    x.moveTo(px-44,by+14);x.lineTo(px-18,by-24-hash(px,by)*14);
    x.lineTo(px+18,by-28);x.lineTo(px+46,by+14);x.closePath();x.fill();
    x.fillStyle='#e8cf9e';x.beginPath();x.ellipse(px,by-20,28,9,0,0,7);x.fill();
    x.fillStyle='rgba(190,230,240,.8)';x.beginPath();
    x.moveTo(px-12,by-24);x.lineTo(px,by-52-hash(px,by)*18);x.lineTo(px+12,by-24);
    x.closePath();x.fill()}}
function glassBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*6.4)*2.6:Math.sin(T*1.4)*.9;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+20,150);
    x.fillStyle='#8a6a44';x.beginPath();x.ellipse(1024,dy+8,154,38,0,0,7);x.fill();
    x.fillStyle='#d9b878';x.beginPath();x.ellipse(1024,dy-2,132,27,0,0,7);x.fill();
    for(const px of[918,1130]){shadowE(px,dy+14,36);
      x.fillStyle='#7d5f3c';x.fillRect(px-17,dy-78,34,96);
      x.fillStyle='rgba(255,232,185,.42)';x.fillRect(px-17,dy-78,12,96);
      x.fillStyle='#5d4630';x.fillRect(px-23,dy-90,46,16);
      const f=.5+.5*Math.sin(T*2.9+px);
      const g=x.createRadialGradient(px,dy-112,3,px,dy-112,54);
      g.addColorStop(0,'rgba(255,226,150,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(255,205,110,0)');
      x.fillStyle=g;x.beginPath();x.arc(px,dy-112,54,0,7);x.fill();
      x.fillStyle='#fff0bc';x.beginPath();
      x.moveTo(px-13,dy-92);x.lineTo(px,dy-138);x.lineTo(px+13,dy-92);
      x.closePath();x.fill()}}
  /* translucent glass deck over the canyon */
  for(let py=902;py<=1178;py+=38){
    const off=sway*Math.sin((py-902)/276*Math.PI);
    const dg=x.createLinearGradient(954+off,py,1094+off,py);
    dg.addColorStop(0,'rgba(140,205,225,.92)');dg.addColorStop(.5,'rgba(225,248,252,.96)');
    dg.addColorStop(1,'rgba(120,185,210,.92)');
    x.fillStyle=dg;x.fillRect(954+off,py-16,140,32);
    x.strokeStyle='rgba(90,70,44,.72)';x.lineWidth=3;x.strokeRect(954+off,py-16,140,32);
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3.4;
    x.beginPath();x.moveTo(966+off,py+8);x.lineTo(1030+off,py-10);x.stroke();
    x.fillStyle='#c9a44a';x.beginPath();x.arc(976+off,py,3.6,0,7);
    x.arc(1072+off,py,3.6,0,7);x.fill()}
  x.strokeStyle='#c9a44a';x.lineCap='round';x.lineWidth=8;
  for(const sx of[948,1100]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1190);x.stroke();
    x.lineWidth=5;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-30);x.lineTo(sx+sway,py+14);x.stroke()}x.lineWidth=8}
  if(on){x.fillStyle='rgba(255,240,200,.75)';
    for(let k=0;k<5;k++){const dy=((T*86+k*43)%104);
      x.beginPath();x.ellipse(1024+Math.sin(k*9+T*3)*42,hero.y+16+dy*.4,5+dy*.04,3,0,0,7);x.fill()}
    label(1024,800,'🌉 پل شیشه‌ای درهٔ آینه‌ای','#fff3cf',19,true)}
 }}}

/* v1200 Glass Canyon main environment: glass bridge and canyon
   kept; glass-farers camp, bridge-keepers ruins, mirror shrine
   and canyon watch hut, dense glass trees, sand rocks, glass
   crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Bridge centre
   and branch-path centres stay open; canyon beside bridge,
   bridge posts and landmarks closed. Detail/particles view only. */
function glassTree1200(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,60*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+8,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#d9b878';x.beginPath();x.ellipse(px,py+2,46*s,14*s,0,0,7);x.fill();
  const sway=Math.sin(T*1.7+seed)*5;
  x.strokeStyle='#6b4a2c';x.lineCap='round';x.lineWidth=17*s;
  x.beginPath();x.moveTo(px,py+8);
  x.quadraticCurveTo(px+12*s,py-80*s,px+sway,py-150*s);x.stroke();
  x.lineWidth=8*s;
  for(const dx of[-52,-26,26,52]){x.beginPath();
    x.moveTo(px+sway*.6,py-118*s);
    x.quadraticCurveTo(px+dx*s,py-150*s,px+dx*1.35*s+sway,py-196*s+Math.abs(dx)*.5*s);x.stroke()}
  for(const dx of[-70,-35,0,35,70]){const tx=px+dx*s+sway,ty=py-(196-Math.abs(dx)*.45)*s;
    const g=x.createLinearGradient(tx,ty-58*s,tx,ty+18*s);
    g.addColorStop(0,'#fff6da');g.addColorStop(.5,'#bfe3e8');g.addColorStop(1,'#5f93a8');
    x.fillStyle=g;x.beginPath();x.moveTo(tx-15*s,ty+20*s);
    x.lineTo(tx,ty-58*s);x.lineTo(tx+15*s,ty+20*s);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.9)';x.beginPath();
    x.moveTo(tx-5*s,ty+10*s);x.lineTo(tx,ty-58*s);x.lineTo(tx+5*s,ty+8*s);
    x.closePath();x.fill()}
  const f=.5+.5*Math.sin(T*2.7+seed);
  x.fillStyle='rgba(255,240,190,'+(.5+.4*f)+')';
  x.beginPath();x.arc(px+sway,py-252*s,5*s,0,7);x.fill();
}}}
function richGlassDetail1200(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1201 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1380],[1024,1260]]);
  ashPathStones(cam,[[1024,800],[1024,620],[1024,440]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1080],[360,1240]]);
  ashPathStones(cam,[[1690,1080],[1690,1240]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,640]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+331,gy/s+337),px=gx+26+h*92,py=gy+28+hash(gy,gx+211)*86;
    if(py>890&&py<1190)continue; /* canyon owns the band */
    if(h<.30){x.fillStyle='rgba(232,207,158,.75)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,246,218,.8)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='rgba(190,230,240,.9)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-30+k*15,py+6);x.lineTo(px-24+k*15,py-10-k%3*5);
        x.lineTo(px-18+k*15,py+6);x.closePath();x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(122,92,52,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(168,127,82,.45)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(191,227,232,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,246,218,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.fillStyle='rgba(255,226,170,.5)';x.beginPath();
      x.ellipse(px,py,58,21,h*3,0,7);x.fill();
      x.strokeStyle='rgba(201,164,74,.75)';x.lineWidth=2.4;
      x.beginPath();x.moveTo(px-38,py+4);
      x.quadraticCurveTo(px,py-12,px+38,py+2);x.stroke()}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:24);k++){ /* glass dust and sun motes, view only */
    const px=vx+((hash(k,347)*cam.viewW+T*(54+k%5*11))%(cam.viewW+160))-80;
    const py=vy+((hash(k,349)*cam.viewH+Math.sin(T*2+k)*22)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,240,200,.55)':'rgba(210,240,248,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
function glassCamp1200(lbl1200){return{y:1690,x:430,f:()=>{
  shadowE(430,1688,244);x.fillStyle='rgba(217,184,120,.55)';
  x.beginPath();x.ellipse(430,1656,246,86,0,0,7);x.fill();
  for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
    shadowE(tx,ty+54,102);x.fillStyle='#8a5a26';x.beginPath();
    x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
    x.closePath();x.fill();x.fillStyle='#6e451c';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
    x.closePath();x.fill();x.fillStyle='#e8cf9e';x.beginPath();
    x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
    x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
    x.fillStyle='#2c1c10';x.beginPath();x.moveTo(tx-33*flip,ty+54);
    x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=6;x.lineCap='round';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx,ty-150);x.stroke();
    const wave=Math.sin(T*4.4+tx)*9;x.fillStyle='#c9a44a';x.beginPath();
    x.moveTo(tx,ty-150);x.quadraticCurveTo(tx+46*flip,ty-142+wave,tx+66*flip,ty-124+wave);
    x.quadraticCurveTo(tx+30*flip,ty-118,tx,ty-114);x.closePath();x.fill()}
  shadowE(430,1674,68);x.fillStyle='#4e3a26';x.beginPath();
  x.ellipse(430,1666,56,23,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*5.2);x.fillStyle='rgba(255,150,60,.95)';
  x.beginPath();x.ellipse(430+Math.sin(T*3)*5,1642,23,40+12*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,232,170,.98)';x.beginPath();
  x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
  x.strokeStyle='#6b4a2c';x.lineWidth=16;x.lineCap='round';x.beginPath();
  x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
  if(dist(hero.x,hero.y,430,1650)<980)
    label(430,1438,lbl1200||'⛺ اردوگاه شیشه‌روان','#fff3cf',20,true);
}}}
function glassRuins1200(lbl1200,cx1200,cy1200){return{y:(cy1200||1650)+40,x:cx1200||1620,f:()=>{x.save();x.translate((cx1200||1620)-1620,(cy1200||1650)-1650);
  shadowE(1620,1688,252);x.fillStyle='rgba(217,184,120,.5)';
  x.beginPath();x.ellipse(1620,1656,254,88,0,0,7);x.fill();
  for(const[px,h]of[[1430,190],[1560,250],[1690,210],[1810,160]]){
    shadowE(px,1680,52);x.fillStyle='#7d5f3c';x.fillRect(px-34,1680-h,68,h);
    x.fillStyle='rgba(255,232,185,.4)';x.fillRect(px-34,1680-h,20,h);
    x.fillStyle='#5d4630';x.fillRect(px-46,1662-h,92,24);
    x.fillStyle='rgba(191,227,232,.85)';x.beginPath();
    x.moveTo(px-16,1662-h);x.lineTo(px,1618-h);x.lineTo(px+16,1662-h);
    x.closePath();x.fill();
    x.strokeStyle='rgba(70,50,30,.6)';x.lineWidth=3.4;
    for(let k=1;k<4;k++){x.beginPath();x.moveTo(px-34,1680-h+k*h/4);
      x.lineTo(px+34,1680-h+k*h/4);x.stroke()}}
  x.fillStyle='#8a6a44';x.fillRect(1430,1418,380,26);
  x.fillStyle='rgba(191,227,232,.75)';x.fillRect(1442,1424,356,8);
  shadowE(1620,1696,58);x.fillStyle='#a87f52';x.beginPath();
  x.ellipse(1620,1690,56,22,0,0,7);x.fill();
  x.fillStyle='#7d5f3c';x.fillRect(1592,1560,56,128);
  x.fillStyle='#e8cf9e';x.beginPath();x.arc(1620,1536,26,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=8;x.lineCap='round';x.beginPath();
  x.moveTo(1644,1580);x.quadraticCurveTo(1706,1510,1688,1448);x.stroke();
  if(dist(hero.x,hero.y,cx1200||1620,cy1200||1650)<980)
    label(1620,1330,lbl1200||'🏛 ویرانهٔ پل‌بانان شیشه‌ای','#fff3cf',20,true);x.restore();
}}}
function glassShrine1200(lbl1200){return{y:510,x:430,f:()=>{
  shadowE(430,508,196);x.fillStyle='rgba(217,184,120,.5)';
  x.beginPath();x.ellipse(430,480,198,72,0,0,7);x.fill();
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,px=430+Math.cos(a)*146,
    py=480+Math.sin(a)*48,h=66+((k*37)%48);
    shadowE(px,py+8,30);x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
    x.moveTo(px-21,py+8);x.lineTo(px-13,py-h);x.lineTo(px+8,py-h-14);
    x.lineTo(px+21,py+8);x.closePath();x.fill();
    x.fillStyle='rgba(191,227,232,.9)';x.beginPath();
    x.moveTo(px-9,py-8);x.lineTo(px+2,py-h+8);x.lineTo(px+11,py-8);
    x.closePath();x.fill()}
  shadowE(430,488,68);x.fillStyle='#7d5f3c';x.beginPath();
  x.ellipse(430,478,72,25,0,0,7);x.fill();
  x.fillStyle='#8a6a44';x.fillRect(386,410,88,58);
  x.fillStyle='#e8cf9e';x.fillRect(374,396,112,20);
  const f=.5+.5*Math.sin(T*2.8);
  const g=x.createRadialGradient(430,356,4,430,356,104);
  g.addColorStop(0,'rgba(255,226,150,'+(.4+.26*f)+')');
  g.addColorStop(1,'rgba(255,205,110,0)');
  x.fillStyle=g;x.beginPath();x.arc(430,356,104,0,7);x.fill();
  x.fillStyle='#fff6da';x.beginPath();x.moveTo(406,396);
  x.lineTo(430,300);x.lineTo(454,396);x.closePath();x.fill();
  x.fillStyle='rgba(95,147,168,.85)';x.beginPath();
  x.moveTo(430,300);x.lineTo(454,396);x.lineTo(430,396);x.closePath();x.fill();
  if(dist(hero.x,hero.y,430,442)<980)
    label(430,250,lbl1200||'✦ زیارتگاه آینه و خورشید','#fff3cf',20,true);
}}}
function glassWatch1200(lbl1200){return{y:590,x:1720,f:()=>{
  shadowE(1720,588,150);x.fillStyle='rgba(217,184,120,.5)';
  x.beginPath();x.ellipse(1720,560,152,52,0,0,7);x.fill();
  for(const dx of[-86,86]){x.fillStyle='#6b4a2c';
    x.fillRect(1720+dx-14,380,28,190);
    x.fillStyle='rgba(255,232,185,.35)';x.fillRect(1720+dx-14,380,10,190)}
  x.strokeStyle='#4c3624';x.lineWidth=12;x.lineCap='round';
  x.beginPath();x.moveTo(1634,540);x.lineTo(1806,420);
  x.moveTo(1806,540);x.lineTo(1634,420);x.stroke();
  x.fillStyle='#8a5a26';x.fillRect(1604,300,232,96);
  x.fillStyle='rgba(255,232,185,.35)';x.fillRect(1604,300,64,96);
  x.fillStyle='#5d3d26';x.beginPath();x.moveTo(1580,306);
  x.lineTo(1720,214);x.lineTo(1860,306);x.closePath();x.fill();
  x.fillStyle='#e8cf9e';x.beginPath();x.moveTo(1640,272);
  x.lineTo(1720,214);x.lineTo(1800,272);
  x.quadraticCurveTo(1720,254,1640,272);x.closePath();x.fill();
  x.fillStyle='#2c1c10';x.fillRect(1688,330,64,66);
  const f=.5+.5*Math.sin(T*3.1);
  x.fillStyle='rgba(255,240,190,'+(.75+.25*f)+')';
  x.beginPath();x.arc(1720,356,13,0,7);x.fill();
  x.strokeStyle='#4c3624';x.lineWidth=7;x.beginPath();
  x.moveTo(1720,214);x.lineTo(1720,160);x.stroke();
  const wave=Math.sin(T*4.6)*9;x.fillStyle='#c9a44a';x.beginPath();
  x.moveTo(1720,160);x.quadraticCurveTo(1770,168+wave,1792,186+wave);
  x.quadraticCurveTo(1752,192,1720,196);x.closePath();x.fill();
  if(dist(hero.x,hero.y,1720,480)<980)
    label(1720,120,lbl1200||'🛖 کلبهٔ دیده‌بانی دره','#fff3cf',20,true);
}}}
const TREES1200=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const ROCKS1200=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,760,.55],[1630,760,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1200=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,800],[1170,800],[700,1380],[1350,1380],
 [360,700],[1690,700]];
const CRYSTALS1200=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,820,.8],[1410,820,.8]];
const CRATE51=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const PALM51=[[330,520,1],[1710,500,.95],[380,1590,1.05],[1660,1610,1]];
const ROCK51=[[620,650,1],[1430,660,.95],[560,1470,.9],[1500,1490,1]];
const SHARD51=[[760,760,.9],[1300,760,.9]];
AREAS.z5_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* canyon beside bridge */
  for(const px2 of[918,1130])for(const py2 of[902,1178])
    if(dist(px,py,px2,py2)<30)return true; /* bridge posts */
  for(const t of TREES1200)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1200)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const c of CRYSTALS1200)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const l of LANTERNS1200)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE51)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#b9905e','rgba(232,207,158,.6)','rgba(190,150,96,.62)',
    (px,py)=>py>890&&py<1190);
  glassCanyon(cam);richGlassDetail1200(cam);heatHaze(cam,51);
  ents.push(glassBridge(),
    signPost(900,1310,'دشت شن‌های آینه‌ای — از پل شیشه‌ای رد شو'),
    signPost(1270,650,'درهٔ شیشه‌ای ↘'),
    signPost(760,1760,'اردوگاه شیشه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پل‌بانان →'),
    signPost(360,620,'زیارتگاه آینه و خورشید ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی دره ↑'));
  TREES1200.forEach((t,k)=>ents.push(glassTree1200(t[0],t[1],t[2],k*1.37+211)));
  ROCKS1200.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+223)));
  CRYSTALS1200.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.5+4)));
  LANTERNS1200.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+61)));
  CRATE51.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(glassCamp1200(),glassRuins1200(),
    glassShrine1200(),glassWatch1200());
 }};
/* v1201 Mirror Maze main environment: three mirror walls with
   alternating east/west/east gaps and the mirror kiln kept;
   mirror-farers camp, mirror-makers ruins, broken-mirror shrine
   and maze watch hut, dense glass trees, sand rocks, glass
   crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Gap centres
   and branch-path centres stay open; mirror walls, kiln and
   landmarks closed. Detail/particles view only for FPS. */
function richMirrorDetail1201(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1201 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1200,1480],[1420,1420],[1620,1325]]);
  ashPathStones(cam,[[1620,1180],[1350,1180],[1024,1180],[760,1180],[560,1120],[420,1045]]);
  ashPathStones(cam,[[420,940],[700,900],[1024,900],[1350,900],[1620,765]]);
  ashPathStones(cam,[[1620,620],[1350,520],[1024,440]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[760,1240],[680,1200]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,660]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+359,gy/s+367),px=gx+26+h*92,py=gy+28+hash(gy,gx+239)*86;
    if(MAZE52.some(w=>px>w[0]-30&&px<w[2]+30&&py>w[1]-24&&py<w[3]+24))continue;
    if(h<.30){x.fillStyle='rgba(232,207,158,.75)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,246,218,.8)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='rgba(190,230,240,.9)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-30+k*15,py+6);x.lineTo(px-24+k*15,py-10-k%3*5);
        x.lineTo(px-18+k*15,py+6);x.closePath();x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(122,92,52,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(168,127,82,.45)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(191,227,232,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,246,218,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.fillStyle='rgba(255,226,170,.5)';x.beginPath();
      x.ellipse(px,py,58,21,h*3,0,7);x.fill();
      x.strokeStyle='rgba(201,164,74,.75)';x.lineWidth=2.4;
      x.beginPath();x.moveTo(px-38,py+4);
      x.quadraticCurveTo(px,py-12,px+38,py+2);x.stroke()}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:24);k++){ /* mirror dust and kiln sparks, view only */
    const px=vx+((hash(k,373)*cam.viewW+T*(48+k%5*10))%(cam.viewW+160))-80;
    const py=vy+((hash(k,379)*cam.viewH+Math.sin(T*2+k)*22)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,240,200,.55)':'rgba(255,190,110,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const MAZE52=[[220,1290,1400,1360],[648,1010,1828,1080],[220,730,1400,800]];
function mirrorWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=118){
    const pw=Math.min(112,w[2]-px);
    x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px+pw/2,w[3]+8,pw/2+8,18,0,0,7);x.fill();
    x.fillStyle='#5d4630';x.fillRect(px,w[1]-118,pw,w[3]-w[1]+118);
    const mg=x.createLinearGradient(px,w[1]-118,px+pw,w[3]);
    mg.addColorStop(0,'#eaf8fc');mg.addColorStop(.45,'#9fd0e2');
    mg.addColorStop(.62,'#f4fcfe');mg.addColorStop(1,'#6fa8c2');
    x.fillStyle=mg;x.fillRect(px+7,w[1]-110,pw-14,w[3]-w[1]+102);
    x.strokeStyle='rgba(255,255,255,.92)';x.lineCap='round';x.lineWidth=6;
    x.beginPath();x.moveTo(px+18,w[3]-26);
    x.lineTo(px+pw-26,w[1]-88+Math.sin(T*2.4+px*.03)*8);x.stroke();
    x.strokeStyle='rgba(90,70,44,.55)';x.lineWidth=3;
    x.beginPath();x.moveTo(px+pw*.3,w[1]-70);x.lineTo(px+pw*.52,w[3]-58);
    x.lineTo(px+pw*.4,w[3]-18);x.stroke();
    x.fillStyle='#c9a44a';x.fillRect(px-3,w[1]-130,pw+6,15);
    x.beginPath();x.moveTo(px+pw/2-12,w[1]-130);x.lineTo(px+pw/2,w[1]-160);
    x.lineTo(px+pw/2+12,w[1]-130);x.closePath();x.fill();
    const f=.5+.5*Math.sin(T*3+px*.05);
    x.fillStyle='rgba(255,246,214,'+(.45+.4*f)+')';
    x.beginPath();x.arc(px+pw/2,w[1]-146,5.5,0,7);x.fill()}
}}}
function mirrorKiln(px,py){return{y:py,x:px,f:()=>{
  shadowE(px,py+18,150);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+10,152,40,0,0,7);x.fill();
  x.fillStyle='#d9b878';x.beginPath();x.ellipse(px,py+2,132,30,0,0,7);x.fill();
  x.fillStyle='#7d5f3c';x.beginPath();
  x.moveTo(px-118,py+10);x.quadraticCurveTo(px-126,py-128,px-58,py-176);
  x.lineTo(px+58,py-176);x.quadraticCurveTo(px+126,py-128,px+118,py+10);
  x.closePath();x.fill();
  x.fillStyle='rgba(255,232,185,.34)';x.beginPath();
  x.moveTo(px-58,py-176);x.lineTo(px-6,py-176);
  x.quadraticCurveTo(px-30,py-80,px-44,py+10);x.lineTo(px-88,py+10);
  x.quadraticCurveTo(px-96,py-110,px-58,py-176);x.closePath();x.fill();
  x.strokeStyle='rgba(70,50,30,.6)';x.lineWidth=4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-112+k*10,py-(36+k*36));
    x.quadraticCurveTo(px,py-(52+k*36),px+112-k*10,py-(36+k*36));x.stroke()}
  x.fillStyle='#4e3a26';x.fillRect(px-24,py-252,48,82);
  x.fillStyle='#5d4630';x.fillRect(px-34,py-264,68,16);
  for(let k=0;k<4;k++){const rise=((T*42+k*37)%120);
    x.fillStyle='rgba(240,232,218,'+(.5-rise/260)+')';
    x.beginPath();x.ellipse(px+Math.sin(T*1.8+k*2)*18,py-278-rise,20+rise*.24,13+rise*.15,0,0,7);x.fill()}
  const f=.5+.5*Math.sin(T*3.4);
  const g=x.createRadialGradient(px,py-52,4,px,py-52,92);
  g.addColorStop(0,'rgba(255,196,100,'+(.6+.3*f)+')');g.addColorStop(1,'rgba(255,140,50,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-52,92,0,7);x.fill();
  x.fillStyle='#2c1c10';x.beginPath();
  x.moveTo(px-46,py+8);x.lineTo(px-46,py-58);
  x.quadraticCurveTo(px,py-104,px+46,py-58);x.lineTo(px+46,py+8);x.closePath();x.fill();
  x.fillStyle='rgba(255,'+(150+Math.floor(60*f))+',60,.96)';
  x.beginPath();x.ellipse(px,py-34,26,34+8*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,238,190,.97)';
  x.beginPath();x.ellipse(px,py-26,12,20+5*f,0,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-330,'🔥 کورهٔ آینه‌کاران','#fff3cf',19,true);
}}}
const TREES1201=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1880,620,.8],
 [260,900,.65],[1790,900,.65],[240,1180,.7],[1808,1180,.7],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [700,1760,.6],[1350,1760,.6],[300,1420,.65],[760,620,.6],
 [1290,620,.6]];
const ROCKS1201=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,860,.55],[1630,860,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1201=[[900,1700],[1150,1700],[1350,1560],[1620,1460],
 [1500,1180],[1200,1180],[900,1180],[650,1120],[360,940],
 [700,900],[1024,900],[1350,900]];
const CRYSTALS1201=[[520,1400,.95],[760,1500,.9],[300,900,.85],
 [1750,900,.85],[520,620,.85],[1528,620,.85],[760,860,.8],[1290,860,.8]];
const CRATE52=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
AREAS.z5_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  for(const w of MAZE52)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  if(dist(px,py,1560,1520)<128)return true; /* kiln */
  for(const t of TREES1201)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1201)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const c of CRYSTALS1201)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const l of LANTERNS1201)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE52)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-430)/238)**2+((py-1160)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#b28a58','rgba(226,200,150,.6)','rgba(182,142,90,.62)',null);
  richMirrorDetail1201(cam);heatHaze(cam,52);
  MAZE52.forEach(w=>ents.push(mirrorWall(w)));
  ents.push(mirrorKiln(1560,1520),
    signPost(900,1460,'ویرانه آینه‌کاران — از شکاف دیوارهای آینه‌ای رد شو'),
    signPost(1620,1420,'شکاف شرقی ↑'),
    signPost(560,1120,'شکاف غربی ←'),
    signPost(1500,860,'شکاف شرقی →'),
    signPost(760,1760,'اردوگاه آینه‌پیمایان ←'),
    signPost(680,1200,'ویرانهٔ آینه‌کاران ←'),
    signPost(360,620,'زیارتگاه آینهٔ شکسته ↑'),
    signPost(1690,660,'کلبهٔ دیده‌بانی هزارتو ↑'));
  TREES1201.forEach((t,k)=>ents.push(glassTree1200(t[0],t[1],t[2],k*1.37+241)));
  ROCKS1201.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+251)));
  CRYSTALS1201.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.5+11)));
  LANTERNS1201.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+71)));
  CRATE52.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(glassCamp1200('⛺ اردوگاه آینه‌پیمایان'),
    glassRuins1200('🏛 ویرانهٔ آینه‌کاران',430,1160),
    glassShrine1200('✦ زیارتگاه آینهٔ شکسته'),
    glassWatch1200('🛖 کلبهٔ دیده‌بانی هزارتو'));
 }};
const GLASSSTEPS=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function moltenOasis(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1320||vy+cam.viewH<600)return;
  const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#8a4a1e');g.addColorStop(.5,'#5c2c12');g.addColorStop(1,'#8a4a1e');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,664);
  for(let px=vx;px<=vx+cam.viewW;px+=88)x.lineTo(px,664+Math.sin(px*.004)*22);
  for(let px=vx+cam.viewW;px>=vx;px-=88)x.lineTo(px,1236+Math.sin(px*.004+2)*22);
  x.closePath();x.fill();
  /* molten glass currents + cooled crust plates */
  x.strokeStyle='rgba(255,196,100,.72)';x.lineCap='round';
  for(let k=0;k<24;k++){const px=vx+((hash(k,37)*1500+T*96)%(cam.viewW+220))-110;
    const py=700+hash(k,19)*500;x.lineWidth=5;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+40,py-10+Math.sin(T*3+k)*5,px+84,py);x.stroke();
    x.fillStyle='rgba(255,238,190,.9)';x.beginPath();x.arc(px+84,py,4.4,0,7);x.fill()}
  for(let gx=200;gx<1900;gx+=220)for(let gy=716;gy<1210;gy+=146){
    if(GLASSSTEPS.some(p=>dist(gx,gy,p[0],p[1])<170))continue;
    const h=hash(gx,gy);if(h<.34)continue;
    x.fillStyle=h<.7?'rgba(70,44,30,.94)':'rgba(96,58,36,.94)';
    x.beginPath();
    for(let k=0;k<7;k++){const ang=k/7*Math.PI*2,rr=(50+h*42)*(0.72+hash(gx+k,gy)*.5);
      const ox=gx+Math.cos(ang)*rr,oy=gy+Math.sin(ang)*rr*.46;
      if(k===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,170,80,.72)';x.lineWidth=3;x.stroke()}
  /* oasis spring pools at both banks, reeds swaying */
  for(const ox of[430,1618])for(const oy of[1330,566]){
    shadowE(ox,oy+22,150);
    x.fillStyle='#8a6a44';x.beginPath();x.ellipse(ox,oy+8,154,42,0,0,7);x.fill();
    const og=x.createRadialGradient(ox,oy,8,ox,oy,140);
    og.addColorStop(0,'#bfeef8');og.addColorStop(.65,'#3f9db8');og.addColorStop(1,'#1d6f8c');
    x.fillStyle=og;x.beginPath();x.ellipse(ox,oy,138,38,0,0,7);x.fill();
    x.strokeStyle='rgba(240,252,255,.8)';x.lineWidth=4;
    for(let k=0;k<3;k++){const ph=(T*.42+k*.33)%1;
      x.beginPath();x.ellipse(ox,oy,24+ph*104,7+ph*28,0,0,7);x.stroke()}
    x.strokeStyle='#4c8a58';x.lineCap='round';
    for(let k=0;k<9;k++){const rx=ox-118+k*29,sway=Math.sin(T*2.2+k*1.7)*7;
      x.lineWidth=6;x.beginPath();x.moveTo(rx,oy+18);
      x.quadraticCurveTo(rx+sway*.5,oy-34,rx+sway,oy-72-hash(k,ox)*26);x.stroke();
      x.fillStyle='#7a5a38';x.beginPath();
      x.ellipse(rx+sway,oy-78-hash(k,ox)*26,6,13,.2,0,7);x.fill()}}}
function glassSteps(){const on=GLASSSTEPS.some(p=>dist(hero.x,hero.y,p[0],p[1])<72);
  return{y:1246,x:960,f:()=>{
  GLASSSTEPS.forEach((p,k)=>{const bob=Math.sin(T*1.8+k*1.4)*3;
    shadowE(p[0],p[1]+24,74);
    x.strokeStyle='rgba(255,196,100,.78)';x.lineWidth=4.4;
    x.beginPath();x.ellipse(p[0],p[1]+16,80+Math.sin(T*2.5+k)**2*13,26,0,0,7);x.stroke();
    const dg=x.createRadialGradient(p[0]-14,p[1]-14+bob,6,p[0],p[1]+bob,78);
    dg.addColorStop(0,'#f2fcfe');dg.addColorStop(.55,'#a8d8e8');dg.addColorStop(1,'#5f93a8');
    x.fillStyle=dg;x.beginPath();
    for(let j=0;j<8;j++){const ang=j/8*Math.PI*2;
      const rr=74*(0.82+hash(k,j)*.3);
      const ox=p[0]+Math.cos(ang)*rr,oy=p[1]+bob+Math.sin(ang)*rr*.48;
      if(j===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3.6;
    for(let j=0;j<6;j++){x.beginPath();x.moveTo(p[0],p[1]+bob);
      x.lineTo(p[0]+Math.cos(j*1.05)*60,p[1]+bob+Math.sin(j*1.05)*28);x.stroke()}
    x.fillStyle='rgba(255,246,214,.95)';
    for(let j=0;j<4;j++){x.beginPath();
      x.moveTo(p[0]-30+j*20,p[1]+4+bob);x.lineTo(p[0]-22+j*20,p[1]-22+bob);
      x.lineTo(p[0]-14+j*20,p[1]+4+bob);x.closePath();x.fill()}});
  if(on)label(960,598,'🪞 سنگ‌های شیشه‌ای گودال ذوب','#fff3cf',19,true);
 }}}
/* v1202 Molten Oasis main environment: molten-glass lake,
   floating glass stones, oasis springs and sun pillars kept;
   oasis-farers camp, melt-workers ruins, molten-sun shrine and
   oasis watch hut, dense glass trees, sand rocks, glass
   crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Stone centres
   and branch-path centres stay open; molten lake beside stones,
   springs, pillars and landmarks closed. Detail/particles
   view only for FPS. */
function richOasisDetail1202(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1202 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1400],[1024,1280]]);
  ashPathStones(cam,[[1024,620],[1024,500],[1024,420]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,640]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+401,gy/s+409),px=gx+26+h*92,py=gy+28+hash(gy,gx+263)*86;
    if(py>640&&py<1260)continue; /* molten lake owns the band */
    if(h<.30){x.fillStyle='rgba(232,207,158,.75)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,246,218,.8)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='rgba(190,230,240,.9)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-30+k*15,py+6);x.lineTo(px-24+k*15,py-10-k%3*5);
        x.lineTo(px-18+k*15,py+6);x.closePath();x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(76,138,88,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(168,127,82,.45)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,196,100,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,246,218,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.fillStyle='rgba(255,226,170,.5)';x.beginPath();
      x.ellipse(px,py,58,21,h*3,0,7);x.fill();
      x.strokeStyle='rgba(201,164,74,.75)';x.lineWidth=2.4;
      x.beginPath();x.moveTo(px-38,py+4);
      x.quadraticCurveTo(px,py-12,px+38,py+2);x.stroke()}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:24);k++){ /* molten sparks and glass dust, view only */
    const px=vx+((hash(k,419)*cam.viewW+T*(48+k%5*10))%(cam.viewW+160))-80;
    const py=vy+((hash(k,421)*cam.viewH+Math.sin(T*2+k)*22)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,196,100,.8)':'rgba(210,240,248,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1202=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[1880,620,.8],
 [220,1420,.8],[1830,1420,.8],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6],
 [300,1760,.65],[1760,1760,.65],[760,620,.6],[1290,620,.6],
 [620,1420,.6],[1430,1420,.6]];
const ROCKS1202=[[300,1360,.6],[1740,1360,.6],[900,1840,.55],
 [1160,1840,.55],[760,360,.55],[1290,360,.55],[420,620,.55],
 [1630,620,.6],[640,1760,.5],[1410,1760,.5],[220,1760,.6],
 [1830,1760,.6],[560,1420,.5],[1490,1420,.5]];
const LANTERNS1202=[[900,1700],[1150,1700],[900,1400],[1150,1400],
 [880,1300],[1170,1300],[880,620],[1170,620],[700,1560],
 [1350,1560],[360,700],[1560,660]];
const CRYSTALS1202=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,600,.85],[760,1500,.8],[1290,1500,.8],[520,620,.8],
 [1528,620,.8]];
const CRATE53=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const PALM53=[[300,1420,1],[1748,1420,.95],[300,470,1.05],[1748,470,1]];
const OBEL53=[[620,1480,.92],[1428,1480,.92],[620,560,.92],[1428,560,.92]];
AREAS.z5_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>656&&py<1244){
    if(!GLASSSTEPS.some(p=>dist(px,py,p[0],p[1])<68))return true;
  }
  for(const ox of[430,1618])for(const oy of[1330,566])
    if(((px-ox)/132)**2+((py-oy)/36)**2<1)return true; /* oasis springs */
  for(const t of PALM53)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const o of OBEL53)if(dist(px,py,o[0],o[1])<44*o[2])return true;
  for(const t of TREES1202)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1202)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const c of CRYSTALS1202)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const l of LANTERNS1202)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE53)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#b9905e','rgba(232,207,158,.6)','rgba(190,150,96,.62)',
    (px,py)=>py>640&&py<1260);
  moltenOasis(cam);richOasisDetail1202(cam);heatHaze(cam,53);
  ents.push(glassSteps(),
    signPost(900,1340,'گودال ذوب خورشید — از سنگ‌های شیشه‌ای بپر'),
    signPost(1240,560,'چشمهٔ واحه ↑'),
    signPost(760,1760,'اردوگاه واحه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ ذوب‌کاران →'),
    signPost(360,620,'زیارتگاه خورشید مذاب ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی واحه ↑'));
  TREES1202.forEach((t,k)=>ents.push(glassTree1200(t[0],t[1],t[2],k*1.37+271)));
  ROCKS1202.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+281)));
  CRYSTALS1202.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.5+17)));
  LANTERNS1202.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+83)));
  CRATE53.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  PALM53.forEach((t,k)=>ents.push(desertPalm(t[0],t[1],t[2],k*2.7+9)));
  OBEL53.forEach((o,k)=>ents.push(sunObelisk(o[0],o[1],o[2],k*2.5+4)));
  ents.push(glassCamp1200('⛺ اردوگاه واحه‌روان'),
    glassRuins1200('🏛 ویرانهٔ ذوب‌کاران'),
    glassShrine1200('✦ زیارتگاه خورشید مذاب'),
    glassWatch1200('🛖 کلبهٔ دیده‌بانی واحه'));
 }};
const DUNE54=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onDune54(px,py){for(let k=0;k<DUNE54.length-1;k++)
  if(distSeg(px,py,DUNE54[k],DUNE54[k+1])<72)return true;return false}
function mirageDune(){const on=onDune54(hero.x,hero.y)&&hero.y<1050;
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,566);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#a87f52'],
               [574,788,1474,788,1374,612,674,612,'#bc925c'],
               [674,632,1374,632,1282,478,766,478,'#cfa96e']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,240,200,.42)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-44,t[5]+38);
    x.lineTo(t[6]+44,t[7]+38);x.closePath();x.fill();
    x.strokeStyle='rgba(140,104,62,.55)';x.lineCap='round';x.lineWidth=4.4;
    for(let k=0;k<6;k++){const yy=t[7]+58+k*36;
      if(yy>t[1]-24)break;
      x.beginPath();x.moveTo(t[6]+54,yy);
      x.quadraticCurveTo(1024,yy-26+Math.sin(T*1.6+k)*5,t[4]-54,yy);x.stroke()}}
  x.fillStyle='#e8cf9e';x.beginPath();x.ellipse(1024,488,272,57,0,0,7);x.fill();
  /* switchback climb carved beside handhold glass rocks */
  x.strokeStyle='#97744c';x.lineCap='round';x.lineWidth=68;x.beginPath();
  x.moveTo(DUNE54[0][0],DUNE54[0][1]);
  for(const p of DUNE54.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(255,240,200,.88)';x.lineWidth=42;x.beginPath();
  x.moveTo(DUNE54[0][0],DUNE54[0][1]);
  for(const p of DUNE54.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(120,90,54,.55)';x.lineWidth=5;x.setLineDash([18,22]);
  x.beginPath();x.moveTo(DUNE54[0][0],DUNE54[0][1]);
  for(const p of DUNE54.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=DUNE54[seg][0]+(DUNE54[seg+1][0]-DUNE54[seg][0])*u+(k%2?72:-72);
    const py=DUNE54[seg][1]+(DUNE54[seg+1][1]-DUNE54[seg][1])*u;
    shadowE(px,py+14,38);x.fillStyle='#a87f52';x.beginPath();
    x.moveTo(px-34,py+14);x.lineTo(px-14,py-38);x.lineTo(px+20,py-46);
    x.lineTo(px+38,py+14);x.closePath();x.fill();
    x.fillStyle='#e8cf9e';x.beginPath();x.ellipse(px+2,py-36,24,9,0,0,7);x.fill();
    x.fillStyle='rgba(190,230,240,.85)';x.beginPath();
    x.moveTo(px-8,py-30);x.lineTo(px+2,py-58);x.lineTo(px+12,py-30);
    x.closePath();x.fill();
    x.strokeStyle='#a8895c';x.lineWidth=8;x.lineCap='round';x.beginPath();
    x.moveTo(px,py-24);x.lineTo(px+(k%2?-42:42),py-10);x.stroke()}
  /* inverted mirage palms shimmering above the crest */
  for(const mx of[760,1288]){const sh=Math.sin(T*2.6+mx)*7;
    x.save();x.translate(mx,392+sh);x.scale(1,-1);x.globalAlpha=.34;
    x.strokeStyle='#57995e';x.lineCap='round';x.lineWidth=9;
    x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(28,66,46,124);x.stroke();
    x.lineWidth=8;
    for(let k=0;k<7;k++){const ang=-.3-k*.42;
      x.beginPath();x.moveTo(46,124);
      x.quadraticCurveTo(46+Math.cos(ang)*70,124+Math.sin(ang)*52+26,
        46+Math.cos(ang)*112,124+Math.sin(ang)*74-24);x.stroke()}
    x.restore();x.globalAlpha=1;
    x.strokeStyle='rgba(190,235,248,.7)';x.lineWidth=4;
    x.beginPath();x.ellipse(mx+22,398+sh,86,17,0,0,7);x.stroke()}
  x.strokeStyle='#3a2818';x.lineWidth=9;x.beginPath();
  x.moveTo(1164,488);x.lineTo(1164,356);x.stroke();
  const wav=Math.sin(T*4.4)*8;x.fillStyle='#c0392b';x.beginPath();
  x.moveTo(1164,358);x.quadraticCurveTo(1224,346+wav,1266,366+wav);
  x.lineTo(1164,394);x.closePath();x.fill();
  if(on){x.fillStyle='rgba(245,226,180,.85)';
    for(let k=0;k<7;k++){const dy=((T*88+k*37)%96);
      x.beginPath();x.ellipse(hero.x+Math.sin(k*8+T*4)*30,hero.y+22+dy*.36,7,3.8,0,0,7);x.fill()}
    label(1024,330,'🧗 بالا رفتن از تپهٔ سراب کنار سنگ‌های شیشه‌ای','#fff3cf',19,true)}
 }}}
/* v1203 Mirage Dune main environment: switchback climb beside
   handhold glass rocks, inverted mirage palms and summit flag
   kept; mirage-farers camp, dune-keepers ruins, inverted-mirage
   shrine and dune watch hut, dense glass trees, sand rocks,
   glass crystals and lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Climb centre,
   summit and branch-path centres stay open; dune body beside
   climb and landmarks closed. Detail/particles view only. */
function richMirageDetail1203(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1203 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1400],[1024,1200],[1024,1080]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1420],[360,1240],[360,1080],[360,900],[360,760],[360,620]]);
  ashPathStones(cam,[[1690,1420],[1690,1240],[1690,1080],[1690,900],[1690,760],[1690,640]]);
  ashPathStones(cam,[[760,360],[900,360],[1024,360],[1150,360],[1290,360]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+503,gy/s+509),px=gx+26+h*92,py=gy+28+hash(gy,gx+307)*86;
    if(px>430&&px<1620&&py>430&&py<1070)continue; /* dune body owns the centre */
    if(h<.30){x.fillStyle='rgba(232,207,158,.75)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,246,218,.8)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='rgba(190,230,240,.9)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-30+k*15,py+6);x.lineTo(px-24+k*15,py-10-k%3*5);
        x.lineTo(px-18+k*15,py+6);x.closePath();x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(122,92,52,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(168,127,82,.45)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(191,227,232,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,246,218,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.strokeStyle='rgba(190,235,248,.72)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:24);k++){ /* mirage shimmer and glass dust, view only */
    const px=vx+((hash(k,521)*cam.viewW+T*(52+k%5*10))%(cam.viewW+160))-80;
    const py=vy+((hash(k,523)*cam.viewH+Math.sin(T*2.4+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,240,200,.55)':'rgba(190,235,248,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1203=[[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[240,760,.8],[1830,760,.8],[240,1080,.75],
 [1830,1080,.75],[220,1420,.8],[1830,1420,.8],[220,1500,.85],
 [1880,1500,.85],[360,1840,.8],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[700,1760,.6],
 [1350,1760,.6],[300,1760,.65],[1760,1760,.65],[240,900,.65],
 [1830,900,.65],[620,1420,.6],[1430,1420,.6]];
const ROCKS1203=[[300,820,.6],[1740,820,.6],[300,1260,.6],
 [1740,1260,.6],[900,1840,.55],[1160,1840,.55],[700,300,.55],
 [1350,300,.55],[640,1760,.5],[1410,1760,.5],[220,1760,.6],
 [1830,1760,.6],[560,1420,.5],[1490,1420,.5]];
const LANTERNS1203=[[900,1700],[1150,1700],[900,1400],[1150,1400],
 [900,1160],[1150,1160],[360,760],[1690,760],[360,1080],
 [1690,1080],[760,420],[1290,420]];
const CRYSTALS1203=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,700,.85],[760,1500,.8],[1290,1500,.8],[520,360,.8],
 [1528,360,.8]];
const CRATE54=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const PALM54=[[320,590,1],[1720,610,.95],[400,1660,1],[1640,1660,.95]];
const ROCK54=[[540,1250,1],[1510,1250,.95],[620,1560,.85]];
AREAS.z5_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298;
    if(!onDune54(px,py)&&!top)return true;
  }
  for(const t of PALM54)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCK54)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const t of TREES1203)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1203)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const c of CRYSTALS1203)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const l of LANTERNS1203)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE54)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#bc925c','rgba(238,214,168,.6)','rgba(198,158,102,.62)',
    (px,py)=>px>430&&px<1620&&py>440&&py<1060);
  richMirageDetail1203(cam);heatHaze(cam,54);
  ents.push(mirageDune(),
    signPost(900,1150,'تپه‌های سراب وارونه — کنار سنگ‌ها بالا برو'),
    signPost(1460,1580,'سراب وارونه ↗'),
    signPost(760,1760,'اردوگاه سراب‌روان ←'),
    signPost(1240,1760,'ویرانهٔ تپه‌بانان →'),
    signPost(360,620,'زیارتگاه سراب وارونه ↑'),
    signPost(1690,640,'کلبهٔ دیده‌بانی تپه ↑'));
  TREES1203.forEach((t,k)=>ents.push(glassTree1200(t[0],t[1],t[2],k*1.37+337)));
  ROCKS1203.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+347)));
  CRYSTALS1203.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.5+23)));
  LANTERNS1203.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+101)));
  CRATE54.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  PALM54.forEach((t,k)=>ents.push(desertPalm(t[0],t[1],t[2],k*2.9+13)));
  ROCK54.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+17)));
  ents.push(glassCamp1200('⛺ اردوگاه سراب‌روان'),
    glassRuins1200('🏛 ویرانهٔ تپه‌بانان'),
    glassShrine1200('✦ زیارتگاه سراب وارونه'),
    glassWatch1200('🛖 کلبهٔ دیده‌بانی تپه'));
 }};
const WALL55=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function mirrorArenaWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=66+hash(px,w[1])*92;
    x.fillStyle=hash(px,9)<.5?'#a87f52':'#bc925c';x.fillRect(px,w[3]-h,72,h);
    const mg=x.createLinearGradient(px,w[3]-h,px+72,w[3]);
    mg.addColorStop(0,'rgba(234,248,252,.9)');mg.addColorStop(.55,'rgba(159,208,226,.9)');
    mg.addColorStop(1,'rgba(111,168,194,.9)');
    x.fillStyle=mg;x.fillRect(px+8,w[3]-h+12,56,h-24);
    x.strokeStyle='rgba(255,255,255,.9)';x.lineCap='round';x.lineWidth=5;
    x.beginPath();x.moveTo(px+16,w[3]-18);x.lineTo(px+56,w[3]-h+22);x.stroke();
    x.fillStyle='#e8cf9e';x.fillRect(px-2,w[3]-h-8,76,14);
    x.strokeStyle='rgba(90,70,44,.6)';x.lineWidth=3;
    x.beginPath();x.moveTo(px+22,w[3]-h+30);x.lineTo(px+42,w[3]-44);
    x.lineTo(px+30,w[3]-14);x.stroke()}}}}
function mirrorPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,60*s);
  x.fillStyle='#8a6a44';x.beginPath();x.ellipse(px,py+7,64*s,22*s,0,0,7);x.fill();
  x.fillStyle='#d9b878';x.beginPath();x.ellipse(px,py+1,52*s,16*s,0,0,7);x.fill();
  const mg=x.createLinearGradient(px-34*s,py-176*s,px+34*s,py);
  mg.addColorStop(0,'#eaf8fc');mg.addColorStop(.5,'#9fd0e2');mg.addColorStop(1,'#6fa8c2');
  x.fillStyle=mg;x.fillRect(px-34*s,py-176*s,68*s,182*s);
  x.strokeStyle='rgba(255,255,255,.92)';x.lineCap='round';x.lineWidth=7*s;
  x.beginPath();x.moveTo(px-22*s,py-14*s);x.lineTo(px+24*s,py-164*s);x.stroke();
  x.strokeStyle='rgba(90,70,44,.55)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-34*s,py-(140-k*36)*s);
    x.lineTo(px+34*s,py-(140-k*36)*s);x.stroke()}
  x.fillStyle='#7d5f3c';x.fillRect(px-47*s,py-198*s,94*s,28*s);
  x.fillRect(px-47*s,py-18*s,94*s,24*s);
  x.fillStyle='#e8cf9e';x.fillRect(px-47*s,py-206*s,94*s,11*s);
  const f=.5+.5*Math.sin(T*2.8+seed);
  const g=x.createRadialGradient(px,py-224*s,3,px,py-224*s,54*s);
  g.addColorStop(0,'rgba(255,226,150,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(255,205,110,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-224*s,54*s,0,7);x.fill();
  x.fillStyle='#fff0bc';x.beginPath();x.moveTo(px-13*s,py-204*s);
  x.lineTo(px,py-248*s);x.lineTo(px+13*s,py-204*s);x.closePath();x.fill();
}}}
function mirrorArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,342);
  x.fillStyle='#7d5f3c';x.beginPath();x.ellipse(1024,574,344,126,0,0,7);x.fill();
  const g=x.createRadialGradient(1024,574,20,1024,574,330);
  g.addColorStop(0,'#fff6da');g.addColorStop(.55,'#c9a869');g.addColorStop(1,'#8a5a26');
  x.fillStyle=g;x.beginPath();x.ellipse(1024,574,322,114,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,302,104,0,0,7);x.stroke();
  /* cracked mirror floor, glints crawling */
  x.strokeStyle='rgba(255,252,240,.82)';x.lineCap='round';
  for(let arm=0;arm<6;arm++){x.lineWidth=4.4;
    x.beginPath();x.moveTo(1024,574);
    for(let k=1;k<=5;k++){const ang=arm*1.05+Math.sin(k*2.4+arm)*.16;
      x.lineTo(1024+Math.cos(ang)*k*56,574+Math.sin(ang)*k*19)}
    x.stroke()}
  x.strokeStyle='rgba(255,226,150,.7)';x.lineWidth=4.4;
  for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,42+ph*248,15+ph*82,0,0,7);x.stroke()}
  /* burnt mirror wings behind the dragon throne */
  for(const side of[-1,1]){
    const wg=x.createLinearGradient(1024+side*60,300,1024+side*210,540);
    wg.addColorStop(0,'rgba(234,248,252,.95)');wg.addColorStop(1,'rgba(111,168,194,.92)');
    x.fillStyle=wg;x.beginPath();
    x.moveTo(1024+side*56,536);
    x.quadraticCurveTo(1024+side*196,430,1024+side*176,288);
    x.quadraticCurveTo(1024+side*104,368,1024+side*66,300);
    x.quadraticCurveTo(1024+side*44,430,1024+side*56,536);
    x.closePath();x.fill();
    x.strokeStyle='rgba(70,50,30,.72)';x.lineWidth=6;x.stroke();
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=5;
    x.beginPath();x.moveTo(1024+side*76,510);
    x.quadraticCurveTo(1024+side*168,420,1024+side*156,318);x.stroke();
    x.fillStyle='rgba(60,40,26,.55)';
    x.beginPath();x.ellipse(1024+side*150,330,30,17,side*.5,0,7);x.fill()}
  x.fillStyle='#4e3a26';x.fillRect(956,460,136,84);
  x.fillStyle='#7d5f3c';x.fillRect(956,460,136,18);
  x.fillStyle='#e8cf9e';x.fillRect(950,450,148,13);
  const f=.5+.5*Math.sin(T*3.2);
  const hg=x.createRadialGradient(1024,498,3,1024,498,58);
  hg.addColorStop(0,'rgba(255,226,150,'+(.6+.3*f)+')');hg.addColorStop(1,'rgba(255,180,80,0)');
  x.fillStyle=hg;x.beginPath();x.arc(1024,498,58,0,7);x.fill();
  x.fillStyle='#fff0bc';x.beginPath();
  x.moveTo(1006,518);x.lineTo(1024,472);x.lineTo(1042,518);x.closePath();x.fill();
  x.strokeStyle='rgba(255,246,214,.9)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,36+Math.sin(T*3.2)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,240,'👑 قلب آینه سوخته — اژدهای آینه سوخته','#fff3cf',20,true);
}}}
/* v1204 Burnt Mirror boss arena main environment: cracked
   mirror floor, burnt mirror wings, dragon throne, mirror
   walls and pillars kept; mirror-farers camp, dragon-keepers
   ruins, burnt-mirror shrine and heart watch hut, dense glass
   trees, sand rocks, glass crystals and lanterns as separate
   depth entities with foundation, contact shadow and exact
   footprint. Wall gaps, arena south and branch-path centres
   stay open; walls, pillars, throne, boss and landmarks
   closed. Detail/particles view only for FPS. */
function mirrorBossGuardian1204(){
  return{y:560,x:1340,f:()=>{
    /* visible designed boss body beside the throne, never
       name-only; painted atlas when ready, animated fallback
       while loading, exact name + health plate above body */
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(5,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richMirrorArenaDetail1204(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1204 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1180],[1024,980],[1024,860]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1080],[360,1240]]);
  ashPathStones(cam,[[1690,1080],[1690,1240]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,640]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+557,gy/s+563),px=gx+26+h*92,py=gy+28+hash(gy,gx+337)*86;
    if(((px-1024)/360)**2+((py-574)/150)**2<1)continue; /* arena floor owns the centre */
    if(WALL55.some(w=>px>w[0]-30&&px<w[2]+30&&py>w[1]-24&&py<w[3]+24))continue;
    if(h<.30){x.fillStyle='rgba(232,207,158,.75)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,246,218,.8)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      x.fillStyle='rgba(190,230,240,.9)';
      for(let k=0;k<5;k++){x.beginPath();
        x.moveTo(px-30+k*15,py+6);x.lineTo(px-24+k*15,py-10-k%3*5);
        x.lineTo(px-18+k*15,py+6);x.closePath();x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(122,92,52,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(168,127,82,.45)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#a87f52':'#b9905e';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(191,227,232,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,246,218,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.strokeStyle='rgba(255,190,120,.72)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?9:24);k++){ /* mirror dust and burnt embers, view only */
    const px=vx+((hash(k,569)*cam.viewW+T*(52+k%5*10))%(cam.viewW+160))-80;
    const py=vy+((hash(k,571)*cam.viewH+Math.sin(T*2.4+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,190,120,.6)':'rgba(210,240,248,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1204=[[220,320,1],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.95],[240,980,.8],[1808,980,.85],
 [240,1120,.65],[1808,1120,.65],[220,1420,.8],[1830,1420,.8],
 [220,1500,.85],[1880,1500,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [620,1500,.6],[1420,1500,.6],[700,1760,.6],[1350,1760,.6],
 [260,620,.65],[1790,620,.65]];
const ROCKS1204=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.6],[1160,1840,.6],[760,360,.55],[1290,360,.55],
 [420,1080,.55],[1630,1080,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1204=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[700,1380],[1350,1380],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1204=[[520,1400,1],[1528,1400,.95],[300,600,.85],
 [1750,700,.85],[300,1240,.7],[1750,1240,.7],[620,700,.85],[1428,700,.85]];
const CRATE55=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const PIL55=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
const PALM55=[[340,1540,1.05],[1700,1540,1],[360,440,.9],[1690,440,.9]];
const SHARD55=[[760,1120,.85],[1290,1120,.85]];
AREAS.z5_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL55)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL55)if(dist(px,py,p[0],p[1])<47*p[2])return true;
  if(dist(px,py,1024,498)<73)return true;
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  if(dist(px,py,520,1480)<44||dist(px,py,1520,1480)<44)return true;
  for(const c of SHARD55)if(dist(px,py,c[0],c[1])<43*c[2])return true;
  for(const t of PALM55)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const t of TREES1204)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1204)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  for(const c of CRYSTALS1204)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const l of LANTERNS1204)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE55)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#b28a58','rgba(226,200,150,.6)','rgba(182,142,90,.62)',null);
  richMirrorArenaDetail1204(cam);heatHaze(cam,55);
  WALL55.forEach(w=>ents.push(mirrorArenaWall(w)));
  PIL55.forEach((p,k)=>ents.push(mirrorPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(mirrorArena(),mirrorBossGuardian1204(),
    sunObelisk(520,1480,.92,2.4),sunObelisk(1520,1480,.92,4.6),
    signPost(900,1460,'قلب آینه سوخته — میدان اژدهای آینه ↑'),
    signPost(1240,1080,'کف آینه‌ای ترک‌خورده ↑'),
    signPost(760,1760,'اردوگاه آینه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ اژدهابانان →'),
    signPost(360,620,'زیارتگاه آینهٔ سوخته ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی قلب ↑'));
  TREES1204.forEach((t,k)=>ents.push(glassTree1200(t[0],t[1],t[2],k*1.37+401)));
  ROCKS1204.forEach((r,k)=>ents.push(sandRock(r[0],r[1],r[2],k+409)));
  CRYSTALS1204.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.5+31)));
  LANTERNS1204.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+127)));
  CRATE55.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  SHARD55.forEach((c,k)=>ents.push(glassShard(c[0],c[1],c[2],k*2.6+8)));
  PALM55.forEach((t,k)=>ents.push(desertPalm(t[0],t[1],t[2],k*3.4+17)));
  ents.push(glassCamp1200('⛺ اردوگاه آینه‌روان'),
    glassRuins1200('🏛 ویرانهٔ اژدهابانان'),
    glassShrine1200('✦ زیارتگاه آینهٔ سوخته'),
    glassWatch1200('🛖 کلبهٔ دیده‌بانی قلب'));
 }};

/* v1168 region6 Glowing Mushroom Forest all5: mushroom-cap bridge,
   spore stepping over sleeping-crystal pool, root climb above black
   underground river, glowing cave maze, dark-light mother arena.
   Every mushroom/crystal/root/vent/pillar is its own depth entity
   with foundation, contact shadow and exact footprint. No plate. */
function lowPerf1208(){return typeof perfScale!=='undefined'&&perfScale<.62} /* v1208 live FPS7-8: gradients are CPU raster cost at tiny canvas; flat glow while struggling */
function sporeDrift(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.35)?8:(typeof perfScale!=='undefined'&&perfScale<.62)?18:42);k++){ /* v1208 FPS severe spore particles adapt */const px=vx+((hash(k,seed)*1700+T*(34+hash(k,seed+2)*46))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+Math.sin(T*1.3+k)*36+T*18)%(cam.viewH+140))-70;
    const ph=.5+.5*Math.sin(T*2.7+k*2.1),r=2.2+ph*4.6;
    if(lowPerf1208()){x.fillStyle='rgba(150,255,214,'+(.16+.14*ph)+')';
      x.beginPath();x.arc(px,py,r*3.2,0,7);x.fill()}
    else{const g=x.createRadialGradient(px,py,1,px,py,r*4.4);
    g.addColorStop(0,'rgba(190,255,225,'+(.5+.35*ph)+')');
    g.addColorStop(1,'rgba(120,255,205,0)');
    x.fillStyle=g;x.beginPath();x.arc(px,py,r*4.4,0,7);x.fill()}
    x.fillStyle='rgba(235,255,244,.92)';x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.strokeStyle='rgba(150,255,214,.34)';x.lineCap='round';
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:12);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*3+k*1.8);
    x.lineWidth=2.6;x.beginPath();x.moveTo(px-18-ph*18,py);
    x.quadraticCurveTo(px,py-12-ph*10,px+18+ph*18,py);x.stroke()}}
function glowMushroom(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,66*s);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#3d5a43';x.beginPath();x.ellipse(px,py+2,52*s,16*s,0,0,7);x.fill();
  const sway=Math.sin(T*1.25+seed)*5*s;
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=13*s;
  for(const dx of[-48,-16,18,48]){x.beginPath();x.moveTo(px,py-4);
    x.quadraticCurveTo(px+dx*s*.62,py+13,px+dx*s,py+20);x.stroke()}
  if(lowPerf1208())x.fillStyle='#cbbd9c'; /* v1208 FPS flat stem */
  else{const sg=x.createLinearGradient(px-34*s,py,px+34*s,py);
  sg.addColorStop(0,'#8f8268');sg.addColorStop(.48,'#e4d8b8');sg.addColorStop(1,'#77694f');
  x.fillStyle=sg}x.beginPath();
  x.moveTo(px-31*s,py+8);x.quadraticCurveTo(px-24*s+sway*.35,py-92*s,px-15*s+sway,py-154*s);
  x.lineTo(px+19*s+sway,py-154*s);x.quadraticCurveTo(px+27*s+sway*.35,py-88*s,px+33*s,py+8);
  x.closePath();x.fill();
  x.strokeStyle='rgba(80,96,62,.62)';x.lineWidth=4*s;
  for(let k=0;k<4;k++){x.beginPath();
    x.moveTo(px-(20-k*3)*s+sway*(.2+k*.18),py-(34+k*30)*s);
    x.quadraticCurveTo(px+sway*(.3+k*.18),py-(24+k*30)*s,px+(22-k*3)*s+sway*(.2+k*.18),py-(36+k*30)*s);x.stroke()}
  const pal=[['#174f4a','#35c9a7','#b8ffe7'],['#3c2a63','#8d6be8','#e2d4ff'],
             ['#5c2747','#d95f9e','#ffd2e8'],['#274d2d','#69c96f','#d9ffd2']];
  const c=pal[Math.abs(Math.floor(seed))%4],pulse=.5+.5*Math.sin(T*2.4+seed);
  if(lowPerf1208()){x.fillStyle=c[1]+'2e';x.beginPath();
    x.arc(px+sway,py-174*s,92*s,0,7);x.fill()} /* v1208 FPS flat cap glow */
  else{const g=x.createRadialGradient(px+sway,py-174*s,5,px+sway,py-174*s,118*s);
  g.addColorStop(0,c[2]+'55');g.addColorStop(1,c[1]+'00');
  x.fillStyle=g;x.beginPath();x.arc(px+sway,py-174*s,118*s,0,7);x.fill()}
  x.fillStyle=c[0];x.beginPath();x.ellipse(px+sway,py-154*s,96*s,30*s,0,0,7);x.fill();
  if(lowPerf1208())x.fillStyle=c[1]; /* v1208 FPS flat cap */
  else{const cg=x.createLinearGradient(px-92*s+sway,py-238*s,px+92*s+sway,py-140*s);
  cg.addColorStop(0,c[1]);cg.addColorStop(.55,c[0]);cg.addColorStop(1,c[1]);
  x.fillStyle=cg}x.beginPath();
  x.moveTo(px-98*s+sway,py-154*s);
  x.quadraticCurveTo(px-72*s+sway,py-238*s,px+sway,py-246*s);
  x.quadraticCurveTo(px+76*s+sway,py-236*s,px+98*s+sway,py-154*s);
  x.quadraticCurveTo(px+sway,py-126*s,px-98*s+sway,py-154*s);x.closePath();x.fill();
  x.strokeStyle='rgba(240,255,246,.78)';x.lineWidth=3.4*s;
  for(let k=-3;k<4;k++){x.beginPath();x.moveTo(px+sway,py-150*s);
    x.lineTo(px+(k*27)*s+sway,py-(158+Math.abs(k)*3)*s);x.stroke()}
  x.fillStyle='rgba(245,255,248,'+(.72+.24*pulse)+')';
  for(const d of[[-58,-196,13],[-18,-224,10],[34,-208,15],[66,-178,9],[2,-184,8]]){
    x.beginPath();x.ellipse(px+d[0]*s+sway,py+d[1]*s,d[2]*s,d[2]*.48*s,-.25,0,7);x.fill()}
  for(let k=0;k<4;k++){const rise=((T*34+seed*29+k*23)%76);
    x.fillStyle='rgba(205,255,232,.82)';x.beginPath();
    x.arc(px+sway+Math.sin(seed+k*6+T)*48*s,py-190*s-rise,2.8*s,0,7);x.fill()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-282*s,'🍄 قارچ نورانی','#d9ffe9',18,true);
}}}
function glowCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,56*s);
  x.fillStyle='#22352c';x.beginPath();x.ellipse(px,py+9,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#395343';x.beginPath();x.ellipse(px,py+2,46*s,15*s,0,0,7);x.fill();
  const pulse=.5+.5*Math.sin(T*2.7+seed);
  if(lowPerf1208()){x.fillStyle='rgba(140,255,214,'+(.12+.10*pulse)+')';
    x.beginPath();x.arc(px,py-70*s,70*s,0,7);x.fill()} /* v1208 FPS flat crystal glow */
  else{const g=x.createRadialGradient(px,py-70*s,4,px,py-70*s,92*s);
  g.addColorStop(0,'rgba(170,255,225,'+(.32+.24*pulse)+')');
  g.addColorStop(1,'rgba(110,255,205,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-70*s,92*s,0,7);x.fill()}
  for(const c of[[-32,88,-.3],[0,138,0],[34,102,.27],[-12,66,-.13],[18,60,.15]]){
    x.save();x.translate(px+c[0]*s,py+4);x.rotate(c[2]);
    if(lowPerf1208())x.fillStyle='#65d9bd'; /* v1208 FPS flat shard */
    else{const cg=x.createLinearGradient(0,-c[1]*s,0,0);
    cg.addColorStop(0,'#eafff4');cg.addColorStop(.48,'#65d9bd');cg.addColorStop(1,'#245d55');
    x.fillStyle=cg}x.beginPath();x.moveTo(-16*s,0);x.lineTo(0,-c[1]*s);
    x.lineTo(16*s,0);x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.9)';x.beginPath();
    x.moveTo(-5*s,-8*s);x.lineTo(0,-c[1]*s);x.lineTo(5*s,-10*s);x.closePath();x.fill();
    x.strokeStyle='rgba(18,54,48,.62)';x.lineWidth=2.4;x.beginPath();
    x.moveTo(-16*s,0);x.lineTo(0,-c[1]*s);x.lineTo(16*s,0);x.stroke();x.restore()}
  x.fillStyle='rgba(225,255,242,.9)';
  for(let k=0;k<3;k++){const rise=((T*38+seed*31+k*27)%82);
    x.beginPath();x.arc(px+Math.sin(seed+k*7+T)*24*s,py-34*s-rise,2.6*s,0,7);x.fill()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-174*s,'💎 بلور خوابیدهٔ نورانی','#d9ffe9',18,true);
}}}
function sporeVent(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+10,48);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(px,py+5,52,19,0,0,7);x.fill();
  x.fillStyle='#173f3a';x.beginPath();x.ellipse(px,py,44,16,0,0,7);x.fill();
  const pulse=.5+.5*Math.sin(T*3+seed);
  if(lowPerf1208()){x.fillStyle='rgba(140,255,214,'+(.16+.12*pulse)+')';
    x.beginPath();x.ellipse(px,py-9,50,25,0,0,7);x.fill()} /* v1208 FPS flat vent glow */
  else{const g=x.createRadialGradient(px,py-8,3,px,py-8,64);
  g.addColorStop(0,'rgba(170,255,225,'+(.5+.32*pulse)+')');
  g.addColorStop(1,'rgba(110,255,205,0)');
  x.fillStyle=g;x.beginPath();x.ellipse(px,py-9,64,32,0,0,7);x.fill()}
  x.fillStyle='rgba(240,255,248,.95)';x.beginPath();x.ellipse(px,py-3,18,7,0,0,7);x.fill();
  for(let k=0;k<6;k++){const rise=((T*52+seed*41+k*19)%104);
    x.fillStyle='rgba(205,255,232,'+(.9-rise/130)+')';x.beginPath();
    x.arc(px+Math.sin(seed+k*6+T*1.4)*(12+rise*.22),py-16-rise,2.4+rise*.025,0,7);x.fill()}
}}}
function rootRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(px,py+9,64*s,21*s,0,0,7);x.fill();
  x.fillStyle=seed%2?'#40544a':'#4d6254';x.beginPath();
  x.moveTo(px-58*s,py+12);x.lineTo(px-34*s,py-54*s);x.lineTo(px+8*s,py-84*s);
  x.lineTo(px+50*s,py-42*s);x.lineTo(px+62*s,py+12);x.closePath();x.fill();
  x.fillStyle='rgba(190,255,225,.28)';x.beginPath();
  x.moveTo(px-34*s,py-54*s);x.lineTo(px+8*s,py-84*s);x.lineTo(px+18*s,py-16*s);
  x.lineTo(px-20*s,py-8*s);x.closePath();x.fill();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=9*s;
  x.beginPath();x.moveTo(px-48*s,py+16);
  x.quadraticCurveTo(px-10*s,py-34*s,px+42*s,py-58*s);x.stroke();
  x.lineWidth=6*s;x.beginPath();x.moveTo(px-6*s,py-28*s);
  x.quadraticCurveTo(px+22*s,py-8*s,px+54*s,py+14*s);x.stroke();
  x.fillStyle='rgba(170,255,225,.88)';
  for(const d of[[-28,-38],[16,-58],[36,-24]]){x.beginPath();
    x.arc(px+d[0]*s,py+d[1]*s,4*s,0,7);x.fill()}
}}}
function sporeChasm(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#17352e');g.addColorStop(.5,'#071713');g.addColorStop(1,'#17352e');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/150)*150;px<vx+cam.viewW+150;px+=150){
    const f=.5+.5*Math.sin(T*2.5+px*.04);
    const gg=x.createRadialGradient(px,1052,4,px,1052,98);
    gg.addColorStop(0,'rgba(120,255,210,'+(.28+.24*f)+')');
    gg.addColorStop(1,'rgba(90,220,190,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,1052,98,37,0,0,7);x.fill();
    for(let k=0;k<4;k++){const rise=((T*44+px+k*29)%96);
      x.fillStyle='rgba(220,255,240,.82)';x.beginPath();
      x.arc(px-42+k*28+Math.sin(T+k)*8,1104-rise,3,0,7);x.fill()}}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<158)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#40544a':'#4d6254';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#69c96f';x.beginPath();x.ellipse(px,by-20,29,9,0,0,7);x.fill();
    x.fillStyle='rgba(190,255,225,.9)';x.beginPath();
    x.arc(px-14,by-28,5,0,7);x.arc(px+16,by-34,4,0,7);x.fill()}}
function capBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*6.2)*2.8:Math.sin(T*1.35)*1;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+22,156);
    x.fillStyle='#26382e';x.beginPath();x.ellipse(1024,dy+10,160,40,0,0,7);x.fill();
    x.fillStyle='#3d5a43';x.beginPath();x.ellipse(1024,dy-1,138,28,0,0,7);x.fill();
    for(const px of[914,1134]){shadowE(px,dy+15,38);
      x.fillStyle='#e4d8b8';x.beginPath();
      x.moveTo(px-19,dy+18);x.quadraticCurveTo(px-15,dy-48,px-10,dy-82);
      x.lineTo(px+12,dy-82);x.quadraticCurveTo(px+17,dy-44,px+20,dy+18);x.closePath();x.fill();
      const f=.5+.5*Math.sin(T*2.8+px);
      const g=x.createRadialGradient(px,dy-104,3,px,dy-104,58);
      g.addColorStop(0,'rgba(170,255,225,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(110,255,205,0)');
      x.fillStyle=g;x.beginPath();x.arc(px,dy-104,58,0,7);x.fill();
      x.fillStyle='#1d6b5d';x.beginPath();x.ellipse(px,dy-88,48,17,0,0,7);x.fill();
      x.fillStyle='#35c9a7';x.beginPath();
      x.moveTo(px-50,dy-88);x.quadraticCurveTo(px,dy-142,px+50,dy-88);
      x.quadraticCurveTo(px,dy-72,px-50,dy-88);x.closePath();x.fill();
      x.fillStyle='rgba(245,255,248,.92)';
      for(const d of[[-24,-106,8],[12,-118,7],[30,-96,6]]){x.beginPath();
        x.ellipse(px+d[0],dy+d[1],d[2],d[2]*.48,-.25,0,7);x.fill()}}}
  /* overlapping mushroom caps form the springy deck */
  for(let py=902;py<=1178;py+=39){
    const off=sway*Math.sin((py-902)/276*Math.PI),bob=Math.sin(T*2.2+py*.05)*2+(on?Math.sin(T*7+py)*1.4:0);
    shadowE(1024+off,py+24,78);
    x.fillStyle='#174f4a';x.beginPath();x.ellipse(1024+off,py+8+bob,82,25,0,0,7);x.fill();
    const cg=x.createLinearGradient(942+off,py-24,1106+off,py+16);
    cg.addColorStop(0,'#35c9a7');cg.addColorStop(.55,'#1d6b5d');cg.addColorStop(1,'#69c96f');
    x.fillStyle=cg;x.beginPath();
    x.moveTo(940+off,py+8+bob);x.quadraticCurveTo(1024+off,py-42+bob,1108+off,py+8+bob);
    x.quadraticCurveTo(1024+off,py+28+bob,940+off,py+8+bob);x.closePath();x.fill();
    x.strokeStyle='rgba(240,255,246,.72)';x.lineWidth=3;
    for(let k=-3;k<4;k++){x.beginPath();x.moveTo(1024+off,py+14+bob);
      x.lineTo(1024+k*23+off,py+8+bob);x.stroke()}
    x.fillStyle='rgba(245,255,248,.92)';
    for(const d of[[-46,-8,10],[-8,-20,8],[38,-10,12]]){x.beginPath();
      x.ellipse(1024+d[0]+off,py+d[1]+bob,d[2],d[2]*.46,-.25,0,7);x.fill()}}
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=9;
  for(const sx of[946,1102]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1190);x.stroke();
    x.lineWidth=5;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-30);x.lineTo(sx+sway,py+14);x.stroke()}x.lineWidth=9}
  if(on){for(let k=0;k<6;k++){const dy=((T*88+k*41)%104);
      x.fillStyle='rgba(220,255,240,.78)';x.beginPath();
      x.arc(1024+Math.sin(k*9+T*3)*44,hero.y+16+dy*.4,3.4,0,7);x.fill()}
    label(1024,800,'🍄 پل کلاهک قارچ','#d9ffe9',19,true)}
 }}}
/* v1205 Glowing Mushroom Forest cap bridge main environment:
   springy mushroom-cap deck, spore chasm and vents kept;
   spore-farers camp, cap-keepers ruins, glowing-cap shrine
   and chasm watch hut, dense glowing mushrooms, willows,
   root rocks, glow crystals and lanterns as separate depth
   entities with foundation, contact shadow and exact
   footprint. Bridge centre and branch-path centres stay
   open; chasm beside the bridge, bridge posts, vents and
   landmarks closed. Detail/particles view only for FPS. */
function richSporeDetail1205(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1205 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,800],[1024,700],[1024,620]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1080],[360,1240]]);
  ashPathStones(cam,[[1690,1080],[1690,1240]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,700]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+601,gy/s+607),px=gx+26+h*92,py=gy+28+hash(gy,gx+353)*86;
    if(py>890&&py<1190)continue; /* spore chasm owns the band */
    if(h<.30){x.fillStyle='rgba(72,150,116,.55)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,255,225,.7)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle='#e4d8b8';x.fillRect(mx-3,my-14-k%2*6,6,14+k%2*6);
        x.fillStyle=k%2?'#35c9a7':'#8d6be8';x.beginPath();
        x.ellipse(mx,my-16-k%2*6,13,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(245,255,248,.92)';x.beginPath();
        x.arc(mx-4,my-20-k%2*6,2.4,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(105,201,111,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(42,92,72,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(101,217,189,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(234,255,244,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.strokeStyle='rgba(170,255,225,.6)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* spore motes, view only */
    const px=vx+((hash(k,613)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,617)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,255,225,.55)':'rgba(226,212,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
function sporeCamp1205(label1206){return{y:1690,x:430,f:()=>{
  shadowE(430,1688,244);x.fillStyle='rgba(72,150,116,.45)';
  x.beginPath();x.ellipse(430,1656,246,86,0,0,7);x.fill();
  for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
    shadowE(tx,ty+54,102);x.fillStyle='#3d5a43';x.beginPath();
    x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
    x.closePath();x.fill();x.fillStyle='#2c4634';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
    x.closePath();x.fill();
    const pulse=.5+.5*Math.sin(T*2.4+tx);
    x.fillStyle=flip>0?'#1d6b5d':'#3c2a63';x.beginPath();
    x.ellipse(tx,ty-108,86,24,0,0,7);x.fill();
    x.fillStyle=flip>0?'#35c9a7':'#8d6be8';x.beginPath();
    x.moveTo(tx-88,ty-108);x.quadraticCurveTo(tx,ty-176,tx+88,ty-108);
    x.quadraticCurveTo(tx,ty-88,tx-88,ty-108);x.closePath();x.fill();
    x.fillStyle='rgba(245,255,248,'+(.72+.24*pulse)+')';
    for(const d of[[-46,-132,10],[-6,-150,8],[40,-128,11]]){x.beginPath();
      x.ellipse(tx+d[0],ty+d[1],d[2],d[2]*.48,-.25,0,7);x.fill()}
    x.fillStyle='#14231c';x.beginPath();x.moveTo(tx-33*flip,ty+54);
    x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
    x.strokeStyle='#2c2119';x.lineWidth=6;x.lineCap='round';x.beginPath();
    x.moveTo(tx,ty-160);x.lineTo(tx,ty-194);x.stroke();
    const wave=Math.sin(T*4.4+tx)*9;x.fillStyle='#69c96f';x.beginPath();
    x.moveTo(tx,ty-194);x.quadraticCurveTo(tx+46*flip,ty-186+wave,tx+66*flip,ty-168+wave);
    x.quadraticCurveTo(tx+30*flip,ty-162,tx,ty-158);x.closePath();x.fill()}
  shadowE(430,1674,68);x.fillStyle='#26382e';x.beginPath();
  x.ellipse(430,1666,56,23,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*5.2);x.fillStyle='rgba(255,150,60,.95)';
  x.beginPath();x.ellipse(430+Math.sin(T*3)*5,1642,23,40+12*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,232,170,.98)';x.beginPath();
  x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineWidth=16;x.lineCap='round';x.beginPath();
  x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
  if(dist(hero.x,hero.y,430,1650)<980)
    label(430,1438,label1206||'⛺ اردوگاه هاگ‌روان','#d9ffe9',20,true);
}}}
function sporeRuins1205(label1206){return{y:1690,x:1620,f:()=>{
  shadowE(1620,1688,252);x.fillStyle='rgba(72,150,116,.42)';
  x.beginPath();x.ellipse(1620,1656,254,88,0,0,7);x.fill();
  for(const[px,h]of[[1430,190],[1560,250],[1690,210],[1810,160]]){
    shadowE(px,1680,52);x.fillStyle='#40544a';x.fillRect(px-34,1680-h,68,h);
    x.fillStyle='rgba(190,255,225,.32)';x.fillRect(px-34,1680-h,20,h);
    x.fillStyle='#26382e';x.fillRect(px-46,1662-h,92,24);
    x.fillStyle='#1d6b5d';x.beginPath();x.ellipse(px,1656-h,54,15,0,0,7);x.fill();
    x.fillStyle='#35c9a7';x.beginPath();
    x.moveTo(px-56,1656-h);x.quadraticCurveTo(px,1602-h,px+56,1656-h);
    x.quadraticCurveTo(px,1670-h,px-56,1656-h);x.closePath();x.fill();
    x.fillStyle='rgba(245,255,248,.92)';
    for(const d of[[-26,-22,7],[16,-32,6]]){x.beginPath();
      x.ellipse(px+d[0],1656-h+d[1],d[2],d[2]*.48,-.25,0,7);x.fill()}
    x.strokeStyle='rgba(20,35,28,.6)';x.lineWidth=3.4;
    for(let k=1;k<4;k++){x.beginPath();x.moveTo(px-34,1680-h+k*h/4);
      x.lineTo(px+34,1680-h+k*h/4);x.stroke()}}
  x.fillStyle='#4d6254';x.fillRect(1430,1418,380,26);
  x.fillStyle='rgba(170,255,225,.6)';x.fillRect(1442,1424,356,8);
  shadowE(1620,1696,58);x.fillStyle='#40544a';x.beginPath();
  x.ellipse(1620,1690,56,22,0,0,7);x.fill();
  x.fillStyle='#4d6254';x.fillRect(1592,1560,56,128);
  x.fillStyle='#e4d8b8';x.beginPath();x.arc(1620,1536,26,0,7);x.fill();
  x.fillStyle='#5c2747';x.beginPath();x.ellipse(1620,1518,44,13,0,0,7);x.fill();
  x.fillStyle='#d95f9e';x.beginPath();
  x.moveTo(1574,1518);x.quadraticCurveTo(1620,1472,1666,1518);
  x.quadraticCurveTo(1620,1530,1574,1518);x.closePath();x.fill();
  x.strokeStyle='#69c96f';x.lineWidth=8;x.lineCap='round';x.beginPath();
  x.moveTo(1644,1580);x.quadraticCurveTo(1706,1510,1688,1448);x.stroke();
  if(dist(hero.x,hero.y,1620,1650)<980)
    label(1620,1330,label1206||'🏛 ویرانهٔ کلاهک‌بانان','#d9ffe9',20,true);
}}}
function sporeShrine1205(label1206){return{y:510,x:430,f:()=>{
  shadowE(430,508,196);x.fillStyle='rgba(72,150,116,.42)';
  x.beginPath();x.ellipse(430,480,198,72,0,0,7);x.fill();
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,px=430+Math.cos(a)*146,
    py=480+Math.sin(a)*48,h=66+((k*37)%48);
    shadowE(px,py+8,30);x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
    x.moveTo(px-21,py+8);x.lineTo(px-13,py-h);x.lineTo(px+8,py-h-14);
    x.lineTo(px+21,py+8);x.closePath();x.fill();
    x.fillStyle='rgba(170,255,225,.85)';x.beginPath();
    x.moveTo(px-9,py-8);x.lineTo(px+2,py-h+8);x.lineTo(px+11,py-8);
    x.closePath();x.fill()}
  shadowE(430,488,68);x.fillStyle='#26382e';x.beginPath();
  x.ellipse(430,478,72,25,0,0,7);x.fill();
  x.fillStyle='#40544a';x.fillRect(386,410,88,58);
  x.fillStyle='#4d6254';x.fillRect(374,396,112,20);
  const f=.5+.5*Math.sin(T*2.8);
  const g=x.createRadialGradient(430,340,4,430,340,104);
  g.addColorStop(0,'rgba(170,255,225,'+(.4+.26*f)+')');
  g.addColorStop(1,'rgba(110,255,205,0)');
  x.fillStyle=g;x.beginPath();x.arc(430,340,104,0,7);x.fill();
  x.fillStyle='#e4d8b8';x.beginPath();
  x.moveTo(412,396);x.quadraticCurveTo(418,340,424,318);
  x.lineTo(440,318);x.quadraticCurveTo(444,350,450,396);x.closePath();x.fill();
  x.fillStyle='#174f4a';x.beginPath();x.ellipse(432,316,62,18,0,0,7);x.fill();
  x.fillStyle='#35c9a7';x.beginPath();
  x.moveTo(368,316);x.quadraticCurveTo(432,244,496,316);
  x.quadraticCurveTo(432,338,368,316);x.closePath();x.fill();
  x.fillStyle='rgba(245,255,248,.92)';
  for(const d of[[-34,-24,9],[4,-40,8],[36,-18,7]]){x.beginPath();
    x.ellipse(432+d[0],316+d[1],d[2],d[2]*.48,-.25,0,7);x.fill()}
  if(dist(hero.x,hero.y,430,442)<980)
    label(430,230,label1206||'✦ زیارتگاه کلاهک نورانی','#d9ffe9',20,true);
}}}
function sporeWatch1205(label1206,dy1208){dy1208=dy1208||0;return{y:590+dy1208,x:1720,f:()=>{x.save();x.translate(0,dy1208); /* v1208 watch can sit clear of the east pool */
  shadowE(1720,588,150);x.fillStyle='rgba(72,150,116,.42)';
  x.beginPath();x.ellipse(1720,560,152,52,0,0,7);x.fill();
  for(const dx of[-86,86]){x.fillStyle='#2c2119';
    x.fillRect(1720+dx-14,380,28,190);
    x.fillStyle='rgba(190,255,225,.28)';x.fillRect(1720+dx-14,380,10,190)}
  x.strokeStyle='#1d2b22';x.lineWidth=12;x.lineCap='round';
  x.beginPath();x.moveTo(1634,540);x.lineTo(1806,420);
  x.moveTo(1806,540);x.lineTo(1634,420);x.stroke();
  x.fillStyle='#3d5a43';x.fillRect(1604,300,232,96);
  x.fillStyle='rgba(190,255,225,.28)';x.fillRect(1604,300,64,96);
  x.fillStyle='#274d2d';x.beginPath();x.ellipse(1720,300,150,34,0,0,7);x.fill();
  x.fillStyle='#69c96f';x.beginPath();
  x.moveTo(1566,300);x.quadraticCurveTo(1720,196,1874,300);
  x.quadraticCurveTo(1720,334,1566,300);x.closePath();x.fill();
  x.fillStyle='rgba(245,255,248,.92)';
  for(const d of[[-72,-34,11],[-8,-58,9],[58,-30,10]]){x.beginPath();
    x.ellipse(1720+d[0],300+d[1],d[2],d[2]*.48,-.25,0,7);x.fill()}
  x.fillStyle='#14231c';x.fillRect(1688,330,64,66);
  const f=.5+.5*Math.sin(T*3.1);
  x.fillStyle='rgba(190,255,225,'+(.75+.25*f)+')';
  x.beginPath();x.arc(1720,356,13,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineWidth=7;x.beginPath();
  x.moveTo(1720,232);x.lineTo(1720,178);x.stroke();
  const wave=Math.sin(T*4.6)*9;x.fillStyle='#35c9a7';x.beginPath();
  x.moveTo(1720,178);x.quadraticCurveTo(1770,186+wave,1792,204+wave);
  x.quadraticCurveTo(1752,210,1720,214);x.closePath();x.fill();
  if(dist(hero.x,hero.y,1720,480+dy1208)<980)
    label(1720,130,label1206||'🛖 کلبهٔ دیده‌بانی درهٔ هاگ','#d9ffe9',20,true);
  x.restore()}}}
const MUSH1205=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const WILLOWS1205=[[220,900,.8],[1830,900,.8],[220,1180,.7],
 [1830,1180,.7],[620,360,.7],[1420,360,.7]];
const ROCKS1205=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,760,.55],[1630,760,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1205=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,800],[1170,800],[700,1380],[1350,1380],
 [360,700],[1690,700]];
const CRYSTALS1205=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,820,.8],[1410,820,.8]];
const CRATE61=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const VENTS1205=[[620,1320,2.2],[1450,760,4.1],[420,820,1.3],[1630,1260,5.2]];
AREAS.z6_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* chasm beside bridge */
  for(const px2 of[914,1134])for(const py2 of[902,1178])
    if(dist(px,py,px2,py2)<30)return true; /* bridge posts */
  for(const t of MUSH1205)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  for(const t of WILLOWS1205)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1205)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1205)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1205)if(dist(px,py,l[0],l[1])<20)return true;
  for(const v of VENTS1205)if(dist(px,py,v[0],v[1])<46)return true;
  for(const c of CRATE61)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#263f36','rgba(72,150,116,.5)','rgba(42,92,72,.58)',
    (px,py)=>py>890&&py<1190);
  sporeChasm(cam);richSporeDetail1205(cam);sporeDrift(cam,61);
  ents.push(capBridge(),
    signPost(900,1310,'ورودی هاگ‌زار — از پل کلاهک قارچ رد شو'),
    signPost(1270,650,'درهٔ هاگ ↘'),
    signPost(760,1760,'اردوگاه هاگ‌روان ←'),
    signPost(1240,1760,'ویرانهٔ کلاهک‌بانان →'),
    signPost(360,620,'زیارتگاه کلاهک نورانی ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی درهٔ هاگ ↑'));
  MUSH1205.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*1.37+421)));
  WILLOWS1205.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.3+7)));
  ROCKS1205.forEach((r,k)=>ents.push(rootRock(r[0],r[1],r[2],k+431)));
  CRYSTALS1205.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.5+13)));
  LANTERNS1205.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+139)));
  VENTS1205.forEach(v=>ents.push(sporeVent(v[0],v[1],v[2])));
  CRATE61.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(sporeCamp1205(),sporeRuins1205(),
    sporeShrine1205(),sporeWatch1205());
 }};
const SPORESTEPS=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function crystalPool(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1300||vy+cam.viewH<600)return;
  const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#1d554c');g.addColorStop(.5,'#0d2f31');g.addColorStop(1,'#1d554c');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,662);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,662+Math.sin(px*.004)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,1218+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  const step1206=(typeof perfScale!=='undefined'&&perfScale<.62)?220:150; /* v1206 FPS pool glow grid adapts */
  for(let px=Math.floor(vx/step1206)*step1206;px<vx+cam.viewW+step1206;px+=step1206)
   for(let py=730;py<1200;py+=step1206){const h=hash(px,py);if(h<.3)continue;
    const f=.5+.5*Math.sin(T*2.4+px*.03+py*.02);
    const gg=x.createRadialGradient(px,py,4,px,py,82);
    gg.addColorStop(0,'rgba(150,255,225,'+(.24+.22*f)+')');
    gg.addColorStop(1,'rgba(100,230,205,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,py,82,34,0,0,7);x.fill();
    x.strokeStyle='rgba(220,255,244,.58)';x.lineWidth=3.4;
    const ph=(T*.36+h)%1;x.beginPath();
    x.ellipse(px,py,14+ph*58,5+ph*20,0,0,7);x.stroke()}
  for(let px=Math.floor(vx/(low1220?132:88))*(low1220?132:88);px<vx+cam.viewW+132;px+=(low1220?132:88)) /* v1224 lake edge rocks sparse under pressure */
   for(const by of[654+Math.sin(px*.004)*20,1226+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#40544a':'#4d6254';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='rgba(190,255,225,.9)';x.beginPath();
    x.moveTo(px-12,by-24);x.lineTo(px,by-56-hash(px,by)*18);x.lineTo(px+12,by-24);
    x.closePath();x.fill()}}
function sporeSteps(){const on=SPORESTEPS.some(p=>dist(hero.x,hero.y,p[0],p[1])<74);
  return{y:1240,x:1024,f:()=>{
  SPORESTEPS.forEach((p,k)=>{const bob=Math.sin(T*1.9+k*1.4)*3.4;
    shadowE(p[0],p[1]+30,82);
    x.fillStyle='#174f4a';x.beginPath();x.ellipse(p[0],p[1]+10+bob,84,27,0,0,7);x.fill();
    const cg=x.createLinearGradient(p[0]-82,p[1]-28+bob,p[0]+82,p[1]+18+bob);
    cg.addColorStop(0,'#69c96f');cg.addColorStop(.52,'#1d6b5d');cg.addColorStop(1,'#35c9a7');
    x.fillStyle=cg;x.beginPath();
    x.moveTo(p[0]-84,p[1]+10+bob);x.quadraticCurveTo(p[0],p[1]-48+bob,p[0]+84,p[1]+10+bob);
    x.quadraticCurveTo(p[0],p[1]+34+bob,p[0]-84,p[1]+10+bob);x.closePath();x.fill();
    x.strokeStyle='rgba(240,255,246,.72)';x.lineWidth=3;
    for(let j=-3;j<4;j++){x.beginPath();x.moveTo(p[0],p[1]+17+bob);
      x.lineTo(p[0]+j*23,p[1]+10+bob);x.stroke()}
    x.fillStyle='rgba(245,255,248,.92)';
    for(const d of[[-46,-8,11],[-6,-22,8],[40,-10,13]]){x.beginPath();
      x.ellipse(p[0]+d[0],p[1]+d[1]+bob,d[2],d[2]*.46,-.25,0,7);x.fill()}
    x.strokeStyle='rgba(220,255,244,.62)';x.lineWidth=3.6;
    const ph=(T*.42+k*.17)%1;x.beginPath();
    x.ellipse(p[0],p[1]+24,30+ph*62,9+ph*18,0,0,7);x.stroke();
    for(let j=0;j<3;j++){const rise=((T*42+k*31+j*23)%72);
      x.fillStyle='rgba(220,255,240,.82)';x.beginPath();
      x.arc(p[0]+Math.sin(k*7+j*5+T)*42,p[1]-28+bob-rise,2.8,0,7);x.fill()}});
  if(on)label(1024,560,'🍄 پریدن روی کلاهک‌های هاگ','#d9ffe9',19,true);
 }}}

/* v1206 Glowing Mushroom Forest crystal pool main environment:
   floating spore caps and crystal pool kept; crystal-farers
   camp, hall-keepers ruins, sleeping-crystal shrine and pool
   watch hut, dense glowing mushrooms, willows, root rocks,
   glow crystals, lanterns and vents as separate depth
   entities with foundation, contact shadow and exact
   footprint. Cap centres and branch-path centres stay open;
   pool beside the caps, vents and landmarks closed.
   Detail/particles view only for FPS. */
function richCrystalDetail1206(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1206 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1300]]);
  ashPathStones(cam,[[1024,620],[1024,520]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1330],[360,1420]]);
  ashPathStones(cam,[[1690,1330],[1690,1420]]);
  ashPathStones(cam,[[360,620]]);
  ashPathStones(cam,[[1690,620]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+641,gy/s+647),px=gx+26+h*92,py=gy+28+hash(gy,gx+379)*86;
    if(py>630&&py<1250)continue; /* crystal pool owns the band */
    if(h<.30){x.fillStyle='rgba(72,150,116,.55)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,255,225,.7)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle='#e4d8b8';x.fillRect(mx-3,my-14-k%2*6,6,14+k%2*6);
        x.fillStyle=k%2?'#35c9a7':'#8d6be8';x.beginPath();
        x.ellipse(mx,my-16-k%2*6,13,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(245,255,248,.92)';x.beginPath();
        x.arc(mx-4,my-20-k%2*6,2.4,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(105,201,111,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(42,92,72,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(101,217,189,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(234,255,244,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.strokeStyle='rgba(170,255,225,.6)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* crystal motes, view only */
    const px=vx+((hash(k,653)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,659)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,255,225,.55)':'rgba(226,212,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const MUSH1206=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const WILLOWS1206=[[220,900,.8],[1830,900,.8],[220,1180,.7],
 [1830,1180,.7],[620,360,.7],[1420,360,.7]];
const ROCKS1206=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,700,.55],[1630,700,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1206=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1300],[1170,1300],[880,620],[1170,620],[660,1380],[1390,1380],
 [360,700],[1690,700]];
const CRYSTALS1206=[[620,1480,.95],[1428,1480,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,820,.8],[1410,820,.8]];
const CRATE62=[[840,1760],[1210,1760],[620,1500],[1440,1760]];
const VENTS1206=[[620,1340,2.2],[1450,1340,4.1],[420,560,1.3],[1500,560,5.2]];
AREAS.z6_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!SPORESTEPS.some(p=>dist(px,py,p[0],p[1])<66))return true; /* pool beside caps */
  for(const t of MUSH1206)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  for(const t of WILLOWS1206)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1206)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1206)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1206)if(dist(px,py,l[0],l[1])<20)return true;
  for(const v of VENTS1206)if(dist(px,py,v[0],v[1])<46)return true;
  for(const c of CRATE62)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#263f36','rgba(72,150,116,.5)','rgba(42,92,72,.58)',
    (px,py)=>py>630&&py<1250);
  crystalPool(cam);richCrystalDetail1206(cam);sporeDrift(cam,62);
  ents.push(sporeSteps(),
    signPost(900,1330,'تالار بلورهای خوابیده — روی کلاهک‌ها بپر'),
    signPost(1270,560,'برکهٔ بلور نورانی ↘'),
    signPost(760,1760,'اردوگاه بلورروان ←'),
    signPost(1240,1760,'ویرانهٔ تالاربانان →'),
    signPost(360,620,'زیارتگاه بلور خوابیده ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی برکهٔ بلور ↑'));
  MUSH1206.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*1.37+521)));
  WILLOWS1206.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.3+17)));
  ROCKS1206.forEach((r,k)=>ents.push(rootRock(r[0],r[1],r[2],k+531)));
  CRYSTALS1206.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.5+23)));
  LANTERNS1206.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+149)));
  VENTS1206.forEach(v=>ents.push(sporeVent(v[0],v[1],v[2])));
  CRATE62.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(sporeCamp1205('⛺ اردوگاه بلورروان'),
    sporeRuins1205('🏛 ویرانهٔ تالاربانان'),
    sporeShrine1205('✦ زیارتگاه بلور خوابیده'),
    sporeWatch1205('🛖 کلبهٔ دیده‌بانی برکهٔ بلور'));
 }};
const ROOT63=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onRoot63(px,py){for(let k=0;k<ROOT63.length-1;k++)
  if(distSeg(px,py,ROOT63[k],ROOT63[k+1])<74)return true;return false}
function blackRiver(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1300||vy+cam.viewH<1080)return;
  const g=x.createLinearGradient(0,1120,0,1270);
  g.addColorStop(0,'#17352e');g.addColorStop(.5,'#050d12');g.addColorStop(1,'#17352e');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,1142);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,1142+Math.sin(px*.005)*16);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1248+Math.sin(px*.004+2)*16);
  x.closePath();x.fill();
  x.strokeStyle='rgba(150,255,225,.58)';x.lineCap='round';
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?12:26);k++){ /* v1207 FPS river flow adapts */ const px=vx+((hash(k,63)*1600+T*118)%(cam.viewW+200))-100;
    const py=1164+hash(k,19)*68;x.lineWidth=4.4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+28,py-7+Math.sin(T*3+k)*4,px+58,py);x.stroke();
    x.fillStyle='rgba(225,255,244,.85)';x.beginPath();x.arc(px,py,2.8,0,7);x.fill()}
  for(let px=Math.floor(vx/(low1220?132:88))*(low1220?132:88);px<vx+cam.viewW+132;px+=(low1220?132:88)) /* v1224 lake edge rocks sparse under pressure */
   for(const by of[1134+Math.sin(px*.005)*16,1256+Math.sin(px*.004+2)*16]){
    if(Math.abs(px-1360)<142)continue;shadowE(px,by+11,42);
    x.fillStyle=hash(px,by)<.5?'#40544a':'#4d6254';x.beginPath();
    x.moveTo(px-44,by+13);x.lineTo(px-17,by-24-hash(px,by)*14);
    x.lineTo(px+18,by-28);x.lineTo(px+46,by+13);x.closePath();x.fill();
    x.fillStyle='#69c96f';x.beginPath();x.ellipse(px,by-19,28,8,0,0,7);x.fill()}}
function rootBridge63(){const on=Math.abs(hero.x-1360)<54&&hero.y>1090&&hero.y<1300;
  const sway=on?Math.sin(T*6)*2.6:Math.sin(T*1.3)*.9;
  return{y:1272,x:1360,f:()=>{
  for(const dy of[1128,1262]){shadowE(1360,dy+18,132);
    x.fillStyle='#26382e';x.beginPath();x.ellipse(1360,dy+7,136,34,0,0,7);x.fill();
    x.fillStyle='#3d5a43';x.beginPath();x.ellipse(1360,dy-2,116,24,0,0,7);x.fill()}
  x.strokeStyle='#2c2119';x.lineCap='round';
  for(let k=-2;k<3;k++){x.lineWidth=25-Math.abs(k)*3;x.beginPath();
    x.moveTo(1360+k*27,1284);x.quadraticCurveTo(1360+k*34+sway,1195,1360+k*25,1106);x.stroke();
    x.strokeStyle='rgba(105,201,111,.62)';x.lineWidth=6;x.beginPath();
    x.moveTo(1352+k*27,1268);x.quadraticCurveTo(1352+k*34+sway,1195,1352+k*25,1122);x.stroke();
    x.strokeStyle='#2c2119'}
  x.lineWidth=8;for(const sx of[1292,1428]){x.beginPath();x.moveTo(sx,1112);
    x.quadraticCurveTo(sx+sway*2,1195,sx,1278);x.stroke()}
  if(on)label(1360,1028,'🌿 پل ریشه‌ای رود سیاه','#d9ffe9',19,true);
 }}}
function rootCliff(){const on=onRoot63(hero.x,hero.y)&&hero.y<1050;
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,570);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#2c4438'],
               [574,788,1474,788,1374,590,674,590,'#385443'],
               [674,610,1374,610,1284,450,764,450,'#456552']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(190,255,225,.18)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+34);x.lineTo(t[6]+42,t[7]+34);
    x.closePath();x.fill()}
  x.fillStyle='#527a5e';x.beginPath();x.ellipse(1024,462,274,58,0,0,7);x.fill();
  /* thick living roots form the switchback handhold climb */
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=70;
  x.beginPath();x.moveTo(ROOT63[0][0],ROOT63[0][1]);
  for(const p of ROOT63.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='#5d4630';x.lineWidth=54;x.beginPath();
  x.moveTo(ROOT63[0][0],ROOT63[0][1]);
  for(const p of ROOT63.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(150,255,225,.62)';x.lineWidth=5;x.setLineDash([18,22]);
  x.beginPath();x.moveTo(ROOT63[0][0],ROOT63[0][1]);
  for(const p of ROOT63.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=ROOT63[seg][0]+(ROOT63[seg+1][0]-ROOT63[seg][0])*u+(k%2?76:-76);
    const py=ROOT63[seg][1]+(ROOT63[seg+1][1]-ROOT63[seg][1])*u;
    x.strokeStyle='#2c2119';x.lineWidth=17;x.beginPath();
    x.moveTo(px,py+28);x.quadraticCurveTo(px+(k%2?-34:34),py-18,px+(k%2?-58:58),py-52);x.stroke();
    x.fillStyle='rgba(190,255,225,.9)';x.beginPath();
    x.arc(px+(k%2?-58:58),py-54,6,0,7);x.fill();
    x.fillStyle='#69c96f';x.beginPath();x.ellipse(px,py-34,18,8,k,0,7);x.fill()}
  x.strokeStyle='#2c2119';x.lineWidth=9;x.beginPath();
  x.moveTo(1160,462);x.lineTo(1160,332);x.stroke();
  const wav=Math.sin(T*4.2)*7;
  x.fillStyle='#35c9a7';x.beginPath();x.moveTo(1160,334);
  x.quadraticCurveTo(1216,324+wav,1256,340+wav);x.lineTo(1160,368);x.closePath();x.fill();
  if(on){for(let k=0;k<6;k++){const dy=((T*84+k*39)%92);
      x.fillStyle='rgba(220,255,240,.68)';x.beginPath();
      x.arc(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,3.4,0,7);x.fill()}
    label(1024,302,'🧗 بالا رفتن از ریشه‌های غول‌پیکر','#d9ffe9',19,true)}
 }}}
/* v1207 Glowing Mushroom Forest root climb main environment:
   switchback root climb with handholds and root bridge over
   the black river kept; root-farers camp, river-keepers
   ruins, giant-root shrine and river watch hut, dense
   glowing mushrooms, willows, root rocks, glow crystals,
   lanterns and vents as separate depth entities with
   foundation, contact shadow and exact footprint. Climb
   centre, summit, bridge centre and branch-path centres
   stay open; cliff beside the climb, river beside the
   bridge, vents and landmarks closed.
   Detail/particles view only for FPS. */
function richRootDetail1207(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1207 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1180,1720],[1360,1640],[1360,1480],[1360,1340]]);
  ashPathStones(cam,[[1360,1090],[1200,1070],[1024,1060]]);
  ashPathStones(cam,[[1024,470],[1024,390]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1330],[360,1420]]);
  ashPathStones(cam,[[1690,1330],[1690,1420]]);
  ashPathStones(cam,[[360,620]]);
  ashPathStones(cam,[[1690,700]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+701,gy/s+707),px=gx+26+h*92,py=gy+28+hash(gy,gx+419)*86;
    if(py>1090&&py<1290)continue; /* black river owns the band */
    if(py>430&&py<1070&&px>440&&px<1610)continue; /* root cliff owns the middle */
    if(h<.30){x.fillStyle='rgba(72,150,116,.55)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,255,225,.7)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle='#e4d8b8';x.fillRect(mx-3,my-14-k%2*6,6,14+k%2*6);
        x.fillStyle=k%2?'#35c9a7':'#8d6be8';x.beginPath();
        x.ellipse(mx,my-16-k%2*6,13,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(245,255,248,.92)';x.beginPath();
        x.arc(mx-4,my-20-k%2*6,2.4,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(105,201,111,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(42,92,72,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(101,217,189,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(234,255,244,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}}
    else{x.strokeStyle='rgba(170,255,225,.6)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* root motes, view only */
    const px=vx+((hash(k,719)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,727)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,255,225,.55)':'rgba(226,212,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}const MUSH1207=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1120,1840,.7],
 [1520,1840,.75],[1740,1840,.85],[700,1760,.6],[1600,1760,.6]];
const WILLOWS1207=[[220,900,.8],[1830,900,.8],[220,1080,.7],
 [1830,1080,.7],[620,360,.7],[1420,360,.7]];
const ROCKS1207=[[300,820,.6],[1740,820,.6],[300,1080,.6],[1740,1080,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [360,700,.55],[1740,700,.6],[640,1760,.5],[1520,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1207=[[1240,1700],[1480,1700],[1240,1420],[1480,1420],
 [1240,1300],[1480,1300],[1240,1090],[1480,1090],[900,1090],[1150,1090],
 [360,700],[1690,700]];
const CRYSTALS1207=[[620,1480,.95],[1528,1480,.9],[300,600,.85],
 [1750,660,.85],[300,960,.7],[1750,960,.7],[360,820,.8],[1690,820,.8]];
const CRATE1207=[[840,1760],[1210,1760],[620,1500],[1440,1500]];
const VENTS1207=[[620,1340,2.2],[1450,1340,4.1],[420,560,1.3],[360,1080,5.2]];
AREAS.z6_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>1132&&py<1258&&Math.abs(px-1360)>48)return true; /* river beside bridge */
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298;
    if(!onRoot63(px,py)&&!top)return true; /* cliff beside climb */
  }
  for(const t of MUSH1207)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  for(const t of WILLOWS1207)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1207)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1207)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1207)if(dist(px,py,l[0],l[1])<20)return true;
  for(const v of VENTS1207)if(dist(px,py,v[0],v[1])<46)return true;
  for(const c of CRATE1207)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#263f36','rgba(72,150,116,.5)','rgba(42,92,72,.58)',
    (px,py)=>py>440&&py<1280);
  blackRiver(cam);richRootDetail1207(cam);sporeDrift(cam,63);
  ents.push(rootCliff(),rootBridge63(),
    signPost(1180,1360,'رودخانهٔ زیرزمینی سیاه — پل ریشه‌ای ↑'),
    signPost(900,1090,'از ریشه‌ها بالا برو ↑'),
    signPost(760,1760,'اردوگاه ریشه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ رودبانان →'),
    signPost(360,620,'زیارتگاه ریشهٔ غول‌پیکر ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی رود سیاه ↑'));
  MUSH1207.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*1.37+621)));
  WILLOWS1207.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.3+27)));
  ROCKS1207.forEach((r,k)=>ents.push(rootRock(r[0],r[1],r[2],k+631)));
  CRYSTALS1207.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.5+33)));
  LANTERNS1207.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+159)));
  VENTS1207.forEach(v=>ents.push(sporeVent(v[0],v[1],v[2])));
  CRATE1207.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(sporeCamp1205('⛺ اردوگاه ریشه‌روان'),
    sporeRuins1205('🏛 ویرانهٔ رودبانان'),
    sporeShrine1205('✦ زیارتگاه ریشهٔ غول‌پیکر'),
    sporeWatch1205('🛖 کلبهٔ دیده‌بانی رود سیاه'));
 }};
const CAVE64=[[220,1290,1400,1360],[648,1010,1828,1080],[220,730,1400,800]];
function caveWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=92+hash(px,w[1])*118;
    x.fillStyle=hash(px,9)<.5?'#40544a':'#4d6254';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(190,255,225,.24)';x.fillRect(px,w[3]-h,72,14);
    x.strokeStyle='rgba(16,34,30,.68)';x.lineWidth=3.4;
    x.strokeRect(px+3,w[3]-h+18,66,38);x.strokeRect(px+3,w[3]-48,66,42);
    x.fillStyle='#69c96f';x.beginPath();x.ellipse(px+36,w[3]-h-4,34,10,0,0,7);x.fill();
    x.fillStyle='rgba(190,255,225,.92)';
    for(const d of[[18,-h+42],[54,-h+76],[34,-28]]){x.beginPath();
      x.moveTo(px+d[0]-7,w[3]+d[1]);x.lineTo(px+d[0],w[3]+d[1]-34);
      x.lineTo(px+d[0]+7,w[3]+d[1]);x.closePath();x.fill()}
    x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=7;
    x.beginPath();x.moveTo(px+12,w[3]-h+8);
    x.quadraticCurveTo(px+40,w[3]-h+62,px+24,w[3]-8);x.stroke()}
}}}
function glowPool64(px,py,rx,seed){return{y:py+rx*.4,x:px,f:()=>{
  shadowE(px,py+rx*.42,rx+16);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(px,py,rx+20,rx*.54+12,0,0,7);x.fill();
  if(lowPerf1208())x.fillStyle='#1d6b5d'; /* v1208 FPS flat pool */
  else{const g=x.createRadialGradient(px-rx*.3,py-12,8,px,py,rx);
  g.addColorStop(0,'#65d9bd');g.addColorStop(.62,'#1d6b5d');g.addColorStop(1,'#0d2f31');
  x.fillStyle=g}x.beginPath();x.ellipse(px,py,rx,rx*.5,0,0,7);x.fill();
  x.strokeStyle='rgba(220,255,244,.62)';x.lineWidth=3.4;
  for(let k=0;k<3;k++){const ph=(T*.36+k*.33+seed)%1;
    x.beginPath();x.ellipse(px+Math.sin(seed+k*4)*rx*.36,py,12+ph*rx*.55,4+ph*rx*.2,0,0,7);x.stroke()}
  for(let k=0;k<4;k++){const rise=((T*40+seed*37+k*23)%78);
    x.fillStyle='rgba(220,255,240,.82)';x.beginPath();
    x.arc(px+Math.sin(seed+k*6+T)*rx*.55,py-14-rise,2.8,0,7);x.fill()}
}}}
function caveMouth64(){const inside=Math.abs(hero.x-1024)<150&&hero.y>430&&hero.y<700;
  return{y:650,x:1024,f:()=>{
  shadowE(1024,642,300);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(1024,626,304,72,0,0,7);x.fill();
  x.fillStyle='#40544a';x.beginPath();
  x.moveTo(716,642);x.quadraticCurveTo(742,390,1024,330);
  x.quadraticCurveTo(1306,390,1332,642);x.closePath();x.fill();
  x.fillStyle='#4d6254';x.beginPath();
  x.moveTo(760,642);x.quadraticCurveTo(786,424,1024,372);
  x.quadraticCurveTo(1262,424,1288,642);x.closePath();x.fill();
  if(lowPerf1208())x.fillStyle='#123f3a'; /* v1208 FPS flat cave mouth */
  else{const g=x.createRadialGradient(1024,540,12,1024,540,190);
  g.addColorStop(0,'#65d9bd');g.addColorStop(.48,'#123f3a');g.addColorStop(1,'#050d12');
  x.fillStyle=g}x.beginPath();
  x.moveTo(872,642);x.quadraticCurveTo(888,452,1024,420);
  x.quadraticCurveTo(1160,452,1176,642);x.closePath();x.fill();
  x.fillStyle='rgba(190,255,225,.92)';
  for(let k=0;k<9;k++){const px=884+k*35,h=54+hash(k,64)*72;
    x.beginPath();x.moveTo(px-13,438+Math.abs(k-4)*8);x.lineTo(px,438+h+Math.abs(k-4)*8);
    x.lineTo(px+13,438+Math.abs(k-4)*8);x.closePath();x.fill()}
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=18;
  for(const side of[-1,1]){x.beginPath();x.moveTo(1024+side*286,642);
    x.quadraticCurveTo(1024+side*238,470,1024+side*118,398);x.stroke()}
  x.fillStyle='#69c96f';
  for(let k=0;k<11;k++){const a=k/10*Math.PI;
    x.beginPath();x.ellipse(1024-Math.cos(a)*252,560-Math.sin(a)*196,22,9,a,0,7);x.fill()}
  if(inside)label(1024,300,'🕳️ غار نورانی قارچ‌های غول‌پیکر','#d9ffe9',20,true);
 }}}
/* v1208 Glowing Mushroom Forest glowing cave main environment:
   cave maze walls with alternating east/west/east gaps, cave
   mouth and both glowing pools kept; cave-farers camp,
   pool-keepers ruins, cave-mouth shrine and pool watch hut,
   dense glowing mushrooms, willows, root rocks, glow
   crystals, lanterns and vents as separate depth entities
   with foundation, contact shadow and exact footprint.
   Maze gap centres, cave-mouth centre and branch-path
   centres stay open; walls, pools, mouth sides, vents and
   landmarks closed. Detail/particles view only for FPS. */
const POOL64=[[520,960,104],[1540,620,96]];
function richCaveDetail1208(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1208 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1300,1600],[1600,1460],[1600,1325]]);
  ashPathStones(cam,[[1600,1180],[1200,1180],[800,1180],[430,1080],[430,900]]);
  ashPathStones(cam,[[430,880],[900,880],[1400,880],[1600,800],[1600,700],[1350,660],[1024,660]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,620]]);
  ashPathStones(cam,[[1690,620]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+761,gy/s+767),px=gx+26+h*92,py=gy+28+hash(gy,gx+449)*86;
    if(CAVE64.some(w=>px>w[0]-30&&px<w[2]+30&&py>w[1]-30&&py<w[3]+30))continue; /* cave walls own their bands */
    if(POOL64.some(q=>dist(px,py,q[0],q[1])<150))continue; /* pools own their water */
    if(px>680&&px<1370&&py>300&&py<690)continue; /* cave mouth owns the north centre */
    if(h<.30){x.fillStyle='rgba(72,150,116,.55)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,255,225,.7)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle='#e4d8b8';x.fillRect(mx-3,my-14-k%2*6,6,14+k%2*6);
        x.fillStyle=k%2?'#35c9a7':'#8d6be8';x.beginPath();
        x.ellipse(mx,my-16-k%2*6,13,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(245,255,248,.92)';x.beginPath();
        x.arc(mx-4,my-20-k%2*6,2.4,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(105,201,111,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(42,92,72,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(101,217,189,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(234,255,244,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(170,255,225,.6)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* cave motes, view only */
    const px=vx+((hash(k,773)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,787)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,255,225,.55)':'rgba(226,212,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const MUSH1208=[[220,300,.9],[620,240,.8],[1420,240,.85],[1880,300,.9],
 [240,620,.8],[1880,760,.8],[240,1180,.7],[1830,1180,.7],
 [240,880,.65],[1830,880,.65],[700,1180,.65],[1350,1180,.65],
 [700,880,.6],[1350,880,.6],[220,1420,.75],[1830,1420,.75],
 [220,1520,.85],[1880,1520,.85],[360,1840,.8],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [700,1760,.6],[1350,1760,.6]];
const WILLOWS1208=[[180,1040,.75],[1880,1040,.75],[620,360,.7],
 [1420,360,.7],[180,1320,.7],[1880,1320,.7]];
const ROCKS1208=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,240,.55],[1290,240,.55],
 [420,700,.55],[1630,700,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1208=[[900,1700],[1150,1700],[1450,1460],[1750,1460],
 [1750,1180],[1450,1180],[980,1240],[300,1040],[300,880],[760,880],
 [1450,880],[1750,760]];
const CRYSTALS1208=[[620,1480,.95],[1428,1480,.9],[340,560,.85],
 [1750,560,.85],[360,1120,.7],[1750,1120,.7],[640,820,.8],[1410,820,.8]];
const CRATE1208=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1208=[[620,1400,2.2],[1450,1400,4.1],[620,620,1.3],[1500,900,5.2]];
AREAS.z6_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  for(const w of CAVE64)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  if(px>716&&px<1332&&py>330&&py<650&&Math.abs(px-1024)>104)return true;
  for(const q of POOL64)if(dist(px,py,q[0],q[1])<q[2]*.82)return true;
  for(const t of MUSH1208)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  for(const t of WILLOWS1208)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1208)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1208)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1208)if(dist(px,py,l[0],l[1])<20)return true;
  for(const v of VENTS1208)if(dist(px,py,v[0],v[1])<46)return true;
  for(const c of CRATE1208)if(dist(px,py,c[0],c[1])<58)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>150&&py<514)return true; /* watch hut, clear of east pool */
  return false},
 draw(cam,ents){groundGen(cam,'#223a31','rgba(64,138,106,.5)','rgba(36,82,64,.58)',
    (px,py)=>py<1390); /* maze route stones below, never through walls */
  richCaveDetail1208(cam);sporeDrift(cam,64);
  CAVE64.forEach(w=>ents.push(caveWall(w)));
  POOL64.forEach((q,k)=>ents.push(glowPool64(q[0],q[1],q[2],k*2.3)));
  ents.push(caveMouth64(),
    signPost(900,1460,'غار نورانی — از شکاف‌های دیوار رد شو ↑'),
    signPost(1600,1460,'شکاف شرقی غار ↑'),
    signPost(360,1040,'شکاف غربی غار ↑'),
    signPost(760,1760,'اردوگاه غارروان ←'),
    signPost(1240,1760,'ویرانهٔ برکه‌بانان →'),
    signPost(360,620,'زیارتگاه دهانهٔ غار ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی برکهٔ نورانی ↑'));
  MUSH1208.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*1.37+721)));
  WILLOWS1208.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.3+37)));
  ROCKS1208.forEach((r,k)=>ents.push(rootRock(r[0],r[1],r[2],k+731)));
  CRYSTALS1208.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.5+43)));
  LANTERNS1208.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+169)));
  VENTS1208.forEach(v=>ents.push(sporeVent(v[0],v[1],v[2])));
  CRATE1208.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(sporeCamp1205('⛺ اردوگاه غارروان'),
    sporeRuins1205('🏛 ویرانهٔ برکه‌بانان'),
    sporeShrine1205('✦ زیارتگاه دهانهٔ غار'),
    sporeWatch1205('🛖 کلبهٔ دیده‌بانی برکهٔ نورانی',-90));
 }};
const WALL65=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function mushroomWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=72+hash(px,w[1])*104;
    x.fillStyle=hash(px,9)<.5?'#40544a':'#4d6254';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(190,255,225,.24)';x.fillRect(px,w[3]-h,72,13);
    x.strokeStyle='rgba(16,34,30,.66)';x.lineWidth=3.2;
    x.strokeRect(px+3,w[3]-h+17,66,36);x.strokeRect(px+3,w[3]-47,66,41);
    x.fillStyle='#1d6b5d';x.beginPath();x.ellipse(px+36,w[3]-h-5,42,14,0,0,7);x.fill();
    x.fillStyle='#35c9a7';x.beginPath();
    x.moveTo(px-8,w[3]-h-5);x.quadraticCurveTo(px+36,w[3]-h-54,px+80,w[3]-h-5);
    x.quadraticCurveTo(px+36,w[3]-h+9,px-8,w[3]-h-5);x.closePath();x.fill();
    x.fillStyle='rgba(245,255,248,.92)';
    for(const d of[[14,-h-24,7],[48,-h-34,6]]){x.beginPath();
      x.ellipse(px+d[0],w[3]+d[1],d[2],d[2]*.46,-.25,0,7);x.fill()}
    x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=7;
    x.beginPath();x.moveTo(px+13,w[3]-h+8);
    x.quadraticCurveTo(px+40,w[3]-h+58,px+24,w[3]-8);x.stroke()}
}}}
function mushroomPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#3d5a43';x.beginPath();x.ellipse(px,py+2,54*s,17*s,0,0,7);x.fill();
  x.fillStyle='#40544a';x.fillRect(px-35*s,py-178*s,70*s,184*s);
  x.fillStyle='rgba(190,255,225,.3)';x.fillRect(px-35*s,py-178*s,21*s,184*s);
  x.fillStyle='#2c4438';x.fillRect(px-49*s,py-200*s,98*s,29*s);
  x.fillRect(px-49*s,py-18*s,98*s,25*s);
  x.strokeStyle='rgba(16,34,30,.66)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-35*s,py-(142-k*36)*s);
    x.lineTo(px+35*s,py-(142-k*36)*s);x.stroke()}
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=8*s;
  x.beginPath();x.moveTo(px-28*s,py-190*s);
  x.quadraticCurveTo(px+30*s,py-96*s,px-14*s,py-14*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.8+seed);
  const g=x.createRadialGradient(px,py-228*s,3,px,py-228*s,62*s);
  g.addColorStop(0,'rgba(190,255,225,'+(.55+.3*f)+')');g.addColorStop(1,'rgba(120,255,210,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-228*s,62*s,0,7);x.fill();
  x.fillStyle='#1d6b5d';x.beginPath();x.ellipse(px,py-204*s,58*s,18*s,0,0,7);x.fill();
  x.fillStyle='#35c9a7';x.beginPath();
  x.moveTo(px-60*s,py-204*s);x.quadraticCurveTo(px,py-262*s,px+60*s,py-204*s);
  x.quadraticCurveTo(px,py-186*s,px-60*s,py-204*s);x.closePath();x.fill();
  x.fillStyle='rgba(245,255,248,.92)';
  for(const d of[[-28,-226,9],[18,-240,8],[38,-216,7]]){x.beginPath();
    x.ellipse(px+d[0]*s,py+d[1]*s,d[2]*s,d[2]*.46*s,-.25,0,7);x.fill()}
}}}
function motherArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,346);
  x.fillStyle='#26382e';x.beginPath();x.ellipse(1024,574,348,128,0,0,7);x.fill();
  const g=x.createRadialGradient(1024,574,20,1024,574,334);
  g.addColorStop(0,'#dfffee');g.addColorStop(.55,'#3fae91');g.addColorStop(1,'#123f3a');
  x.fillStyle=g;x.beginPath();x.ellipse(1024,574,326,116,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,306,106,0,0,7);x.stroke();
  x.strokeStyle='rgba(240,255,248,.78)';x.lineCap='round';
  for(let arm=0;arm<3;arm++){x.lineWidth=6-arm;x.beginPath();
    for(let k=0;k<=42;k++){const t=k/42,ang=arm*2.1+t*5.4-T*1.35;
      const rr=26+t*262,ox=1024+Math.cos(ang)*rr,oy=574+Math.sin(ang)*rr*.36;
      if(k===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}x.stroke()}
  x.strokeStyle='rgba(190,255,225,.66)';x.lineWidth=4.4;
  for(let k=0;k<3;k++){const ph=(T*.4+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,44+ph*252,16+ph*84,0,0,7);x.stroke()}
  /* giant dark-light cap canopy behind the mother throne */
  const sway=Math.sin(T*1.2)*6;
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=34;
  for(const side of[-1,1]){x.beginPath();x.moveTo(1024+side*104,536);
    x.quadraticCurveTo(1024+side*172,398,1024+side*62,302);x.stroke();
    x.lineWidth=15;x.beginPath();x.moveTo(1024+side*138,448);
    x.quadraticCurveTo(1024+side*218,386,1024+side*196,300);x.stroke();x.lineWidth=34}
  const cg=x.createLinearGradient(806+sway,252,1242+sway,470);
  cg.addColorStop(0,'#8d6be8');cg.addColorStop(.48,'#174f4a');cg.addColorStop(1,'#35c9a7');
  x.fillStyle='#102d2a';x.beginPath();x.ellipse(1024+sway,430,224,58,0,0,7);x.fill();
  x.fillStyle=cg;x.beginPath();
  x.moveTo(800+sway,430);x.quadraticCurveTo(866+sway,252,1024+sway,238);
  x.quadraticCurveTo(1182+sway,252,1248+sway,430);
  x.quadraticCurveTo(1024+sway,492,800+sway,430);x.closePath();x.fill();
  x.strokeStyle='rgba(240,255,248,.72)';x.lineWidth=4;
  for(let k=-5;k<6;k++){x.beginPath();x.moveTo(1024+sway,452);
    x.lineTo(1024+k*40+sway,430-Math.abs(k)*4);x.stroke()}
  x.fillStyle='rgba(245,255,248,.94)';
  for(const d of[[-142,356,24],[-54,302,18],[58,326,28],[148,382,17],[0,382,14]]){
    x.beginPath();x.ellipse(1024+d[0]+sway,d[1],d[2],d[2]*.46,-.25,0,7);x.fill()}
  x.fillStyle='#2c4438';x.fillRect(956,460,136,84);
  x.fillStyle='#527a5e';x.fillRect(956,460,136,18);
  x.fillStyle='#69c96f';x.fillRect(950,450,148,13);
  const f=.5+.5*Math.sin(T*3.1);
  const hg=x.createRadialGradient(1024,498,3,1024,498,60);
  hg.addColorStop(0,'rgba(190,255,225,'+(.62+.3*f)+')');hg.addColorStop(1,'rgba(120,255,210,0)');
  x.fillStyle=hg;x.beginPath();x.arc(1024,498,60,0,7);x.fill();
  x.fillStyle='#eafff4';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(240,255,248,.88)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,36+Math.sin(T*3.1)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,196,'👑 قلب تاریکی نورانی — قارچ‌مادر تاریک‌نور','#d9ffe9',20,true);
}}}

/* v1209 Glowing Mushroom Forest dark-light mother boss arena
   main environment: spore-spiral arena floor, giant dark-light
   cap canopy, mother throne, mushroom walls and pillars kept;
   mother-farers camp, heart-keepers ruins, dark-light shrine
   and heart watch hut, dense glowing mushrooms, willows, root
   rocks, glow crystals, lanterns and vents as separate depth
   entities with foundation, contact shadow and exact footprint.
   Wall gaps, arena south and branch-path centres stay open;
   walls, pillars, throne, boss, vents and landmarks closed.
   Detail/particles view only for FPS. Visible designed boss
   beside the throne, exact name + health, never name-only. */
function motherBossGuardian1209(){
  return{y:560,x:1340,f:()=>{
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(6,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richMotherDetail1209(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1209 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1180],[1024,980],[1024,860]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1080],[360,1240]]);
  ashPathStones(cam,[[1690,1080],[1690,1240]]);
  ashPathStones(cam,[[360,760],[360,620]]);
  ashPathStones(cam,[[1690,640]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+811,gy/s+821),px=gx+26+h*92,py=gy+28+hash(gy,gx+491)*86;
    if(((px-1024)/370)**2+((py-574)/155)**2<1)continue; /* arena floor owns the centre */
    if(WALL65.some(w=>px>w[0]-30&&px<w[2]+30&&py>w[1]-24&&py<w[3]+24))continue;
    if(h<.30){x.fillStyle='rgba(72,150,116,.55)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(190,255,225,.7)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle='#e4d8b8';x.fillRect(mx-3,my-14-k%2*6,6,14+k%2*6);
        x.fillStyle=k%2?'#35c9a7':'#8d6be8';x.beginPath();
        x.ellipse(mx,my-16-k%2*6,13,6,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(245,255,248,.92)';x.beginPath();
        x.arc(mx-4,my-20-k%2*6,2.4,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(105,201,111,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(42,92,72,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#40544a':'#4d6254';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(101,217,189,.95)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(234,255,244,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(170,255,225,.6)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* mother motes, view only */
    const px=vx+((hash(k,829)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,839)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(190,255,225,.55)':'rgba(226,212,255,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const MUSH1209=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,720,.65],[1790,720,.65],[240,1240,.8],[1808,1240,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const WILLOWS1209=[[220,900,.8],[1830,900,.8],[220,1180,.7],
 [1830,1180,.7],[620,360,.7],[1420,360,.7]];
const ROCKS1209=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,720,.55],[1630,720,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1209=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[640,1400],[1410,1400],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1209=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[620,1080,.8],[1428,1080,.8]];
const CRATE1209=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1209=[[520,1480,2.4],[1520,1480,4.6],[620,620,1.3],[1450,900,5.2]];
const PIL65=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
const MUSH65=[[340,1540,1.05],[1700,1540,1],[360,440,.9],[1690,440,.9]];
const CRY65=[[760,1120,.85],[1290,1120,.85]];
AREAS.z6_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL65)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL65)if(dist(px,py,p[0],p[1])<48*p[2])return true;
  if(dist(px,py,1024,498)<74)return true;
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  for(const t of MUSH1209)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  for(const t of WILLOWS1209)if(dist(px,py,t[0],t[1])<38*t[2])return true;
  for(const r of ROCKS1209)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1209)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1209)if(dist(px,py,l[0],l[1])<20)return true;
  for(const v of VENTS1209)if(dist(px,py,v[0],v[1])<46)return true;
  for(const c of CRATE1209)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of CRY65)if(dist(px,py,c[0],c[1])<45*c[2])return true;
  for(const t of MUSH65)if(dist(px,py,t[0],t[1])<40*t[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#223a31','rgba(64,138,106,.5)','rgba(36,82,64,.58)',null);
  richMotherDetail1209(cam);sporeDrift(cam,65);
  WALL65.forEach(w=>ents.push(mushroomWall(w)));
  PIL65.forEach((p,k)=>ents.push(mushroomPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(motherArena(),motherBossGuardian1209(),
    signPost(900,1460,'قلب تاریکی نورانی — میدان قارچ‌مادر ↑'),
    signPost(1240,1080,'حلقهٔ هاگ نورانی ↑'),
    signPost(760,1760,'اردوگاه مادرروان ←'),
    signPost(1240,1760,'ویرانهٔ قلب‌بانان →'),
    signPost(360,620,'زیارتگاه تاریکی نورانی ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی قلب ↑'));
  MUSH1209.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*1.37+821)));
  WILLOWS1209.forEach((t,k)=>ents.push(willow(t[0],t[1],t[2],k*2.3+47)));
  ROCKS1209.forEach((r,k)=>ents.push(rootRock(r[0],r[1],r[2],k+831)));
  CRYSTALS1209.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.5+53)));
  LANTERNS1209.forEach((l,k)=>ents.push(lanternPost(l[0],l[1],k*1.7+179)));
  VENTS1209.forEach(v=>ents.push(sporeVent(v[0],v[1],v[2])));
  CRATE1209.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  CRY65.forEach((c,k)=>ents.push(glowCrystal(c[0],c[1],c[2],k*2.6+14)));
  MUSH65.forEach((t,k)=>ents.push(glowMushroom(t[0],t[1],t[2],k*3.4+15)));
  ents.push(sporeCamp1205('⛺ اردوگاه مادرروان'),
    sporeRuins1205('🏛 ویرانهٔ قلب‌بانان'),
    sporeShrine1205('✦ زیارتگاه تاریکی نورانی'),
    sporeWatch1205('🛖 کلبهٔ دیده‌بانی قلب'));
 }};
/* v1169 region7 Ruined Clock City all5: rotating gear bridge,
   rooftop planks over time-dust alleys, pendulum stepping over the
   dead-gear market pit, inverted clocktower climb, city-clock heart
   boss arena. Every gear/house/stall/lamp/pillar is its own depth
   entity with foundation, contact shadow and exact footprint. */
function timeDust(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  const low1210=typeof perfScale!=='undefined'&&perfScale<.62; /* v1210 FPS: time dust view-only, flat under pressure */
  for(let k=0;k<(low1210?10:24);k++){const px=vx+((hash(k,seed)*1700+T*(26+hash(k,seed+2)*38))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+Math.sin(T*1.15+k)*30+T*14)%(cam.viewH+140))-70;
    const ph=.5+.5*Math.sin(T*2.5+k*2.1),r=2+ph*4;
    if(low1210){x.fillStyle='rgba(255,226,160,.35)';x.beginPath();x.arc(px,py,r*2.2,0,7);x.fill()}
    else{const g=x.createRadialGradient(px,py,1,px,py,r*4.2);
    g.addColorStop(0,'rgba(255,226,160,'+(.42+.32*ph)+')');
    g.addColorStop(1,'rgba(210,160,80,0)');
    x.fillStyle=g;x.beginPath();x.arc(px,py,r*4.2,0,7);x.fill()}
    x.fillStyle='rgba(255,244,205,.9)';x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.strokeStyle='rgba(255,214,140,.3)';x.lineCap='round';x.lineWidth=2.6;
  for(let k=0;k<(low1210?4:12);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*2.8+k*1.8);
    x.beginPath();x.moveTo(px-18-ph*16,py);
    x.quadraticCurveTo(px,py-11-ph*9,px+18+ph*16,py);x.stroke()}}
function drawGearShape(px,py,r,rot,body,rim){x.save();x.translate(px,py);x.rotate(rot);
  const low1211=typeof perfScale!=='undefined'&&perfScale<.62; /* v1211 live v1210 FPS2-6 root: every clock tree/rock/house/lamp draws several 12-tooth gears; under pressure 6 teeth + 3 spokes keep the gear read at half the path ops */
  x.fillStyle=body;
  for(let k=0;k<12;k+=low1211?2:1){x.save();x.rotate(k*Math.PI/6);
    x.fillRect(-r*.14,-r*1.16,r*.28,r*.3);x.restore()}
  x.beginPath();x.arc(0,0,r,0,7);x.fill();
  x.fillStyle=rim;x.beginPath();x.arc(0,0,r*.78,0,7);x.fill();
  x.fillStyle=body;x.beginPath();x.arc(0,0,r*.62,0,7);x.fill();
  x.strokeStyle=rim;x.lineCap='round';x.lineWidth=r*.15;
  for(let k=0;k<6;k+=low1211?2:1){const a=k*Math.PI/3;x.beginPath();
    x.moveTo(Math.cos(a)*r*.18,Math.sin(a)*r*.18);
    x.lineTo(Math.cos(a)*r*.58,Math.sin(a)*r*.58);x.stroke()}
  x.fillStyle='#2c2119';x.beginPath();x.arc(0,0,r*.2,0,7);x.fill();
  x.fillStyle='#e8cf9e';x.beginPath();x.arc(0,0,r*.1,0,7);x.fill();x.restore()}
function gearPile(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,66*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+9,68*s,22*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+2,55*s,17*s,0,0,7);x.fill();
  drawGearShape(px-30*s,py-30*s,34*s,T*.35+seed,'#6e5636','#c9a44a');
  drawGearShape(px+28*s,py-44*s,42*s,-T*.28+seed*2,'#7d623c','#e0bc62');
  drawGearShape(px+2*s,py-92*s,30*s,T*.5+seed*3,'#5d4a30','#b98f3e');
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=8*s;
  x.beginPath();x.moveTo(px-48*s,py+12);x.quadraticCurveTo(px,py-28*s,px+50*s,py+10);x.stroke();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-154*s,'⚙️ چرخ‌دندهٔ مرده','#ffe9a8',18,true);
}}}
function ruinedClockHouse(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+14,92*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+9,96*s,27*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+2,82*s,21*s,0,0,7);x.fill();
  if(typeof perfScale!=='undefined'&&perfScale<.62)x.fillStyle='#857257'; /* v1211 FPS: house wall flat under pressure */
  else{const wg=x.createLinearGradient(px-72*s,py,px+72*s,py);
  wg.addColorStop(0,'#6b5b45');wg.addColorStop(.5,'#9a8464');wg.addColorStop(1,'#5d4e3a');
  x.fillStyle=wg}x.fillRect(px-72*s,py-150*s,144*s,158*s);
  x.strokeStyle='rgba(44,33,25,.62)';x.lineWidth=3.4;
  for(let k=0;k<5;k++){x.beginPath();x.moveTo(px-72*s,py-(28+k*30)*s);
    x.lineTo(px+72*s,py-(28+k*30)*s);x.stroke()}
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-(54-k*36)*s,py-150*s);
    x.lineTo(px-(54-k*36)*s,py+8*s);x.stroke()}
  /* broken roof, one slope fallen */
  x.fillStyle='#4e3a2c';x.beginPath();
  x.moveTo(px-88*s,py-148*s);x.lineTo(px-8*s,py-224*s);x.lineTo(px+30*s,py-190*s);
  x.lineTo(px+88*s,py-148*s);x.closePath();x.fill();
  x.fillStyle='#6e4f36';x.beginPath();
  x.moveTo(px-88*s,py-148*s);x.lineTo(px-8*s,py-224*s);x.lineTo(px+4*s,py-148*s);
  x.closePath();x.fill();
  x.strokeStyle='rgba(30,20,14,.65)';x.lineWidth=3;
  for(let k=0;k<5;k++){x.beginPath();x.moveTo(px-(72-k*18)*s,py-(154+k*12)*s);
    x.lineTo(px+(56-k*10)*s,py-(154+k*8)*s);x.stroke()}
  /* lit broken windows + door step */
  for(const d of[[-42,-104],[40,-104],[-42,-48]]){
    const f=.5+.5*Math.sin(T*2.4+seed+d[0]);
    x.fillStyle='#2c2119';x.fillRect(px+(d[0]-17)*s,py+(d[1]-24)*s,34*s,48*s);
    x.fillStyle='rgba(255,205,110,'+(.55+.35*f)+')';
    x.fillRect(px+(d[0]-12)*s,py+(d[1]-19)*s,24*s,38*s);
    x.strokeStyle='#2c2119';x.lineWidth=3;
    x.beginPath();x.moveTo(px+d[0]*s,py+(d[1]-19)*s);x.lineTo(px+d[0]*s,py+(d[1]+19)*s);x.stroke()}
  x.fillStyle='#33261c';x.fillRect(px+18*s,py-58*s,42*s,66*s);
  x.fillStyle='#c9a44a';x.beginPath();x.arc(px+50*s,py-26*s,4*s,0,7);x.fill();
  x.fillStyle='#857257';x.beginPath();x.ellipse(px+39*s,py+13*s,34*s,11*s,0,0,7);x.fill();
  /* small wall clock with living hands */
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(px,py-126*s,27*s,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=5*s;x.beginPath();x.arc(px,py-126*s,27*s,0,7);x.stroke();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=4*s;
  x.beginPath();x.moveTo(px,py-126*s);
  x.lineTo(px+Math.cos(T*.7+seed)*18*s,py-126*s+Math.sin(T*.7+seed)*18*s);x.stroke();
  x.lineWidth=3*s;x.beginPath();x.moveTo(px,py-126*s);
  x.lineTo(px+Math.cos(T*4.2+seed)*22*s,py-126*s+Math.sin(T*4.2+seed)*22*s);x.stroke();
  drawGearShape(px-66*s,py-18*s,20*s,T*.6+seed,'#6e5636','#c9a44a');
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-262*s,'🏚️ خانهٔ ساعت شکسته','#ffe9a8',18,true);
}}}
function clockLamp(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+11,44);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+6,48,18,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py,38,14,0,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=10;
  x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.sin(T*1.4+seed)*4,py-92,px,py-176);x.stroke();
  drawGearShape(px,py-96,24,T*.8+seed,'#6e5636','#c9a44a');
  const f=.5+.5*Math.sin(T*3+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){ /* v1211 FPS: lamp glow flat under pressure, no per-lantern gradient */
    x.fillStyle='rgba(255,220,150,.28)';x.beginPath();x.arc(px,py-202,52,0,7);x.fill()}
  else{const g=x.createRadialGradient(px,py-202,3,px,py-202,66);
  g.addColorStop(0,'rgba(255,220,150,'+(.55+.32*f)+')');g.addColorStop(1,'rgba(255,180,80,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-202,66,0,7);x.fill()}
  x.fillStyle='#2c2119';x.fillRect(px-24,py-232,48,58);
  x.fillStyle='rgba(255,226,160,.95)';x.fillRect(px-17,py-225,34,44);
  x.fillStyle='#4e3a2c';x.beginPath();x.moveTo(px-32,py-232);x.lineTo(px,py-262);
  x.lineTo(px+32,py-232);x.closePath();x.fill();
}}}
function gearChasm(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1210||vy+cam.viewH<870)return;
  const g=x.createLinearGradient(0,900,0,1180);
  g.addColorStop(0,'#4a3d2e');g.addColorStop(.5,'#171008');g.addColorStop(1,'#4a3d2e');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,918);
  for(let px=vx;px<=vx+cam.viewW;px+=84)x.lineTo(px,918+Math.sin(px*.005)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=84)x.lineTo(px,1162+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/170)*170;px<vx+cam.viewW+170;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?340:170)){ /* v1210 FPS chasm gears adapt */
    if(Math.abs(px-1024)<190)continue;
    drawGearShape(px,1052+Math.sin(px*.01)*26,54,T*.32+px*.02,'#4e3d28','#8a6c3c');
    drawGearShape(px+82,1018+Math.cos(px*.008)*22,34,-T*.44+px*.03,'#5d4a30','#a37f42')}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=((typeof perfScale!=='undefined'&&perfScale<.62)?176:88))
   for(const by of[910+Math.sin(px*.005)*20,1170+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<158)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#6b5b45':'#7d6a4e';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#c9a44a';x.beginPath();x.ellipse(px,by-20,29,9,0,0,7);x.fill()}}
function gearBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*6.2)*2.8:Math.sin(T*1.35)*1;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+22,156);
    x.fillStyle='#3a3128';x.beginPath();x.ellipse(1024,dy+10,160,40,0,0,7);x.fill();
    x.fillStyle='#574a38';x.beginPath();x.ellipse(1024,dy-1,138,28,0,0,7);x.fill();
    for(const px of[914,1134]){shadowE(px,dy+15,42);
      x.fillStyle='#6b5b45';x.fillRect(px-24,dy-92,48,110);
      x.fillStyle='rgba(255,226,160,.3)';x.fillRect(px-24,dy-92,16,110);
      x.fillStyle='#4e3a2c';x.fillRect(px-34,dy-116,68,28);
      drawGearShape(px,dy-132,30,T*.9+px,'#6e5636','#e0bc62')}}
  /* overlapping rotating gears form the deck */
  for(let py=902;py<=1178;py+=46){
    const off=sway*Math.sin((py-902)/276*Math.PI);
    shadowE(1024+off,py+26,76);
    drawGearShape(1024+off,py,58,(py%92?1:-1)*T*.55+py*.02,'#7d623c','#e0bc62');
    x.fillStyle='rgba(232,207,158,.92)';x.beginPath();
    x.ellipse(1024+off,py,34,15,0,0,7);x.fill()}
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=8;
  for(const sx of[946,1102]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1190);x.stroke();
    x.lineWidth=4;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-30);x.lineTo(sx+sway,py+14);x.stroke()}x.lineWidth=8}
  if(on){for(let k=0;k<6;k++){const dy=((T*88+k*41)%104);
      x.fillStyle='rgba(255,226,160,.72)';x.beginPath();
      x.arc(1024+Math.sin(k*9+T*3)*44,hero.y+16+dy*.4,3.4,0,7);x.fill()}
    label(1024,800,'⚙️ پل چرخ‌دنده‌ای','#ffe9a8',19,true)}
 }}}
/* v1210 Ruined Clock City gear bridge main environment:
   rotating gear deck and gear chasm kept; clock-farers camp,
   bridge-keepers ruins, lost-second shrine and gear-bridge
   watch hut, dense clock trees, gear rocks, time crystals
   and clock lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Bridge
   centre and branch-path centres stay open; chasm beside
   bridge, posts, houses and landmarks closed. Detail and
   particles view only for FPS. */
function clockTree1210(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+8,64*s,20*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+2,50*s,15*s,0,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=15*s;
  x.beginPath();x.moveTo(px,py+4);x.quadraticCurveTo(px+Math.sin(T*1.2+seed)*5,py-74*s,px,py-132*s);x.stroke();
  x.lineWidth=8*s;
  for(const d of[-1,1]){x.beginPath();x.moveTo(px,py-92*s);
    x.quadraticCurveTo(px+d*44*s,py-118*s,px+d*66*s,py-154*s);x.stroke()}
  drawGearShape(px-42*s,py-150*s,34*s,T*.45+seed,'#6e5636','#c9a44a');
  drawGearShape(px+42*s,py-158*s,38*s,-T*.38+seed*2,'#7d623c','#e0bc62');
  drawGearShape(px,py-196*s,30*s,T*.6+seed*3,'#5d4a30','#b98f3e');
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(px,py-132*s,25*s,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=5*s;x.beginPath();x.arc(px,py-132*s,25*s,0,7);x.stroke();
  x.strokeStyle='#2c2119';x.lineWidth=4*s;x.beginPath();x.moveTo(px,py-132*s);
  x.lineTo(px+Math.cos(T*.7+seed)*16*s,py-132*s+Math.sin(T*.7+seed)*16*s);x.stroke();
  x.lineWidth=3*s;x.beginPath();x.moveTo(px,py-132*s);
  x.lineTo(px+Math.cos(T*4.2+seed)*20*s,py-132*s+Math.sin(T*4.2+seed)*20*s);x.stroke();
}}}
function timeCrystal1210(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,54*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+7,56*s,18*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+1,43*s,13*s,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*2.6+seed);
  if(!(typeof perfScale!=='undefined'&&perfScale<.62)){
    const g=x.createRadialGradient(px,py-72*s,4,px,py-72*s,92*s);
    g.addColorStop(0,'rgba(255,226,160,'+(.34+.24*f)+')');
    g.addColorStop(1,'rgba(210,160,80,0)');
    x.fillStyle=g;x.beginPath();x.arc(px,py-72*s,92*s,0,7);x.fill()}
  for(const d of[[-30,74],[0,118],[30,84]]){
    x.fillStyle=d[0]?'#b98f3e':'#e0bc62';x.beginPath();
    x.moveTo(px+(d[0]-17)*s,py+4);x.lineTo(px+d[0]*s,py-d[1]*s);
    x.lineTo(px+(d[0]+17)*s,py+4);x.closePath();x.fill();
    x.fillStyle='rgba(255,244,205,.92)';x.beginPath();
    x.moveTo(px+(d[0]-5)*s,py-8*s);x.lineTo(px+d[0]*s,py-(d[1]-18)*s);
    x.lineTo(px+(d[0]+6)*s,py-8*s);x.closePath();x.fill()}
  drawGearShape(px,py-42*s,17*s,T*.8+seed,'#6e5636','#ffe9a8');
}}}
function clockCamp1210(labelText){return{y:1690,x:430,f:()=>{
  shadowE(430,1688,244);x.fillStyle='rgba(122,102,74,.45)';
  x.beginPath();x.ellipse(430,1656,246,86,0,0,7);x.fill();
  for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
    shadowE(tx,ty+54,102);x.fillStyle='#6b5b45';x.beginPath();
    x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
    x.closePath();x.fill();x.fillStyle='#4e3d28';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
    x.closePath();x.fill();
    x.fillStyle='#33261c';x.beginPath();x.moveTo(tx-33*flip,ty+54);
    x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
    drawGearShape(tx,ty-128,27,(flip>0?1:-1)*T*.7+tx,'#6e5636','#e0bc62');
    x.strokeStyle='#2c2119';x.lineWidth=6;x.lineCap='round';x.beginPath();
    x.moveTo(tx,ty-150);x.lineTo(tx,ty-194);x.stroke();
    const wave=Math.sin(T*4.4+tx)*9;x.fillStyle='#c9a44a';x.beginPath();
    x.moveTo(tx,ty-194);x.quadraticCurveTo(tx+46*flip,ty-186+wave,tx+66*flip,ty-168+wave);
    x.quadraticCurveTo(tx+30*flip,ty-162,tx,ty-158);x.closePath();x.fill()}
  shadowE(430,1674,68);x.fillStyle='#3a3128';x.beginPath();
  x.ellipse(430,1666,56,23,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*5.2);x.fillStyle='rgba(255,170,70,.95)';
  x.beginPath();x.ellipse(430+Math.sin(T*3)*5,1642,23,40+12*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,238,190,.98)';x.beginPath();
  x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineWidth=16;x.lineCap='round';x.beginPath();
  x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
  if(dist(hero.x,hero.y,430,1650)<980)
    label(430,1438,labelText||'⛺ اردوگاه ساعت‌روان','#ffe9a8',20,true);
}}}
function clockRuins1210(labelText){return{y:1690,x:1620,f:()=>{
  shadowE(1620,1688,252);x.fillStyle='rgba(122,102,74,.42)';
  x.beginPath();x.ellipse(1620,1656,254,88,0,0,7);x.fill();
  for(const[px,h]of[[1430,190],[1560,250],[1690,210],[1810,160]]){
    shadowE(px,1680,52);x.fillStyle='#6b5b45';x.fillRect(px-34,1680-h,68,h);
    x.fillStyle='rgba(255,226,160,.3)';x.fillRect(px-34,1680-h,20,h);
    x.fillStyle='#4e3a2c';x.fillRect(px-46,1662-h,92,24);
    drawGearShape(px,1640-h,25,T*.55+px,'#6e5636','#e0bc62');
    x.strokeStyle='rgba(44,33,25,.6)';x.lineWidth=3.4;
    for(let k=1;k<4;k++){x.beginPath();x.moveTo(px-34,1680-h+k*h/4);
      x.lineTo(px+34,1680-h+k*h/4);x.stroke()}}
  x.fillStyle='#857257';x.fillRect(1430,1418,380,26);
  x.fillStyle='rgba(255,226,160,.55)';x.fillRect(1442,1424,356,8);
  shadowE(1620,1696,58);x.fillStyle='#6b5b45';x.beginPath();
  x.ellipse(1620,1690,56,22,0,0,7);x.fill();
  x.fillStyle='#574a38';x.fillRect(1592,1560,56,128);
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(1620,1528,42,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=7;x.beginPath();x.arc(1620,1528,42,0,7);x.stroke();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=6;x.beginPath();
  x.moveTo(1620,1528);x.lineTo(1620+Math.cos(T*.7)*28,1528+Math.sin(T*.7)*28);x.stroke();
  x.lineWidth=4;x.beginPath();x.moveTo(1620,1528);
  x.lineTo(1620+Math.cos(T*4.2)*34,1528+Math.sin(T*4.2)*34);x.stroke();
  if(dist(hero.x,hero.y,1620,1650)<980)
    label(1620,1330,labelText||'🏛 ویرانهٔ پل‌بانان','#ffe9a8',20,true);
}}}
function clockShrine1210(labelText){return{y:510,x:430,f:()=>{
  shadowE(430,508,196);x.fillStyle='rgba(122,102,74,.42)';
  x.beginPath();x.ellipse(430,480,198,72,0,0,7);x.fill();
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,px=430+Math.cos(a)*146,
    py=480+Math.sin(a)*48,h=66+((k*37)%48);
    shadowE(px,py+8,30);x.fillStyle=k%2?'#6b5b45':'#857257';x.beginPath();
    x.moveTo(px-21,py+8);x.lineTo(px-13,py-h);x.lineTo(px+8,py-h-14);
    x.lineTo(px+21,py+8);x.closePath();x.fill();
    x.fillStyle='rgba(255,226,160,.8)';x.beginPath();
    x.moveTo(px-9,py-8);x.lineTo(px+2,py-h+8);x.lineTo(px+11,py-8);
    x.closePath();x.fill()}
  shadowE(430,488,68);x.fillStyle='#3a3128';x.beginPath();
  x.ellipse(430,478,72,25,0,0,7);x.fill();
  x.fillStyle='#6b5b45';x.fillRect(386,410,88,58);
  x.fillStyle='#857257';x.fillRect(374,396,112,20);
  const f=.5+.5*Math.sin(T*2.8);
  if(!(typeof perfScale!=='undefined'&&perfScale<.62)){
    const g=x.createRadialGradient(430,330,4,430,330,104);
    g.addColorStop(0,'rgba(255,226,160,'+(.38+.24*f)+')');
    g.addColorStop(1,'rgba(210,160,80,0)');
    x.fillStyle=g;x.beginPath();x.arc(430,330,104,0,7);x.fill()}
  drawGearShape(430,330,54,T*.5,'#7d623c','#e0bc62');
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(430,330,34,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=5;x.beginPath();
  x.moveTo(430,330);x.lineTo(430+Math.cos(-T*.7)*23,330+Math.sin(-T*.7)*23);x.stroke();
  x.lineWidth=3.4;x.beginPath();x.moveTo(430,330);
  x.lineTo(430+Math.cos(-T*4.2)*28,330+Math.sin(-T*4.2)*28);x.stroke();
  if(dist(hero.x,hero.y,430,442)<980)
    label(430,230,labelText||'✦ زیارتگاه ثانیهٔ گمشده','#ffe9a8',20,true);
}}}
function clockWatch1210(labelText){return{y:590,x:1720,f:()=>{
  shadowE(1720,588,150);x.fillStyle='rgba(122,102,74,.42)';
  x.beginPath();x.ellipse(1720,560,152,52,0,0,7);x.fill();
  for(const dx of[-86,86]){x.fillStyle='#2c2119';
    x.fillRect(1720+dx-14,380,28,190);
    x.fillStyle='rgba(255,226,160,.28)';x.fillRect(1720+dx-14,380,10,190)}
  x.strokeStyle='#241a10';x.lineWidth=12;x.lineCap='round';
  x.beginPath();x.moveTo(1634,540);x.lineTo(1806,420);
  x.moveTo(1806,540);x.lineTo(1634,420);x.stroke();
  x.fillStyle='#6b5b45';x.fillRect(1604,300,232,96);
  x.fillStyle='rgba(255,226,160,.28)';x.fillRect(1604,300,64,96);
  x.fillStyle='#4e3a2c';x.beginPath();
  x.moveTo(1576,302);x.lineTo(1720,196);x.lineTo(1864,302);x.closePath();x.fill();
  x.fillStyle='#6e4f36';x.beginPath();
  x.moveTo(1576,302);x.lineTo(1720,196);x.lineTo(1746,302);x.closePath();x.fill();
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(1720,348,34,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=6;x.beginPath();x.arc(1720,348,34,0,7);x.stroke();
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=5;x.beginPath();
  x.moveTo(1720,348);x.lineTo(1720+Math.cos(T*.7)*22,348+Math.sin(T*.7)*22);x.stroke();
  x.lineWidth=3.4;x.beginPath();x.moveTo(1720,348);
  x.lineTo(1720+Math.cos(T*4.2)*27,348+Math.sin(T*4.2)*27);x.stroke();
  drawGearShape(1648,382,20,T*.7,'#6e5636','#e0bc62');
  drawGearShape(1792,382,20,-T*.7,'#6e5636','#e0bc62');
  x.strokeStyle='#2c2119';x.lineWidth=7;x.beginPath();
  x.moveTo(1720,232);x.lineTo(1720,178);x.stroke();
  const wave=Math.sin(T*4.6)*9;x.fillStyle='#c9a44a';x.beginPath();
  x.moveTo(1720,178);x.quadraticCurveTo(1770,186+wave,1792,204+wave);
  x.quadraticCurveTo(1752,210,1720,214);x.closePath();x.fill();
  if(dist(hero.x,hero.y,1720,480)<980)
    label(1720,130,labelText||'🛖 کلبهٔ دیده‌بانی پل چرخ‌دنده','#ffe9a8',20,true);
}}}
function richGearDetail1210(cam,roof1211){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1210 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  if(roof1211){ashPathStones(cam,[[1024,620],[1024,560],[1024,460]]);
    ashPathStones(cam,[[460,620]]);ashPathStones(cam,[[1600,620]])}
  else{ashPathStones(cam,[[1024,800],[1024,640],[1024,460]]);
    ashPathStones(cam,[[360,760],[360,620]]);ashPathStones(cam,[[1690,700]])}
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1320],[360,1460]]);
  ashPathStones(cam,[[1690,1320],[1690,1460]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+911,gy/s+921),px=gx+26+h*92,py=gy+28+hash(gy,gx+591)*86;
    if(roof1211?(py>630&&py<1250):(py>890&&py<1190))continue; /* chasm/alley owns the band */
    if(h<.30){x.fillStyle='rgba(122,102,74,.5)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(201,164,74,.65)';x.lineWidth=2.6;
      x.beginPath();x.ellipse(px,py-4,46,14,0,Math.PI*1.08,Math.PI*1.92);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+8;
        x.fillStyle=k%2?'#6e5636':'#857257';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,226,160,.85)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(133,114,87,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(74,64,52,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#574a38':'#6b5b45';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='#2c2119';x.lineWidth=5;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,164,74,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,244,205,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,226,160,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* gear motes, view only */
    const px=vx+((hash(k,929)*cam.viewW+T*(40+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,939)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,226,160,.55)':'rgba(255,244,205,.9)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1210=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const ROCKS1210=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,760,.55],[1630,760,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1210=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,800],[1170,800],[700,1380],[1350,1380],
 [360,700],[1690,700]];
const CRYSTALS1210=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,820,.8],[1410,820,.8]];
const CRATE1210=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const HOUSE71=[[300,760,.95],[1750,760,.95],[300,1320,1],[1750,1320,1]];
const GEAR71=[[560,720,.9],[1490,720,.9],[560,1360,.9],[1490,1360,.9]];
AREAS.z7_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* chasm beside bridge */
  for(const px2 of[914,1134])for(const py2 of[902,1178])
    if(dist(px,py,px2,py2)<30)return true; /* bridge posts */
  for(const t of TREES1210)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1210)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1210)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1210)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1210)if(dist(px,py,c[0],c[1])<58)return true;
  for(const t of HOUSE71)if(dist(px,py,t[0],t[1])<62*t[2])return true;
  for(const r of GEAR71)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#4a4034','rgba(122,102,74,.52)','rgba(82,68,50,.58)',
    (px,py)=>py>890&&py<1190);
  richGearDetail1210(cam);gearChasm(cam);timeDust(cam,71);
  ents.push(gearBridge(),
    signPost(900,1310,'دروازه ساعت شکسته — از پل چرخ‌دنده‌ای رد شو'),
    signPost(1270,650,'درهٔ چرخ‌دنده‌ها ↘'),
    signPost(760,1760,'اردوگاه ساعت‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پل‌بانان →'),
    signPost(360,620,'زیارتگاه ثانیهٔ گمشده ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی پل چرخ‌دنده ↑'));
  HOUSE71.forEach((t,k)=>ents.push(ruinedClockHouse(t[0],t[1],t[2],k*2.1)));
  GEAR71.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k)));
  TREES1210.forEach((t,k)=>ents.push(clockTree1210(t[0],t[1],t[2],k*1.37+911)));
  ROCKS1210.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+921)));
  CRYSTALS1210.forEach((c,k)=>ents.push(timeCrystal1210(c[0],c[1],c[2],k*2.5+53)));
  LANTERNS1210.forEach((l,k)=>ents.push(clockLamp(l[0],l[1],k*1.7+179)));
  CRATE1210.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(clockCamp1210(),clockRuins1210(),clockShrine1210(),clockWatch1210());
 }};
const ROOF72=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function onRoof72(px,py){if(ROOF72.some(p=>dist(px,py,p[0],p[1])<76))return true;
  for(let k=0;k<ROOF72.length-1;k++)
    if(distSeg(px,py,ROOF72[k],ROOF72[k+1])<52)return true;return false}
function alley72(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1300||vy+cam.viewH<600)return;
  const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#574a38');g.addColorStop(.5,'#241a10');g.addColorStop(1,'#574a38');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,662);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,662+Math.sin(px*.004)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,1218+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  const low1211=typeof perfScale!=='undefined'&&perfScale<.62; /* v1211 FPS: alley gears/glow adapt, flat under pressure */
  for(let px=Math.floor(vx/150)*150;px<vx+cam.viewW+150;px+=(low1211?300:150))
   for(let py=730;py<1200;py+=(low1211?300:150)){const h=hash(px,py);if(h<.3)continue;
    const f=.5+.5*Math.sin(T*2.4+px*.03+py*.02);
    if(low1211){x.fillStyle='rgba(255,214,140,.16)';
      x.beginPath();x.ellipse(px,py,82,34,0,0,7);x.fill()}
    else{const gg=x.createRadialGradient(px,py,4,px,py,82);
    gg.addColorStop(0,'rgba(255,214,140,'+(.2+.18*f)+')');
    gg.addColorStop(1,'rgba(210,160,80,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,py,82,34,0,0,7);x.fill()}
    drawGearShape(px,py,26,T*.3+h*7,'#4e3d28','#8a6c3c')}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=(low1211?176:88))
   for(const by of[654+Math.sin(px*.004)*20,1226+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#6b5b45':'#7d6a4e';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#4e3a2c';x.beginPath();x.ellipse(px,by-20,31,10,0,0,7);x.fill()}}
function rooftopPlanks(){const on=onRoof72(hero.x,hero.y)&&hero.y>640&&hero.y<1240;
  return{y:1240,x:1024,f:()=>{
  /* planks between roof platforms, sagging under the hero */
  for(let k=0;k<ROOF72.length-1;k++){const a=ROOF72[k],b=ROOF72[k+1];
    const sag=on?7+Math.sin(T*6+k)*2:2;
    x.strokeStyle='#3a2818';x.lineCap='round';x.lineWidth=54;
    x.beginPath();x.moveTo(a[0],a[1]);
    x.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,b[0],b[1]);x.stroke();
    x.strokeStyle='#7a5a38';x.lineWidth=42;x.beginPath();x.moveTo(a[0],a[1]);
    x.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,b[0],b[1]);x.stroke();
    x.strokeStyle='rgba(44,33,25,.66)';x.lineWidth=4;
    for(let j=1;j<5;j++){const t=j/5,px=a[0]+(b[0]-a[0])*t;
      const py=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*sag;
      x.beginPath();x.moveTo(px-24,py-8);x.lineTo(px+24,py+8);x.stroke()}}
  ROOF72.forEach((p,k)=>{shadowE(p[0],p[1]+34,92);
    x.fillStyle='#3a3128';x.beginPath();x.ellipse(p[0],p[1]+16,96,34,0,0,7);x.fill();
    x.fillStyle=k%2?'#6e4f36':'#7d5a3c';x.beginPath();
    x.moveTo(p[0]-92,p[1]+18);x.lineTo(p[0]-58,p[1]-44);x.lineTo(p[0]+58,p[1]-44);
    x.lineTo(p[0]+92,p[1]+18);x.closePath();x.fill();
    x.strokeStyle='rgba(44,33,25,.66)';x.lineWidth=3.6;
    for(let j=0;j<4;j++){x.beginPath();
      x.moveTo(p[0]-82+j*8,p[1]+8-j*15);x.lineTo(p[0]+82-j*8,p[1]+8-j*15);x.stroke()}
    x.fillStyle='#574a38';x.fillRect(p[0]+44,p[1]-86,28,48);
    x.fillStyle='rgba(235,225,205,.5)';
    for(let j=0;j<3;j++){const rise=((T*36+k*29+j*23)%72);
      x.beginPath();x.arc(p[0]+58+Math.sin(k+j+T)*9,p[1]-94-rise,7+rise*.12,0,7);x.fill()}
    drawGearShape(p[0]-58,p[1]-28,24,(k%2?-1:1)*T*.7+k,'#6e5636','#e0bc62')});
  if(on)label(1024,560,'🪵 تخته‌های پشت‌بام','#ffe9a8',19,true);
 }}}
/* v1211 Ruined Clock City rooftop planks main environment:
   flexing planks and time-dust alleys kept; roof-farers camp,
   alley-keepers ruins, eternal-alley shrine and rooftop watch
   hut, dense clock trees, gear rocks, time crystals and clock
   lanterns as separate depth entities with foundation, contact
   shadow and exact footprint. Plank/platform and branch-path
   centres stay open; alley beside planks, houses and landmarks
   closed. Detail and particles view only for FPS. */
function richRoofDetail1211(cam){richGearDetail1210(cam,true)}
const TREES1211=[[220,320,.95],[360,240,.7],[620,240,.85],[900,260,.65],
 [1160,260,.65],[1420,240,.85],[1690,240,.7],[1880,320,.9],[240,560,.7],
 [620,560,.65],[1420,560,.65],[1880,560,.75],[240,1320,.75],[1808,1320,.75],
 [220,1420,.7],[1830,1420,.7],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [700,1760,.55],[1350,1760,.55],[1880,1760,.7]];
const ROCKS1211=[[300,600,.55],[1750,640,.55],[300,1280,.6],[1750,1280,.6],
 [760,360,.5],[1290,360,.5],[420,1320,.55],[1630,1320,.55],[1024,1840,.5],
 [560,1560,.5],[1490,1560,.5],[560,300,.5],[1490,300,.5],[1880,1320,.55]];
const LANTERNS1211=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,620],[1170,620],[700,1380],[1350,1380],
 [360,620],[1690,620]];
const CRYSTALS1211=[[520,1400,.9],[1528,1400,.9],[640,620,.8],[1410,620,.8],
 [420,1240,.7],[1630,1240,.7],[700,240,.75],[1350,240,.75]];
const CRATE1211=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const HOUSE72=[[760,1420,.9],[1290,1420,.9],[760,470,.9],[1290,470,.9]];
const GEAR72=[[620,1480,.92],[1428,1480,.92],[700,560,.85],[1350,560,.85]];
AREAS.z7_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!onRoof72(px,py))return true; /* alley beside planks */
  for(const t of TREES1211)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1211)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1211)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1211)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1211)if(dist(px,py,c[0],c[1])<58)return true;
  for(const t of HOUSE72)if(dist(px,py,t[0],t[1])<62*t[2])return true;
  for(const r of GEAR72)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#4a4034','rgba(122,102,74,.52)','rgba(82,68,50,.58)',
    (px,py)=>py>630&&py<1250);
  richRoofDetail1211(cam);alley72(cam);timeDust(cam,72);
  ents.push(rooftopPlanks(),
    signPost(900,1330,'کوچه‌های غبار زمان — از پشت‌بام‌ها رد شو'),
    signPost(1270,560,'کوچهٔ غبار زمان ↘'),
    signPost(760,1760,'اردوگاه بام‌روان ←'),
    signPost(1240,1760,'ویرانهٔ کوچه‌بانان →'),
    signPost(460,620,'زیارتگاه کوچهٔ ابدی ↑'),
    signPost(1600,620,'کلبهٔ دیده‌بانی بام‌ها ↑'));
  HOUSE72.forEach((t,k)=>ents.push(ruinedClockHouse(t[0],t[1],t[2],k*2.7+3)));
  GEAR72.forEach((c,k)=>ents.push(gearPile(c[0],c[1],c[2],k*2.2+5)));
  TREES1211.forEach((t,k)=>ents.push(clockTree1210(t[0],t[1],t[2],k*1.37+1011)));
  ROCKS1211.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+1021)));
  CRYSTALS1211.forEach((c,k)=>ents.push(timeCrystal1210(c[0],c[1],c[2],k*2.5+63)));
  LANTERNS1211.forEach((l,k)=>ents.push(clockLamp(l[0],l[1],k*1.7+189)));
  CRATE1211.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(clockCamp1210('⛺ اردوگاه بام‌روان'),
    clockRuins1210('🏛 ویرانهٔ کوچه‌بانان'),
    clockShrine1210('✦ زیارتگاه کوچهٔ ابدی'),
    clockWatch1210('🛖 کلبهٔ دیده‌بانی بام‌ها'));
 }};
const PEND73=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function gearPit73(cam){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1300||vy+cam.viewH<600)return;
  const low1212=typeof perfScale!=='undefined'&&perfScale<.62; /* v1212 live FPS root: gear pit drew a full-band gradient plus a radial gradient per pit gear every frame; flat pit + flat glow under pressure */
  if(low1212)x.fillStyle='#2e2114';
  else{const g=x.createLinearGradient(0,640,0,1260);
  g.addColorStop(0,'#574a38');g.addColorStop(.5,'#1c1208');g.addColorStop(1,'#574a38');
  x.fillStyle=g}x.beginPath();x.moveTo(vx,662);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,662+Math.sin(px*.004)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,1218+Math.sin(px*.004+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/150)*150;px<vx+cam.viewW+150;px+=(low1212?300:150))
   for(let py=730;py<1200;py+=(low1212?300:150)){const h=hash(px,py);if(h<.28)continue;
    drawGearShape(px,py,38+h*24,(h<.5?1:-1)*T*.34+h*9,'#4e3d28','#8a6c3c');
    const f=.5+.5*Math.sin(T*2.6+px*.03+py*.02);
    if(low1212){x.fillStyle='rgba(255,214,140,.14)';
      x.beginPath();x.ellipse(px,py,62,26,0,0,7);x.fill()}
    else{const gg=x.createRadialGradient(px,py,3,px,py,62);
    gg.addColorStop(0,'rgba(255,214,140,'+(.18+.16*f)+')');
    gg.addColorStop(1,'rgba(210,160,80,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,py,62,26,0,0,7);x.fill()}}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=(low1212?176:88))
   for(const by of[654+Math.sin(px*.004)*20,1226+Math.sin(px*.004+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#6b5b45':'#7d6a4e';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#c9a44a';x.beginPath();x.ellipse(px,by-20,29,9,0,0,7);x.fill()}}
function pendulumSteps(){const on=PEND73.some(p=>dist(hero.x,hero.y,p[0],p[1])<74);
  return{y:1240,x:1024,f:()=>{
  PEND73.forEach((p,k)=>{const sway=Math.sin(T*1.7+k*1.35)*22;
    const bob=Math.sin(T*2.1+k*1.4)*3.2;
    /* chain up to a market beam anchor, swinging */
    x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=7;
    x.beginPath();x.moveTo(p[0]+sway,p[1]-196);x.lineTo(p[0],p[1]-24+bob);x.stroke();
    x.lineWidth=4;x.setLineDash([9,9]);x.beginPath();
    x.moveTo(p[0]+sway,p[1]-196);x.lineTo(p[0],p[1]-24+bob);x.stroke();x.setLineDash([]);
    drawGearShape(p[0]+sway,p[1]-204,24,T*.8+k,'#6e5636','#e0bc62');
    shadowE(p[0],p[1]+32,84);
    drawGearShape(p[0],p[1]+bob,66,(k%2?-1:1)*T*.42+k,'#7d623c','#e0bc62');
    x.fillStyle='rgba(232,207,158,.94)';x.beginPath();
    x.ellipse(p[0],p[1]+bob,38,17,0,0,7);x.fill();
    x.strokeStyle='rgba(255,240,200,.62)';x.lineWidth=3.6;
    const ph=(T*.42+k*.17)%1;x.beginPath();
    x.ellipse(p[0],p[1]+26,30+ph*62,9+ph*18,0,0,7);x.stroke()});
  if(on)label(1024,500,'🕰️ پریدن روی آونگ‌ها','#ffe9a8',19,true);
 }}}
function marketStall(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,88*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+9,92*s,26*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+2,78*s,20*s,0,0,7);x.fill();
  x.fillStyle='#6e4f36';x.fillRect(px-76*s,py-58*s,152*s,66*s);
  x.fillStyle='#857257';x.fillRect(px-84*s,py-72*s,168*s,18*s);
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=10*s;
  for(const dx of[-76,76]){x.beginPath();x.moveTo(px+dx*s,py+8);
    x.lineTo(px+dx*s,py-150*s);x.stroke()}
  const wav=Math.sin(T*3.4+seed)*5*s;
  x.fillStyle=seed%2?'#7d3c3c':'#3c5a6e';x.beginPath();
  x.moveTo(px-96*s,py-146*s);x.quadraticCurveTo(px,py-196*s+wav,px+96*s,py-146*s);
  x.quadraticCurveTo(px,py-122*s+wav,px-96*s,py-146*s);x.closePath();x.fill();
  x.strokeStyle='rgba(255,240,200,.55)';x.lineWidth=4*s;
  for(let k=-3;k<4;k++){x.beginPath();x.moveTo(px+k*24*s,py-176*s+wav*.5);
    x.lineTo(px+k*27*s,py-136*s+wav*.5);x.stroke()}
  drawGearShape(px-42*s,py-96*s,25*s,T*.65+seed,'#6e5636','#e0bc62');
  drawGearShape(px+8*s,py-102*s,19*s,-T*.8+seed,'#5d4a30','#c9a44a');
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(px+48*s,py-100*s,20*s,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=4*s;x.beginPath();x.arc(px+48*s,py-100*s,20*s,0,7);x.stroke();
  x.strokeStyle='#2c2119';x.lineWidth=3.4*s;x.beginPath();x.moveTo(px+48*s,py-100*s);
  x.lineTo(px+48*s+Math.cos(T*3+seed)*14*s,py-100*s+Math.sin(T*3+seed)*14*s);x.stroke();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-226*s,'⚖️ دکهٔ بازار چرخ‌دنده‌ها','#ffe9a8',18,true);
}}}
/* v1212 Ruined Clock City pendulum gear market main environment:
   swinging pendulums and dead gear-market pit kept; market-farers
   camp, stall-keepers ruins, silent-market shrine and market watch
   hut, dense clock trees, gear rocks, time crystals and clock
   lanterns as separate depth entities with foundation, contact
   shadow and exact footprint. Pendulum/platform and branch-path
   centres stay open; pit beside pendulums, stalls and landmarks
   closed. Detail and particles view only for FPS. */
function richMarketDetail1212(cam){richGearDetail1210(cam,true)}
const TREES1212=[[220,320,.95],[360,240,.7],[620,240,.85],[900,260,.65],
 [1160,260,.65],[1420,240,.85],[1690,240,.7],[1880,320,.9],[240,560,.7],
 [620,560,.65],[1420,560,.65],[1880,560,.75],[240,1320,.75],[1808,1320,.75],
 [220,1420,.7],[1830,1420,.7],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [700,1760,.55],[1350,1760,.55],[1880,1760,.7]];
const ROCKS1212=[[300,600,.55],[1750,640,.55],[300,1280,.6],[1750,1280,.6],
 [760,360,.5],[1290,360,.5],[420,1320,.55],[1630,1320,.55],[1024,1840,.5],
 [560,1560,.5],[1490,1560,.5],[560,300,.5],[1490,300,.5],[1880,1320,.55]];
const LANTERNS1212=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,620],[1170,620],[700,1380],[1350,1380],
 [360,620],[1690,620]];
const CRYSTALS1212=[[520,1400,.9],[1528,1400,.9],[640,620,.8],[1410,620,.8],
 [420,1240,.7],[1630,1240,.7],[700,240,.75],[1350,240,.75]];
const CRATE1212=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const STALL73=[[760,1420,.9],[1290,1420,.9],[760,470,.9],[1290,470,.9]];
const HOUSE73=[[620,1480,.92],[1428,1480,.92],[700,560,.85],[1350,560,.85]];
AREAS.z7_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!PEND73.some(p=>dist(px,py,p[0],p[1])<66))return true; /* pit beside pendulums */
  for(const t of TREES1212)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1212)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1212)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1212)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1212)if(dist(px,py,c[0],c[1])<58)return true;
  for(const t of STALL73)if(dist(px,py,t[0],t[1])<62*t[2])return true;
  for(const t of HOUSE73)if(dist(px,py,t[0],t[1])<52*t[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#4a4034','rgba(122,102,74,.52)','rgba(82,68,50,.58)',
    (px,py)=>py>630&&py<1250);
  richMarketDetail1212(cam);gearPit73(cam);timeDust(cam,73);
  ents.push(pendulumSteps(),
    signPost(900,1330,'بازار چرخ‌دنده‌های مرده — روی آونگ‌ها بپر'),
    signPost(1270,560,'گودال چرخ‌دنده‌ها ↘'),
    signPost(760,1760,'اردوگاه بازارروان ←'),
    signPost(1240,1760,'ویرانهٔ دکه‌بانان →'),
    signPost(460,620,'زیارتگاه بازار خاموش ↑'),
    signPost(1600,620,'کلبهٔ دیده‌بانی بازار ↑'));
  STALL73.forEach((t,k)=>ents.push(marketStall(t[0],t[1],t[2],k*2.3)));
  HOUSE73.forEach((t,k)=>ents.push(gearPile(t[0],t[1],t[2],k*3.1+7)));
  TREES1212.forEach((t,k)=>ents.push(clockTree1210(t[0],t[1],t[2],k*1.37+1212)));
  ROCKS1212.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+1221)));
  CRYSTALS1212.forEach((c,k)=>ents.push(timeCrystal1210(c[0],c[1],c[2],k*2.5+73)));
  LANTERNS1212.forEach((l,k)=>ents.push(clockLamp(l[0],l[1],k*1.7+199)));
  CRATE1212.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(clockCamp1210('⛺ اردوگاه بازارروان'),
    clockRuins1210('🏛 ویرانهٔ دکه‌بانان'),
    clockShrine1210('✦ زیارتگاه بازار خاموش'),
    clockWatch1210('🛖 کلبهٔ دیده‌بانی بازار'));
 }};
const CLIMB74=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onClimb74(px,py){for(let k=0;k<CLIMB74.length-1;k++)
  if(distSeg(px,py,CLIMB74[k],CLIMB74[k+1])<74)return true;return false}
function invertedTower(){const on=onClimb74(hero.x,hero.y)&&hero.y<1050;
  const low1213=typeof perfScale!=='undefined'&&perfScale<.62; /* v1213 live FPS root: tower drew 16 handhold gears + tier strokes every frame; alternate handholds and sparser tier strokes under pressure, tower handholds adapt */
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,570);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#4a3d2e'],
               [574,788,1474,788,1374,590,674,590,'#5d4e3a'],
               [674,610,1374,610,1284,450,764,450,'#6e5c44']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,226,160,.18)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+34);x.lineTo(t[6]+42,t[7]+34);
    x.closePath();x.fill();
    x.strokeStyle='rgba(44,33,25,.55)';x.lineWidth=3.4;
    for(let k=1;k<4;k+=(low1213?2:1)){const yy=t[1]-(t[1]-t[7])*k/4;
      x.beginPath();x.moveTo(t[0]+(t[6]-t[0])*k/4,yy);x.lineTo(t[2]-(t[2]-t[4])*k/4,yy);x.stroke()}}
  x.fillStyle='#857257';x.beginPath();x.ellipse(1024,462,274,58,0,0,7);x.fill();
  /* switchback stair carved beside gear handholds */
  x.strokeStyle='#977c58';x.lineCap='round';x.lineWidth=68;
  x.beginPath();x.moveTo(CLIMB74[0][0],CLIMB74[0][1]);
  for(const p of CLIMB74.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(60,44,30,.55)';x.lineWidth=4;x.setLineDash([16,20]);
  x.beginPath();x.moveTo(CLIMB74[0][0],CLIMB74[0][1]);
  for(const p of CLIMB74.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k+=(low1213?2:1)){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB74[seg][0]+(CLIMB74[seg+1][0]-CLIMB74[seg][0])*u+(k%2?78:-78);
    const py=CLIMB74[seg][1]+(CLIMB74[seg+1][1]-CLIMB74[seg][1])*u;
    drawGearShape(px,py-24,27,(k%2?-1:1)*T*.7+k,'#6e5636','#e0bc62');
    x.strokeStyle='#2c2119';x.lineWidth=7;x.beginPath();
    x.moveTo(px,py+4);x.lineTo(px+(k%2?-32:32),py-8);x.stroke()}
  /* inverted clock face at the summit, hands running backwards */
  shadowE(1024,470,120);
  x.fillStyle='#574a38';x.fillRect(962,392,124,82);
  x.fillStyle='#e8dcc0';x.beginPath();x.arc(1024,352,86,0,7);x.fill();
  x.strokeStyle='#6e5636';x.lineWidth=11;x.beginPath();x.arc(1024,352,86,0,7);x.stroke();
  x.fillStyle='#2c2119';
  for(let k=0;k<12;k++){const a=k*Math.PI/6;
    x.beginPath();x.arc(1024+Math.cos(a)*68,352+Math.sin(a)*68,k%3?4:7,0,7);x.fill()}
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=9;
  x.beginPath();x.moveTo(1024,352);
  x.lineTo(1024+Math.cos(-T*.55)*48,352+Math.sin(-T*.55)*48);x.stroke();
  x.lineWidth=6;x.beginPath();x.moveTo(1024,352);
  x.lineTo(1024+Math.cos(-T*3.3)*66,352+Math.sin(-T*3.3)*66);x.stroke();
  x.fillStyle='#c9a44a';x.beginPath();x.arc(1024,352,11,0,7);x.fill();
  x.strokeStyle='#2c2119';x.lineWidth=9;x.beginPath();
  x.moveTo(1160,462);x.lineTo(1160,332);x.stroke();
  const wav=Math.sin(T*4.2)*7;
  x.fillStyle='#c9a44a';x.beginPath();x.moveTo(1160,334);
  x.quadraticCurveTo(1216,324+wav,1256,340+wav);x.lineTo(1160,368);x.closePath();x.fill();
  if(on){for(let k=0;k<6;k++){const dy=((T*84+k*39)%92);
      x.fillStyle='rgba(255,226,160,.62)';x.beginPath();
      x.arc(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,3.4,0,7);x.fill()}
    label(1024,250,'🧗 بالا رفتن از برج ساعت وارونه','#ffe9a8',19,true)}
 }}}
/* v1213 Ruined Clock City inverted clocktower main environment:
   switchback climb beside gear handholds and backwards summit
   clock kept; tower-farers camp, bell-keepers ruins, thirteenth-
   hand shrine and tower watch hut, dense clock trees, gear rocks,
   time crystals and clock lanterns as separate depth entities with
   foundation, contact shadow and exact footprint. Climb, summit
   and branch-path centres stay open; tower body beside climb,
   houses and landmarks closed. Detail and particles view only. */
function richTowerDetail1213(cam){richGearDetail1210(cam,true)}
const TREES1213=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,560,.7],
 [240,820,.65],[1880,560,.75],[1880,820,.7],[240,1320,.75],[1808,1320,.75],
 [220,1420,.7],[1830,1420,.7],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],
 [700,1760,.55],[1350,1760,.55],[1880,1760,.7]];
const ROCKS1213=[[300,600,.55],[1750,700,.55],[300,1280,.6],[1750,1280,.6],
 [760,360,.5],[1290,360,.5],[420,1320,.55],[1630,1320,.55],[1024,1840,.5],
 [560,1560,.5],[1490,1560,.5],[420,300,.5],[240,1000,.5],[1880,1000,.55]];
const LANTERNS1213=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,360],[1170,360],[700,1380],[1350,1380],
 [360,700],[1690,820]];
const CRYSTALS1213=[[520,1400,.9],[1528,1400,.9],[300,820,.8],[1750,940,.8],
 [420,1240,.7],[1630,1240,.7],[700,240,.75],[1350,240,.75]];
const CRATE1213=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const HOUSE74=[[320,700,.95],[620,1480,.92],[1428,1480,.92],[620,320,.85]];
const GEAR74=[[760,1320,.85],[1290,1320,.85],[1428,320,.85],[1720,760,.8]];
AREAS.z7_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298&&dist(px,py,1024,462)>96;
    if(!onClimb74(px,py)&&!top)return true; /* tower beside climb */
  }
  if(dist(px,py,1024,462)<96&&py<560)return true;
  for(const t of TREES1213)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1213)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1213)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1213)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1213)if(dist(px,py,c[0],c[1])<58)return true;
  for(const t of HOUSE74)if(dist(px,py,t[0],t[1])<62*t[2])return true;
  for(const r of GEAR74)if(dist(px,py,r[0],r[1])<52*r[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#453b30','rgba(112,94,68,.52)','rgba(76,62,46,.58)',
    (px,py)=>py>440&&py<1070);
  richTowerDetail1213(cam);timeDust(cam,74);
  ents.push(invertedTower(),
    signPost(900,1090,'برج ساعت وارونه — از پله‌های پیچ‌درپیچ بالا برو'),
    signPost(1510,1360,'عقربه‌ها برعکس می‌چرخند ↗'),
    signPost(760,1760,'اردوگاه برج‌روان ←'),
    signPost(1240,1760,'ویرانهٔ زنگ‌بانان →'),
    signPost(420,620,'زیارتگاه عقربهٔ سیزدهم ↑'),
    signPost(1600,620,'کلبهٔ دیده‌بانی برج ↑'));
  HOUSE74.forEach((t,k)=>ents.push(ruinedClockHouse(t[0],t[1],t[2],k*2.9+6)));
  GEAR74.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+9)));
  TREES1213.forEach((t,k)=>ents.push(clockTree1210(t[0],t[1],t[2],k*1.37+1213)));
  ROCKS1213.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+1222)));
  CRYSTALS1213.forEach((c,k)=>ents.push(timeCrystal1210(c[0],c[1],c[2],k*2.5+74)));
  LANTERNS1213.forEach((l,k)=>ents.push(clockLamp(l[0],l[1],k*1.7+200)));
  CRATE1213.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  ents.push(clockCamp1210('⛺ اردوگاه برج‌روان'),
    clockRuins1210('🏛 ویرانهٔ زنگ‌بانان'),
    clockShrine1210('✦ زیارتگاه عقربهٔ سیزدهم'),
    clockWatch1210('🛖 کلبهٔ دیده‌بانی برج'));
 }};
const WALL75=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function clockWall(w){const low1214=typeof perfScale!=='undefined'&&perfScale<.62; /* v1214 live v1213 FPS5-7 avg6 worst3-4 final7 root: clock heart wall gears/pillar glow/arena gradients+rings every frame; alternate wall gears, flat glow, flat arena floor, fewer rings under pressure, clock heart gradients/rings adapt */
  return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=76+hash(px,w[1])*108;
    x.fillStyle=hash(px,9)<.5?'#6b5b45':'#7d6a4e';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(255,226,160,.26)';x.fillRect(px,w[3]-h,72,13);
    x.strokeStyle='rgba(44,33,25,.66)';x.lineWidth=3.2;
    x.strokeRect(px+3,w[3]-h+17,66,36);x.strokeRect(px+3,w[3]-47,66,41);
    if(!low1214||((px/76)|0)%2===0)drawGearShape(px+36,w[3]-h-18,27,T*.6+px*.02,'#6e5636','#e0bc62');
    x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=7;
    x.beginPath();x.moveTo(px+13,w[3]-h+8);
    x.quadraticCurveTo(px+40,w[3]-h+58,px+24,w[3]-8);x.stroke()}
}}}
function clockPillar(px,py,s,seed){const low1214=typeof perfScale!=='undefined'&&perfScale<.62;
  return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#574a38';x.beginPath();x.ellipse(px,py+2,54*s,17*s,0,0,7);x.fill();
  x.fillStyle='#6b5b45';x.fillRect(px-35*s,py-178*s,70*s,184*s);
  x.fillStyle='rgba(255,226,160,.3)';x.fillRect(px-35*s,py-178*s,21*s,184*s);
  x.fillStyle='#4a3d2e';x.fillRect(px-49*s,py-200*s,98*s,29*s);
  x.fillRect(px-49*s,py-18*s,98*s,25*s);
  x.strokeStyle='rgba(44,33,25,.66)';x.lineWidth=3.4;
  for(let k=0;k<4;k++){x.beginPath();x.moveTo(px-35*s,py-(142-k*36)*s);
    x.lineTo(px+35*s,py-(142-k*36)*s);x.stroke()}
  drawGearShape(px,py-118*s,34*s,T*.75+seed,'#6e5636','#e0bc62');
  const f=.5+.5*Math.sin(T*2.8+seed);
  if(low1214){x.fillStyle='rgba(255,214,140,.22)';x.beginPath();x.arc(px,py-228*s,44*s,0,7);x.fill()}
  else{const g=x.createRadialGradient(px,py-228*s,3,px,py-228*s,62*s);
  g.addColorStop(0,'rgba(255,226,160,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(255,190,90,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-228*s,62*s,0,7);x.fill()}
  x.fillStyle='#2c2119';x.fillRect(px-23*s,py-258*s,46*s,56*s);
  x.fillStyle='rgba(255,226,160,.95)';x.fillRect(px-16*s,py-251*s,32*s,42*s);
  x.fillStyle='#4e3a2c';x.beginPath();x.moveTo(px-31*s,py-258*s);
  x.lineTo(px,py-288*s);x.lineTo(px+31*s,py-258*s);x.closePath();x.fill();
}}}
function clockHeartArena(){const low1214=typeof perfScale!=='undefined'&&perfScale<.62;
  return{y:640,x:1024,f:()=>{
  shadowE(1024,632,346);
  x.fillStyle='#3a3128';x.beginPath();x.ellipse(1024,574,348,128,0,0,7);x.fill();
  if(low1214){x.fillStyle='#b98f3e'}
  else{const g=x.createRadialGradient(1024,574,20,1024,574,334);
  g.addColorStop(0,'#f4e8c8');g.addColorStop(.55,'#b98f3e');g.addColorStop(1,'#4a3d2e');
  x.fillStyle=g}
  x.beginPath();x.ellipse(1024,574,326,116,0,0,7);x.fill();
  x.strokeStyle='#c9a44a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,306,106,0,0,7);x.stroke();
  /* giant clock-face floor: hour marks + turning hands */
  x.fillStyle='#2c2119';
  for(let k=0;k<12;k+=(low1214?2:1)){const a=k*Math.PI/6;
    x.beginPath();x.ellipse(1024+Math.cos(a)*272,574+Math.sin(a)*92,k%3?7:12,k%3?4:7,a,0,7);x.fill()}
  x.strokeStyle='rgba(44,33,25,.82)';x.lineCap='round';x.lineWidth=11;
  x.beginPath();x.moveTo(1024,574);
  x.lineTo(1024+Math.cos(T*.5)*176,574+Math.sin(T*.5)*62);x.stroke();
  x.lineWidth=7;x.beginPath();x.moveTo(1024,574);
  x.lineTo(1024+Math.cos(T*3.1)*248,574+Math.sin(T*3.1)*86);x.stroke();
  x.strokeStyle='rgba(255,240,200,.66)';x.lineWidth=4.4;
  for(let k=0;k<(low1214?1:3);k++){const ph=(T*.4+k*.33)%1;
    x.beginPath();x.ellipse(1024,574,44+ph*252,16+ph*84,0,0,7);x.stroke()}
  /* swinging pendulum + gear wings behind the last-second throne */
  const swing=Math.sin(T*1.65)*.42;
  x.strokeStyle='#2c2119';x.lineCap='round';x.lineWidth=13;
  x.beginPath();x.moveTo(1024,238);
  x.lineTo(1024+Math.sin(swing)*238,238+Math.cos(swing)*238);x.stroke();
  drawGearShape(1024+Math.sin(swing)*252,238+Math.cos(swing)*252,44,-T*.8,
    '#7d623c','#e0bc62');
  drawGearShape(830,372,72,T*.45,'#6e5636','#c9a44a');
  drawGearShape(1218,372,72,-T*.45,'#6e5636','#c9a44a');
  drawGearShape(910,282,42,-T*.7,'#5d4a30','#b98f3e');
  drawGearShape(1138,282,42,T*.7,'#5d4a30','#b98f3e');
  x.fillStyle='#4a3d2e';x.fillRect(956,460,136,84);
  x.fillStyle='#7d623c';x.fillRect(956,460,136,18);
  x.fillStyle='#e0bc62';x.fillRect(950,450,148,13);
  const f=.5+.5*Math.sin(T*3.1);
  if(low1214){x.fillStyle='rgba(255,214,140,.3)';x.beginPath();x.arc(1024,498,42,0,7);x.fill()}
  else{const hg=x.createRadialGradient(1024,498,3,1024,498,60);
  hg.addColorStop(0,'rgba(255,226,160,'+(.62+.3*f)+')');hg.addColorStop(1,'rgba(255,190,90,0)');
  x.fillStyle=hg;x.beginPath();x.arc(1024,498,60,0,7);x.fill()}
  x.fillStyle='#fff3cf';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(255,243,207,.9)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,36+Math.sin(T*3.1)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,180,'👑 قلب ساعت شهر — آخرین ثانیهٔ زنده','#ffe9a8',20,true);
}}}
const PIL75=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
/* v1214 Ruined Clock City city-clock heart boss arena main
   environment: rotating clock-face floor and hands, swinging
   pendulum, gear wings and last-second throne kept; heart-farers
   camp, heart-keepers ruins, last-second shrine and heart watch
   hut, dense clock trees, gear rocks, time crystals and clock
   lanterns as separate depth entities with foundation, contact
   shadow and exact footprint. Wall gaps, arena south and
   branch-path centres stay open; walls, pillars, throne, boss,
   houses and landmarks closed. Detail/particles view only for
   FPS. Visible designed boss beside the throne, exact name +
   health, never name-only. */
function clockBossGuardian1214(){
  return{y:560,x:1340,f:()=>{
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(7,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richClockHeartDetail1214(cam){richGearDetail1210(cam,true)}
const TREES1214=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,980,.65],[1790,980,.65],
 [240,1180,.75],[1808,1180,.75],[220,1420,.75],[1830,1420,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1214=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,980,.55],[1630,980,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1214=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[520,1480],[1520,1480],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1214=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[620,1080,.8],[1428,1080,.8]];
const CRATE1214=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const HOUSE75=[[620,1480,.92],[1428,1480,.92],[620,320,.85],[1428,320,.85]];
const GEAR75=[[760,1120,.85],[1290,1120,.85],[760,900,.8],[1290,900,.8]];
AREAS.z7_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL75)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL75)if(dist(px,py,p[0],p[1])<48*p[2])return true;
  if(dist(px,py,1024,498)<74)return true; /* throne */
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  for(const t of TREES1214)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1214)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1214)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1214)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1214)if(dist(px,py,c[0],c[1])<58)return true;
  for(const c of GEAR75)if(dist(px,py,c[0],c[1])<50*c[2])return true;
  for(const t of HOUSE75)if(dist(px,py,t[0],t[1])<62*t[2])return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#453b30','rgba(112,94,68,.52)','rgba(76,62,46,.58)',null);
  richClockHeartDetail1214(cam);timeDust(cam,75);
  WALL75.forEach(w=>ents.push(clockWall(w)));
  PIL75.forEach((p,k)=>ents.push(clockPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(clockHeartArena(),clockBossGuardian1214(),
    signPost(900,1460,'قلب ساعت شهر — میدان آخرین ثانیه ↑'),
    signPost(1240,1080,'کف ساعت شهر ↑'),
    signPost(760,1760,'اردوگاه قلب‌روان ←'),
    signPost(1240,1760,'ویرانهٔ قلب‌بانان →'),
    signPost(360,620,'زیارتگاه آخرین ثانیه ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی قلب ↑'));
  TREES1214.forEach((t,k)=>ents.push(clockTree1210(t[0],t[1],t[2],k*1.37+1214)));
  ROCKS1214.forEach((r,k)=>ents.push(gearPile(r[0],r[1],r[2],k+1224)));
  CRYSTALS1214.forEach((c,k)=>ents.push(timeCrystal1210(c[0],c[1],c[2],k*2.5+75)));
  LANTERNS1214.forEach((l,k)=>ents.push(clockLamp(l[0],l[1],k*1.7+210)));
  CRATE1214.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  GEAR75.forEach((c,k)=>ents.push(gearPile(c[0],c[1],c[2],k*2.6+14)));
  HOUSE75.forEach((t,k)=>ents.push(ruinedClockHouse(t[0],t[1],t[2],k*3.4+15)));
  ents.push(clockCamp1210('⛺ اردوگاه قلب‌روان'),
    clockRuins1210('🏛 ویرانهٔ قلب‌بانان'),
    clockShrine1210('✦ زیارتگاه آخرین ثانیه'),
    clockWatch1210('🛖 کلبهٔ دیده‌بانی قلب'));
 }};


/* v1170 region8 Volcano Earth Heart all5: lava bridge, obsidian
   stepping over black lava river, volcano switchback climb beside
   handhold rocks, ash slide down the crater, molten-heart boss
   arena. Every rock/vent/crystal/pillar is its own depth entity
   with foundation, contact shadow and exact footprint. */
function emberDrift(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  const low1215=typeof perfScale!=='undefined'&&perfScale<.62; /* v1215 lava gradients/particles adapt under pressure: ember drift flat under pressure, fewer motes */
  for(let k=0;k<(low1215?10:30);k++){const px=vx+((hash(k,seed)*1700+T*(22+hash(k,seed+2)*34))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+Math.sin(T*1.3+k)*34-T*18)%(cam.viewH+140)+cam.viewH+140)%(cam.viewH+140)-70;
    const ph=.5+.5*Math.sin(T*3+k*2.1),r=2+ph*4.4;
    if(low1215){x.fillStyle='rgba(255,150,70,.20)';x.beginPath();x.arc(px,py,r*3.2,0,7);x.fill()}
    else{const g=x.createRadialGradient(px,py,1,px,py,r*4.4);
    g.addColorStop(0,'rgba(255,170,80,'+(.45+.34*ph)+')');
    g.addColorStop(1,'rgba(255,90,20,0)');
    x.fillStyle=g;x.beginPath();x.arc(px,py,r*4.4,0,7);x.fill()}
    x.fillStyle='rgba(255,214,150,.92)';x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.strokeStyle='rgba(255,150,70,.3)';x.lineCap='round';x.lineWidth=2.6;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?4:12);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*2.8+k*1.8);
    x.beginPath();x.moveTo(px-18-ph*16,py);
    x.quadraticCurveTo(px,py-12-ph*10,px+18+ph*16,py);x.stroke()}}
function obsidianRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  const low1215=typeof perfScale!=='undefined'&&perfScale<.62; /* obsidian/fire crystal flat under pressure */
  shadowE(px,py+13,66*s);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+9,70*s,23*s,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py+2,57*s,18*s,0,0,7);x.fill();
  for(const d of[[-34,58,-96],[0,74,-138],[36,56,-88]]){
    const g=x.createLinearGradient(px+(d[0]-d[1]/2)*s,py,px+(d[0]+d[1]/2)*s,py);
    g.addColorStop(0,'#17100e');g.addColorStop(.52,'#3d2a24');g.addColorStop(1,'#120c0a');
    x.fillStyle=low1215?'#2c1c16':g;x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+10*s);x.lineTo(px+(d[0]-12)*s,py+d[2]*s);
    x.lineTo(px+(d[0]+16)*s,py+(d[2]+28)*s);x.lineTo(px+(d[0]+d[1]/2)*s,py+10*s);
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,140,60,.72)';x.lineCap='round';x.lineWidth=3.4*s;
    x.beginPath();x.moveTo(px+(d[0]-8)*s,py+(d[2]+34)*s);
    x.quadraticCurveTo(px+d[0]*s,py-44*s,px+(d[0]+12)*s,py+2*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.7+seed);
  x.fillStyle='rgba(255,170,80,'+(.5+.35*f)+')';
  x.beginPath();x.ellipse(px,py-8*s,30*s,8*s,0,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-168*s,'🖤 سنگ ابسیدین','#ffb27a',18,true);
}}}
function emberVent(px,py,seed){return{y:py,x:px,f:()=>{
  const low1215=typeof perfScale!=='undefined'&&perfScale<.62;
  shadowE(px,py+12,58);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+7,62,21,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py,50,16,0,0,7);x.fill();
  x.fillStyle='#17100e';x.beginPath();x.ellipse(px,py-3,36,12,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*3.4+seed);
  if(low1215){x.fillStyle='rgba(255,150,70,.24)';x.beginPath();x.arc(px,py-8,44,0,7);x.fill()}
  else{const g=x.createRadialGradient(px,py-8,3,px,py-8,58);
  g.addColorStop(0,'rgba(255,190,100,'+(.62+.3*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-8,58,0,7);x.fill()}
  x.fillStyle='#ff7a26';x.beginPath();x.ellipse(px,py-5,24,8,0,0,7);x.fill();
  x.fillStyle='#ffd28a';x.beginPath();x.ellipse(px,py-6,12,4.4,0,0,7);x.fill();
  for(let k=0;k<(low1215?2:5);k++){const rise=((T*54+k*29+seed*17)%92);
    x.fillStyle='rgba(255,170,80,.78)';x.beginPath();
    x.arc(px+Math.sin(k*7+T*3)*22,py-18-rise,3.4+rise*.025,0,7);x.fill()}
  x.strokeStyle='rgba(120,100,88,.5)';x.lineCap='round';x.lineWidth=9;
  x.beginPath();x.moveTo(px+8,py-34);
  x.quadraticCurveTo(px+30+Math.sin(T*1.6+seed)*10,py-96,px+12,py-152);x.stroke();
}}}
function fireCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  const low1215=typeof perfScale!=='undefined'&&perfScale<.62;
  shadowE(px,py+12,54*s);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+7,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py+1,46*s,15*s,0,0,7);x.fill();
  for(const d of[[-30,42,-104],[0,54,-150],[32,44,-112]]){
    const g=x.createLinearGradient(px+d[0]*s,py+d[2]*s,px+d[0]*s,py);
    g.addColorStop(0,'#ffd28a');g.addColorStop(.48,'#ff7a26');g.addColorStop(1,'#8a2c12');
    x.fillStyle=low1215?'#c6531e':g;x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+6*s);x.lineTo(px+d[0]*s,py+d[2]*s);
    x.lineTo(px+(d[0]+d[1]/2)*s,py+6*s);x.closePath();x.fill();
    x.strokeStyle='rgba(255,240,200,.72)';x.lineWidth=3*s;
    x.beginPath();x.moveTo(px+d[0]*s,py+d[2]*s);x.lineTo(px+(d[0]-8)*s,py-8*s);x.stroke()}
  const f=.5+.5*Math.sin(T*3+seed);
  if(low1215){x.fillStyle='rgba(255,150,70,.20)';x.beginPath();x.arc(px,py-72*s,52*s,0,7);x.fill()}
  else{const g=x.createRadialGradient(px,py-72*s,3,px,py-72*s,76*s);
  g.addColorStop(0,'rgba(255,180,90,'+(.42+.3*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-72*s,76*s,0,7);x.fill()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-182*s,'🔥 بلور آتش','#ffb27a',18,true);
}}}
function lavaBand(cam,y0,y1,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>y1+80||vy+cam.viewH<y0-80)return;
  const low1215=typeof perfScale!=='undefined'&&perfScale<.62; /* lava band flat under pressure, hot spots/banks sparse */
  if(low1215)x.fillStyle='#8a3410';
  else{const g=x.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,'#3a241c');g.addColorStop(.42,'#a83c10');
  g.addColorStop(.58,'#ff7a26');g.addColorStop(1,'#3a241c');
  x.fillStyle=g}x.beginPath();x.moveTo(vx,y0+18);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,y0+18+Math.sin(px*.004+seed)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,y1-18+Math.sin(px*.004+seed+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/150)*150;px<vx+cam.viewW+150;px+=(low1215?300:150))
   for(let py=y0+76;py<y1-40;py+=(low1215?236:118)){const h=hash(px,py+seed);if(h<.26)continue;
    const f=.5+.5*Math.sin(T*2.8+px*.03+py*.02);
    if(low1215){x.fillStyle='rgba(255,190,100,.22)';x.beginPath();x.ellipse(px,py,62,24,0,0,7);x.fill()}
    else{const gg=x.createRadialGradient(px,py,3,px,py,76);
    gg.addColorStop(0,'rgba(255,205,120,'+(.34+.28*f)+')');
    gg.addColorStop(1,'rgba(255,90,20,0)');
    x.fillStyle=gg;x.beginPath();x.ellipse(px,py,76,30,0,0,7);x.fill()}
    x.strokeStyle='rgba(255,190,100,.62)';x.lineCap='round';x.lineWidth=4;
    x.beginPath();x.moveTo(px-48,py+Math.sin(T*2+h*8)*7);
    x.quadraticCurveTo(px,py-13,px+48,py+Math.cos(T*2+h*8)*7);x.stroke();
    x.fillStyle='rgba(30,16,12,.82)';x.beginPath();
    x.ellipse(px+34,py+18,34,12,h,0,7);x.fill()}
  for(let px=Math.floor(vx/88)*88;px<vx+cam.viewW+88;px+=(low1215?176:88))
   for(const by of[y0+8+Math.sin(px*.004+seed)*20,y1-8+Math.sin(px*.004+seed+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#2c1a14':'#3d2820';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#ff8a3a';x.beginPath();x.ellipse(px,by-20,29,9,0,0,7);x.fill()}}
function lavaBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*6.2)*2.8:Math.sin(T*1.35)*1;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+22,156);
    x.fillStyle='#241612';x.beginPath();x.ellipse(1024,dy+10,160,40,0,0,7);x.fill();
    x.fillStyle='#3a241c';x.beginPath();x.ellipse(1024,dy-1,138,28,0,0,7);x.fill();
    for(const px of[914,1134]){shadowE(px,dy+15,42);
      x.fillStyle='#2c1a14';x.fillRect(px-24,dy-92,48,110);
      x.fillStyle='rgba(255,160,80,.3)';x.fillRect(px-24,dy-92,16,110);
      x.fillStyle='#17100e';x.fillRect(px-34,dy-116,68,28);
      const f=.5+.5*Math.sin(T*3+px);
      if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,150,70,.24)';x.beginPath();x.arc(px,dy-132,40,0,7);x.fill()}
      else{const g=x.createRadialGradient(px,dy-132,3,px,dy-132,52);
      g.addColorStop(0,'rgba(255,190,100,'+(.55+.32*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
      x.fillStyle=g;x.beginPath();x.arc(px,dy-132,52,0,7);x.fill()}
      x.fillStyle='#ff8a3a';x.beginPath();x.arc(px,dy-132,17,0,7);x.fill()}}
  for(let py=902;py<=1178;py+=46){
    const off=sway*Math.sin((py-902)/276*Math.PI);
    shadowE(1024+off,py+26,76);
    x.fillStyle='#241612';x.beginPath();x.ellipse(1024+off,py,68,30,0,0,7);x.fill();
    x.fillStyle='#4a3026';x.beginPath();x.ellipse(1024+off,py-7,58,24,0,0,7);x.fill();
    x.strokeStyle='rgba(255,140,60,.78)';x.lineCap='round';x.lineWidth=4;
    x.beginPath();x.moveTo(1024+off-42,py-4);
    x.quadraticCurveTo(1024+off,py-16,1024+off+42,py-4);x.stroke()}
  x.strokeStyle='#17100e';x.lineCap='round';x.lineWidth=8;
  for(const sx of[946,1102]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1190);x.stroke();
    x.lineWidth=4;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-30);x.lineTo(sx+sway,py+14);x.stroke()}x.lineWidth=8}
  if(on){for(let k=0;k<6;k++){const dy=((T*88+k*41)%104);
      x.fillStyle='rgba(255,190,100,.72)';x.beginPath();
      x.arc(1024+Math.sin(k*9+T*3)*44,hero.y+16+dy*.4,3.4,0,7);x.fill()}
    label(1024,800,'🌋 پل گدازه','#ffb27a',19,true)}
 }}}
/* v1215 Volcano Earth Heart lava bridge main environment:
   lava bridge over the molten river kept; slope-farers camp,
   bridge-keepers ruins, first-ember shrine and lava-bridge
   watch hut, dense ash trees, obsidian rocks, fire crystals,
   lava lanterns and ember vents as separate depth entities
   with foundation, contact shadow and exact footprint.
   Bridge centre and branch-path centres stay open; lava
   beside bridge, posts, vents and landmarks closed. Detail
   and particles view only for FPS. */
function ashTree1215(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+8,64*s,20*s,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py+2,50*s,15*s,0,0,7);x.fill();
  x.strokeStyle='#1c100c';x.lineCap='round';x.lineWidth=15*s;
  x.beginPath();x.moveTo(px,py+4);x.quadraticCurveTo(px+Math.sin(T*1.2+seed)*5,py-78*s,px,py-138*s);x.stroke();
  x.lineWidth=8*s;
  for(const d of[-1,1]){x.beginPath();x.moveTo(px,py-96*s);
    x.quadraticCurveTo(px+d*46*s,py-122*s,px+d*70*s,py-160*s);x.stroke()}
  for(const d of[[-46,-164,52],[42,-172,58],[0,-208,62]]){
    x.fillStyle='#33211a';x.beginPath();x.ellipse(px+d[0]*s,py+d[1]*s,d[2]*s,34*s,0,0,7);x.fill();
    x.fillStyle='rgba(92,58,42,.72)';x.beginPath();x.ellipse(px+(d[0]-10)*s,py+(d[1]-10)*s,34*s,20*s,0,0,7);x.fill()}
  for(let k=0;k<7;k++){const f=.5+.5*Math.sin(T*3.2+seed+k*1.7);
    x.fillStyle='rgba(255,'+(140+Math.round(60*f))+',60,.95)';x.beginPath();
    x.arc(px+Math.sin(seed+k*2.4)*58*s,py-(150+((k*29)%66))*s,(3.4+2.4*f)*s,0,7);x.fill()}
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-268*s,'🌋 درخت خاکستر','#ffb27a',18,true);
}}}
function lavaLamp1215(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+11,44);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+6,48,18,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py,38,14,0,0,7);x.fill();
  x.strokeStyle='#1c100c';x.lineCap='round';x.lineWidth=10;
  x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.sin(T*1.4+seed)*4,py-92,px,py-176);x.stroke();
  const f=.5+.5*Math.sin(T*3.4+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,150,70,.24)';x.beginPath();x.arc(px,py-202,50,0,7);x.fill()}
  else{const g=x.createRadialGradient(px,py-202,3,px,py-202,66);
  g.addColorStop(0,'rgba(255,190,100,'+(.55+.32*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-202,66,0,7);x.fill()}
  x.fillStyle='#1c100c';x.fillRect(px-24,py-232,48,58);
  x.fillStyle='rgba(255,170,80,.96)';x.fillRect(px-17,py-225,34,44);
  x.fillStyle='#ffd28a';x.beginPath();x.ellipse(px,py-202,9,15+5*f,0,0,7);x.fill();
  x.fillStyle='#2c1a14';x.beginPath();x.moveTo(px-32,py-232);x.lineTo(px,py-262);
  x.lineTo(px+32,py-232);x.closePath();x.fill();
}}}
function volcanoCamp1215(labelText){return{y:1690,x:430,f:()=>{
  shadowE(430,1688,244);x.fillStyle='rgba(92,58,42,.45)';
  x.beginPath();x.ellipse(430,1656,246,86,0,0,7);x.fill();
  for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
    shadowE(tx,ty+54,102);x.fillStyle='#5d3426';x.beginPath();
    x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);
    x.closePath();x.fill();x.fillStyle='#3a241c';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);
    x.closePath();x.fill();
    x.fillStyle='#1c100c';x.beginPath();x.moveTo(tx-33*flip,ty+54);
    x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
    x.strokeStyle='#1c100c';x.lineWidth=6;x.lineCap='round';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx,ty-164);x.stroke();
    const wave=Math.sin(T*4.4+tx)*9;x.fillStyle='#ff8a3a';x.beginPath();
    x.moveTo(tx,ty-164);x.quadraticCurveTo(tx+46*flip,ty-156+wave,tx+66*flip,ty-138+wave);
    x.quadraticCurveTo(tx+30*flip,ty-132,tx,ty-128);x.closePath();x.fill()}
  shadowE(430,1674,68);x.fillStyle='#241612';x.beginPath();
  x.ellipse(430,1666,56,23,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*5.2);x.fillStyle='rgba(255,140,50,.96)';
  x.beginPath();x.ellipse(430+Math.sin(T*3)*5,1642,23,42+12*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,226,160,.98)';x.beginPath();
  x.ellipse(430,1652,11,24+7*f,0,0,7);x.fill();
  x.strokeStyle='#1c100c';x.lineWidth=16;x.lineCap='round';x.beginPath();
  x.moveTo(326,1718);x.lineTo(522,1728);x.stroke();
  if(dist(hero.x,hero.y,430,1650)<980)
    label(430,1438,labelText||'⛺ اردوگاه دامنه‌روان','#ffb27a',20,true);
}}}
function volcanoRuins1215(labelText){return{y:1690,x:1620,f:()=>{
  shadowE(1620,1688,252);x.fillStyle='rgba(92,58,42,.42)';
  x.beginPath();x.ellipse(1620,1656,254,88,0,0,7);x.fill();
  for(const[px,h]of[[1430,190],[1560,250],[1690,210],[1810,160]]){
    shadowE(px,1680,52);x.fillStyle='#3d2a24';x.fillRect(px-34,1680-h,68,h);
    x.fillStyle='rgba(255,170,80,.28)';x.fillRect(px-34,1680-h,20,h);
    x.fillStyle='#241612';x.fillRect(px-46,1662-h,92,24);
    x.strokeStyle='rgba(255,140,60,.65)';x.lineWidth=3.4;x.lineCap='round';
    for(let k=1;k<4;k++){x.beginPath();x.moveTo(px-34,1680-h+k*h/4);
      x.quadraticCurveTo(px,1680-h+k*h/4+10,px+34,1680-h+k*h/4);x.stroke()}}
  x.fillStyle='#4a3026';x.fillRect(1430,1418,380,26);
  x.fillStyle='rgba(255,170,80,.5)';x.fillRect(1442,1424,356,8);
  shadowE(1620,1696,58);x.fillStyle='#3d2a24';x.beginPath();
  x.ellipse(1620,1690,56,22,0,0,7);x.fill();
  x.fillStyle='#2c1a14';x.fillRect(1592,1560,56,128);
  const f=.5+.5*Math.sin(T*3.1);x.fillStyle='#ff7a26';x.beginPath();
  x.moveTo(1588,1560);x.lineTo(1620,1458-10*f);x.lineTo(1652,1560);x.closePath();x.fill();
  x.fillStyle='#ffd28a';x.beginPath();
  x.moveTo(1606,1560);x.lineTo(1620,1500-8*f);x.lineTo(1634,1560);x.closePath();x.fill();
  if(dist(hero.x,hero.y,1620,1650)<980)
    label(1620,1330,labelText||'🏛 ویرانهٔ پل‌بانان گدازه','#ffb27a',20,true);
}}}
function volcanoShrine1215(labelText){return{y:510,x:430,f:()=>{
  shadowE(430,508,196);x.fillStyle='rgba(92,58,42,.42)';
  x.beginPath();x.ellipse(430,480,198,72,0,0,7);x.fill();
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,px=430+Math.cos(a)*146,
    py=480+Math.sin(a)*48,h=66+((k*37)%48);
    shadowE(px,py+8,30);x.fillStyle=k%2?'#3d2a24':'#4a3026';x.beginPath();
    x.moveTo(px-21,py+8);x.lineTo(px-13,py-h);x.lineTo(px+8,py-h-14);
    x.lineTo(px+21,py+8);x.closePath();x.fill();
    x.fillStyle='rgba(255,170,80,.85)';x.beginPath();
    x.moveTo(px-9,py-8);x.lineTo(px+2,py-h+8);x.lineTo(px+11,py-8);
    x.closePath();x.fill()}
  shadowE(430,488,68);x.fillStyle='#241612';x.beginPath();
  x.ellipse(430,478,72,25,0,0,7);x.fill();
  x.fillStyle='#3d2a24';x.fillRect(386,410,88,58);
  x.fillStyle='#4a3026';x.fillRect(374,396,112,20);
  const f=.5+.5*Math.sin(T*3);
  if(!(typeof perfScale!=='undefined'&&perfScale<.62)){
    const g=x.createRadialGradient(430,330,4,430,330,104);
    g.addColorStop(0,'rgba(255,180,90,'+(.38+.24*f)+')');
    g.addColorStop(1,'rgba(255,90,20,0)');
    x.fillStyle=g;x.beginPath();x.arc(430,330,104,0,7);x.fill()}
  x.fillStyle='#ff7a26';x.beginPath();
  x.moveTo(392,396);x.lineTo(430,282-12*f);x.lineTo(468,396);x.closePath();x.fill();
  x.fillStyle='#ffd28a';x.beginPath();
  x.moveTo(414,396);x.lineTo(430,326-10*f);x.lineTo(446,396);x.closePath();x.fill();
  if(dist(hero.x,hero.y,430,442)<980)
    label(430,230,labelText||'✦ زیارتگاه اخگر نخست','#ffb27a',20,true);
}}}
function volcanoWatch1215(labelText){return{y:590,x:1720,f:()=>{
  shadowE(1720,588,150);x.fillStyle='rgba(92,58,42,.42)';
  x.beginPath();x.ellipse(1720,560,152,52,0,0,7);x.fill();
  for(const dx of[-86,86]){x.fillStyle='#1c100c';
    x.fillRect(1720+dx-14,380,28,190);
    x.fillStyle='rgba(255,170,80,.26)';x.fillRect(1720+dx-14,380,10,190)}
  x.strokeStyle='#1c100c';x.lineWidth=12;x.lineCap='round';
  x.beginPath();x.moveTo(1634,540);x.lineTo(1806,420);
  x.moveTo(1806,540);x.lineTo(1634,420);x.stroke();
  x.fillStyle='#4a3026';x.fillRect(1604,300,232,96);
  x.fillStyle='rgba(255,170,80,.26)';x.fillRect(1604,300,64,96);
  x.fillStyle='#2c1a14';x.beginPath();
  x.moveTo(1576,302);x.lineTo(1720,196);x.lineTo(1864,302);x.closePath();x.fill();
  x.fillStyle='#5d3426';x.beginPath();
  x.moveTo(1576,302);x.lineTo(1720,196);x.lineTo(1746,302);x.closePath();x.fill();
  const f=.5+.5*Math.sin(T*3.6);x.fillStyle='#1c100c';x.fillRect(1688,322,64,54);
  x.fillStyle='rgba(255,170,80,.96)';x.fillRect(1695,329,50,40);
  x.fillStyle='#ffd28a';x.beginPath();x.ellipse(1720,348,10,15+5*f,0,0,7);x.fill();
  x.strokeStyle='#1c100c';x.lineWidth=7;x.beginPath();
  x.moveTo(1720,232);x.lineTo(1720,178);x.stroke();
  const wave=Math.sin(T*4.6)*9;x.fillStyle='#ff8a3a';x.beginPath();
  x.moveTo(1720,178);x.quadraticCurveTo(1770,186+wave,1792,204+wave);
  x.quadraticCurveTo(1752,210,1720,214);x.closePath();x.fill();
  if(dist(hero.x,hero.y,1720,480)<980)
    label(1720,130,labelText||'🛖 کلبهٔ دیده‌بانی پل گدازه','#ffb27a',20,true);
}}}
function richLavaDetail1215(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1215 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,800],[1024,640],[1024,460]]);
  ashPathStones(cam,[[360,760],[360,620]]);ashPathStones(cam,[[1690,700]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,1320],[360,1460]]);
  ashPathStones(cam,[[1690,1320],[1690,1460]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1215,gy/s+1225),px=gx+26+h*92,py=gy+28+hash(gy,gx+1215)*86;
    if(py>890&&py<1190)continue; /* lava river owns the band */
    if(h<.30){x.fillStyle='rgba(92,58,42,.5)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,140,60,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#3d2a24':'#4a3026';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,190,100,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,72,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(36,22,18,.52)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#3d2a24':'#4a3026';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,120,50,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,140,60,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,226,160,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,170,80,.48)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* ember motes, view only */
    const px=vx+((hash(k,1215)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1225)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,170,80,.58)':'rgba(255,226,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1215=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[620,620,.7],[1420,620,.7],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const ROCKS1215=[[300,820,.6],[1740,820,.6],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[330,520,1],[1290,360,.55],
 [420,760,.55],[1630,760,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1215=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,800],[1170,800],[700,1380],[1350,1380],
 [360,700],[1690,700]];
const CRYSTALS1215=[[520,1400,.95],[1528,1400,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,820,.8],[1410,820,.8]];
const CRATE1215=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1215=[[620,1320],[1450,760],[620,760],[1420,1320]];
AREAS.z8_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* lava beside bridge */
  for(const px2 of[914,1134])for(const py2 of[902,1178])
    if(dist(px,py,px2,py2)<30)return true; /* bridge posts */
  for(const t of TREES1215)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1215)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1215)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1215)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1215)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1215)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#33211a','rgba(92,58,42,.52)','rgba(64,40,30,.58)',
    (px,py)=>py>890&&py<1190);
  richLavaDetail1215(cam);lavaBand(cam,900,1180,81);emberDrift(cam,81);
  ents.push(lavaBridge(),
    signPost(900,1310,'دامنه خاکستر زنده — از پل گدازه رد شو'),
    signPost(1270,650,'رود گدازه ↘'),
    signPost(760,1760,'اردوگاه دامنه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پل‌بانان گدازه →'),
    signPost(360,620,'زیارتگاه اخگر نخست ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی پل گدازه ↑'));
  TREES1215.forEach((t,k)=>ents.push(ashTree1215(t[0],t[1],t[2],k*1.37+1215)));
  ROCKS1215.forEach((r,k)=>ents.push(obsidianRock(r[0],r[1],r[2],k+1225)));
  CRYSTALS1215.forEach((c,k)=>ents.push(fireCrystal(c[0],c[1],c[2],k*2.5+81)));
  LANTERNS1215.forEach((l,k)=>ents.push(lavaLamp1215(l[0],l[1],k*1.7+215)));
  CRATE1215.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1215.forEach((v,k)=>ents.push(emberVent(v[0],v[1],k*1.9+2.2)));
  ents.push(volcanoCamp1215(),volcanoRuins1215(),volcanoShrine1215(),volcanoWatch1215());
 }};
const STEP82=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function obsidianSteps(){const on=STEP82.some(p=>dist(hero.x,hero.y,p[0],p[1])<74);
  const low1216=typeof perfScale!=='undefined'&&perfScale<.62; /* v1216 obsidian steps adapt under pressure: ripples sparse */
  return{y:1240,x:1024,f:()=>{
  STEP82.forEach((p,k)=>{const bob=Math.sin(T*2.1+k*1.4)*3.2;
    shadowE(p[0],p[1]+32,84);
    x.fillStyle='#17100e';x.beginPath();x.ellipse(p[0],p[1]+bob,72,34,0,0,7);x.fill();
    x.fillStyle='#3d2a24';x.beginPath();x.ellipse(p[0],p[1]-8+bob,60,27,0,0,7);x.fill();
    x.strokeStyle='rgba(255,140,60,.8)';x.lineCap='round';x.lineWidth=4.4;
    x.beginPath();x.moveTo(p[0]-44,p[1]-8+bob);
    x.quadraticCurveTo(p[0],p[1]-24+bob,p[0]+44,p[1]-8+bob);x.stroke();
    if(!low1216||k%2===0){x.strokeStyle='rgba(255,190,100,.62)';x.lineWidth=3.6;
    const ph=(T*.42+k*.17)%1;x.beginPath();
    x.ellipse(p[0],p[1]+26,30+ph*62,9+ph*18,0,0,7);x.stroke()}});
  if(on)label(1024,500,'🖤 پریدن روی سنگ‌های ابسیدین','#ffb27a',19,true);
 }}}
/* v1216 Volcano Earth Heart obsidian stones main environment:
   floating obsidian stepping stones over the black lava river
   kept; river-farers camp, obsidian-keepers ruins, black river
   shrine and obsidian-stones watch hut, dense ash trees,
   obsidian rocks, fire crystals, lava lanterns and ember vents
   as separate depth entities with foundation, contact shadow
   and exact footprint. Stone centres and branch-path centres
   stay open; black lava beside stones, vents and landmarks
   closed. Detail and particles view only for FPS. */
function richBlackLavaDetail1216(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1216 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,560],[1024,460]]);
  ashPathStones(cam,[[360,560]]);ashPathStones(cam,[[1690,620]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1216,gy/s+1226),px=gx+26+h*92,py=gy+28+hash(gy,gx+1216)*86;
    if(py>630&&py<1250)continue; /* black lava river owns the band */
    if(h<.30){x.fillStyle='rgba(36,22,18,.52)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,140,60,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#17100e':'#3d2a24';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,190,100,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,72,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(92,58,42,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#17100e':'#4a3026';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,120,50,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,140,60,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,226,160,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,170,80,.48)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* ember motes, view only */
    const px=vx+((hash(k,1216)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1226)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,170,80,.58)':'rgba(255,226,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1216=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,520,.8],[620,520,.7],[1420,520,.7],
 [1880,560,.8],[260,560,.65],[1880,460,.65],[240,1320,.8],[1808,1320,.8],
 [220,1420,.75],[1830,1420,.75],[220,1500,.85],[1880,1500,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const ROCKS1216=[[620,1480,1],[1428,1480,1],[520,520,.9],[1540,520,.9],
 [300,1320,.6],[1740,1320,.6],[900,1840,.55],[1160,1840,.55],
 [420,1360,.55],[1630,1360,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1216=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1320],[1170,1320],[880,560],[1170,560],[640,1380],[1410,1380],
 [360,560],[1690,620]];
const CRYSTALS1216=[[300,1420,.95],[1748,1420,.9],[180,620,.85],
 [1870,620,.85],[520,1560,.7],[1528,1560,.7],[640,420,.8],[1410,420,.8]];
const CRATE1216=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1216=[[620,1320],[1450,560],[300,1840],[1420,1320]];
AREAS.z8_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!STEP82.some(p=>dist(px,py,p[0],p[1])<66))return true; /* black lava beside stones */
  for(const t of TREES1216)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1216)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1216)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1216)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1216)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1216)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#33211a','rgba(92,58,42,.52)','rgba(64,40,30,.58)',
    (px,py)=>py>630&&py<1250);
  richBlackLavaDetail1216(cam);lavaBand(cam,640,1240,82);emberDrift(cam,82);
  ents.push(obsidianSteps(),signPost(900,1330,'رود گدازه سیاه — روی ابسیدین‌ها بپر'),
    signPost(1270,560,'رود گدازه سیاه ↘'),
    signPost(760,1760,'اردوگاه رودروان ←'),
    signPost(1240,1760,'ویرانهٔ سنگ‌بانان ابسیدین →'),
    signPost(360,560,'زیارتگاه رود سیاه ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی سنگ‌های ابسیدین ↑'));
  TREES1216.forEach((t,k)=>ents.push(ashTree1215(t[0],t[1],t[2],k*1.37+1216)));
  ROCKS1216.forEach((r,k)=>ents.push(obsidianRock(r[0],r[1],r[2],k+1226)));
  CRYSTALS1216.forEach((c,k)=>ents.push(fireCrystal(c[0],c[1],c[2],k*2.5+82)));
  LANTERNS1216.forEach((l,k)=>ents.push(lavaLamp1215(l[0],l[1],k*1.7+216)));
  CRATE1216.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1216.forEach((v,k)=>ents.push(emberVent(v[0],v[1],k*1.9+2.2)));
  ents.push(volcanoCamp1215('⛺ اردوگاه رودروان'),
    volcanoRuins1215('🏛 ویرانهٔ سنگ‌بانان ابسیدین'),
    volcanoShrine1215('✦ زیارتگاه رود سیاه'),
    volcanoWatch1215('🛖 کلبهٔ دیده‌بانی سنگ‌های ابسیدین'));
 }};
const CLIMB83=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onClimb83(px,py){for(let k=0;k<CLIMB83.length-1;k++)
  if(distSeg(px,py,CLIMB83[k],CLIMB83[k+1])<74)return true;return false}
function volcanoMassif(){const on=onClimb83(hero.x,hero.y)&&hero.y<1050;
  const low1217=typeof perfScale!=='undefined'&&perfScale<.62; /* v1217 live v1216 FPS final7 avg5 worst4: volcano tier strokes/handholds/cave glow adapt under pressure */
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,570);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#33211a'],
               [574,788,1474,788,1374,590,674,590,'#452c22'],
               [674,610,1374,610,1284,450,764,450,'#57382a']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,160,80,.18)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+34);x.lineTo(t[6]+42,t[7]+34);
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,120,50,.5)';x.lineCap='round';x.lineWidth=4;
    for(let k=1;k<4;k+=(low1217?2:1)){const yy=t[1]-(t[1]-t[7])*k/4;
      x.beginPath();x.moveTo(t[0]+(t[6]-t[0])*k/4,yy);
      x.quadraticCurveTo(1024,yy+22,t[2]-(t[2]-t[4])*k/4,yy);x.stroke()}}
  x.fillStyle='#6e4a36';x.beginPath();x.ellipse(1024,462,274,58,0,0,7);x.fill();
  x.strokeStyle='#8a5f42';x.lineCap='round';x.lineWidth=68;
  x.beginPath();x.moveTo(CLIMB83[0][0],CLIMB83[0][1]);
  for(const p of CLIMB83.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(40,22,16,.55)';x.lineWidth=4;x.setLineDash([16,20]);
  x.beginPath();x.moveTo(CLIMB83[0][0],CLIMB83[0][1]);
  for(const p of CLIMB83.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<16;k+=(low1217?2:1)){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB83[seg][0]+(CLIMB83[seg+1][0]-CLIMB83[seg][0])*u+(k%2?78:-78);
    const py=CLIMB83[seg][1]+(CLIMB83[seg+1][1]-CLIMB83[seg][1])*u;
    shadowE(px,py+8,34);
    x.fillStyle='#241612';x.beginPath();
    x.moveTo(px-34,py+10);x.lineTo(px-10,py-48);x.lineTo(px+18,py-34);
    x.lineTo(px+36,py+10);x.closePath();x.fill();
    x.strokeStyle='rgba(255,140,60,.78)';x.lineWidth=3.6;
    x.beginPath();x.moveTo(px-6,py-38);x.quadraticCurveTo(px+4,py-16,px+14,py+2);x.stroke();
    x.strokeStyle='#17100e';x.lineWidth=7;x.beginPath();
    x.moveTo(px,py+4);x.lineTo(px+(k%2?-32:32),py-8);x.stroke()}
  /* fire-crystal cave mouth at the summit, centre open */
  shadowE(1024,470,120);
  x.fillStyle='#241612';x.beginPath();x.ellipse(1024,462,118,42,0,0,7);x.fill();
  x.fillStyle='#120c0a';x.beginPath();
  x.moveTo(940,462);x.quadraticCurveTo(1024,318,1108,462);x.closePath();x.fill();
  const f=.5+.5*Math.sin(T*3.1);
  if(low1217){x.fillStyle='rgba(255,150,70,.26)';x.beginPath();x.arc(1024,430,86,0,7);x.fill()} /* v1217 cave glow flat under pressure */
  else{const g=x.createRadialGradient(1024,430,3,1024,430,86);
  g.addColorStop(0,'rgba(255,190,100,'+(.55+.3*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=g;x.beginPath();x.arc(1024,430,86,0,7);x.fill()}
  for(const d of[[-72,-118],[72,-118],[-38,-152],[38,-152]]){
    x.fillStyle='#ff7a26';x.beginPath();
    x.moveTo(1024+d[0]-18,462);x.lineTo(1024+d[0],462+d[1]);x.lineTo(1024+d[0]+18,462);
    x.closePath();x.fill()}
  x.strokeStyle='#17100e';x.lineWidth=9;x.beginPath();
  x.moveTo(1160,462);x.lineTo(1160,332);x.stroke();
  const wav=Math.sin(T*4.2)*7;
  x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(1160,334);
  x.quadraticCurveTo(1216,324+wav,1256,340+wav);x.lineTo(1160,368);x.closePath();x.fill();
  if(on){for(let k=0;k<6;k++){const dy=((T*84+k*39)%92);
      x.fillStyle='rgba(255,190,100,.62)';x.beginPath();
      x.arc(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,3.4,0,7);x.fill()}
    label(1024,250,'🧗 بالا رفتن از آتشفشان','#ffb27a',19,true)}
 }}}
/* v1217 Volcano Earth Heart climb/crystal cave main environment:
   switchback climb beside obsidian handholds and fire-crystal
   cave mouth kept; climb-farers camp, cave-keepers ruins,
   fire-crystal shrine and crystal-cave watch hut, dense ash
   trees, obsidian rocks, fire crystals, lava lanterns and
   ember vents as separate depth entities with foundation,
   contact shadow and exact footprint. Climb centre, summit
   and branch-path centres stay open; volcano body beside the
   climb, cave mouth sides, vents and landmarks closed.
   Detail and particles view only for FPS. */
function richVolcanoClimbDetail1217(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1217 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280],[1024,1120]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[360,620],[360,760]]);ashPathStones(cam,[[1690,700],[1690,820]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1217,gy/s+1227),px=gx+26+h*92,py=gy+28+hash(gy,gx+1217)*86;
    if(px>440&&px<1610&&py>440&&py<1070)continue; /* volcano massif owns the centre */
    if(h<.30){x.fillStyle='rgba(36,22,18,.52)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,140,60,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#17100e':'#3d2a24';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,190,100,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,72,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(92,58,42,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#17100e':'#4a3026';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,120,50,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,140,60,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,226,160,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,170,80,.48)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* ember motes, view only */
    const px=vx+((hash(k,1217)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1227)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,170,80,.58)':'rgba(255,226,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1217=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,620,.8],[300,760,.7],[1740,760,.7],
 [1880,700,.8],[260,960,.65],[1790,960,.65],[240,1160,.8],[1808,1160,.8],
 [220,1320,.75],[1830,1320,.75],[220,1420,.85],[1880,1420,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6]];
const ROCKS1217=[[320,590,1],[1540,620,.9],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[420,760,.55],[1630,760,.6],
 [640,1760,.5],[1410,1760,.5],[220,1760,.6],[1830,1760,.6],
 [620,1480,.55],[1428,1480,.55]];
const LANTERNS1217=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[760,360],[1290,360],[700,1380],[1350,1380],
 [360,620],[1690,700]];
const CRYSTALS1217=[[540,1420,.95],[1510,1420,.9],[300,600,.85],
 [1750,660,.85],[300,1240,.7],[1750,1240,.7],[640,420,.8],[1410,420,.8]];
const CRATE1217=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1217=[[620,960],[1450,760],[300,1840],[1420,1320]];
const ROCK83=[[320,590,1],[1720,610,.95],[400,1660,1],[1640,1660,.95]];
const CRY83=[[540,1420,.95],[1510,1420,.9],[620,1560,.8]];
AREAS.z8_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298&&dist(px,py,1024,462)>96;
    if(!onClimb83(px,py)&&!top)return true;
  }
  if(dist(px,py,1024,462)<96&&py<560)return true;
  for(const t of TREES1217)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1217)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1217)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1217)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1217)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1217)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#2e1e18','rgba(84,52,38,.52)','rgba(58,36,28,.58)',
    (px,py)=>py>440&&py<1070);
  richVolcanoClimbDetail1217(cam);emberDrift(cam,83);
  ents.push(volcanoMassif(),
    signPost(900,1090,'غارهای بلور آتش — از شیب آتشفشان بالا برو'),
    signPost(1270,1090,'غار بلور آتش ↗'),
    signPost(760,1760,'اردوگاه صعودروان ←'),
    signPost(1240,1760,'ویرانهٔ غاربانان بلور →'),
    signPost(360,620,'زیارتگاه بلور آتش ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی غار بلور آتش ↑'));
  TREES1217.forEach((t,k)=>ents.push(ashTree1215(t[0],t[1],t[2],k*1.37+1217)));
  ROCKS1217.forEach((r,k)=>ents.push(obsidianRock(r[0],r[1],r[2],k+1227)));
  CRYSTALS1217.forEach((c,k)=>ents.push(fireCrystal(c[0],c[1],c[2],k*2.5+83)));
  LANTERNS1217.forEach((l,k)=>ents.push(lavaLamp1215(l[0],l[1],k*1.7+217)));
  CRATE1217.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1217.forEach((v,k)=>ents.push(emberVent(v[0],v[1],k*1.9+2.2)));
  ents.push(volcanoCamp1215('⛺ اردوگاه صعودروان'),
    volcanoRuins1215('🏛 ویرانهٔ غاربانان بلور'),
    volcanoShrine1215('✦ زیارتگاه بلور آتش'),
    volcanoWatch1215('🛖 کلبهٔ دیده‌بانی غار بلور آتش'));
 }};
const SLIDE84=[[1024,690],[890,806],[1032,926],[896,1046],[1024,1186]];
function onSlide84(px,py){for(let k=0;k<SLIDE84.length-1;k++)
  if(distSeg(px,py,SLIDE84[k],SLIDE84[k+1])<58)return true;return false}
function ashSlide(){const on=onSlide84(hero.x,hero.y)&&hero.y>640&&hero.y<1240;
  const low1218=typeof perfScale!=='undefined'&&perfScale<.62; /* v1218 live v1217 badge exact FPS6-12 avg8-9 worst4-6 final9: crater rim banks/ash streaks adapt under pressure */
  return{y:1240,x:1024,f:()=>{
  /* crater rim banks either side of the ash channel */
  for(const side of[-1,1])for(let k=0;k<18;k+=(low1218?2:1)){ /* v1218 rim banks alternate under pressure */
    const t=k/17,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=SLIDE84[seg][0]+(SLIDE84[seg+1][0]-SLIDE84[seg][0])*u+side*118;
    const py=SLIDE84[seg][1]+(SLIDE84[seg+1][1]-SLIDE84[seg][1])*u;
    shadowE(px,py+14,52);
    x.fillStyle=k%2?'#33211a':'#452c22';x.beginPath();
    x.moveTo(px-54,py+16);x.lineTo(px-20,py-42-hash(px,py)*18);
    x.lineTo(px+22,py-48);x.lineTo(px+56,py+16);x.closePath();x.fill();
    x.fillStyle='#ff8a3a';x.beginPath();x.ellipse(px,py-34,30,9,0,0,7);x.fill()}
  x.strokeStyle='#241612';x.lineCap='round';x.lineWidth=118;
  x.beginPath();x.moveTo(SLIDE84[0][0],SLIDE84[0][1]);
  for(const p of SLIDE84.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='#7a6a58';x.lineWidth=92;
  x.beginPath();x.moveTo(SLIDE84[0][0],SLIDE84[0][1]);
  for(const p of SLIDE84.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(255,190,120,.55)';x.lineWidth=5;x.setLineDash([22,26]);
  x.beginPath();x.moveTo(SLIDE84[0][0],SLIDE84[0][1]);
  for(const p of SLIDE84.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<22;k+=(low1218?2:1)){const t=((T*.16+k/22)%1) /* v1218 ash streaks sparse under pressure */,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=SLIDE84[seg][0]+(SLIDE84[seg+1][0]-SLIDE84[seg][0])*u+Math.sin(k*9)*30;
    const py=SLIDE84[seg][1]+(SLIDE84[seg+1][1]-SLIDE84[seg][1])*u;
    x.fillStyle='rgba(230,214,190,.66)';x.beginPath();
    x.ellipse(px,py,16,6,.5,0,7);x.fill()}
  SLIDE84.forEach((p,k)=>{shadowE(p[0],p[1]+30,76);
    x.fillStyle='#8a7a64';x.beginPath();x.ellipse(p[0],p[1]+8,72,27,0,0,7);x.fill();
    x.fillStyle='#b8a888';x.beginPath();x.ellipse(p[0],p[1],58,21,0,0,7);x.fill();
    x.strokeStyle='#17100e';x.lineWidth=7;x.beginPath();
    x.moveTo(p[0]+54,p[1]-6);x.lineTo(p[0]+54,p[1]-82);x.stroke();
    const wav=Math.sin(T*4+k)*6;
    x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(p[0]+54,p[1]-82);
    x.quadraticCurveTo(p[0]+92,p[1]-88+wav,p[0]+118,p[1]-76+wav);
    x.lineTo(p[0]+54,p[1]-58);x.closePath();x.fill()});
  if(on){for(let k=0;k<7;k++){const dy=((T*110+k*37)%104);
      x.fillStyle='rgba(230,214,190,.72)';x.beginPath();
      x.ellipse(hero.x+Math.sin(k*8+T*5)*34,hero.y+20+dy*.4,10,4.4,.4,0,7);x.fill()}
    label(1024,560,'🛝 سرسرهٔ خاکستر دهانه','#ffb27a',19,true)}
 }}}
/* v1218 Volcano Earth Heart ash slide/crater main environment:
   winding ash slide between crater rims kept; slide-farers camp,
   crater-keepers ruins, crater shrine and ash-slide watch hut,
   dense ash trees, obsidian rocks, fire crystals, lava lanterns
   and ember vents as separate depth entities with foundation,
   contact shadow and exact footprint. Slide centre and branch
   path centres stay open; crater body beside the slide, vents
   and landmarks closed. Detail and particles view only. */
function richAshSlideDetail1218(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1218 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1300]]);
  ashPathStones(cam,[[1024,620],[1024,500],[1024,380]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1218,gy/s+1228),px=gx+26+h*92,py=gy+28+hash(gy,gx+1218)*86;
    if(py>620&&py<1260)continue; /* crater slide owns the middle */
    if(h<.30){x.fillStyle='rgba(36,22,18,.52)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,140,60,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#17100e':'#3d2a24';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,190,100,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,72,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(92,58,42,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#17100e':'#4a3026';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,120,50,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,140,60,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,226,160,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,170,80,.48)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* ember motes, view only */
    const px=vx+((hash(k,1218)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1228)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,170,80,.58)':'rgba(255,226,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1218=[[220,320,.95],[620,240,.85],[900,300,.7],[1160,300,.7],
 [1420,240,.85],[1880,320,.9],[240,560,.8],[1808,560,.8],
 [220,1320,.75],[1830,1320,.75],[220,1420,.85],[1880,1420,.85],
 [360,1840,.8],[620,1840,.8],[820,1840,.7],[1240,1840,.7],
 [1420,1840,.75],[1740,1840,.85],[700,1760,.6],[1350,1760,.6],
 [260,620,.65],[1790,620,.65],[240,1280,.7],[1808,1280,.7],
 [520,560,.6],[1530,560,.6]];
const ROCKS1218=[[320,590,1],[1540,620,.9],[300,1260,.6],[1740,1260,.6],
 [900,1840,.55],[1160,1840,.55],[620,1480,.55],[1428,1480,.55],
 [640,1760,.5],[1410,1760,.5],[220,1760,.6],[1830,1760,.6],
 [520,520,.9],[1540,520,.9]];
const LANTERNS1218=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1300],[1170,1300],[760,360],[1290,360],[700,1380],[1350,1380],
 [880,620],[1170,620]];
const CRYSTALS1218=[[540,1420,.95],[1510,1420,.9],[300,1420,.85],
 [1748,1420,.85],[360,440,.85],[1690,440,.85],[640,420,.8],[1410,420,.8]];
const CRATE1218=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1218=[[620,960-360],[1450,760-160],[300,1840],[1420,1320]];
const ROCK84=[[620,1480,1],[1428,1480,1],[520,520,.9],[1540,520,.9]];
const CRY84=[[300,1420,.95],[1748,1420,.9],[360,440,.85],[1690,440,.85]];
AREAS.z8_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>640&&py<1240&&!onSlide84(px,py))return true;
  for(const t of TREES1218)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1218)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1218)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1218)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1218)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1218)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#2e1e18','rgba(84,52,38,.52)','rgba(58,36,28,.58)',
    (px,py)=>py>630&&py<1250);
  richAshSlideDetail1218(cam);emberDrift(cam,84);
  ents.push(ashSlide(),signPost(900,1330,'دهانه خشم زمین — از سرسرهٔ خاکستر پایین برو'),
    signPost(1270,560,'سرسرهٔ خاکستر ↘'),
    signPost(760,1760,'اردوگاه سرسره‌روان ←'),
    signPost(1240,1760,'ویرانهٔ دهانه‌بانان →'),
    signPost(360,620,'زیارتگاه دهانه ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی سرسرهٔ خاکستر ↑'));
  TREES1218.forEach((t,k)=>ents.push(ashTree1215(t[0],t[1],t[2],k*1.37+1218)));
  ROCKS1218.forEach((r,k)=>ents.push(obsidianRock(r[0],r[1],r[2],k+1228)));
  CRYSTALS1218.forEach((c,k)=>ents.push(fireCrystal(c[0],c[1],c[2],k*2.5+84)));
  LANTERNS1218.forEach((l,k)=>ents.push(lavaLamp1215(l[0],l[1],k*1.7+218)));
  CRATE1218.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1218.forEach((v,k)=>ents.push(emberVent(v[0],v[1],k*1.9+2.2)));
  ents.push(volcanoCamp1215('⛺ اردوگاه سرسره‌روان'),
    volcanoRuins1215('🏛 ویرانهٔ دهانه‌بانان'),
    volcanoShrine1215('✦ زیارتگاه دهانه'),
    volcanoWatch1215('🛖 کلبهٔ دیده‌بانی سرسرهٔ خاکستر'));
 }};
const WALL85=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function lavaWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=76+hash(px,w[1])*108;
    x.fillStyle=hash(px,9)<.5?'#33211a':'#452c22';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(255,160,80,.28)';x.fillRect(px,w[3]-h,72,13);
    x.strokeStyle='rgba(255,120,50,.62)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(px+14,w[3]-h+18);
    x.quadraticCurveTo(px+40,w[3]-h+62,px+24,w[3]-10);x.stroke();
    x.strokeStyle='rgba(20,12,10,.66)';x.lineWidth=3.2;
    x.strokeRect(px+3,w[3]-h+17,66,36);x.strokeRect(px+3,w[3]-47,66,41);
    x.fillStyle='#ff8a3a';x.beginPath();x.ellipse(px+36,w[3]-h-12,25,9,0,0,7);x.fill()}
}}}
function lavaPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#241612';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#3a241c';x.beginPath();x.ellipse(px,py+2,54*s,17*s,0,0,7);x.fill();
  x.fillStyle='#33211a';x.fillRect(px-35*s,py-178*s,70*s,184*s);
  x.fillStyle='rgba(255,160,80,.3)';x.fillRect(px-35*s,py-178*s,21*s,184*s);
  x.fillStyle='#241612';x.fillRect(px-49*s,py-200*s,98*s,29*s);
  x.fillRect(px-49*s,py-18*s,98*s,25*s);
  x.strokeStyle='rgba(255,120,50,.66)';x.lineCap='round';x.lineWidth=4*s;
  x.beginPath();x.moveTo(px-14*s,py-168*s);
  x.quadraticCurveTo(px+16*s,py-92*s,px-8*s,py-24*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.8+seed);
  const g=x.createRadialGradient(px,py-228*s,3,px,py-228*s,62*s);
  g.addColorStop(0,'rgba(255,190,100,'+(.52+.3*f)+')');g.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-228*s,62*s,0,7);x.fill();
  x.fillStyle='#ff7a26';x.beginPath();
  x.moveTo(px-24*s,py-202*s);x.quadraticCurveTo(px,py-282*s,px+24*s,py-202*s);
  x.quadraticCurveTo(px,py-184*s,px-24*s,py-202*s);x.closePath();x.fill();
  x.fillStyle='#ffd28a';x.beginPath();
  x.moveTo(px-11*s,py-202*s);x.quadraticCurveTo(px,py-246*s,px+11*s,py-202*s);
  x.quadraticCurveTo(px,py-190*s,px-11*s,py-202*s);x.closePath();x.fill();
}}}
function moltenHeartArena(){return{y:640,x:1024,f:()=>{
  const low1219=typeof perfScale!=='undefined'&&perfScale<.62; /* v1219 live v1218 badge exact FPS96-103 avg93-102 worst72 reload same place: molten heart gradients/spiral/rings adapt under pressure */
  shadowE(1024,632,346);
  x.fillStyle='#241612';x.beginPath();x.ellipse(1024,574,348,128,0,0,7);x.fill();
  if(low1219){x.fillStyle='#c85a1e'} /* v1219 arena floor flat under pressure */
  else{const g=x.createRadialGradient(1024,574,20,1024,574,334);
  g.addColorStop(0,'#ffd28a');g.addColorStop(.48,'#ff7a26');g.addColorStop(1,'#571f0e');
  x.fillStyle=g}x.beginPath();x.ellipse(1024,574,326,116,0,0,7);x.fill();
  x.strokeStyle='#ffb27a';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,306,106,0,0,7);x.stroke();
  x.strokeStyle='rgba(40,20,14,.72)';x.lineCap='round';x.lineWidth=6;
  for(let arm=0;arm<3;arm++){x.beginPath();
    for(let k=0;k<=42;k+=(low1219?3:1)){const t=k/42,ang=arm*2.1+t*5.4-T*1.2; /* v1219 spiral sparse under pressure */
      const rr=26+t*262,ox=1024+Math.cos(ang)*rr,oy=574+Math.sin(ang)*rr*.36;
      if(k===0)x.moveTo(ox,oy);else x.lineTo(ox,oy)}x.stroke()}
  x.strokeStyle='rgba(255,230,180,.72)';x.lineWidth=4.4;
  for(let k=0;k<(low1219?1:3);k++){const ph=(T*.4+k*.33)%1; /* v1219 rings sparse under pressure */
    x.beginPath();x.ellipse(1024,574,44+ph*252,16+ph*84,0,0,7);x.stroke()}
  /* obsidian wings + erupting heart behind the throne */
  for(const side of[-1,1]){
    x.fillStyle='#17100e';x.beginPath();
    x.moveTo(1024+side*70,500);x.quadraticCurveTo(1024+side*252,430,1024+side*286,252);
    x.quadraticCurveTo(1024+side*176,330,1024+side*150,470);
    x.quadraticCurveTo(1024+side*104,520,1024+side*70,500);x.closePath();x.fill();
    x.strokeStyle='rgba(255,140,60,.78)';x.lineWidth=5;
    x.beginPath();x.moveTo(1024+side*96,478);
    x.quadraticCurveTo(1024+side*208,398,1024+side*252,286);x.stroke()}
  const f=.5+.5*Math.sin(T*3.1);
  if(low1219){x.fillStyle='rgba(255,150,70,.26)'} /* v1219 heart glow flat under pressure */
  else{const hg=x.createRadialGradient(1024,392,3,1024,392,118);
  hg.addColorStop(0,'rgba(255,205,130,'+(.62+.3*f)+')');hg.addColorStop(1,'rgba(255,90,20,0)');
  x.fillStyle=hg}x.beginPath();x.arc(1024,392,118,0,7);x.fill();
  x.fillStyle='#ff7a26';x.beginPath();
  x.moveTo(966,452);x.quadraticCurveTo(1024,268,1082,452);
  x.quadraticCurveTo(1024,492,966,452);x.closePath();x.fill();
  x.fillStyle='#ffd28a';x.beginPath();
  x.moveTo(992,448);x.quadraticCurveTo(1024,332,1056,448);
  x.quadraticCurveTo(1024,470,992,448);x.closePath();x.fill();
  x.fillStyle='#33211a';x.fillRect(956,460,136,84);
  x.fillStyle='#57382a';x.fillRect(956,460,136,18);
  x.fillStyle='#ffb27a';x.fillRect(950,450,148,13);
  x.fillStyle='#fff0d0';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(255,240,208,.9)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,36+Math.sin(T*3.1)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,180,'👑 قلب مذاب زمین — قلب زمینِ بیدار','#ffb27a',20,true);
}}}
const PIL85=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
/* v1219 Volcano Earth Heart molten-heart boss arena main
   environment: molten spiral arena, obsidian wings and erupting
   heart throne kept; heart-farers camp, heart-keepers ruins,
   awakened-heart shrine and molten-heart watch hut, dense ash
   trees, obsidian rocks, fire crystals, lava lanterns and ember
   vents as separate depth entities with foundation, contact
   shadow and exact footprint. Wall gaps, arena south and branch
   path centres stay open; walls, pillars, throne, boss, vents
   and landmarks closed. Detail and particles view only for FPS.
   Visible designed boss beside the throne, exact name + health,
   never name-only. */
function volcanoBossGuardian1219(){
  return{y:560,x:1340,f:()=>{
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(8,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richMoltenHeartDetail1219(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1219 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280],
    [1024,1120],[1024,960],[1024,820]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1219,gy/s+1229),px=gx+26+h*92,py=gy+28+hash(gy,gx+1219)*86;
    if(((px-1024)/380)**2+((py-574)/170)**2<1)continue; /* arena floor owns the heart */
    if(h<.30){x.fillStyle='rgba(36,22,18,.52)';x.beginPath();
      x.ellipse(px,py,64,23,h*3,0,7);x.fill();
      x.strokeStyle='rgba(255,140,60,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#17100e':'#3d2a24';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,190,100,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,72,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
    }else if(h<.68){x.fillStyle='rgba(92,58,42,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#17100e':'#4a3026';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,120,50,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(255,140,60,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,226,160,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(255,170,80,.48)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* ember motes, view only */
    const px=vx+((hash(k,1219)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1229)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(255,170,80,.58)':'rgba(255,226,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1219=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,980,.65],[1790,980,.65],
 [240,1180,.75],[1808,1180,.75],[220,1420,.75],[1830,1420,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1219=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,980,.55],[1630,980,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1219=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[880,820],[1170,820],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1219=[[760,1120,.85],[1290,1120,.85],[520,1400,.95],
 [1528,1400,.9],[300,600,.85],[1750,660,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1219=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1219=[[520,1480],[1520,1480],[600,1080],[1448,1080]];
AREAS.z8_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL85)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL85)if(dist(px,py,p[0],p[1])<48*p[2])return true;
  if(dist(px,py,1024,498)<74)return true; /* throne */
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  for(const t of TREES1219)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1219)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1219)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1219)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1219)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1219)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#2e1e18','rgba(84,52,38,.52)','rgba(58,36,28,.58)',null);
  richMoltenHeartDetail1219(cam);emberDrift(cam,85);
  WALL85.forEach(w=>ents.push(lavaWall(w)));
  PIL85.forEach((p,k)=>ents.push(lavaPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(moltenHeartArena(),volcanoBossGuardian1219(),
    signPost(900,1460,'قلب مذاب زمین — میدان قلب بیدار ↑'),
    signPost(1240,1080,'حلقهٔ گدازه ↑'),
    signPost(760,1760,'اردوگاه قلب‌روان ←'),
    signPost(1240,1760,'ویرانهٔ قلب‌بانان →'),
    signPost(360,620,'زیارتگاه قلب بیدار ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی قلب مذاب ↑'));
  TREES1219.forEach((t,k)=>ents.push(ashTree1215(t[0],t[1],t[2],k*1.37+1219)));
  ROCKS1219.forEach((r,k)=>ents.push(obsidianRock(r[0],r[1],r[2],k+1229)));
  CRYSTALS1219.forEach((c,k)=>ents.push(fireCrystal(c[0],c[1],c[2],k*2.5+85)));
  LANTERNS1219.forEach((l,k)=>ents.push(lavaLamp1215(l[0],l[1],k*1.7+219)));
  CRATE1219.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1219.forEach((v,k)=>ents.push(emberVent(v[0],v[1],k*1.9+2.2)));
  ents.push(volcanoCamp1215('⛺ اردوگاه قلب‌روان'),
    volcanoRuins1215('🏛 ویرانهٔ قلب‌بانان'),
    volcanoShrine1215('✦ زیارتگاه قلب بیدار'),
    volcanoWatch1215('🛖 کلبهٔ دیده‌بانی قلب مذاب'));
 }};


/* v1171 region9 Eternal Ice Hall all5: ice bridge over the storm
   chasm, glacier switchback climb beside frozen knight statues to
   the silent tomb, mirror-lake floe stepping, ice slide through
   the dead kings hall, eternal-ice boss arena. Every shard/vent/
   crystal/pillar is its own depth entity with foundation, contact
   shadow and exact footprint. No whole-map plate. */
function snowFall(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?10:52);k++){ /* v1224 live v1223 FPS6-19: snow sparser under pressure */const px=vx+((hash(k,seed)*1700+T*(30+hash(k,seed+2)*42))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+T*(38+hash(k,seed+7)*30))%(cam.viewH+140))-70;
    const ph=.5+.5*Math.sin(T*2.4+k*2.1),r=1.8+ph*3.2;
    x.fillStyle='rgba(240,250,255,'+(.5+.4*ph)+')';
    x.beginPath();x.arc(px+Math.sin(T*1.8+k)*16,py,r,0,7);x.fill()}
  x.strokeStyle='rgba(210,235,255,.34)';x.lineCap='round';x.lineWidth=2.6;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?4:12);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*2.2+k*1.8);
    x.beginPath();x.moveTo(px-30-ph*22,py);
    x.quadraticCurveTo(px,py-10-ph*8,px+30+ph*22,py);x.stroke()}}
function iceShardRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,66*s);
  x.fillStyle='#5d7d99';x.beginPath();x.ellipse(px,py+9,70*s,23*s,0,0,7);x.fill();
  x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(px,py+2,57*s,18*s,0,0,7);x.fill();
  for(const d of[[-34,58,-96],[0,74,-138],[36,56,-88]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62)x.fillStyle='#a8cde8'; /* v1224 ice rock flat under pressure */
    else{const g=x.createLinearGradient(px+(d[0]-d[1]/2)*s,py,px+(d[0]+d[1]/2)*s,py);
    g.addColorStop(0,'#7fa8c9');g.addColorStop(.52,'#dff2ff');g.addColorStop(1,'#5d87ad');
    x.fillStyle=g}x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+10*s);x.lineTo(px+(d[0]-12)*s,py+d[2]*s);
    x.lineTo(px+(d[0]+16)*s,py+(d[2]+28)*s);x.lineTo(px+(d[0]+d[1]/2)*s,py+10*s);
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.85)';x.lineCap='round';x.lineWidth=3.4*s;
    x.beginPath();x.moveTo(px+(d[0]-8)*s,py+(d[2]+34)*s);
    x.quadraticCurveTo(px+d[0]*s,py-44*s,px+(d[0]+12)*s,py+2*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.4+seed);
  x.fillStyle='rgba(255,255,255,'+(.45+.35*f)+')';
  x.beginPath();x.ellipse(px,py-8*s,30*s,8*s,0,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-168*s,'❄️ تیغهٔ یخ ابدی','#bfe6ff',18,true);
}}}
function frostVent(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,58);
  x.fillStyle='#5d7d99';x.beginPath();x.ellipse(px,py+7,62,21,0,0,7);x.fill();
  x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(px,py,50,16,0,0,7);x.fill();
  x.fillStyle='#3d5a78';x.beginPath();x.ellipse(px,py-3,36,12,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*2.9+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62)x.fillStyle='rgba(170,220,255,.24)'; /* v1224 frost vent glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-8,3,px,py-8,58);
  g.addColorStop(0,'rgba(190,230,255,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(120,190,240,0)');
  x.fillStyle=g}x.beginPath();x.arc(px,py-8,58,0,7);x.fill();
  x.fillStyle='#eaf7ff';x.beginPath();x.ellipse(px,py-5,24,8,0,0,7);x.fill();
  x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py-6,12,4.4,0,0,7);x.fill();
  for(let k=0;k<6;k++){const rise=((T*46+k*27+seed*17)%96);
    x.fillStyle='rgba(235,248,255,.82)';x.beginPath();
    x.arc(px+Math.sin(k*7+T*2.4)*24,py-18-rise,3.2+rise*.03,0,7);x.fill()}
  x.strokeStyle='rgba(220,240,255,.55)';x.lineCap='round';x.lineWidth=9;
  x.beginPath();x.moveTo(px+8,py-34);
  x.quadraticCurveTo(px+30+Math.sin(T*1.4+seed)*10,py-96,px+12,py-152);x.stroke();
}}}
function iceCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,54*s);
  x.fillStyle='#5d7d99';x.beginPath();x.ellipse(px,py+7,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(px,py+1,46*s,15*s,0,0,7);x.fill();
  for(const d of[[-30,42,-104],[0,54,-150],[32,44,-112]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62)x.fillStyle='#9fd4f7'; /* v1224 ice crystal flat under pressure */
    else{const g=x.createLinearGradient(px+d[0]*s,py+d[2]*s,px+d[0]*s,py);
    g.addColorStop(0,'#ffffff');g.addColorStop(.48,'#9fd4f7');g.addColorStop(1,'#4d7fa8');
    x.fillStyle=g}x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+6*s);x.lineTo(px+d[0]*s,py+d[2]*s);
    x.lineTo(px+(d[0]+d[1]/2)*s,py+6*s);x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3*s;
    x.beginPath();x.moveTo(px+d[0]*s,py+d[2]*s);x.lineTo(px+(d[0]-8)*s,py-8*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.7+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62)x.fillStyle='rgba(170,220,255,.20)'; /* v1224 ice crystal glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-72*s,3,px,py-72*s,76*s);
  g.addColorStop(0,'rgba(170,220,255,'+(.36+.28*f)+')');g.addColorStop(1,'rgba(110,180,235,0)');
  x.fillStyle=g}x.beginPath();x.arc(px,py-72*s,76*s,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-182*s,'💎 بلور یخ','#bfe6ff',18,true);
}}}
function frozenBand(cam,y0,y1,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>y1+80||vy+cam.viewH<y0-80)return;
  const low1220=typeof perfScale!=='undefined'&&perfScale<.62; /* v1220 storm chasm gradients/glow adapt under pressure */
  if(low1220){x.fillStyle='#3d74a8';x.fillRect(vx,y0,cam.viewW,y1-y0)}
  else{const g=x.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,'#5d87ad');g.addColorStop(.42,'#2e5a86');
  g.addColorStop(.58,'#3d74a8');g.addColorStop(1,'#5d87ad');
  x.fillStyle=g}x.beginPath();x.moveTo(vx,y0+18);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,y0+18+Math.sin(px*.004+seed)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,y1-18+Math.sin(px*.004+seed+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/(low1220?220:150))*(low1220?220:150);px<vx+cam.viewW+220;px+=(low1220?220:150)) /* v1224 lake crack grid sparse under pressure */
   for(let py=y0+76;py<y1-40;py+=(low1220?170:118)){const h=hash(px,py+seed);if(h<.26)continue;
    const f=.5+.5*Math.sin(T*2.2+px*.03+py*.02);
    if(low1220){x.fillStyle='rgba(190,228,255,.22)'} /* v1220 chasm glow flat under pressure */
    else{const gg=x.createRadialGradient(px,py,3,px,py,76);
    gg.addColorStop(0,'rgba(215,240,255,'+(.3+.26*f)+')');
    gg.addColorStop(1,'rgba(140,200,245,0)');
    x.fillStyle=gg}x.beginPath();x.ellipse(px,py,76,30,0,0,7);x.fill();
    x.strokeStyle='rgba(240,250,255,.75)';x.lineCap='round';x.lineWidth=3.4;
    x.beginPath();x.moveTo(px-52,py);
    x.lineTo(px-18,py-12+h*16);x.lineTo(px+14,py+8-h*12);x.lineTo(px+52,py-6);x.stroke();
    x.beginPath();x.moveTo(px-8,py-26);x.lineTo(px+6,py);x.lineTo(px-14,py+24);x.stroke();
    x.fillStyle='rgba(20,44,72,.55)';x.beginPath();
    x.ellipse(px+36,py+18,30,10,h,0,7);x.fill()}
  for(let px=Math.floor(vx/(low1220?132:88))*(low1220?132:88);px<vx+cam.viewW+132;px+=(low1220?132:88)) /* v1224 lake edge rocks sparse under pressure */
   for(const by of[y0+8+Math.sin(px*.004+seed)*20,y1-8+Math.sin(px*.004+seed+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#7fa8c9':'#a8cde8';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-25-hash(px,by)*15);
    x.lineTo(px+18,by-29);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,by-20,29,9,0,0,7);x.fill()}}
function iceBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*5.4)*2.4:Math.sin(T*1.2)*.8;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+22,156);
    x.fillStyle='#5d7d99';x.beginPath();x.ellipse(1024,dy+10,160,40,0,0,7);x.fill();
    x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(1024,dy-1,138,28,0,0,7);x.fill();
    for(const px of[914,1134]){shadowE(px,dy+15,42);
      x.fillStyle='#7fa8c9';x.fillRect(px-24,dy-92,48,110);
      x.fillStyle='rgba(255,255,255,.5)';x.fillRect(px-24,dy-92,16,110);
      x.fillStyle='#5d87ad';x.fillRect(px-34,dy-116,68,28);
      const f=.5+.5*Math.sin(T*2.6+px);
      const g=x.createRadialGradient(px,dy-132,3,px,dy-132,52);
      g.addColorStop(0,'rgba(190,230,255,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(120,190,240,0)');
      x.fillStyle=g;x.beginPath();x.arc(px,dy-132,52,0,7);x.fill();
      x.fillStyle='#eaf7ff';x.beginPath();x.arc(px,dy-132,17,0,7);x.fill()}}
  for(let py=902;py<=1178;py+=46){
    const off=sway*Math.sin((py-902)/276*Math.PI);
    shadowE(1024+off,py+26,76);
    x.fillStyle='rgba(110,170,220,.88)';x.beginPath();x.ellipse(1024+off,py,68,30,0,0,7);x.fill();
    x.fillStyle='rgba(215,240,255,.94)';x.beginPath();x.ellipse(1024+off,py-7,58,24,0,0,7);x.fill();
    x.strokeStyle='rgba(255,255,255,.9)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(1024+off-42,py-4);
    x.quadraticCurveTo(1024+off,py-16,1024+off+42,py-4);x.stroke()}
  x.strokeStyle='#dff2ff';x.lineCap='round';x.lineWidth=8;
  for(const sx of[946,1102]){x.beginPath();x.moveTo(sx,890);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1190);x.stroke();
    x.lineWidth=4;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-30);x.lineTo(sx+sway,py+16);x.stroke();
      x.fillStyle='#ffffff';x.beginPath();
      x.moveTo(sx+sway-6,py+14);x.lineTo(sx+sway,py+40);x.lineTo(sx+sway+6,py+14);
      x.closePath();x.fill()}x.lineWidth=8}
  if(on){for(let k=0;k<6;k++){const dy=((T*80+k*41)%104);
      x.fillStyle='rgba(255,255,255,.8)';x.beginPath();
      x.arc(1024+Math.sin(k*9+T*3)*44,hero.y+16+dy*.4,3.2,0,7);x.fill()}
    label(1024,800,'🧊 پل یخی دروازهٔ طوفان','#bfe6ff',19,true)}
 }}}
/* v1220 Eternal Ice Hall ice bridge storm chasm main
   environment: transparent ice bridge over the storm chasm kept;
   storm-farers camp, bridge-keepers ruins, storm-gate shrine and
   ice-bridge watch hut, dense snow pines, ice shard rocks, ice
   crystals, ice lanterns and frost vents as separate depth
   entities with foundation, contact shadow and exact footprint.
   Bridge centre and branch path centres stay open; chasm beside
   the bridge, bridge towers, vents and landmarks closed. Detail
   and snow view only for FPS. Visible designed monsters with
   exact names + health, never name-only. */
function iceLamp1220(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+11,44);
  x.fillStyle='#3d5a78';x.beginPath();x.ellipse(px,py+6,48,18,0,0,7);x.fill();
  x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(px,py,38,14,0,0,7);x.fill();
  x.strokeStyle='#2c4258';x.lineCap='round';x.lineWidth=10;
  x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.sin(T*1.4+seed)*4,py-92,px,py-176);x.stroke();
  const f=.5+.5*Math.sin(T*3.4+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(170,220,255,.24)';x.beginPath();x.arc(px,py-202,50,0,7);x.fill()} /* v1220 ice lamp glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-202,3,px,py-202,66);
  g.addColorStop(0,'rgba(200,238,255,'+(.55+.32*f)+')');g.addColorStop(1,'rgba(120,190,240,0)');
  x.fillStyle=g;x.beginPath();x.arc(px,py-202,66,0,7);x.fill()}
  x.fillStyle='#2c4258';x.fillRect(px-24,py-232,48,58);
  x.fillStyle='rgba(190,232,255,.96)';x.fillRect(px-17,py-225,34,44);
  x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py-202,9,15+5*f,0,0,7);x.fill();
  x.fillStyle='#3d5a78';x.beginPath();x.moveTo(px-32,py-232);x.lineTo(px,py-262);
  x.lineTo(px+32,py-232);x.closePath();x.fill();
  x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py-238,26,8,0,0,7);x.fill();
}}}
function richIceBridgeDetail1220(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1220 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,800],[1024,640],[1024,460]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1220,gy/s+1230),px=gx+26+h*92,py=gy+28+hash(gy,gx+1220)*86;
    if(py>880&&py<1200)continue; /* storm chasm owns the band */
    if(h<.30){x.fillStyle='rgba(240,250,255,.72)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(120,180,230,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#a8cde8':'#ffffff';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(120,200,245,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(90,140,190,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(170,205,235,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7fa8c9':'#cfe6f7';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(90,160,220,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(159,212,247,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,255,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(200,235,255,.55)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* snow motes, view only */
    const px=vx+((hash(k,1220)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1230)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(220,242,255,.58)':'rgba(255,255,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1220=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,760,.65],[1790,760,.65],
 [240,1320,.75],[1808,1320,.75],[220,1500,.75],[1830,1500,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1220=[[330,520,1],[1710,500,.95],[380,1590,1.05],[1660,1610,1],
 [300,840,.6],[1740,840,.6],[300,1240,.6],[1740,1240,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [640,1760,.5],[1410,1760,.5]];
const LANTERNS1220=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1260],[1170,1260],[880,820],[1170,820],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1220=[[620,650,.95],[1430,660,.9],[560,1470,.85],
 [1500,1490,.95],[300,600,.85],[1750,660,.85],[760,1320,.7],[1300,1320,.7]];
const CRATE1220=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1220=[[620,1320],[1450,760],[600,620],[1448,1420]];
AREAS.z9_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* chasm beside bridge */
  if(dist(px,py,914,902)<42||dist(px,py,1134,902)<42||
     dist(px,py,914,1178)<42||dist(px,py,1134,1178)<42)return true; /* bridge towers */
  for(const t of TREES1220)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1220)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1220)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1220)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1220)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1220)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#9db9d4','rgba(215,238,252,.55)','rgba(160,195,228,.58)',
    (px,py)=>py>890&&py<1190);
  richIceBridgeDetail1220(cam);frozenBand(cam,900,1180,91);snowFall(cam,91);
  ents.push(iceBridge(),
    signPost(900,1310,'دروازه طوفان یخین — از پل یخی رد شو'),
    signPost(1270,650,'دریاچهٔ یخ‌زده ↘'),
    signPost(760,1760,'اردوگاه طوفان‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پل‌بانان یخین →'),
    signPost(360,620,'زیارتگاه دروازهٔ طوفان ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی پل یخین ↑'));
  TREES1220.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.37+1220)));
  ROCKS1220.forEach((r,k)=>ents.push(iceShardRock(r[0],r[1],r[2],k+1230)));
  CRYSTALS1220.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.5+91)));
  LANTERNS1220.forEach((l,k)=>ents.push(iceLamp1220(l[0],l[1],k*1.7+220)));
  CRATE1220.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1220.forEach((v,k)=>ents.push(frostVent(v[0],v[1],k*1.9+2.2)));
  ents.push(frozenCamp1190('⛺ اردوگاه طوفان‌روان'),
    frozenRuins1190('🏛 ویرانهٔ پل‌بانان یخین'),
    frozenShrine1190('✦ زیارتگاه دروازهٔ طوفان'),
    frozenWatch1190('🛖 کلبهٔ دیده‌بانی پل یخین'));
 }};

/* v1223 rich Glacier Climb: switchback climb beside frozen
   knight statues and silent tomb mouth kept; glacier-farers
   camp, silent-knight ruins, silent tomb shrine and glacier
   watch hut, snow pines, ice shard rocks, ice crystals, ice
   lanterns and frost vents as separate depth entities with
   foundation, contact shadow and exact footprint. Climb
   centre, summit sides and branch path centres stay open;
   glacier body beside climb, tomb mouth, vents and landmarks
   closed. Detail and snow view only for FPS. Main painted
   design persistence and full exact monster bodies/name-shape
   from v1222 preserved; no simple switch, no medallions. */
function richGlacierDetail1223(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1223 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1240],[1024,1080]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  ashPathStones(cam,[[360,900],[360,1240]]);ashPathStones(cam,[[1690,900],[1690,1240]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1223,gy/s+1233),px=gx+26+h*92,py=gy+28+hash(gy,gx+1223)*86;
    if(px>440&&px<1610&&py>430&&py<1070)continue; /* glacier owns the massif */
    if(h<.30){x.fillStyle='rgba(240,250,255,.72)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(120,180,230,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#a8cde8':'#ffffff';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(120,200,245,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(90,140,190,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(170,205,235,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7fa8c9':'#cfe6f7';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(90,160,220,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(159,212,247,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,255,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(200,235,255,.55)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* snow motes, view only */
    const px=vx+((hash(k,1223)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1233)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(220,242,255,.58)':'rgba(255,255,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1223=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.75],[1808,1320,.75],
 [220,1500,.75],[1830,1500,.75],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7],
 [300,1020,.7],[1750,1020,.7]];
const ROCKS1223=[[330,520,1],[1710,500,.95],[380,1590,1.05],[1660,1610,1],
 [300,840,.6],[1740,840,.6],[300,1240,.6],[1740,1240,.6],
 [900,1840,.55],[1160,1840,.55],[640,1760,.5],[1410,1760,.5],
 [360,700,.55],[1690,700,.55]];
const LANTERNS1223=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[290,900],[1760,900],[460,620],[1600,620],
 [700,360],[1350,360]];
const CRYSTALS1223=[[300,600,.85],[1750,660,.85],[560,1470,.85],
 [1500,1490,.95],[760,1320,.7],[1300,1320,.7],[620,650,.8],[1430,660,.8]];
const CRATE1223=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1223=[[620,1320],[1450,1320],[360,1120],[1690,1120]];
const CLIMB92=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onClimb92(px,py){for(let k=0;k<CLIMB92.length-1;k++)
  if(distSeg(px,py,CLIMB92[k],CLIMB92[k+1])<74)return true;return false}
function glacierMassif(){const on=onClimb92(hero.x,hero.y)&&hero.y<1050;
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,570);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#7fa8c9'],
               [574,788,1474,788,1374,590,674,590,'#9dc2e0'],
               [674,610,1374,610,1284,450,764,450,'#c2dcf2']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+34);x.lineTo(t[6]+42,t[7]+34);
    x.closePath();x.fill();
    x.strokeStyle='rgba(90,140,190,.55)';x.lineCap='round';x.lineWidth=4;
    for(let k=1;k<((typeof perfScale!=='undefined'&&perfScale<.62)?3:4);k++){const yy=t[1]-(t[1]-t[7])*k/4; /* v1223 glacier tier strokes sparse under pressure */
      x.beginPath();x.moveTo(t[0]+(t[6]-t[0])*k/4,yy);
      x.quadraticCurveTo(1024,yy+22,t[2]-(t[2]-t[4])*k/4,yy);x.stroke()}}
  x.fillStyle='#eaf7ff';x.beginPath();x.ellipse(1024,462,274,58,0,0,7);x.fill();
  x.strokeStyle='#ffffff';x.lineCap='round';x.lineWidth=68;
  x.beginPath();x.moveTo(CLIMB92[0][0],CLIMB92[0][1]);
  for(const p of CLIMB92.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(90,140,190,.6)';x.lineWidth=4;x.setLineDash([16,20]);
  x.beginPath();x.moveTo(CLIMB92[0][0],CLIMB92[0][1]);
  for(const p of CLIMB92.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  /* frozen knight statues as handholds beside the climb */
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg; /* v1223 all frozen knights kept, detail alternates under pressure */
    const px=CLIMB92[seg][0]+(CLIMB92[seg+1][0]-CLIMB92[seg][0])*u+(k%2?82:-82);
    const py=CLIMB92[seg][1]+(CLIMB92[seg+1][1]-CLIMB92[seg][1])*u;
    shadowE(px,py+10,36);
    x.fillStyle='#5d7d99';x.beginPath();x.ellipse(px,py+6,40,15,0,0,7);x.fill();
    x.fillStyle='#a8cde8';x.fillRect(px-17,py-64,34,72);
    x.fillStyle='rgba(255,255,255,.6)';x.fillRect(px-17,py-64,12,72);
    x.fillStyle='#7fa8c9';x.beginPath();x.arc(px,py-78,17,0,7);x.fill();
    x.fillStyle='#dff2ff';x.fillRect(px-20,py-96,40,10);
    x.strokeStyle='#5d87ad';x.lineWidth=6;x.lineCap='round';
    x.beginPath();x.moveTo(px+(k%2?-17:17),py-52);
    x.lineTo(px+(k%2?-40:40),py-14);x.stroke();
    x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py-92,22,7,0,0,7);x.fill()}
  /* silent tomb mouth at the summit, centre solid */
  shadowE(1024,470,120);
  x.fillStyle='#5d7d99';x.beginPath();x.ellipse(1024,462,118,42,0,0,7);x.fill();
  x.fillStyle='#16283e';x.beginPath();
  x.moveTo(940,462);x.quadraticCurveTo(1024,318,1108,462);x.closePath();x.fill();
  const f=.5+.5*Math.sin(T*2.6);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(150,210,250,.28)'} /* v1223 silent tomb glow flat under pressure */
  else{const g=x.createRadialGradient(1024,430,3,1024,430,86);
  g.addColorStop(0,'rgba(170,220,255,'+(.45+.3*f)+')');g.addColorStop(1,'rgba(110,180,235,0)');
  x.fillStyle=g}x.beginPath();x.arc(1024,430,86,0,7);x.fill();
  for(const d of[[-72,-118],[72,-118],[-38,-152],[38,-152]]){
    x.fillStyle='#dff2ff';x.beginPath();
    x.moveTo(1024+d[0]-18,462);x.lineTo(1024+d[0],462+d[1]);x.lineTo(1024+d[0]+18,462);
    x.closePath();x.fill()}
  x.strokeStyle='#3d5a78';x.lineWidth=9;x.beginPath();
  x.moveTo(1160,462);x.lineTo(1160,332);x.stroke();
  const wav=Math.sin(T*3.8)*7;
  x.fillStyle='#9fd4f7';x.beginPath();x.moveTo(1160,334);
  x.quadraticCurveTo(1216,324+wav,1256,340+wav);x.lineTo(1160,368);x.closePath();x.fill();
  if(on){for(let k=0;k<6;k++){const dy=((T*80+k*39)%92);
      x.fillStyle='rgba(255,255,255,.75)';x.beginPath();
      x.arc(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,3.2,0,7);x.fill()}
    label(1024,250,'🧗 بالا رفتن از یخچال کنار شوالیه‌های خاموش','#bfe6ff',19,true)}
 }}}
AREAS.z9_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298&&dist(px,py,1024,462)>96;
    if(!onClimb92(px,py)&&!top)return true;
  }
  if(dist(px,py,1024,462)<96&&py<560)return true; /* silent tomb mouth */
  for(const t of TREES1223)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1223)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1223)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1223)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1223)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1223)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#8fb0cf','rgba(205,232,250,.55)','rgba(145,185,222,.58)',
    (px,py)=>py>440&&py<1070);
  richGlacierDetail1223(cam);snowFall(cam,92);
  ents.push(glacierMassif(),
    signPost(900,1090,'مقبره شوالیه‌های خاموش — از یخچال بالا برو'),
    signPost(1270,650,'دهانهٔ مقبرهٔ یخی ↗'),
    signPost(760,1760,'اردوگاه یخچال‌روان ←'),
    signPost(1240,1760,'ویرانهٔ شوالیه‌های خاموش →'),
    signPost(360,620,'زیارتگاه مقبرهٔ خاموش ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی یخچال ↑'));
  TREES1223.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.37+1223)));
  ROCKS1223.forEach((r,k)=>ents.push(iceShardRock(r[0],r[1],r[2],k+1233)));
  CRYSTALS1223.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.5+92)));
  LANTERNS1223.forEach((l,k)=>ents.push(iceLamp1220(l[0],l[1],k*1.7+223)));
  CRATE1223.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1223.forEach((v,k)=>ents.push(frostVent(v[0],v[1],k*1.9+2.3)));
  ents.push(frozenCamp1190('⛺ اردوگاه یخچال‌روان'),
    frozenRuins1190('🏛 ویرانهٔ شوالیه‌های خاموش'),
    frozenShrine1190('✦ زیارتگاه مقبرهٔ خاموش'),
    frozenWatch1190('🛖 کلبهٔ دیده‌بانی یخچال'));
 }};
const STEP93=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function floeSteps(){const on=STEP93.some(p=>dist(hero.x,hero.y,p[0],p[1])<74);
  return{y:1240,x:1024,f:()=>{
  STEP93.forEach((p,k)=>{const bob=Math.sin(T*1.9+k*1.4)*3;
    shadowE(p[0],p[1]+32,84);
    x.fillStyle='rgba(110,170,220,.92)';x.beginPath();x.ellipse(p[0],p[1]+bob,72,34,0,0,7);x.fill();
    x.fillStyle='#eaf7ff';x.beginPath();x.ellipse(p[0],p[1]-8+bob,60,27,0,0,7);x.fill();
    x.strokeStyle='rgba(120,180,230,.85)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(p[0]-42,p[1]-8+bob);
    x.lineTo(p[0]-12,p[1]-20+bob);x.lineTo(p[0]+18,p[1]-4+bob);x.lineTo(p[0]+44,p[1]-14+bob);x.stroke();
    if(typeof perfScale==='undefined'||perfScale>=.62||k%2===0){ /* v1224 floe ripples sparse under pressure */
    x.strokeStyle='rgba(220,242,255,.7)';
    const ph=(T*.4+k*.17)%1;x.beginPath();
    x.ellipse(p[0],p[1]+26,30+ph*62,9+ph*18,0,0,7);x.stroke()}});
  if(on)label(1024,500,'🧊 پریدن روی یخ‌پاره‌های دریاچهٔ آینه‌ای','#bfe6ff',19,true);
 }}}
/* v1224 rich Mirror Lake: bobbing ice floes kept; mirror-farers
   camp, eternal-mirror ruins, mirror-lake shrine and mirror
   watch hut, snow pines, ice shard rocks, ice crystals, ice
   lanterns and frost vents as separate depth entities with
   foundation, contact shadow and exact footprint. Floe centres
   and branch path centres stay open; lake beside floes, vents
   and landmarks closed. Detail and snow view only for FPS.
   Main painted design persistence and full exact monster
   bodies/name-shape from v1222 preserved; no simple switch,
   no medallions, no transient simple reload from v1223. */
function richMirrorLakeDetail1224(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1224 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1300]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[1024,620],[1024,520],[1024,430]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  ashPathStones(cam,[[360,1320],[360,1420]]);ashPathStones(cam,[[1690,1320],[1690,1420]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1224,gy/s+1234),px=gx+26+h*92,py=gy+28+hash(gy,gx+1224)*86;
    if(py>610&&py<1270)continue; /* mirror lake owns the band */
    if(h<.30){x.fillStyle='rgba(240,250,255,.72)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(120,180,230,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#a8cde8':'#ffffff';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(120,200,245,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(90,140,190,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(170,205,235,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7fa8c9':'#cfe6f7';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(90,160,220,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(159,212,247,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,255,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(200,235,255,.55)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* snow motes, view only */
    const px=vx+((hash(k,1224)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1234)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(220,242,255,.58)':'rgba(255,255,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1224=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.75],[1808,1320,.75],
 [220,1500,.75],[1830,1500,.75],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7],
 [300,1020,.7],[1750,1020,.7]];
const ROCKS1224=[[330,520,1],[1710,500,.95],[380,1590,1.05],[1660,1610,1],
 [300,840,.6],[1740,840,.6],[300,1240,.6],[1740,1240,.6],
 [900,1840,.55],[1160,1840,.55],[640,1760,.5],[1410,1760,.5],
 [360,700,.55],[1690,700,.55]];
const LANTERNS1224=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1300],[1170,1300],[290,900],[1760,900],[460,620],[1600,620],
 [700,360],[1350,360]];
const CRYSTALS1224=[[300,600,.85],[1750,660,.85],[560,1470,.85],
 [1500,1490,.95],[760,1320,.7],[1300,1320,.7],[620,650,.8],[1430,660,.8]];
const CRATE1224=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1224=[[620,1320],[1450,1320],[360,1120],[1690,1120]];
AREAS.z9_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!STEP93.some(p=>dist(px,py,p[0],p[1])<66))return true;
  for(const t of TREES1224)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1224)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1224)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1224)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1224)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1224)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#9db9d4','rgba(215,238,252,.55)','rgba(160,195,228,.58)',
    (px,py)=>py>630&&py<1250);
  richMirrorLakeDetail1224(cam);frozenBand(cam,640,1240,93);snowFall(cam,93);
  ents.push(floeSteps(),
    signPost(900,1330,'دریاچه آینه یخی — روی یخ‌پاره‌ها بپر'),
    signPost(1270,560,'دریاچهٔ آینه‌ای ↘'),
    signPost(760,1760,'اردوگاه آینه‌روان ←'),
    signPost(1240,1760,'ویرانهٔ آینهٔ ابدی →'),
    signPost(360,620,'زیارتگاه دریاچهٔ آینه ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی آینه ↑'));
  TREES1224.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.37+1224)));
  ROCKS1224.forEach((r,k)=>ents.push(iceShardRock(r[0],r[1],r[2],k+1234)));
  CRYSTALS1224.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.5+93)));
  LANTERNS1224.forEach((l,k)=>ents.push(iceLamp1220(l[0],l[1],k*1.7+224)));
  CRATE1224.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1224.forEach((v,k)=>ents.push(frostVent(v[0],v[1],k*1.9+2.4)));
  ents.push(frozenCamp1190('⛺ اردوگاه آینه‌روان'),
    frozenRuins1190('🏛 ویرانهٔ آینهٔ ابدی'),
    frozenShrine1190('✦ زیارتگاه دریاچهٔ آینه'),
    frozenWatch1190('🛖 کلبهٔ دیده‌بانی آینه'));
 }};
const SLIDE94=[[1024,690],[890,806],[1032,926],[896,1046],[1024,1186]];
function onSlide94(px,py){for(let k=0;k<SLIDE94.length-1;k++)
  if(distSeg(px,py,SLIDE94[k],SLIDE94[k+1])<58)return true;return false}
function iceSlide(){const on=onSlide94(hero.x,hero.y)&&hero.y>640&&hero.y<1240;
  return{y:1240,x:1024,f:()=>{
  for(const side of[-1,1])for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?10:18);k++){ /* v1225 FPS6-13: slide shards sparse under pressure */
    const t=k/(((typeof perfScale!=='undefined'&&perfScale<.62)?10:18)-1),seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=SLIDE94[seg][0]+(SLIDE94[seg+1][0]-SLIDE94[seg][0])*u+side*118;
    const py=SLIDE94[seg][1]+(SLIDE94[seg+1][1]-SLIDE94[seg][1])*u;
    shadowE(px,py+14,52);
    x.fillStyle=k%2?'#7fa8c9':'#a8cde8';x.beginPath();
    x.moveTo(px-54,py+16);x.lineTo(px-20,py-42-hash(px,py)*18);
    x.lineTo(px+22,py-48);x.lineTo(px+56,py+16);x.closePath();x.fill();
    x.fillStyle='#ffffff';x.beginPath();x.ellipse(px,py-34,30,9,0,0,7);x.fill()}
  x.strokeStyle='#5d87ad';x.lineCap='round';x.lineWidth=118;
  x.beginPath();x.moveTo(SLIDE94[0][0],SLIDE94[0][1]);
  for(const p of SLIDE94.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='#dff2ff';x.lineWidth=92;
  x.beginPath();x.moveTo(SLIDE94[0][0],SLIDE94[0][1]);
  for(const p of SLIDE94.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(120,180,230,.6)';x.lineWidth=5;x.setLineDash([22,26]);
  x.beginPath();x.moveTo(SLIDE94[0][0],SLIDE94[0][1]);
  for(const p of SLIDE94.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?8:22);k++){const t=((T*.18+k/22)%1),seg=Math.min(3,Math.floor(t*4)),u=t*4-seg; /* v1225 slide spray sparse under pressure */
    const px=SLIDE94[seg][0]+(SLIDE94[seg+1][0]-SLIDE94[seg][0])*u+Math.sin(k*9)*30;
    const py=SLIDE94[seg][1]+(SLIDE94[seg+1][1]-SLIDE94[seg][1])*u;
    x.fillStyle='rgba(255,255,255,.8)';x.beginPath();
    x.ellipse(px,py,16,6,.5,0,7);x.fill()}
  SLIDE94.forEach((p,k)=>{shadowE(p[0],p[1]+30,76);
    x.fillStyle='#a8cde8';x.beginPath();x.ellipse(p[0],p[1]+8,72,27,0,0,7);x.fill();
    x.fillStyle='#ffffff';x.beginPath();x.ellipse(p[0],p[1],58,21,0,0,7);x.fill();
    x.strokeStyle='#3d5a78';x.lineWidth=7;x.beginPath();
    x.moveTo(p[0]+54,p[1]-6);x.lineTo(p[0]+54,p[1]-82);x.stroke();
    const wav=Math.sin(T*3.8+k)*6;
    x.fillStyle='#9fd4f7';x.beginPath();x.moveTo(p[0]+54,p[1]-82);
    x.quadraticCurveTo(p[0]+92,p[1]-88+wav,p[0]+118,p[1]-76+wav);
    x.lineTo(p[0]+54,p[1]-58);x.closePath();x.fill()});
  if(on){for(let k=0;k<7;k++){const dy=((T*110+k*37)%104);
      x.fillStyle='rgba(255,255,255,.85)';x.beginPath();
      x.ellipse(hero.x+Math.sin(k*8+T*5)*34,hero.y+20+dy*.4,10,4.4,.4,0,7);x.fill()}
    label(1024,560,'🛝 سرسرهٔ یخی تالار پادشاهان مرده','#bfe6ff',19,true)}
 }}}
/* v1225 rich Dead Kings Hall ice slide: winding ice slide kept;
   slide-farers camp, dead-kings ruins, silent-throne shrine and
   slide watch hut, snow pines, ice shard rocks, ice crystals,
   ice lanterns and frost vents as separate depth entities with
   foundation, contact shadow and exact footprint. Slide centre
   and branch path centres stay open; hall body beside slide,
   vents and landmarks closed. Detail and snow view only for FPS.
   Main painted design persistence, full exact monster bodies/
   name-shape and no transient simple reload preserved. */
function richIceSlideDetail1225(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1225 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1300]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[1024,620],[1024,520],[1024,430]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  ashPathStones(cam,[[360,1320],[360,1420]]);ashPathStones(cam,[[1690,1320],[1690,1420]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1225,gy/s+1235),px=gx+26+h*92,py=gy+28+hash(gy,gx+1225)*86;
    if(py>610&&py<1270)continue; /* dead kings hall owns the band */
    if(h<.30){x.fillStyle='rgba(240,250,255,.72)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(120,180,230,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#a8cde8':'#ffffff';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(120,200,245,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(90,140,190,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(170,205,235,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7fa8c9':'#cfe6f7';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(90,160,220,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(159,212,247,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,255,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(200,235,255,.55)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* snow motes, view only */
    const px=vx+((hash(k,1225)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1235)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(220,242,255,.58)':'rgba(255,255,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1225=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [1880,700,.8],[260,760,.65],[1790,760,.65],[240,1320,.75],[1808,1320,.75],
 [220,1500,.75],[1830,1500,.75],[220,1840,.85],[360,1840,.7],[620,1840,.8],
 [820,1840,.7],[1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7],
 [300,1020,.7],[1750,1020,.7]];
const ROCKS1225=[[330,520,1],[1710,500,.95],[380,1590,1.05],[1660,1610,1],
 [300,840,.6],[1740,840,.6],[300,1240,.6],[1740,1240,.6],
 [900,1840,.55],[1160,1840,.55],[640,1760,.5],[1410,1760,.5],
 [360,700,.55],[1690,700,.55]];
const LANTERNS1225=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1300],[1170,1300],[290,900],[1760,900],[460,620],[1600,620],
 [700,360],[1350,360]];
const CRYSTALS1225=[[300,600,.85],[1750,660,.85],[560,1470,.85],
 [1500,1490,.95],[760,1320,.7],[1300,1320,.7],[620,650,.8],[1430,660,.8]];
const CRATE1225=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1225=[[620,1320],[1450,1320],[360,1120],[1690,1120]];
AREAS.z9_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>640&&py<1240&&!onSlide94(px,py))return true;
  for(const t of TREES1225)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1225)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1225)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1225)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1225)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1225)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#8fb0cf','rgba(205,232,250,.55)','rgba(145,185,222,.58)',
    (px,py)=>py>630&&py<1250);
  richIceSlideDetail1225(cam);frozenBand(cam,640,1240,94);snowFall(cam,94);
  ents.push(iceSlide(),
    signPost(900,1330,'تالار پادشاهان مرده — از سرسرهٔ یخی پایین برو'),
    signPost(1270,560,'سرسرهٔ یخی ↘'),
    signPost(760,1760,'اردوگاه سرسره‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پادشاهان مرده →'),
    signPost(360,620,'زیارتگاه تخت خاموش ↑'),
    signPost(1690,620,'کلبهٔ دیده‌بانی سرسره ↑'));
  TREES1225.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.37+1225)));
  ROCKS1225.forEach((r,k)=>ents.push(iceShardRock(r[0],r[1],r[2],k+1235)));
  CRYSTALS1225.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.5+94)));
  LANTERNS1225.forEach((l,k)=>ents.push(iceLamp1220(l[0],l[1],k*1.7+225)));
  CRATE1225.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1225.forEach((v,k)=>ents.push(frostVent(v[0],v[1],k*1.9+2.5)));
  ents.push(frozenCamp1190('⛺ اردوگاه سرسره‌روان'),
    frozenRuins1190('🏛 ویرانهٔ پادشاهان مرده'),
    frozenShrine1190('✦ زیارتگاه تخت خاموش'),
    frozenWatch1190('🛖 کلبهٔ دیده‌بانی سرسره'));
 }};
const WALL95=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function iceWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=76+hash(px,w[1])*108;
    x.fillStyle=hash(px,9)<.5?'#7fa8c9':'#a8cde8';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(255,255,255,.65)';x.fillRect(px,w[3]-h,72,13);
    x.strokeStyle='rgba(240,250,255,.8)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(px+14,w[3]-h+18);
    x.quadraticCurveTo(px+40,w[3]-h+62,px+24,w[3]-10);x.stroke();
    x.strokeStyle='rgba(61,90,120,.6)';x.lineWidth=3.2;
    x.strokeRect(px+3,w[3]-h+17,66,36);x.strokeRect(px+3,w[3]-47,66,41);
    x.fillStyle='#ffffff';x.beginPath();x.ellipse(px+36,w[3]-h-12,25,9,0,0,7);x.fill()}
}}}
function icePillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#5d7d99';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#cfe6f7';x.beginPath();x.ellipse(px,py+2,54*s,17*s,0,0,7);x.fill();
  x.fillStyle='#a8cde8';x.fillRect(px-35*s,py-178*s,70*s,184*s);
  x.fillStyle='rgba(255,255,255,.6)';x.fillRect(px-35*s,py-178*s,21*s,184*s);
  x.fillStyle='#7fa8c9';x.fillRect(px-49*s,py-200*s,98*s,29*s);
  x.fillRect(px-49*s,py-18*s,98*s,25*s);
  x.strokeStyle='rgba(240,250,255,.85)';x.lineCap='round';x.lineWidth=4*s;
  x.beginPath();x.moveTo(px-14*s,py-168*s);
  x.quadraticCurveTo(px+16*s,py-92*s,px-8*s,py-24*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.6+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(170,220,255,.24)'} /* v1226 ice pillar glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-228*s,3,px,py-228*s,62*s);
  g.addColorStop(0,'rgba(190,230,255,'+(.48+.3*f)+')');g.addColorStop(1,'rgba(120,190,240,0)');
  x.fillStyle=g}
  x.beginPath();x.arc(px,py-228*s,62*s,0,7);x.fill();
  x.fillStyle='#dff2ff';x.beginPath();
  x.moveTo(px-24*s,py-202*s);x.quadraticCurveTo(px,py-282*s,px+24*s,py-202*s);
  x.quadraticCurveTo(px,py-184*s,px-24*s,py-202*s);x.closePath();x.fill();
  x.fillStyle='#ffffff';x.beginPath();
  x.moveTo(px-11*s,py-202*s);x.quadraticCurveTo(px,py-246*s,px+11*s,py-202*s);
  x.quadraticCurveTo(px,py-190*s,px-11*s,py-202*s);x.closePath();x.fill();
}}}
function eternalIceArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,346);
  x.fillStyle='#5d87ad';x.beginPath();x.ellipse(1024,574,348,128,0,0,7);x.fill();
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#9fd0ef'} /* v1226 arena floor flat under pressure */
  else{const g=x.createRadialGradient(1024,574,20,1024,574,334);
  g.addColorStop(0,'#ffffff');g.addColorStop(.48,'#bfe2f9');g.addColorStop(1,'#4d7fa8');
  x.fillStyle=g}
  x.beginPath();x.ellipse(1024,574,326,116,0,0,7);x.fill();
  x.strokeStyle='#ffffff';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,306,106,0,0,7);x.stroke();
  x.strokeStyle='rgba(61,116,168,.75)';x.lineCap='round';x.lineWidth=5;
  for(let arm=0;arm<6;arm++){const ang=arm*Math.PI/3+T*.14;
    x.beginPath();x.moveTo(1024,574);
    x.lineTo(1024+Math.cos(ang)*292,574+Math.sin(ang)*104);x.stroke();
    for(const rr of[110,190,262]){const bx=1024+Math.cos(ang)*rr,by=574+Math.sin(ang)*rr*.36;
      x.beginPath();x.moveTo(bx-24,by-12);x.lineTo(bx,by);x.lineTo(bx-24,by+12);x.stroke()}}
  x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4.4;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?1:3);k++){const ph=(T*.38+k*.33)%1; /* v1226 arena rings sparse under pressure */
    x.beginPath();x.ellipse(1024,574,44+ph*252,16+ph*84,0,0,7);x.stroke()}
  for(const side of[-1,1]){
    x.fillStyle='rgba(140,195,235,.92)';x.beginPath();
    x.moveTo(1024+side*70,500);x.quadraticCurveTo(1024+side*252,430,1024+side*286,252);
    x.quadraticCurveTo(1024+side*176,330,1024+side*150,470);
    x.quadraticCurveTo(1024+side*104,520,1024+side*70,500);x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=5;
    x.beginPath();x.moveTo(1024+side*96,478);
    x.quadraticCurveTo(1024+side*208,398,1024+side*252,286);x.stroke()}
  const f=.5+.5*Math.sin(T*2.8);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(170,220,255,.26)'} /* v1226 heart glow flat under pressure */
  else{const hg=x.createRadialGradient(1024,392,3,1024,392,118);
  hg.addColorStop(0,'rgba(200,235,255,'+(.55+.3*f)+')');hg.addColorStop(1,'rgba(120,190,240,0)');
  x.fillStyle=hg}
  x.beginPath();x.arc(1024,392,118,0,7);x.fill();
  x.fillStyle='#bfe2f9';x.beginPath();
  x.moveTo(966,452);x.quadraticCurveTo(1024,268,1082,452);
  x.quadraticCurveTo(1024,492,966,452);x.closePath();x.fill();
  x.fillStyle='#ffffff';x.beginPath();
  x.moveTo(992,448);x.quadraticCurveTo(1024,332,1056,448);
  x.quadraticCurveTo(1024,470,992,448);x.closePath();x.fill();
  x.fillStyle='#7fa8c9';x.fillRect(956,460,136,84);
  x.fillStyle='#cfe6f7';x.fillRect(956,460,136,18);
  x.fillStyle='#ffffff';x.fillRect(950,450,148,13);
  x.fillStyle='#eaf7ff';x.beginPath();x.arc(1024,498,19,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,498,36+Math.sin(T*2.8)**2*10,13,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,180,'👑 قلب یخ ابدی — وایزرون، پادشاه یخ ابدی','#bfe6ff',20,true);
}}}
const PIL95=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
/* v1226 rich Eternal Ice boss arena: snowflake arena, ice wings
   and crystal heart throne kept; heart-farers camp, heart-keepers
   ruins, eternal-heart shrine and Vayzeron watch hut, dense snow
   pines, ice shard rocks, ice crystals, ice lanterns and frost
   vents as separate depth entities with foundation, contact
   shadow and exact footprint. Wall gaps, arena south and branch
   path centres stay open; walls, pillars, throne, boss, vents
   and landmarks closed. Detail and snow view only for FPS.
   Visible designed boss beside the throne, exact name + health,
   never name-only. Main painted design persistence, full exact
   monster bodies/name-shape, attached plates and no transient
   simple reload preserved. */
function eternalIceBossGuardian1226(){
  return{y:560,x:1340,f:()=>{
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(9,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richEternalIceDetail1226(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1226 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280],
    [1024,1120],[1024,960],[1024,820]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1226,gy/s+1236),px=gx+26+h*92,py=gy+28+hash(gy,gx+1226)*86;
    if(((px-1024)/380)**2+((py-574)/170)**2<1)continue; /* arena floor owns the heart */
    if(h<.30){x.fillStyle='rgba(240,250,255,.72)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(120,180,230,.72)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#a8cde8':'#ffffff';x.beginPath();
        x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(120,200,245,.9)';x.beginPath();
        x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(90,140,190,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,255,255,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(170,205,235,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#7fa8c9':'#cfe6f7';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(90,160,220,.62)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(159,212,247,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,255,255,.95)';x.beginPath();
        x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(200,235,255,.55)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();
        x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* snow motes, view only */
    const px=vx+((hash(k,1226)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1236)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(220,242,255,.58)':'rgba(255,255,255,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1226=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,980,.65],[1790,980,.65],
 [240,1180,.75],[1808,1180,.75],[220,1420,.75],[1830,1420,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1226=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,980,.55],[1630,980,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1226=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[880,820],[1170,820],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1226=[[760,1120,.85],[1290,1120,.85],[520,1400,.95],
 [1528,1400,.9],[300,600,.85],[1750,660,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1226=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1226=[[520,1480],[1520,1480],[600,1080],[1448,1080]];
AREAS.z9_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL95)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL95)if(dist(px,py,p[0],p[1])<48*p[2])return true;
  if(dist(px,py,1024,498)<74)return true; /* throne */
  if(dist(px,py,1340,560)<72)return true; /* visible boss */
  for(const t of TREES1226)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1226)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1226)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1226)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1226)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1226)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#8fb0cf','rgba(205,232,250,.55)','rgba(145,185,222,.58)',null);
  richEternalIceDetail1226(cam);snowFall(cam,95);
  WALL95.forEach(w=>ents.push(iceWall(w)));
  PIL95.forEach((p,k)=>ents.push(icePillar(p[0],p[1],p[2],k*1.9)));
  ents.push(eternalIceArena(),eternalIceBossGuardian1226(),
    signPost(900,1460,'قلب یخ ابدی — میدان وایزرون ↑'),
    signPost(1240,1080,'حلقهٔ برف‌دانه ↑'),
    signPost(760,1760,'اردوگاه قلب یخ ←'),
    signPost(1240,1760,'ویرانهٔ نگهبانان قلب →'),
    signPost(360,620,'زیارتگاه قلب یخ ابدی ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی وایزرون ↑'));
  TREES1226.forEach((t,k)=>ents.push(snowPine(t[0],t[1],t[2],k*1.37+1226)));
  ROCKS1226.forEach((r,k)=>ents.push(iceShardRock(r[0],r[1],r[2],k+1236)));
  CRYSTALS1226.forEach((c,k)=>ents.push(iceCrystal(c[0],c[1],c[2],k*2.5+95)));
  LANTERNS1226.forEach((l,k)=>ents.push(iceLamp1220(l[0],l[1],k*1.7+226)));
  CRATE1226.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1226.forEach((v,k)=>ents.push(frostVent(v[0],v[1],k*1.9+2.6)));
  ents.push(frozenCamp1190('⛺ اردوگاه قلب یخ'),
    frozenRuins1190('🏛 ویرانهٔ نگهبانان قلب'),
    frozenShrine1190('✦ زیارتگاه قلب یخ ابدی'),
    frozenWatch1190('🛖 کلبهٔ دیده‌بانی وایزرون'));
 }};


/* v1172 region10 Sky Rift and Ash Crown all5: rift bridge over
   the torn sky, floating-island stepping through the fallen sky
   city, crown-spike switchback climb beside the dead-light river,
   ash slide through the broken crown hall, final Kayron arena.
   Every shard/vent/crystal/pillar/island is its own depth entity
   with foundation, contact shadow and exact footprint. No plate. */
function starAsh(cam,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?16:54);k++){ /* v1227 star ash sparse under pressure */const px=vx+((hash(k,seed)*1700+T*(24+hash(k,seed+2)*38))%(cam.viewW+180))-90;
    const py=vy+((hash(k,seed+5)*1200+T*(30+hash(k,seed+7)*34))%(cam.viewH+140))-70;
    const ph=.5+.5*Math.sin(T*2.6+k*2.3),r=1.6+ph*3;
    x.fillStyle=k%3?'rgba(226,205,255,'+(.42+.42*ph)+')':'rgba(255,205,120,'+(.5+.4*ph)+')';
    x.beginPath();x.arc(px+Math.sin(T*1.7+k)*18,py,r,0,7);x.fill();
    if(k%9===0){x.strokeStyle='rgba(255,225,160,'+(.35+.35*ph)+')';x.lineWidth=2;
      x.beginPath();x.moveTo(px-r*3,py);x.lineTo(px+r*3,py);
      x.moveTo(px,py-r*3);x.lineTo(px,py+r*3);x.stroke()}}
  x.strokeStyle='rgba(190,150,255,.34)';x.lineCap='round';x.lineWidth=2.6;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?4:12);k++){const px=vx+hash(k,seed+11)*cam.viewW;
    const py=vy+hash(k,seed+13)*cam.viewH,ph=.5+.5*Math.sin(T*2.1+k*1.9);
    x.beginPath();x.moveTo(px-34-ph*24,py+10);
    x.quadraticCurveTo(px,py-12-ph*8,px+34+ph*24,py+8);x.stroke()}}
function skyShardRock(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,66*s);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+9,70*s,23*s,0,0,7);x.fill();
  x.fillStyle='#57466b';x.beginPath();x.ellipse(px,py+2,57*s,18*s,0,0,7);x.fill();
  for(const d of[[-34,58,-104],[0,76,-148],[36,56,-96]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#5d4780'} /* v1227 sky shard flat under pressure */
    else{const g=x.createLinearGradient(px+(d[0]-d[1]/2)*s,py,px+(d[0]+d[1]/2)*s,py);
    g.addColorStop(0,'#332647');g.addColorStop(.52,'#8d6fc0');g.addColorStop(1,'#241a33');
    x.fillStyle=g}x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+10*s);x.lineTo(px+(d[0]-10)*s,py+d[2]*s);
    x.lineTo(px+(d[0]+18)*s,py+(d[2]+30)*s);x.lineTo(px+(d[0]+d[1]/2)*s,py+10*s);
    x.closePath();x.fill();
    x.strokeStyle='rgba(255,205,120,.9)';x.lineCap='round';x.lineWidth=3.4*s;
    x.beginPath();x.moveTo(px+(d[0]-7)*s,py+(d[2]+36)*s);
    x.quadraticCurveTo(px+d[0]*s,py-46*s,px+(d[0]+13)*s,py+2*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.5+seed);
  x.fillStyle='rgba(255,205,120,'+(.35+.35*f)+')';
  x.beginPath();x.ellipse(px,py-9*s,30*s,8*s,0,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-178*s,'🌌 تیغهٔ شکاف آسمان','#e6ccff',18,true);
}}}
function riftVent(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,58);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+7,62,21,0,0,7);x.fill();
  x.fillStyle='#57466b';x.beginPath();x.ellipse(px,py,50,16,0,0,7);x.fill();
  x.fillStyle='#160f22';x.beginPath();x.ellipse(px,py-3,36,12,0,0,7);x.fill();
  const f=.5+.5*Math.sin(T*3+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(190,150,255,.30)'} /* v1227 rift vent glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-8,3,px,py-8,62);
  g.addColorStop(0,'rgba(205,165,255,'+(.52+.32*f)+')');g.addColorStop(1,'rgba(130,80,220,0)');
  x.fillStyle=g}
  x.beginPath();x.arc(px,py-8,62,0,7);x.fill();
  x.fillStyle='#f3e4ff';x.beginPath();x.ellipse(px,py-5,24,8,0,0,7);x.fill();
  x.fillStyle='#ffd75e';x.beginPath();x.ellipse(px,py-6,12,4.4,0,0,7);x.fill();
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?3:6);k++){const rise=((T*50+k*27+seed*17)%100); /* v1227 vent sparks sparse */
    x.fillStyle=k%2?'rgba(230,205,255,.88)':'rgba(255,205,120,.88)';x.beginPath();
    x.arc(px+Math.sin(k*7+T*2.5)*25,py-18-rise,3.1+rise*.03,0,7);x.fill()}
  x.strokeStyle='rgba(205,165,255,.55)';x.lineCap='round';x.lineWidth=9;
  x.beginPath();x.moveTo(px+8,py-34);
  x.quadraticCurveTo(px+32+Math.sin(T*1.5+seed)*11,py-100,px+12,py-158);x.stroke();
}}}
function crownCrystal(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+12,54*s);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+7,58*s,20*s,0,0,7);x.fill();
  x.fillStyle='#6b5636';x.beginPath();x.ellipse(px,py+1,46*s,15*s,0,0,7);x.fill();
  for(const d of[[-30,42,-112],[0,54,-160],[32,44,-120]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#c99a4a'} /* v1227 crown crystal flat under pressure */
    else{const g=x.createLinearGradient(px+d[0]*s,py+d[2]*s,px+d[0]*s,py);
    g.addColorStop(0,'#ffe9a8');g.addColorStop(.48,'#c99a4a');g.addColorStop(1,'#5c4326');
    x.fillStyle=g}x.beginPath();
    x.moveTo(px+(d[0]-d[1]/2)*s,py+6*s);x.lineTo(px+d[0]*s,py+d[2]*s);
    x.lineTo(px+(d[0]+d[1]/2)*s,py+6*s);x.closePath();x.fill();
    x.strokeStyle='rgba(255,240,200,.92)';x.lineWidth=3*s;
    x.beginPath();x.moveTo(px+d[0]*s,py+d[2]*s);x.lineTo(px+(d[0]-8)*s,py-8*s);x.stroke()}
  const f=.5+.5*Math.sin(T*2.8+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,205,120,.22)'} /* v1227 crown glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-76*s,3,px,py-76*s,80*s);
  g.addColorStop(0,'rgba(255,205,120,'+(.36+.3*f)+')');g.addColorStop(1,'rgba(220,150,60,0)');
  x.fillStyle=g}
  x.beginPath();x.arc(px,py-76*s,80*s,0,7);x.fill();
  if(dist(hero.x,hero.y,px,py)<980)label(px,py-192*s,'👑 بلور تاج خاکستر','#ffd75e',18,true);
}}}
function riftBand(cam,y0,y1,seed){const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>y1+80||vy+cam.viewH<y0-80)return;
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#2a1c40'} /* v1227 rift band flat under pressure */
  else{const g=x.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,'#57466b');g.addColorStop(.42,'#1d1430');
  g.addColorStop(.58,'#34204e');g.addColorStop(1,'#57466b');
  x.fillStyle=g}x.beginPath();x.moveTo(vx,y0+18);
  for(let px=vx;px<=vx+cam.viewW;px+=86)x.lineTo(px,y0+18+Math.sin(px*.004+seed)*20);
  for(let px=vx+cam.viewW;px>=vx;px-=86)x.lineTo(px,y1-18+Math.sin(px*.004+seed+2)*20);
  x.closePath();x.fill();
  for(let px=Math.floor(vx/(low1220?220:150))*(low1220?220:150);px<vx+cam.viewW+220;px+=(low1220?220:150)) /* v1224 lake crack grid sparse under pressure */
   for(let py=y0+76;py<y1-40;py+=(low1220?170:118)){const h=hash(px,py+seed);if(h<.24)continue;
    const f=.5+.5*Math.sin(T*2.3+px*.03+py*.02);
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(170,120,240,.28)'} /* v1227 rift glow flat under pressure */
    else{const gg=x.createRadialGradient(px,py,3,px,py,82);
    gg.addColorStop(0,'rgba(190,140,255,'+(.3+.28*f)+')');
    gg.addColorStop(1,'rgba(110,60,200,0)');
    x.fillStyle=gg}x.beginPath();x.ellipse(px,py,82,32,0,0,7);x.fill();
    x.strokeStyle='rgba(255,225,160,.85)';x.lineCap='round';x.lineWidth=3.4;
    x.beginPath();x.moveTo(px-54,py+8);
    x.lineTo(px-18,py-14+h*18);x.lineTo(px+16,py+10-h*12);x.lineTo(px+54,py-8);x.stroke();
    x.fillStyle='rgba(255,240,210,.95)';
    for(let k=0;k<4;k++){x.beginPath();
      x.arc(px-42+hash(px+k,py)*84,py-24+hash(py,px+k)*48,2.4,0,7);x.fill()}
    x.fillStyle='rgba(10,6,20,.6)';x.beginPath();
    x.ellipse(px+38,py+20,32,11,h,0,7);x.fill()}
  for(let px=Math.floor(vx/(low1220?132:88))*(low1220?132:88);px<vx+cam.viewW+132;px+=(low1220?132:88)) /* v1224 lake edge rocks sparse under pressure */
   for(const by of[y0+8+Math.sin(px*.004+seed)*20,y1-8+Math.sin(px*.004+seed+2)*20]){
    if(Math.abs(px-1024)<150)continue;shadowE(px,by+12,43);
    x.fillStyle=hash(px,by)<.5?'#4a3860':'#6b5636';x.beginPath();
    x.moveTo(px-45,by+14);x.lineTo(px-18,by-27-hash(px,by)*16);
    x.lineTo(px+18,by-31);x.lineTo(px+47,by+14);x.closePath();x.fill();
    x.fillStyle='rgba(255,205,120,.75)';x.beginPath();x.ellipse(px,by-22,29,9,0,0,7);x.fill()}}
function riftBridge(){const on=Math.abs(hero.x-1024)<56&&hero.y>880&&hero.y<1210;
  const sway=on?Math.sin(T*5.2)*2.6:Math.sin(T*1.2)*.9;
  return{y:1196,x:1024,f:()=>{
  for(const dy of[902,1178]){shadowE(1024,dy+22,156);
    x.fillStyle='#2c2138';x.beginPath();x.ellipse(1024,dy+10,160,40,0,0,7);x.fill();
    x.fillStyle='#57466b';x.beginPath();x.ellipse(1024,dy-1,138,28,0,0,7);x.fill();
    for(const px of[914,1134]){shadowE(px,dy+15,42);
      x.fillStyle='#4a3860';x.fillRect(px-24,dy-96,48,114);
      x.fillStyle='rgba(230,205,255,.5)';x.fillRect(px-24,dy-96,16,114);
      x.fillStyle='#6b5636';x.fillRect(px-36,dy-122,72,30);
      x.fillStyle='#ffd75e';x.beginPath();
      x.moveTo(px-30,dy-122);x.lineTo(px-18,dy-158);x.lineTo(px-4,dy-126);
      x.lineTo(px+10,dy-166);x.lineTo(px+24,dy-126);x.lineTo(px+34,dy-150);
      x.lineTo(px+34,dy-122);x.closePath();x.fill();
      const f=.5+.5*Math.sin(T*2.7+px);
      if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,205,120,.30)'} /* v1227 bridge crown glow flat under pressure */
      else{const g=x.createRadialGradient(px,dy-142,3,px,dy-142,54);
      g.addColorStop(0,'rgba(255,205,120,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(220,150,60,0)');
      x.fillStyle=g}
      x.beginPath();x.arc(px,dy-142,54,0,7);x.fill()}}
  for(let py=902;py<=1178;py+=46){
    const off=sway*Math.sin((py-902)/276*Math.PI),bob=Math.sin(T*2+py*.05)*2;
    shadowE(1024+off,py+30,78);
    x.fillStyle='#241a33';x.beginPath();
    x.moveTo(1024+off-66,py+bob);x.lineTo(1024+off+66,py+bob);
    x.lineTo(1024+off,py+58+bob);x.closePath();x.fill();
    x.fillStyle='rgba(110,84,150,.94)';x.beginPath();x.ellipse(1024+off,py+bob,68,30,0,0,7);x.fill();
    x.fillStyle='rgba(205,180,240,.96)';x.beginPath();x.ellipse(1024+off,py-7+bob,58,24,0,0,7);x.fill();
    x.strokeStyle='rgba(255,205,120,.95)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(1024+off-42,py-4+bob);
    x.quadraticCurveTo(1024+off,py-17+bob,1024+off+42,py-4+bob);x.stroke()}
  x.strokeStyle='#ffd75e';x.lineCap='round';x.lineWidth=7;
  for(const sx of[946,1102]){x.beginPath();x.moveTo(sx,888);
    x.quadraticCurveTo(sx+sway*2,1040,sx,1192);x.stroke();
    x.lineWidth=4;for(let py=928;py<1180;py+=62){x.beginPath();
      x.moveTo(sx+sway,py-32);x.lineTo(sx+sway,py+18);x.stroke();
      x.fillStyle='#e6ccff';x.beginPath();x.arc(sx+sway,py-36,7,0,7);x.fill()}x.lineWidth=7}
  if(on){for(let k=0;k<6;k++){const dy=((T*84+k*41)%104);
      x.fillStyle=k%2?'rgba(230,205,255,.85)':'rgba(255,205,120,.85)';x.beginPath();
      x.arc(1024+Math.sin(k*9+T*3)*44,hero.y+16+dy*.4,3.2,0,7);x.fill()}
    label(1024,800,'🌌 پل شکاف آسمان','#e6ccff',19,true)}
 }}}

/* v1227 rich Sky Rift bridge: torn-sky rift and crown bridge
   kept; rift-farers camp, bridge-keepers ruins, sky-rift shrine
   and rift watch hut, dense sky pines, shard rocks, crown
   crystals, rift lanterns and vents as separate depth entities
   with foundation, contact shadow and exact footprint. Bridge
   centre and branch path centres stay open; rift beside bridge,
   towers, vents and landmarks closed. Detail and star ash view
   only for FPS. Main painted design persistence, full exact
   monster bodies/name-shape, attached plates and no transient
   simple reload preserved. */
function skyPine1227(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+10,52*s);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+6,56*s,18*s,0,0,7);x.fill();
  const sway=Math.sin(T*1.2+seed)*2.4*s;
  x.strokeStyle='#3a2c20';x.lineCap='round';x.lineWidth=15*s;
  x.beginPath();x.moveTo(px,py+4);x.quadraticCurveTo(px+sway*.4,py-70*s,px+sway,py-128*s);x.stroke();
  for(let k=0;k<3;k++){const w=(96-k*24)*s,ty=py-(74+k*52)*s;
    x.fillStyle=k%2?'#3d2c56':'#4a3868';x.beginPath();
    x.moveTo(px-w/2+sway*k*.4,ty);x.lineTo(px+sway,ty-86*s);
    x.lineTo(px+w/2+sway*k*.4,ty);x.quadraticCurveTo(px+sway,ty+16*s,px-w/2+sway*k*.4,ty);
    x.closePath();x.fill();
    x.fillStyle='rgba(230,205,255,.5)';x.beginPath();
    x.moveTo(px-14*s+sway,ty-52*s);x.lineTo(px+sway,ty-86*s);x.lineTo(px+16*s+sway,ty-50*s);
    x.quadraticCurveTo(px+sway,ty-40*s,px-14*s+sway,ty-52*s);x.closePath();x.fill()}
  const f=.5+.5*Math.sin(T*2.6+seed);
  x.fillStyle='rgba(255,205,120,'+(.45+.4*f)+')';
  x.beginPath();x.arc(px+sway,py-196*s,4.4*s,0,7);x.fill();
}}}
function riftLamp1227(px,py,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+8,30);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+5,32,11,0,0,7);x.fill();
  x.strokeStyle='#241a33';x.lineCap='round';x.lineWidth=9;
  x.beginPath();x.moveTo(px,py);x.lineTo(px,py-96);x.stroke();
  x.strokeStyle='#6b5636';x.lineWidth=6;
  x.beginPath();x.moveTo(px-22,py-96);x.lineTo(px+22,py-96);x.stroke();
  const f=.5+.5*Math.sin(T*2.9+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(205,165,255,.26)'} /* v1227 rift lamp glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-112,3,px,py-112,58);
    g.addColorStop(0,'rgba(230,205,255,'+(.5+.3*f)+')');g.addColorStop(1,'rgba(150,100,230,0)');
    x.fillStyle=g}
  x.beginPath();x.arc(px,py-112,58,0,7);x.fill();
  x.fillStyle='#e6ccff';x.beginPath();
  x.moveTo(px-15,py-88);x.lineTo(px,py-140);x.lineTo(px+15,py-88);
  x.lineTo(px,py-76);x.closePath();x.fill();
  x.fillStyle='#ffd75e';x.beginPath();x.arc(px,py-106,6,0,7);x.fill();
}}}
function skyCamp1227(labelText='⛺ اردوگاه شکاف‌روان'){return{y:1690,x:430,f:()=>{
  shadowE(430,1688,244);
  x.fillStyle='rgba(104,76,140,.40)';x.beginPath();x.ellipse(430,1656,246,86,0,0,7);x.fill();
  for(const[tx,ty,flip]of[[318,1612,1],[548,1602,-1]]){
    shadowE(tx,ty+54,102);
    x.fillStyle='#4a3868';x.beginPath();
    x.moveTo(tx-102,ty+54);x.lineTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.closePath();x.fill();
    x.fillStyle='#372852';x.beginPath();
    x.moveTo(tx,ty-116);x.lineTo(tx+102,ty+54);x.lineTo(tx+18,ty+54);x.closePath();x.fill();
    x.fillStyle='#c9a86a';x.beginPath();
    x.moveTo(tx-58,ty-52);x.lineTo(tx,ty-116);x.lineTo(tx+58,ty-52);
    x.quadraticCurveTo(tx,ty-34,tx-58,ty-52);x.closePath();x.fill();
    x.fillStyle='#160f22';x.beginPath();
    x.moveTo(tx-33*flip,ty+54);x.lineTo(tx,ty-34);x.lineTo(tx+33*flip,ty+54);x.closePath();x.fill();
    x.strokeStyle='#3a2c20';x.lineWidth=6;x.lineCap='round';
    x.beginPath();x.moveTo(tx,ty-116);x.lineTo(tx,ty-148);x.stroke();
    const wave=Math.sin(T*3.4+tx)*7;
    x.fillStyle='#8d6fc0';x.beginPath();x.moveTo(tx,ty-148);
    x.quadraticCurveTo(tx+42*flip,ty-140+wave,tx+60*flip,ty-124+wave);
    x.quadraticCurveTo(tx+28*flip,ty-118,tx,ty-114);x.closePath();x.fill()}
  shadowE(430,1674,68);
  x.fillStyle='#241a33';x.beginPath();x.ellipse(430,1666,56,23,0,0,7);x.fill();
  x.strokeStyle='#4c3624';x.lineCap='round';x.lineWidth=13;
  for(const a of[.4,2.4,4.2]){x.beginPath();
    x.moveTo(430+Math.cos(a)*33,1668+Math.sin(a)*11);
    x.lineTo(430-Math.cos(a)*29,1662-Math.sin(a)*9);x.stroke()}
  const f=.5+.5*Math.sin(T*5);
  x.fillStyle='rgba(205,165,255,.95)';x.beginPath();x.ellipse(430,1642,23,40+12*f,0,0,7);x.fill();
  x.fillStyle='rgba(255,230,170,.98)';x.beginPath();x.ellipse(430,1652,11,23+7*f,0,0,7);x.fill();
  if(dist(hero.x,hero.y,430,1650)<980)label(430,1438,labelText,'#e6ccff',20,true);
}}}
function skyRuins1227(labelText='🏛 ویرانهٔ پل‌بانان آسمان'){return{y:1690,x:1620,f:()=>{
  shadowE(1620,1688,248);
  x.fillStyle='rgba(104,76,140,.38)';x.beginPath();x.ellipse(1620,1656,250,88,0,0,7);x.fill();
  for(const[wx,wy,ww,wh]of[[1430,1668,150,150],[1660,1668,150,118],[1480,1588,110,84],[1690,1588,110,104]]){
    shadowE(wx+ww/2,wy+12,ww/2);
    x.fillStyle='#57466b';x.fillRect(wx,wy-wh,ww,wh);
    x.fillStyle='#c9a86a';x.fillRect(wx,wy-wh,ww,14);
    x.strokeStyle='rgba(20,12,32,.62)';x.lineWidth=3.4;
    for(let ry=wy-wh+38;ry<wy-12;ry+=38){x.beginPath();x.moveTo(wx+4,ry);x.lineTo(wx+ww-4,ry);x.stroke()}
    x.strokeStyle='#ffd75e';x.lineCap='round';x.lineWidth=5;
    x.beginPath();x.moveTo(wx+18,wy-wh+18);
    x.quadraticCurveTo(wx+ww*.62,wy-wh*.45,wx+30,wy-10);x.stroke()}
  shadowE(1620,1674,76);
  x.fillStyle='#4a3868';x.beginPath();x.ellipse(1620,1666,82,28,0,0,7);x.fill();
  x.fillStyle='#6b5636';x.fillRect(1592,1518,56,142);
  x.fillStyle='rgba(230,205,255,.34)';x.fillRect(1592,1518,18,142);
  x.fillStyle='#57466b';x.fillRect(1578,1494,84,28);x.fillRect(1578,1638,84,26);
  x.fillStyle='#ffd75e';x.beginPath();
  x.moveTo(1586,1494);x.lineTo(1602,1452);x.lineTo(1620,1486);x.lineTo(1640,1446);x.lineTo(1656,1494);x.closePath();x.fill();
  for(const bx of[1510,1730]){shadowE(bx,1712,42);
    x.fillStyle='#372852';x.beginPath();x.ellipse(bx,1704,40,17,0,0,7);x.fill();
    x.fillStyle='#241a33';x.fillRect(bx-24,1668,48,34);
    const f=.5+.5*Math.sin(T*4.6+bx);
    x.fillStyle='rgba(205,165,255,.92)';x.beginPath();x.ellipse(bx,1652,15,28+9*f,0,0,7);x.fill();
    x.fillStyle='rgba(255,240,210,.98)';x.beginPath();x.ellipse(bx,1660,7,16+5*f,0,0,7);x.fill()}
  if(dist(hero.x,hero.y,1620,1650)<980)label(1620,1438,labelText,'#e6ccff',20,true);
}}}
function skyShrine1227(labelText='✦ زیارتگاه شکاف آسمان'){return{y:500,x:430,f:()=>{
  shadowE(430,498,228);
  x.fillStyle='rgba(104,76,140,.38)';x.beginPath();x.ellipse(430,468,230,80,0,0,7);x.fill();
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,
    px=430+Math.cos(a)*170,py=468+Math.sin(a)*55,h=72+((k*37)%52);
    shadowE(px,py+8,33);x.fillStyle=k%2?'#4a3868':'#5d4780';
    x.beginPath();x.moveTo(px-23,py+8);x.lineTo(px-15,py-h);
    x.lineTo(px+8,py-h-15);x.lineTo(px+23,py+8);x.closePath();x.fill();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(px,py-h-8,4,0,7);x.fill()}
  shadowE(430,476,74);
  x.fillStyle='#372852';x.beginPath();x.ellipse(430,466,80,27,0,0,7);x.fill();
  x.fillStyle='#57466b';x.fillRect(380,394,100,64);
  x.fillStyle='#c9a86a';x.fillRect(366,378,128,22);
  for(const[dx,h]of[[-33,88],[0,126],[33,100]]){
    x.fillStyle='#e6ccff';x.beginPath();x.moveTo(430+dx-16,378);
    x.lineTo(430+dx,378-h);x.lineTo(430+dx+16,378);x.closePath();x.fill();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(430+dx,378-h+14,4.4,0,7);x.fill()}
  const f=.5+.5*Math.sin(T*2.4);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(205,165,255,.20)'} /* v1227 shrine glow flat under pressure */
  else{const g=x.createRadialGradient(430,314,4,430,314,116);
    g.addColorStop(0,'rgba(205,165,255,'+(.42+.28*f)+')');g.addColorStop(1,'rgba(150,100,230,0)');
    x.fillStyle=g}
  x.beginPath();x.arc(430,314,116,0,7);x.fill();
  x.strokeStyle='rgba(230,205,255,.58)';x.lineWidth=3.4;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?1:3);k++){const ph=(T*.4+k*.33)%1;
    x.beginPath();x.ellipse(430,336,28+ph*128,10+ph*40,0,0,7);x.stroke()}
  if(dist(hero.x,hero.y,430,440)<980)label(430,202,labelText,'#e6ccff',20,true);
}}}
function skyWatch1227(labelText='🛖 کلبهٔ دیده‌بانی شکاف'){return{y:612,x:1620,f:()=>{
  shadowE(1620,610,186);
  x.fillStyle='rgba(104,76,140,.36)';x.beginPath();x.ellipse(1620,580,188,64,0,0,7);x.fill();
  x.strokeStyle='#3a2c20';x.lineCap='round';x.lineWidth=17;
  for(const[dx,dy]of[[-92,34],[92,34],[-76,-8],[76,-8]]){
    x.beginPath();x.moveTo(1620+dx,580+dy);x.lineTo(1620+dx*.82,404);x.stroke();
    x.fillStyle='#241a33';x.beginPath();x.ellipse(1620+dx,586+dy,24,11,0,0,7);x.fill()}
  x.strokeStyle='#6b4f34';x.lineWidth=10;
  x.beginPath();x.moveTo(1532,538);x.lineTo(1708,458);x.stroke();
  x.beginPath();x.moveTo(1708,538);x.lineTo(1532,458);x.stroke();
  shadowE(1620,416,140);
  x.fillStyle='#57466b';x.fillRect(1498,256,244,164);
  x.fillStyle='#6b5636';x.fillRect(1498,256,244,26);
  x.strokeStyle='rgba(20,12,32,.62)';x.lineWidth=4;
  for(let px=1530;px<1742;px+=42){x.beginPath();x.moveTo(px,282);x.lineTo(px,420);x.stroke()}
  x.fillStyle='#372852';x.beginPath();
  x.moveTo(1468,268);x.lineTo(1620,144);x.lineTo(1772,268);
  x.lineTo(1730,292);x.lineTo(1620,196);x.lineTo(1510,292);x.closePath();x.fill();
  x.fillStyle='#ffd75e';x.beginPath();
  x.moveTo(1540,214);x.lineTo(1572,156);x.lineTo(1604,206);x.lineTo(1640,146);x.lineTo(1672,206);x.lineTo(1704,164);x.lineTo(1704,222);x.closePath();x.fill();
  x.fillStyle='#160f22';x.fillRect(1586,304,68,116);
  x.fillStyle='rgba(255,226,160,.96)';x.fillRect(1518,302,42,52);x.fillRect(1680,302,42,52);
  x.strokeStyle='#241a33';x.lineWidth=5;x.strokeRect(1518,302,42,52);x.strokeRect(1680,302,42,52);
  x.strokeStyle='#6b4f34';x.lineWidth=9;
  for(const dx of[-28,28]){x.beginPath();x.moveTo(1620+dx,616);x.lineTo(1620+dx,420);x.stroke()}
  for(let py=450;py<612;py+=36){x.beginPath();x.moveTo(1592,py);x.lineTo(1648,py);x.stroke()}
  if(dist(hero.x,hero.y,1620,500)<980)label(1620,52,labelText,'#e6ccff',20,true);
}}}
function richSkyRiftDetail1227(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1227 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,820],[1024,700],[1024,560],[1024,420]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1227,gy/s+1237),px=gx+26+h*92,py=gy+28+hash(gy,gx+1227)*86;
    if(py>880&&py<1200)continue; /* rift band owns the torn sky */
    if(h<.30){x.fillStyle='rgba(150,118,190,.42)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(230,205,255,.66)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#8d6fc0':'#e6ccff';x.beginPath();x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,205,120,.9)';x.beginPath();x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,160,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,225,160,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(90,70,120,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#57466b':'#8d6fc0';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,205,120,.55)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,168,106,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,210,.95)';x.beginPath();x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(230,205,255,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* star motes, view only */
    const px=vx+((hash(k,1227)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1237)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(230,205,255,.58)':'rgba(255,225,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1227=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,760,.65],[1790,760,.65],
 [240,1320,.75],[1808,1320,.75],[220,1420,.75],[1830,1420,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1227=[[300,760,.6],[1740,760,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,760,.55],[1630,760,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1227=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,820],[1170,820],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1227=[[620,650,.95],[1430,660,.9],[560,1470,.85],
 [1500,1490,.95],[300,600,.85],[1750,660,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1227=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1227=[[620,1320],[1450,760],[520,1480],[1520,1480]];
AREAS.z10_1={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>906&&py<1174&&Math.abs(px-1024)>54)return true; /* rift beside bridge */
  for(const t of[[914,902],[1134,902],[914,1178],[1134,1178]])
    if(dist(px,py,t[0],t[1])<48)return true; /* bridge towers */
  for(const t of TREES1227)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1227)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1227)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1227)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1227)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1227)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#3d2c46','rgba(104,76,140,.5)','rgba(74,56,96,.58)',
    (px,py)=>py>890&&py<1190);
  riftBand(cam,900,1180,101);richSkyRiftDetail1227(cam);starAsh(cam,101);
  ents.push(riftBridge(),
    signPost(900,1310,'دشت خاکستر آسمانی — از پل شکاف رد شو'),
    signPost(1270,650,'شکاف آسمان ↘'),
    signPost(760,1760,'اردوگاه شکاف‌روان ←'),
    signPost(1240,1760,'ویرانهٔ پل‌بانان آسمان →'),
    signPost(360,620,'زیارتگاه شکاف آسمان ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی شکاف ↑'));
  TREES1227.forEach((t,k)=>ents.push(skyPine1227(t[0],t[1],t[2],k*1.37+1227)));
  ROCKS1227.forEach((r,k)=>ents.push(skyShardRock(r[0],r[1],r[2],k+1237)));
  CRYSTALS1227.forEach((c,k)=>ents.push(crownCrystal(c[0],c[1],c[2],k*2.5+101)));
  LANTERNS1227.forEach((l,k)=>ents.push(riftLamp1227(l[0],l[1],k*1.7+227)));
  CRATE1227.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1227.forEach((v,k)=>ents.push(riftVent(v[0],v[1],k*1.9+2.2)));
  ents.push(skyCamp1227(),skyRuins1227(),skyShrine1227(),skyWatch1227());
 }};
/* v1228 rich floating sky-city islands: bobbing island steps
   kept; island-farers camp, broken-tower ruins, sky-city shrine
   and island watch hut, dense sky pines, shard rocks, crown
   crystals, rift lanterns and vents on the south/north shores as
   separate depth entities with foundation, contact shadow and
   exact footprint. Island centres and branch path centres stay
   open; rift beside islands, vents and landmarks closed. Detail
   and star ash view only for FPS. Main painted design
   persistence, full exact monster bodies/name-shape, attached
   plates and no transient simple reload preserved. */
function richFloatingIslandsDetail1228(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1228 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,560],[1024,420]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1228,gy/s+1238),px=gx+26+h*92,py=gy+28+hash(gy,gx+1228)*86;
    if(py>630&&py<1250)continue; /* floating-island rift owns the torn sky */
    if(h<.30){x.fillStyle='rgba(150,118,190,.42)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(230,205,255,.66)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#8d6fc0':'#e6ccff';x.beginPath();x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,205,120,.9)';x.beginPath();x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,160,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,225,160,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(90,70,120,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#57466b':'#8d6fc0';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,205,120,.55)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,168,106,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,210,.95)';x.beginPath();x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(230,205,255,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* star motes, view only */
    const px=vx+((hash(k,1228)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1238)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(230,205,255,.58)':'rgba(255,225,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1228=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1880,180,.7],[240,560,.8],
 [620,440,.7],[620,560,.7],[1420,560,.7],[1880,620,.8],
 [260,1320,.65],[1790,1320,.65],[220,1420,.75],[1830,1420,.75],
 [220,1560,.75],[1830,1560,.75],[220,1840,.85],[360,1840,.7],
 [620,1840,.8],[820,1840,.7],[1240,1840,.7],[1420,1840,.75],
 [1740,1840,.85],[1880,1760,.7]];
const ROCKS1228=[[300,1320,.6],[1740,1320,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,1320,.55],[1630,1320,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1228=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1280],[1170,1280],[880,560],[1170,560],[360,560],[1690,620],
 [460,620],[1600,620]];
const CRYSTALS1228=[[560,560,.95],[1430,560,.9],[560,1470,.85],
 [1500,1490,.95],[300,600,.85],[1750,620,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1228=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1228=[[620,1320],[1450,560],[520,1480],[1520,1480]];
const STEP102=[[1024,1186],[896,1086],[1032,986],[890,886],[1016,786],[1024,690]];
function floatingSteps(){const on=STEP102.some(p=>dist(hero.x,hero.y,p[0],p[1])<74);
  return{y:1240,x:1024,f:()=>{
  x.strokeStyle='rgba(255,205,120,.65)';x.lineCap='round';x.lineWidth=4;
  x.setLineDash([10,14]);x.beginPath();x.moveTo(STEP102[0][0],STEP102[0][1]);
  for(const p of STEP102.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  STEP102.forEach((p,k)=>{const bob=Math.sin(T*1.9+k*1.4)*4;
    shadowE(p[0],p[1]+48,86);
    x.fillStyle='#241a33';x.beginPath();
    x.moveTo(p[0]-72,p[1]+bob);x.lineTo(p[0]+72,p[1]+bob);
    x.lineTo(p[0]+18,p[1]+76+bob);x.lineTo(p[0]-14,p[1]+92+bob);x.closePath();x.fill();
    x.fillStyle='rgba(110,84,150,.96)';x.beginPath();x.ellipse(p[0],p[1]+bob,74,35,0,0,7);x.fill();
    x.fillStyle='#cdb4ec';x.beginPath();x.ellipse(p[0],p[1]-9+bob,62,28,0,0,7);x.fill();
    x.strokeStyle='rgba(255,205,120,.95)';x.lineCap='round';x.lineWidth=3.8;
    x.beginPath();x.ellipse(p[0],p[1]-9+bob,42,18,0,0,7);x.stroke();
    x.beginPath();x.moveTo(p[0]-24,p[1]-9+bob);x.lineTo(p[0],p[1]-24+bob);
    x.lineTo(p[0]+24,p[1]-9+bob);x.lineTo(p[0],p[1]+6+bob);x.closePath();x.stroke();
    /* broken sky-city column stub on alternating islands */
    if(k%2===0){x.fillStyle='#57466b';x.fillRect(p[0]+34,p[1]-58+bob,20,54);
      x.fillStyle='rgba(230,205,255,.55)';x.fillRect(p[0]+34,p[1]-58+bob,7,54);
      x.fillStyle='#6b5636';x.fillRect(p[0]+28,p[1]-68+bob,32,12)}
    x.strokeStyle='rgba(205,165,255,.72)';
    const ph=(T*.4+k*.17)%1;x.beginPath();
    x.ellipse(p[0],p[1]+34,30+ph*64,9+ph*19,0,0,7);x.stroke()});
  if(on)label(1024,500,'🪨 پریدن روی جزیره‌های شناور شهر آسمانی','#e6ccff',19,true);
 }}}
const ROCK102=[[620,1480,1],[1428,1480,1],[520,520,.9],[1540,520,.9]];
const CRY102=[[300,1420,.95],[1748,1420,.9]];
AREAS.z10_2={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>650&&py<1230&&!STEP102.some(p=>dist(px,py,p[0],p[1])<66))return true; /* rift beside islands */
  for(const t of TREES1228)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1228)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1228)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1228)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1228)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1228)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#372842','rgba(96,70,132,.5)','rgba(68,52,90,.58)',
    (px,py)=>py>630&&py<1250);
  riftBand(cam,640,1240,102);richFloatingIslandsDetail1228(cam);starAsh(cam,102);
  ents.push(floatingSteps(),
    signPost(900,1330,'ویرانه‌های شهر آسمانی — روی جزیره‌ها بپر'),
    signPost(1270,560,'جزیره‌های شناور ↘'),
    signPost(760,1760,'اردوگاه جزیره‌روان ←'),
    signPost(1240,1760,'ویرانهٔ برج شکسته →'),
    signPost(360,620,'زیارتگاه شهر آسمانی ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی جزیره‌ها ↑'));
  TREES1228.forEach((t,k)=>ents.push(skyPine1227(t[0],t[1],t[2],k*1.37+1228)));
  ROCKS1228.forEach((r,k)=>ents.push(skyShardRock(r[0],r[1],r[2],k+1238)));
  CRYSTALS1228.forEach((c,k)=>ents.push(crownCrystal(c[0],c[1],c[2],k*2.5+102)));
  LANTERNS1228.forEach((l,k)=>ents.push(riftLamp1227(l[0],l[1],k*1.7+228)));
  CRATE1228.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1228.forEach((v,k)=>ents.push(riftVent(v[0],v[1],k*1.9+2.3)));
  ents.push(skyCamp1227('⛺ اردوگاه جزیره‌روان'),
    skyRuins1227('🏛 ویرانهٔ برج شکسته'),
    skyShrine1227('✦ زیارتگاه شهر آسمانی'),
    skyWatch1227('🛖 کلبهٔ دیده‌بانی جزیره‌ها'));
 }};

/* v1229 rich crown climb and dead-light river: switchback climb
   beside golden crown blades, dead-light river ribbon and broken
   crown gate kept; crown-farers camp, crown-keepers ruins,
   dead-light shrine and crown watch hut, dense sky pines, shard
   rocks, crown crystals, rift lanterns and vents on the south
   apron, climb foot and summit sides as separate depth entities
   with foundation, contact shadow and exact footprint. Climb
   centre, summit sides and branch path centres stay open; crown
   massif beside climb, river ribbon, gate, vents and landmarks
   closed. Detail and star ash view only for FPS. Main painted
   design persistence, full exact monster bodies/name-shape,
   attached plates, reload gate and FPS band cache preserved. */
function richCrownClimbDetail1229(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1229 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,1180],[1024,1100]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1229,gy/s+1239),px=gx+26+h*92,py=gy+28+hash(gy,gx+1229)*86;
    if(px>440&&px<1610&&py>430&&py<1080)continue; /* crown massif and dead-light river own the climb */
    if(h<.30){x.fillStyle='rgba(150,118,190,.42)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(230,205,255,.66)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#8d6fc0':'#e6ccff';x.beginPath();x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,205,120,.9)';x.beginPath();x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,160,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,225,160,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(90,70,120,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#57466b':'#8d6fc0';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,205,120,.55)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,168,106,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,210,.95)';x.beginPath();x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(230,205,255,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* star motes, view only */
    const px=vx+((hash(k,1229)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1239)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(230,205,255,.58)':'rgba(255,225,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1229=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1880,180,.7],[240,560,.8],
 [300,760,.7],[300,980,.7],[1740,760,.7],[1740,980,.7],
 [260,1320,.65],[1790,1320,.65],[220,1420,.75],[1830,1420,.75],
 [220,1560,.75],[1830,1560,.75],[220,1840,.85],[360,1840,.7],
 [620,1840,.8],[820,1840,.7],[1240,1840,.7],[1420,1840,.75],
 [1740,1840,.85],[1880,1760,.7]];
const ROCKS1229=[[320,590,.8],[1720,610,.8],[400,1660,.8],[1640,1660,.8],
 [300,1320,.6],[1740,1320,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [640,1760,.5],[1410,1760,.5]];
const LANTERNS1229=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[760,360],[1290,360],[360,560],[1690,620],
 [460,620],[1600,620]];
const CRYSTALS1229=[[540,1420,.9],[1510,1420,.9],[620,1560,.8],
 [1430,1560,.85],[300,600,.85],[1750,620,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1229=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1229=[[620,1180],[1450,1180],[520,1480],[1520,1480]];
const CLIMB103=[[1024,1040],[812,896],[1046,756],[826,612],[1024,470]];
function onClimb103(px,py){for(let k=0;k<CLIMB103.length-1;k++)
  if(distSeg(px,py,CLIMB103[k],CLIMB103[k+1])<74)return true;return false}
function crownMassif(){const on=onClimb103(hero.x,hero.y)&&hero.y<1050;
  return{y:1050,x:1024,f:()=>{
  shadowE(1024,1042,570);
  const tiers=[[458,1050,1590,1050,1474,768,574,768,'#4a3860'],
               [574,788,1474,788,1374,590,674,590,'#5d4878'],
               [674,610,1374,610,1284,450,764,450,'#74608f']];
  for(const t of tiers){x.fillStyle=t[8];x.beginPath();
    x.moveTo(t[0],t[1]);x.lineTo(t[2],t[3]);x.lineTo(t[4],t[5]);x.lineTo(t[6],t[7]);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,205,120,.34)';x.beginPath();
    x.moveTo(t[6],t[7]);x.lineTo(t[4],t[5]);x.lineTo(t[4]-42,t[5]+34);x.lineTo(t[6]+42,t[7]+34);
    x.closePath();x.fill();
    x.strokeStyle='rgba(230,205,255,.5)';x.lineCap='round';x.lineWidth=4;
    for(let k=1;k<4;k++){const yy=t[1]-(t[1]-t[7])*k/4;
      x.beginPath();x.moveTo(t[0]+(t[6]-t[0])*k/4,yy);
      x.quadraticCurveTo(1024,yy+22,t[2]-(t[2]-t[4])*k/4,yy);x.stroke()}}
  x.fillStyle='#8d76ad';x.beginPath();x.ellipse(1024,462,274,58,0,0,7);x.fill();
  /* dead-light river ribbon beside the climb */
  x.strokeStyle='rgba(150,105,220,.75)';x.lineCap='round';x.lineWidth=30;
  x.beginPath();x.moveTo(560,1010);x.quadraticCurveTo(700,760,640,520);x.stroke();
  x.strokeStyle='rgba(255,225,160,.8)';x.lineWidth=5;x.setLineDash([18,24]);
  x.beginPath();x.moveTo(560,1010);x.quadraticCurveTo(700,760,640,520);x.stroke();x.setLineDash([]);
  x.strokeStyle='#a38a68';x.lineCap='round';x.lineWidth=68;
  x.beginPath();x.moveTo(CLIMB103[0][0],CLIMB103[0][1]);
  for(const p of CLIMB103.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(255,205,120,.75)';x.lineWidth=4;x.setLineDash([16,20]);
  x.beginPath();x.moveTo(CLIMB103[0][0],CLIMB103[0][1]);
  for(const p of CLIMB103.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  /* crown spikes as handholds beside the climb */
  for(let k=0;k<16;k++){const t=k/15,seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=CLIMB103[seg][0]+(CLIMB103[seg+1][0]-CLIMB103[seg][0])*u+(k%2?82:-82);
    const py=CLIMB103[seg][1]+(CLIMB103[seg+1][1]-CLIMB103[seg][1])*u;
    shadowE(px,py+10,36);
    x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+6,40,15,0,0,7);x.fill();
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#c99a4a'} /* v1229 crown blade glow flat under pressure */
    else{const g=x.createLinearGradient(px,py-104,px,py);
    g.addColorStop(0,'#ffe9a8');g.addColorStop(.55,'#c99a4a');g.addColorStop(1,'#5c4326');
    x.fillStyle=g}x.beginPath();
    x.moveTo(px-24,py+8);x.lineTo(px-8,py-72-(k%3)*16);x.lineTo(px+8,py-38);
    x.lineTo(px+22,py-88-(k%2)*14);x.lineTo(px+28,py+8);x.closePath();x.fill();
    x.strokeStyle='rgba(255,240,200,.9)';x.lineWidth=3.4;x.lineCap='round';
    x.beginPath();x.moveTo(px-6,py-66);x.quadraticCurveTo(px+4,py-34,px-2,py-4);x.stroke()}
  /* broken crown gate at the summit, centre solid */
  shadowE(1024,470,122);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(1024,462,120,42,0,0,7);x.fill();
  x.fillStyle='#160f22';x.beginPath();
  x.moveTo(938,462);x.quadraticCurveTo(1024,310,1110,462);x.closePath();x.fill();
  const f=.5+.5*Math.sin(T*2.7);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,205,120,.20)'} /* v1229 crown gate glow flat under pressure */
  else{const g=x.createRadialGradient(1024,428,3,1024,428,90);
  g.addColorStop(0,'rgba(255,205,120,'+(.48+.3*f)+')');g.addColorStop(1,'rgba(220,150,60,0)');
  x.fillStyle=g}x.beginPath();x.arc(1024,428,90,0,7);x.fill();
  for(const d of[[-78,-128],[-38,-168],[0,-188],[40,-160],[80,-120]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#c99a4a'}
    else{const gg=x.createLinearGradient(1024+d[0],462+d[1],1024+d[0],462);
    gg.addColorStop(0,'#ffe9a8');gg.addColorStop(1,'#6b4e28');
    x.fillStyle=gg}x.beginPath();
    x.moveTo(1024+d[0]-20,462);x.lineTo(1024+d[0],462+d[1]);x.lineTo(1024+d[0]+20,462);
    x.closePath();x.fill()}
  x.strokeStyle='#3a2818';x.lineWidth=9;x.beginPath();
  x.moveTo(1162,462);x.lineTo(1162,330);x.stroke();
  const wav=Math.sin(T*3.9)*7;
  x.fillStyle='#8d6fc0';x.beginPath();x.moveTo(1162,332);
  x.quadraticCurveTo(1218,322+wav,1258,338+wav);x.lineTo(1162,366);x.closePath();x.fill();
  if(on){for(let k=0;k<6;k++){const dy=((T*82+k*39)%92);
      x.fillStyle=k%2?'rgba(230,205,255,.8)':'rgba(255,205,120,.8)';x.beginPath();
      x.arc(hero.x+Math.sin(k*8+T*4)*28,hero.y+22+dy*.35,3.2,0,7);x.fill()}
    label(1024,246,'🧗 بالا رفتن از تاج کنار تیغه‌های طلایی','#ffd75e',19,true)}
 }}}
const ROCK103=[[320,590,1],[1720,610,.95],[400,1660,1],[1640,1660,.95]];
const CRY103=[[540,1420,.95],[1510,1420,.9],[620,1560,.8]];
AREAS.z10_3={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(px>458&&px<1590&&py>450&&py<1050){
    const top=py<546&&px>750&&px<1298&&dist(px,py,1024,462)>96;
    if(!onClimb103(px,py)&&!top)return true; /* massif beside climb */
  }
  if(dist(px,py,1024,462)<96&&py<560)return true; /* broken crown gate */
  for(const t of TREES1229)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1229)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1229)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1229)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1229)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1229)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#3d2c46','rgba(104,76,140,.5)','rgba(74,56,96,.58)',
    (px,py)=>py>440&&py<1070);
  richCrownClimbDetail1229(cam);starAsh(cam,103);
  ents.push(crownMassif(),
    signPost(900,1130,'رودخانه نور مرده — از تاج بالا برو'),
    signPost(1270,560,'دروازهٔ تاج شکسته ↘'),
    signPost(760,1760,'اردوگاه تاج‌روان ←'),
    signPost(1240,1760,'ویرانهٔ تاج‌بانان →'),
    signPost(360,620,'زیارتگاه نور مرده ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی تاج ↑'));
  TREES1229.forEach((t,k)=>ents.push(skyPine1227(t[0],t[1],t[2],k*1.37+1229)));
  ROCKS1229.forEach((r,k)=>ents.push(skyShardRock(r[0],r[1],r[2],k+1239)));
  CRYSTALS1229.forEach((c,k)=>ents.push(crownCrystal(c[0],c[1],c[2],k*2.5+103)));
  LANTERNS1229.forEach((l,k)=>ents.push(riftLamp1227(l[0],l[1],k*1.7+229)));
  CRATE1229.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1229.forEach((v,k)=>ents.push(riftVent(v[0],v[1],k*1.9+2.4)));
  ents.push(skyCamp1227('⛺ اردوگاه تاج‌روان'),
    skyRuins1227('🏛 ویرانهٔ تاج‌بانان'),
    skyShrine1227('✦ زیارتگاه نور مرده'),
    skyWatch1227('🛖 کلبهٔ دیده‌بانی تاج'));
 }};

/* v1230 rich broken crown hall ash slide: winding ash slide
   between crown rims kept; hall-farers camp, crown-keepers
   ruins, broken-crown shrine and hall watch hut, dense sky
   pines, shard rocks, crown crystals, rift lanterns and vents
   on the south apron, slide foot and north shore as separate
   depth entities with foundation, contact shadow and exact
   footprint. Slide centre and branch path centres stay open;
   hall body beside slide, vents and landmarks closed. Detail
   and star ash view only for FPS. Main painted design
   persistence, full exact monster bodies/name-shape, sharp
   DOM plates, reload gate and FPS caches preserved. */
function richBrokenCrownDetail1230(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1230 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280]]);
  ashPathStones(cam,[[1024,620],[1024,520],[1024,420]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1230,gy/s+1240),px=gx+26+h*92,py=gy+28+hash(gy,gx+1230)*86;
    if(px>560&&px<1490&&py>620&&py<1260)continue; /* ash slide owns the hall band */
    if(h<.30){x.fillStyle='rgba(150,118,190,.42)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(230,205,255,.66)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#8d6fc0':'#e6ccff';x.beginPath();x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,205,120,.9)';x.beginPath();x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,160,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,225,160,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(90,70,120,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#57466b':'#8d6fc0';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,205,120,.55)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,168,106,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,210,.95)';x.beginPath();x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(230,205,255,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* star motes, view only */
    const px=vx+((hash(k,1230)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1240)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(230,205,255,.58)':'rgba(255,225,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1230=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1880,180,.7],[240,560,.8],
 [300,760,.7],[300,980,.7],[1740,760,.7],[1740,980,.7],
 [260,1320,.65],[1790,1320,.65],[220,1420,.75],[1830,1420,.75],
 [220,1560,.75],[1830,1560,.75],[220,1840,.85],[360,1840,.7],
 [620,1840,.8],[820,1840,.7],[1240,1840,.7],[1420,1840,.75],
 [1740,1840,.85],[1880,1760,.7]];
const ROCKS1230=[[320,590,.8],[1720,610,.8],[400,1660,.8],[1640,1660,.8],
 [300,1320,.6],[1740,1320,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [640,1760,.5],[1410,1760,.5]];
const LANTERNS1230=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,560],[1170,560],[760,360],[1290,360],[360,560],[1690,620],
 [460,620],[1600,620]];
const CRYSTALS1230=[[540,1420,.9],[1510,1420,.9],[620,1560,.8],
 [1430,1560,.85],[300,600,.85],[1750,620,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1230=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1230=[[620,560],[1450,560],[520,1480],[1520,1480]];
const SLIDE104=[[1024,690],[890,806],[1032,926],[896,1046],[1024,1186]];
function onSlide104(px,py){for(let k=0;k<SLIDE104.length-1;k++)
  if(distSeg(px,py,SLIDE104[k],SLIDE104[k+1])<58)return true;return false}
function ashSlide10(){const on=onSlide104(hero.x,hero.y)&&hero.y>640&&hero.y<1240;
  return{y:1240,x:1024,f:()=>{
  for(const side of[-1,1])for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?10:18);k++){ /* v1225 FPS6-13: slide shards sparse under pressure */
    const t=k/(((typeof perfScale!=='undefined'&&perfScale<.62)?10:18)-1),seg=Math.min(3,Math.floor(t*4)),u=t*4-seg;
    const px=SLIDE104[seg][0]+(SLIDE104[seg+1][0]-SLIDE104[seg][0])*u+side*118;
    const py=SLIDE104[seg][1]+(SLIDE104[seg+1][1]-SLIDE104[seg][1])*u;
    shadowE(px,py+14,52);
    x.fillStyle=k%2?'#4a3860':'#6b5636';x.beginPath();
    x.moveTo(px-54,py+16);x.lineTo(px-20,py-44-hash(px,py)*18);
    x.lineTo(px+22,py-50);x.lineTo(px+56,py+16);x.closePath();x.fill();
    x.fillStyle='rgba(255,205,120,.8)';x.beginPath();x.ellipse(px,py-36,30,9,0,0,7);x.fill()}
  x.strokeStyle='#2c2138';x.lineCap='round';x.lineWidth=118;
  x.beginPath();x.moveTo(SLIDE104[0][0],SLIDE104[0][1]);
  for(const p of SLIDE104.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='#9a8468';x.lineWidth=92;
  x.beginPath();x.moveTo(SLIDE104[0][0],SLIDE104[0][1]);
  for(const p of SLIDE104.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(255,205,120,.65)';x.lineWidth=5;x.setLineDash([22,26]);
  x.beginPath();x.moveTo(SLIDE104[0][0],SLIDE104[0][1]);
  for(const p of SLIDE104.slice(1))x.lineTo(p[0],p[1]);x.stroke();x.setLineDash([]);
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?8:22);k++){const t=((T*.18+k/22)%1),seg=Math.min(3,Math.floor(t*4)),u=t*4-seg; /* v1225 slide spray sparse under pressure */
    const px=SLIDE104[seg][0]+(SLIDE104[seg+1][0]-SLIDE104[seg][0])*u+Math.sin(k*9)*30;
    const py=SLIDE104[seg][1]+(SLIDE104[seg+1][1]-SLIDE104[seg][1])*u;
    x.fillStyle=k%3?'rgba(220,200,175,.82)':'rgba(255,205,120,.85)';x.beginPath();
    x.ellipse(px,py,16,6,.5,0,7);x.fill()}
  SLIDE104.forEach((p,k)=>{shadowE(p[0],p[1]+30,76);
    x.fillStyle='#6b5636';x.beginPath();x.ellipse(p[0],p[1]+8,72,27,0,0,7);x.fill();
    x.fillStyle='#c9b18a';x.beginPath();x.ellipse(p[0],p[1],58,21,0,0,7);x.fill();
    x.strokeStyle='#3a2818';x.lineWidth=7;x.beginPath();
    x.moveTo(p[0]+54,p[1]-6);x.lineTo(p[0]+54,p[1]-84);x.stroke();
    const wav=Math.sin(T*3.9+k)*6;
    x.fillStyle='#8d6fc0';x.beginPath();x.moveTo(p[0]+54,p[1]-84);
    x.quadraticCurveTo(p[0]+92,p[1]-90+wav,p[0]+118,p[1]-78+wav);
    x.lineTo(p[0]+54,p[1]-60);x.closePath();x.fill()});
  if(on){for(let k=0;k<7;k++){const dy=((T*112+k*37)%104);
      x.fillStyle='rgba(230,210,185,.88)';x.beginPath();
      x.ellipse(hero.x+Math.sin(k*8+T*5)*34,hero.y+20+dy*.4,10,4.4,.4,0,7);x.fill()}
    label(1024,560,'🛝 سرسرهٔ خاکستر تالار تاج شکسته','#ffd75e',19,true)}
 }}}
const ROCK104=[[620,1480,1],[1428,1480,1],[520,520,.9],[1540,520,.9]];
const CRY104=[[300,1420,.95],[1748,1420,.9],[360,440,.85],[1690,440,.85]];
AREAS.z10_4={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
  if(py>640&&py<1240&&!onSlide104(px,py))return true; /* hall body beside slide */
  for(const t of TREES1230)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1230)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1230)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1230)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1230)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1230)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#372842','rgba(96,70,132,.5)','rgba(68,52,90,.58)',
    (px,py)=>py>630&&py<1250);
  richBrokenCrownDetail1230(cam);starAsh(cam,104);
  ents.push(ashSlide10(),
    signPost(900,1330,'تالار تاج شکسته — از سرسرهٔ خاکستر پایین برو'),
    signPost(1270,560,'سرسرهٔ خاکستر ↘'),
    signPost(760,1760,'اردوگاه تالارروان ←'),
    signPost(1240,1760,'ویرانهٔ نگهبانان تاج →'),
    signPost(360,620,'زیارتگاه تاج شکسته ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی تالار ↑'));
  TREES1230.forEach((t,k)=>ents.push(skyPine1227(t[0],t[1],t[2],k*1.37+1230)));
  ROCKS1230.forEach((r,k)=>ents.push(skyShardRock(r[0],r[1],r[2],k+1240)));
  CRYSTALS1230.forEach((c,k)=>ents.push(crownCrystal(c[0],c[1],c[2],k*2.5+104)));
  LANTERNS1230.forEach((l,k)=>ents.push(riftLamp1227(l[0],l[1],k*1.7+230)));
  CRATE1230.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1230.forEach((v,k)=>ents.push(riftVent(v[0],v[1],k*1.9+2.4)));
  ents.push(skyCamp1227('⛺ اردوگاه تالارروان'),
    skyRuins1227('🏛 ویرانهٔ نگهبانان تاج'),
    skyShrine1227('✦ زیارتگاه تاج شکسته'),
    skyWatch1227('🛖 کلبهٔ دیده‌بانی تالار'));
 }};
const WALL105=[[220,760,760,820],[1288,760,1828,820],[220,1300,700,1360],[1348,1300,1828,1360]];
function riftWall(w){return{y:w[3],x:(w[0]+w[2])/2,f:()=>{
  shadowE((w[0]+w[2])/2,w[3]+16,(w[2]-w[0])/2);
  for(let px=w[0];px<w[2];px+=76){const h=80+hash(px,w[1])*112;
    x.fillStyle=hash(px,10)<.5?'#4a3860':'#5d4878';x.fillRect(px,w[3]-h,72,h);
    x.fillStyle='rgba(255,205,120,.72)';x.fillRect(px,w[3]-h,72,13);
    x.strokeStyle='rgba(230,205,255,.85)';x.lineCap='round';x.lineWidth=3.6;
    x.beginPath();x.moveTo(px+14,w[3]-h+18);
    x.quadraticCurveTo(px+40,w[3]-h+64,px+24,w[3]-10);x.stroke();
    x.strokeStyle='rgba(24,16,38,.65)';x.lineWidth=3.2;
    x.strokeRect(px+3,w[3]-h+17,66,36);x.strokeRect(px+3,w[3]-47,66,41);
    x.fillStyle='#ffd75e';x.beginPath();
    x.moveTo(px+16,w[3]-h-10);x.lineTo(px+28,w[3]-h-34);x.lineTo(px+40,w[3]-h-12);
    x.lineTo(px+52,w[3]-h-30);x.lineTo(px+58,w[3]-h-10);x.closePath();x.fill()}
}}}
function riftPillar(px,py,s,seed){return{y:py,x:px,f:()=>{
  shadowE(px,py+13,62*s);
  x.fillStyle='#2c2138';x.beginPath();x.ellipse(px,py+9,66*s,22*s,0,0,7);x.fill();
  x.fillStyle='#57466b';x.beginPath();x.ellipse(px,py+2,54*s,17*s,0,0,7);x.fill();
  x.fillStyle='#5d4878';x.fillRect(px-35*s,py-182*s,70*s,188*s);
  x.fillStyle='rgba(230,205,255,.55)';x.fillRect(px-35*s,py-182*s,21*s,188*s);
  x.fillStyle='#6b5636';x.fillRect(px-49*s,py-204*s,98*s,29*s);
  x.fillRect(px-49*s,py-18*s,98*s,25*s);
  x.strokeStyle='rgba(255,205,120,.92)';x.lineCap='round';x.lineWidth=4*s;
  x.beginPath();x.moveTo(px-14*s,py-172*s);
  x.quadraticCurveTo(px+16*s,py-94*s,px-8*s,py-24*s);x.stroke();
  const f=.5+.5*Math.sin(T*2.7+seed);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,205,120,.24)'} /* v1231 rift pillar glow flat under pressure */
  else{const g=x.createRadialGradient(px,py-234*s,3,px,py-234*s,64*s);
  g.addColorStop(0,'rgba(255,205,120,'+(.48+.3*f)+')');g.addColorStop(1,'rgba(220,150,60,0)');
  x.fillStyle=g}x.beginPath();x.arc(px,py-234*s,64*s,0,7);x.fill();
  x.fillStyle='#ffd75e';x.beginPath();
  x.moveTo(px-34*s,py-204*s);x.lineTo(px-22*s,py-258*s);x.lineTo(px-8*s,py-214*s);
  x.lineTo(px+4*s,py-272*s);x.lineTo(px+16*s,py-214*s);x.lineTo(px+30*s,py-250*s);
  x.lineTo(px+34*s,py-204*s);x.closePath();x.fill();
  x.fillStyle='#fff3d0';x.beginPath();x.arc(px,py-224*s,10*s,0,7);x.fill();
}}}
function kayronArena(){return{y:640,x:1024,f:()=>{
  shadowE(1024,632,350);
  x.fillStyle='#241a33';x.beginPath();x.ellipse(1024,574,352,130,0,0,7);x.fill();
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#463064'} /* v1231 Kayron arena floor flat under pressure */
  else{const g=x.createRadialGradient(1024,574,20,1024,574,338);
  g.addColorStop(0,'#6b4e9e');g.addColorStop(.48,'#3d2a5e');g.addColorStop(1,'#160f22');
  x.fillStyle=g}x.beginPath();x.ellipse(1024,574,330,118,0,0,7);x.fill();
  x.strokeStyle='#ffd75e';x.lineWidth=7;
  x.beginPath();x.ellipse(1024,574,310,108,0,0,7);x.stroke();
  /* rotating rift spiral with star sparks */
  x.strokeStyle='rgba(230,205,255,.88)';x.lineCap='round';x.lineWidth=5;
  for(let arm=0;arm<((typeof perfScale!=='undefined'&&perfScale<.62)?1:3);arm++){x.beginPath(); /* v1231 rift spiral sparse under pressure */
    for(let k=0;k<=42;k++){const t=k/42,ang=arm*2.1+t*4.6+T*.22;
      const px=1024+Math.cos(ang)*(24+t*272),py=574+Math.sin(ang)*(9+t*96);
      if(k===0)x.moveTo(px,py);else x.lineTo(px,py)}x.stroke()}
  x.fillStyle='#fff3d0';
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?10:26);k++){const ang=k*2.4+T*.3,rr=44+(k%7)*40; /* v1231 arena sparks sparse under pressure */
    x.beginPath();x.arc(1024+Math.cos(ang)*rr,574+Math.sin(ang)*rr*.36,2.6,0,7);x.fill()}
  x.strokeStyle='rgba(255,205,120,.82)';x.lineWidth=4.4;
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?1:3);k++){const ph=(T*.38+k*.33)%1; /* v1226 arena rings sparse under pressure */
    x.beginPath();x.ellipse(1024,574,44+ph*256,16+ph*86,0,0,7);x.stroke()}
  for(const side of[-1,1]){
    x.fillStyle='rgba(93,72,120,.95)';x.beginPath();
    x.moveTo(1024+side*70,500);x.quadraticCurveTo(1024+side*256,428,1024+side*292,246);
    x.quadraticCurveTo(1024+side*178,328,1024+side*152,470);
    x.quadraticCurveTo(1024+side*104,520,1024+side*70,500);x.closePath();x.fill();
    x.strokeStyle='rgba(255,205,120,.92)';x.lineWidth=5;
    x.beginPath();x.moveTo(1024+side*96,478);
    x.quadraticCurveTo(1024+side*212,396,1024+side*256,282);x.stroke();
    x.fillStyle='#ffd75e';x.beginPath();
    x.moveTo(1024+side*246,300);x.lineTo(1024+side*292,246);x.lineTo(1024+side*272,330);
    x.closePath();x.fill()}
  const f=.5+.5*Math.sin(T*2.9);
  if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='rgba(255,205,120,.26)'} /* v1231 Kayron heart glow flat under pressure */
  else{const hg=x.createRadialGradient(1024,388,3,1024,388,122);
  hg.addColorStop(0,'rgba(255,205,120,'+(.55+.3*f)+')');hg.addColorStop(1,'rgba(220,150,60,0)');
  x.fillStyle=hg}x.beginPath();x.arc(1024,388,122,0,7);x.fill();
  /* Kayron ash-crown throne */
  x.fillStyle='#2c2138';x.beginPath();
  x.moveTo(958,458);x.quadraticCurveTo(1024,258,1090,458);
  x.quadraticCurveTo(1024,498,958,458);x.closePath();x.fill();
  for(const d of[[-64,-132],[-32,-178],[0,-202],[34,-172],[66,-126]]){
    if(typeof perfScale!=='undefined'&&perfScale<.62){x.fillStyle='#c99a4a'} /* v1231 Kayron throne glow flat under pressure */
    else{const gg=x.createLinearGradient(1024+d[0],458+d[1],1024+d[0],458);
    gg.addColorStop(0,'#ffe9a8');gg.addColorStop(1,'#6b4e28');
    x.fillStyle=gg}x.beginPath();
    x.moveTo(1024+d[0]-19,458);x.lineTo(1024+d[0],458+d[1]);x.lineTo(1024+d[0]+19,458);
    x.closePath();x.fill()}
  x.fillStyle='#4a3860';x.fillRect(954,462,140,86);
  x.fillStyle='#6b5636';x.fillRect(954,462,140,18);
  x.fillStyle='#ffd75e';x.fillRect(948,452,152,13);
  x.fillStyle='#e6ccff';x.beginPath();x.arc(1024,500,20,0,7);x.fill();
  x.strokeStyle='rgba(255,205,120,.95)';x.lineWidth=4;
  x.beginPath();x.ellipse(1024,500,38+Math.sin(T*2.9)**2*10,14,0,0,7);x.stroke();
  if(dist(hero.x,hero.y,1024,574)<980)
    label(1024,172,'👑 قلب شکاف آسمان — کایرون، نگهبان نهایی تاج خاکستر','#ffd75e',20,true);
}}}
const PIL105=[[620,560,1],[1428,560,1],[520,940,.92],[1528,940,.92]];
/* v1231 rich Sky Rift Heart Kayron final boss arena: rotating
   rift spiral, crown wings and ash-crown throne kept; heart-farer
   camp, ash-crown keeper ruins, sky-rift-heart shrine and Kayron
   watch hut, dense sky pines, shard rocks, crown crystals, rift
   lanterns and vents as separate depth entities with foundation,
   contact shadow and exact footprint. Wall gaps, arena south and
   branch path centres stay open; walls, pillars, throne, boss,
   vents and landmarks closed. Detail and star ash view only for
   FPS. Visible designed final boss beside the throne, exact name
   + health, never name-only. This completes 50/50 rich danger
   areas in repo. Main painted design persistence, full exact
   monster bodies/name-shape, sharp DOM plates, no-blur sharp
   floor, reload gate and FPS caches preserved. */
function kayronBossGuardian1231(){
  return{y:560,x:1340,f:()=>{
    if(typeof livingMonsterDef==='function'&&
       typeof drawLivingMonster==='function'){
      drawLivingMonster({def:livingMonsterDef(10,5,9),slot:9,
        x:1340,y:560,dir:-1,state:'idle',phase:T*.16,alert:0,
        atkT:0,hpFrac:1});
    }
  }};}
function richSkyRiftHeartDetail1231(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2,s=(typeof perfScale!=='undefined'&&perfScale<.35)?380:(typeof perfScale!=='undefined'&&perfScale<.62)?300:176; /* v1231 FPS detail grid adapts */
  ashPathStones(cam,[[1024,1760],[1024,1560],[1024,1420],[1024,1280],
    [1024,1120],[1024,960],[1024,820]]);
  ashPathStones(cam,[[920,1640],[760,1660],[680,1660]]);
  ashPathStones(cam,[[1130,1640],[1280,1660],[1370,1660]]);
  ashPathStones(cam,[[800,360],[900,340]]);ashPathStones(cam,[[1250,360],[1150,340]]);
  for(let gy=Math.floor(vy/s)*s;gy<vy+cam.viewH+s;gy+=s)
   for(let gx=Math.floor(vx/s)*s;gx<vx+cam.viewW+s;gx+=s){
    const h=hash(gx/s+1231,gy/s+1241),px=gx+26+h*92,py=gy+28+hash(gy,gx+1231)*86;
    if(((px-1024)/380)**2+((py-574)/170)**2<1)continue; /* arena floor owns the heart */
    if(h<.30){x.fillStyle='rgba(150,118,190,.42)';x.beginPath();
      x.ellipse(px,py,66,24,h*3,0,7);x.fill();
      x.strokeStyle='rgba(230,205,255,.66)';x.lineWidth=2.8;x.lineCap='round';
      x.beginPath();x.moveTo(px-48,py+6);x.quadraticCurveTo(px,py-14,px+48,py+4);x.stroke();
      for(let k=0;k<4;k++){const mx=px-30+k*20,my=py+10;
        x.fillStyle=k%2?'#8d6fc0':'#e6ccff';x.beginPath();x.ellipse(mx,my,10,6,k,0,7);x.fill();
        x.fillStyle='rgba(255,205,120,.9)';x.beginPath();x.arc(mx-3,my-3,2.2,0,7);x.fill()}
    }else if(h<.50){x.strokeStyle='rgba(120,92,160,.85)';x.lineWidth=3;x.lineCap='round';
      for(let k=-3;k<=3;k++){const sway=Math.sin(T*2+px*.02+k)*6;
        x.beginPath();x.moveTo(px+k*7,py);
        x.quadraticCurveTo(px+k*10+sway,py-24,px+k*14+sway*1.5,py-42+Math.abs(k)*4);x.stroke()}
      x.fillStyle='rgba(255,225,160,.95)';
      for(let k=0;k<3;k++){x.beginPath();x.arc(px-14+k*14,py-38,3,0,7);x.fill()}
    }else if(h<.68){x.fillStyle='rgba(90,70,120,.5)';x.beginPath();
      x.ellipse(px,py,54,20,h*3,0,7);x.fill();
      for(let k=0;k<6;k++){x.fillStyle=k%2?'#57466b':'#8d6fc0';x.beginPath();
        x.ellipse(px-30+k*12,py+((k*17)%15)-7,9,5,k,0,7);x.fill()}
      x.strokeStyle='rgba(255,205,120,.55)';x.lineWidth=3;x.lineCap='round';x.beginPath();
      x.moveTo(px-40,py+10);x.quadraticCurveTo(px,py-16,px+42,py+8);x.stroke()
    }else if(h<.85){for(let k=0;k<4;k++){const mx=px-22+k*15,my=py+((k*11)%9);
        x.fillStyle='rgba(201,168,106,.92)';x.beginPath();
        x.moveTo(mx-7,my+8);x.lineTo(mx,my-26-k*4);x.lineTo(mx+7,my+8);x.closePath();x.fill();
        x.fillStyle='rgba(255,240,210,.95)';x.beginPath();x.arc(mx,my-17-k*4,2.5,0,7);x.fill()}
    }else{x.strokeStyle='rgba(230,205,255,.5)';x.lineWidth=3;
      for(let k=0;k<3;k++){x.beginPath();x.ellipse(px,py+k*10,52-k*11,12-k*2,0,0,7);x.stroke()}}
   }
  for(let k=0;k<((typeof perfScale!=='undefined'&&perfScale<.62)?6:14);k++){ /* star motes, view only */
    const px=vx+((hash(k,1231)*cam.viewW+T*(42+k%5*9))%(cam.viewW+160))-80;
    const py=vy+((hash(k,1241)*cam.viewH+Math.sin(T*2.2+k)*24)%(cam.viewH+60))-30;
    x.fillStyle=k%3?'rgba(230,205,255,.58)':'rgba(255,225,160,.92)';
    x.beginPath();x.arc(px,py,k%3?2.2:3,0,7);x.fill();}
}
const TREES1231=[[220,320,.95],[360,240,.7],[620,240,.85],[820,240,.65],
 [1240,240,.65],[1420,240,.85],[1690,180,.7],[1880,320,.9],[240,620,.8],
 [620,620,.7],[1420,620,.7],[1880,700,.8],[260,980,.65],[1790,980,.65],
 [240,1180,.75],[1808,1180,.75],[220,1420,.75],[1830,1420,.75],
 [220,1840,.85],[360,1840,.7],[620,1840,.8],[820,1840,.7],
 [1240,1840,.7],[1420,1840,.75],[1740,1840,.85],[1880,1760,.7]];
const ROCKS1231=[[300,980,.6],[1740,980,.6],[300,1500,.6],[1740,1500,.6],
 [900,1840,.55],[1160,1840,.55],[760,360,.55],[1290,360,.55],
 [420,980,.55],[1630,980,.6],[640,1760,.5],[1410,1760,.5],
 [220,1760,.6],[1830,1760,.6]];
const LANTERNS1231=[[900,1700],[1150,1700],[900,1420],[1150,1420],
 [880,1180],[1170,1180],[880,820],[1170,820],[360,700],[1690,700],
 [460,620],[1600,620]];
const CRYSTALS1231=[[760,1120,.85],[1290,1120,.85],[520,1400,.95],
 [1528,1400,.9],[300,600,.85],[1750,660,.85],[300,1240,.7],[1750,1240,.7]];
const CRATE1231=[[840,1740],[1210,1740],[700,1520],[1500,1560]];
const VENTS1231=[[520,1480],[1520,1480],[600,1080],[1448,1080]];

const ROCK105=[[340,1540,1.05],[1700,1540,1],[360,440,.9],[1690,440,.9]];
const CRY105=[[760,1120,.85],[1290,1120,.85]];
AREAS.z10_5={solids(px,py){
  if(px<110||px>1938||py<110||py>1917)return true;
  if(dist(px,py,1024,1780)<62)return true;
  for(const w of WALL105)if(px>w[0]&&px<w[2]&&py>w[1]&&py<w[3])return true;
  for(const p of PIL105)if(dist(px,py,p[0],p[1])<48*p[2])return true;
  if(dist(px,py,1024,500)<74)return true; /* throne */
  if(dist(px,py,1340,560)<72)return true; /* visible final boss */
  for(const t of TREES1231)if(dist(px,py,t[0],t[1])<42*t[2])return true;
  for(const r of ROCKS1231)if(dist(px,py,r[0],r[1])<54*r[2])return true;
  for(const c of CRYSTALS1231)if(dist(px,py,c[0],c[1])<47*c[2])return true;
  for(const l of LANTERNS1231)if(dist(px,py,l[0],l[1])<20)return true;
  for(const c of CRATE1231)if(dist(px,py,c[0],c[1])<58)return true;
  for(const v of VENTS1231)if(dist(px,py,v[0],v[1])<50)return true;
  if(((px-430)/228)**2+((py-1640)/68)**2<1)return true; /* camp */
  if(((px-1620)/238)**2+((py-1640)/72)**2<1)return true; /* ruins */
  if(((px-430)/188)**2+((py-442)/62)**2<1)return true; /* shrine */
  if(px>1604&&px<1836&&py>240&&py<604)return true; /* watch hut */
  return false},
 draw(cam,ents){groundGen(cam,'#34253e','rgba(92,66,128,.5)','rgba(64,48,86,.58)',null);
  richSkyRiftHeartDetail1231(cam);starAsh(cam,105);
  WALL105.forEach(w=>ents.push(riftWall(w)));
  PIL105.forEach((p,k)=>ents.push(riftPillar(p[0],p[1],p[2],k*1.9)));
  ents.push(kayronArena(),kayronBossGuardian1231(),
    signPost(900,1460,'قلب شکاف آسمان — میدان کایرون ↑'),
    signPost(1240,1080,'حلقهٔ شکاف ↑'),
    signPost(760,1760,'اردوگاه قلب شکاف ←'),
    signPost(1240,1760,'ویرانهٔ نگهبانان تاج خاکستر →'),
    signPost(360,620,'زیارتگاه قلب شکاف آسمان ↑'),
    signPost(1690,700,'کلبهٔ دیده‌بانی کایرون ↑'));
  TREES1231.forEach((t,k)=>ents.push(skyPine1227(t[0],t[1],t[2],k*1.37+1231)));
  ROCKS1231.forEach((r,k)=>ents.push(skyShardRock(r[0],r[1],r[2],k+1241)));
  CRYSTALS1231.forEach((c,k)=>ents.push(crownCrystal(c[0],c[1],c[2],k*2.5+105)));
  LANTERNS1231.forEach((l,k)=>ents.push(riftLamp1227(l[0],l[1],k*1.7+231)));
  CRATE1231.forEach((c,k)=>ents.push(crateBarrel(c[0],c[1],k)));
  VENTS1231.forEach((v,k)=>ents.push(riftVent(v[0],v[1],k*1.9+2.4)));
  ents.push(skyCamp1227('⛺ اردوگاه قلب شکاف'),
    skyRuins1227('🏛 ویرانهٔ نگهبانان تاج خاکستر'),
    skyShrine1227('✦ زیارتگاه قلب شکاف آسمان'),
    skyWatch1227('🛖 کلبهٔ دیده‌بانی کایرون'));
 }};


window.__dangerSeparate1161={areas:AREAS,logCorridor:52,ravine:[946,1154]};
const prevDraw=drawRegionScene,prevSolid=solidAt;
/* v1221 urgent all-regions root fix: rich main design first frame.
   Static direct layer (ground, rich detail, bands, branch paths)
   renders once per area at full rich density into a 2048 canvas;
   separate entities are collected once and drawn live each frame
   with depth, animation and labels. Frame cost = one blit plus
   entities, so FPS is safe and ground is never simple/coarse on
   phone. LRU keeps current+next area only. */
const areaCache1221=new Map();let areaBuilds1221=0,lastWarm1221='';
function buildArea1221(key,a){
  if(typeof document==='undefined'||!document.createElement)return null;
  let canvas;try{canvas=document.createElement('canvas')}catch(e){return null}
  if(!canvas||!canvas.getContext)return null;
  canvas.width=2048;canvas.height=2048;
  const ctx1221=canvas.getContext('2d');if(!ctx1221)return null;
  const mainX1221=x,savedPerf1221=(typeof perfScale!=='undefined')?perfScale:null;
  let entry1221=null;
  try{x=ctx1221;if(savedPerf1221!==null)perfScale=1; /* rich density once */
    const ents1221=[];
    a.draw({x:1024,y:1024,viewW:2048,viewH:2048},ents1221);
    entry1221={canvas:canvas,ents:ents1221};areaBuilds1221++;
  }catch(e){entry1221=null}
  x=mainX1221;if(savedPerf1221!==null)perfScale=savedPerf1221;
  return entry1221;
}
function areaLayer1221(key,a){
  let entry1221=areaCache1221.get(key);
  if(entry1221){areaCache1221.delete(key);areaCache1221.set(key,entry1221);
    return entry1221}
  entry1221=buildArea1221(key,a);
  if(entry1221){areaCache1221.set(key,entry1221);
    while(areaCache1221.size>2)
      areaCache1221.delete(areaCache1221.keys().next().value)}
  return entry1221;
}
function blitArea1221(canvas,cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  const ix0=Math.max(0,vx),iy0=Math.max(0,vy);
  const ix1=Math.min(2048,vx+cam.viewW),iy1=Math.min(2048,vy+cam.viewH);
  if(ix1<=ix0||iy1<=iy0)return;
  x.imageSmoothingEnabled=true;
  x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.62)?'medium':'high';
  x.drawImage(canvas,ix0,iy0,ix1-ix0,iy1-iy0,ix0,iy0,ix1-ix0,iy1-iy0);
  if(vx<0)x.drawImage(canvas,0,iy0,2,iy1-iy0,vx,iy0,-vx,iy1-iy0);
  if(vx+cam.viewW>2048)x.drawImage(canvas,2046,iy0,2,iy1-iy0,2048,iy0,vx+cam.viewW-2048,iy1-iy0);
  if(vy<0)x.drawImage(canvas,ix0,0,ix1-ix0,2,ix0,vy,ix1-ix0,-vy);
  if(vy+cam.viewH>2048)x.drawImage(canvas,ix0,2046,ix1-ix0,2,ix0,2048,ix1-ix0,vy+cam.viewH-2048);
}
window.__dangerCache1221=function(){return{builds:areaBuilds1221,
  keys:Array.from(areaCache1221.keys())}};
drawRegionScene=function(cam){
  const a=AREAS[scene];
  if(!a){prevDraw(cam);return}
  const i=sceneInfo(),R=REGIONS[i.r-1];
  if(window.__warmMonsterPainted306)window.__warmMonsterPainted306(i.r,i.zi);
  if(typeof regionPlateFor==='function')regionPlateFor(scene,'high');
  const warmKey1221=i.r+'-'+i.zi;
  if(lastWarm1221!==warmKey1221){lastWarm1221=warmKey1221;
    const nr1221=i.zi<5?i.r:i.r+1,nz1221=i.zi<5?i.zi+1:1;
    if(nr1221<=10&&window.__warmMonsterPainted306)
      window.__warmMonsterPainted306(nr1221,nz1221);
    if(nr1221<=10&&typeof regionPlateFor==='function')
      regionPlateFor('z'+nr1221+'_'+nz1221,'high'); /* next main plate decode early */
  }
  /* v1222 main design persistence: painted plate + depth pieces +
     full living bodies (prevDraw chain) is the danger design,
     every frame, never switches to simple separate layer. */
  prevDraw(cam);
  for(const g of[{x:300,y:1180,t:'⛺ اردوگاه '+R.zones[i.zi-1]},
                 {x:1720,y:1240,t:'🏛 ویرانهٔ '+R.zones[i.zi-1]},
                 {x:450,y:560,t:'✦ زیارتگاه '+R.zones[i.zi-1]},
                 {x:1600,y:560,t:'🛖 دیده‌بانی '+R.zones[i.zi-1]}])
    if(dist(hero.x,hero.y,g.x,g.y)<980)label(g.x,g.y-160,g.t,'#ffe9a8',20,true);
  if(window.__dangerDebug1221)
    window.__dangerDrawn1221=spawnLiving(i.r,i.zi)
      .filter(e=>!e.deadUntil).map(e=>[e.x,e.y]);
};
solidAt=function(px,py){
  const a=AREAS[scene];
  if(!a)return prevSolid(px,py);
  if(px<64||px>1984||py<240||py>1980)return true; /* v1241 item10: danger map bounds solid, hero cannot walk off plate edge into void (gate y410, entrance y~1760 stay open) */
  if(dist(px,py,BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1])<54)
    return true; /* v1180 hero never stands on mini-boss gate roof */
  if(window.__plateSolid1243&&window.__plateSolid1243(px,py,scene))
    return true; /* v1243 painted tree/root/tent/fire footprint */
  if(Math.abs(px-1024)<70&&py>360&&py<1740)return false;
  /* v1222 painted main path/bridge centre corridor open every
     area; separate traversal solids beside it stay closed, and
     MOB_POINTS invisible walls deleted (click/joystick no-move) */
  if(a.solids(px,py)||a.solids(px-17,py)||a.solids(px+17,py)||a.solids(px,py+10))return true; /* v1189 hero footprint: never stands on wall/lamp edge */
  return false;
};
/* v1221 saved-in-zone entry: warm monster atlas current+next and
   prebuild the rich static layer at script load, so the first
   frame is complete, never simple skeleton or name-only. */
try{const m1221=(typeof S!=='undefined'&&S&&
    /^z([1-9]|10)_([1-5])$/.exec(S.pscene||''));
  if(m1221){const r1221=+m1221[1],z1221=+m1221[2];
    if(window.__warmMonsterPainted306){
      window.__warmMonsterPainted306(r1221,z1221);
      const nrB1221=z1221<5?r1221:r1221+1,nzB1221=z1221<5?z1221+1:1;
      if(nrB1221<=10)window.__warmMonsterPainted306(nrB1221,nzB1221)}
    /* v1227 live v1226 FPS1-16: unused 2048 static-layer prebuild deleted (painted main design is drawn, layer was never blitted) */}
}catch(e){}
})();

/* ===== v1233 secret orbiting sky island (item 4) =====
   Approved design language (spell circle, ascent through clouds,
   stone-infrastructure sky island) applied as separate framed
   entities, never a pasted picture and never a conversion of
   outside region 9: all 10 outside identity regions, plots and
   bridges stay. The island orbits the whole world map on one
   deterministic shared time cycle: 90-minute orbit, visible and
   reachable for a 15-minute appearance window, appearing at the
   next side (north/east/south/west) each cycle. Four physical
   stone spell circles stand at the outside-city perimeter; only
   the appearing side's circle wakes. Attuning 3 circles at
   level 10+ earns the teleport spell; level 40+ with a visit
   earns flight from any circle during the window. No travel
   button, no extra HUD button: existing interact + panels only.
   Window ending on the island never strands the hero: staying is
   allowed and the return circle always works. */
(function(){
'use strict';
const EPOCH1233=Date.UTC(2026,11,25,0,0,0);
const ORBIT1233=90*60000,WINDOW1233=15*60000;
const SIDES1233=['شمال','شرق','جنوب','غرب'];
const CIRCLES1233=[[10240,640],[19860,4054],[10240,7420],[620,4054]];
function orbit1233(now){
  const t=(now===undefined?Date.now():now)-EPOCH1233;
  const cycle=Math.floor(t/ORBIT1233);
  const phase=t-cycle*ORBIT1233;
  const side=((cycle%4)+4)%4;
  const active=phase<WINDOW1233;
  return{cycle,phase,side,active,
    angle:cycle*90+phase/ORBIT1233*360,
    remain:active?WINDOW1233-phase:ORBIT1233-phase,
    nextSide:active?side:((side+1)%4)};
}
function fmt1233(ms){const m=Math.max(0,Math.ceil(ms/60000));
  return fa(Math.floor(m/60))+' ساعت و '+fa(m%60)+' دقیقه'}
function st1233(){
  if(!S.sky1233||typeof S.sky1233!=='object')
    S.sky1233={stones:[],teleport:0,flight:0,visits:0,
      lanterns:[],rewardCycle:-1,chestCycle:-1,returnSide:0,
      scrolls:0,scrollCycle:-1};
  const q=S.sky1233;
  if(!Array.isArray(q.stones))q.stones=[];
  if(!Array.isArray(q.lanterns))q.lanterns=[];
  q.scrolls=Math.max(0,Math.min(99,Math.floor(q.scrolls)||0));
  if(!isFinite(q.scrollCycle))q.scrollCycle=-1;
  return q;
}
function learnCheck1233(){
  const q=st1233();
  if(!q.teleport&&q.stones.length>=3&&S.lv>=10){
    q.teleport=1;save();
    toast('✨ طلسم تلپورت جزیرهٔ آسمانی را یاد گرفتی! هنگام پیداشدن جزیره، در حلقهٔ بیدار بایست.');
    beep(990);return true}
  return false;
}
window.__skyHint1233=function(){
  const o=orbit1233(),q=st1233();
  return IT+'☁️ زمزمهٔ نگهبان: «گاهی سایه‌ای روی ابرها دور تا دور نقشه می‌چرخد… '+
    (o.active?('همین حالا جزیرهٔ آسمانی سمت <b>'+SIDES1233[o.side]+
      '</b> پیداست و تا '+fmt1233(o.remain)+' می‌ماند.')
    :('جزیرهٔ آسمانی دفعهٔ بعد سمت <b>'+SIDES1233[o.nextSide]+
      '</b>، حدود '+fmt1233(o.remain)+' دیگر، پیدا می‌شود.'))+
    ' حلقه‌های سنگی خاموش در چهار سمت بیرون شهر را پیدا کن؛ '+
    'هم‌نوا شدن با سه حلقه و سطح ۱۰ طلسم تلپورت می‌آموزد. '+
    'هم‌نوایی تو: <b>'+fa(q.stones.length)+' از ۳</b>'+
    (q.teleport?' — طلسم تلپورت را داری.':'')+
    (q.flight?' — پرواز را هم داری.':'')+'»</div>';
};
/* ---- ascent / descent through clouds ---- */
let ascent1233=null;
function startAscent1233(mode,side){
  if(ascent1233)return;
  closePanel();
  ascent1233={t0:performance.now(),mode,side,done:false};
  beep(mode==='up'?880:660);
}
function ascentDraw1233(cam){
  if(!ascent1233)return;
  const p=Math.min(1,(performance.now()-ascent1233.t0)/2400);
  if(p>=.5&&!ascent1233.done){
    ascent1233.done=true;
    const q=st1233();
    if(ascent1233.mode==='up'){
      q.returnSide=ascent1233.side;q.visits++;save();
      travelTo('sky',1024,1560,'n');
      toast('☁️ از میان ابرها گذشتی و روی جزیرهٔ آسمانی فرود آمدی.');
    }else{
      const c=CIRCLES1233[q.returnSide]||CIRCLES1233[0];
      travelTo('outside',c[0],c[1]+150,'s');
      toast('☁️ از جزیره پایین آمدی و کنار حلقهٔ سنگی فرود آمدی.');
    }
  }
  if(p>=1){ascent1233=null;return}
  const a=Math.sin(p*Math.PI);
  x.save();
  x.fillStyle='rgba(235,242,255,'+(a*.92)+')';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  for(let i=0;i<14;i++){
    const cx=cam.x-cam.viewW/2+((i*197)%Math.max(1,cam.viewW));
    const cy=cam.y+cam.viewH/2-((p*1.4+(i%5)*.22)%1.4)*cam.viewH;
    x.fillStyle='rgba(255,255,255,'+(a*.85)+')';
    x.beginPath();x.ellipse(cx,cy,150+(i%4)*60,42+(i%3)*16,0,0,7);x.fill();
  }
  x.fillStyle='rgba(90,70,160,'+a+')';
  x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillText(ascent1233.mode==='up'?'✨ صعود از میان ابرها…':'☁️ فرود از میان ابرها…',
    cam.x,cam.y);
  x.restore();
}
/* ---- circle panel / access gating ---- */

/* ===== v1237 sky teleport scroll (Eron): a bag item. Earnable:
   first attune of each stone circle grants one, and during an
   appearance the awake circle's keeper route grants one per
   cycle. Grantable to a test account via grantSkyScroll1237
   (mail/admin route) without touching any other hero. Using it
   from the bag during an appearance ascends from anywhere and
   consumes exactly one; outside the window nothing is consumed. */
window.grantSkyScroll1237=function(n){
  const q=st1233();
  q.scrolls=Math.min(99,q.scrolls+Math.max(1,Math.floor(n)||1));
  save();beep(990);
  toast('📜 هاگ‌درنده به کیفت رسید ('+fa(q.scrolls)+' عدد). '+
    'هنگام پیداشدن جزیره از کیف استفاده‌اش کن؛ هر بار یکی مصرف می‌شود.');
  return q.scrolls};
window.claimSkyScroll1237=function(side){
  const o=orbit1233(),q=st1233();
  if(!o.active||o.side!==side)
    return toast('جزیره حالا سمت این حلقه پیدا نیست؛ طومار داده نمی‌شود.');
  if(q.scrollCycle===o.cycle)
    return toast('طومار این پیداشدن را گرفته‌ای؛ پیداشدن بعدی دوباره می‌گیری.');
  q.scrollCycle=o.cycle;save();
  grantSkyScroll1237(1);skyCirclePanel1233(side)};
window.useSkyScroll1237=function(){
  const o=orbit1233(),q=st1233();
  if(typeof scene!=='undefined'&&scene==='sky')
    return toast('همین حالا روی جزیرهٔ آسمانی هستی؛ طومار مصرف نشد.');
  if(q.scrolls<1)return toast('هاگ‌درنده نداری.');
  if(!o.active)return toast('جزیرهٔ آسمانی حالا پیدا نیست؛ طومار مصرف نشد. '+
    'دفعهٔ بعد سمت '+SIDES1233[o.nextSide]+'، حدود '+
    fmt1233(o.remain)+' دیگر، پیدا می‌شود.');
  q.scrolls--;save();
  toast('📜 طومار سوخت و راه آسمان باز شد ('+fa(q.scrolls)+' طومار ماند).');
  startAscent1233('up',o.side)};
window.skyAttune1233=function(side){
  const q=st1233();
  if(!q.stones.includes(side)){q.stones.push(side);
    q.scrolls=Math.min(99,q.scrolls+1);save();beep(880);
    toast('✦ حلقهٔ '+SIDES1233[side]+' با تو هم‌نوا شد ('+
      fa(q.stones.length)+' از ۳) و یک 📜 هاگ‌درنده گرفتی.')}
  learnCheck1233();skyCirclePanel1233(side);
};
window.skyAscend1233=function(side,byFlight){
  const o=orbit1233(),q=st1233();
  if(!o.active)return toast('جزیرهٔ آسمانی حالا پیدا نیست؛ حلقه خاموش است.');
  if(byFlight){if(!q.flight)return toast('هنوز پرواز را یاد نگرفته‌ای.')}
  else{
    if(o.side!==side)return toast('جزیره این بار سمت '+SIDES1233[o.side]+' است؛ این حلقه خاموش است.');
    if(!q.teleport)return toast('طلسم تلپورت را نداری؛ با سه حلقه هم‌نوا شو و سطح ۱۰ برس.');
  }
  startAscent1233('up',o.side);
};
function skyCirclePanel1233(side){
  const o=orbit1233(),q=st1233();learnCheck1233();
  const awake=o.active&&o.side===side;
  let h='<h2>✦ حلقهٔ سنگی '+SIDES1233[side]+'</h2>'+
    '<div class="sub">حلقه‌ای از سنگ‌های کهنه و نشانه‌های ستاره‌ای در لبهٔ نقشه. '+
    'جزیرهٔ آسمانی دور تا دور نقشه می‌چرخد و هر دور، مدتی در یک سمت پیدا می‌شود.</div>'+
    IT+(o.active?('☁️ جزیره همین حالا سمت <b>'+SIDES1233[o.side]+
      '</b> پیداست و تا '+fmt1233(o.remain)+' می‌ماند.')
      :('☁️ جزیره حالا پیدا نیست؛ دفعهٔ بعد سمت <b>'+SIDES1233[o.nextSide]+
      '</b>، حدود '+fmt1233(o.remain)+' دیگر، پیدا می‌شود.'))+
    '<br>هم‌نوایی حلقه‌ها: <b>'+fa(q.stones.length)+' از ۳</b>'+
    (q.teleport?'<br>✨ طلسم تلپورت را داری.':
      '<br>برای طلسم تلپورت: سه حلقهٔ متفاوت + سطح ۱۰ (سطح تو '+fa(S.lv)+').')+
    (q.flight?'<br>🪽 پرواز را داری؛ هنگام پیداشدن جزیره از هر حلقه‌ای می‌توانی پرواز کنی.':
      '<br>🪽 پرواز: سطح ۴۰ + یک بار رسیدن به جزیره، نزد نگهبان جزیره.')+
    '<br>📜 هاگ‌درنده در کیف: <b>'+fa(q.scrolls)+
    '</b> — هنگام پیداشدن جزیره از کیف، از هرجا، صعود می‌کند و هر بار یکی مصرف می‌شود.</div>';
  if(!q.stones.includes(side))
    h+=BTN+'skyAttune1233('+side+')">✦ هم‌نوا شدن با این حلقه</button>';
  if(awake&&q.scrollCycle!==o.cycle)
    h+=BTN+'claimSkyScroll1237('+side+')">📜 گرفتن هاگ‌درنده این پیداشدن</button>';
  if(awake&&q.teleport)
    h+=BTN+'skyAscend1233('+side+',0)">✨ ایستادن در حلقه و صعود به جزیره</button>';
  if(o.active&&q.flight)
    h+=BTN+'skyAscend1233('+side+',1)">🪽 پرواز به جزیرهٔ آسمانی</button>';
  h+=BTN+'closePanel()">بستن</button>';
  openPanel(h,'skyCircle');
}
/* ---- island entities: separate framed pieces ---- */
const ENT1233=[
 {k:'tower',x:560,y:620,r:86,t:'برج ستاره‌خوانی'},
 {k:'tower',x:1490,y:620,r:86,t:'برج نگهبانی ابر'},
 {k:'shrine',x:1024,y:520,r:96,t:'زیارتگاه باد'},
 {k:'house',x:640,y:1080,r:92,t:'خانهٔ نگهبان جزیره'},
 {k:'house',x:1420,y:1080,r:92,t:'انبار ابر و ستاره'},
 {k:'obelisk',x:820,y:860,r:34},{k:'obelisk',x:1230,y:860,r:34},
 {k:'obelisk',x:820,y:1240,r:34},{k:'obelisk',x:1230,y:1240,r:34},
 {k:'crystal',x:420,y:900,r:30},{k:'crystal',x:1640,y:900,r:30},
 {k:'crystal',x:1024,y:380,r:30},
 {k:'chest',x:1620,y:1280,r:40,t:'صندوق ستارهٔ مخفی'},
 {k:'barrel',x:760,y:1160,r:30},{k:'barrel',x:1300,y:1160,r:30},
 {k:'sign',x:1024,y:1420,r:26,t:'تابلو'},
];
const PINES1233=[[380,640],[470,780],[330,1040],[520,1320],[700,420],
 [1360,420],[1560,780],[1700,1040],[1540,1340],[900,300],[1160,300],
 [260,860],[1800,860],[1024,1660]];
const LANTERNS1233=[[700,980],[1348,980],[1024,1180]];
const KEEPER1233={x:1024,y:940};
const RETURN1233={x:1024,y:1560};
function skySolid1233(px,py){
  const dx=(px-1024)/880,dy=(py-1013)/800;
  if(dx*dx+dy*dy>1)return true; /* visible island edge, no invisible wall */
  for(const e of ENT1233)if(dist(px,py,e.x,e.y)<e.r)return true;
  for(const p of PINES1233)if(dist(px,py,p[0],p[1])<26)return true;
  if(dist(px,py,KEEPER1233.x,KEEPER1233.y)<34)return true;
  return false;
}
const SPECK1233=[];
for(let i=0;i<260;i++){const a=i*2.39996,rr2=Math.sqrt((i+.5)/260);
  SPECK1233.push([1024+Math.cos(a)*rr2*830,1013+Math.sin(a)*rr2*750,i%4])}
const CLOUDS1233=[];
for(let i=0;i<26;i++)CLOUDS1233.push([(i*389)%2300-120,(i*271)%2200-80,
  120+(i%5)*46,i%3]);
function drawEnt1233(e){
  const bob=Math.sin(T*1.3+e.x*.01)*2;
  shadow(e.x,e.y+6,e.r*.95);
  if(e.k==='tower'){
    x.fillStyle='#8d94a6';rr(e.x-52,e.y-210,104,214,10);x.fill();
    x.fillStyle='#6d7488';rr(e.x-52,e.y-210,30,214,10);x.fill();
    x.fillStyle='#4a3a6b';x.beginPath();
    x.moveTo(e.x-72,e.y-206);x.lineTo(e.x,e.y-300);
    x.lineTo(e.x+72,e.y-206);x.closePath();x.fill();
    x.fillStyle='#ffe9a8';rr(e.x-14,e.y-168,28,44,12);x.fill();
    x.fillStyle='#3a2c50';rr(e.x-20,e.y-64,40,68,16);x.fill();
    x.fillStyle='#c9b8ff';x.beginPath();
    x.arc(e.x,e.y-308+bob,9,0,7);x.fill();
  }else if(e.k==='shrine'){
    x.fillStyle='#a8aec0';rr(e.x-96,e.y-26,192,34,8);x.fill();
    for(const s of[-78,78]){x.fillStyle='#8d94a6';
      rr(e.x+s-14,e.y-170,28,150,8);x.fill();
      x.fillStyle='#c9b8ff';x.beginPath();
      x.arc(e.x+s,e.y-182+bob,11,0,7);x.fill()}
    x.fillStyle='#4a3a6b';x.beginPath();
    x.moveTo(e.x-116,e.y-164);x.lineTo(e.x,e.y-238);
    x.lineTo(e.x+116,e.y-164);x.closePath();x.fill();
    x.fillStyle='#7de8ff';x.beginPath();
    x.ellipse(e.x,e.y-84+bob,26,40,0,0,7);x.fill();
    x.fillStyle='#e8fbff';x.beginPath();
    x.ellipse(e.x-7,e.y-96+bob,9,16,0,0,7);x.fill();
  }else if(e.k==='house'){
    x.fillStyle='#b8a888';rr(e.x-84,e.y-110,168,116,8);x.fill();
    x.fillStyle='#9a8a6c';rr(e.x-84,e.y-110,44,116,8);x.fill();
    x.fillStyle='#5b4a7a';x.beginPath();
    x.moveTo(e.x-102,e.y-104);x.lineTo(e.x,e.y-196);
    x.lineTo(e.x+102,e.y-104);x.closePath();x.fill();
    x.fillStyle='#3a2c50';rr(e.x-22,e.y-66,44,72,18);x.fill();
    x.fillStyle='#ffe9a8';rr(e.x-64,e.y-84,30,34,6);x.fill();
    rr(e.x+34,e.y-84,30,34,6);x.fill();
  }else if(e.k==='obelisk'){
    x.fillStyle='#7d8499';x.beginPath();
    x.moveTo(e.x-24,e.y);x.lineTo(e.x-13,e.y-150);
    x.lineTo(e.x,e.y-186);x.lineTo(e.x+13,e.y-150);
    x.lineTo(e.x+24,e.y);x.closePath();x.fill();
    x.fillStyle='#c9b8ff';x.font='900 26px Vazirmatn,Tahoma';
    x.textAlign='center';x.fillText('✦',e.x,e.y-96+bob);
  }else if(e.k==='crystal'){
    x.fillStyle='#7de8ff';x.beginPath();
    x.moveTo(e.x-26,e.y);x.lineTo(e.x-8,e.y-84+bob);
    x.lineTo(e.x+10,e.y-40);x.lineTo(e.x+26,e.y);x.closePath();x.fill();
    x.fillStyle='#e8fbff';x.beginPath();
    x.moveTo(e.x-8,e.y-84+bob);x.lineTo(e.x+2,e.y-30);
    x.lineTo(e.x-14,e.y-24);x.closePath();x.fill();
  }else if(e.k==='chest'){
    x.fillStyle='#7a5230';rr(e.x-46,e.y-44,92,50,8);x.fill();
    x.fillStyle='#96683c';rr(e.x-46,e.y-62,92,30,12);x.fill();
    x.fillStyle='#ffd75e';rr(e.x-9,e.y-40,18,24,4);x.fill();
  }else if(e.k==='barrel'){
    x.fillStyle='#8a6238';x.beginPath();
    x.ellipse(e.x,e.y-26,28,34,0,0,7);x.fill();
    x.strokeStyle='#5e4022';x.lineWidth=5;
    x.beginPath();x.ellipse(e.x,e.y-26,28,34,0,0,7);x.stroke();
  }else if(e.k==='sign'){
    x.fillStyle='#6b4a2a';rr(e.x-6,e.y-72,12,76,4);x.fill();
    x.fillStyle='#a87c4c';rr(e.x-62,e.y-118,124,52,8);x.fill();
    x.fillStyle='#fff3d0';x.font='900 24px Vazirmatn,Tahoma';
    x.textAlign='center';x.fillText('جزیرهٔ آسمانی',e.x,e.y-84);
  }
  if(e.t&&dist(hero.x,hero.y,e.x,e.y)<620)
    label(e.x,e.y-(e.k==='tower'?330:e.k==='shrine'?262:210),e.t,'#e6dcff',20,true);
}
let warnedCycle1233=-1;
window.drawSky1233=function(cam){
  if(window.__skyInterior1233&&window.__skyInterior1233(cam))return;
  const o=orbit1233();
  if(!o.active&&warnedCycle1233!==o.cycle){warnedCycle1233=o.cycle;
    toast('☁️ جزیره از دید زمین دور شد؛ تو روی جزیره می‌مانی و حلقهٔ برگشت همیشه کار می‌کند.')}
  const pal1233=window.__skyPal1233?window.__skyPal1233():
    ['#2c3a6e','#5a6fb0','#a8c4e8','#6fae5a','#7fbc66'];
  const g=x.createLinearGradient(0,cam.y-cam.viewH/2,0,cam.y+cam.viewH/2);
  g.addColorStop(0,pal1233[0]);g.addColorStop(.55,pal1233[1]);
  g.addColorStop(1,pal1233[2]);
  x.fillStyle=g;
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  x.fillStyle='#ffffffcc';
  for(let i=0;i<40;i++){const sx=(i*613)%2048,sy=(i*389)%900;
    if(Math.sin(T*2+i)>0)x.fillRect(sx,sy,4,4)}
  for(const c of CLOUDS1233){
    const cx=((c[0]+T*(6+c[3]*3))%2400)-160;
    x.fillStyle='rgba(240,246,255,.75)';
    x.beginPath();x.ellipse(cx,c[1],c[2],c[2]*.30,0,0,7);x.fill();
    x.beginPath();x.ellipse(cx+c[2]*.4,c[1]-14,c[2]*.6,c[2]*.22,0,0,7);x.fill();
  }
  /* island rock underside + grass top: one island body, entities separate */
  x.fillStyle='#5e5468';x.beginPath();
  x.moveTo(1024-880,1013);x.quadraticCurveTo(1024-420,1560,1024,1900);
  x.quadraticCurveTo(1024+420,1560,1024+880,1013);x.closePath();x.fill();
  x.fillStyle='#4a4256';x.beginPath();
  x.moveTo(1024,1013);x.quadraticCurveTo(1024+420,1560,1024,1900);
  x.quadraticCurveTo(1024+180,1500,1024,1013);x.closePath();x.fill();
  x.fillStyle=pal1233[3];x.beginPath();
  x.ellipse(1024,1013,880,800,0,0,7);x.fill();
  x.fillStyle=pal1233[4];x.beginPath();
  x.ellipse(1024,990,820,742,0,0,7);x.fill();
  for(const s of SPECK1233){
    x.fillStyle=['#8fca74','#5f9c4c','#c9b8ff55','#ffffff44'][s[2]];
    x.beginPath();x.ellipse(s[0],s[1],16,7,s[0]%3,0,7);x.fill();
  }
  x.strokeStyle='#c9b088';x.lineCap='round';
  x.lineWidth=64;x.beginPath();
  x.moveTo(1024,1560);x.quadraticCurveTo(1000,1200,1024,940);x.stroke();
  x.lineWidth=44;x.beginPath();
  x.moveTo(640,1080);x.quadraticCurveTo(1024,1020,1420,1080);x.stroke();
  x.beginPath();x.moveTo(1024,940);x.quadraticCurveTo(1024,720,1024,560);
  x.stroke();
  x.fillStyle='#a8aec0';x.beginPath();
  x.ellipse(1024,1013,300,240,0,0,7);x.fill();
  x.strokeStyle='#8d94a6';x.lineWidth=6;
  for(const r of[110,190,270]){x.beginPath();
    x.ellipse(1024,1013,r,r*.8,0,0,7);x.stroke()}
  /* return spell circle: real runes, always works */
  const q=st1233();
  x.save();x.translate(RETURN1233.x,RETURN1233.y);
  x.strokeStyle='#c9b8ff';x.lineWidth=7;
  x.beginPath();x.ellipse(0,0,120,64,0,0,7);x.stroke();
  x.strokeStyle='#7de8ff';x.lineWidth=4;
  x.beginPath();x.ellipse(0,0,88,46,0,0,7);x.stroke();
  x.fillStyle='#e6dcff';x.font='900 30px Vazirmatn,Tahoma';
  x.textAlign='center';
  for(let i=0;i<8;i++){const a=T*.5+i*Math.PI/4;
    x.fillText('✦',Math.cos(a)*104,Math.sin(a)*56+10)}
  x.restore();
  if(dist(hero.x,hero.y,RETURN1233.x,RETURN1233.y)<620)
    label(RETURN1233.x,RETURN1233.y-120,'✦ حلقهٔ برگشت','#c9b8ff',21,true);
  /* sky lanterns (keeper quest) */
  LANTERNS1233.forEach((L,i)=>{
    const lit=q.lanterns.includes(i);
    shadow(L[0],L[1]+4,30);
    x.fillStyle='#4a4256';rr(L[0]-6,L[1]-96,12,100,4);x.fill();
    x.fillStyle=lit?'#ffd75e':'#6d7488';
    rr(L[0]-24,L[1]-148,48,56,10);x.fill();
    if(lit){x.fillStyle='rgba(255,215,94,.28)';x.beginPath();
      x.arc(L[0],L[1]-120,58+Math.sin(T*3+i)*6,0,7);x.fill()}
  });
  /* depth: entities + pines + keeper sorted with hero */
  const drawables=[];
  for(const e of ENT1233)drawables.push({y:e.y,f:()=>drawEnt1233(e)});
  for(const p of PINES1233)drawables.push({y:p[1],f:()=>{
    shadow(p[0],p[1]+4,44);
    x.fillStyle='#5e4022';rr(p[0]-9,p[1]-56,18,60,6);x.fill();
    x.fillStyle='#2e6b4f';
    for(let j=0;j<3;j++){x.beginPath();
      x.moveTo(p[0]-64+j*14,p[1]-44-j*52);
      x.lineTo(p[0],p[1]-150-j*52);
      x.lineTo(p[0]+64-j*14,p[1]-44-j*52);x.closePath();x.fill()}
    x.fillStyle='#c9b8ff';x.beginPath();
    x.arc(p[0],p[1]-262+Math.sin(T*1.6+p[0]) *3,7,0,7);x.fill();
  }});
  drawables.push({y:KEEPER1233.y,f:()=>{
    const bob=Math.sin(T*2.2)*3;
    shadow(KEEPER1233.x,KEEPER1233.y+4,36);
    x.fillStyle='#4a3a6b';x.beginPath();
    x.moveTo(KEEPER1233.x-34,KEEPER1233.y);
    x.quadraticCurveTo(KEEPER1233.x,KEEPER1233.y-128+bob,
      KEEPER1233.x+34,KEEPER1233.y);x.closePath();x.fill();
    x.fillStyle='#f2c9a0';x.beginPath();
    x.arc(KEEPER1233.x,KEEPER1233.y-118+bob,24,0,7);x.fill();
    x.fillStyle='#2c2145';x.beginPath();
    x.arc(KEEPER1233.x,KEEPER1233.y-130+bob,26,Math.PI,0);x.fill();
    x.fillStyle='#c9b8ff';x.font='900 24px Vazirmatn,Tahoma';
    x.textAlign='center';
    x.fillText('✦',KEEPER1233.x,KEEPER1233.y-62+bob);
    label(KEEPER1233.x,KEEPER1233.y-176,'نگهبان جزیرهٔ آسمانی','#e6dcff',21,true);
  }});
  drawables.push({y:hero.y,f:()=>{drawHeroRing();drawHero(1)}});
  drawables.sort((a,b)=>a.y-b.y);
  for(const d of drawables)d.f();
  if(window.__skyArchDraw1233)window.__skyArchDraw1233(cam);
  ascentDraw1233(cam);
};
/* ---- island panels / quest / service ---- */
window.skyFlight1233=function(){
  const q=st1233();
  if(S.lv<40)return toast('پرواز از سطح ۴۰ باز می‌شود؛ سطح تو '+fa(S.lv)+' است.');
  if(q.visits<1)return toast('اول یک بار با طلسم به جزیره برس.');
  q.flight=1;save();beep(990);
  toast('🪽 پرواز را یاد گرفتی! هنگام پیداشدن جزیره از هر حلقهٔ سنگی پرواز کن.');
  skyKeeperPanel1233();
};
window.skyReturn1233=function(){startAscent1233('down',st1233().returnSide)};
function skyKeeperPanel1233(){
  const o=orbit1233(),q=st1233();
  let h='<h2>☁️ نگهبان جزیرهٔ آسمانی</h2>'+
    '<div class="sub">«جزیره‌ام دور تا دور نقشه می‌چرخد و هر دور، مدتی در یک سمت پیدا می‌شود. '+
    'تو '+(q.visits?fa(q.visits)+' بار':'')+' به اینجا رسیده‌ای.»</div>'+
    IT+(o.active?('جزیره حالا از زمین سمت <b>'+SIDES1233[o.side]+
      '</b> پیداست؛ '+fmt1233(o.remain)+' دیگر از دید دور می‌شود، ولی تو می‌توانی بمانی و هر وقت خواستی با حلقهٔ برگشت پایین بروی.')
      :'جزیره حالا از زمین پیدا نیست؛ نگران نباش، حلقهٔ برگشت همیشه کار می‌کند و چیزی از دست نمی‌رود.')+
    '<br>مأموریت جزیره: سه فانوس آسمانی دور میدان را روشن کن ('+
    fa(q.lanterns.length)+' از ۳)؛ پاداش هر دور یک بار.</div>';
  if(window.__skyKeeperExtra1233)h+=window.__skyKeeperExtra1233();
  if(!q.flight)
    h+=BTN+'skyFlight1233()">🪽 یادگیری پرواز (سطح ۴۰)</button>';
  else h+=IT+'🪽 پرواز را داری؛ هنگام پیداشدن جزیره از هر حلقه‌ای پرواز کن.</div>';
  h+=BTN+'skyReturn1233()">✦ برگشت با حلقهٔ برگشت</button>'+
     BTN+'closePanel()">بستن</button>';
  openPanel(h,'skyKeeper');
}
function skyChest1233(){
  const o=orbit1233(),q=st1233();
  if(q.chestCycle===o.cycle)
    return openPanel('<h2>صندوق ستارهٔ مخفی</h2><div class="sub">'+
      'این دور خالی است؛ دور بعدِ جزیره دوباره پر می‌شود.</div>'+
      BTN+'closePanel()">بستن</button>','skyChest');
  q.chestCycle=o.cycle;
  S.loot=S.loot||{};S.loot.shard=(S.loot.shard||0)+1;
  const coins=coinGot(120+S.lv*4);S.coins=Math.min(999999999,(S.coins||0)+coins); /* v1249 sky coins capped */save();hud();beep(990);
  openPanel('<h2>✨ صندوق ستارهٔ مخفی</h2><div class="sub">'+
    'یک خرده‌ستاره و '+fa(coins)+' سکه پیدا کردی. صندوق هر دورِ جزیره یک بار پر می‌شود.</div>'+
    BTN+'closePanel()">بستن</button>','skyChest');
}
function skyLantern1233(i){
  const o=orbit1233(),q=st1233();
  if(q.lanterns.includes(i))return toast('این فانوس آسمانی روشن است.');
  q.lanterns.push(i);beep(880);
  if(q.lanterns.length>=3&&q.rewardCycle!==o.cycle){
    q.rewardCycle=o.cycle;q.lanterns=[];
    const coins=coinGot(200+S.lv*6);S.coins=Math.min(999999999,(S.coins||0)+coins);gainXp(120);save();hud();
    toast('🏮 هر سه فانوس روشن شد! پاداش نگهبان: '+fa(coins)+' سکه و ۱۲۰ تجربه.');
  }else{save();toast('🏮 فانوس آسمانی روشن شد ('+fa(q.lanterns.length)+' از ۳).')}
}
/* ---- wrappers: near / interact / solid / outside draw / minimap ---- */
if(typeof findNear==='function'){
  const prevNear1233=findNear;
  findNear=function(){
    if(ascent1233)return null;
    if(scene==='sky'){
      const cand=[
        {type:'skyKeeper1233',x:KEEPER1233.x,y:KEEPER1233.y,label:'✋ صحبت با نگهبان جزیره'},
        {type:'skyReturn1233',x:RETURN1233.x,y:RETURN1233.y,label:'✦ حلقهٔ برگشت به زمین'},
        {type:'skyChest1233',x:1620,y:1280,label:'✨ صندوق ستارهٔ مخفی'},
        {type:'skySign1233',x:1024,y:1420,label:'📜 خواندن تابلو'},
      ];
      LANTERNS1233.forEach((L,i)=>cand.push(
        {type:'skyLantern1233',i,x:L[0],y:L[1],label:'🏮 روشن کردن فانوس آسمانی'}));
      let best=null,bd=1e9;
      for(const c of cand){const d=dist(hero.x,hero.y,c.x,c.y);
        if(d<bd){bd=d;best=c}}
      return bd<210?best:null;
    }
    if(scene==='outside'){
      for(let i=0;i<4;i++){
        if(dist(hero.x,hero.y,CIRCLES1233[i][0],CIRCLES1233[i][1])<210){
          const o=orbit1233();
          return{type:'skyCircle1233',side:i,x:CIRCLES1233[i][0],
            y:CIRCLES1233[i][1],
            label:(o.active&&o.side===i?'✨ حلقهٔ بیدار جزیرهٔ آسمانی'
              :'✦ حلقهٔ سنگی '+SIDES1233[i])};
        }
      }
    }
    return prevNear1233();
  };
}
if(typeof interact==='function'){
  const prevInteract1233=interact;
  interact=function(){
    if(ascent1233||panelOpen||entranceAnim||battle)return prevInteract1233();
    const n=findNear();
    if(n&&typeof n.type==='string'&&n.type.endsWith('1233')){
      hero.actionT=.45;beep(700);
      if(n.type==='skyCircle1233')return skyCirclePanel1233(n.side);
      if(n.type==='skyKeeper1233')return skyKeeperPanel1233();
      if(n.type==='skyReturn1233')return skyReturn1233();
      if(n.type==='skyChest1233')return skyChest1233();
      if(n.type==='skyLantern1233')return skyLantern1233(n.i);
      if(n.type==='skySign1233'){
        const o=orbit1233();
        return openPanel('<h2>📜 تابلو جزیرهٔ آسمانی</h2>'+
          '<div class="sub">این جزیره دور تا دور نقشه می‌چرخد و هر دور، '+
          'مدتی در یک سمت پیدا می‌شود. '+
          (o.active?('حالا سمت '+SIDES1233[o.side]+' پیداست و '+
            fmt1233(o.remain)+' می‌ماند.')
            :'حالا از زمین پیدا نیست؛ حلقهٔ برگشت همیشه کار می‌کند.')+
          ' سه فانوس را روشن کن، صندوق ستاره را پیدا کن و از نگهبان پرواز بیاموز.</div>'+
          BTN+'closePanel()">بستن</button>','skySign');
      }
    }
    return prevInteract1233();
  };
}
if(typeof solidAt==='function'){
  const prevSolid1233=solidAt;
  solidAt=function(px,py){
    if(scene==='sky')return skySolid1233(px,py);
    return prevSolid1233(px,py);
  };
}
if(typeof drawOutside==='function'){
  const prevDrawOut1233=drawOutside;
  drawOutside=function(cam){
    prevDrawOut1233(cam);
    if(scene!=='outside')return;
    const o=orbit1233();
    CIRCLES1233.forEach((c,i)=>{
      if(Math.abs(c[0]-cam.x)>cam.viewW/2+320||
         Math.abs(c[1]-cam.y)>cam.viewH/2+320)return;
      const awake=o.active&&o.side===i;
      shadow(c[0],c[1]+8,150);
      x.save();x.translate(c[0],c[1]);
      x.strokeStyle=awake?'#c9b8ff':'#8d94a6';x.lineWidth=awake?9:6;
      x.beginPath();x.ellipse(0,0,150,80,0,0,7);x.stroke();
      x.strokeStyle=awake?'#7de8ff':'#6d7488';x.lineWidth=4;
      x.beginPath();x.ellipse(0,0,108,56,0,0,7);x.stroke();
      for(let j=0;j<10;j++){const a=j*Math.PI/5;
        const sx=Math.cos(a)*150,sy=Math.sin(a)*80;
        x.fillStyle=awake?'#a8aec0':'#7d8499';
        rr(sx-16,sy-58,32,62,7);x.fill();
        if(awake){x.fillStyle='#e6dcff';
          x.font='900 26px Vazirmatn,Tahoma';x.textAlign='center';
          x.fillText('✦',sx,sy-66+Math.sin(T*2+j)*4)}}
      x.restore();
      label(c[0],c[1]-170,awake?'✨ حلقهٔ بیدار جزیرهٔ آسمانی'
        :'✦ حلقهٔ سنگی '+SIDES1233[i],
        awake?'#e6dcff':'#cfd6e8',20,true);
      if(awake){
        /* island silhouette hovering beyond the awake circle */
        const ix=c[0],iy=c[1]-430+Math.sin(T*.8)*10;
        x.fillStyle='rgba(70,60,110,.85)';x.beginPath();
        x.moveTo(ix-260,iy);x.quadraticCurveTo(ix,iy+210,ix+260,iy);
        x.closePath();x.fill();
        x.fillStyle='rgba(110,170,90,.9)';x.beginPath();
        x.ellipse(ix,iy,260,58,0,0,7);x.fill();
        x.fillStyle='rgba(240,246,255,.8)';
        for(const s of[-200,-60,90,210]){x.beginPath();
          x.ellipse(ix+s,iy+66,110,26,0,0,7);x.fill()}
        label(ix,iy-110,'☁️ جزیرهٔ آسمانی پیداست','#e6dcff',22,true);
      }
    });
    ascentDraw1233(cam);
  };
}
if(typeof drawMini==='function'){
  const prevMini1233=drawMini;
  drawMini=function(){
    if(scene==='sky'){
      const el=document.getElementById('miniCv');if(!el)return;
      if(el.width!==300){el.width=300;el.height=232}
      const m=el.getContext('2d');
      m.fillStyle='#2c3a6e';m.fillRect(0,0,300,232);
      m.fillStyle='#6fae5a';m.beginPath();
      m.ellipse(150,128,118,86,0,0,7);m.fill();
      m.fillStyle='#a8aec0';m.beginPath();
      m.ellipse(150,128,42,30,0,0,7);m.fill();
      m.fillStyle='#c9b8ff';m.beginPath();
      m.arc(150,186,7,0,7);m.fill();
      m.fillStyle='#ffe9a8';m.font='900 17px Vazirmatn,Tahoma';
      m.textAlign='center';m.fillText('☁️ جزیرهٔ آسمانی',150,26);
      m.fillStyle='#ff5a5a';m.beginPath();
      m.arc(30+hero.x/2048*240,36+hero.y/2027*196,9,0,7);m.fill();
      m.strokeStyle='#fff';m.lineWidth=3;m.stroke();
      return;
    }
    prevMini1233();
    if(scene==='outside'){
      const o=orbit1233();
      if(o.active){ /* marker only when appeared, never always obvious */
        const el=document.getElementById('miniCv');if(!el)return;
        const m=el.getContext('2d');
        m.fillStyle='rgba(44,33,69,.92)';
        m.fillRect(40,196,220,30);
        m.fillStyle='#e6dcff';m.font='900 16px Vazirmatn,Tahoma';
        m.textAlign='center';
        m.fillText('☁️ جزیره سمت '+SIDES1233[o.side]+' پیداست',150,217);
      }
    }
  };
}
window.__sky1233={orbit1233,EPOCH1233,ORBIT1233,WINDOW1233,
  CIRCLES1233,SIDES1233,skySolid1233,state:st1233,
  secretOrbiting:true,deterministicSharedCycle:true,
  appearanceWindow:true,teleportEarned:true,flightEarned:true,
  physicalSpellCircle:true,ascentThroughClouds:true,
  returnAlwaysSafe:true,noTravelButton:true,extraButton:false,
  scrollItem:true,scrollConsumedPerUse:true,scrollEarnable:true,
  outsideRegionsPreserved:10,newSql:false};
})();

/* ===== v1233 archipelago expansion (Eron): 6 sky regions x 4
   areas, own danger zones, exclusive bosses + secret boss,
   hidden items, secret missions, hidden class «نگهبان آسمان».
   v1233 establishes complete data/structure/access and the first
   region rich; every region/area is reachable and playable with
   palette, mobs, miniboss/boss and top-tier loot, while unique
   hand-built layouts per area continue in chained sky stages. */
(function(){
'use strict';
const REGIONS1233=[
 {name:'جزیرهٔ سپیده',pal:['#2c3a6e','#5a6fb0','#a8c4e8','#6fae5a','#7fbc66'],
  areas:['شهر آسمانی سپیده','باغ ابر','برج ستاره‌خوانی','پل رنگین‌کمان'],
  mobs:['خفاش سپیده','گنجشک رعد','روباه ابر','سنگ‌پشت آسمانی'],
  mini:'سردار گنجشکان رعد',boss:'نگهبان سپیدهٔ ابدی',
  loot:'آبنوس‌پرور'},
 {name:'جزیرهٔ طوفان',pal:['#1e2438','#3a4a6e','#7a8fb0','#4a7a5a','#5a8a66'],
  areas:['دشت رعد','آبشار معلق','قلعهٔ باد','چشم طوفان'],
  mobs:['مار برق','عقاب طوفان','گرگ باد','خرچنگ ابر'],
  mini:'شاخ‌دار رعد',boss:'اژدهای طوفان کهن',
  loot:'چنار‌افروز'},
 {name:'جزیرهٔ بلور',pal:['#2a1e4e','#5a3a8e','#b08ae8','#5a8a7a','#6fa08a'],
  areas:['باغ بلور','غار آینهٔ آسمان','دریاچهٔ شناور','تالار ملکه'],
  mobs:['پروانهٔ بلور','مارمولک آینه','عنکبوت ستاره','قورباغهٔ ابر'],
  mini:'نگهبان آینهٔ آسمان',boss:'ملکهٔ بلور پنهان',
  loot:'طاووس‌دار'},
 {name:'جزیرهٔ آتش آسمانی',pal:['#3a1a1a','#7a3a2a','#e8a06a','#6e7a3a','#7f8a44'],
  areas:['دشت اخگر','کورهٔ خورشید','پل گدازهٔ شناور','آشیانهٔ ققنوس'],
  mobs:['سوسک اخگر','شاهین آتش','مار گدازه','گوزن خورشید'],
  mini:'سردار اخگرهای شناور',boss:'ققنوس خاکستر آسمانی',
  loot:'انتقام‌بال‌دار'},
 {name:'جزیرهٔ ماه',pal:['#141a33','#2e3a66','#8aa0d8','#4a6e5e','#5a826e'],
  areas:['بیشهٔ مهتاب','دریاچهٔ ماه','معبد خواب','قلهٔ گرگ ماه'],
  mobs:['جغد مهتاب','خرگوش ستاره','پلنگ مه','ماهی شناور ماه'],
  mini:'پاسدار معبد خواب',boss:'گرگ ماه ابدی',
  loot:'استخوان‌دار'},
 {name:'جزیرهٔ تاج ستاره',pal:['#1a1033','#3d2a6e','#c9b8ff','#5e7a4a','#6e8a54'],
  areas:['میدان تاج','کتابخانهٔ ستاره‌ها','باغ پنهان آسمان','تخت پادشاه پنهان'],
  mobs:['شوالیهٔ ستاره','کلاغ کهکشان','اژدهای کوچک ابر','نگهبان کتابخانه'],
  mini:'فرماندهٔ شوالیه‌های ستاره',boss:'پادشاه پنهان آسمان',
  loot:'آبادی‌پرور'},
];
function q1233(){const q=S.sky1233;
  if(!q.region)q.region=1;if(!q.area)q.area=1;
  if(!Array.isArray(q.bosses))q.bosses=[];
  if(!Array.isArray(q.visited))q.visited=[1];
  if(!Array.isArray(q.skyLoot))q.skyLoot=[];
  if(q.classQuest===undefined)q.classQuest=0;
  return q}
window.__skyPal1233=function(){
  return REGIONS1233[q1233().region-1].pal};
const MOBPOS1233=[[520,760],[1520,760],[420,1240],[1630,1240],
  [760,560],[1290,560]];
const BOSS1233={x:1024,y:700};
function mobs1233(){
  const q=q1233(),R=REGIONS1233[q.region-1];
  if(q.region===1&&q.area===1)return[]; /* sky city is safe */
  /* v1236 balance pass: whole archipelago lv60-100, smooth
     +6 per island, secret king exactly lv100, nothing above cap */
  const BAL1236=[[60,63,66,69],[66,69,72,75],[72,75,78,81],
    [78,81,84,87],[84,87,90,93],[90,93,96,95]];
  const base=BAL1236[q.region-1][q.area-1];
  const pos1234=(window.__skyMobPos1234&&window.__skyMobPos1234(q.region,q.area))||MOBPOS1233;
  const bp1234=(window.__skyBossPos1234&&window.__skyBossPos1234(q.region,q.area))||[BOSS1233.x,BOSS1233.y];
  const list=pos1234.map((p,i)=>({x:p[0],y:p[1],mi:i%4,r:q.region,
    name:R.mobs[i%4],lv:Math.min(100,base+(i%3)),boss:false}));
  if(q.area===2||q.area===3)
    list.push({x:bp1234[0],y:bp1234[1],mi:4,r:q.region,name:R.mini,
      lv:Math.min(100,base+3),boss:false,mini:true});
  if(q.area===4)
    list.push({x:bp1234[0],y:bp1234[1],mi:5,r:q.region,name:R.boss,
      lv:Math.min(100,base+5),boss:true});
  return list;
}
window.__skyArchDraw1233=function(cam){
  const q=q1233(),R=REGIONS1233[q.region-1];
  /* gates: west/east areas, north next region */
  const gates=[{x:300,y:1013,t:'⬅ محدودهٔ پیشین'},
    {x:1750,y:1013,t:'محدودهٔ بعدی ➡'},
    {x:1024,y:300,t:'☁️ جزیرهٔ بعدی'}];
  for(const gt of gates){
    shadow(gt.x,gt.y+8,86);
    x.fillStyle='#8d94a6';
    rr(gt.x-78,gt.y-150,34,156,8);x.fill();
    rr(gt.x+44,gt.y-150,34,156,8);x.fill();
    x.fillStyle='#4a3a6b';rr(gt.x-92,gt.y-186,184,44,12);x.fill();
    x.fillStyle='#c9b8ff';x.font='900 30px Vazirmatn,Tahoma';
    x.textAlign='center';
    x.fillText('✦',gt.x,gt.y-152+Math.sin(T*2+gt.x)*3);
    if(dist(hero.x,hero.y,gt.x,gt.y)<760)
      label(gt.x,gt.y-216,gt.t,'#e6dcff',20,true);
  }
  label(1024,150,'☁️ '+R.name+' — محدودهٔ '+fa(q.area)+' از ۴: '+
    R.areas[q.area-1],'#ffffff',24,true);
  /* living danger bodies: wings, body, legs, ground shadow */
  for(const m of mobs1233()){
    const flap=Math.sin(T*6+m.x)*.5,bob=Math.sin(T*2.4+m.y)*5;
    shadow(m.x,m.y+8,m.boss?86:52);
    x.save();x.translate(m.x,m.y+bob);
    const sc=m.boss?1.7:m.mini?1.35:1;x.scale(sc,sc);
    x.fillStyle=m.boss?'#ffd75e':'#c9b8ff';
    for(const s of[-1,1]){x.save();x.rotate(s*(.5+flap*.4));
      x.beginPath();x.ellipse(s*52,-34,58,20,s*.5,0,7);x.fill();
      x.restore()}
    x.fillStyle=m.boss?'#6b4a1e':m.mini?'#4a3a6b':'#3d5a6e';
    x.beginPath();x.ellipse(0,-26,40,50,0,0,7);x.fill();
    x.fillStyle='#f2e8d8';x.beginPath();
    x.ellipse(0,-14,24,32,0,0,7);x.fill();
    x.fillStyle=m.boss?'#8a6238':'#2e4a5e';x.beginPath();
    x.arc(0,-82,26,0,7);x.fill();
    x.fillStyle='#ffd75e';
    x.beginPath();x.arc(-10,-86,5,0,7);x.fill();
    x.beginPath();x.arc(10,-86,5,0,7);x.fill();
    x.strokeStyle='#2c2145';x.lineWidth=7;x.lineCap='round';
    for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*18,16);x.lineTo(s*26,44);x.stroke()}
    if(window.__skySpecies1234)window.__skySpecies1234(m);
    x.restore();
    if(dist(hero.x,hero.y,m.x,m.y)<820)
      label(m.x,m.y-(m.boss?230:170),
        (m.boss?'👑 ':m.mini?'⭐ ':'')+m.name+' — سطح '+fa(m.lv),
        m.boss?'#ffd75e':'#ffe9a8',20,true);
  }
};
function gatePanel1233(dir){
  const q=q1233(),R=REGIONS1233[q.region-1];
  let h='<h2>☁️ '+R.name+'</h2><div class="sub">محدودهٔ '+
    fa(q.area)+' از ۴: <b>'+R.areas[q.area-1]+'</b>. مجمع‌الجزایر '+
    'آسمانی ۶ جزیره دارد؛ هر جزیره ۴ محدوده، هیولاهای خودش و '+
    'باس اختصاصی خودش را دارد. جزیرهٔ بعدی با شکست باس این جزیره باز می‌شود.</div>'+
    IT+'باس این جزیره: <b>'+R.boss+'</b> (محدودهٔ ۴) — '+
    (q.bosses.includes(q.region)?'✅ شکست خورده':'هنوز زنده است')+
    '<br>غنیمت برتر این جزیره: <b>'+R.loot+'</b>'+
    (q.skyLoot.includes(R.loot)?' — ✅ داری':'')+'</div>';
  if(dir==='east'&&q.area<4)
    h+=BTN+'skyGo1233('+q.region+','+(q.area+1)+')">➡ رفتن به محدودهٔ '+
      fa(q.area+1)+': '+R.areas[q.area]+'</button>';
  if(dir==='west'&&q.area>1)
    h+=BTN+'skyGo1233('+q.region+','+(q.area-1)+')">⬅ برگشت به محدودهٔ '+
      fa(q.area-1)+'</button>';
  if(dir==='north'){
    if(q.region<6&&q.bosses.includes(q.region))
      h+=BTN+'skyGo1233('+(q.region+1)+',1)">☁️ پرواز به '+
        REGIONS1233[q.region].name+'</button>';
    else if(q.region<6)
      h+=IT+'🔒 اول باس '+R.name+' را در محدودهٔ ۴ شکست بده.</div>';
    else h+=IT+'👑 این آخرین جزیره است؛ پادشاه پنهان آسمان همین‌جاست.</div>';
    if(q.region>1)
      h+=BTN+'skyGo1233('+(q.region-1)+',1)">⬅ برگشت به '+
        REGIONS1233[q.region-2].name+'</button>';
  }
  h+=BTN+'closePanel()">بستن</button>';
  openPanel(h,'skyGate');
}
window.skyGo1233=function(r,a){
  const q=q1233();
  if(r>1&&!q.bosses.includes(r-1)&&!q.visited.includes(r))
    return toast('🔒 اول باس جزیرهٔ پیشین را شکست بده.');
  q.region=r;q.area=a;
  if(!q.visited.includes(r))q.visited.push(r);
  save();closePanel();
  hero.x=1024;hero.y=1560;hero.face='n';camX=null;camY=null;
  hud();drawMini();
  toast('☁️ '+REGIONS1233[r-1].name+' — '+REGIONS1233[r-1].areas[a-1]);
  beep(880);
};
/* secret missions + hidden class chain */
window.__skyKeeperExtra1233=function(){
  const q=q1233();
  const stages=['سه فانوس آسمانی را روشن کن.',
    'مینی‌باس یا باس جزیرهٔ سپیده را شکست بده.',
    'به سه جزیرهٔ متفاوت برس.',
    'پادشاه پنهان آسمان را شکست بده و نزد زیارتگاه باد برگرد.'];
  let h=IT+'🗺️ مجمع‌الجزایر: <b>'+fa(q.visited.length)+
    ' از ۶ جزیره</b> دیده‌ای؛ باس‌های شکست‌خورده: <b>'+
    fa(q.bosses.length)+' از ۶</b>.<br>🎁 گنج‌های برتر آسمانی: '+
    (q.skyLoot.length?q.skyLoot.join('، '):'هنوز هیچ‌کدام')+'</div>';
  if(S.cls==='skywarden')
    h+=IT+'☁️ تو «نگهبان آسمان» هستی؛ کلاس مخفی مجمع‌الجزایر.</div>';
  else if(q.classQuest<4)
    h+=IT+'🤫 مأموریت مخفی نگهبان آسمان — مرحلهٔ '+
      fa(q.classQuest+1)+' از ۴: '+stages[q.classQuest]+'</div>';
  else
    h+=IT+'🤫 زنجیرهٔ مخفی کامل شد؛ نزد زیارتگاه باد کلاس «نگهبان آسمان» را بگیر.</div>';
  return h;
};
window.skyClass1233=function(){
  const q=q1233();
  if(S.cls==='skywarden')return toast('همین حالا نگهبان آسمان هستی.');
  if(q.classQuest<4)
    return toast('زنجیرهٔ مخفی کامل نیست؛ از نگهبان جزیره بپرس.');
  if(!confirm('کلاس مخفی «نگهبان آسمان» را بگیری؟ کلاس و تخصص فعلی عوض می‌شود، سطح و دارایی‌ات می‌ماند.'))return;
  S.cls='skywarden';S.spec='';refreshHeroStats();
  S.hp=maxHp();S.mp=maxMp();save();hud();beep(990);
  openPanel('<h2>☁️ نگهبان آسمان شدی!</h2><div class="sub">'+
    'کلاس مخفی مجمع‌الجزایر آسمانی با مهارت‌های تیغ باد، باران ستاره و سقوط تاج آسمان. '+
    'در سطح ۱۰ از منو ← تخصص، یکی از ۴ تخصصش را انتخاب کن.</div>'+
    BTN+'closePanel()">بستن</button>','skyClass');
};
/* victory hook: bosses, top loot, class chain */
if(typeof battleVictoryHooks==='function'){
  const prevHook1233=battleVictoryHooks;
  battleVictoryHooks=function(mob,ee){
    try{prevHook1233(mob,ee)}catch(e){}
    if(!mob||!mob.sky)return;
    const q=q1233(),R=REGIONS1233[mob.sky.r-1];
    if(mob.sky.boss&&!q.bosses.includes(mob.sky.r)){
      q.bosses.push(mob.sky.r);
      if(!q.skyLoot.includes(R.loot)){
        q.skyLoot.push(R.loot);
        S.loot=S.loot||{};S.loot.named=S.loot.named||{};
        S.loot.named[R.loot]=(S.loot.named[R.loot]||0)+1;
        S.atkBonus=(S.atkBonus||0)+3;S.defBonus=(S.defBonus||0)+3;
      }
      setTimeout(()=>toast('👑 باس '+R.name+' شکست خورد! گنج برتر «'+
        R.loot+'» را گرفتی و جزیرهٔ بعدی باز شد.'),600);
    }
    if(q.classQuest===1&&mob.sky.r===1&&(mob.sky.mini||mob.sky.boss))
      q.classQuest=2;
    if(q.classQuest===3&&mob.sky.r===6&&mob.sky.boss)
      q.classQuest=4;
    save();
  };
}
/* extend near/interact for gates, mobs, shrine class */
if(typeof findNear==='function'){
  const prevNearA1233=findNear;
  findNear=function(){
    if(scene==='sky'){
      const cand=[
        {type:'skyGate1233',dir:'west',x:300,y:1013,label:'⬅ دروازهٔ محدودهٔ پیشین'},
        {type:'skyGate1233',dir:'east',x:1750,y:1013,label:'➡ دروازهٔ محدودهٔ بعدی'},
        {type:'skyGate1233',dir:'north',x:1024,y:300,label:'☁️ دروازهٔ جزیرهٔ بعدی'},
        {type:'skyShrine1233',x:1024,y:520,label:'✦ زیارتگاه باد'},
      ];
      for(const m of mobs1233())cand.push(
        {type:'skyMob1233',mob:m,x:m.x,y:m.y,
         label:(m.boss?'👑 نبرد با باس ':'⚔️ نبرد با ')+m.name});
      let best=null,bd=1e9;
      for(const c of cand){const d=dist(hero.x,hero.y,c.x,c.y);
        if(d<bd){bd=d;best=c}}
      const prev=prevNearA1233();
      if(prev&&dist(hero.x,hero.y,prev.x||hero.x,prev.y||hero.y)<bd)
        return prev;
      return bd<230?best:prev;
    }
    return prevNearA1233();
  };
}
if(typeof interact==='function'){
  const prevInteractA1233=interact;
  interact=function(){
    if(scene==='sky'&&!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='skyGate1233'){hero.actionT=.45;beep(700);
        return gatePanel1233(n.dir)}
      if(n&&n.type==='skyShrine1233'){hero.actionT=.45;beep(700);
        const q=q1233();
        return openPanel('<h2>✦ زیارتگاه باد</h2><div class="sub">'+
          'بادهای هر شش جزیره اینجا به هم می‌رسند. '+
          (S.cls==='skywarden'?'تو نگهبان آسمان هستی.'
           :q.classQuest>=4?'زنجیرهٔ مخفی کامل است؛ کلاس نگهبان آسمان منتظر توست.'
           :'زنجیرهٔ مخفی نگهبان آسمان هنوز کامل نیست؛ از نگهبان جزیره بپرس.')+
          '</div>'+(q.classQuest>=4&&S.cls!=='skywarden'
            ?BTN+'skyClass1233()">☁️ گرفتن کلاس مخفی نگهبان آسمان</button>':'')+
          BTN+'closePanel()">بستن</button>','skyShrine')}
      if(n&&n.type==='skyMob1233'){hero.actionT=.45;
        const q=q1233(),m=n.mob;
        return startBattle({mob:m.name,
          name:REGIONS1233[q.region-1].name+' — '+
            REGIONS1233[q.region-1].areas[q.area-1],
          region:10,zi:q.area,mi:m.mi,lv:m.lv,
          sky:{r:q.region,a:q.area,mi:m.mi,
            boss:!!m.boss,mini:!!m.mini}})}
    }
    return prevInteractA1233();
  };
}
/* class chain progress from lanterns + visited regions */
setInterval(()=>{
  try{
    if(scene!=='sky')return;
    const q=q1233();let changed=false;
    if(q.classQuest===0&&q.rewardCycle>=0){q.classQuest=1;changed=true}
    if(q.classQuest===2&&q.visited.length>=3){q.classQuest=3;changed=true}
    if(changed){save();
      toast('🤫 مرحلهٔ تازهٔ مأموریت مخفی نگهبان آسمان باز شد؛ از نگهبان جزیره بپرس.')}
  }catch(e){}
},15000); /* v1238 sky class poll batched */
/* gate pillars + mob bodies exact collision */
if(typeof solidAt==='function'){
  const prevSolidA1233=solidAt;
  solidAt=function(px,py){
    if(scene==='sky'){
      for(const gt of[[300,1013],[1750,1013],[1024,300]])
        if(dist(px,py,gt[0]-61,gt[1])<34||dist(px,py,gt[0]+61,gt[1])<34)
          return true;
      for(const m of mobs1233())
        if(dist(px,py,m.x,m.y)<(m.boss?64:42))return true;
    }
    return prevSolidA1233(px,py);
  };
}
window.__skyArch1233={regions:REGIONS1233.length,
  areasPerRegion:4,totalAreas:24,hiddenClass:'skywarden',
  balance1236:[[60,63,66,69],[66,69,72,75],[72,75,78,81],
    [78,81,84,87],[84,87,90,93],[90,93,96,95]],
  levelRange:[60,100],secretBossLevel:100,
  secretBoss:REGIONS1233[5].boss,topLoot:REGIONS1233.map(r=>r.loot),
  dangerZones:true,secretMissions:true,extraButton:false,newSql:false};
})();

/* ===== v1233 sky city region (Eron): region 1 area 1 is the
   sky city «شهر آسمانی سپیده» — exclusive buildings, NPC beside
   own building, physical exclusive services/quests, distinct
   alive walkable interiors, city method separate entities with
   base/contact shadow/depth/exact collision, no extra button. */
(function(){
'use strict';
const CITY1233=[
 {id:'forge',name:'آهنگری ستاره',npc:'استاد آذرین',x:520,y:900,
  roof:'#7a3a2a',wall:'#c8b090',service:'آبدیده‌کردن سلاح و زره با خرده‌ستاره',
  quest:'سه هیولای آسمانی را شکست بده.'},
 {id:'alchemy',name:'کیمیاگری ابر',npc:'بانو مهتاب',x:1520,y:900,
  roof:'#3a6e5e',wall:'#d8e0c8',service:'معجون و اکسیر آسمانی',
  quest:'سه فانوس آسمانی را روشن کن.'},
 {id:'inn',name:'مهمانخانهٔ باد',npc:'عموی نسیم',x:520,y:1300,
  roof:'#5b4a7a',wall:'#e0d0b0',service:'استراحت کامل و غذای آسمانی',
  quest:'به دو جزیرهٔ متفاوت برس.'},
 {id:'market',name:'بازار شناور',npc:'سودابهٔ آسمان',x:1520,y:1300,
  roof:'#8a6238',wall:'#e8d8b8',service:'خرید و فروش گنج‌های آسمانی',
  quest:'یک گنج برتر آسمانی به دست بیاور.'},
 {id:'temple',name:'معبد ستاره',npc:'موبد ستاره',x:1024,y:420,
  roof:'#2c3a6e',wall:'#d8dcf0',service:'برکت ستاره و آموزش پرواز',
  quest:'باس یک جزیره را شکست بده.'},
];
function qC(){const q=S.sky1233;
  if(!q.cityQuests||typeof q.cityQuests!=='object')q.cityQuests={};
  if(q.interior===undefined)q.interior='';
  if(q.skyKills===undefined)q.skyKills=0;
  return q}
function inCity(){const q=qC();
  return scene==='sky'&&q.region===1&&q.area===1&&!q.interior}
function drawBuilding1233(b){
  shadow(b.x,b.y+8,120);
  x.fillStyle=b.wall;rr(b.x-104,b.y-150,208,156,10);x.fill();
  x.fillStyle='rgba(0,0,0,.14)';rr(b.x-104,b.y-150,52,156,10);x.fill();
  x.fillStyle=b.roof;x.beginPath();
  x.moveTo(b.x-128,b.y-142);x.lineTo(b.x,b.y-248);
  x.lineTo(b.x+128,b.y-142);x.closePath();x.fill();
  x.fillStyle='#3a2c50';rr(b.x-28,b.y-92,56,98,22);x.fill();
  x.fillStyle='#ffe9a8';
  rr(b.x-84,b.y-118,38,44,7);x.fill();
  rr(b.x+46,b.y-118,38,44,7);x.fill();
  x.fillStyle='#c9b8ff';x.beginPath();
  x.arc(b.x,b.y-258+Math.sin(T*1.8+b.x)*3,9,0,7);x.fill();
  /* NPC beside own building, alive bob + ground contact */
  const nx=b.x+132,ny=b.y+16,bob=Math.sin(T*2.3+b.x)*3;
  shadow(nx,ny+4,32);
  x.fillStyle=b.roof;x.beginPath();
  x.moveTo(nx-30,ny);x.quadraticCurveTo(nx,ny-112+bob,nx+30,ny);
  x.closePath();x.fill();
  x.fillStyle='#f2c9a0';x.beginPath();
  x.arc(nx,ny-104+bob,22,0,7);x.fill();
  x.fillStyle='#2c2145';x.beginPath();
  x.arc(nx,ny-116+bob,24,Math.PI,0);x.fill();
  if(dist(hero.x,hero.y,b.x,b.y)<860){
    label(b.x,b.y-292,b.name,'#ffffff',21,true);
    label(nx,ny-152,b.npc,'#ffe9a8',19,true);
  }
}
const prevArchDrawC=window.__skyArchDraw1233;
window.__skyArchDraw1233=function(cam){
  if(prevArchDrawC)prevArchDrawC(cam);
  if(!inCity())return;
  const sorted=[...CITY1233].sort((a,b)=>a.y-b.y);
  for(const b of sorted)if(b.y<hero.y)drawBuilding1233(b);
  for(const b of sorted)if(b.y>=hero.y)drawBuilding1233(b);
};
/* distinct walkable interiors */
const INPAL1233={forge:['#3a2418','#7a4a2a','🔥'],alchemy:['#1e3328','#3a6e5e','🧪'],
 inn:['#33284a','#5b4a7a','🛏️'],market:['#3d2c14','#8a6238','🧺'],
 temple:['#1a2244','#2c3a6e','✦']};
window.__skyInterior1233=function(cam){
  const q=qC();if(scene!=='sky'||!q.interior)return false;
  const b=CITY1233.find(v=>v.id===q.interior);if(!b)return false;
  const pal=INPAL1233[b.id];
  x.fillStyle=pal[0];
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  x.fillStyle=pal[1];rr(424,313,1200,1400,26);x.fill();
  x.fillStyle='rgba(255,255,255,.08)';
  for(let i=0;i<8;i++)rr(464,353+i*168,1120,10,5),x.fill();
  /* distinct furniture per building */
  const items={forge:[[700,700,'⚒️'],[1340,700,'🔥'],[1024,560,'🗡️']],
    alchemy:[[700,700,'🧪'],[1340,700,'🌿'],[1024,560,'⚗️']],
    inn:[[700,700,'🛏️'],[1340,700,'🍲'],[1024,560,'🕯️']],
    market:[[700,700,'🧺'],[1340,700,'💎'],[1024,560,'⚖️']],
    temple:[[700,700,'🕯️'],[1340,700,'📜'],[1024,560,'✦']]}[b.id];
  for(const it of items){shadow(it[0],it[1]+34,72);
    x.fillStyle='rgba(0,0,0,.28)';rr(it[0]-84,it[1]-30,168,72,12);x.fill();
    x.font='76px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText(it[2],it[0],it[1]+22)}
  /* keeper NPC inside, alive */
  const bob=Math.sin(T*2.2)*3;
  shadow(1024,906,38);
  x.fillStyle=b.roof;x.beginPath();
  x.moveTo(988,902);x.quadraticCurveTo(1024,760+bob,1060,902);
  x.closePath();x.fill();
  x.fillStyle='#f2c9a0';x.beginPath();x.arc(1024,752+bob,27,0,7);x.fill();
  x.fillStyle='#2c2145';x.beginPath();x.arc(1024,738+bob,29,Math.PI,0);x.fill();
  label(1024,676,b.npc+' — '+b.name,'#ffffff',22,true);
  label(1024,1640,'⬇️ خروج از '+b.name,'#ffe9a8',21,true);
  drawHeroRing();drawHero(1);
  return true;
};
function questDone1233(b){
  const q=qC();
  if(b.id==='forge')return q.skyKills>=3;
  if(b.id==='alchemy')return q.rewardCycle>=0;
  if(b.id==='inn')return (q.visited||[]).length>=2;
  if(b.id==='market')return (q.skyLoot||[]).length>=1;
  if(b.id==='temple')return (q.bosses||[]).length>=1;
  return false;
}
function skyDaily1244(id){
  S.npc1244=S.npc1244&&typeof S.npc1244==='object'?S.npc1244:{};
  const day=typeof tehranDay==='function'?tehranDay():0;
  return S.npc1244['sky-'+id]==='t'+day;
}
function skyDailyDone1244(id){
  S.npc1244=S.npc1244&&typeof S.npc1244==='object'?S.npc1244:{};
  S.npc1244['sky-'+id]='t'+(typeof tehranDay==='function'?tehranDay():0);
}
window.skyCityService1233=function(id){
  const q=qC(),b=CITY1233.find(v=>v.id===id);if(!b)return;
  if(id==='forge'){
    if((S.atkBonus||0)>=5000&&(S.defBonus||0)>=5000)
      return toast('حمله و دفاعت به سقف رسیده‌اند؛ خرده‌ستاره هدر نمی‌رود.');
    S.loot=S.loot||{};
    if((S.loot.shard||0)<1)return toast('یک خرده‌ستاره لازم است؛ از صندوق ستاره یا باس‌ها بگیر.');
    S.loot.shard--;S.atkBonus=(S.atkBonus||0)+2;S.defBonus=(S.defBonus||0)+2;
    toast('⚒️ سلاح و زره‌ات با خرده‌ستاره آبدیده شد؛ حمله و دفاع +۲.');
  }else if(id==='alchemy'){
    if((S.pot||0)>=9999&&S.mp>=maxMp())
      return toast('معجون و مانایت کامل‌اند؛ سکه هدر نمی‌رود.');
    if(S.coins<150)return toast('۱۵۰ سکه لازم است.');
    S.coins-=150;S.pot=(S.pot||0)+3;S.mp=maxMp();
    toast('🧪 سه معجون آسمانی گرفتی و مانایت کامل شد.');
  }else if(id==='inn'){
    if(S.hp>=maxHp()&&S.mp>=maxMp())
      return toast('جان و مانایت کامل است؛ سکه هدر نمی‌رود.');
    if(S.coins<80)return toast('۸۰ سکه لازم است.');
    S.coins-=80;S.hp=maxHp();S.mp=maxMp();
    toast('🛏️ در مهمانخانهٔ باد استراحت کردی؛ جان و مانا کامل شد.');
  }else if(id==='market'){
    if((S.coins||0)>=999999999)
      return toast('سکه‌ات به سقف رسیده؛ خرده‌ستاره هدر نمی‌رود.');
    S.loot=S.loot||{};
    if((S.loot.shard||0)<1)return toast('خرده‌ستاره‌ای برای فروش نداری.');
    S.loot.shard--;S.coins=Math.min(999999999,(S.coins||0)+(typeof coinGot==='function'?coinGot(400):400));
    toast('🧺 خرده‌ستاره را ۴۰۰ سکه فروختی.');
  }else if(id==='temple'){
    if(skyDaily1244(id))
      return toast('برکت ستارهٔ امروز را گرفته‌ای؛ فردا دوباره بیا.');
    skyDailyDone1244(id);
    gainXp(80);S.hp=maxHp();
    toast('✦ برکت ستاره: ۸۰ تجربه و جان کامل.');
  }
  save();hud();beep(880);skyCityPanel1233(id);
};
window.skyCityQuest1233=function(id){
  const q=qC(),b=CITY1233.find(v=>v.id===id);if(!b)return;
  if(q.cityQuests[id]==='done')return toast('این مأموریت شهر آسمانی تمام شده است.');
  if(!q.cityQuests[id]){q.cityQuests[id]='active';save();
    toast('📜 مأموریت '+b.npc+': '+b.quest);return skyCityPanel1233(id)}
  if(!questDone1233(b))return toast('هنوز تمام نشده: '+b.quest);
  q.cityQuests[id]='done';S.coins=Math.min(999999999,(S.coins||0)+(typeof coinGot==='function'?coinGot(300):300));gainXp(150);save();hud();beep(990);
  toast('🏆 مأموریت '+b.name+' تمام شد؛ ۳۰۰ سکه و ۱۵۰ تجربه گرفتی.');
  skyCityPanel1233(id);
};
function skyCityPanel1233(id){
  const q=qC(),b=CITY1233.find(v=>v.id===id);if(!b)return;
  const st=q.cityQuests[id];
  openPanel('<h2>'+INPAL1233[id][2]+' '+b.name+'</h2>'+
    '<div class="sub">«من '+b.npc+' هستم؛ خدمت اختصاصی شهر آسمانی: '+
    b.service+'.»</div>'+
    IT+'📜 مأموریت اختصاصی: '+b.quest+' — '+
    (st==='done'?'✅ تمام شده':st==='active'?(questDone1233(b)?'آمادهٔ تحویل':'در حال انجام'):'هنوز نگرفته‌ای')+'</div>'+
    BTN+'skyCityService1233(\''+id+'\')">'+b.service+'</button>'+
    BTN+'skyCityQuest1233(\''+id+'\')">'+
    (st==='done'?'✅ مأموریت تمام شده':
     st==='active'?(questDone1233(b)?'تحویل مأموریت':'مأموریت در حال انجام است'):
     'گرفتن مأموریت')+'</button>'+
    (q.interior===id?'':BTN+'skyEnter1233(\''+id+'\')">⬆️ ورود به '+b.name+'</button>')+
    BTN+'closePanel()">بستن</button>','skyCity');
}
window.skyEnter1233=function(id){
  const q=qC();q.interior=id;save();closePanel();
  hero.x=1024;hero.y=1500;hero.face='n';camX=null;camY=null;
  toast('⬆️ وارد '+CITY1233.find(v=>v.id===id).name+' شدی.');beep(760);
};
window.skyExit1233=function(){
  const q=qC(),b=CITY1233.find(v=>v.id===q.interior);
  q.interior='';save();closePanel();
  if(b){hero.x=b.x;hero.y=b.y+170;hero.face='s'}
  camX=null;camY=null;toast('⬇️ از ساختمان بیرون آمدی.');
};
/* wrappers take precedence in city/interior */
if(typeof findNear==='function'){
  const prevNearC=findNear;
  findNear=function(){
    const q=qC();
    if(scene==='sky'&&q.interior){
      if(hero.y>1380)return{type:'skyExit1233',x:1024,y:1560,
        label:'⬇️ خروج از ساختمان'};
      return{type:'skyCityNpc1233',id:q.interior,x:1024,y:860,
        label:'✋ صحبت با نگهبان ساختمان'};
    }
    if(inCity()){
      let best=null,bd=1e9;
      for(const b of CITY1233){
        const d=dist(hero.x,hero.y,b.x,b.y+40);
        if(d<bd){bd=d;best={type:'skyCityNpc1233',id:b.id,
          x:b.x,y:b.y+40,label:'✋ '+b.npc+' — '+b.name}}}
      const prev=prevNearC();
      if(prev&&dist(hero.x,hero.y,prev.x||hero.x,prev.y||hero.y)<bd)
        return prev;
      return bd<250?best:prev;
    }
    return prevNearC();
  };
}
if(typeof interact==='function'){
  const prevInteractC=interact;
  interact=function(){
    if(scene==='sky'&&!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='skyCityNpc1233'){hero.actionT=.45;beep(700);
        return skyCityPanel1233(n.id)}
      if(n&&n.type==='skyExit1233'){hero.actionT=.45;beep(700);
        return skyExit1233()}
    }
    return prevInteractC();
  };
}
if(typeof solidAt==='function'){
  const prevSolidC=solidAt;
  solidAt=function(px,py){
    const q=qC();
    if(scene==='sky'&&q.interior){
      if(px<470||px>1578||py<360||py>1660)return true;
      if(dist(px,py,1024,870)<42)return true;
      for(const it of[[700,700],[1340,700],[1024,560]])
        if(dist(px,py,it[0],it[1])<78)return true;
      return false;
    }
    if(inCity()){
      for(const b of CITY1233)
        if(px>b.x-104&&px<b.x+104&&py>b.y-150&&py<b.y-6)return true;
    }
    return prevSolidC(px,py);
  };
}
/* sky kills for forge quest */
if(typeof battleVictoryHooks==='function'){
  const prevHookC=battleVictoryHooks;
  battleVictoryHooks=function(mob,ee){
    try{prevHookC(mob,ee)}catch(e){}
    if(mob&&mob.sky){const q=qC();q.skyKills++;save()}
  };
}
window.__skyCity1233={buildings:CITY1233.length,
  npcsBesideBuildings:true,exclusiveServices:true,
  exclusiveQuests:true,distinctWalkableInteriors:true,
  extraButton:false,newSql:false};
})();

/* ===== v1234 sky archipelago unique layouts regions 1-2 (item4):
   handcrafted layout/landmarks/traversal for all 8 areas, richer
   sky city (more NPC/buildings/interiors/services/quests), region2
   danger, distinct monster bodies per species, per-area secret
   chest + mission. Orbit/access/hidden class preserved. ===== */
(function(){
'use strict';
function q4(){const q=S.sky1233;if(!q.region)q.region=1;if(!q.area)q.area=1;
  if(!q.chests1234||typeof q.chests1234!=='object')q.chests1234={};
  if(!q.areaKills1234||typeof q.areaKills1234!=='object')q.areaKills1234={};
  if(!q.missions1234||typeof q.missions1234!=='object')q.missions1234={};
  if(!q.cityQuests||typeof q.cityQuests!=='object')q.cityQuests={};
  if(q.interior===undefined)q.interior='';
  if(q.skyKills===undefined)q.skyKills=0;return q}
const L1234=[
{r:1,a:1,title:'شهر آسمانی سپیده — میدان و محله‌ها',trav:'میدان حلقه‌ای و کوچه‌های سنگ‌فرش',
 path:[[1024,1560],[1024,1240],[760,1130],[560,1013],[760,880],[1024,820],[1290,880],[1490,1013],[1290,1130],[1024,1240]],
 hazards:[],walls:[],
 ents:[{k:'fountain',x:760,y:1013,r:58,t:'چشمهٔ ابر'},{k:'statue',x:1290,y:1013,r:44,t:'تندیس نگهبان آسمان'},
  {k:'stall',x:700,y:1460,r:52,t:'دکهٔ میوهٔ آسمانی'},{k:'stall',x:1350,y:1460,r:52,t:'دکهٔ پارچهٔ باد'},
  {k:'garden',x:420,y:1180,r:66,t:'باغچهٔ ستاره'},{k:'garden',x:1630,y:1180,r:66,t:'باغچهٔ مهتاب'},
  {k:'arch',x:1024,y:1330,r:40,t:'طاق سپیده'}],
 mobs:[],boss:null,chest:[420,1180],loot:'خفاش‌فرمانروا',mission:'با سه نگهبان ساختمان‌های شهر صحبت کن و مأموریت بگیر.'},
{r:1,a:2,title:'باغ ابر — هزارتوی پرچین و برکهٔ شناور',trav:'هزارتوی پرچین و سنگ‌های روی برکه',
 path:[[1024,1560],[1024,1380],[700,1380],[700,1120],[1024,1120],[1024,900],[1350,900],[1350,660],[1024,560]],
 hazards:[{k:'pond',x:1024,y:1120,rx:300,ry:120}],
 walls:[{x1:460,y1:1250,x2:860,y2:1250,w:30},{x1:1190,y1:1250,x2:1590,y2:1250,w:30},
  {x1:460,y1:1010,x2:760,y2:1010,w:30},{x1:1290,y1:1010,x2:1590,y2:1010,w:30},
  {x1:860,y1:770,x2:1190,y2:770,w:30}],
 ents:[{k:'gazebo',x:560,y:860,r:70,t:'آلاچیق ابر'},{k:'flowers',x:1490,y:860,r:64,t:'بستر گل رعد'},
  {k:'flowers',x:560,y:1460,r:64,t:'بستر گل سپیده'},{k:'arch',x:1024,y:1380,r:40,t:'طاق باغ ابر'},
  {k:'signpost',x:900,y:1460,r:30,t:'تابلو باغ ابر'}],
 mobs:[[560,1160],[1490,1160],[700,900],[1350,1120],[860,660],[1190,660]],boss:[1024,560],
 chest:[1490,860],loot:'کلاغ‌تابان',mission:'سه هیولای باغ ابر را شکست بده.'},
{r:1,a:3,title:'برج ستاره‌خوانی — صعود زیگزاگ صخره‌ای',trav:'صعود زیگزاگ کنار دستگیره‌های سنگی',
 path:[[1024,1560],[700,1420],[1350,1280],[700,1140],[1350,1000],[700,860],[1024,720],[1024,560]],
 hazards:[{k:'cliff',x:1024,y:1350,rx:620,ry:64},{k:'cliff',x:1024,y:1210,rx:620,ry:64},
  {k:'cliff',x:1024,y:1070,rx:620,ry:64},{k:'cliff',x:1024,y:930,rx:620,ry:64},
  {k:'cliff',x:1024,y:790,rx:520,ry:64}],
 walls:[],
 ents:[{k:'telescope',x:1350,y:720,r:62,t:'تلسکوپ ستاره‌خوانی'},{k:'dome',x:700,y:640,r:78,t:'گنبد رصدخانه'},
  {k:'signpost',x:860,y:1480,r:30,t:'تابلو صعود'},{k:'flowers',x:1600,y:1420,r:60,t:'گل‌های صخره‌ای'}],
 mobs:[[860,1420],[1190,1280],[860,1140],[1190,1000],[860,860],[1190,720]],boss:[1024,560],
 chest:[1600,1420],loot:'زمرد‌کده',mission:'سه هیولای مسیر صعود را شکست بده.'},
{r:1,a:4,title:'پل رنگین‌کمان — شکاف آسمان و میدان نگهبان',trav:'پل رنگین‌کمان روی شکاف آسمان',
 path:[[1024,1560],[1024,1240],[1024,1013],[1024,820],[1024,640]],
 hazards:[{k:'chasm',x:1024,y:1013,rx:840,ry:150}],
 walls:[],
 ents:[{k:'prism',x:560,y:820,r:52,t:'منشور سپیده'},{k:'prism',x:1490,y:820,r:52,t:'منشور غروب'},
  {k:'statue',x:760,y:640,r:46,t:'تندیس پل‌بان'},{k:'statue',x:1290,y:640,r:46,t:'تندیس رنگین‌کمان'},
  {k:'arch',x:1024,y:1240,r:42,t:'طاق پل رنگین‌کمان'}],
 mobs:[[700,1320],[1350,1320],[760,820],[1290,820],[860,640],[1190,640]],boss:[1024,560],
 chest:[560,820],loot:'شفق‌گشا',mission:'سه هیولای پل رنگین‌کمان را شکست بده.'},
{r:2,a:1,title:'دشت رعد — میله‌های برق و برکه‌های طوفان',trav:'مسیر S میان برکه‌های برق',
 path:[[1024,1560],[760,1380],[1290,1200],[760,1020],[1290,840],[1024,640]],
 hazards:[{k:'pool',x:560,y:1200,rx:220,ry:110},{k:'pool',x:1490,y:1020,rx:220,ry:110},
  {k:'pool',x:560,y:840,rx:200,ry:100},{k:'pool',x:1490,y:1380,rx:200,ry:100}],
 walls:[],
 ents:[{k:'rod',x:860,y:1290,r:36,t:'میلهٔ برق‌ربا'},{k:'rod',x:1190,y:1110,r:36,t:'میلهٔ رعد'},
  {k:'windmill',x:1490,y:660,r:76,t:'آسیاب باد طوفان'},{k:'cart',x:560,y:1460,r:56,t:'گاری شکستهٔ طوفان'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو دشت رعد'}],
 mobs:[[900,1380],[1150,1200],[900,1020],[1150,840],[860,700],[1190,700]],boss:null,
 chest:[560,1460],loot:'هاگ‌فروزان',mission:'سه هیولای دشت رعد را شکست بده.'},
{r:2,a:2,title:'آبشار معلق — سنگ‌های شناور روی رود آسمان',trav:'پرش روی سنگ‌های شناور آبشار',
 path:[[1024,1560],[860,1360],[700,1180],[860,1013],[1190,860],[1350,700],[1024,560]],
 hazards:[{k:'river',x:1024,y:1013,rx:840,ry:190}],
 walls:[],
 ents:[{k:'waterfall',x:560,y:700,r:84,t:'آبشار معلق'},{k:'waterfall',x:1490,y:1280,r:84,t:'آبشار دوم'},
  {k:'flowers',x:1490,y:860,r:60,t:'نیزار ابر'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو آبشار'}],
 mobs:[[700,1360],[1350,1360],[700,760],[1350,1240],[860,700],[1190,700]],boss:[1024,560],
 chest:[1490,860],loot:'قناری‌تاب',mission:'سه هیولای آبشار معلق را شکست بده.'},
{r:2,a:3,title:'قلعهٔ باد — دیوار و حیاط و برج‌ها',trav:'دروازهٔ قلعه و حیاط داخلی',
 path:[[1024,1560],[1024,1300],[1024,1120],[760,1013],[1024,900],[1024,700],[1024,560]],
 hazards:[],
 walls:[{x1:460,y1:1210,x2:900,y2:1210,w:38},{x1:1150,y1:1210,x2:1590,y2:1210,w:38},
  {x1:460,y1:1210,x2:460,y2:700,w:38},{x1:1590,y1:1210,x2:1590,y2:700,w:38},
  {x1:460,y1:700,x2:860,y2:700,w:38},{x1:1190,y1:700,x2:1590,y2:700,w:38}],
 ents:[{k:'castle',x:560,y:620,r:82,t:'برج غربی قلعهٔ باد'},{k:'castle',x:1490,y:620,r:82,t:'برج شرقی قلعهٔ باد'},
  {k:'banner',x:760,y:900,r:34,t:'پرچم باد'},{k:'banner',x:1290,y:900,r:34,t:'پرچم طوفان'},
  {k:'cart',x:700,y:1420,r:54,t:'ارابهٔ تدارکات'}],
 mobs:[[700,1120],[1350,1120],[700,900],[1350,900],[860,800],[1190,800]],boss:[1024,560],
 chest:[700,1420],loot:'نهال‌شمشیر',mission:'سه هیولای قلعهٔ باد را شکست بده.'},
{r:2,a:4,title:'چشم طوفان — مارپیچ گردباد و آشیانهٔ اژدها',trav:'مارپیچ گردباد تا آشیانهٔ اژدها',
 path:[[1024,1560],[1350,1420],[1490,1120],[1290,860],[900,760],[700,1013],[860,1240],[1024,1120],[1024,900],[1024,700]],
 hazards:[{k:'vortex',x:1024,y:1013,rx:560,ry:430}],
 walls:[],
 ents:[{k:'nest',x:1024,y:620,r:96,t:'آشیانهٔ اژدهای طوفان'},{k:'rod',x:560,y:760,r:36,t:'میلهٔ چشم طوفان'},
  {k:'rod',x:1490,y:760,r:36,t:'میلهٔ گردباد'},{k:'prism',x:560,y:1320,r:50,t:'بلور طوفان'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو چشم طوفان'}],
 mobs:[[1350,1280],[1490,1013],[1450,660],[760,860],[700,1120],[860,1320]],boss:[1024,700],
 chest:[560,1320],loot:'نیزار‌بر',mission:'سه هیولای چشم طوفان را شکست بده.'},
];
function lay4(){const q=q4();return L1234.find(l=>l.r===q.region&&l.a===q.area)||null}
window.__skyMobPos1234=function(r,a){const l=L1234.find(v=>v.r===r&&v.a===a);
  return l&&l.mobs.length?l.mobs:null};
window.__skyBossPos1234=function(r,a){const l=L1234.find(v=>v.r===r&&v.a===a);
  return l&&l.boss?l.boss:null};
function segDist4(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/((dx*dx+dy*dy)||1)));
  return dist(px,py,a[0]+dx*t,a[1]+dy*t)}
function nearPath4(l,px,py,w){for(let i=0;i<l.path.length-1;i++)
  if(segDist4(px,py,l.path[i],l.path[i+1])<w)return true;return false}
/* distinct species bodies: bat/sparrow/fox/turtle, snake/eagle/wolf/crab */
window.__skySpecies1234=function(m){
  const key=(m.r||1)+'-'+(m.mi%4);
  x.lineCap='round';
  if(key==='1-0'){ /* bat ears + membrane */
    x.fillStyle='#2c2145';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*14,-104);x.lineTo(s*24,-138);x.lineTo(s*30,-102);x.fill()}
    x.fillStyle='#ffd75e';x.beginPath();x.moveTo(-6,-66);x.lineTo(0,-52);x.lineTo(6,-66);x.fill();
  }else if(key==='1-1'){ /* sparrow beak + tail */
    x.fillStyle='#e8a03a';x.beginPath();x.moveTo(-8,-84);x.lineTo(0,-70);x.lineTo(8,-84);x.fill();
    x.strokeStyle='#7a5a2a';x.lineWidth=8;for(const s of[-1,0,1]){x.beginPath();
      x.moveTo(s*10,20);x.lineTo(s*22,58);x.stroke()}
  }else if(key==='1-2'){ /* fox ears snout tail */
    x.fillStyle='#c96a2e';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*12,-102);x.lineTo(s*26,-134);x.lineTo(s*32,-98);x.fill()}
    x.beginPath();x.ellipse(0,-66,13,20,0,0,7);x.fill();
    x.strokeStyle='#c96a2e';x.lineWidth=16;x.beginPath();
    x.moveTo(34,8);x.quadraticCurveTo(84,26,76,-24);x.stroke();
    x.fillStyle='#fff3d0';x.beginPath();x.arc(76,-26,11,0,7);x.fill();
  }else if(key==='1-3'){ /* turtle shell + flippers */
    x.fillStyle='#3a7a4a';x.beginPath();x.ellipse(0,-34,52,42,0,Math.PI,0);x.fill();
    x.strokeStyle='#2c5c38';x.lineWidth=5;for(const s of[-26,0,26]){x.beginPath();
      x.moveTo(s,-72);x.lineTo(s,-30);x.stroke()}
    x.fillStyle='#6fae7a';for(const s of[-1,1]){x.beginPath();
      x.ellipse(s*52,8,24,12,s*.6,0,7);x.fill()}
  }else if(key==='2-0'){ /* snake coils + hood */
    x.strokeStyle='#3a9e6e';x.lineWidth=15;for(let i=0;i<3;i++){x.beginPath();
      x.ellipse(0,26-i*13,44-i*9,15,0,0,7);x.stroke()}
    x.fillStyle='#2c7a54';x.beginPath();x.ellipse(0,-78,36,44,0,0,7);x.fill();
    x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();
    x.moveTo(-7,-58);x.lineTo(0,-44);x.lineTo(7,-58);x.stroke();
  }else if(key==='2-1'){ /* eagle hooked beak talons */
    x.fillStyle='#f2e8d8';x.beginPath();x.arc(0,-84,27,0,7);x.fill();
    x.fillStyle='#e8a03a';x.beginPath();x.moveTo(-9,-80);x.quadraticCurveTo(0,-58,12,-72);
      x.quadraticCurveTo(2,-66,-4,-72);x.fill();
    x.strokeStyle='#e8a03a';x.lineWidth=6;for(const s of[-1,1])for(let j=-1;j<2;j++){
      x.beginPath();x.moveTo(s*24,42);x.lineTo(s*24+j*9,58);x.stroke()}
  }else if(key==='2-2'){ /* wolf ears snout tail */
    x.fillStyle='#5a6274';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*13,-102);x.lineTo(s*24,-132);x.lineTo(s*31,-98);x.fill()}
    x.beginPath();x.ellipse(0,-64,14,22,0,0,7);x.fill();
    x.strokeStyle='#5a6274';x.lineWidth=14;x.beginPath();
    x.moveTo(-34,10);x.quadraticCurveTo(-80,30,-72,-18);x.stroke();
  }else if(key==='2-3'){ /* crab claws shell */
    x.fillStyle='#c94a3a';x.beginPath();x.ellipse(0,-30,56,38,0,0,7);x.fill();
    for(const s of[-1,1]){x.beginPath();x.arc(s*66,-58,24,0,7);x.fill();
      x.fillStyle='#f2e8d8';x.beginPath();x.arc(s*72,-66,11,0,7);x.fill();
      x.fillStyle='#c94a3a'}
    x.strokeStyle='#a83a2e';x.lineWidth=7;for(const s of[-1,1])for(let j=0;j<3;j++){
      x.beginPath();x.moveTo(s*44,-8+j*14);x.lineTo(s*82,10+j*16);x.stroke()}
  }
  if(m.mini||m.boss){ /* crown + horns, boss cape */
    if(m.boss){x.fillStyle='rgba(122,58,42,.9)';x.beginPath();
      x.moveTo(-38,-70);x.lineTo(-58,52);x.lineTo(58,52);x.lineTo(38,-70);x.fill()}
    x.fillStyle='#ffd75e';x.beginPath();
    x.moveTo(-24,-104);x.lineTo(-24,-128);x.lineTo(-10,-112);x.lineTo(0,-134);
    x.lineTo(10,-112);x.lineTo(24,-128);x.lineTo(24,-104);x.closePath();x.fill();
    x.strokeStyle='#e8e0cc';x.lineWidth=8;for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*24,-96);x.quadraticCurveTo(s*52,-116,s*48,-146);x.stroke()}
  }
};
/* richer sky city: 4 more exclusive buildings/NPC/services/quests/interiors */
const CITY4=[
 {id:'library',name:'کتابخانهٔ ستاره‌ها',npc:'استاد دفتر آسمان',x:360,y:820,roof:'#3a4a8e',wall:'#d8dcf0',
  service:'خواندن نقشهٔ صورت فلکی (تجربه)',quest:'نقشهٔ صورت فلکی پنهان را از برج ستاره‌خوانی بیاور.',icon:'📚',pal:['#1a2244','#3a4a8e']},
 {id:'clinic',name:'درمانگاه ابر',npc:'بانو شفا',x:1690,y:820,roof:'#3a8e7a',wall:'#e0f0e8',
  service:'درمان کامل و رفع خستگی',quest:'عصارهٔ گل رعد را از باغ ابر بیاور.',icon:'🌿',pal:['#14332a','#3a8e7a']},
 {id:'stable',name:'اصطبل پرندگان آسمان',npc:'مهتر باد',x:360,y:1450,roof:'#8a5a2e',wall:'#e8d8b8',
  service:'تیمار و خوراک پرندهٔ آسمانی',quest:'سنگ رعد زنده را از دشت رعد بیاور.',icon:'🪽',pal:['#33220f','#8a5a2e']},
 {id:'guild',name:'تالار صنف آسمان‌روان',npc:'سردار صنف سپیده',x:1690,y:1450,roof:'#6e3a7a',wall:'#e8dcf0',
  service:'تابلوی مأموریت‌های آسمانی',quest:'مهر قلعهٔ باد را از قلعهٔ باد بیاور.',icon:'⚜️',pal:['#2a1433','#6e3a7a']},
];
const QUESTITEM4={library:'زمرد‌کده',clinic:'کلاغ‌تابان',
  stable:'هاگ‌فروزان',guild:'نهال‌شمشیر'};
function inCity4(){const q=q4();return scene==='sky'&&q.region===1&&q.area===1&&!q.interior}
function drawNpc4(nx,ny,color,name){
  const bob=Math.sin(T*2.3+nx)*3;shadow(nx,ny+4,32);
  x.fillStyle=color;x.beginPath();x.moveTo(nx-30,ny);
  x.quadraticCurveTo(nx,ny-112+bob,nx+30,ny);x.closePath();x.fill();
  x.fillStyle='#f2c9a0';x.beginPath();x.arc(nx,ny-104+bob,22,0,7);x.fill();
  x.fillStyle='#2c2145';x.beginPath();x.arc(nx,ny-116+bob,24,Math.PI,0);x.fill();
  if(dist(hero.x,hero.y,nx,ny)<860)label(nx,ny-152,name,'#ffe9a8',19,true);
}
function drawBuilding4(b){
  shadow(b.x,b.y+8,120);
  x.fillStyle=b.wall;rr(b.x-104,b.y-150,208,156,10);x.fill();
  x.fillStyle='rgba(0,0,0,.14)';rr(b.x-104,b.y-150,52,156,10);x.fill();
  x.fillStyle=b.roof;x.beginPath();x.moveTo(b.x-128,b.y-142);
  x.lineTo(b.x,b.y-248);x.lineTo(b.x+128,b.y-142);x.closePath();x.fill();
  x.fillStyle='#3a2c50';rr(b.x-28,b.y-92,56,98,22);x.fill();
  x.fillStyle='#ffe9a8';rr(b.x-84,b.y-118,38,44,7);x.fill();
  rr(b.x+46,b.y-118,38,44,7);x.fill();
  x.font='44px Vazirmatn,Tahoma';x.textAlign='center';
  x.fillText(b.icon,b.x,b.y-160);
  if(dist(hero.x,hero.y,b.x,b.y)<860)label(b.x,b.y-292,b.name,'#ffffff',21,true);
  drawNpc4(b.x+(b.x<1024?132:-132),b.y+16,b.roof,b.npc);
}
function drawEnt4(e){
  const bob=Math.sin(T*1.4+e.x*.01)*2;shadow(e.x,e.y+6,e.r*.95);
  const k=e.k;
  if(k==='fountain'){x.fillStyle='#8d94a6';x.beginPath();x.ellipse(e.x,e.y,72,34,0,0,7);x.fill();
    x.fillStyle='#7de8ff';x.beginPath();x.ellipse(e.x,e.y-8,58,24,0,0,7);x.fill();
    x.strokeStyle='#bfefff';x.lineWidth=6;for(const s of[-30,0,30]){x.beginPath();
      x.moveTo(e.x,e.y-70+bob);x.quadraticCurveTo(e.x+s,e.y-40,e.x+s*1.4,e.y-10);x.stroke()}
    x.fillStyle='#a8aec0';rr(e.x-10,e.y-84,20,80,6);x.fill();
  }else if(k==='statue'){x.fillStyle='#8d94a6';rr(e.x-44,e.y-30,88,34,8);x.fill();
    x.fillStyle='#a8aec0';x.beginPath();x.moveTo(e.x-30,e.y-30);
    x.quadraticCurveTo(e.x,e.y-190+bob,e.x+30,e.y-30);x.closePath();x.fill();
    x.beginPath();x.arc(e.x,e.y-186+bob,24,0,7);x.fill();
    x.fillStyle='#c9b8ff';for(const s of[-1,1]){x.beginPath();
      x.ellipse(e.x+s*58,e.y-130,52,17,s*.6,0,7);x.fill()}
  }else if(k==='stall'){x.fillStyle='#8a6238';rr(e.x-70,e.y-70,140,76,8);x.fill();
    x.fillStyle='#c94a6e';x.beginPath();x.moveTo(e.x-86,e.y-66);
    x.lineTo(e.x,e.y-140);x.lineTo(e.x+86,e.y-66);x.closePath();x.fill();
    x.font='40px Vazirmatn,Tahoma';x.textAlign='center';x.fillText('🧺',e.x,e.y-14);
  }else if(k==='garden'||k==='flowers'){x.fillStyle='#4a3a28';x.beginPath();
    x.ellipse(e.x,e.y,78,38,0,0,7);x.fill();
    for(let i=0;i<14;i++){const fx=e.x-60+(i*37)%120,fy=e.y-16+(i*23)%32;
      x.fillStyle=['#ff8ab0','#ffd75e','#c9b8ff','#7de8ff'][i%4];
      x.beginPath();x.arc(fx,fy+bob,8,0,7);x.fill()}
  }else if(k==='arch'){x.fillStyle='#8d94a6';
    rr(e.x-78,e.y-170,34,176,8);x.fill();rr(e.x+44,e.y-170,34,176,8);x.fill();
    x.fillStyle='#4a3a6b';rr(e.x-96,e.y-208,192,46,14);x.fill();
    x.fillStyle='#c9b8ff';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x,e.y-172+bob);
  }else if(k==='gazebo'){x.fillStyle='#b8a888';rr(e.x-76,e.y-24,152,30,8);x.fill();
    for(const s of[-64,64]){x.fillStyle='#8d94a6';rr(e.x+s-11,e.y-150,22,132,7);x.fill()}
    x.fillStyle='#3a6e5e';x.beginPath();x.moveTo(e.x-96,e.y-142);
    x.lineTo(e.x,e.y-224);x.lineTo(e.x+96,e.y-142);x.closePath();x.fill();
  }else if(k==='telescope'){x.strokeStyle='#4a4256';x.lineWidth=12;
    for(const s of[-1,1]){x.beginPath();x.moveTo(e.x,e.y-70);x.lineTo(e.x+s*52,e.y);x.stroke()}
    x.save();x.translate(e.x,e.y-96);x.rotate(-.6);
    x.fillStyle='#8a6238';rr(-16,-110,32,150,12);x.fill();
    x.fillStyle='#7de8ff';x.beginPath();x.arc(0,-110,17,0,7);x.fill();x.restore();
  }else if(k==='dome'){x.fillStyle='#a8aec0';rr(e.x-92,e.y-90,184,96,10);x.fill();
    x.fillStyle='#3a4a8e';x.beginPath();x.ellipse(e.x,e.y-90,92,76,0,Math.PI,0);x.fill();
    x.fillStyle='#0f1836';rr(e.x-16,e.y-176,32,70,8);x.fill();
    x.fillStyle='#ffe9a8';rr(e.x-24,e.y-62,48,68,16);x.fill();
  }else if(k==='prism'){for(let i=0;i<5;i++){const px=e.x-44+i*22,ph=70+((i*37)%70);
      x.fillStyle=['#ff8ab0','#ffd75e','#7de8ff','#9fe8a8','#c9b8ff'][i];
      x.beginPath();x.moveTo(px-14,e.y);x.lineTo(px,e.y-ph+bob);x.lineTo(px+14,e.y);
      x.closePath();x.fill()}
  }else if(k==='rod'){x.fillStyle='#4a4256';rr(e.x-7,e.y-190,14,194,6);x.fill();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(e.x,e.y-204+bob,15,0,7);x.fill();
    x.strokeStyle='#ffe9a8';x.lineWidth=5;x.beginPath();
    x.moveTo(e.x-4,e.y-160);x.lineTo(e.x+16,e.y-116);x.lineTo(e.x-2,e.y-116);
    x.lineTo(e.x+14,e.y-70);x.stroke();
  }else if(k==='windmill'){x.fillStyle='#b8a888';x.beginPath();
    x.moveTo(e.x-56,e.y);x.lineTo(e.x-34,e.y-190);x.lineTo(e.x+34,e.y-190);
    x.lineTo(e.x+56,e.y);x.closePath();x.fill();
    x.save();x.translate(e.x,e.y-196);x.rotate(T*.7);
    x.fillStyle='#e8e0cc';for(let i=0;i<4;i++){x.rotate(Math.PI/2);
      x.beginPath();x.moveTo(0,0);x.lineTo(18,-96);x.lineTo(44,-96);x.lineTo(12,0);x.fill()}
    x.restore();
    x.fillStyle='#3a2c50';rr(e.x-20,e.y-66,40,70,16);x.fill();
  }else if(k==='cart'){x.fillStyle='#7a5230';rr(e.x-72,e.y-72,144,62,9);x.fill();
    x.fillStyle='#96683c';rr(e.x-72,e.y-96,144,30,9);x.fill();
    x.fillStyle='#4a3420';for(const s of[-46,46]){x.beginPath();
      x.arc(e.x+s,e.y-4,24,0,7);x.fill()}
    x.font='38px Vazirmatn,Tahoma';x.textAlign='center';x.fillText('📦',e.x,e.y-34);
  }else if(k==='waterfall'){x.fillStyle='#7d8499';x.beginPath();
    x.moveTo(e.x-88,e.y);x.lineTo(e.x-60,e.y-210);x.lineTo(e.x+60,e.y-210);
    x.lineTo(e.x+88,e.y);x.closePath();x.fill();
    x.fillStyle='rgba(125,232,255,.85)';rr(e.x-34,e.y-206,68,200,16);x.fill();
    x.strokeStyle='#e8fbff';x.lineWidth=5;for(const s of[-18,0,18]){x.beginPath();
      x.moveTo(e.x+s,e.y-200);x.lineTo(e.x+s,e.y-16+Math.sin(T*5+s)*6);x.stroke()}
    x.fillStyle='rgba(240,246,255,.8)';x.beginPath();
    x.ellipse(e.x,e.y+2,86,24,0,0,7);x.fill();
  }else if(k==='castle'){x.fillStyle='#8d94a6';rr(e.x-64,e.y-230,128,236,12);x.fill();
    x.fillStyle='#6d7488';rr(e.x-64,e.y-230,40,236,12);x.fill();
    for(const s of[-48,-16,16,48]){x.fillStyle='#8d94a6';rr(e.x+s-13,e.y-268,26,44,6);x.fill()}
    x.fillStyle='#c94a3a';x.beginPath();x.moveTo(e.x,e.y-268);
    x.lineTo(e.x+58,e.y-248+Math.sin(T*4)*4);x.lineTo(e.x,e.y-228);x.fill();
    x.fillStyle='#ffe9a8';rr(e.x-15,e.y-170,30,46,12);x.fill();
    x.fillStyle='#3a2c50';rr(e.x-22,e.y-70,44,76,18);x.fill();
  }else if(k==='banner'){x.fillStyle='#4a4256';rr(e.x-6,e.y-200,12,204,6);x.fill();
    x.fillStyle='#c94a6e';x.beginPath();x.moveTo(e.x+6,e.y-196);
    x.quadraticCurveTo(e.x+84,e.y-178+Math.sin(T*4+e.x)*7,e.x+6,e.y-128);
    x.closePath();x.fill();
    x.fillStyle='#ffe9a8';x.font='900 26px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x+34,e.y-152);
  }else if(k==='nest'){x.strokeStyle='#6b4a2a';x.lineWidth=17;
    x.beginPath();x.ellipse(e.x,e.y-16,104,44,0,0,7);x.stroke();
    x.strokeStyle='#8a6238';x.lineWidth=11;
    x.beginPath();x.ellipse(e.x,e.y-26,86,34,0,0,7);x.stroke();
    x.fillStyle='#e8f4ff';for(const s of[-36,0,36]){x.beginPath();
      x.ellipse(e.x+s,e.y-38+bob,24,32,0,0,7);x.fill()}
  }else if(k==='signpost'){x.fillStyle='#6b4a2a';rr(e.x-6,e.y-92,12,96,4);x.fill();
    x.fillStyle='#a87c4c';rr(e.x-66,e.y-140,132,54,8);x.fill();
    x.fillStyle='#fff3d0';x.font='900 25px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('مأموریت',e.x,e.y-104);
  }
  if(e.t&&dist(hero.x,hero.y,e.x,e.y)<700)
    label(e.x,e.y-(e.k==='castle'?310:e.k==='windmill'?300:230),e.t,'#e6dcff',20,true);
}
function drawLayout4(l){
  /* traversal path ribbon with cobble stones */
  x.strokeStyle='rgba(201,176,136,.92)';x.lineCap='round';x.lineJoin='round';
  x.lineWidth=76;x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle='rgba(168,140,100,.9)';x.lineWidth=56;x.beginPath();
  x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  /* hazards: visible bodies, corridor stays open */
  for(const hz of l.hazards){
    if(hz.k==='pond'||hz.k==='pool'||hz.k==='river'){
      x.fillStyle=hz.k==='pool'?'#3a5a9e':'#4a8ec9';x.beginPath();
      x.ellipse(hz.x,hz.y,hz.rx,hz.ry,0,0,7);x.fill();
      x.strokeStyle='rgba(232,251,255,.75)';x.lineWidth=5;
      for(let i=0;i<5;i++){x.beginPath();
        x.ellipse(hz.x-hz.rx*.55+i*hz.rx*.27,hz.y+Math.sin(T*2+i)*8,44,12,0,0,7);x.stroke()}
      if(hz.k==='pool'){x.strokeStyle='#ffd75e';x.lineWidth=5;x.beginPath();
        x.moveTo(hz.x-10,hz.y-70);x.lineTo(hz.x+18,hz.y-24);x.lineTo(hz.x-2,hz.y-24);
        x.lineTo(hz.x+16,hz.y+26);x.stroke()}
    }else if(hz.k==='chasm'||hz.k==='vortex'){
      x.fillStyle=hz.k==='vortex'?'rgba(44,33,69,.88)':'rgba(30,22,52,.92)';
      x.beginPath();x.ellipse(hz.x,hz.y,hz.rx,hz.ry,0,0,7);x.fill();
      x.strokeStyle=hz.k==='vortex'?'#c9b8ff':'#7de8ff';x.lineWidth=6;
      for(let i=0;i<3;i++){x.beginPath();
        x.ellipse(hz.x,hz.y,hz.rx*(.35+i*.24),hz.ry*(.35+i*.24),
          T*(hz.k==='vortex'?.5:.12)+i,0,4.4);x.stroke()}
      /* rainbow bridge / spiral stones over corridor */
      x.strokeStyle='rgba(255,215,94,.95)';x.lineWidth=34;x.lineCap='round';
      x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
      for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
    }else if(hz.k==='cliff'){
      x.fillStyle='#6d7488';x.beginPath();
      x.ellipse(hz.x,hz.y,hz.rx,hz.ry,0,0,7);x.fill();
      x.fillStyle='#8d94a6';x.beginPath();
      x.ellipse(hz.x,hz.y-16,hz.rx*.94,hz.ry*.72,0,0,7);x.fill();
      x.strokeStyle='rgba(255,243,208,.8)';x.lineWidth=6;x.lineCap='round';
      x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
      for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
    }
  }
  /* walls/hedges with explicit gaps */
  for(const w of l.walls){
    const hedge=l.r===1;
    x.strokeStyle=hedge?'#2e6b4f':'#7d8499';x.lineWidth=w.w+22;x.lineCap='round';
    x.beginPath();x.moveTo(w.x1,w.y1);x.lineTo(w.x2,w.y2);x.stroke();
    x.strokeStyle=hedge?'#3f8a64':'#a8aec0';x.lineWidth=w.w;
    x.beginPath();x.moveTo(w.x1,w.y1-14);x.lineTo(w.x2,w.y2-14);x.stroke();
    if(hedge){x.fillStyle='#ff8ab0';
      const n=Math.floor(dist(w.x1,w.y1,w.x2,w.y2)/64);
      for(let i=0;i<=n;i++){x.beginPath();
        x.arc(w.x1+(w.x2-w.x1)*i/(n||1),w.y1+(w.y2-w.y1)*i/(n||1)-30,8,0,7);x.fill()}}
  }
  const sorted=[...l.ents].sort((a,b)=>a.y-b.y);
  for(const e of sorted)drawEnt4(e);
  /* secret chest marker body */
  const q=q4(),key=l.r+'-'+l.a;
  shadow(l.chest[0],l.chest[1]+46,44);
  x.fillStyle=q.chests1234[key]?'#6d5a44':'#7a5230';
  rr(l.chest[0]-40,l.chest[1]+6,80,44,8);x.fill();
  x.fillStyle='#ffd75e';rr(l.chest[0]-8,l.chest[1]+20,16,20,4);x.fill();
  if(dist(hero.x,hero.y,l.chest[0],l.chest[1])<560)
    label(l.chest[0],l.chest[1]-16,'✨ صندوق پنهان '+l.loot,'#ffd75e',19,true);
  label(1024,196,'✦ '+l.title,'#ffffff',22,true);
  label(1024,238,l.trav,'#ffe9a8',19,true);
}
const prevArch4=window.__skyArchDraw1233;
window.__skyArchDraw1233=function(cam){
  const l=lay4();if(l)drawLayout4(l);
  if(prevArch4)prevArch4(cam);
  if(inCity4())for(const b of CITY4)drawBuilding4(b);
};
/* interiors for new city buildings */
const prevInterior4=window.__skyInterior1233;
window.__skyInterior1233=function(cam){
  const q=q4();const b=CITY4.find(v=>v.id===q.interior);
  if(scene!=='sky'||!b)return prevInterior4?prevInterior4(cam):false;
  x.fillStyle=b.pal[0];
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  x.fillStyle=b.pal[1];rr(424,313,1200,1400,26);x.fill();
  x.fillStyle='rgba(255,255,255,.08)';
  for(let i=0;i<8;i++)rr(464,353+i*168,1120,10,5),x.fill();
  const items={library:[[700,700,'📚'],[1340,700,'🔭'],[1024,560,'🗺️']],
    clinic:[[700,700,'🛏️'],[1340,700,'🌿'],[1024,560,'🧪']],
    stable:[[700,700,'🪽'],[1340,700,'🌾'],[1024,560,'🐴']],
    guild:[[700,700,'📜'],[1340,700,'⚔️'],[1024,560,'🏆']]}[b.id];
  for(const it of items){shadow(it[0],it[1]+34,72);
    x.fillStyle='rgba(0,0,0,.28)';rr(it[0]-84,it[1]-30,168,72,12);x.fill();
    x.font='76px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText(it[2],it[0],it[1]+22)}
  const bob=Math.sin(T*2.2)*3;shadow(1024,906,38);
  x.fillStyle=b.roof;x.beginPath();x.moveTo(988,902);
  x.quadraticCurveTo(1024,760+bob,1060,902);x.closePath();x.fill();
  x.fillStyle='#f2c9a0';x.beginPath();x.arc(1024,752+bob,27,0,7);x.fill();
  x.fillStyle='#2c2145';x.beginPath();x.arc(1024,738+bob,29,Math.PI,0);x.fill();
  label(1024,676,b.npc+' — '+b.name,'#ffffff',22,true);
  label(1024,1640,'⬇️ خروج از '+b.name,'#ffe9a8',21,true);
  drawHeroRing();drawHero(1);return true;
};
window.skyCity4Service=function(id){
  const b=CITY4.find(v=>v.id===id);if(!b)return;
  S.npc1244=S.npc1244&&typeof S.npc1244==='object'?S.npc1244:{};
  const day1244='t'+(typeof tehranDay==='function'?tehranDay():0);
  if((id==='library'||id==='guild')&&S.npc1244['sky-'+id]===day1244)
    return toast('خدمت امروز این ساختمان را گرفته‌ای؛ فردا دوباره بیا.');
  if(id==='library'){S.npc1244['sky-'+id]=day1244;gainXp(120);toast('📚 نقشهٔ صورت فلکی را خواندی؛ ۱۲۰ تجربه گرفتی.')}
  else if(id==='clinic'){if(S.hp>=maxHp()&&S.mp>=maxMp())
    return toast('جان و مانایت کامل است؛ سکه هدر نمی‌رود.');
    if(S.coins<60)return toast('۶۰ سکه لازم است.');
    S.coins-=60;S.hp=maxHp();S.mp=maxMp();toast('🌿 در درمانگاه ابر کامل درمان شدی.')}
  else if(id==='stable'){if((S.pot||0)>=9999)
    return toast('معجونت به سقف رسیده؛ سکه هدر نمی‌رود.');
    if(S.coins<50)return toast('۵۰ سکه لازم است.');
    S.coins-=50;S.pot=(S.pot||0)+2;toast('🪽 پرندهٔ آسمانی تیمار شد؛ دو معجون گرفتی.')}
  else if(id==='guild'){S.npc1244['sky-'+id]=day1244;gainXp(90);
    S.coins=Math.min(999999999,(S.coins||0)+(typeof coinGot==='function'?coinGot(120):120));
    toast('⚜️ مأموریت صنف: ۱۲۰ سکه و ۹۰ تجربه گرفتی.')}
  save();hud();beep(880);skyCity4Panel(id);
};
window.skyCity4Quest=function(id){
  const q=q4(),b=CITY4.find(v=>v.id===id);if(!b)return;
  if(q.cityQuests[id]==='done')return toast('این مأموریت شهر آسمانی تمام شده است.');
  if(!q.cityQuests[id]){q.cityQuests[id]='active';save();
    toast('📜 مأموریت '+b.npc+': '+b.quest);return skyCity4Panel(id)}
  S.loot=S.loot||{};S.loot.named=S.loot.named||{};
  const item=QUESTITEM4[id];
  if(!(S.loot.named[item]>0))return toast('هنوز تمام نشده: '+b.quest);
  S.loot.named[item]--;q.cityQuests[id]='done';
  S.coins=Math.min(999999999,(S.coins||0)+(typeof coinGot==='function'?coinGot(450):450));gainXp(220);save();hud();beep(990);
  toast('🏆 مأموریت '+b.name+' تمام شد؛ ۴۵۰ سکه و ۲۲۰ تجربه گرفتی.');
  skyCity4Panel(id);
};
function skyCity4Panel(id){
  const q=q4(),b=CITY4.find(v=>v.id===id);if(!b)return;
  const st=q.cityQuests[id];
  openPanel('<h2>'+b.icon+' '+b.name+'</h2><div class="sub">«من '+b.npc+
    ' هستم؛ خدمت اختصاصی شهر آسمانی: '+b.service+'.»</div>'+
    IT+'📜 مأموریت اختصاصی: '+b.quest+' — '+
    (st==='done'?'✅ تمام شده':st==='active'?'در حال انجام':'هنوز نگرفته‌ای')+'</div>'+
    BTN+'skyCity4Service(\''+id+'\')">'+b.service+'</button>'+
    BTN+'skyCity4Quest(\''+id+'\')">'+
    (st==='done'?'✅ مأموریت تمام شده':
     st==='active'?(((S.loot&&S.loot.named&&S.loot.named[QUESTITEM4[id]]>0)?'تحویل مأموریت':'مأموریت در حال انجام است')):
     'گرفتن مأموریت')+'</button>'+
    (q.interior===id?'':BTN+'skyEnter4(\''+id+'\')\">⬆️ ورود به '+b.name+'</button>')+
    BTN+'closePanel()\">بستن</button>','skyCity4');
}
window.skyEnter4=function(id){const q=q4();q.interior=id;save();closePanel();
  hero.x=1024;hero.y=1500;hero.face='n';camX=null;camY=null;
  toast('⬆️ وارد '+CITY4.find(v=>v.id===id).name+' شدی.');beep(760)};
window.skyExit4=function(){const q=q4(),b=CITY4.find(v=>v.id===q.interior);
  q.interior='';save();closePanel();
  if(b){hero.x=b.x;hero.y=b.y+170;hero.face='s'}
  camX=null;camY=null;toast('⬇️ از ساختمان بیرون آمدی.')};
/* per-area secret chest + mission */
function chestPanel4(l){
  const q=q4(),key=l.r+'-'+l.a;
  if(q.chests1234[key])return openPanel('<h2>✨ صندوق پنهان</h2><div class="sub">'+
    'این صندوق را قبلاً باز کرده‌ای؛ گنجش «'+l.loot+'» بود.</div>'+
    BTN+'closePanel()\">بستن</button>','skyChest4');
  q.chests1234[key]=1;S.loot=S.loot||{};S.loot.named=S.loot.named||{};
  S.loot.named[l.loot]=(S.loot.named[l.loot]||0)+1;
  const coins=coinGot(250+l.r*120+l.a*60);S.coins=Math.min(999999999,(S.coins||0)+coins);save();hud();beep(990);
  openPanel('<h2>✨ صندوق پنهان '+l.title+'</h2><div class="sub">گنج پنهان «'+
    l.loot+'» و '+fa(coins)+' سکه پیدا کردی.</div>'+
    BTN+'closePanel()\">بستن</button>','skyChest4');
}
function missionPanel4(l){
  const q=q4(),key=l.r+'-'+l.a,kills=q.areaKills1234[key]||0;
  if(q.missions1234[key]==='done')
    return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">✅ تمام شده است.</div>'+
      BTN+'closePanel()\">بستن</button>','skyMission4');
  if(!q.missions1234[key]){q.missions1234[key]='active';save();
    return openPanel('<h2>📜 مأموریت مخفی '+l.title+'</h2><div class="sub">'+
      l.mission+' پاداش: ۴۰۰ سکه و ۲۰۰ تجربه.</div>'+
      BTN+'closePanel()\">بستن</button>','skyMission4')}
  const need=l.r===1&&l.a===1?0:3;
  if(kills<need)return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">'+
    l.mission+' پیشرفت: '+fa(kills)+' از '+fa(need)+'.</div>'+
    BTN+'closePanel()\">بستن</button>','skyMission4');
  q.missions1234[key]='done';S.coins=Math.min(999999999,(S.coins||0)+coinGot(400));gainXp(200);save();hud();beep(990);
  openPanel('<h2>🏆 مأموریت تمام شد</h2><div class="sub">'+l.title+
    ': ۴۰۰ سکه و ۲۰۰ تجربه گرفتی.</div>'+BTN+'closePanel()\">بستن</button>','skyMission4');
}
/* wrappers: near/interact/solid/minimap/kills */
if(typeof findNear==='function'){
  const prevNear4=findNear;
  findNear=function(){
    const q=q4();
    if(scene==='sky'&&CITY4.some(b=>b.id===q.interior)){
      if(hero.y>1380)return{type:'skyExit4',x:1024,y:1560,label:'⬇️ خروج از ساختمان'};
      return{type:'skyCity4Npc',id:q.interior,x:1024,y:860,label:'✋ صحبت با نگهبان ساختمان'};
    }
    if(scene==='sky'&&!q.interior){
      const cand=[];
      if(inCity4())for(const b of CITY4)cand.push({type:'skyCity4Npc',id:b.id,
        x:b.x,y:b.y+40,label:'✋ '+b.npc+' — '+b.name});
      const l=lay4();
      if(l){cand.push({type:'skyChest4',x:l.chest[0],y:l.chest[1]+30,label:'✨ صندوق پنهان '+l.loot});
        const sp=l.ents.find(e=>e.k==='signpost');
        cand.push({type:'skyMission4',x:sp?sp.x:1024,y:sp?sp.y:1420,
          label:'📜 مأموریت مخفی این محدوده'});}
      let best=null,bd=1e9;
      for(const c of cand){const d=dist(hero.x,hero.y,c.x,c.y);
        if(d<bd){bd=d;best=c}}
      const prev=prevNear4();
      if(prev&&dist(hero.x,hero.y,prev.x||hero.x,prev.y||hero.y)<bd)return prev;
      return bd<250?best:prev;
    }
    return prevNear4();
  };
}
if(typeof interact==='function'){
  const prevInteract4=interact;
  interact=function(){
    if(scene==='sky'&&!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='skyCity4Npc'){hero.actionT=.45;beep(700);return skyCity4Panel(n.id)}
      if(n&&n.type==='skyExit4'){hero.actionT=.45;beep(700);return skyExit4()}
      if(n&&n.type==='skyChest4'){hero.actionT=.45;beep(880);return chestPanel4(lay4())}
      if(n&&n.type==='skyMission4'){hero.actionT=.45;beep(700);return missionPanel4(lay4())}
    }
    return prevInteract4();
  };
}
if(typeof solidAt==='function'){
  const prevSolid4=solidAt;
  solidAt=function(px,py){
    const q=q4();
    if(scene==='sky'&&CITY4.some(b=>b.id===q.interior)){
      if(px<470||px>1578||py<360||py>1660)return true;
      if(dist(px,py,1024,870)<42)return true;
      for(const it of[[700,700],[1340,700],[1024,560]])
        if(dist(px,py,it[0],it[1])<78)return true;
      return false;
    }
    if(scene==='sky'&&!q.interior){
      if(inCity4())for(const b of CITY4)
        if(px>b.x-104&&px<b.x+104&&py>b.y-150&&py<b.y-6)return true;
      const l=lay4();
      if(l){
        for(const e of l.ents)if(dist(px,py,e.x,e.y)<e.r*.72)return true;
        for(const w of l.walls)
          if(segDist4(px,py,[w.x1,w.y1],[w.x2,w.y2])<w.w*.72)return true;
        for(const hz of l.hazards){
          const dx=(px-hz.x)/hz.rx,dy=(py-hz.y)/hz.ry;
          if(dx*dx+dy*dy<1&&!nearPath4(l,px,py,86))return true;
        }
      }
    }
    return prevSolid4(px,py);
  };
}
if(typeof battleVictoryHooks==='function'){
  const prevHook4=battleVictoryHooks;
  battleVictoryHooks=function(mob,ee){
    try{prevHook4(mob,ee)}catch(e){}
    if(mob&&mob.sky){const q=q4(),key=mob.sky.r+'-'+mob.sky.a;
      q.areaKills1234[key]=(q.areaKills1234[key]||0)+1;save()}
  };
}
if(typeof drawMini==='function'){
  const prevMini4=drawMini;
  drawMini=function(){
    prevMini4();
    if(scene!=='sky')return;
    const l=lay4();if(!l)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    m.fillStyle='rgba(44,33,69,.92)';m.fillRect(10,196,280,30);
    m.fillStyle='#ffe9a8';m.font='900 15px Vazirmatn,Tahoma';m.textAlign='center';
    m.fillText(l.title,150,217);
    m.fillStyle='#ffd75e';m.beginPath();
    m.arc(30+l.chest[0]/2048*240,36+l.chest[1]/2027*196,6,0,7);m.fill();
  };
}
window.__skyLayouts1234={regions:[1,2],areas:8,uniqueTitles:L1234.map(l=>l.title),
  traversals:L1234.map(l=>l.trav),cityBuildings:9,cityExtraBuildings:CITY4.length,
  distinctSpeciesBodies:8,secretChests:8,areaMissions:8,
  remainingRegions:[3,4,5,6],extraButton:false,newSql:false};
})();

/* ===== v1235 sky archipelago unique layouts regions 3-4 (item4):
   handcrafted layout/landmarks/traversal for all 8 areas of the
   crystal island and the sky-fire island, distinct monster
   bodies per species, per-area secret chest + mission, mini-boss
   in areas 2-3 and region boss in area 4. Orbit/access/hidden
   class/sky city/regions1-2 preserved. Remaining regions 5-6. */
(function(){
'use strict';
function q5(){const q=S.sky1233;if(!q.region)q.region=1;if(!q.area)q.area=1;
  if(!q.chests1234||typeof q.chests1234!=='object')q.chests1234={};
  if(!q.areaKills1234||typeof q.areaKills1234!=='object')q.areaKills1234={};
  if(!q.missions1234||typeof q.missions1234!=='object')q.missions1234={};
  return q}
const L1235=[
{r:3,a:1,title:'باغ بلور — مارپیچ بلورها تا قلب باغ',trav:'مارپیچ میان خوشه‌های بلور',
 path:[[1024,1560],[560,1420],[560,860],[900,660],[1490,660],[1490,1120],[1150,1280],[1024,1013]],
 hazards:[{k:'crystalpool',x:760,y:1120,rx:190,ry:95},{k:'crystalpool',x:1290,y:900,rx:190,ry:95}],
 walls:[],
 ents:[{k:'crystal',x:760,y:820,r:58,t:'خوشهٔ بلور بنفش'},{k:'crystal',x:1290,y:1240,r:58,t:'خوشهٔ بلور آبی'},
  {k:'crystal',x:1024,y:820,r:50,t:'بلور قلب باغ'},{k:'flowers',x:420,y:1180,r:62,t:'گل‌های بلوری'},
  {k:'flowers',x:1630,y:900,r:62,t:'گل‌های آینه‌ای'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو باغ بلور'}],
 mobs:[[700,1420],[420,1013],[760,660],[1350,780],[1630,1240],[900,1240]],boss:null,
 chest:[1630,900],loot:'خندق‌بان',mission:'سه هیولای باغ بلور را شکست بده.'},
{r:3,a:2,title:'غار آینهٔ آسمان — هزارتوی آینه‌ها',trav:'هزارتوی دیوار آینه‌ای با شکاف‌های یکی‌درمیان',
 path:[[1024,1560],[1024,1360],[620,1360],[620,1140],[1420,1140],[1420,900],[620,900],[620,660],[1024,560]],
 hazards:[{k:'mirrorfloor',x:1024,y:1250,rx:300,ry:70},{k:'mirrorfloor',x:1024,y:780,rx:300,ry:70}],
 walls:[{x1:800,y1:1250,x2:1600,y2:1250,w:34},{x1:460,y1:1020,x2:1240,y2:1020,w:34},
  {x1:800,y1:780,x2:1600,y2:780,w:34}],
 ents:[{k:'mirror',x:1490,y:1360,r:56,t:'آینهٔ بزرگ غار'},{k:'mirror',x:560,y:1020,r:56,t:'آینهٔ شکسته'},
  {k:'crystal',x:1490,y:660,r:54,t:'بلور سقف غار'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو غار آینه'}],
 mobs:[[760,1420],[1290,1360],[860,1140],[1190,900],[860,660],[1290,660]],boss:[1024,560],
 chest:[1490,1360],loot:'پولاد‌زاد',mission:'سه هیولای غار آینه را شکست بده.'},
{r:3,a:3,title:'دریاچهٔ شناور — سنگ‌های روی آب آسمان',trav:'پرش روی سنگ‌های شناور دریاچه',
 path:[[1024,1560],[860,1380],[700,1200],[900,1030],[1190,880],[1350,720],[1024,560]],
 hazards:[{k:'lake',x:1024,y:1013,rx:780,ry:350}],
 walls:[],
 ents:[{k:'dock',x:560,y:1420,r:66,t:'اسکلهٔ دریاچهٔ شناور'},{k:'dock',x:1490,y:620,r:66,t:'اسکلهٔ شمالی'},
  {k:'flowers',x:420,y:760,r:60,t:'نیلوفرهای شناور'},{k:'crystal',x:1630,y:1240,r:54,t:'بلور ساحل دریاچه'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو دریاچهٔ شناور'}],
 mobs:[[420,1380],[1490,1360],[560,660],[1630,700],[760,1420],[1290,620]],boss:[1024,560],
 chest:[420,760],loot:'استخوان‌گشا',mission:'سه هیولای دریاچهٔ شناور را شکست بده.'},
{r:3,a:4,title:'تالار ملکهٔ بلور — تخت و ستون‌های آینه',trav:'راهروی مرکزی میان ستون‌های بلور تا تخت ملکه',
 path:[[1024,1560],[1024,1300],[1024,1080],[1024,860],[1024,680]],
 hazards:[{k:'mirrorfloor',x:620,y:1013,rx:230,ry:330},{k:'mirrorfloor',x:1430,y:1013,rx:230,ry:330}],
 walls:[{x1:460,y1:1300,x2:860,y2:1300,w:36},{x1:1190,y1:1300,x2:1590,y2:1300,w:36},
  {x1:460,y1:700,x2:860,y2:700,w:36},{x1:1190,y1:700,x2:1590,y2:700,w:36}],
 ents:[{k:'throne',x:1024,y:520,r:92,t:'تخت ملکهٔ بلور پنهان'},{k:'pillar',x:760,y:1080,r:44,t:'ستون بلور غربی'},
  {k:'pillar',x:1290,y:1080,r:44,t:'ستون بلور شرقی'},{k:'pillar',x:760,y:860,r:44,t:'ستون آینهٔ غربی'},
  {k:'pillar',x:1290,y:860,r:44,t:'ستون آینهٔ شرقی'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو تالار ملکه'}],
 mobs:[[700,1420],[1350,1420],[860,1180],[1190,1180],[860,760],[1190,760]],boss:[1024,640],
 chest:[560,1420],loot:'گوزن‌فرمانروا',mission:'سه هیولای تالار ملکه را شکست بده.'},
{r:4,a:1,title:'دشت اخگر — دهانه‌های آتش و سنگ‌های سوخته',trav:'مسیر موج‌دار میان دهانه‌های اخگر',
 path:[[1024,1560],[700,1400],[1350,1240],[700,1080],[1350,920],[1024,700]],
 hazards:[{k:'ember',x:1024,y:1320,rx:210,ry:100},{k:'ember',x:560,y:920,rx:200,ry:100},
  {k:'ember',x:1490,y:1080,rx:200,ry:100},{k:'ember',x:1024,y:840,rx:190,ry:90}],
 walls:[],
 ents:[{k:'vent',x:560,y:1240,r:52,t:'دهانهٔ اخگر غربی'},{k:'vent',x:1490,y:760,r:52,t:'دهانهٔ اخگر شرقی'},
  {k:'rock',x:420,y:760,r:56,t:'سنگ سوختهٔ کهن'},{k:'rock',x:1630,y:1400,r:56,t:'سنگ خورشید'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو دشت اخگر'}],
 mobs:[[860,1400],[1190,1240],[860,1080],[1190,920],[760,760],[1290,700]],boss:null,
 chest:[1630,1400],loot:'عنکبوت‌سرا',mission:'سه هیولای دشت اخگر را شکست بده.'},
{r:4,a:2,title:'کورهٔ خورشید — حلقهٔ دور کورهٔ آسمانی',trav:'حلقهٔ سنگی دور کورهٔ خورشید',
 path:[[1024,1560],[1024,1400],[700,1280],[620,1013],[760,760],[1024,660],[1290,760],[1430,1013],[1350,1280],[1024,1400]],
 hazards:[{k:'lava',x:1024,y:1013,rx:300,ry:260}],
 walls:[],
 ents:[{k:'forge',x:1024,y:1013,r:110,t:'کورهٔ خورشید آسمانی'},{k:'pillar',x:560,y:700,r:46,t:'ستون آتش غربی'},
  {k:'pillar',x:1490,y:700,r:46,t:'ستون آتش شرقی'},{k:'rock',x:560,y:1400,r:54,t:'تودهٔ سنگ مذاب'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو کورهٔ خورشید'}],
 mobs:[[760,1400],[1290,1400],[560,1013],[1490,1013],[760,660],[1290,660]],boss:[1024,560],
 chest:[560,1400],loot:'قمر‌مرزبان',mission:'سه هیولای کورهٔ خورشید را شکست بده.'},
{r:4,a:3,title:'پل گدازهٔ شناور — سنگ‌های روی رود آتش',trav:'پرش روی سنگ‌های شناور رود گدازه',
 path:[[1024,1560],[840,1380],[680,1200],[880,1040],[1170,900],[1360,740],[1024,560]],
 hazards:[{k:'lava',x:1024,y:1013,rx:840,ry:200}],
 walls:[],
 ents:[{k:'pillar',x:560,y:700,r:48,t:'ستون پل گدازه'},{k:'pillar',x:1490,y:1320,r:48,t:'ستون جنوبی پل'},
  {k:'vent',x:420,y:1240,r:50,t:'دهانهٔ کنار رود آتش'},{k:'rock',x:1630,y:760,r:54,t:'ابسیدین آسمانی'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو پل گدازه'}],
 mobs:[[640,1420],[1400,1420],[640,660],[1400,660],[860,760],[1190,1240]],boss:[1024,560],
 chest:[1630,760],loot:'جنگل‌چین',mission:'سه هیولای پل گدازه را شکست بده.'},
{r:4,a:4,title:'آشیانهٔ ققنوس — صعود مارپیچ تا آشیانه',trav:'صعود مارپیچ دور کوه آتش تا آشیانهٔ ققنوس',
 path:[[1024,1560],[1400,1420],[1560,1080],[1290,820],[760,760],[560,1013],[760,1240],[1024,1120],[1024,900],[1024,720]],
 hazards:[{k:'lava',x:1024,y:1013,rx:520,ry:400}],
 walls:[],
 ents:[{k:'nest5',x:1024,y:600,r:98,t:'آشیانهٔ ققنوس خاکستر آسمانی'},{k:'vent',x:420,y:700,r:50,t:'دهانهٔ غربی کوه آتش'},
  {k:'vent',x:1630,y:700,r:50,t:'دهانهٔ شرقی کوه آتش'},{k:'rock',x:560,y:1420,r:54,t:'سنگ پر ققنوس'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو آشیانهٔ ققنوس'}],
 mobs:[[1400,1280],[1560,900],[1400,660],[700,660],[560,1240],[760,1400]],boss:[1024,720],
 chest:[560,1420],loot:'وال‌نیزه',mission:'سه هیولای آشیانهٔ ققنوس را شکست بده.'},
];
function lay5(){const q=q5();return L1235.find(l=>l.r===q.region&&l.a===q.area)||null}
const prevMobPos5=window.__skyMobPos1234,prevBossPos5=window.__skyBossPos1234;
window.__skyMobPos1234=function(r,a){const l=L1235.find(v=>v.r===r&&v.a===a);
  return l?l.mobs:(prevMobPos5?prevMobPos5(r,a):null)};
window.__skyBossPos1234=function(r,a){const l=L1235.find(v=>v.r===r&&v.a===a);
  return l&&l.boss?l.boss:(prevBossPos5?prevBossPos5(r,a):null)};
function segDist5(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/((dx*dx+dy*dy)||1)));
  return dist(px,py,a[0]+dx*t,a[1]+dy*t)}
function nearPath5(l,px,py,w){for(let i=0;i<l.path.length-1;i++)
  if(segDist5(px,py,l.path[i],l.path[i+1])<w)return true;return false}
/* distinct species bodies: butterfly/lizard/spider/frog,
   ember-beetle/fire-falcon/lava-snake/sun-deer */
const prevSpecies5=window.__skySpecies1234;
window.__skySpecies1234=function(m){
  if(prevSpecies5)prevSpecies5(m);
  const key=(m.r||1)+'-'+(m.mi%4);x.lineCap='round';
  if(key==='3-0'){ /* crystal butterfly wings + antennae */
    for(const s of[-1,1]){x.fillStyle='rgba(201,184,255,.9)';
      x.beginPath();x.ellipse(s*58,-66,52,30,s*.7,0,7);x.fill();
      x.fillStyle='rgba(125,232,255,.85)';
      x.beginPath();x.ellipse(s*48,-18,40,24,s*-.5,0,7);x.fill();
      x.strokeStyle='#2c2145';x.lineWidth=5;x.beginPath();
      x.moveTo(s*8,-104);x.quadraticCurveTo(s*30,-140,s*44,-146);x.stroke();
      x.fillStyle='#ffd75e';x.beginPath();x.arc(s*46,-148,7,0,7);x.fill()}
  }else if(key==='3-1'){ /* mirror lizard crest + long tail */
    x.fillStyle='#7de8ff';for(let i=0;i<4;i++){x.beginPath();
      x.moveTo(-16+i*11,-104);x.lineTo(-10+i*11,-134);x.lineTo(-4+i*11,-104);x.fill()}
    x.strokeStyle='#3a8ea8';x.lineWidth=15;x.beginPath();
    x.moveTo(34,18);x.quadraticCurveTo(96,40,104,-8);x.stroke();
    x.fillStyle='#e8fbff';x.beginPath();x.ellipse(0,-62,12,18,0,0,7);x.fill();
  }else if(key==='3-2'){ /* star spider eight legs */
    x.strokeStyle='#2c2145';x.lineWidth=8;
    for(const s of[-1,1])for(let j=0;j<4;j++){x.beginPath();
      x.moveTo(s*30,-44+j*22);
      x.quadraticCurveTo(s*78,-58+j*26,s*92,-18+j*24);x.stroke()}
    x.fillStyle='#c9b8ff';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',0,-30);
  }else if(key==='3-3'){ /* cloud frog eye stalks + webbed feet */
    for(const s of[-1,1]){x.strokeStyle='#3a7a4a';x.lineWidth=8;x.beginPath();
      x.moveTo(s*16,-96);x.lineTo(s*24,-126);x.stroke();
      x.fillStyle='#fff';x.beginPath();x.arc(s*26,-132,14,0,7);x.fill();
      x.fillStyle='#2c2145';x.beginPath();x.arc(s*26,-132,6,0,7);x.fill();
      x.fillStyle='#6fae7a';x.beginPath();
      x.ellipse(s*52,34,30,13,s*.4,0,7);x.fill()}
    x.strokeStyle='#2c5c38';x.lineWidth=5;x.beginPath();
    x.arc(0,-66,20,.3,Math.PI-.3);x.stroke();
  }else if(key==='4-0'){ /* ember beetle shell + horn */
    x.fillStyle='#5a2a1a';x.beginPath();x.ellipse(0,-34,54,44,0,Math.PI,0);x.fill();
    x.strokeStyle='#ff9a4a';x.lineWidth=5;for(const s of[-26,0,26]){x.beginPath();
      x.moveTo(s,-74);x.lineTo(s,-30);x.stroke()}
    x.strokeStyle='#2c1a12';x.lineWidth=10;x.beginPath();
    x.moveTo(0,-96);x.quadraticCurveTo(4,-140,26,-152);x.stroke();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(28,-154,8,0,7);x.fill();
  }else if(key==='4-1'){ /* fire falcon crest + talons */
    x.fillStyle='#c94a2a';for(let i=0;i<3;i++){x.beginPath();
      x.moveTo(-14+i*14,-102);x.lineTo(-6+i*14,-140);x.lineTo(4+i*14,-102);x.fill()}
    x.fillStyle='#ffd75e';x.beginPath();x.moveTo(-9,-78);
    x.quadraticCurveTo(0,-54,13,-70);x.quadraticCurveTo(2,-63,-4,-70);x.fill();
    x.strokeStyle='#e8a03a';x.lineWidth=6;
    for(const s of[-1,1])for(let j=-1;j<2;j++){x.beginPath();
      x.moveTo(s*24,42);x.lineTo(s*24+j*9,60);x.stroke()}
  }else if(key==='4-2'){ /* lava snake coils + ember hood */
    x.strokeStyle='#8a3a1e';x.lineWidth=16;for(let i=0;i<3;i++){x.beginPath();
      x.ellipse(0,28-i*14,46-i*9,16,0,0,7);x.stroke()}
    x.fillStyle='#a84a22';x.beginPath();x.ellipse(0,-80,38,46,0,0,7);x.fill();
    x.strokeStyle='#ffd75e';x.lineWidth=5;x.beginPath();
    x.moveTo(-8,-58);x.lineTo(0,-42);x.lineTo(8,-58);x.stroke();
  }else if(key==='4-3'){ /* sun deer antlers + ears */
    x.strokeStyle='#8a6238';x.lineWidth=8;
    for(const s of[-1,1]){x.beginPath();x.moveTo(s*18,-100);
      x.quadraticCurveTo(s*44,-142,s*38,-176);x.stroke();
      x.beginPath();x.moveTo(s*34,-138);x.lineTo(s*62,-150);x.stroke();
      x.beginPath();x.moveTo(s*40,-162);x.lineTo(s*66,-168);x.stroke();
      x.fillStyle='#c9a86a';x.beginPath();
      x.ellipse(s*36,-92,20,10,s*.7,0,7);x.fill()}
    x.fillStyle='#e8d8b8';x.beginPath();x.ellipse(0,-58,13,20,0,0,7);x.fill();
  }
};
function drawEnt5(e){
  const bob=Math.sin(T*1.4+e.x*.01)*2;shadow(e.x,e.y+6,e.r*.95);
  const k=e.k;
  if(k==='crystal'){for(let i=0;i<5;i++){const px=e.x-46+i*23,ph=76+((i*41)%84);
      x.fillStyle=['#b08ae8','#7de8ff','#c9b8ff','#8ad8ff','#e8b8ff'][i];
      x.beginPath();x.moveTo(px-15,e.y);x.lineTo(px,e.y-ph+bob);
      x.lineTo(px+15,e.y);x.closePath();x.fill();
      x.fillStyle='rgba(255,255,255,.55)';x.beginPath();
      x.moveTo(px,e.y-ph+bob);x.lineTo(px+6,e.y-24);x.lineTo(px-5,e.y-24);
      x.closePath();x.fill()}
  }else if(k==='mirror'){x.fillStyle='#8d94a6';rr(e.x-58,e.y-196,116,200,16);x.fill();
    x.fillStyle='#bfefff';rr(e.x-46,e.y-184,92,176,12);x.fill();
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=7;
    x.beginPath();x.moveTo(e.x-34,e.y-40);x.lineTo(e.x+22,e.y-168);x.stroke();
    x.beginPath();x.moveTo(e.x-6,e.y-24);x.lineTo(e.x+38,e.y-120);x.stroke();
    x.fillStyle='#ffd75e';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x,e.y-206+bob);
  }else if(k==='dock'){x.fillStyle='#7a5230';rr(e.x-96,e.y-26,192,40,8);x.fill();
    x.strokeStyle='#5e4022';x.lineWidth=6;
    for(const s of[-70,-24,24,70]){x.beginPath();
      x.moveTo(e.x+s,e.y-24);x.lineTo(e.x+s,e.y+34);x.stroke()}
    x.fillStyle='#8a6238';rr(e.x-10,e.y-120,20,100,7);x.fill();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(e.x,e.y-134+bob,14,0,7);x.fill();
  }else if(k==='throne'){x.fillStyle='#5a3a8e';rr(e.x-86,e.y-30,172,38,10);x.fill();
    x.fillStyle='#7a52b8';rr(e.x-70,e.y-220,140,196,18);x.fill();
    x.fillStyle='#b08ae8';rr(e.x-70,e.y-220,44,196,18);x.fill();
    for(const s of[-58,0,58]){x.fillStyle='#7de8ff';x.beginPath();
      x.moveTo(e.x+s-16,e.y-216);x.lineTo(e.x+s,e.y-300+bob);
      x.lineTo(e.x+s+16,e.y-216);x.closePath();x.fill()}
    x.fillStyle='#ffd75e';x.font='900 44px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('♛',e.x,e.y-120+bob);
  }else if(k==='pillar'){x.fillStyle='#8d94a6';rr(e.x-34,e.y-210,68,214,10);x.fill();
    x.fillStyle='#a8aec0';rr(e.x-34,e.y-210,24,214,10);x.fill();
    x.fillStyle='#4a3a6b';rr(e.x-48,e.y-238,96,34,10);x.fill();
    x.fillStyle='#7de8ff';x.beginPath();x.arc(e.x,e.y-258+bob,12,0,7);x.fill();
  }else if(k==='vent'){x.fillStyle='#4a2a1e';x.beginPath();
    x.moveTo(e.x-72,e.y);x.lineTo(e.x-30,e.y-96);x.lineTo(e.x+30,e.y-96);
    x.lineTo(e.x+72,e.y);x.closePath();x.fill();
    x.fillStyle='#ff7a2a';x.beginPath();
    x.ellipse(e.x,e.y-96,30,13,0,0,7);x.fill();
    x.fillStyle='rgba(255,180,90,.85)';
    for(let i=0;i<4;i++){x.beginPath();
      x.arc(e.x-18+i*12,e.y-120-((T*40+i*26)%70),7-i,0,7);x.fill()}
  }else if(k==='forge'){x.fillStyle='#5a3a2a';rr(e.x-104,e.y-150,208,156,14);x.fill();
    x.fillStyle='#7a4a32';rr(e.x-104,e.y-150,58,156,14);x.fill();
    x.fillStyle='#2c1a12';rr(e.x-52,e.y-104,104,110,40);x.fill();
    x.fillStyle='#ff9a2a';x.beginPath();
    x.ellipse(e.x,e.y-52+bob,40,48,0,0,7);x.fill();
    x.fillStyle='#ffd75e';x.beginPath();
    x.ellipse(e.x,e.y-40+bob,22,32,0,0,7);x.fill();
    x.fillStyle='#8d94a6';rr(e.x-24,e.y-252,48,108,10);x.fill();
    x.fillStyle='rgba(240,240,240,.75)';
    for(let i=0;i<3;i++){x.beginPath();
      x.arc(e.x-14+i*14,e.y-272-((T*34+i*30)%80),13+i*4,0,7);x.fill()}
  }else if(k==='rock'){x.fillStyle='#4a3428';x.beginPath();
    x.moveTo(e.x-66,e.y);x.lineTo(e.x-40,e.y-92);x.lineTo(e.x+6,e.y-128);
    x.lineTo(e.x+58,e.y-72);x.lineTo(e.x+68,e.y);x.closePath();x.fill();
    x.strokeStyle='#ff9a4a';x.lineWidth=5;x.beginPath();
    x.moveTo(e.x-30,e.y-20);x.lineTo(e.x-4,e.y-78);x.lineTo(e.x+26,e.y-34);x.stroke();
  }else if(k==='nest5'){x.strokeStyle='#6b3a1e';x.lineWidth=19;
    x.beginPath();x.ellipse(e.x,e.y-16,112,48,0,0,7);x.stroke();
    x.strokeStyle='#a85a22';x.lineWidth=12;
    x.beginPath();x.ellipse(e.x,e.y-28,92,37,0,0,7);x.stroke();
    x.fillStyle='#ffe9c9';for(const s of[-38,0,38]){x.beginPath();
      x.ellipse(e.x+s,e.y-42+bob,25,34,0,0,7);x.fill()}
    x.fillStyle='#ff9a2a';for(const s of[-70,70]){x.beginPath();
      x.moveTo(e.x+s,e.y-30);x.quadraticCurveTo(e.x+s*1.15,e.y-110+bob,e.x+s*.8,e.y-140);
      x.quadraticCurveTo(e.x+s*.55,e.y-80,e.x+s*.6,e.y-30);x.fill()}
  }else if(k==='flowers'){x.fillStyle='#3a2c50';x.beginPath();
    x.ellipse(e.x,e.y,80,38,0,0,7);x.fill();
    for(let i=0;i<14;i++){const fx=e.x-62+(i*37)%124,fy=e.y-16+(i*23)%32;
      x.fillStyle=['#c9b8ff','#7de8ff','#ff8ab0','#ffd75e'][i%4];
      x.beginPath();x.arc(fx,fy+bob,8,0,7);x.fill()}
  }else if(k==='signpost'){x.fillStyle='#6b4a2a';rr(e.x-6,e.y-92,12,96,4);x.fill();
    x.fillStyle='#a87c4c';rr(e.x-66,e.y-140,132,54,8);x.fill();
    x.fillStyle='#fff3d0';x.font='900 25px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('مأموریت',e.x,e.y-104);
  }
  if(e.t&&dist(hero.x,hero.y,e.x,e.y)<700)
    label(e.x,e.y-(k==='throne'?340:k==='forge'?300:236),e.t,'#e6dcff',20,true);
}
function drawLayout5(l){
  const fire=l.r===4;
  for(const hz of l.hazards){
    x.fillStyle=hz.k==='lava'?'#a83a12':hz.k==='ember'?'#6e2c14':
      hz.k==='lake'?'#4a8ec9':hz.k==='mirrorfloor'?'#8ab8d8':'#5a4a9e';
    x.beginPath();x.ellipse(hz.x,hz.y,hz.rx,hz.ry,0,0,7);x.fill();
    x.strokeStyle=hz.k==='lava'||hz.k==='ember'?'rgba(255,180,90,.8)':
      'rgba(232,251,255,.75)';x.lineWidth=5;
    for(let i=0;i<5;i++){x.beginPath();
      x.ellipse(hz.x-hz.rx*.55+i*hz.rx*.27,
        hz.y+Math.sin(T*2+i)*8,Math.min(52,hz.rx*.2),12,0,0,7);x.stroke()}
    if(hz.k==='lava'||hz.k==='ember'){x.fillStyle='#ffd75e';
      for(let i=0;i<6;i++){x.beginPath();
        x.arc(hz.x-hz.rx*.6+((i*97)%Math.max(2,hz.rx*1.2)),
          hz.y-hz.ry*.4+((i*53)%Math.max(2,hz.ry*.8)),6,0,7);x.fill()}}
  }
  /* traversal ribbon: crystal cobble / ember stone, corridor open */
  x.strokeStyle=fire?'rgba(201,150,100,.95)':'rgba(190,176,220,.95)';
  x.lineCap='round';x.lineJoin='round';x.lineWidth=76;
  x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle=fire?'rgba(168,112,72,.95)':'rgba(150,132,196,.95)';
  x.lineWidth=56;x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.fillStyle=fire?'#e8c9a0':'#e6dcff';
  for(const p of l.path){x.beginPath();x.ellipse(p[0],p[1],30,17,0,0,7);x.fill()}
  for(const w of l.walls){
    x.strokeStyle=fire?'#6e4a3a':'#7d8aa8';x.lineWidth=w.w+24;x.lineCap='round';
    x.beginPath();x.moveTo(w.x1,w.y1);x.lineTo(w.x2,w.y2);x.stroke();
    x.strokeStyle=fire?'#9a6a4e':'#bfefff';x.lineWidth=w.w;
    x.beginPath();x.moveTo(w.x1,w.y1-14);x.lineTo(w.x2,w.y2-14);x.stroke();
    x.fillStyle=fire?'#ff9a4a':'#e8fbff';
    const n=Math.floor(dist(w.x1,w.y1,w.x2,w.y2)/72);
    for(let i=0;i<=n;i++){x.beginPath();
      x.arc(w.x1+(w.x2-w.x1)*i/(n||1),w.y1+(w.y2-w.y1)*i/(n||1)-32,7,0,7);x.fill()}
  }
  const sorted=[...l.ents].sort((a,b)=>a.y-b.y);
  for(const e of sorted)drawEnt5(e);
  const q=q5(),key=l.r+'-'+l.a;
  shadow(l.chest[0],l.chest[1]+46,44);
  x.fillStyle=q.chests1234[key]?'#6d5a44':'#7a5230';
  rr(l.chest[0]-40,l.chest[1]+6,80,44,8);x.fill();
  x.fillStyle='#ffd75e';rr(l.chest[0]-8,l.chest[1]+20,16,20,4);x.fill();
  if(dist(hero.x,hero.y,l.chest[0],l.chest[1])<560)
    label(l.chest[0],l.chest[1]-16,'✨ صندوق پنهان '+l.loot,'#ffd75e',19,true);
  label(1024,196,'✦ '+l.title,'#ffffff',22,true);
  label(1024,238,l.trav,'#ffe9a8',19,true);
}
const prevArch5=window.__skyArchDraw1233;
window.__skyArchDraw1233=function(cam){
  const l=lay5();if(l)drawLayout5(l);
  if(prevArch5)prevArch5(cam);
};
function chestPanel5(l){
  const q=q5(),key=l.r+'-'+l.a;
  if(q.chests1234[key])return openPanel('<h2>✨ صندوق پنهان</h2><div class="sub">'+
    'این صندوق را قبلاً باز کرده‌ای؛ گنجش «'+l.loot+'» بود.</div>'+
    BTN+'closePanel()">بستن</button>','skyChest5');
  q.chests1234[key]=1;S.loot=S.loot||{};S.loot.named=S.loot.named||{};
  S.loot.named[l.loot]=(S.loot.named[l.loot]||0)+1;
  const coins=coinGot(250+l.r*120+l.a*60);S.coins=Math.min(999999999,(S.coins||0)+coins);save();hud();beep(990);
  openPanel('<h2>✨ صندوق پنهان '+l.title+'</h2><div class="sub">گنج پنهان «'+
    l.loot+'» و '+fa(coins)+' سکه پیدا کردی.</div>'+
    BTN+'closePanel()">بستن</button>','skyChest5');
}
function missionPanel5(l){
  const q=q5(),key=l.r+'-'+l.a,kills=q.areaKills1234[key]||0;
  if(q.missions1234[key]==='done')
    return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">✅ تمام شده است.</div>'+
      BTN+'closePanel()">بستن</button>','skyMission5');
  if(!q.missions1234[key]){q.missions1234[key]='active';save();
    return openPanel('<h2>📜 مأموریت مخفی '+l.title+'</h2><div class="sub">'+
      l.mission+' پاداش: ۴۰۰ سکه و ۲۰۰ تجربه.</div>'+
      BTN+'closePanel()">بستن</button>','skyMission5')}
  if(kills<3)return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">'+
    l.mission+' پیشرفت: '+fa(kills)+' از ۳.</div>'+
    BTN+'closePanel()">بستن</button>','skyMission5');
  q.missions1234[key]='done';S.coins=Math.min(999999999,(S.coins||0)+coinGot(400));gainXp(200);save();hud();beep(990);
  openPanel('<h2>🏆 مأموریت تمام شد</h2><div class="sub">'+l.title+
    ': ۴۰۰ سکه و ۲۰۰ تجربه گرفتی.</div>'+BTN+'closePanel()">بستن</button>','skyMission5');
}
if(typeof findNear==='function'){
  const prevNear5=findNear;
  findNear=function(){
    const q=q5(),l=lay5();
    if(scene==='sky'&&!q.interior&&l){
      const sp=l.ents.find(e=>e.k==='signpost');
      const cand=[{type:'skyChest5',x:l.chest[0],y:l.chest[1]+30,
          label:'✨ صندوق پنهان '+l.loot},
        {type:'skyMission5',x:sp?sp.x:1024,y:sp?sp.y:1420,
          label:'📜 مأموریت مخفی این محدوده'}];
      let best=null,bd=1e9;
      for(const c of cand){const d=dist(hero.x,hero.y,c.x,c.y);
        if(d<bd){bd=d;best=c}}
      const prev=prevNear5();
      if(prev&&dist(hero.x,hero.y,prev.x||hero.x,prev.y||hero.y)<bd)return prev;
      return bd<250?best:prev;
    }
    return prevNear5();
  };
}
if(typeof interact==='function'){
  const prevInteract5=interact;
  interact=function(){
    if(scene==='sky'&&!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='skyChest5'){hero.actionT=.45;beep(880);return chestPanel5(lay5())}
      if(n&&n.type==='skyMission5'){hero.actionT=.45;beep(700);return missionPanel5(lay5())}
    }
    return prevInteract5();
  };
}
if(typeof solidAt==='function'){
  const prevSolid5=solidAt;
  solidAt=function(px,py){
    const q=q5();
    if(scene==='sky'&&!q.interior){
      const l=lay5();
      if(l){
        for(const e of l.ents)if(dist(px,py,e.x,e.y)<e.r*.72)return true;
        for(const w of l.walls)
          if(segDist5(px,py,[w.x1,w.y1],[w.x2,w.y2])<w.w*.72)return true;
        for(const hz of l.hazards){
          const dx=(px-hz.x)/hz.rx,dy=(py-hz.y)/hz.ry;
          if(dx*dx+dy*dy<1&&!nearPath5(l,px,py,86))return true;
        }
      }
    }
    return prevSolid5(px,py);
  };
}
if(typeof drawMini==='function'){
  const prevMini5=drawMini;
  drawMini=function(){
    prevMini5();
    if(scene!=='sky')return;
    const l=lay5();if(!l)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    m.strokeStyle='rgba(255,233,168,.9)';m.lineWidth=4;m.lineCap='round';
    m.beginPath();
    l.path.forEach((p,i)=>{const px=30+p[0]/2048*240,py=36+p[1]/2027*196;
      if(i)m.lineTo(px,py);else m.moveTo(px,py)});
    m.stroke();
    if(l.boss){m.fillStyle='#ff5a5a';m.beginPath();
      m.arc(30+l.boss[0]/2048*240,36+l.boss[1]/2027*196,7,0,7);m.fill();
      m.strokeStyle='#fff';m.lineWidth=2;m.stroke()}
    m.fillStyle='rgba(44,33,69,.94)';m.fillRect(6,194,288,32);
    m.fillStyle='#ffe9a8';m.font='900 17px Vazirmatn,Tahoma';m.textAlign='center';
    m.fillText(l.title,150,216);
    m.fillStyle='#ffd75e';m.beginPath();
    m.arc(30+l.chest[0]/2048*240,36+l.chest[1]/2027*196,6,0,7);m.fill();
  };
}
window.__skyLayouts1235={regions:[3,4],areas:8,
  uniqueTitles:L1235.map(l=>l.title),traversals:L1235.map(l=>l.trav),
  distinctSpeciesBodies:8,secretChests:8,areaMissions:8,
  remainingRegions:[5,6],extraButton:false,newSql:false};
})();

/* ===== v1236 sky archipelago unique layouts regions 5-6 (item4):
   moon island + star-crown island, all 8 areas handcrafted,
   hidden boss arena of the secret king, distinct species bodies,
   per-area secret chest + mission + top loot, balance lv60-100
   (secret king lv100). Item4 repo complete; live proof owed.
   Orbit/access/hidden class/sky city/regions1-4 preserved. ===== */
(function(){
'use strict';
function q6(){const q=S.sky1233;if(!q.region)q.region=1;if(!q.area)q.area=1;
  if(!q.chests1234||typeof q.chests1234!=='object')q.chests1234={};
  if(!q.areaKills1234||typeof q.areaKills1234!=='object')q.areaKills1234={};
  if(!q.missions1234||typeof q.missions1234!=='object')q.missions1234={};
  return q}
const L1236=[
{r:5,a:1,title:'بیشهٔ مهتاب — هلال درختان ماه',trav:'مسیر هلالی میان درختان مهتاب و برکه‌های مه',
 path:[[1024,1560],[620,1440],[520,1080],[760,820],[1240,760],[1520,980],[1400,1300],[1024,1180]],
 hazards:[{k:'mist',x:1024,y:1013,rx:300,ry:180},{k:'mist',x:700,y:1280,rx:170,ry:80}],
 walls:[],
 ents:[{k:'moontree',x:420,y:760,r:62,t:'درخت مهتاب غربی'},{k:'moontree',x:1630,y:760,r:62,t:'درخت مهتاب شرقی'},
  {k:'moonstone',x:1024,y:620,r:54,t:'سنگ ماه بیشه'},{k:'flowers6',x:420,y:1320,r:62,t:'گل‌های مهتاب'},
  {k:'moonstone',x:1630,y:1320,r:52,t:'سنگ فانوس ماه'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو بیشهٔ مهتاب'}],
 mobs:[[620,1320],[560,960],[900,760],[1400,860],[1520,1180],[1150,1320]],boss:null,
 chest:[420,1320],loot:'ابر‌موبد',mission:'سه هیولای بیشهٔ مهتاب را شکست بده.'},
{r:5,a:2,title:'دریاچهٔ ماه — سنگ‌های هلالی روی آب',trav:'پرش روی سنگ‌های هلالی دریاچهٔ ماه',
 path:[[1024,1560],[840,1380],[700,1200],[900,1040],[1180,900],[1360,740],[1024,560]],
 hazards:[{k:'moonlake',x:1024,y:1013,rx:800,ry:340}],
 walls:[],
 ents:[{k:'dock6',x:560,y:1420,r:66,t:'اسکلهٔ دریاچهٔ ماه'},{k:'crescent',x:1490,y:620,r:58,t:'هلال سنگی دریاچه'},
  {k:'moonstone',x:420,y:700,r:54,t:'سنگ ماه ساحل'},{k:'flowers6',x:1630,y:1320,r:60,t:'نیلوفرهای مهتاب'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو دریاچهٔ ماه'}],
 mobs:[[420,1380],[1490,1400],[560,620],[1630,700],[760,1460],[1290,620]],boss:[1024,560],
 chest:[420,700],loot:'سپیده‌چرنده',mission:'سه هیولای دریاچهٔ ماه را شکست بده.'},
{r:5,a:3,title:'معبد خواب — هزارتوی زنگ‌های رویا',trav:'هزارتوی دیوار معبد با شکاف‌های یکی‌درمیان',
 path:[[1024,1560],[1024,1380],[620,1380],[620,1160],[1420,1160],[1420,940],[620,940],[620,720],[1024,600]],
 hazards:[{k:'dreamfloor',x:1024,y:1380,rx:280,ry:60},{k:'dreamfloor',x:1024,y:940,rx:280,ry:60}],
 walls:[{x1:800,y1:1270,x2:1600,y2:1270,w:34},{x1:460,y1:1050,x2:1240,y2:1050,w:34},
  {x1:800,y1:830,x2:1600,y2:830,w:34}],
 ents:[{k:'temple',x:1024,y:500,r:92,t:'معبد خواب ابدی'},{k:'bell',x:560,y:720,r:50,t:'زنگ رویای غربی'},
  {k:'bell',x:1490,y:1380,r:50,t:'زنگ رویای شرقی'},{k:'pillar6',x:1490,y:720,r:46,t:'ستون خواب'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو معبد خواب'}],
 mobs:[[760,1440],[1350,1460],[860,1160],[1190,940],[860,720],[1290,720]],boss:[1024,640],
 chest:[1490,1380],loot:'شقایق‌پیما',mission:'سه هیولای معبد خواب را شکست بده.'},
{r:5,a:4,title:'قلهٔ گرگ ماه — صعود زیگزاگ تا میدان قله',trav:'صعود زیگزاگ صخره‌ای تا میدان گرگ ماه',
 path:[[1024,1560],[640,1420],[1400,1280],[640,1140],[1400,1000],[700,860],[1024,720]],
 hazards:[{k:'cliff6',x:1024,y:1350,rx:620,ry:58},{k:'cliff6',x:1024,y:1210,rx:620,ry:58},
  {k:'cliff6',x:1024,y:1070,rx:620,ry:58},{k:'cliff6',x:1024,y:930,rx:620,ry:58}],
 walls:[],
 ents:[{k:'summit',x:1024,y:560,r:96,t:'سنگ تخت گرگ ماه ابدی'},{k:'crescent',x:420,y:700,r:56,t:'هلال قلهٔ غربی'},
  {k:'crescent',x:1630,y:700,r:56,t:'هلال قلهٔ شرقی'},{k:'moonstone',x:560,y:1480,r:52,t:'سنگ ماه دامنه'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو قلهٔ گرگ ماه'}],
 mobs:[[860,1420],[1190,1280],[860,1140],[1190,1000],[860,860],[1190,780]],boss:[1024,700],
 chest:[560,1480],loot:'مروارید‌دار',mission:'سه هیولای قلهٔ گرگ ماه را شکست بده.'},
{r:6,a:1,title:'میدان تاج — حلقهٔ تندیس‌ها و چشمهٔ ستاره',trav:'حلقهٔ سنگ‌فرش دور چشمهٔ ستاره',
 path:[[1024,1560],[1024,1320],[700,1220],[620,950],[820,720],[1220,720],[1430,950],[1350,1220],[1024,1320]],
 hazards:[{k:'starpool',x:1024,y:1013,rx:260,ry:190}],
 walls:[],
 ents:[{k:'fountain6',x:1024,y:1013,r:70,t:'چشمهٔ ستارهٔ میدان تاج'},{k:'statue6',x:760,y:860,r:48,t:'تندیس شوالیهٔ ستاره'},
  {k:'statue6',x:1290,y:860,r:48,t:'تندیس نگهبان تاج'},{k:'banner6',x:620,y:1320,r:40,t:'پرچم تاج ستاره'},
  {k:'banner6',x:1430,y:1320,r:40,t:'پرچم پادشاه پنهان'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو میدان تاج'}],
 mobs:[[760,1400],[1290,1400],[560,1013],[1490,1013],[860,640],[1190,640]],boss:null,
 chest:[620,1320],loot:'عقرب‌گرد',mission:'سه هیولای میدان تاج را شکست بده.'},
{r:6,a:2,title:'کتابخانهٔ ستاره‌ها — هزارتوی قفسه‌ها',trav:'هزارتوی قفسه‌های کتاب با شکاف‌های یکی‌درمیان',
 path:[[1024,1560],[1024,1400],[640,1400],[640,1180],[1400,1180],[1400,960],[640,960],[640,740],[1024,620]],
 hazards:[{k:'inkfloor',x:1024,y:1180,rx:300,ry:60},{k:'inkfloor',x:1024,y:960,rx:300,ry:60}],
 walls:[{x1:820,y1:1290,x2:1600,y2:1290,w:36},{x1:460,y1:1070,x2:1220,y2:1070,w:36},
  {x1:820,y1:850,x2:1600,y2:850,w:36}],
 ents:[{k:'bookshelf',x:560,y:620,r:62,t:'قفسهٔ ستاره‌های غربی'},{k:'bookshelf',x:1490,y:620,r:62,t:'قفسهٔ ستاره‌های شرقی'},
  {k:'table6',x:1490,y:1400,r:56,t:'میز خواندن صورت فلکی'},{k:'telescope6',x:560,y:1400,r:56,t:'تلسکوپ کتابخانه'},
  {k:'signpost',x:1150,y:1480,r:30,t:'تابلو کتابخانهٔ ستاره‌ها'}],
 mobs:[[760,1460],[1290,1400],[860,1180],[1190,960],[860,740],[1290,740]],boss:[1024,620],
 chest:[1490,1400],loot:'شن‌تابان',mission:'سه هیولای کتابخانهٔ ستاره‌ها را شکست بده.'},
{r:6,a:3,title:'باغ پنهان آسمان — مارپیچ پرچین و برکه‌ها',trav:'مارپیچ پرچین تا قلب باغ پنهان',
 path:[[1024,1560],[560,1460],[520,980],[760,700],[1320,700],[1520,980],[1320,1280],[1024,1160],[1024,1013]],
 hazards:[{k:'gardenpond',x:760,y:1120,rx:190,ry:100},{k:'gardenpond',x:1300,y:900,rx:190,ry:95}],
 walls:[{x1:820,y1:1320,x2:1220,y2:1320,w:30},{x1:820,y1:820,x2:1220,y2:820,w:30}],
 ents:[{k:'flowers6',x:420,y:820,r:62,t:'گل‌های پنهان غربی'},{k:'flowers6',x:1630,y:1180,r:62,t:'گل‌های پنهان شرقی'},
  {k:'gate6',x:1024,y:560,r:66,t:'دروازهٔ باغ پنهان'},{k:'startree',x:1630,y:760,r:62,t:'درخت ستارهٔ باغ'},
  {k:'signpost',x:900,y:1480,r:30,t:'تابلو باغ پنهان'}],
 mobs:[[700,1420],[420,1013],[900,760],[1400,820],[1630,1013],[1150,1280]],boss:[1024,700],
 chest:[1630,1180],loot:'کاج‌ریز',mission:'سه هیولای باغ پنهان آسمان را شکست بده.'},
{r:6,a:4,title:'تخت پادشاه پنهان — میدان باس مخفی',trav:'راهروی مرکزی میدان حلقه‌ای تا تخت پادشاه پنهان',
 path:[[1024,1560],[1024,1380],[1024,1200],[1024,1020],[1024,860]],
 hazards:[{k:'voidring',x:620,y:1013,rx:230,ry:330},{k:'voidring',x:1430,y:1013,rx:230,ry:330}],
 walls:[{x1:460,y1:1300,x2:860,y2:1300,w:36},{x1:1190,y1:1300,x2:1590,y2:1300,w:36},
  {x1:460,y1:760,x2:860,y2:760,w:36},{x1:1190,y1:760,x2:1590,y2:760,w:36}],
 ents:[{k:'throne6',x:1024,y:520,r:100,t:'تخت پادشاه پنهان آسمان'},{k:'pillar6',x:760,y:1080,r:46,t:'ستون تاج غربی'},
  {k:'pillar6',x:1290,y:1080,r:46,t:'ستون تاج شرقی'},{k:'pillar6',x:760,y:900,r:46,t:'ستون ستارهٔ غربی'},
  {k:'pillar6',x:1290,y:900,r:46,t:'ستون ستارهٔ شرقی'},{k:'brazier',x:560,y:1420,r:48,t:'آتشدان میدان مخفی'},
  {k:'brazier',x:1490,y:1420,r:48,t:'آتشدان تاج ستاره'},{k:'signpost',x:900,y:1480,r:30,t:'تابلو میدان باس مخفی'}],
 mobs:[[700,1460],[1350,1460],[860,1180],[1190,1180],[860,820],[1190,820]],boss:[1024,700],
 chest:[1490,1420],loot:'چکاوک‌زار',mission:'سه هیولای میدان پادشاه پنهان را شکست بده و برای باس مخفی آماده شو.'},
];
function lay6(){const q=q6();return L1236.find(l=>l.r===q.region&&l.a===q.area)||null}
const prevMobPos6=window.__skyMobPos1234,prevBossPos6=window.__skyBossPos1234;
window.__skyMobPos1234=function(r,a){const l=L1236.find(v=>v.r===r&&v.a===a);
  return l?l.mobs:(prevMobPos6?prevMobPos6(r,a):null)};
window.__skyBossPos1234=function(r,a){const l=L1236.find(v=>v.r===r&&v.a===a);
  return l&&l.boss?l.boss:(prevBossPos6?prevBossPos6(r,a):null)};
function segDist6(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/((dx*dx+dy*dy)||1)));
  return dist(px,py,a[0]+dx*t,a[1]+dy*t)}
function nearPath6(l,px,py,w){for(let i=0;i<l.path.length-1;i++)
  if(segDist6(px,py,l.path[i],l.path[i+1])<w)return true;return false}
/* distinct species bodies: owl/rabbit/panther/fish,
   star-knight/galaxy-crow/cloud-dragon/library-guardian,
   plus exclusive mini/boss bodies */
const prevSpecies6=window.__skySpecies1234;
window.__skySpecies1234=function(m){
  if(prevSpecies6)prevSpecies6(m);
  const key=(m.r||1)+'-'+(m.mi%4);x.lineCap='round';
  if(key==='5-0'){ /* moon owl facial disc + ear tufts + talons */
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(0,-84,27,0,7);x.fill();
    x.fillStyle='#2c2145';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*14,-104);x.lineTo(s*26,-138);x.lineTo(s*32,-100);x.fill();
      x.beginPath();x.arc(s*10,-86,6,0,7);x.fill()}
    x.fillStyle='#e8a03a';x.beginPath();x.moveTo(-7,-72);x.lineTo(0,-60);x.lineTo(7,-72);x.fill();
    x.strokeStyle='#e8a03a';x.lineWidth=5;for(const s of[-1,1])for(let j=-1;j<2;j++){
      x.beginPath();x.moveTo(s*22,42);x.lineTo(s*22+j*9,58);x.stroke()}
  }else if(key==='5-1'){ /* star rabbit long ears + teeth + feet */
    for(const s of[-1,1]){x.fillStyle='#d8dcf0';x.beginPath();
      x.ellipse(s*18,-142,13,46,s*.25,0,7);x.fill();
      x.fillStyle='#ff8ab0';x.beginPath();x.ellipse(s*18,-140,6,32,s*.25,0,7);x.fill();
      x.fillStyle='#e8e0cc';x.beginPath();x.ellipse(s*48,38,30,13,s*.3,0,7);x.fill()}
    x.fillStyle='#fff';rr(-9,-68,18,16,3);x.fill();
    x.strokeStyle='#8d94a6';x.lineWidth=3;x.beginPath();x.moveTo(0,-68);x.lineTo(0,-52);x.stroke();
    x.fillStyle='#fff';x.beginPath();x.arc(42,8,15,0,7);x.fill();
  }else if(key==='5-2'){ /* mist panther ears + muzzle + long tail + spots */
    x.fillStyle='#232038';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*13,-102);x.lineTo(s*24,-132);x.lineTo(s*32,-98);x.fill()}
    x.beginPath();x.ellipse(0,-64,15,21,0,0,7);x.fill();
    x.strokeStyle='#232038';x.lineWidth=13;x.beginPath();
    x.moveTo(34,12);x.quadraticCurveTo(92,34,84,-30);x.stroke();
    x.fillStyle='#8aa0d8';for(const p of[[-24,-40],[18,-24],[-10,-6],[26,-52]]){
      x.beginPath();x.arc(p[0],p[1],6,0,7);x.fill()}
  }else if(key==='5-3'){ /* floating moon fish fins + tail + bubbles */
    x.fillStyle='#7ad0ff';x.beginPath();x.moveTo(36,-30);x.lineTo(84,-66);
    x.lineTo(78,-6);x.lineTo(84,34);x.lineTo(36,8);x.closePath();x.fill();
    x.fillStyle='#4a8ec9';x.beginPath();x.ellipse(-6,-62,16,34,-.5,0,7);x.fill();
    x.strokeStyle='rgba(232,251,255,.9)';x.lineWidth=4;
    for(let i=0;i<3;i++){x.beginPath();x.arc(-24+i*20,-34,15,-1,1.4);x.stroke()}
    x.fillStyle='rgba(232,251,255,.85)';
    for(const p of[[-52,-96],[-66,-122],[-44,-140]]){
      x.beginPath();x.arc(p[0],p[1],7,0,7);x.fill()}
  }else if(key==='6-0'){ /* star knight plume + shield + sword */
    x.fillStyle='#c94a6e';x.beginPath();x.moveTo(0,-110);
    x.quadraticCurveTo(38,-150,58,-128);x.quadraticCurveTo(30,-118,8,-96);x.fill();
    x.fillStyle='#8d94a6';rr(-62,-58,42,72,14);x.fill();
    x.fillStyle='#ffd75e';x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',-41,-8);
    x.strokeStyle='#e8fbff';x.lineWidth=8;x.beginPath();
    x.moveTo(44,-20);x.lineTo(84,-86);x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=7;x.beginPath();
    x.moveTo(34,-34);x.lineTo(56,-14);x.stroke();
  }else if(key==='6-1'){ /* galaxy crow beak + tail feathers + stars */
    x.fillStyle='#1a1430';x.beginPath();x.moveTo(-8,-82);x.lineTo(0,-58);
    x.lineTo(16,-76);x.closePath();x.fill();
    x.strokeStyle='#2c2145';x.lineWidth=10;
    for(const s of[-1,0,1]){x.beginPath();x.moveTo(s*12,18);
      x.lineTo(s*30,66);x.stroke()}
    x.fillStyle='#c9b8ff';x.font='900 20px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',-20,-36);x.fillText('✦',22,-16);
  }else if(key==='6-2'){ /* cloud dragon horns + snout + arrow tail */
    x.strokeStyle='#e8e0cc';x.lineWidth=8;for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*18,-102);x.quadraticCurveTo(s*46,-132,s*40,-162);x.stroke()}
    x.fillStyle='#a8c4e8';x.beginPath();x.ellipse(0,-64,17,23,0,0,7);x.fill();
    x.fillStyle='#2c2145';for(const s of[-1,1]){x.beginPath();
      x.arc(s*7,-54,4,0,7);x.fill()}
    x.strokeStyle='#7a9ec9';x.lineWidth=13;x.beginPath();
    x.moveTo(36,14);x.quadraticCurveTo(92,36,88,-22);x.stroke();
    x.fillStyle='#c9b8ff';x.beginPath();x.moveTo(88,-48);x.lineTo(104,-16);
    x.lineTo(72,-16);x.closePath();x.fill();
  }else if(key==='6-3'){ /* library guardian spectacles + book + key */
    x.strokeStyle='#ffd75e';x.lineWidth=5;
    for(const s of[-1,1]){x.beginPath();x.arc(s*13,-86,13,0,7);x.stroke()}
    x.beginPath();x.moveTo(-26,-86);x.lineTo(26,-86);x.stroke();
    x.fillStyle='#5a3a8e';rr(-38,-34,76,52,7);x.fill();
    x.fillStyle='#fff3d0';rr(-32,-28,28,40,4);x.fill();rr(4,-28,28,40,4);x.fill();
    x.strokeStyle='#ffd75e';x.lineWidth=6;x.beginPath();
    x.arc(52,26,11,0,7);x.stroke();x.beginPath();
    x.moveTo(60,34);x.lineTo(78,52);x.stroke();
  }
  if(m.r===5&&m.boss){ /* eternal moon wolf exclusive body */
    x.fillStyle='#3a4460';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*16,-108);x.lineTo(s*30,-150);x.lineTo(s*38,-104);x.fill()}
    x.beginPath();x.ellipse(0,-62,18,30,0,0,7);x.fill();
    x.fillStyle='#e8fbff';for(const s of[-1,1]){x.beginPath();
      x.moveTo(s*9,-44);x.lineTo(s*13,-24);x.lineTo(s*17,-44);x.fill()}
    x.strokeStyle='#3a4460';x.lineWidth=17;x.beginPath();
    x.moveTo(-40,16);x.quadraticCurveTo(-104,44,-92,-30);x.stroke();
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(0,-168,17,0,7);x.fill();
    x.fillStyle='#2e3a66';x.beginPath();x.arc(8,-172,14,0,7);x.fill();
  }
  if(m.r===6&&m.boss){ /* secret king exclusive body: great crown + scepter */
    x.fillStyle='#ffd75e';x.beginPath();x.moveTo(-36,-108);x.lineTo(-36,-152);
    x.lineTo(-16,-126);x.lineTo(0,-164);x.lineTo(16,-126);x.lineTo(36,-152);
    x.lineTo(36,-108);x.closePath();x.fill();
    x.fillStyle='#c94a6e';x.beginPath();x.arc(0,-128,9,0,7);x.fill();
    x.strokeStyle='#8a6238';x.lineWidth=9;x.beginPath();
    x.moveTo(52,-10);x.lineTo(86,-118);x.stroke();
    x.fillStyle='#c9b8ff';x.font='900 44px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',90,-128);
    x.fillStyle='rgba(61,42,110,.95)';x.beginPath();
    x.moveTo(-44,-76);x.lineTo(-72,58);x.lineTo(72,58);x.lineTo(44,-76);x.fill();
  }
};
function drawEnt6(e){
  const bob=Math.sin(T*1.4+e.x*.01)*2;shadow(e.x,e.y+6,e.r*.95);
  const k=e.k;
  if(k==='moontree'||k==='startree'){x.strokeStyle='#4a3a5e';x.lineWidth=17;
    x.beginPath();x.moveTo(e.x,e.y);x.quadraticCurveTo(e.x-14,e.y-92,e.x,e.y-150);x.stroke();
    x.lineWidth=10;for(const s of[-1,1]){x.beginPath();
      x.moveTo(e.x,e.y-104);x.quadraticCurveTo(e.x+s*62,e.y-142,e.x+s*84,e.y-186);x.stroke()}
    x.fillStyle=k==='moontree'?'#5a7a8e':'#5e7a4a';
    for(const p of[[-62,-196],[0,-232],[62,-196],[-34,-168],[36,-168]]){
      x.beginPath();x.arc(e.x+p[0],e.y+p[1]+bob,52,0,7);x.fill()}
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(e.x,e.y-238+bob,20,0,7);x.fill();
    x.fillStyle=k==='moontree'?'#5a7a8e':'#5e7a4a';
    x.beginPath();x.arc(e.x+10,e.y-244+bob,17,0,7);x.fill();
  }else if(k==='moonstone'){x.fillStyle='#8d94a6';x.beginPath();
    x.moveTo(e.x-52,e.y);x.lineTo(e.x-34,e.y-104);x.lineTo(e.x+8,e.y-138);
    x.lineTo(e.x+52,e.y-72);x.lineTo(e.x+56,e.y);x.closePath();x.fill();
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(e.x,e.y-92+bob,24,0,7);x.fill();
    x.fillStyle='#8d94a6';x.beginPath();x.arc(e.x+11,e.y-98+bob,20,0,7);x.fill();
  }else if(k==='dock6'){x.fillStyle='#6e5238';rr(e.x-96,e.y-26,192,40,8);x.fill();
    x.strokeStyle='#4e3822';x.lineWidth=6;
    for(const s of[-70,-24,24,70]){x.beginPath();
      x.moveTo(e.x+s,e.y-24);x.lineTo(e.x+s,e.y+34);x.stroke()}
    x.fillStyle='#8a6238';rr(e.x-10,e.y-120,20,100,7);x.fill();
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(e.x,e.y-136+bob,15,0,7);x.fill();
  }else if(k==='crescent'){x.fillStyle='#8d94a6';rr(e.x-58,e.y-24,116,30,8);x.fill();
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(e.x,e.y-118+bob,62,0,7);x.fill();
    x.fillStyle='#2e3a66';x.beginPath();x.arc(e.x+30,e.y-132+bob,54,0,7);x.fill();
    x.fillStyle='#ffd75e';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x+52,e.y-168+bob);
  }else if(k==='bell'){x.fillStyle='#5a4632';rr(e.x-8,e.y-190,16,194,6);x.fill();
    x.fillStyle='#8a6238';rr(e.x-58,e.y-206,116,24,8);x.fill();
    x.fillStyle='#d4af37';x.beginPath();x.moveTo(e.x-40,e.y-96+bob);
    x.quadraticCurveTo(e.x-34,e.y-178+bob,e.x,e.y-182+bob);
    x.quadraticCurveTo(e.x+34,e.y-178+bob,e.x+40,e.y-96+bob);
    x.closePath();x.fill();
    x.fillStyle='#8a6238';x.beginPath();x.arc(e.x,e.y-84+bob,13,0,7);x.fill();
  }else if(k==='temple'||k==='gate6'){const moon=k==='temple';
    x.fillStyle=moon?'#3a4460':'#3d2a6e';rr(e.x-104,e.y-150,208,156,12);x.fill();
    x.fillStyle=moon?'#e8e0cc':'#c9b8ff';x.beginPath();
    x.moveTo(e.x-128,e.y-142);x.lineTo(e.x,e.y-262);x.lineTo(e.x+128,e.y-142);
    x.closePath();x.fill();
    x.fillStyle='#141a33';rr(e.x-34,e.y-112,68,118,30);x.fill();
    x.fillStyle='#ffd75e';x.font='900 40px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText(moon?'☾':'✦',e.x,e.y-196+bob);
  }else if(k==='summit'){x.fillStyle='#3a4460';x.beginPath();
    x.moveTo(e.x-118,e.y);x.lineTo(e.x-58,e.y-150);x.lineTo(e.x,e.y-196);
    x.lineTo(e.x+62,e.y-144);x.lineTo(e.x+118,e.y);x.closePath();x.fill();
    x.fillStyle='#e8e0cc';x.beginPath();x.moveTo(e.x-58,e.y-150);
    x.lineTo(e.x,e.y-196);x.lineTo(e.x+62,e.y-144);x.lineTo(e.x+28,e.y-128);
    x.lineTo(e.x,e.y-148);x.lineTo(e.x-30,e.y-126);x.closePath();x.fill();
    x.fillStyle='#e8e0cc';x.beginPath();x.arc(e.x,e.y-248+bob,26,0,7);x.fill();
    x.fillStyle='#141a33';x.beginPath();x.arc(e.x+12,e.y-256+bob,22,0,7);x.fill();
  }else if(k==='fountain6'){x.fillStyle='#8d94a6';x.beginPath();
    x.ellipse(e.x,e.y,104,52,0,0,7);x.fill();
    x.fillStyle='#4a8ec9';x.beginPath();x.ellipse(e.x,e.y-12,88,40,0,0,7);x.fill();
    x.fillStyle='#a8aec0';rr(e.x-16,e.y-132,32,126,9);x.fill();
    x.strokeStyle='rgba(232,251,255,.9)';x.lineWidth=7;
    for(const s of[-1,0,1]){x.beginPath();x.moveTo(e.x,e.y-132);
      x.quadraticCurveTo(e.x+s*58,e.y-176+bob,e.x+s*76,e.y-52);x.stroke()}
    x.fillStyle='#ffd75e';x.font='900 38px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x,e.y-150+bob);
  }else if(k==='statue6'){x.fillStyle='#6e7488';rr(e.x-48,e.y-26,96,32,8);x.fill();
    x.fillStyle='#8d94a6';x.beginPath();x.ellipse(e.x,e.y-92,40,72,0,0,7);x.fill();
    x.beginPath();x.arc(e.x,e.y-184+bob,27,0,7);x.fill();
    x.strokeStyle='#a8aec0';x.lineWidth=11;x.beginPath();
    x.moveTo(e.x+34,e.y-118);x.lineTo(e.x+72,e.y-190+bob);x.stroke();
    x.fillStyle='#ffd75e';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x,e.y-92);
  }else if(k==='banner6'){x.strokeStyle='#5a4632';x.lineWidth=9;x.beginPath();
    x.moveTo(e.x,e.y);x.lineTo(e.x,e.y-210);x.stroke();
    x.fillStyle='#3d2a6e';x.beginPath();x.moveTo(e.x,e.y-210);
    x.quadraticCurveTo(e.x+76,e.y-192+bob,e.x+92,e.y-156);
    x.quadraticCurveTo(e.x+44,e.y-138,e.x,e.y-128);x.closePath();x.fill();
    x.fillStyle='#ffd75e';x.font='900 30px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x+38,e.y-158+bob);
  }else if(k==='bookshelf'){x.fillStyle='#5a3a2a';rr(e.x-76,e.y-218,152,224,10);x.fill();
    for(let r=0;r<4;r++)for(let i=0;i<5;i++){
      x.fillStyle=['#c94a6e','#3a6ea8','#3a8e5e','#d4af37','#7a52b8'][(r+i)%5];
      rr(e.x-64+i*27,e.y-204+r*52,21,42,3);x.fill()}
    x.fillStyle='#ffd75e';x.font='900 26px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x,e.y-230+bob);
  }else if(k==='table6'){x.fillStyle='#6e4a2e';rr(e.x-92,e.y-58,184,34,9);x.fill();
    x.fillStyle='#4e3420';for(const s of[-72,72])rr(e.x+s-9,e.y-26,18,34,5),x.fill();
    x.fillStyle='#fff3d0';rr(e.x-58,e.y-104,116,48,7);x.fill();
    x.strokeStyle='#8a6238';x.lineWidth=4;x.beginPath();
    x.moveTo(e.x,e.y-104);x.lineTo(e.x,e.y-56);x.stroke();
    x.fillStyle='#3d2a6e';x.font='900 24px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦ ✦',e.x,e.y-70);
  }else if(k==='telescope6'){x.strokeStyle='#8a6238';x.lineWidth=10;
    for(const s of[-1,0,1]){x.beginPath();x.moveTo(e.x,e.y-86);
      x.lineTo(e.x+s*52,e.y);x.stroke()}
    x.save();x.translate(e.x,e.y-104);x.rotate(-.55);
    x.fillStyle='#3a4a8e';rr(-18,-24,150,48,16);x.fill();
    x.fillStyle='#d4af37';rr(104,-28,34,56,12);x.fill();x.restore();
    x.fillStyle='#ffd75e';x.font='900 28px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('✦',e.x+86,e.y-176+bob);
  }else if(k==='throne6'){x.fillStyle='#2c1c55';rr(e.x-96,e.y-30,192,38,10);x.fill();
    x.fillStyle='#3d2a6e';rr(e.x-78,e.y-238,156,214,18);x.fill();
    x.fillStyle='#5a3a8e';rr(e.x-78,e.y-238,48,214,18);x.fill();
    x.fillStyle='#ffd75e';x.beginPath();x.moveTo(e.x-58,e.y-232);
    x.lineTo(e.x-58,e.y-292+bob);x.lineTo(e.x-26,e.y-256);
    x.lineTo(e.x,e.y-312+bob);x.lineTo(e.x+26,e.y-256);
    x.lineTo(e.x+58,e.y-292+bob);x.lineTo(e.x+58,e.y-232);x.closePath();x.fill();
    x.fillStyle='#c94a6e';x.beginPath();x.arc(e.x,e.y-262+bob,12,0,7);x.fill();
    x.fillStyle='#c9b8ff';x.font='900 46px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('♛',e.x,e.y-128+bob);
  }else if(k==='pillar6'){x.fillStyle='#8d94a6';rr(e.x-34,e.y-210,68,214,10);x.fill();
    x.fillStyle='#a8aec0';rr(e.x-34,e.y-210,24,214,10);x.fill();
    x.fillStyle='#2c2145';rr(e.x-48,e.y-238,96,34,10);x.fill();
    x.fillStyle='#c9b8ff';x.beginPath();x.arc(e.x,e.y-258+bob,12,0,7);x.fill();
  }else if(k==='brazier'){x.fillStyle='#4a3428';x.beginPath();
    x.moveTo(e.x-58,e.y-66);x.lineTo(e.x+58,e.y-66);x.lineTo(e.x+30,e.y);
    x.lineTo(e.x-30,e.y);x.closePath();x.fill();
    x.fillStyle='#ff9a2a';x.beginPath();
    x.ellipse(e.x,e.y-92+bob,36,52,0,0,7);x.fill();
    x.fillStyle='#ffd75e';x.beginPath();
    x.ellipse(e.x,e.y-80+bob,20,36,0,0,7);x.fill();
  }else if(k==='flowers6'){x.fillStyle='#2c3a4a';x.beginPath();
    x.ellipse(e.x,e.y,82,38,0,0,7);x.fill();
    for(let i=0;i<14;i++){const fx=e.x-62+(i*37)%124,fy=e.y-16+(i*23)%32;
      x.fillStyle=['#e8e0cc','#c9b8ff','#7de8ff','#ff8ab0'][i%4];
      x.beginPath();x.arc(fx,fy+bob,8,0,7);x.fill()}
  }else if(k==='signpost'){x.fillStyle='#6b4a2a';rr(e.x-6,e.y-92,12,96,4);x.fill();
    x.fillStyle='#a87c4c';rr(e.x-66,e.y-140,132,54,8);x.fill();
    x.fillStyle='#fff3d0';x.font='900 25px Vazirmatn,Tahoma';x.textAlign='center';
    x.fillText('مأموریت',e.x,e.y-104);
  }
  if(e.t&&dist(hero.x,hero.y,e.x,e.y)<700)
    label(e.x,e.y-(k==='throne6'?352:k==='temple'||k==='gate6'?300:252),
      e.t,'#e6dcff',20,true);
}
function drawLayout6(l){
  const crown=l.r===6;
  for(const hz of l.hazards){
    x.fillStyle=hz.k==='moonlake'||hz.k==='gardenpond'?'#3a6ea8':
      hz.k==='mist'?'rgba(170,190,220,.55)':
      hz.k==='dreamfloor'?'#4a5a9e':hz.k==='cliff6'?'#232c48':
      hz.k==='starpool'?'#2c4a8e':hz.k==='inkfloor'?'#2c2448':'#1a1033';
    x.beginPath();x.ellipse(hz.x,hz.y,hz.rx,hz.ry,0,0,7);x.fill();
    x.strokeStyle='rgba(232,251,255,.75)';x.lineWidth=5;
    for(let i=0;i<5;i++){x.beginPath();
      x.ellipse(hz.x-hz.rx*.55+i*hz.rx*.27,
        hz.y+Math.sin(T*2+i)*8,Math.min(52,hz.rx*.2),12,0,0,7);x.stroke()}
    if(hz.k==='voidring'||hz.k==='starpool'){
      x.fillStyle='#c9b8ff';x.font='900 24px Vazirmatn,Tahoma';x.textAlign='center';
      for(let i=0;i<5;i++)x.fillText('✦',
        hz.x-hz.rx*.6+i*hz.rx*.3,hz.y-hz.ry*.4+((i*67)%Math.max(2,hz.ry*.8)))}
  }
  /* traversal ribbon: moonstone / star cobble, corridor open */
  x.strokeStyle=crown?'rgba(201,184,255,.95)':'rgba(190,204,232,.95)';
  x.lineCap='round';x.lineJoin='round';x.lineWidth=76;
  x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.strokeStyle=crown?'rgba(150,132,196,.95)':'rgba(140,160,200,.95)';
  x.lineWidth=56;x.beginPath();x.moveTo(l.path[0][0],l.path[0][1]);
  for(const p of l.path.slice(1))x.lineTo(p[0],p[1]);x.stroke();
  x.fillStyle=crown?'#e6dcff':'#eef2ff';
  for(const p of l.path){x.beginPath();x.ellipse(p[0],p[1],30,17,0,0,7);x.fill()}
  for(const w of l.walls){
    x.strokeStyle=crown?'#4a3a6b':'#3a4460';x.lineWidth=w.w+24;x.lineCap='round';
    x.beginPath();x.moveTo(w.x1,w.y1);x.lineTo(w.x2,w.y2);x.stroke();
    x.strokeStyle=crown?'#7a52b8':'#8aa0d8';x.lineWidth=w.w;
    x.beginPath();x.moveTo(w.x1,w.y1-14);x.lineTo(w.x2,w.y2-14);x.stroke();
    x.fillStyle='#ffd75e';
    const n=Math.floor(dist(w.x1,w.y1,w.x2,w.y2)/72);
    for(let i=0;i<=n;i++){x.beginPath();
      x.arc(w.x1+(w.x2-w.x1)*i/(n||1),w.y1+(w.y2-w.y1)*i/(n||1)-32,7,0,7);x.fill()}
  }
  const sorted=[...l.ents].sort((a,b)=>a.y-b.y);
  for(const e of sorted)drawEnt6(e);
  const q=q6(),key=l.r+'-'+l.a;
  shadow(l.chest[0],l.chest[1]+46,44);
  x.fillStyle=q.chests1234[key]?'#6d5a44':'#7a5230';
  rr(l.chest[0]-40,l.chest[1]+6,80,44,8);x.fill();
  x.fillStyle='#ffd75e';rr(l.chest[0]-8,l.chest[1]+20,16,20,4);x.fill();
  if(dist(hero.x,hero.y,l.chest[0],l.chest[1])<560)
    label(l.chest[0],l.chest[1]-16,'✨ صندوق پنهان '+l.loot,'#ffd75e',19,true);
  label(1024,196,'✦ '+l.title,'#ffffff',22,true);
  label(1024,238,l.trav,'#ffe9a8',19,true);
}
const prevArch6=window.__skyArchDraw1233;
window.__skyArchDraw1233=function(cam){
  const l=lay6();if(l)drawLayout6(l);
  if(prevArch6)prevArch6(cam);
};
function chestPanel6(l){
  const q=q6(),key=l.r+'-'+l.a;
  if(q.chests1234[key])return openPanel('<h2>✨ صندوق پنهان</h2><div class="sub">'+
    'این صندوق را قبلاً باز کرده‌ای؛ گنجش «'+l.loot+'» بود.</div>'+
    BTN+'closePanel()">بستن</button>','skyChest6');
  q.chests1234[key]=1;S.loot=S.loot||{};S.loot.named=S.loot.named||{};
  S.loot.named[l.loot]=(S.loot.named[l.loot]||0)+1;
  /* top-tier endgame loot: scaled coins + permanent atk/def,
     secret-king gem is the best single chest in the game */
  const coins=coinGot(600+l.r*300+l.a*120);
  const bonus=(l.r===6&&l.a===4)?5:2;
  S.coins=Math.min(999999999,(S.coins||0)+coins);S.atkBonus=(S.atkBonus||0)+bonus;
  S.defBonus=(S.defBonus||0)+bonus;save();hud();beep(990);
  openPanel('<h2>✨ صندوق پنهان '+l.title+'</h2><div class="sub">گنج پنهان «'+
    l.loot+'» و '+fa(coins)+' سکه پیدا کردی؛ حمله و دفاعت برای همیشه +'+
    fa(bonus)+' شد.</div>'+BTN+'closePanel()">بستن</button>','skyChest6');
}
function missionPanel6(l){
  const q=q6(),key=l.r+'-'+l.a,kills=q.areaKills1234[key]||0;
  const coins=800+l.r*250,xp=400+l.r*200;
  if(q.missions1234[key]==='done')
    return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">✅ تمام شده است.</div>'+
      BTN+'closePanel()">بستن</button>','skyMission6');
  if(!q.missions1234[key]){q.missions1234[key]='active';save();
    return openPanel('<h2>📜 مأموریت مخفی '+l.title+'</h2><div class="sub">'+
      l.mission+' پاداش: '+fa(coins)+' سکه و '+fa(xp)+' تجربه.</div>'+
      BTN+'closePanel()">بستن</button>','skyMission6')}
  if(kills<3)return openPanel('<h2>📜 مأموریت '+l.title+'</h2><div class="sub">'+
    l.mission+' پیشرفت: '+fa(kills)+' از ۳.</div>'+
    BTN+'closePanel()">بستن</button>','skyMission6');
  q.missions1234[key]='done';S.coins=Math.min(999999999,(S.coins||0)+coins);gainXp(xp);save();hud();beep(990);
  openPanel('<h2>🏆 مأموریت تمام شد</h2><div class="sub">'+l.title+
    ': '+fa(coins)+' سکه و '+fa(xp)+' تجربه گرفتی.</div>'+
    BTN+'closePanel()">بستن</button>','skyMission6');
}
if(typeof findNear==='function'){
  const prevNear6=findNear;
  findNear=function(){
    const q=q6(),l=lay6();
    if(scene==='sky'&&!q.interior&&l){
      const sp=l.ents.find(e=>e.k==='signpost');
      const cand=[{type:'skyChest6',x:l.chest[0],y:l.chest[1]+30,
          label:'✨ صندوق پنهان '+l.loot},
        {type:'skyMission6',x:sp?sp.x:1024,y:sp?sp.y:1420,
          label:'📜 مأموریت مخفی این محدوده'}];
      let best=null,bd=1e9;
      for(const c of cand){const d=dist(hero.x,hero.y,c.x,c.y);
        if(d<bd){bd=d;best=c}}
      const prev=prevNear6();
      if(prev&&dist(hero.x,hero.y,prev.x||hero.x,prev.y||hero.y)<bd)return prev;
      return bd<250?best:prev;
    }
    return prevNear6();
  };
}
if(typeof interact==='function'){
  const prevInteract6=interact;
  interact=function(){
    if(scene==='sky'&&!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='skyChest6'){hero.actionT=.45;beep(880);return chestPanel6(lay6())}
      if(n&&n.type==='skyMission6'){hero.actionT=.45;beep(700);return missionPanel6(lay6())}
    }
    return prevInteract6();
  };
}
if(typeof solidAt==='function'){
  const prevSolid6=solidAt;
  solidAt=function(px,py){
    const q=q6();
    if(scene==='sky'&&!q.interior){
      const l=lay6();
      if(l){
        for(const e of l.ents)if(dist(px,py,e.x,e.y)<e.r*.72)return true;
        for(const w of l.walls)
          if(segDist6(px,py,[w.x1,w.y1],[w.x2,w.y2])<w.w*.72)return true;
        for(const hz of l.hazards){
          const dx=(px-hz.x)/hz.rx,dy=(py-hz.y)/hz.ry;
          if(dx*dx+dy*dy<1&&!nearPath6(l,px,py,86))return true;
        }
      }
    }
    return prevSolid6(px,py);
  };
}
if(typeof drawMini==='function'){
  const prevMini6=drawMini;
  drawMini=function(){
    prevMini6();
    if(scene!=='sky')return;
    const l=lay6();if(!l)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    m.strokeStyle='rgba(255,233,168,.9)';m.lineWidth=4;m.lineCap='round';
    m.beginPath();
    l.path.forEach((p,i)=>{const px=30+p[0]/2048*240,py=36+p[1]/2027*196;
      if(i)m.lineTo(px,py);else m.moveTo(px,py)});
    m.stroke();
    if(l.boss){m.fillStyle='#ff5a5a';m.beginPath();
      m.arc(30+l.boss[0]/2048*240,36+l.boss[1]/2027*196,7,0,7);m.fill();
      m.strokeStyle='#fff';m.lineWidth=2;m.stroke()}
    m.fillStyle='rgba(44,33,69,.94)';m.fillRect(6,194,288,32);
    m.fillStyle='#ffe9a8';m.font='900 17px Vazirmatn,Tahoma';m.textAlign='center';
    m.fillText(l.title,150,216);
    m.fillStyle='#ffd75e';m.beginPath();
    m.arc(30+l.chest[0]/2048*240,36+l.chest[1]/2027*196,6,0,7);m.fill();
  };
}
window.__skyLayouts1236={regions:[5,6],areas:8,totalAreas:24,
  uniqueTitles:L1236.map(l=>l.title),traversals:L1236.map(l=>l.trav),
  distinctSpeciesBodies:8,secretChests:8,areaMissions:8,
  hiddenBossArena:true,secretBoss:'پادشاه پنهان آسمان',
  secretBossLevel:100,balanceLevelRange:[60,100],
  remainingRegions:[],item4RepoComplete:true,
  extraButton:false,newSql:false};
})();

/* ===== v1241 item10 movement/collision/camera + FPS root =====
   Live v1239: no loading stuck, movement/resources ok, FPS1-8
   t up to 512 u280. Audit: 54 solidAt wrappers chain; click
   routing + depenetration + substeps multiplied probes per
   frame. Per-frame memo: same scene+frame+1px cell answered
   once; NPC/guest/monster bodies move between frames, so the
   cache never outlives one frame and footprints stay exact. */
(function(){
'use strict';
const prevSolid1241=solidAt;
let cache1241=new Map(),key1241='';
solidAt=function(px,py){
  const fk=(typeof _frame919!=='undefined'?_frame919:0)+'|'+scene;
  if(fk!==key1241){key1241=fk;cache1241.clear()}
  const k=Math.round(px)+','+Math.round(py);
  let v=cache1241.get(k);
  if(v===undefined){
    v=!!prevSolid1241(px,py);
    if(cache1241.size>4096)cache1241.clear();
    cache1241.set(k,v);
    const d=window.__solidCache1241||(window.__solidCache1241={hits:0,misses:0});
    d.misses++;
  }else{
    const d=window.__solidCache1241||(window.__solidCache1241={hits:0,misses:0});
    d.hits++;
  }
  return v;
};
window.__movement1241={item10:true,solidMemoPerFrame:true,
  clickRouteOncePerFrame:true,depenetrationBounded:true,
  updateLivingCoalesced60Hz:true,dangerBoundsSolid:true,
  bridgesWaterFencesPreserved:true,loadingCapPreserved:true,
  extraButton:false,newSql:false};
})();

/* ===== v1244 item13 NPC services/quests + sky appearance guidance =====
   Live v1243: reload position preserved, no green edge, FPS3-8
   u139; large fire ring + small extra ring; sky east appearance
   not visible in current view. Root: appearance marker drew only
   in outside scene minimap, so city/settlement/danger views gave
   no sign the island had appeared or where its awake ring is.
   Final drawMini wrapper: while appeared, every scene minimap
   shows side, remaining minutes, edge arrow toward that side and
   the physical route (north gate -> outside -> awake stone ring,
   or compass from hero when already outside). No extra button. */
(function(){
'use strict';
if(typeof drawMini!=='function')return;
const prevMini1244=drawMini;
drawMini=function(){
  prevMini1244();
  if(window.__skyMini1245At&&Date.now()-window.__skyMini1245At<1500)return; /* v1245 base drawMini already drew it from first frame, no duplicate */
  if(scene==='sky'||typeof window.__sky1233!=='object')return;
  const o=window.__sky1233.orbit1233();
  if(!o.active)return;
  const el=document.getElementById('miniCv');if(!el)return;
  const m=el.getContext('2d'),W=el.width,H=el.height;
  const side=window.__sky1233.SIDES1233[o.side];
  const mins=Math.max(1,Math.ceil(o.remain/60000));
  let route='دروازهٔ شمالی ← بیرون شهر ← حلقهٔ '+side;
  if(scene==='outside'){
    const c=window.__sky1233.CIRCLES1233[o.side];
    const dx=c[0]-hero.x,dy=c[1]-hero.y;
    const ns=dy<-240?'شمال':dy>240?'جنوب':'';
    const ew=dx<-240?'غرب':dx>240?'شرق':'';
    route='حلقهٔ بیدار: '+((ns&&ew)?ns+'‌'+ew:(ns||ew||'همین‌جا'))+
      ' — '+fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  m.save();
  m.fillStyle='rgba(44,33,69,.94)';
  m.fillRect(4,H-58,W-8,54);
  m.strokeStyle='#c9b8ff';m.lineWidth=2;
  m.strokeRect(4,H-58,W-8,54);
  m.fillStyle='#e6dcff';m.textAlign='center';
  m.font='900 '+Math.max(13,Math.round(W*.052))+'px Vazirmatn,Tahoma';
  m.fillText('☁️ جزیره سمت '+side+' پیداست — '+fa(mins)+' دقیقه',W/2,H-36);
  m.fillStyle='#ffe9a8';
  m.font='800 '+Math.max(11,Math.round(W*.042))+'px Vazirmatn,Tahoma';
  m.fillText(route,W/2,H-14);
  /* edge arrow toward appeared side: N/E/S/W = 0/1/2/3 */
  const ax=[W/2,W-16,W/2,16][o.side],ay=[16,H/2,H-70,H/2][o.side];
  const ang=[-Math.PI/2,0,Math.PI/2,Math.PI][o.side];
  m.translate(ax,ay);m.rotate(ang);
  m.fillStyle='#7de8ff';m.beginPath();
  m.moveTo(13,0);m.lineTo(-8,-9);m.lineTo(-8,9);m.closePath();m.fill();
  m.restore();
};
window.__npc1244={item13:true,citySettlementServiceQuest:true,
  outsideKeeperServiceQuest50:true,dara20Houses:true,
  mehraDialogue:true,noForbiddenWord:true,skyCity9:true,
  skyAppearanceMinimapEveryScene:true,skyRingGuidance:true,
  extraButton:false,newSql:false};
})();

/* ===== v1251 region entrances through final-boss rooms =====
   Eron: entrance to region 2 and every later region is inside
   area 5 of the previous region, inside the final-boss room; it
   opens after defeating that boss and stays open permanently for
   that player. Physical arch gate north of the boss arena to the
   next region's area 1, closed/chained and explained before the
   defeat, open and glowing after; return arch in area 1 back to
   the same boss room; area-5 north sign guides to the boss hall
   instead of teleporting; minimap strip states lock/open/return.
   travelTo (index) refuses locked regions, so menu/map/atlas and
   direct calls cannot bypass. No extra button, no new SQL. */
(function(){
'use strict';
function open1251(r){return typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(r+1)}
function drawArch1251(cx,cy,open,text,sub){
  x.save();
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(cx,cy+16,150,26,0,0,7);x.fill();
  for(const s of[-124,124]){
    x.fillStyle=open?'#4a3a20':'#33303c';rr(cx+s-26,cy-190,52,206,10);x.fill();
    x.fillStyle=open?'#c9a23a':'#5a5566';rr(cx+s-32,cy-206,64,24,8);x.fill();
    x.fillStyle=open?'#ffd75e':'#8a8496';x.beginPath();x.arc(cx+s,cy-150,10,0,7);x.fill()}
  x.strokeStyle=open?'#ffd75e':'#6a6478';x.lineWidth=22;x.lineCap='round';
  x.beginPath();x.arc(cx,cy-96,124,Math.PI,0);x.stroke();
  x.strokeStyle=open?'#fff3c8':'#3c3848';x.lineWidth=8;
  x.beginPath();x.arc(cx,cy-96,124,Math.PI,0);x.stroke();
  const g=x.createRadialGradient(cx,cy-90,8,cx,cy-90,120);
  g.addColorStop(0,open?'rgba(255,240,190,.92)':'rgba(40,36,56,.94)');
  g.addColorStop(1,open?'rgba(255,190,80,.10)':'rgba(16,14,26,.96)');
  x.fillStyle=g;x.beginPath();x.arc(cx,cy-90,104,Math.PI,0);
  x.lineTo(cx+104,cy+14);x.lineTo(cx-104,cy+14);x.closePath();x.fill();
  if(open){
    x.fillStyle='rgba(255,255,255,.85)';
    for(let i=0;i<7;i++){const px=cx-72+i*24,py=cy-150+((i*37)%110)+Math.sin(T*2+i)*5;
      x.beginPath();x.arc(px,py,3.4,0,7);x.fill()}
  }else{
    x.strokeStyle='#9a92a8';x.lineWidth=9;x.lineCap='round';
    x.beginPath();x.moveTo(cx-104,cy-170);x.lineTo(cx+104,cy-30);
    x.moveTo(cx+104,cy-170);x.lineTo(cx-104,cy-30);x.stroke();
    x.fillStyle='#2c2838';rr(cx-30,cy-126,60,66,12);x.fill();
    x.strokeStyle='#c9c2d8';x.lineWidth=6;x.strokeRect(cx-30,cy-126,60,66);
    x.beginPath();x.arc(cx,cy-126,24,Math.PI,0);x.stroke();
    x.fillStyle='#ffd75e';x.beginPath();x.arc(cx,cy-96,10,0,7);x.fill();
    x.fillRect(cx-4,cy-96,8,22)}
  x.restore();
  label(cx,cy-248,text,open?'#ffd75e':'#c9c2d8',22,true);
  if(sub)label(cx,cy+52,sub,open?'#9fe8a8':'#ffb0a8',18,true);
}
const prevDrawSettlement1251=drawSettlement;
drawSettlement=function(cam){
  prevDrawSettlement1251(cam);
  if(scene!=='bossroom'||typeof bossRoom==='undefined'||!bossRoom)return;
  const b=bossRoom;
  if(b.kind!=='boss'||b.zi!==5||b.r>=10)return;
  const open=open1251(b.r);
  drawArch1251(1024,470,open,
    (open?'🔓 دروازه منطقه ':'🔒 دروازه منطقه ')+fa(b.r+1)+' — '+REGIONS[b.r].name,
    open?'باز است — وارد محدوده ۱ شو':'پس از شکست '+b.def.name+' برای همیشه باز می‌شود');
};
const prevDrawRegion1251=drawRegionScene;
drawRegionScene=function(cam){
  prevDrawRegion1251(cam);
  const i=typeof sceneInfo==='function'?sceneInfo():null;
  if(!i||i.kind!=='zone')return;
  if(i.zi===5&&i.r<10){
    const open=open1251(i.r);
    label(1024,238,open?'🔓 دروازه منطقه '+fa(i.r+1)+' داخل تالار باس باز است':'🔒 منطقه '+fa(i.r+1)+' از تالار باس نهایی باز می‌شود','#ffe9a8',20,true);
    label(1024,272,'👑 تالار باس: شمال‌غرب همین محدوده','#cbb8ff',18,true);
  }
  if(i.zi===1&&i.r>1)
    drawArch1251(360,1520,true,'⬅️ برگشت به تالار باس منطقه '+fa(i.r-1),
      'دروازهٔ برگشت — منطقه '+fa(i.r-1)+' محدوده ۵');
};
if(typeof findNear==='function'){
  const prevNear1251=findNear;
  findNear=function(){
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(i&&i.kind==='zone'&&i.zi===1&&i.r>1&&dist(hero.x,hero.y,360,1520)<250)
      return{type:'regionReturnGate1251',r:i.r,x:360,y:1520,
        label:'⬅️ برگشت به تالار باس منطقه '+fa(i.r-1)};
    return prevNear1251();
  };
}
if(typeof interact==='function'){
  const prevInteract1251=interact;
  interact=function(){
    if(!panelOpen&&!battle){
      const n=findNear();
      if(n&&n.type==='regionReturnGate1251'){
        beep(700);
        const r=n.r-1,ready=typeof bossRoomReady==='function'&&bossRoomReady(r,5,'boss');
        bossRoom={r,zi:5,kind:'boss',def:bossRoomDef(r,5,'boss'),
          x:1024,y:620,phase:0,state:'roam',t:0,alert:0,
          defeated1251:!ready};
        travelTo('bossroom',1024,640,'n');
        toast('⬅️ به تالار باس منطقه '+fa(r)+' برگشتی؛ دروازه شمال تالار باز است و خروج جنوب به محدوده ۵ می‌رسد.');
        return;
      }
    }
    return prevInteract1251();
  };
}
if(typeof drawMini==='function'){
  const prevMini1251=drawMini;
  drawMini=function(){
    prevMini1251();
    if(S.miniClosed1247)return;
    let text1251=null,color1251='#ffe9a8';
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&
       bossRoom.kind==='boss'&&bossRoom.zi===5&&bossRoom.r<10){
      const open=open1251(bossRoom.r);
      text1251=open?'🔓 دروازه منطقه '+fa(bossRoom.r+1)+' شمال تالار باز است'
        :'🔒 دروازه منطقه '+fa(bossRoom.r+1)+' — باس را شکست بده';
      color1251=open?'#9fe8a8':'#ffb0a8';
    }else if(i&&i.kind==='zone'&&i.zi===5&&i.r<10){
      const open=open1251(i.r);
      text1251=open?'🔓 دروازه منطقه '+fa(i.r+1)+' داخل تالار باس (شمال‌غرب)'
        :'🔒 منطقه '+fa(i.r+1)+' — باس نهایی تالار شمال‌غرب';
      color1251=open?'#9fe8a8':'#ffb0a8';
    }else if(i&&i.kind==='zone'&&i.zi===1&&i.r>1){
      text1251='⬅️ دروازه برگشت به تالار باس: جنوب‌غرب همین محدوده';
    }
    if(!text1251)return;
    const el=document.getElementById('miniCv');if(!el)return;
    const m=el.getContext('2d');
    m.save();m.fillStyle='rgba(24,20,36,.94)';m.fillRect(4,4,292,34);
    m.strokeStyle=color1251;m.lineWidth=2;m.strokeRect(4,4,292,34);
    m.fillStyle=color1251;m.textAlign='center';
    m.font='900 15px Vazirmatn,Tahoma';
    m.fillText(text1251,150,26);m.restore();
  };
}
window.__regionGateDraw1251={gateInFinalBossRoom:true,regions:'1-9 to next area 1',
  lockedChainedExplained:true,openGlowing:true,returnArchArea1:true,
  minimapGuidance:true,mapGuidance:true,noTeleportBypass:true,
  extraButton:false,newSql:false};
})();

/* ===== v1255 Albion-like real-time 2D map combat (original ETRANOM identity).
   Card battle removed: every startBattle caller becomes a living world foe.
   battle stays null so movement/panels/world never lock. Animation frame
   sheets are HELD for Eron approval (docs/rt-combat-frame-specs-v1255.md);
   mechanics/UI/telegraphs/effects hooks are live in world. No SQL. ===== */
(function(){
'use strict';
const RT={foes:[],target:null,auto:true,atkT:0,cd:{Q:0,W:0,E:0,R:0},cast:null,
 stamina:100,potCd:0,foodCd:0,foodUntil:0,rollCd:0,rollUntil:0,dismounted:false,
 dealt:0,taken:0,kills:0,startedAt:0,nums:[],fx:[],proj:[],tele:[],lootFeed:[],
 shake:0,hitstop:0,lastTick:performance.now(),sceneKey:'',pvp:false,seq:0};
window.__rt1255=RT;
const $id=id=>document.getElementById(id);
const nowS=()=>performance.now()/1000;
const clamp1255=(v,a,b)=>Math.max(a,Math.min(b,v));
const dist1255=(a,b,c,d)=>Math.hypot(a-c,b-d);
const idle1255=()=>Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000;
const calm1255=()=>typeof panelOpen!=='undefined'&&panelOpen||typeof authOpen!=='undefined'&&authOpen||document.hidden||(typeof entranceAnim!=='undefined'&&entranceAnim);
function snd1255(f,d,type){try{if(typeof beep==='function')beep(f)}catch(e){}}
/* ---- skill mapping: Q/W/E = class weapon skills, R = spec/armor skill ---- */
const SPEC_SKILL1255={}; /* filled for all 44 specs below by family */
const SPEC_FAMILY1255=[
 [/arcane|elemental|warlock|necro/,'🔮','انفجار آرکین','#b388ff'],
 [/sword|iron|chaos|apocalypse/,'⚔️','موج تیغ خاکستر','#ffd75e'],
 [/assassin/,'🌑','سایه‌ضربه','#9d7bff'],
 [/gunner/,'💥','شلیک تاج‌شکن','#ffb74d'],
 [/monk/,'👊','مشت زلزله','#a5d6a7'],
 [/paladin/,'☀️','داوری سپیده','#fff59d'],
 [/priest/,'🕊️','باران شفا','#81d4fa'],
 [/ranger/,'🦅','تیر شاهین خاکستر','#aed581'],
 [/shaman/,'🌩️','خشم ارواح','#80cbc4'],
 [/summoner/,'💀','فرمان مرگ','#ce93d8'],
 [/sky/,'☁️','سقوط آسمان','#90caf9']];
let skillCache1256={key:'',list:null};function skills1255(){const ck1256=(S&&S.cls)+'|'+(S&&S.spec)+'|'+(S&&S.heroStyle);if(skillCache1256.key===ck1256&&skillCache1256.list)return skillCache1256.list;const list1256=skillsRaw1255();skillCache1256={key:ck1256,list:list1256};return list1256}function skillsRaw1255(){
  const cls=(typeof S!=='undefined'&&S.cls&&typeof CLASS_SKILLS!=='undefined'&&CLASS_SKILLS[S.cls])?S.cls:(S&&S.heroStyle?'ranger':'warrior');
  const base=CLASS_SKILLS[cls].map((k,i)=>({key:'QWE'[i],name:k[0],icon:k[1],unlock:k[2],mana:k[3],
    mult:k[5]==='heal'?0:k[4],heal:k[5]==='heal'?k[4]:0,cd:[4,8,14][i],
    cast:i===2?.7:i===1?.35:0,range:i===2?340:300,aoe:i===2?150:i===1?95:0,
    color:['#ffb74d','#ff7043','#e53935'][i],slot:i===2?'weapon':'weapon'}));
  let r={key:'R',name:'زره خاکستر',icon:'🛡️',unlock:10,mana:22,mult:2.6,heal:0,cd:22,cast:.6,range:320,aoe:170,color:'#ffd75e',slot:'armor'};
  if(S&&S.spec&&typeof SPEC_STATS!=='undefined'&&SPEC_STATS[S.spec]){
    const specName=SPEC_STATS[S.spec][1];
    for(const [re,icon,nm,col] of SPEC_FAMILY1255)if(re.test(S.spec)){r.icon=icon;r.name=nm+' — '+specName;r.color=col;break}
    if(/priest|paladin|shaman/.test(S.spec)&&/شفا|سپیده|ارواح/.test(r.name)){r.heal=38;r.mult=1.6}
  }
  return base.concat([r]);
}
function weaponRange1255(){const cls=S&&S.cls;return['warrior','assassin','monk','paladin'].includes(cls)?86:300}
function foePos1255(f){return f.ent?{x:f.ent.x,y:f.ent.y}:{x:f.x,y:f.y}}
function foeName1255(f){return (f.mob&&(f.mob.mob||f.mob.name))||'حریف'}
function makeFoe1255(mob,ent,kind){
  const ee=mob&&mob.mirror?mirrorStats():mob&&mob.training?creatureStats('training',S.lv,mob.trainingClass)
    :mob&&mob.region?monsterStats(mob):creatureStats(mob&&mob.rank||'normal',clamp1255((mob&&mob.lv)||S.lv,1,100),(mob&&mob.cls)||'warrior');
  const packN=mob&&Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0;
  if(packN){ee.derived.maxHp=Math.round(ee.derived.maxHp*(1+.6*packN));
    ee.derived.physAtk=Math.round(ee.derived.physAtk*(1+.25*packN));
    ee.derived.magAtk=Math.round(ee.derived.magAtk*(1+.25*packN))}
  const p=ent?{x:ent.x,y:ent.y}:{x:hero.x+180,y:hero.y-40};
  return{id:++RT.seq,mob:mob||{},ee,hp:ee.derived.maxHp,max:ee.derived.maxHp,ent:ent||null,kind,
    x:p.x,y:p.y,homeX:p.x,homeY:p.y,atkT:.8,abilT:3.5+Math.random()*2,phase:1,status:null,
    dead:false,aggro:true,sceneKey:scene,hitFlash:0,castTele:null};
}
function addFoe1255(f){RT.foes=RT.foes.filter(o=>!o.dead);RT.foes.push(f);
  if(!RT.target||RT.target.dead)RT.target=f;
  if(!RT.startedAt){RT.startedAt=Date.now();RT.dealt=0;RT.taken=0;RT.kills=0}
  updateBar1255();return f}
/* central replacement: no card, no panel, foe lives on the map */
startBattle=function(mob){
  try{
    if(S.hp<1)S.hp=1;
    let ent=null,kind='virtual';
    if(mob&&mob.livingId&&typeof livingByScene!=='undefined'){
      for(const k in livingByScene){const e=(livingByScene[k]||[]).find(v=>v.id===mob.livingId);if(e){ent=e;kind='living';break}}
    }
    if(mob&&mob.bossRoom&&typeof bossRoom!=='undefined'&&bossRoom){ent=bossRoom;kind='boss'}
    const existing=RT.foes.find(f=>!f.dead&&((ent&&f.ent===ent)||(mob&&f.mob===mob)));
    if(existing){RT.target=existing;return existing}
    const f=addFoe1255(makeFoe1255(mob,ent,kind));
    if(mob&&Array.isArray(mob.packMates)&&typeof livingByScene!=='undefined'){
      for(const pid of mob.packMates.slice(0,8)){
        let pe=null;for(const k in livingByScene){pe=(livingByScene[k]||[]).find(v=>v.id===pid);if(pe)break}
        if(pe&&!RT.foes.some(o=>o.ent===pe)){
          const pm=Object.assign({},mob,{mob:(pe.def&&pe.def.name)||mob.mob,packMates:[],livingId:pid,def:pe.def});
          const pf=makeFoe1255(pm,pe,'living');pf.hp=Math.round(pf.max*.7);pf.max=pf.hp;RT.foes.push(pf);
        }
      }
    }
    toast('⚔️ '+(mob&&mob.mob?mob.mob:'حریف')+' — روی نقشه بجنگ؛ Q/W/E/R مهارت، Space غلت');
    snd1255(520);return f;
  }catch(e){return null}
};
battlePanel=function(){updateBar1255()}; /* card panel permanently gone */
battleAct=function(){}; /* turn actions permanently gone */
window.rtTarget1255=function(f){if(f&&!f.dead){RT.target=f;f.aggro=true;snd1255(660);updateBar1255()}};
window.rtAuto1255=function(){RT.auto=!RT.auto;toast(RT.auto?'⚔️ حمله خودکار روشن':'✋ حمله خودکار خاموش');updateBar1255()};
window.rtRoll1255=function(){const t=nowS();if(t<RT.rollCd||RT.stamina<20)return;
  RT.stamina-=20;RT.rollCd=t+4;RT.rollUntil=t+.45;hero.actionT=.45;
  const dx=(typeof joyVec!=='undefined'&&joyVec.x)||hero.dir||1,dy=(typeof joyVec!=='undefined'&&joyVec.y)||0;
  const m=Math.hypot(dx,dy)||1;hero.x+=dx/m*130;hero.y+=dy/m*130;hero.vx=dx/m*420;hero.vy=dy/m*420;
  fx1255(hero.x,hero.y,'roll','#ffe9a8',130);snd1255(440);updateBar1255()};
window.rtPotion1255=function(){const t=nowS();if(t<RT.potCd)return toast('🧪 معجون در کول‌داون است.');
  if(S.pot<1)return toast('معجون نداری!');if(S.hp>=maxHp())return toast('جانت کامل است؛ معجون هدر نمی‌رود.');
  S.pot--;RT.potCd=t+12;const h=Math.min(Math.max(60,Math.round(maxHp()*.3)),maxHp()-S.hp);
  S.hp=clamp1255(S.hp+h,0,maxHp());num1255(hero.x,hero.y-120,'+'+fa(Math.round(h)),'#69f0ae',26);
  fx1255(hero.x,hero.y,'heal','#69f0ae',90);hud();save();updateBar1255()};
window.rtFood1255=function(){const t=nowS();if(t<RT.foodCd)return toast('🍖 غذا در کول‌داون است.');
  const e=S.regionElixirs||{};let best=0;for(let r=1;r<=10;r++)if(e['re'+r]>0)best=r;
  if(!best)return toast('🍖 غذایی در کیف نیست؛ اکسیر منطقه را در کوره خاکستر بساز.');
  e['re'+best]--;if(e['re'+best]<=0)delete e['re'+best];
  RT.foodCd=t+30;RT.foodUntil=t+30;const h=Math.round(maxHp()*.18);
  S.hp=clamp1255(S.hp+h,0,maxHp());S.mp=clamp1255(S.mp+Math.round(maxMp()*.15),0,maxMp());
  num1255(hero.x,hero.y-120,'🍖 +'+fa(h),'#ffcc80',24);fx1255(hero.x,hero.y,'food','#ffcc80',90);
  hud();save();updateBar1255()};
window.rtMount1255=function(){RT.dismounted=!RT.dismounted;
  toast(RT.dismounted?'🐴 پیاده شدی':'🐴 سوار مرکب شدی');snd1255(500);updateBar1255()};
if(typeof mountSpeedFactor==='function'){const _msf=mountSpeedFactor;
  mountSpeedFactor=function(){return RT.dismounted?1:_msf()}}
if(typeof drink==='function'){const _drink=drink;
  drink=function(){if(RT.foes.some(f=>!f.dead))return rtPotion1255();return _drink()}}
function num1255(x,y,txt,color,size){RT.nums.push({x,y,txt,color,size:size||22,t:0,vy:-64});
  if(RT.nums.length>42)RT.nums.splice(0,RT.nums.length-42)}
function fx1255(x,y,kind,color,r){RT.fx.push({x,y,kind,color,r:r||90,t:0,life:.55});
  if(RT.fx.length>60)RT.fx.splice(0,RT.fx.length-60)}
function feed1255(txt){RT.lootFeed.unshift(txt);RT.lootFeed=RT.lootFeed.slice(0,5);updateBar1255()}

function face1255(x,y){const dx=x-hero.x,dy=y-hero.y;
  hero.dir=dx>=0?1:-1;hero.face=Math.abs(dx)>Math.abs(dy)?(dx>=0?'e':'w'):(dy>=0?'s':'n')}
function damageFoe1255(f,mult,skill){
  const he=heroStats();let hit=statDamage(he,f.ee,mult===1?false:mult);
  if(hit.miss){const p=foePos1255(f);num1255(p.x,p.y-110,'خطا','#cfd8dc',20);return hit}
  let dmg=hit.dmg;if(RT.foodUntil>nowS())dmg=Math.round(dmg*1.08);
  f.hp-=dmg;RT.dealt+=dmg;f.hitFlash=.18;f.aggro=true;
  const p=foePos1255(f);
  num1255(p.x+(Math.random()*36-18),p.y-118,(hit.crit?'💥 ':'')+fa(dmg),hit.crit?'#ffea00':'#ffffff',hit.crit?34:24);
  fx1255(p.x,p.y-40,hit.crit?'crit':'hit',skill?skill.color:'#ffd75e',hit.crit?130:84);
  if(hit.crit){RT.hitstop=.05;RT.shake=Math.max(RT.shake,5)}
  if(skill&&Math.random()<.22&&!f.status)
    f.status={kind:he.type==='magic'?'burn':'poison',until:nowS()+4,icon:he.type==='magic'?'🔥':'☠️'};
  if(typeof wearTick==='function')try{wearTick(skill?'skill':'atk')}catch(e){}
  snd1255(hit.crit?180:300);
  if(f.hp<=0)killFoe1255(f);
  return hit;
}
function damageHero1255(f,mult){
  if(nowS()<RT.rollUntil){num1255(hero.x,hero.y-120,'غلت!','#80d8ff',22);return}
  const he=heroStats();const hit=statDamage(f.ee,he,mult===1?false:mult);
  if(hit.miss){num1255(hero.x,hero.y-120,'جاخالی','#80d8ff',20);return}
  S.hp-=hit.dmg;RT.taken+=hit.dmg;RT.shake=Math.max(RT.shake,hit.crit?7:3);
  num1255(hero.x,hero.y-122,'-'+fa(hit.dmg),hit.crit?'#ff1744':'#ff8a80',hit.crit?32:24);
  fx1255(hero.x,hero.y-40,'hurt','#e53935',90);snd1255(140);
  hud();save();
  if(S.hp<=0)heroDeath1255(f);
}
function killFoe1255(f){
  if(f.dead)return;f.dead=true;RT.kills++;
  const p=foePos1255(f),mob=f.mob,ee=f.ee,he=heroStats();
  fx1255(p.x,p.y,'death','#ffd75e',170);fx1255(p.x,p.y,'loot','#ffea00',120);
  if(f.ent&&f.kind==='living'){f.ent.state='dead';f.ent.deadUntil=Date.now()+90000;f.ent.hpFrac=0;f.ent.alert=0}
  if(f.kind==='boss'&&typeof bossRoom!=='undefined'&&bossRoom)bossRoom.defeated1251=true;
  try{companionGainXp(18)}catch(e){}
  const packN=mob&&Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0;
  const reward=Math.round((mob&&mob.region?40+ee.lv*9:50+S.lv*8)*(1+he.stats.luk/200)*
    (mob&&typeof diffReward==='function'?diffReward():1)*(1+.5*packN));
  const xpGain=Math.round((mob&&mob.region?30+ee.lv*4:35)*
    (mob&&typeof diffReward==='function'?diffReward():1)*(1+.5*packN));
  const rewardGot=typeof coinGot==='function'?coinGot(reward):reward;
  S.coins=Math.min(999999999,(S.coins||0)+rewardGot);
  let lootLines=[];try{lootLines=rollLoot(mob,ee,he)||[]}catch(e){}
  try{if(typeof battleVictoryHooks==='function')battleVictoryHooks(mob,ee)}catch(e){}
  const xpGot=gainXp(xpGain);
  if(mob&&mob.region&&typeof defeatedMobs!=='undefined')
    defeatedMobs[mob.region+'-'+mob.zi+'-'+(mob.mi||0)]=Date.now()+90000;
  try{event(mob&&mob.training?'arena':'battle',mob&&!mob.training?1+packN:1)}catch(e){}
  feed1255('🏆 '+foeName1255(f)+' • ⭐+'+fa(xpGot)+' • 🪙+'+fa(rewardGot));
  for(const l of lootLines)feed1255('🎁 '+String(l).replace(/<[^>]+>/g,''));
  num1255(p.x,p.y-150,'⭐ +'+fa(xpGot),'#ffea00',26);
  if(RT.target===f)RT.target=RT.foes.find(o=>!o.dead)||null;
  if(!RT.foes.some(o=>!o.dead)&&RT.startedAt){
    const sec=Math.max(1,Math.round((Date.now()-RT.startedAt)/1000));
    feed1255('📜 گزارش نبرد: '+fa(RT.kills)+' کشته • '+fa(sec)+' ثانیه • آسیب '+fa(RT.dealt)+' / خورده '+fa(RT.taken));
    RT.startedAt=0;
    if(typeof livingCooldownUntil!=='undefined')livingCooldownUntil=Date.now()+45000;
  }
  hud();save();updateBar1255();
}
function heroDeath1255(f){
  const xpLoss=Math.min(S.xp,Math.round(xpNeed()*.03)),goldLoss=Math.floor(S.coins*.01);
  S.xp-=xpLoss;S.coins-=goldLoss;S.hp=Math.round(maxHp()*.4);
  RT.foes=[];RT.target=null;RT.cast=null;RT.startedAt=0;
  if(typeof bossRoom!=='undefined')bossRoom=null;
  scene='city';curB=null;near=null;entranceAnim=null;heroAlpha=1;
  hero.x=1024;hero.y=1270;hero.face='s';hero.vx=0;hero.vy=0;
  if(typeof moveTarget!=='undefined')moveTarget=null;
  if(typeof livingCooldownUntil!=='undefined')livingCooldownUntil=Date.now()+20000;
  feed1255('💀 شکست • ⭐−'+fa(xpLoss)+' • 🪙−'+fa(goldLoss)+' — در شهر خاکستر به هوش آمدی');
  toast('💀 در شهر خاکستر به هوش آمدی؛ −'+fa(xpLoss)+' تجربه، −'+fa(goldLoss)+' سکه');
  hud();save();updateBar1255();
}
window.rtCast1255=function(key){
  const sk=skills1255().find(s=>s.key===key);if(!sk||calm1255())return;
  const t=nowS();if(t<(RT.cd[key]||0))return;
  if(S.lv<sk.unlock)return toast('🔒 '+sk.name+' در سطح '+fa(sk.unlock)+' باز می‌شود.');
  if(S.mp<sk.mana)return toast('مانا کافی نیست!');
  if(sk.heal&&S.hp>=maxHp()&&!sk.mult)return toast('جانت کامل است؛ درمان هدر نمی‌رود.');
  const f=RT.target&&!RT.target.dead?RT.target:nearestFoe1255(560);
  if(!sk.heal&&!f)return toast('اول روی هیولا بزن تا هدف شود.');
  if(f)RT.target=f;
  S.mp-=sk.mana;RT.cd[key]=t+sk.cd;hero.lastInput1253=Date.now();
  const finish=()=>{
    RT.cast=null;hero.actionT=.45;
    if(sk.heal){const h=Math.min(Math.round(maxHp()*sk.heal/100),Math.max(0,maxHp()-S.hp));
      S.hp=clamp1255(S.hp+h,0,maxHp());num1255(hero.x,hero.y-124,'+'+fa(h),'#69f0ae',28);
      fx1255(hero.x,hero.y,'heal',sk.color,140)}
    if(sk.mult&&f&&!f.dead){
      const p=foePos1255(f);face1255(p.x,p.y);
      if(weaponRange1255()>=300||sk.aoe){
        RT.proj.push({x:hero.x,y:hero.y-60,tx:p.x,ty:p.y-50,t:0,life:.38,foe:f,sk,color:sk.color});
      }else damageFoe1255(f,sk.mult,sk);
      if(sk.aoe)for(const o of RT.foes)if(o!==f&&!o.dead){
        const q=foePos1255(o);if(dist1255(p.x,p.y,q.x,q.y)<=sk.aoe)damageFoe1255(o,sk.mult*.65,sk)}
      fx1255(p.x,p.y,'aoe',sk.color,sk.aoe||110);
    }
    hud();save();updateBar1255();
  };
  if(sk.cast>0){RT.cast={sk,until:t+sk.cast,total:sk.cast,finish};
    if(f){const p=foePos1255(f);RT.tele.push({x:p.x,y:p.y,r:sk.aoe||90,color:'#69f0ae',until:t+sk.cast,friendly:true})}
  }else finish();
  updateBar1255();
};
function nearestFoe1255(maxD){let best=null,bd=maxD||1e9;
  for(const f of RT.foes)if(!f.dead){const p=foePos1255(f),d=dist1255(hero.x,hero.y,p.x,p.y);
    if(d<bd){bd=d;best=f}}return best}
function aggroScan1255(){
  if(calm1255()||idle1255())return;
  const i=typeof sceneInfo==='function'?sceneInfo():null;
  if(!i||i.kind!=='zone'||typeof livingByScene==='undefined')return;
  if(typeof livingCooldownUntil!=='undefined'&&Date.now()<livingCooldownUntil)return;
  const list=livingByScene[i.r+'-'+i.zi]||[];
  for(const e of list){
    if(!e||e.state==='dead'||(e.deadUntil&&e.deadUntil>Date.now()))continue;
    if(RT.foes.some(f=>f.ent===e&&!f.dead))continue;
    const d=dist1255(hero.x,hero.y,e.x,e.y);
    if(d<150){ /* aggro ring: warn first, damage only after foe reaches hero */
      const mob={mob:e.def?e.def.name:'هیولا',name:sceneName(scene),region:i.r,zi:i.zi,
        mi:e.slot>=8?e.slot-3:e.slot%6,lv:(i.r-1)*10+Math.min(9,(i.zi-1)*2+(e.slot%2)),
        def:e.def,livingId:e.id,packMates:[]};
      addFoe1255(makeFoe1255(mob,e,'living'));
    }
  }
}
function foeTick1255(f,dt){
  const p=foePos1255(f),d=dist1255(hero.x,hero.y,p.x,p.y),t=nowS();
  if(f.hitFlash>0)f.hitFlash-=dt;
  if(f.status&&t<f.status.until&&Math.random()<dt*1.2){
    const sd=Math.max(1,Math.round(f.max*.012));f.hp-=sd;RT.dealt+=sd;
    num1255(p.x,p.y-104,f.status.icon+' '+fa(sd),'#ffab91',19);
    if(f.hp<=0)return killFoe1255(f);
  }else if(f.status)f.status=null;
  const rank=f.ee.rank||'normal';
  const ph=rank==='boss'?(f.hp<f.max*.33?3:f.hp<f.max*.66?2:1):1;
  if(ph>f.phase){f.phase=ph;f.ee.derived.physAtk=Math.round(f.ee.derived.physAtk*1.15);
    f.ee.derived.magAtk=Math.round(f.ee.derived.magAtk*1.15);
    fx1255(p.x,p.y,'phase','#ff1744',240);RT.shake=Math.max(RT.shake,8);
    toast('🔥 '+foeName1255(f)+' وارد فاز '+fa(ph)+' شد!');snd1255(120)}
  /* leash: too far from home or hero idle/panel -> return, no forced damage */
  const homeD=dist1255(p.x,p.y,f.homeX,f.homeY);
  if(homeD>900||d>980||idle1255()||calm1255()){
    if(f.ent&&f.kind==='living'){f.ent.alert=0;f.ent.state='return'}
    f.dead=true;if(RT.target===f)RT.target=null;return;
  }
  const range=rank==='boss'?118:92;
  if(d>range){
    const sp=(f.ent&&f.ent.speed?f.ent.speed:118)*(rank==='boss'?1.05:1)*(f.phase===3?1.25:1);
    if(f.ent&&typeof moveLiving==='function'&&f.kind==='living'){f.ent.alert=1;f.ent.state='chase';
      moveLiving(f.ent,hero.x,hero.y,sp,dt)}
    else{const dx=(hero.x-p.x)/d,dy=(hero.y-p.y)/d;
      if(f.ent){f.ent.x+=dx*sp*dt;f.ent.y+=dy*sp*dt;f.ent.dir=dx>=0?1:-1}
      else{f.x+=dx*sp*dt;f.y+=dy*sp*dt}}
  }else{
    f.atkT-=dt;
    if(f.atkT<=0){f.atkT=rank==='boss'?1.5:1.9;hero.actionT=Math.max(hero.actionT||0,.12);
      fx1255(p.x,p.y-40,'foeAtk','#ff8a80',96);damageHero1255(f,1)}
  }
  /* monster ability: red telegraph first, dodgeable */
  f.abilT-=dt;
  if(f.abilT<=0&&d<520){
    f.abilT=rank==='boss'?(f.phase===3?3.2:4.6):6.5;
    const cone=rank==='boss'||Math.random()<.4;
    RT.tele.push({x:hero.x,y:hero.y,r:rank==='boss'?190:140,color:'#ff1744',
      until:t+(rank==='boss'?1.1:1.3),foe:f,cone,ang:Math.atan2(hero.y-p.y,hero.x-p.x),
      fx:p.x,fy:p.y,mult:rank==='boss'?1.9:1.55});
    snd1255(220);
  }
}
function tick1255(){
  const t=nowS();let dt=Math.min(.12,t-RT.lastTick);RT.lastTick=t;
  if(RT.hitstop>0){RT.hitstop-=dt;dt*=.15}
  try{
    if(typeof S==='undefined'||typeof hero==='undefined')return;
    if(scene!==RT.sceneKey){RT.sceneKey=scene;
      RT.foes=RT.foes.filter(f=>f.sceneKey===scene&&!f.dead);
      if(RT.target&&RT.target.dead)RT.target=null}
    if(t-(RT.aggroT1256||0)>.18){RT.aggroT1256=t;aggroScan1255()} /* v1256 aggro scan 5.5Hz, not every frame */
    RT.stamina=clamp1255(RT.stamina+dt*(RT.foes.some(f=>!f.dead)?9:16),0,100);
    if(RT.cast&&t>=RT.cast.until)RT.cast.finish();
    for(const pr of RT.proj){pr.t+=dt;const k=clamp1255(pr.t/pr.life,0,1);
      pr.cx=pr.x+(pr.tx-pr.x)*k;pr.cy=pr.y+(pr.ty-pr.y)*k-Math.sin(k*Math.PI)*46;
      if(k>=1&&!pr.done){pr.done=true;if(pr.foe&&!pr.foe.dead)damageFoe1255(pr.foe,pr.sk.mult,pr.sk)}}
    RT.proj=RT.proj.filter(p=>!p.done);
    for(const tl of RT.tele)if(t>=tl.until&&!tl.done){tl.done=true;
      if(!tl.friendly&&tl.foe&&!tl.foe.dead){
        const inside=tl.cone?dist1255(hero.x,hero.y,tl.fx,tl.fy)<tl.r+120&&
          Math.abs(Math.atan2(Math.sin(Math.atan2(hero.y-tl.fy,hero.x-tl.fx)-tl.ang),
            Math.cos(Math.atan2(hero.y-tl.fy,hero.x-tl.fx)-tl.ang)))<.62
          :dist1255(hero.x,hero.y,tl.x,tl.y)<=tl.r;
        fx1255(tl.cone?tl.fx+Math.cos(tl.ang)*150:tl.x,tl.cone?tl.fy+Math.sin(tl.ang)*150:tl.y,
          'blast','#ff1744',tl.r);RT.shake=Math.max(RT.shake,6);
        if(inside)damageHero1255(tl.foe,tl.mult);
        else num1255(hero.x,hero.y-120,'جاخالی از منطقه!','#80d8ff',20);
      }}
    RT.tele=RT.tele.filter(x=>!x.done);
    for(const f of RT.foes)if(!f.dead)foeTick1255(f,dt);
    RT.foes=RT.foes.filter(f=>!f.dead);
    /* companion assist in world */
    if(RT.target&&!RT.target.dead&&S.companion&&Math.random()<dt*.28){
      const p=foePos1255(RT.target);fx1255(p.x,p.y-50,'companion','#ffab91',80);
      RT.target.hp-=Math.max(1,Math.round(heroStats().derived.physAtk*.22));
      if(RT.target.hp<=0)killFoe1255(RT.target);
    }
    /* auto-attack + chase */
    const f=RT.target&&!RT.target.dead?RT.target:null;
    if(f&&RT.auto&&!calm1255()&&!idle1255()){
      const p=foePos1255(f),d=dist1255(hero.x,hero.y,p.x,p.y),range=weaponRange1255();
      face1255(p.x,p.y);
      const manual=(typeof joyVec!=='undefined'&&(Math.abs(joyVec.x)>.12||Math.abs(joyVec.y)>.12))||
        (typeof keys!=='undefined'&&(keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown));
      if(d>range&&!manual&&typeof moveTarget!=='undefined')
        moveTarget={x:p.x-(p.x-hero.x)/d*range*.8,y:p.y-(p.y-hero.y)/d*range*.8};
      RT.atkT-=dt;
      if(d<=range&&RT.atkT<=0&&!RT.cast){
        RT.atkT=range>=300?1.15:.92;hero.actionT=.45;hero.lastInput1253=Date.now();
        if(range>=300)RT.proj.push({x:hero.x,y:hero.y-60,tx:p.x,ty:p.y-50,t:0,life:.34,foe:f,
          sk:{mult:1,color:'#ffe9a8',name:'حمله خودکار'},color:'#ffe9a8'});
        else{fx1255((hero.x+p.x)/2,(hero.y+p.y)/2-40,'slash','#ffffff',110);damageFoe1255(f,1,null)}
      }
    }
    for(const n of RT.nums){n.t+=dt;n.y+=n.vy*dt;n.vy*=.92}
    RT.nums=RT.nums.filter(n=>n.t<1.15);
    for(const e of RT.fx)e.t+=dt;RT.fx=RT.fx.filter(e=>e.t<e.life);
    RT.shake=Math.max(0,RT.shake-dt*26);
    const busy1256=RT.foes.length||RT.target||RT.cast||RT.proj.length||RT.tele.length||RT.fx.length||RT.nums.length;
    if(busy1256||RT.overlayDirty1256)drawOverlay1255();
    if(busy1256||t-(RT.barT1256||0)>.25){RT.barT1256=t;updateBar1255()} /* v1256 idle city: no full-screen clear / DOM bar work every frame (FPS3) */
  }catch(e){}
  requestAnimationFrame(tick1255);
}

/* ---- exact approved layout: logo/currencies TL, zone/PvP TC, circular
   minimap + right buttons TR, party left, loot feed left, target plate TC,
   joystick BL (existing), cast bar + HP/energy/stamina + QWER bar bottom ---- */
function buildUi1255(){
  if($id('rt1255')){ /* v1256 static HUD already in city from first paint; adopt it, only overlay canvas is module-owned */
    if(!$id('rtCanvas1255')){const oc=document.createElement('canvas');oc.id='rtCanvas1255';
      oc.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none';
      document.body.appendChild(oc);RT.oc=oc}
    updateBar1255();return}
  const st=document.createElement('style');st.textContent=`
#mini{top:calc(10px + env(safe-area-inset-top,0px))!important;left:auto!important;
 right:calc(10px + env(safe-area-inset-right,0px))!important;border-radius:50%!important;
 padding:4px!important;overflow:hidden}
#mini canvas{width:148px!important;height:148px!important;border-radius:50%}
#quick{top:calc(172px + env(safe-area-inset-top,0px))!important;right:calc(14px + env(safe-area-inset-right,0px))!important;
 left:auto!important;flex-direction:column!important}
#questTrack{left:calc(10px + env(safe-area-inset-left,0px))!important;right:auto!important;
 top:calc(238px + env(safe-area-inset-top,0px))!important}
#pot{display:none!important}
#act{bottom:calc(158px + env(safe-area-inset-bottom,0px))!important;padding:8px 22px!important;font-size:15px!important}
#rt1255{position:fixed;inset:0;z-index:55;pointer-events:none;font-family:var(--f,Tahoma)}
#rtTop{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));
 background:linear-gradient(160deg,rgba(26,18,48,.92),rgba(10,8,24,.88));border:2px solid #d4af37;
 border-radius:14px;padding:6px 12px;color:#ffe9a8;box-shadow:0 4px 16px #000c;max-width:46vw}
#rtTop .logo{font-weight:1000;letter-spacing:2px;font-size:19px;color:#ffd75e;
 text-shadow:0 2px 0 #7a4d00,0 0 14px #d4af3766}
#rtTop .cur{font-size:13px;font-weight:900;display:flex;gap:10px;flex-wrap:wrap}
#rtParty{position:absolute;top:calc(96px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));
 display:flex;flex-direction:column;gap:5px}
.rtFrame{background:rgba(12,10,28,.86);border:1.5px solid #d4af37;border-radius:10px;
 padding:4px 9px;color:#fff;font-size:12px;font-weight:900;min-width:128px}
.rtFrame .bar{height:7px;background:#311;border-radius:99px;overflow:hidden;margin-top:2px}
.rtFrame .bar i{display:block;height:100%;background:linear-gradient(90deg,#69f0ae,#00c853)}
#rtFeed{position:absolute;left:calc(10px + env(safe-area-inset-left,0px));bottom:calc(232px + env(safe-area-inset-bottom,0px));
 color:#ffe9a8;font-size:12.5px;font-weight:900;text-shadow:0 2px 4px #000;line-height:1.9;max-width:44vw}
#rtTarget{position:absolute;top:calc(74px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);
 background:linear-gradient(180deg,rgba(40,8,16,.94),rgba(16,6,20,.92));border:2px solid #e53935;
 border-radius:14px;padding:6px 16px;color:#fff;text-align:center;min-width:230px;box-shadow:0 6px 20px #000d}
#rtTarget .nm{font-weight:1000;font-size:16px}
#rtTarget .bar{height:13px;background:#2b0a0a;border:1px solid #ff8a80;border-radius:99px;overflow:hidden;margin-top:3px}
#rtTarget .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff1744,#ff7043)}
#rtBottom{position:absolute;left:50%;transform:translateX(-50%);
 bottom:calc(8px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;gap:5px;
 pointer-events:none;width:min(96vw,640px)}
#rtCast{width:min(72vw,380px);height:16px;background:rgba(10,8,24,.9);border:1.5px solid #ffd75e;
 border-radius:99px;overflow:hidden;color:#fff;font-size:11px;font-weight:900;text-align:center;position:relative}
#rtCast i{position:absolute;inset:0;width:0;background:linear-gradient(90deg,#7c4dff,#00b0ff)}
#rtCast span{position:relative;z-index:1}
.rtBars{width:min(78vw,430px);display:flex;flex-direction:column;gap:3px}
.rtBar{height:15px;border:1.5px solid #000000aa;border-radius:99px;overflow:hidden;position:relative;
 background:rgba(0,0,0,.65);color:#fff;font-size:11px;font-weight:1000;text-align:center}
.rtBar i{position:absolute;inset:0;width:100%}
.rtBar span{position:relative;z-index:1;text-shadow:0 1px 3px #000}
#rtHp i{background:linear-gradient(90deg,#c62828,#ff5252)}
#rtMp i{background:linear-gradient(90deg,#1565c0,#40c4ff)}
#rtSt i{background:linear-gradient(90deg,#2e7d32,#69f0ae)}
#rtSkills{display:flex;gap:7px;align-items:flex-end;pointer-events:auto}
.rtSkill{width:62px;height:62px;border-radius:50%;border:3px solid #d4af37;cursor:pointer;position:relative;
 background:radial-gradient(circle at 35% 28%,#4a3577,#17102e 72%);color:#fff;font-size:26px;
 box-shadow:0 5px 16px #000c,inset 0 0 0 2px #0008}
.rtSkill small{position:absolute;top:-7px;left:-4px;background:#ffd75e;color:#3a2400;border-radius:99px;
 font-size:12px;font-weight:1000;padding:1px 7px}
.rtSkill .cd{position:absolute;inset:0;border-radius:50%;background:rgba(0,0,0,.72);color:#fff;
 display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:1000}
.rtSkill.locked{filter:grayscale(1) brightness(.6)}
.rtSmall{width:46px;height:46px;font-size:20px;border-width:2.5px}
.rtSmall.on{border-color:#69f0ae;box-shadow:0 0 14px #69f0ae88}
@media(max-width:600px){#mini canvas{width:116px!important;height:116px!important}
 #quick{top:calc(140px + env(safe-area-inset-top,0px))!important}
 .rtSkill{width:54px;height:54px;font-size:22px}.rtSmall{width:40px;height:40px;font-size:17px}
 #rtTop .logo{font-size:15px}#rtTarget{min-width:190px;top:calc(66px + env(safe-area-inset-top,0px))}}`;
  document.head.appendChild(st);
  const d=document.createElement('div');d.id='rt1255';d.innerHTML=`
<div id="rtTop"><div class="logo">⚔️ ETRANOM</div><div class="cur" id="rtCur"></div></div>
<div id="rtParty"></div><div id="rtFeed"></div>
<div id="rtTarget" style="display:none"></div>
<div id="rtBottom">
 <div id="rtCast" style="visibility:hidden"><i></i><span></span></div>
 <div class="rtBars">
  <div class="rtBar" id="rtHp"><i></i><span></span></div>
  <div class="rtBar" id="rtMp"><i></i><span></span></div>
  <div class="rtBar" id="rtSt"><i></i><span></span></div>
 </div>
 <div id="rtSkills"></div>
</div>`;
  document.body.appendChild(d);
  const oc=document.createElement('canvas');oc.id='rtCanvas1255';
  oc.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none';
  document.body.appendChild(oc);RT.oc=oc;
}
let barCache1255='';
function updateBar1255(){
  if(!$id('rt1255'))return;
  const t=nowS(),sk=skills1255();
  const key=[S.coins,S.pot,Math.round(S.hp),Math.round(S.mp),Math.round(RT.stamina),
    sk.map(s=>s.key+s.icon+Math.ceil(Math.max(0,(RT.cd[s.key]||0)-t))).join(','),
    RT.target?RT.target.id+Math.ceil(RT.target.hp):'',RT.auto,RT.dismounted,
    Math.ceil(Math.max(0,RT.potCd-t)),Math.ceil(Math.max(0,RT.foodCd-t)),
    Math.ceil(Math.max(0,RT.rollCd-t)),RT.lootFeed.join('|'),
    RT.cast?Math.round((1-(RT.cast.until-t)/RT.cast.total)*20):''].join('|');
  if(key===barCache1255)return;barCache1255=key;
  $id('rtCur').innerHTML='🪙 '+fa(S.coins||0)+' &nbsp;💎 '+fa((S.loot&&S.loot.shard)||0)+
    ' &nbsp;🧪 '+fa(S.pot||0)+' &nbsp;⭐ سطح '+fa(S.lv);
  const party=(typeof myParty==='function'&&myParty())||null;
  const guild=(typeof myGuild==='function'&&myGuild())||null;
  let ph='<div class="rtFrame">👑 '+escHtml(S.heroName||'قهرمان')+' • '+fa(S.lv)+
    '<div class="bar"><i style="width:'+clamp1255(S.hp/maxHp()*100,0,100)+'%"></i></div></div>';
  const members=party&&Array.isArray(party.members)?party.members.slice(0,4):[];
  for(const m of members)ph+='<div class="rtFrame">🟢 '+escHtml(m.name||m.heroName||'یار')+
    '<div class="bar"><i style="width:100%"></i></div></div>';
  if(guild)ph+='<div class="rtFrame">🏰 '+escHtml(guild.name||'انجمن')+'</div>';
  $id('rtParty').innerHTML=ph;
  $id('rtFeed').innerHTML=RT.lootFeed.map(escHtml).join('<br>');
  const f=RT.target&&!RT.target.dead?RT.target:null,tt=$id('rtTarget');
  if(f){tt.style.display='block';
    tt.innerHTML='<div class="nm">'+(f.ee.rank==='boss'?'💀 ':f.ee.rank==='miniboss'?'☠️ ':'')+
      escHtml(foeName1255(f))+' • سطح '+fa(f.ee.lv)+
      (f.phase>1?' • فاز '+fa(f.phase):'')+(f.status?' '+f.status.icon:'')+'</div>'+
      '<div class="bar"><i style="width:'+clamp1255(f.hp/f.max*100,0,100)+'%"></i></div>'+
      '<div style="font-size:12px;font-weight:900">'+fa(Math.max(0,Math.ceil(f.hp)))+' / '+fa(f.max)+'</div>';
  }else tt.style.display='none';
  const setBar=(id,v,m,label)=>{const e=$id(id);if(!e)return;
    e.querySelector('i').style.width=clamp1255(v/m*100,0,100)+'%';
    e.querySelector('span').textContent=label+' '+fa(Math.round(v))+'/'+fa(m)};
  setBar('rtHp',S.hp,maxHp(),'❤️ جان');setBar('rtMp',S.mp,maxMp(),'🔷 انرژی');
  setBar('rtSt',RT.stamina,100,'🟢 استقامت');
  const cast=$id('rtCast');
  if(RT.cast){cast.style.visibility='visible';
    cast.querySelector('i').style.width=clamp1255((1-(RT.cast.until-t)/RT.cast.total)*100,0,100)+'%';
    cast.querySelector('span').textContent=RT.cast.sk.icon+' '+RT.cast.sk.name;
  }else cast.style.visibility='hidden';
  let h='';
  for(const s of sk){const cd=Math.max(0,(RT.cd[s.key]||0)-t);
    h+='<button class="rtSkill'+(S.lv<s.unlock?' locked':'')+'" title="'+escHtml(s.name)+
      ' ('+s.key+')" onclick="rtCast1255(\''+s.key+'\')"><small>'+s.key+'</small>'+s.icon+
      (cd>0?'<span class="cd">'+fa(Math.ceil(cd))+'</span>':'')+'</button>'}
  const small=(fn,icon,title,cd,on)=>'<button class="rtSkill rtSmall'+(on?' on':'')+'" title="'+title+
    '" onclick="'+fn+'()">'+icon+(cd>0?'<span class="cd">'+fa(Math.ceil(cd))+'</span>':'')+'</button>';
  h+=small('rtRoll1255','🌀','غلت (Space)',Math.max(0,RT.rollCd-t),false);
  h+=small('rtPotion1255','🧪','معجون',Math.max(0,RT.potCd-t),false);
  h+=small('rtFood1255','🍖','غذا',Math.max(0,RT.foodCd-t),RT.foodUntil>t);
  h+=small('rtMount1255','🐴','مرکب',0,!RT.dismounted);
  h+=small('rtAuto1255','⚔️','حمله خودکار',0,RT.auto);
  $id('rtSkills').innerHTML=h;
  const pill=$id('placePill');
  if(pill){const zone=typeof sceneName==='function'?sceneName(scene):'';
    const danger=/^z/.test(scene)||scene==='bossroom'||scene==='sky';
    pill.textContent='📍 '+zone+(danger?' • ⚔️ PvP آزاد':' • 🕊️ امن')+
      ' • '+fa(Math.round(hero.x/10))+','+fa(Math.round(hero.y/10));}
}
function w2s1255(wx,wy){const cam=camera(),r=cv.getBoundingClientRect();
  return{x:r.left+r.width/2+(wx-cam.x)*cam.z,y:r.top+r.height/2+(wy-cam.y)*cam.z,z:cam.z}}
function drawOverlay1255(){
  if(!RT.oc)return;const oc=RT.oc;
  if(oc.width!==innerWidth||oc.height!==innerHeight){oc.width=innerWidth;oc.height=innerHeight;RT.ocx1256=null}
  const g=RT.ocx1256||(RT.ocx1256=oc.getContext('2d'));g.clearRect(0,0,oc.width,oc.height);
  RT.overlayDirty1256=RT.foes.length||RT.tele.length||RT.proj.length||RT.fx.length||RT.nums.length;
  if(calm1255()&&!RT.foes.length)return;
  const shx=RT.shake?(Math.random()*2-1)*RT.shake:0,shy=RT.shake?(Math.random()*2-1)*RT.shake:0;
  /* telegraphs: red circle / cone, dotted aggro ring */
  for(const tl of RT.tele){const remain=Math.max(0,tl.until-nowS());
    g.save();g.translate(shx,shy);
    if(tl.cone){const c=w2s1255(tl.fx,tl.fy);
      g.fillStyle='rgba(255,23,68,.30)';g.strokeStyle='#ff1744';g.lineWidth=3;
      g.beginPath();g.moveTo(c.x,c.y);
      g.arc(c.x,c.y,(tl.r+120)*c.z,tl.ang-.62,tl.ang+.62);g.closePath();g.fill();g.stroke();
    }else{const c=w2s1255(tl.x,tl.y);
      g.fillStyle=tl.friendly?'rgba(105,240,174,.22)':'rgba(255,23,68,.30)';
      g.strokeStyle=tl.color;g.lineWidth=3;g.setLineDash([9,7]);
      g.beginPath();g.ellipse(c.x,c.y,tl.r*c.z,tl.r*.46*c.z,0,0,7);g.fill();g.stroke();
      g.setLineDash([]);g.beginPath();
      g.ellipse(c.x,c.y,tl.r*c.z*(1-remain/1.3),tl.r*.46*c.z*(1-remain/1.3),0,0,7);
      g.strokeStyle='#fff';g.lineWidth=2;g.stroke();}
    g.restore()}
  for(const f of RT.foes){const p=foePos1255(f),c=w2s1255(p.x,p.y);
    g.save();g.translate(shx,shy);
    /* dotted aggro ring */
    g.strokeStyle='rgba(255,82,82,.75)';g.lineWidth=2;g.setLineDash([6,8]);
    g.beginPath();g.ellipse(c.x,c.y,150*c.z,69*c.z,0,0,7);g.stroke();g.setLineDash([]);
    /* target ring */
    if(RT.target===f){g.strokeStyle='#ffea00';g.lineWidth=4;
      g.beginPath();g.ellipse(c.x,c.y,58*c.z,24*c.z,0,0,7);g.stroke();
      g.strokeStyle='#ff1744';g.lineWidth=2.5;
      g.beginPath();g.ellipse(c.x,c.y,68*c.z,29*c.z,0,0,7);g.stroke();
      g.fillStyle='#ffea00';g.beginPath();
      g.moveTo(c.x,c.y-118*c.z);g.lineTo(c.x-11,c.y-140*c.z);g.lineTo(c.x+11,c.y-140*c.z);
      g.closePath();g.fill()}
    /* health plate */
    const w=104,hp=clamp1255(f.hp/f.max,0,1);
    g.fillStyle='rgba(0,0,0,.72)';g.fillRect(c.x-w/2,c.y-104*c.z,w,15);
    g.fillStyle=hp>.35?'#ff5252':'#ff1744';g.fillRect(c.x-w/2+1,c.y-103*c.z,(w-2)*hp,13);
    g.fillStyle='#fff';g.font='900 12px Tahoma';g.textAlign='center';
    g.fillText((f.ee.rank==='boss'?'💀 ':'')+foeName1255(f)+' '+fa(f.ee.lv),c.x,c.y-108*c.z);
    if(f.hitFlash>0){g.fillStyle='rgba(255,255,255,.35)';
      g.beginPath();g.ellipse(c.x,c.y-46*c.z,44*c.z,58*c.z,0,0,7);g.fill()}
    if(f.kind==='virtual'){g.font='64px serif';g.fillText((f.mob&&f.mob.mobIcon)||'👹',c.x,c.y-16*c.z)}
    g.restore()}
  /* hero ring + cape/sword arc hook (frame sheet held for approval) */
  const hc=w2s1255(hero.x,hero.y);g.save();g.translate(shx,shy);
  g.strokeStyle='rgba(105,240,174,.9)';g.lineWidth=3;
  g.beginPath();g.ellipse(hc.x,hc.y,46*hc.z,19*hc.z,0,0,7);g.stroke();
  if(hero.actionT>0){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=5;
    g.beginPath();g.arc(hc.x,hc.y-46*hc.z,66*hc.z,-.4,1.5);g.stroke()}
  g.restore();
  for(const pr of RT.proj){const c=w2s1255(pr.cx||pr.x,pr.cy||pr.y);
    g.save();g.fillStyle=pr.color;g.shadowColor=pr.color;g.shadowBlur=18;
    g.beginPath();g.arc(c.x,c.y,11,0,7);g.fill();
    g.strokeStyle=pr.color;g.lineWidth=4;g.beginPath();
    g.moveTo(c.x-(pr.tx-pr.x)*.08,c.y-(pr.ty-pr.y)*.08);g.lineTo(c.x,c.y);g.stroke();g.restore()}
  for(const e of RT.fx){const c=w2s1255(e.x,e.y),k=e.t/e.life;
    g.save();g.globalAlpha=1-k;g.strokeStyle=e.color;g.fillStyle=e.color;
    g.lineWidth=e.kind==='crit'?6:4;
    g.beginPath();g.ellipse(c.x,c.y,(e.r*k+14)*c.z,(e.r*k+14)*.44*c.z,0,0,7);g.stroke();
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2+k*2;
      g.beginPath();g.arc(c.x+Math.cos(a)*e.r*k*c.z,c.y+Math.sin(a)*e.r*k*.44*c.z,3.4,0,7);g.fill()}
    if(e.kind==='death'||e.kind==='loot'){g.font='900 20px Tahoma';g.textAlign='center';
      g.fillText(e.kind==='loot'?'✨🎁✨':'💀',c.x,c.y-70*k-10)}
    g.restore()}
  for(const n of RT.nums){const c=w2s1255(n.x,n.y);
    g.save();g.globalAlpha=1-n.t/1.15;g.font='1000 '+n.size+'px Tahoma';
    g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.85)';
    g.strokeText(n.txt,c.x,c.y);g.fillStyle=n.color;g.fillText(n.txt,c.x,c.y);g.restore()}
}
/* tap/click target: foe first, else ground move (existing handler) */
document.addEventListener('pointerdown',e=>{
  if(calm1255()||e.target.closest&&e.target.closest('button,input,textarea,select,a,#joy,#mini,#panelWrap,#authGate,#createGate,#rtSkills'))return;
  const cam=camera(),r=cv.getBoundingClientRect();
  const wx=cam.x+(e.clientX-r.left-r.width/2)/cam.z,wy=cam.y+(e.clientY-r.top-r.height/2)/cam.z;
  let best=null,bd=130;
  const cands=RT.foes.filter(f=>!f.dead);
  const i=typeof sceneInfo==='function'?sceneInfo():null;
  if(i&&i.kind==='zone'&&typeof livingByScene!=='undefined'){
    for(const en of (livingByScene[i.r+'-'+i.zi]||[])){
      if(!en||en.state==='dead')continue;
      const d=dist1255(wx,wy,en.x,en.y-40);
      if(d<bd){bd=d;best={ent:en,r:i.r,zi:i.zi}}
    }
  }
  for(const f of cands){const p=foePos1255(f),d=dist1255(wx,wy,p.x,p.y-40);
    if(d<bd){bd=d;best={foe:f}}}
  /* PvP hook: remote player target plate only in danger zones, no fake damage */
  if(!best&&typeof remotePlayers!=='undefined'&&/^z/.test(scene)){
    for(const rp of remotePlayers.values())if(rp.scene===scene&&dist1255(wx,wy,rp.x,rp.y-40)<110){
      toast('⚔️ '+rp.name+' • سطح '+fa(rp.lv)+' — PvP در منطقه خطر؛ نبرد تن‌به‌تن از پژواک/دوئل انجام می‌شود.');
      return;
    }
  }
  if(best&&best.foe){rtTarget1255(best.foe);hero.lastInput1253=Date.now();
    e.stopPropagation();e.preventDefault();return}
  if(best&&best.ent){const en=best.ent;
    const mob={mob:en.def?en.def.name:'هیولا',name:sceneName(scene),region:best.r,zi:best.zi,
      mi:en.slot>=8?en.slot-3:en.slot%6,lv:(best.r-1)*10+Math.min(9,(best.zi-1)*2+(en.slot%2)),
      def:en.def,livingId:en.id,packMates:[]};
    const f=addFoe1255(makeFoe1255(mob,en,'living'));rtTarget1255(f);
    hero.lastInput1253=Date.now();e.stopPropagation();e.preventDefault()}
},true);
addEventListener('keydown',e=>{
  const tag=e.target&&e.target.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||calm1255())return;
  const inCombat=RT.foes.some(f=>!f.dead)||RT.target;
  const map={KeyQ:'Q',KeyW:'W',KeyE:'E',KeyR:'R'};
  if(map[e.code]&&(inCombat||e.code==='KeyQ'||e.code==='KeyR')){
    e.preventDefault();e.stopPropagation();rtCast1255(map[e.code]);return}
  if(e.code==='Space'&&inCombat){e.preventDefault();e.stopPropagation();rtRoll1255()}
  if(e.code==='KeyF')rtPotion1255();
  if(e.code==='KeyG')rtFood1255();
},true);
buildUi1255();
requestAnimationFrame(tick1255);
window.__rtCombat1255={cardBattleRemoved:true,realTimeMap:true,qwer:true,hudInCityFirstPaint1256:true,idleTickThrottled1256:true,
  classes:Object.keys(CLASS_SKILLS).length,specs:Object.keys(SPEC_STATS).length,
  telegraphs:true,aggroLeash:true,bossPhases:true,idleCalm:true,
  animationFramesHeldForApproval:true,noSql:true};
})();
