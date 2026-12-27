/* v1558 Ash City redesign inside the previous game.
   Eron: remove Godot; account login/signup exactly as before;
   the changed Ash City must show inside his own previous game.
   Same buildings/layout/entities/collision as the previous game,
   darker Eldoria/ETRANOM mood, warm window/lamp glow, living ash
   and petals, readable building plaques. No engine, no extra
   button, no separate city, rest of game untouched. */
(function(){
  const prevDrawCity=drawCity;
  const LAMPS=[[760,760],[1288,760],[760,1240],[1288,1240],
    [1024,560],[520,1020],[1528,1020],[1024,1580]];
  const _pw1560={};
  function plaque(b){
    const px=b.x,py=(b.fp?b.fp[2]:b.y+96)+30;
    x.save();
    x.font='900 22px Vazirmatn,Tahoma';x.direction='rtl';
    const w=_pw1560[b.name]||(_pw1560[b.name]=x.measureText(b.name).width+26); /* v1560 plaque width cached, no measureText per frame */
    x.fillStyle='rgba(24,17,14,.88)';
    x.beginPath();x.roundRect(px-w/2,py-16,w,32,10);x.fill();
    x.strokeStyle='rgba(212,175,55,.9)';x.lineWidth=2;x.stroke();
    x.fillStyle='#fff3d6';x.textAlign='center';x.textBaseline='middle';
    x.fillText(b.name,px,py+1);
    x.restore();
  }
  drawCity=function(cam){
    prevDrawCity(cam);
    const vx=cam.x-cam.viewW/2,vy=cam.y-cam.viewH/2;
    x.save();
    /* dusky ash mood over the whole city view */
    x.fillStyle='rgba(34,24,16,.14)';
    x.fillRect(vx,vy,cam.viewW,cam.viewH);
    x.fillStyle='rgba(52,34,22,.10)';
    x.fillRect(vx,vy,cam.viewW,cam.viewH);
    /* warm lamp glow, flickering */
    for(let i=0;i<LAMPS.length;i++){
      const lx=LAMPS[i][0],ly=LAMPS[i][1];
      if(lx<vx-180||lx>vx+cam.viewW+180||ly<vy-180||ly>vy+cam.viewH+180)continue;
      const fl=.82+.18*Math.sin(T*7+i*1.7);
      if(!window.__lampGlow1560){const c=document.createElement('canvas');c.width=c.height=256;const g2=c.getContext('2d');const gr=g2.createRadialGradient(128,128,4,128,128,128);gr.addColorStop(0,'rgba(255,190,90,.34)');gr.addColorStop(1,'rgba(255,190,90,0)');g2.fillStyle=gr;g2.fillRect(0,0,256,256);window.__lampGlow1560=c} /* v1560 glow sprite once, no gradient per lamp per frame */
      const _r1560=120*fl;x.drawImage(window.__lampGlow1560,lx-_r1560,ly-_r1560,_r1560*2,_r1560*2);
      x.fillStyle='rgba(255,214,140,.95)';
      x.beginPath();x.arc(lx,ly,5,0,7);x.fill();
    }
    /* fountain crystal glow */
    if(!window.__fountainGlow1560){const c=document.createElement('canvas');c.width=c.height=256;const g2=c.getContext('2d');const gr=g2.createRadialGradient(128,128,6,128,128,128);gr.addColorStop(0,'rgba(255,205,120,.26)');gr.addColorStop(1,'rgba(255,205,120,0)');g2.fillStyle=gr;g2.fillRect(0,0,256,256);window.__fountainGlow1560=c}
    x.drawImage(window.__fountainGlow1560,FOUNTAIN.x-190,FOUNTAIN.y-230,380,380);
    /* living ash + petals drifting */
    for(let i=0;i<46;i++){
      const seed=i*137.5;
      const px=vx+((seed+T*(14+(i%5)*4))%(cam.viewW+80))-40;
      const py=vy+((seed*1.7+T*(9+(i%4)*3))%(cam.viewH+80))-40;
      x.fillStyle=i%3?'rgba(255,240,220,.5)':'rgba(240,220,200,.55)';
      x.beginPath();x.ellipse(px,py,3.2,1.8,(seed+T)%3,0,7);x.fill();
    }
    x.restore();
    for(const b of B){
      if(b.x<vx-260||b.x>vx+cam.viewW+260||
         b.y<vy-260||b.y>vy+cam.viewH+260)continue;
      if(near&&near.type==='entrance'&&near.b===b)continue;
      plaque(b);
    }
  };
  window.__ashCityRedesign1558={inPreviousGame:true,godot:false,
    buildings:11,plaques:true,livingAsh:true,extraButton:false};
})();
