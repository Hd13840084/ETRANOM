/* v1611 same living entities, allocation-free paths (v1610 batched canvas paths, batched canvas paths (v1606 living environment, deepened (Eron: city + 3 settlements +
   interiors alive, grass/trees/everything, exact and detailed).
   Settlements: seeded grass tufts ONLY on open ground (never on a
   building footprint or the centre well/fire), one shared wind gust
   wave bends every tuft/leaf together, butterflies with real
   two-wing flap by day, birds crossing, fireflies with halo by
   night, centre well ripple rings / ironhollow fire flicker.
   Interiors: dust motes in light, rising steam wisps, warm candle
   flicker pools, plant leaves swaying. Separate entities, view
   culled, no extra button, no pasted picture. */
(function(){
  const N=110,parts=[];
  for(let i=0;i<N;i++)parts.push({x:Math.random(),y:Math.random(),
    p:Math.random()*6.28,s:.5+Math.random(),k:i%5});
  const tufts={};
  function seedTufts(sid,st){
    if(tufts[sid])return tufts[sid];
    let seed=1606;for(const c of sid)seed=(seed*31+c.charCodeAt(0))>>>0;
    const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296};
    const out=[];let guard=0;
    while(out.length<150&&guard++<6000){
      const px=120+rnd()*1808,py=300+rnd()*1620;
      if(Math.hypot(px-st.center[0],py-st.center[1])<st.center[2]+70)continue;
      let bad=false;
      for(const b of st.buildings){
        if(px>b.fp[0]-30&&px<b.fp[1]+30&&py>b.fp[2]-360&&py<b.fp[2]+46){bad=true;break}
      }
      if(bad)continue;
      out.push({x:px,y:py,p:rnd()*6.28,s:.7+rnd()*.6,f:rnd()<.28});
    }
    tufts[sid]=out;return out;
  }
  function hour(){return window.__gameHour1580!==undefined?window.__gameHour1580:((Date.now()/1000)%1800)/1800*24}
  function gust(t,px,py){return .5+.5*Math.sin(t*.5-px*.0011+py*.0004)}
  function layer(cam,interior){
    const t=(typeof T!=='undefined'?T:performance.now()/1000);
    const vw=(cam&&cam.viewW)||1408,vh=(cam&&cam.viewH)||1760;
    const cx=cam&&cam.x!=null?cam.x:hero.x,cy=cam&&cam.y!=null?cam.y:hero.y;
    const night=hour()>=19.5||hour()<5;
    x.save();
    if(!interior&&SETTLEMENTS[scene]){
      const st=SETTLEMENTS[scene];
      /* v1608 same 150 tufts/flowers/gust, batched: one stroke path
         + two fill paths instead of ~500 canvas state changes/frame */
      const bends1608=window.__bends1611||(window.__bends1611=[]);bends1608.length=0;
      x.globalAlpha=.92;x.strokeStyle=night?'#2e6b4a':'#4e9a52';x.lineWidth=2.6;
      x.beginPath();
      for(const q of seedTufts(scene,st)){
        if(q.x<cx-vw/2-60||q.x>cx+vw/2+60||q.y<cy-vh/2-60||q.y>cy+vh/2+60)continue;
        const bend=Math.sin(t*1.7*q.s+q.p)*4+(gust(t,q.x,q.y)-.5)*13;
        if(q.f)bends1608.push([q,bend]);
        for(let bl=-1;bl<=1;bl++){
          x.moveTo(q.x+bl*5,q.y);
          x.quadraticCurveTo(q.x+bl*5+bend*.5,q.y-15*q.s,q.x+bl*7+bend,q.y-27*q.s);
        }
      }
      x.stroke();
      x.globalAlpha=.95;x.fillStyle=night?'#b48ae0':'#e08ac2';x.beginPath();
      for(const[q,bend]of bends1608){x.moveTo(q.x+bend+3.4,q.y-29*q.s);x.arc(q.x+bend,q.y-29*q.s,3.4,0,7);}
      x.fill();x.fillStyle='#ffe9a8';x.beginPath();
      for(const[q,bend]of bends1608){x.moveTo(q.x+bend+1.5,q.y-29*q.s);x.arc(q.x+bend,q.y-29*q.s,1.5,0,7);}
      x.fill();
      const ccx=st.center[0],ccy=st.center[1];
      if(Math.abs(ccx-cx)<vw/2+160&&Math.abs(ccy-cy)<vh/2+160){
        if(scene==='ironhollow'){
          for(let i=0;i<3;i++){
            const ph=(t*.9+i/3)%1;
            x.globalAlpha=.30*(1-ph);x.fillStyle='#ff9a4a';
            x.beginPath();x.ellipse(ccx,ccy-14-ph*46,20+ph*16,13+ph*22,0,0,7);x.fill();
          }
          x.globalAlpha=.16+.05*Math.sin(t*7.3);x.fillStyle='#ffb04a';
          x.beginPath();x.arc(ccx,ccy-16,86,0,7);x.fill();
        }else{
          for(let i=0;i<3;i++){
            const ph=(t*.32+i/3)%1;
            x.globalAlpha=.5*(1-ph);x.strokeStyle='#bfe8ff';x.lineWidth=2.4;
            x.beginPath();x.ellipse(ccx,ccy-8,12+ph*44,(12+ph*44)*.42,0,0,7);x.stroke();
          }
        }
      }
      if(!night){
        for(let i=0;i<7;i++){
          const ax=cx+Math.sin(i*2.39)*vw*.34,ay=cy+Math.cos(i*1.71)*vh*.30;
          const px=ax+Math.sin(t*.83+i*1.7)*72,py=ay+Math.sin(t*1.37+i)*38-28;
          const flap=.35+.65*Math.abs(Math.sin(t*10+i*1.3));
          x.globalAlpha=.95;x.fillStyle=['#e08ac2','#9ac9ff','#ffd75e'][i%3];
          x.beginPath(); /* v1610 both wings one path, no save/translate/rotate state churn */
          for(const sd of[-1,1]){
            const wx=px+sd*7*flap*Math.cos(.5),wy=py+sd*7*flap*Math.sin(.5);
            x.moveTo(wx+8*flap,wy);x.ellipse(wx,wy,8*flap,5,sd*.6,0,7);
          }
          x.fill();
          x.fillStyle='#3a2a4a';x.beginPath();x.ellipse(px,py,2,6,0,0,7);x.fill();
        }
        for(let i=0;i<3;i++){
          const ph=((t*.018*(1+i*.23)+i*.37)%1.3)-.15;
          const px=cx-vw/2+ph*vw,py=cy-vh*.34+Math.sin(t*.9+i*2)*26+i*54;
          const flap=Math.sin(t*9+i*2.1)*7;
          x.globalAlpha=.9;x.strokeStyle='#2c2440';x.lineWidth=3.4;x.lineCap='round';
          x.beginPath();x.moveTo(px-15,py-flap);x.quadraticCurveTo(px-5,py+3,px,py);
          x.quadraticCurveTo(px+5,py+3,px+15,py-flap);x.stroke();
        }
      }
    }
    /* v1610 same 110 living particles, batched: one fill path per
       kind instead of ~110 arc/fill + save/translate/rotate per frame.
       Alpha is the kind average; every mote/leaf/steam/candle/firefly
       keeps its own place, phase, sway and size. */
    let px1611=0,py1611=0,sw1611=0;const pos1610=q=>{px1611=cx-vw/2+((q.x+Math.sin(t*.05*q.s+q.p)*.02)%1)*vw;py1611=cy-vh/2+((q.y+t*.008*q.s)%1)*vh;sw1611=Math.sin(t*1.8*q.s+q.p)}; /* v1611 no per-particle array allocation */
    if(interior){
      x.globalAlpha=.25;x.fillStyle='#ffe9b8';x.beginPath();
      for(const q of parts)if(q.k===0){pos1610(q);const px=px1611,py=py1611;x.moveTo(px+2.2,py);x.arc(px,py,2.2,0,7)}
      x.fill();
      x.globalAlpha=.8;x.fillStyle='#5da86a';x.beginPath();
      for(const q of parts)if(q.k===1){pos1610(q);const px=px1611,py=py1611,sway=sw1611;
        x.moveTo(px+4,py-9);x.ellipse(px,py-9,4,11,sway*.35,0,7)}
      x.fill();
      x.globalAlpha=.10;x.fillStyle='#ffffff';x.beginPath();
      for(const q of parts)if(q.k===2){pos1610(q);const px=px1611,py=py1611;const ph=(t*.14*q.s+q.p)%1;
        x.moveTo(px+7+ph*13,py-ph*70);x.ellipse(px+Math.sin(t+q.p)*9,py-ph*70,7+ph*13,11+ph*17,0,0,7)}
      x.fill();
      x.globalAlpha=.10;x.fillStyle='#ffb04a';x.beginPath();
      for(const q of parts)if(q.k===3){pos1610(q);const px=px1611,py=py1611;x.moveTo(px+44,py);x.arc(px,py,44,0,7)}
      x.fill();
    }else if(night){
      x.globalAlpha=.18;x.fillStyle='#d8ff9a';x.beginPath();
      for(const q of parts)if(q.k<2){pos1610(q);const px=px1611,py=py1611,sway=sw1611;
        x.moveTo(px+sway*14+8,py+Math.cos(t*1.3+q.p)*10);
        x.arc(px+sway*14,py+Math.cos(t*1.3+q.p)*10,8,0,7)}
      x.fill();
      x.globalAlpha=.62;x.beginPath();
      for(const q of parts)if(q.k<2){pos1610(q);const px=px1611,py=py1611,sway=sw1611;
        x.moveTo(px+sway*14+2.6,py+Math.cos(t*1.3+q.p)*10);
        x.arc(px+sway*14,py+Math.cos(t*1.3+q.p)*10,2.6,0,7)}
      x.fill();
    }else{
      x.globalAlpha=.85;x.fillStyle='#7ac74f';x.beginPath();
      for(const q of parts)if(q.k===0){pos1610(q);const px=px1611,py=py1611;
        const lx=px+(gust(t,px,py)-.5)*46;
        x.moveTo(lx+7,py);x.ellipse(lx,py,7,3.4,t*q.s+q.p,0,7)}
      x.fill();
      x.globalAlpha=.5;x.fillStyle='#fff3b0';x.beginPath();
      for(const q of parts)if(q.k===1){pos1610(q);const px=px1611,py=py1611;x.moveTo(px+1.9,py);x.arc(px,py,1.9,0,7)}
      x.fill();
    }
    x.restore();
    window.__livingEnv1611={scene,parts:N,night,interior:!!interior,
      tufts:(!interior&&SETTLEMENTS[scene])?seedTufts(scene,SETTLEMENTS[scene]).length:0};
  }
  if(typeof drawSettlement==='function'){
    const prevS=drawSettlement;
    drawSettlement=function(cam){prevS(cam);if(SETTLEMENTS[scene])layer(cam,false)};
  }
  if(typeof drawInterior==='function'){
    const prevI=drawInterior;
    drawInterior=function(){prevI();if(scene==='in')layer(null,true)};
  }
})();
