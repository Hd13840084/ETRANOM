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
  const s=170;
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
    const g=x.createRadialGradient(px,1060,4,px,1060,86);
    g.addColorStop(0,'rgba(255,120,40,'+(.30+.25*f)+')');
    g.addColorStop(1,'rgba(255,80,20,0)');
    x.fillStyle=g;x.beginPath();x.ellipse(px,1060,86,34,0,0,7);x.fill();
  }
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
    const g=x.createRadialGradient(px,py-6,3,px,py-6,58);
    g.addColorStop(0,'rgba(255,170,70,'+(.55+.35*f)+')');
    g.addColorStop(1,'rgba(255,90,25,0)');
    x.fillStyle=g;x.beginPath();x.ellipse(px,py-8,58,30,0,0,7);x.fill();
    x.fillStyle='rgba(255,220,160,.9)';x.beginPath();x.ellipse(px,py-4,17,7,0,0,7);x.fill();
    /* rising ember sparks */
    x.fillStyle='rgba(255,180,90,.85)';
    for(let k=0;k<4;k++){const rise=((T*46+seed*37+k*29)%86);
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
    if(dist(hero.x,hero.y,px,py)<300)label(px,py-196,'🔥 زیارتگاه خاکستر','#ffd75e',19,true);
  }};
}
function signPost(px,py,txt){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+8,34);
    x.fillStyle='#4c3624';x.fillRect(px-6,py-104,12,110);
    x.fillStyle='#7a5a38';x.beginPath();
    x.moveTo(px-86,py-138);x.lineTo(px+86,py-138);x.lineTo(px+104,py-108);
    x.lineTo(px+86,py-78);x.lineTo(px-86,py-78);x.closePath();x.fill();
    x.strokeStyle='#3a2818';x.lineWidth=4;x.stroke();
    if(dist(hero.x,hero.y,px,py)<420)label(px,py-108,txt,'#ffe9a8',19,true);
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
const TREES=[[300,620,1.05],[560,430,.9],[760,700,.8],[1330,560,.95],[420,1420,1.1],
 [700,1560,.85],[1400,1480,1.0],[1660,1240,.9],[260,1080,.8],[1790,700,.75]];
const ROCKS=[[480,880,1],[1520,980,.9],[880,380,.8],[1180,1620,.95],[320,1680,.8],[1720,1620,1.05]];
const VENTS=[[620,1180],[1450,760],[900,1420]];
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
    for(const v of VENTS)if(dist(px,py,v[0],v[1])<44)return true;
    if(dist(px,py,420,1240)<62)return true; /* shrine */
    return false;
  },
  draw(cam,ents){
    groundAsh(cam);ravine(cam);
    ents.push(logBridge(),rootSlope(),shrine(420,1240),
      signPost(880,1640,'جنگل سوخته — از تنهٔ افتاده رد شو'),
      signPost(1520,940,'شیب ریشه‌ای ↗'));
    TREES.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.7)));
    ROCKS.forEach((r,k)=>ents.push(rock(r[0],r[1],r[2],k)));
    VENTS.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.3)));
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
    if(dist(hero.x,hero.y,px,py)<300)label(px,py-rx*.62,'☠️ حوض سم خار','#b7d977',18,true);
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
const T2=[[1560,560,1],[1720,1020,.9],[620,1020,.85],[420,1560,1.05],[1580,1560,.95],[820,470,.8]];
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
    return false;
  },
  draw(cam,ents){
    groundThorn(cam);
    HEDGES.forEach(h=>ents.push(hedge(h)));
    ents.push(thornArch(),vineRamp(),
      signPost(900,1640,'بیشه خارزار — از طاق خار رد شو'),
      signPost(560,940,'شیب تاک ↖'));
    P2.forEach((p,k)=>ents.push(poisonPool(p[0],p[1],p[2],k*2.1)));
    T2.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.3+4)));
  }
};
window.__dangerSeparate1161={areas:AREAS,logCorridor:52,ravine:[946,1154]};
const prevDraw=drawRegionScene,prevSolid=solidAt;
drawRegionScene=function(cam){
  const a=AREAS[scene];
  if(!a){prevDraw(cam);return}
  const i=sceneInfo(),R=REGIONS[i.r-1];
  const ents=[];
  a.draw(cam,ents);
  /* gates labels */
  for(const g of[{x:1024,y:1780,t:'⬇️ مرکز منطقه '+fa(i.r)},
                 {x:1024,y:300,t:'⬆️ محدوده '+fa(i.zi+1)}])
    if(dist(hero.x,hero.y,g.x,g.y)<430)label(g.x,g.y-112,g.t,'#ffd75e',20);
  if(near&&near.x!==undefined){x.strokeStyle=near.type==='mob'?'#ff5a5a':'#ffd75e';
    x.lineWidth=4;x.beginPath();
    x.ellipse(near.x,near.type==='mob'?near.y+8:near.y+34,46+Math.sin(T*5)*5,16,0,0,7);x.stroke()}
  ents.push({y:BOSS_ROOM_POS.mini[1],x:BOSS_ROOM_POS.mini[0],
    f:()=>drawBossGateDoor(BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1],
      '🚪 اتاق مینی‌باس','#c07aff')});
  for(const e of spawnLiving(i.r,i.zi))if(!e.deadUntil)
    ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const rp of remotePlayers.values())if(rp.scene===scene)
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((p,q)=>p.y-q.y);
  const vy0=cam.y-cam.viewH/2-360,vy1=cam.y+cam.viewH/2+220;
  const vx0=cam.x-cam.viewW/2-320,vx1=cam.x+cam.viewW/2+320;
  for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f();
  label(1024,790,'🏛️ '+R.zones[i.zi-1],'#ffe9a8',21,true);
};
solidAt=function(px,py){
  const a=AREAS[scene];
  if(!a)return prevSolid(px,py);
  if(a.solids(px,py))return true;
  const i=sceneInfo();
  if(i)for(let mi=0;mi<mobCount(i.zi);mi++){
    if(defeatedMobs[i.r+'-'+i.zi+'-'+mi]>Date.now())continue;
    if(dist(px,py,MOB_POINTS[mi][0],MOB_POINTS[mi][1])<56)return true}
  return false;
};
})();
