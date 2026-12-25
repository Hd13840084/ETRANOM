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
  const s=165;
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
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#46352a','rgba(96,74,52,.55)','rgba(64,48,36,.6)',
      (px,py)=>py>380&&py<970);
    ents.push(ashMassif(),
      signPost(900,1080,'تپه‌های خاکستر — از مسیر پیچ‌درپیچ بالا برو'),
      signPost(1420,1580,'دیده‌بان قله ↗'));
    T3.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*1.9+8)));
    V3.forEach((v,k)=>ents.push(vent(v[0],v[1],k*2.7+3)));
    ROCKS.slice(0,4).forEach((r,k)=>ents.push(rock(r[0]+900,r[1]+240,.8,k+5)));
  }
};
const STONES4=[[700,1136],[796,1052],[716,964]];
function river4(cam){
  const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
  if(vy>1240||vy+cam.viewH<860)return;
  const g=x.createLinearGradient(0,920,0,1180);
  g.addColorStop(0,'#2b7fb8');g.addColorStop(.5,'#1f6da8');g.addColorStop(1,'#2b7fb8');
  x.fillStyle=g;x.beginPath();x.moveTo(vx,934);
  for(let px=vx;px<=vx+cam.viewW;px+=90)x.lineTo(px,934+Math.sin(px*.005)*18);
  for(let px=vx+cam.viewW;px>=vx;px-=90)x.lineTo(px,1166+Math.sin(px*.004+2)*18);
  x.closePath();x.fill();
  /* animated current streaks + foam */
  x.strokeStyle='rgba(210,240,255,.55)';x.lineCap='round';
  for(let k=0;k<26;k++){
    const px=vx+((hash(k,7)*1600+T*130)%(cam.viewW+240))-120;
    const py=966+hash(k,13)*168;
    x.lineWidth=3.4;x.beginPath();x.moveTo(px,py);
    x.quadraticCurveTo(px+34,py+Math.sin(T*3+k)*4,px+72,py);x.stroke();
  }
  /* jumping fish */
  for(let k=0;k<3;k++){const ph=(T*.55+k*.37)%1;
    if(ph<.34){const px=560+k*430+ph*130,py=1050-Math.sin(ph/.34*Math.PI)*66;
      x.save();x.translate(px,py);x.rotate(-.7+ph*3.4);
      x.fillStyle='#bcd8e8';x.beginPath();x.ellipse(0,0,22,8,0,0,7);x.fill();
      x.beginPath();x.moveTo(-20,0);x.lineTo(-34,-11);x.lineTo(-34,11);x.closePath();x.fill();
      x.restore();
      x.strokeStyle='rgba(220,245,255,.7)';x.lineWidth=3;
      x.beginPath();x.ellipse(560+k*430,1054,16+ph*70,5+ph*16,0,0,7);x.stroke()}}
  /* bank stones + reeds separate */
  for(let px=Math.floor(vx/92)*92;px<vx+cam.viewW+92;px+=92){
    for(const by of[926+Math.sin(px*.005)*18,1174+Math.sin(px*.004+2)*18]){
      if(Math.abs(px-730)<150||Math.abs(px-1360)<130)continue;
      shadowE(px,by+10,38);
      x.fillStyle=hash(px,by)<.5?'#6e6252':'#7f7260';x.beginPath();
      x.ellipse(px,by,40,19,hash(px,by)*.6,0,7);x.fill();
      x.strokeStyle='#4d6b34';x.lineWidth=5;x.lineCap='round';
      for(let j=-1;j<2;j++){const sway=Math.sin(T*2+px*.03+j)*5;
        x.beginPath();x.moveTo(px+j*14,by+4);
        x.quadraticCurveTo(px+j*14+sway,by-34,px+j*14+sway*1.7,by-58);x.stroke()}
    }
  }
}
function steppingStones(){
  const on=STONES4.some(s=>dist(hero.x,hero.y,s[0],s[1])<66);
  return{y:1160,x:750,f:()=>{
    for(const s of STONES4){
      shadowE(s[0],s[1]+22,62);
      x.strokeStyle='rgba(220,245,255,.65)';x.lineWidth=4;
      x.beginPath();x.ellipse(s[0],s[1]+16,66+Math.sin(T*2.6+s[0])**2*10,20,0,0,7);x.stroke();
      x.fillStyle='#6e6252';x.beginPath();x.ellipse(s[0],s[1],60,34,.12,0,7);x.fill();
      x.fillStyle='#94876e';x.beginPath();x.ellipse(s[0]-8,s[1]-8,42,21,.12,0,7);x.fill();
      x.fillStyle='rgba(90,130,70,.55)';x.beginPath();
      x.ellipse(s[0]+18,s[1]+6,20,9,.4,0,7);x.fill();
    }
    if(on)label(750,852,'🪨 سنگ‌های گذر رود ورداش','#ffd75e',19,true);
  }};
}
function boat4(){
  const onBoat=Math.abs(hero.x-1360)<60&&hero.y>910&&hero.y<1190;
  const bob=Math.sin(T*1.8)*5,tilt=Math.sin(T*1.4)*.035;
  return{y:1176,x:1360,f:()=>{
    /* docks both banks */
    for(const dy of[918,1182]){
      shadowE(1360,dy+18,104);
      x.fillStyle='#6b4c2e';x.fillRect(1276,dy-16,168,42);
      x.strokeStyle='rgba(40,26,14,.7)';x.lineWidth=4;
      for(let px=1296;px<1440;px+=34){x.beginPath();x.moveTo(px,dy-16);x.lineTo(px,dy+26);x.stroke()}
      for(const px of[1292,1428]){x.fillStyle='#4c3624';
        x.beginPath();x.ellipse(px,dy+30,13,9,0,0,7);x.fill();
        x.fillRect(px-6,dy-34,12,62)}
    }
    x.save();x.translate(1360,1050+bob);x.rotate(tilt);
    shadowE(0,132,74);
    x.fillStyle='#5d4026';x.beginPath();
    x.moveTo(-56,-118);x.quadraticCurveTo(-72,0,-46,118);
    x.quadraticCurveTo(0,146,46,118);x.quadraticCurveTo(72,0,56,-118);
    x.quadraticCurveTo(0,-92,-56,-118);x.closePath();x.fill();
    x.fillStyle='#7a5a38';x.beginPath();x.ellipse(0,0,44,104,0,0,7);x.fill();
    x.strokeStyle='rgba(40,26,14,.65)';x.lineWidth=5;
    for(let py=-84;py<92;py+=36){x.beginPath();x.moveTo(-42,py);
      x.quadraticCurveTo(0,py+12,42,py);x.stroke()}
    x.strokeStyle='#4c3624';x.lineWidth=11;x.lineCap='round';
    x.beginPath();x.moveTo(40,-30);x.lineTo(104,44);x.stroke(); /* oar */
    x.fillStyle='#8a6c44';x.beginPath();x.ellipse(112,56,20,11,.7,0,7);x.fill();
    x.fillStyle='#c0392b';x.beginPath();x.arc(-34,-104,9,0,7);x.fill();
    x.restore();
    if(onBoat)label(1360,846,'⛵ قایق رود ورداش','#ffd75e',19,true);
  }};
}
function plainCamp(px,py){
  return{y:py,x:px,f:()=>{
    shadowE(px,py+14,120);
    x.fillStyle='#8a6c4a';x.beginPath();
    x.moveTo(px-104,py+26);x.lineTo(px,py-116);x.lineTo(px+104,py+26);x.closePath();x.fill();
    x.fillStyle='#6e5638';x.beginPath();
    x.moveTo(px,py-116);x.lineTo(px+104,py+26);x.lineTo(px+26,py+26);x.closePath();x.fill();
    x.fillStyle='#2e2118';x.beginPath();
    x.moveTo(px-30,py+26);x.lineTo(px,py-52);x.lineTo(px+30,py+26);x.closePath();x.fill();
    x.strokeStyle='#4c3624';x.lineWidth=7;
    x.beginPath();x.moveTo(px,py-116);x.lineTo(px,py-146);x.stroke();
    if(dist(hero.x,hero.y,px,py)<320)label(px,py-176,'⛺ اردوگاه دشت جنوبی','#ffd75e',19,true);
  }};
}
const T4=[[320,560,.95],[1680,520,1],[420,1560,.9],[1700,1580,.95],[980,1420,.8]];
AREAS.z1_4={
  solids(px,py){
    if(px<110||px>1938||py<110||py>1917)return true;
    if(dist(px,py,1024,1780)<62||dist(px,py,1024,300)<62)return true;
    if(py>928&&py<1172){
      const stones=STONES4.some(s=>dist(px,py,s[0],s[1])<62);
      const boat=Math.abs(px-1360)<48;
      if(!stones&&!boat)return true;
    }
    if(dist(px,py,520,1400)<86)return true; /* camp tent */
    for(const t of T4)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#4a5a34','rgba(104,128,66,.55)','rgba(70,92,46,.6)',
      (px,py)=>py>900&&py<1200);
    river4(cam);
    /* southern plain wildflowers */
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    for(let gy=1240;gy<1900;gy+=120)for(let gx=180;gx<1900;gx+=120){
      if(gx<vx-40||gx>vx+cam.viewW+40||gy<vy-40||gy>vy+cam.viewH+40)continue;
      const h=hash(gx,gy);if(h<.42)continue;
      x.fillStyle=h<.68?'#e8c85a':h<.86?'#d88ab0':'#f2ead8';
      for(let k=0;k<5;k++){x.beginPath();
        x.arc(gx+hash(k,gx)*70,gy+hash(gy,k)*54,5.5,0,7);x.fill()}
    }
    ents.push(steppingStones(),boat4(),plainCamp(520,1400),
      signPost(880,1280,'رود ورداش — سنگ گذر یا قایق'),
      signPost(1520,760,'دشت جنوبی ↓'));
    T4.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*2.2+12)));
  }
};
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
    x.beginPath();x.ellipse(1024,548,12,20+5*f,0,0,7);x.fill();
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
    if(dist(hero.x,hero.y,1420,560)<430)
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
    for(const t of T5)if(dist(px,py,t[0],t[1])<34*t[2])return true;
    return false;
  },
  draw(cam,ents){
    groundGen(cam,'#3d3226','rgba(88,72,50,.55)','rgba(56,46,34,.6)',null);
    WALLS5.forEach(w=>ents.push(ruinWall(w)));
    ents.push(rootGate(),towerClimb(),bossArena(),
      shrine(700,1480),
      signPost(900,1460,'ویرانه‌های ریشه‌پوش — دروازه ریشه‌ای ↑'),
      signPost(600,900,'برج شکسته ↖'));
    T5.forEach((t,k)=>ents.push(burntTree(t[0],t[1],t[2],k*2.4+16)));
    VENTS.forEach((v,k)=>ents.push(vent(v[0]+500,v[1]+300,k*3.1+6)));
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
                 {x:1024,y:300,t:i.zi>=5?'👑 باس منطقه':'⬆️ محدوده '+fa(i.zi+1)}])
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
