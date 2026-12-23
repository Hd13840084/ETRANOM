/* v232 multipart buildings (Eron approved): buildings are entities, not a
   photo stuck on the map. Stone base sunk in soil, contact + directional
   shadow (light upper-left, shadow lower-right), AO under eaves, stone path
   joined to the road, attached props (lantern/barrel/bush/sign), chimney
   smoke, night window glow, roof/front fade while hero is behind. */
function bHash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function drawBuildingBase(b){
  const f=b.fp,x0=f[0],x1=f[1],w=x1-x0,baseY=b.y+72,night=(new Date().getHours()>=20||new Date().getHours()<6);
  x.save();
  /* directional shadow lower-right + contact shadow */
  x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
  x.moveTo(x0+18,baseY-6);x.lineTo(x1+18,baseY-6);x.lineTo(x1+86,baseY+34);x.lineTo(x0+86,baseY+34);x.closePath();x.fill();
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();
  x.ellipse(b.x,baseY+2,w*.52,17,0,0,7);x.fill();
  /* stone foundation sunk in soil + dirt/grass fringe */
  x.fillStyle='#6d6257';x.fillRect(x0+6,baseY-16,w-12,18);
  x.fillStyle='#857768';for(let px=x0+14;px<x1-20;px+=34)x.fillRect(px,baseY-13,26,5);
  x.fillStyle='rgba(74,58,40,.8)';x.fillRect(x0-4,baseY+1,w+8,7);
  x.strokeStyle='#3f7a44';x.lineWidth=3;
  const seed=bHash(b.id||b.name||'b');
  for(let i=0;i<14;i++){const gx=x0+((seed>>i)%Math.max(40,w-20))+10;
    x.beginPath();x.moveTo(gx,baseY+6);x.lineTo(gx+Math.sin(T*1.6+i)*3,baseY-8-(i%4)*3);x.stroke()}
  /* stone path from entrance step joining the road */
  for(let i=0;i<5;i++){const py=baseY+16+i*24,pw=64-i*4;
    x.fillStyle=i%2?'#9a8d78':'#aa9c84';x.beginPath();
    x.ellipse(b.x+(i%2?5:-5),py,pw/2,11,0,0,7);x.fill();
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();
    x.ellipse(b.x+(i%2?5:-5),py+5,pw/2,6,0,0,Math.PI);x.fill()}
  /* attached props with own shadow: lantern, barrel, bush */
  const lx=x0+26;
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(lx+8,baseY+8,20,6,0,0,7);x.fill();
  x.fillStyle='#3a2c1c';x.fillRect(lx-3,baseY-92,6,96);
  x.fillStyle=night?'#ffd75e':'#c9b98a';x.fillRect(lx-11,baseY-112,22,26);
  if(night){const g=x.createRadialGradient(lx,baseY-99,4,lx,baseY-99,96);
    g.addColorStop(0,'rgba(255,190,80,.5)');g.addColorStop(1,'rgba(255,190,80,0)');
    x.fillStyle=g;x.beginPath();x.arc(lx,baseY-99,96,0,7);x.fill()}
  const bx=x1-34;
  x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(bx+8,baseY+8,24,7,0,0,7);x.fill();
  x.fillStyle='#7a5636';x.fillRect(bx-17,baseY-44,34,46);
  x.strokeStyle='#4a3420';x.lineWidth=3;
  x.beginPath();x.moveTo(bx-17,baseY-32);x.lineTo(bx+17,baseY-32);
  x.moveTo(bx-17,baseY-12);x.lineTo(bx+17,baseY-12);x.stroke();
  x.fillStyle='#2e5d34';for(const[o,r]of[[-16,20],[14,23],[0,27]]){
    x.beginPath();x.arc(bx-52+o+Math.sin(T*1.7+seed)*1.6,baseY-18-r*.4,r,0,7);x.fill()}
  /* chimney smoke + swinging sign */
  for(let i=0;i<4;i++){const q=((T*.22+i/4+seed%7/7)%1);
    x.globalAlpha=.34*(1-q);x.fillStyle='#cfd4dc';x.beginPath();
    x.arc(b.x+w*.28+q*36,b.y-168-q*74,10+q*20,0,7);x.fill()}
  x.globalAlpha=1;
  const sw=Math.sin(T*1.9+seed)*.08;
  x.save();x.translate(x1-58,b.y-96);x.rotate(sw);
  x.strokeStyle='#3a2c1c';x.lineWidth=4;x.beginPath();
  x.moveTo(0,0);x.lineTo(0,18);x.stroke();
  x.fillStyle='#a87f52';x.fillRect(-30,18,60,34);
  x.strokeStyle='#5a4030';x.strokeRect(-30,18,60,34);
  x.font='20px Vazirmatn,Tahoma';x.textAlign='center';x.textBaseline='middle';
  x.fillText(b.icon||'🏠',0,36);x.restore();
  x.restore();
}
const _drawBuilding232=drawBuilding;
drawBuilding=function(b,nearest){
  drawBuildingBase(b);
  if(nearest)label(b.x,b.y-150,b.icon+' '+b.name,b.acc);
};
/* front/roof strip: solid in front of hero, fades while hero behind so the
   hero stays visible instead of vanishing under a photo strip */
drawBuildingFront=function(b,photo,mw,mh){
  if(!plateReady(photo))return;const f=b.fp,x0=f[0],x1=f[1],y0=b.y-46,y1=b.y+72;
  if(hero.y>y1-6||hero.x<x0-30||hero.x>x1+30)return;
  const behind=hero.y<y1-14&&hero.x>x0-10&&hero.x<x1+10;
  const kx=photo.naturalWidth/mw,ky=photo.naturalHeight/mh;
  x.save();x.globalAlpha=behind?.34:1;
  x.beginPath();x.rect(x0,y0,x1-x0,y1-y0);x.clip();
  x.imageSmoothingEnabled=true;
  x.drawImage(photo,x0*kx,y0*ky,(x1-x0)*kx,(y1-y0)*ky,x0,y0,x1-x0,y1-y0);
  x.restore();
  /* AO under eaves */
  x.save();x.fillStyle='rgba(0,0,0,.28)';x.fillRect(x0+4,y0+8,x1-x0-8,12);x.restore();
};
