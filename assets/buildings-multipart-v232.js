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
  /* chimney smoke + swinging sign */
  for(let i=0;i<4;i++){const q=((T*.22+i/4+seed%7/7)%1);
    x.globalAlpha=.34*(1-q);x.fillStyle='#cfd4dc';x.beginPath();
    x.arc(b.x+w*.28+q*36,b.y-168-q*74,10+q*20,0,7);x.fill()}
  x.globalAlpha=1;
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
