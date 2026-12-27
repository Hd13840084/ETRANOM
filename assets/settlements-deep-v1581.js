/* v1581 settlements deepening + REAL sharp lights (Eron: lights blurry/
   unreal). Bright defined core, tight natural halo (steep falloff),
   light pool on ground, sharp lit windows with frames, centre well/
   fire glow, stars/moon, fireflies. Day: lamp posts + identity door
   lanterns visible. Same 10-minute clock. No extra button, no SQL. */
(function(){
 if(typeof drawSettlement!=='function')return;
 const prev=drawSettlement;
 function hour(){return window.__gameHour1580!==undefined?window.__gameHour1580:((Date.now()/1000)%600)/600*24}
 function dark(h){if(h>=19.5||h<5)return 1;if(h>=18)return (h-18)/1.5;if(h<6.5)return 1-(h-5)/1.5;return 0}
 let lamps=0,windows=0;
 function sharp(x,y,r,col,a){ /* tight halo + bright core, no blur blob */
   const g=x.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,'rgba(255,252,238,'+(0.95*a)+')');
   g.addColorStop(0.10,col.replace('A',(0.85*a).toFixed(3)));
   g.addColorStop(0.38,col.replace('A',(0.34*a).toFixed(3)));
   g.addColorStop(0.72,col.replace('A',(0.10*a).toFixed(3)));
   g.addColorStop(1,col.replace('A','0'));
   x.fillStyle=g;x.beginPath();x.arc(x,y,r,0,7);x.fill();
   x.fillStyle='rgba(255,255,246,'+(0.98*a)+')';
   x.beginPath();x.arc(x,y,Math.max(2.2,r*0.055),0,7);x.fill();lamps++}
 function pool(x,y,r,col,a){x.save();x.translate(x,y);x.scale(1,0.42);
   const g=x.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,col.replace('A',(0.42*a).toFixed(3)));
   g.addColorStop(0.62,col.replace('A',(0.20*a).toFixed(3)));
   g.addColorStop(0.92,col.replace('A',(0.05*a).toFixed(3)));
   g.addColorStop(1,col.replace('A','0'));
   x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore()}
 function win(x,y,w,h,a){x.fillStyle='rgba(255,196,92,'+(0.94*a)+')';
   x.fillRect(x-w/2,y-h/2,w,h);
   x.fillStyle='rgba(255,238,190,'+(0.9*a)+')';x.fillRect(x-w/2+2,y-h/2+2,w-4,h*0.36);
   x.strokeStyle='rgba(38,24,14,'+(0.9*a)+')';x.lineWidth=2.4;
   x.strokeRect(x-w/2,y-h/2,w,h);
   x.beginPath();x.moveTo(x,y-h/2);x.lineTo(x,y+h/2);
   x.moveTo(x-w/2,y);x.lineTo(x+w/2,y);x.stroke();windows++}
 function lampPost(x,y,d,t,seed){const fl=0.92+0.08*Math.sin(t*7+seed);
   x.fillStyle='rgba(24,20,28,0.92)';x.fillRect(x-2.5,y-58,5,58);
   x.fillRect(x-9,y-72,18,16);
   x.fillStyle=d>0.03?'rgba(255,214,130,'+(0.95*d*fl)+')':'rgba(190,200,215,0.75)';
   x.fillRect(x-6,y-69,12,10);
   if(d>0.03){sharp(x,y-64,86,'rgba(255,176,72,A)',d*fl);pool(x,y+8,96,'rgba(255,176,72,A)',d)}}
 drawSettlement=function(cam){
  prev(cam);
  if(!SETTLEMENTS[scene])return;
  const st=SETTLEMENTS[scene],h=hour(),d=dark(h),t=performance.now()/1000;
  lamps=0;windows=0;
  const z=1; /* caller already transformed x to world coords */
  const vw=(cam&&cam.viewW)||1600,vh=(cam&&cam.viewH)||1200;
  const camX=cam&&cam.x!=null?cam.x:hero.x,camY=cam&&cam.y!=null?cam.y:hero.y;
  const X=wx=>wx,Y=wy=>wy;
  if(d>0.02){x.fillStyle='rgba(6,8,30,'+(0.30*d)+')';
    x.fillRect(camX-vw/2-80,camY-vh/2-80,vw+160,vh+160)}
  /* building windows, door lanterns, ground pools, identity accent */
  for(const b of st.buildings){
    const bx=X(b.x),by=Y(b.y);
    if(bx<camX-vw/2-420||bx>camX+vw/2+420||by<camY-vh/2-420||by>camY+vh/2+420)continue;
    if(d>0.03){
      win(bx-86*z,by-118*z,30*z,42*z,d);win(bx+86*z,by-118*z,30*z,42*z,d);
      win(bx,by-196*z,34*z,46*z,d);
      sharp(bx-86*z,by-118*z,64*z,'rgba(255,176,72,A)',0.8*d);
      sharp(bx+86*z,by-118*z,64*z,'rgba(255,176,72,A)',0.8*d);
      sharp(bx,by-40*z,74*z,'rgba(255,190,84,A)',d);
      pool(bx,by+34*z,150*z,'rgba(255,176,72,A)',d);
    }
    lampPost(bx-150*z,by+30*z,d,t,b.x);lampPost(bx+150*z,by+30*z,d,t,b.y);
  }
  /* centre well / fire: sharp core, pool, rising sparks at night */
  if(st.center){const cx=X(st.center[0]),cy=Y(st.center[1]);
    if(cx>camX-vw/2-300&&cx<camX+vw/2+300&&cy>camY-vh/2-300&&cy<camY+vh/2+300){
      if(d>0.03){const fire=scene==='ironhollow';
        sharp(cx,cy-30*z,(fire?120:96)*z,fire?'rgba(255,128,44,A)':'rgba(120,200,255,A)',d);
        pool(cx,cy+40*z,190*z,fire?'rgba(255,140,52,A)':'rgba(110,190,255,A)',d);
        for(let i=0;i<14;i++){const ph=(t*0.35+i/14)%1;
          x.fillStyle='rgba(255,210,130,'+(d*(1-ph)*0.9)+')';
          x.beginPath();x.arc(cx+Math.sin(i*7.3+ph*5)*26*z,cy-(30+ph*90)*z,2.2,0,7);x.fill()}
      }
      lampPost(cx-170*z,cy+40*z,d,t,11);lampPost(cx+170*z,cy+40*z,d,t,23);
    }}
  /* gate lanterns */
  if(st.gate){const gx=X(st.gate[0]),gy=Y(st.gate[1]);
    lampPost(gx-90*z,gy+60*z,d,t,31);lampPost(gx+90*z,gy+60*z,d,t,47)}
  if(d>0.05){ /* stars + moon, sharp */
    for(let i=0;i<70;i++){const sx=camX-vw/2+((i*173.3)%vw),sy=camY-vh/2+((i*97.7)%(vh*0.55));
      x.fillStyle='rgba(230,238,255,'+(d*(0.35+0.55*Math.abs(Math.sin(t*0.8+i))))+')';
      x.fillRect(sx,sy,2,2)}
    sharp(camX+vw/2-86,camY-vh/2+74,54,'rgba(190,210,255,A)',0.85*d);
    x.fillStyle='rgba(240,246,255,'+(0.95*d)+')';
    x.beginPath();x.arc(camX+vw/2-86,camY-vh/2+74,15,0,7);x.fill();
    x.fillStyle='rgba(205,218,240,'+(0.8*d)+')';
    x.beginPath();x.arc(camX+vw/2-92,camY-vh/2+68,3.4,0,7);x.arc(camX+vw/2-80,camY-vh/2+80,2.6,0,7);x.fill();
    /* fireflies: tiny sharp points drifting */
    for(let i=0;i<26;i++){const fx=camX-vw/2+((i*211.7+t*(6+i%5))%vw),fy=camY-vh*0.2+((i*83.1+Math.sin(t*0.7+i)*30)%(vh*0.6));
      x.fillStyle='rgba(190,255,150,'+(d*(0.4+0.6*Math.abs(Math.sin(t*1.6+i*2))))+')';
      x.beginPath();x.arc(fx,fy,2.1,0,7);x.fill()}
  }
  window.__settlementsDeep1581={scene,buildings:st.buildings.length,lamps,windows,dark:d,hour:h,sharpLights:true,extraButton:false,newSql:false};
 };
})();
