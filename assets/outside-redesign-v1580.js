/* v1580 outside-city redesign: day + complete dark night with
   clearly visible lights (Eron: night lights were off/invisible).
   Same 10-minute game clock as Ash City/settlements. Lamp posts,
   bridge lanterns, hall/house windows, plaza lanterns and canal
   reflections are separate living entities culled to the view;
   district identity accent per housing district. No extra button,
   no new SQL, houses/plots/bridges/collision untouched. */
(function(){
  if(typeof drawOutside!=='function')return;
  const DW=4096,DH=4054,CENTERS=[480,1240,2000,2760,3520];
  const CANAL_Y=2325,BRIDGES=[650,1370,2048,2726,3446];
  const ACCENT=['#57d977','#4fc3e8','#e8b34f','#b48ce8','#e8d44f',
    '#4f8ce8','#4fe8c3','#8ce84f','#e84fd0','#ffb34f'];
  function hour1580(){return ((Date.now()/1000)%1800)/1800*24}
  function darkness1580(h){
    if(h>=19.5||h<5)return 1;
    if(h>=18)return (h-18)/1.5;
    if(h<6.5)return 1-(h-5)/1.5;
    return 0;
  }
  function hash1580(a,b){let n=(a*374761393+b*668265263)^0x5bf03635;
    n=(n^(n>>13))*1274126177;return ((n^(n>>16))>>>0)/4294967295}
  function glow1580(px,py,r,color,alpha){
    /* v1581 sharp real light: bright defined core, tight steep halo,
       defined light pool on the ground below. No blur blob. */
    const rr=r*0.66;
    const g=x.createRadialGradient(px,py,0,px,py,rr);
    g.addColorStop(0,'rgba(255,252,238,1)');
    g.addColorStop(0.10,color);
    g.addColorStop(0.38,color.replace(/,[\d.]+\)$/,',.34)'));
    g.addColorStop(0.72,color.replace(/,[\d.]+\)$/,',.10)'));
    g.addColorStop(1,'rgba(0,0,0,0)');
    x.save();x.globalAlpha=alpha;
    x.globalCompositeOperation='lighter';
    x.fillStyle=g;x.beginPath();x.arc(px,py,rr,0,7);x.fill();
    x.fillStyle='rgba(255,255,246,.98)';
    x.beginPath();x.arc(px,py,Math.max(2.2,r*0.035),0,7);x.fill();
    x.translate(px,py+r*0.52);x.scale(1,0.42);
    const pg=x.createRadialGradient(0,0,0,0,0,r*0.78);
    pg.addColorStop(0,color.replace(/,[\d.]+\)$/,',.30)'));
    pg.addColorStop(0.65,color.replace(/,[\d.]+\)$/,',.13)'));
    pg.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=pg;x.beginPath();x.arc(0,0,r*0.78,0,7);x.fill();
    x.restore();
  }
  function lamp1580(px,py,dark,accent,scale){
    const s=scale||1;
    x.save();
    x.fillStyle='rgba(0,0,0,.30)';
    x.beginPath();x.ellipse(px,py+3,16*s,5*s,0,0,7);x.fill();
    x.strokeStyle='#2c2438';x.lineWidth=5*s;x.lineCap='round';
    x.beginPath();x.moveTo(px,py);x.lineTo(px,py-64*s);x.stroke();
    x.fillStyle='#3a2f4d';
    x.beginPath();x.moveTo(px-13*s,py-64*s);
    x.lineTo(px,py-84*s);x.lineTo(px+13*s,py-64*s);
    x.closePath();x.fill();
    const lit=dark>.08;
    x.fillStyle=lit?'#ffd98a':'#cfd8e8';
    x.beginPath();x.arc(px,py-58*s,8*s,0,7);x.fill();
    x.strokeStyle='#241c33';x.lineWidth=2*s;x.stroke();
    x.restore();
    if(lit){
      glow1580(px,py-58*s,120*s,'rgba(255,190,90,.85)',.55*dark);
      glow1580(px,py-58*s,44*s,'rgba(255,230,170,.95)',.8*dark);
      if(accent)glow1580(px,py-58*s,26*s,accent,.35*dark);
    }
  }
  function window1580(px,py,w,h,dark){
    if(dark<=.08)return;
    x.save();
    x.fillStyle='rgba(255,196,92,'+(.94*dark)+')';
    x.fillRect(px-w/2,py-h/2,w,h);
    x.fillStyle='rgba(255,238,190,'+(.9*dark)+')';
    x.fillRect(px-w/2+2,py-h/2+2,w-4,h*0.36);
    x.strokeStyle='rgba(90,50,20,'+(.9*dark)+')';x.lineWidth=2;
    x.strokeRect(px-w/2,py-h/2,w,h);
    x.beginPath();x.moveTo(px,py-h/2);x.lineTo(px,py+h/2);
    x.moveTo(px-w/2,py);x.lineTo(px+w/2,py);x.stroke();
    x.restore();
    glow1580(px,py,64,'rgba(255,190,90,.8)',.5*dark);
  }
  function houseWindows1580(hx,baseY,dark,seed){
    /* two lit windows + door lantern on the house front */
    window1580(hx-86,baseY-128,30,40,dark);
    window1580(hx+86,baseY-128,30,40,dark);
    if(hash1580(seed,7)>.35)window1580(hx,baseY-196,26,34,dark);
    lamp1580(hx+150,baseY+16,dark,null,.8);
    lamp1580(hx-150,baseY+16,dark,null,.8);
    lamp1580(hx-210,baseY-60,dark,null,.7);
    lamp1580(hx+210,baseY-60,dark,null,.7);
  }
  const prevDraw1580=drawOutside;
  drawOutside=function(cam){
    prevDraw1580(cam);
    if(typeof scene==='undefined'||scene!=='outside')return;
    try{
      const h=hour1580(),dark=darkness1580(h);
      window.__gameHour1580=h;window.__outsideDark1580=dark;
      const camX=cam&&cam.x!=null?cam.x:hero.x;
      const camY=cam&&cam.y!=null?cam.y:hero.y;
      const vw=(cam&&cam.viewW)||1600,vh=(cam&&cam.viewH)||1200;
      const vx0=camX-vw/2-260,vx1=camX+vw/2+260;
      const vy0=camY-vh/2-300,vy1=camY+vh/2+300;
      const inView=(px,py)=>px>vx0&&px<vx1&&py>vy0&&py<vy1;
      if(dark>0){
        /* complete dark blue-purple night over the whole view */
        x.save();
        x.fillStyle='rgba(10,12,44,'+(.62*dark)+')';
        x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
        x.fillStyle='rgba(38,16,72,'+(.20*dark)+')';
        x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
        x.restore();
      }
      let lamps=0,windows=0;
      for(let d=1;d<=10;d++){
        const col=(d-1)%5,row=Math.floor((d-1)/5);
        const rx=col*DW,ry=row*DH,accent=ACCENT[d-1];
        if(rx+DW<vx0||rx>vx1||ry+DH<vy0||ry>vy1)continue;
        /* bridge lanterns: both ends + centre of all 5 bridges */
        for(const bx of BRIDGES){
          const px=rx+bx,cy=ry+CANAL_Y;
          for(const dy of[-150,0,150]){
            if(!inView(px-120,cy+dy))continue;
            lamp1580(px-118,cy+dy+40,dark,accent,.9);lamps++;
            if(inView(px+120,cy+dy)){
              lamp1580(px+118,cy+dy+40,dark,accent,.9);lamps++;}
          }
          /* canal light reflection under the bridge */
          if(dark>.08&&inView(px,cy))
            glow1580(px,cy+30,190,'rgba(90,160,255,.7)',.35*dark);
        }
        for(let q=0;q<5;q++){
          const cy=ry+CENTERS[q];
          /* road lamps along each quarter street */
          for(let lx=192;lx<DW;lx+=384){
            const px=rx+lx,py=cy+238;
            if(!inView(px,py))continue;
            lamp1580(px,py,dark,null,1);lamps++;
          }
          /* quarter hall: lit windows + accent crystals */
          const hx=rx+DW/2,baseY=cy+(q===2?50:150);
          if(inView(hx,baseY)){
            houseWindows1580(hx,baseY,dark,d*10+q);windows+=3;lamps+=4;
            if(dark>.08){
              glow1580(hx-190,baseY-40,54,accent,.55*dark);
              glow1580(hx+190,baseY-40,54,accent,.55*dark);
            }
          }
          /* decorative houses + player plot houses */
          for(const hx2 of[rx+650,rx+1370,rx+2726,rx+3446]){
            if(!inView(hx2,cy+150))continue;
            houseWindows1580(hx2,cy+150,dark,d*100+q*4+hx2%97);
            windows+=3;lamps+=4;
          }
        }
      }
      /* central plaza lanterns + stall lights */
      const pcx=10240,pcy=4054;
      if(inView(pcx,pcy)){
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4;
          lamp1580(pcx+Math.cos(a)*560,pcy+Math.sin(a)*400,
            dark,'#ffd75e',1.05);lamps++;
        }
        if(dark>.08)glow1580(pcx,pcy,520,
          'rgba(255,200,110,.8)',.30*dark);
      }
      /* hero lantern light: hero clearly visible at night */
      if(dark>.08&&typeof hero!=='undefined')
        glow1580(hero.x,hero.y-60,240,
          'rgba(255,214,140,.9)',.5*dark);
      if(dark>.25){
        /* stars + moon in screen space */
        x.save();
        x.setTransform(typeof DPR!=='undefined'?DPR:1,0,0,
          typeof DPR!=='undefined'?DPR:1,0,0);
        const sw=typeof W!=='undefined'?W:1280;
        for(let i=0;i<90;i++){
          const sx=hash1580(i,31)*sw,sy=hash1580(i,57)*240;
          const tw=.35+.65*Math.abs(Math.sin(Date.now()/900+i));
          x.globalAlpha=dark*tw*.9;x.fillStyle='#e8eeff';
          x.fillRect(sx,sy,2,2);
        }
        x.globalAlpha=dark;
        glow1580(sw-120,84,90,'rgba(220,232,255,.9)',.8*dark);
        x.fillStyle='#f4f7ff';
        x.beginPath();x.arc(sw-120,84,26,0,7);x.fill();
        x.fillStyle='rgba(180,196,230,.55)';
        x.beginPath();x.arc(sw-130,76,6,0,7);x.fill();
        x.beginPath();x.arc(sw-110,94,4,0,7);x.fill();
        x.restore();
        /* back to world transform for later painters */
        x.setTransform(typeof DPR!=='undefined'?DPR:1,0,0,
          typeof DPR!=='undefined'?DPR:1,0,0);
        x.translate((typeof W!=='undefined'?W:1280)/2,
          (typeof H!=='undefined'?H:720)/2);
        x.scale(cam&&cam.z?cam.z:1,cam&&cam.z?cam.z:1);
        x.translate(-camX,-camY);
      }
      window.__outsideRedesign1580={districts:10,bridges:50,
        lamps,windows,dark:Math.round(dark*100)/100,
        hour:Math.round(h*100)/100,extraButton:false,newSql:false};
    }catch(e){window.__outsideRedesign1580Error=String(e&&e.message||e)}
  };
})();
