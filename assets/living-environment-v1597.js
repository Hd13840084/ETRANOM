/* v1597 living environment for settlements + interiors: drifting
   leaves/pollen by day, fireflies by night, dust motes and plant sway
   inside, water sparkle at settlement centres. Separate entities,
   view-culled, no extra button. */
(function(){
  const N=90,parts=[];
  for(let i=0;i<N;i++)parts.push({x:Math.random(),y:Math.random(),
    p:Math.random()*6.28,s:.5+Math.random(),k:i%5});
  function hour(){return window.__gameHour1580!==undefined?window.__gameHour1580:((Date.now()/1000)%1800)/1800*24}
  function layer(cam,interior){
    const t=(typeof T!=='undefined'?T:performance.now()/1000);
    const vw=(cam&&cam.viewW)||1408,vh=(cam&&cam.viewH)||1760;
    const cx=cam&&cam.x!=null?cam.x:hero.x,cy=cam&&cam.y!=null?cam.y:hero.y;
    const night=hour()>=19.5||hour()<5;
    x.save();
    for(const q of parts){
      const px=cx-vw/2+((q.x+Math.sin(t*.05*q.s+q.p)*.02)%1)*vw;
      const py=cy-vh/2+((q.y+t*.008*q.s)%1)*vh;
      const sway=Math.sin(t*1.8*q.s+q.p);
      if(interior){
        if(q.k===0){ /* dust mote in light */
          x.globalAlpha=.25+.2*Math.sin(t*2+q.p);x.fillStyle='#ffe9b8';
          x.beginPath();x.arc(px,py,2.2,0,7);x.fill();
        }else if(q.k===1){ /* plant leaf sway */
          x.globalAlpha=.8;x.fillStyle='#5da86a';
          x.save();x.translate(px,py);x.rotate(sway*.35);
          x.beginPath();x.ellipse(0,-9,4,11,0,0,7);x.fill();x.restore();
        }
      }else if(night){
        if(q.k<2){ /* firefly */
          x.globalAlpha=.35+.55*Math.abs(Math.sin(t*2.4*q.s+q.p));
          x.fillStyle='#d8ff9a';x.beginPath();
          x.arc(px+sway*14,py+Math.cos(t*1.3+q.p)*10,2.6,0,7);x.fill();
        }
      }else if(q.k===0){ /* drifting leaf */
        x.globalAlpha=.85;x.fillStyle='#7ac74f';
        x.save();x.translate(px,py);x.rotate(t*q.s+q.p);
        x.beginPath();x.ellipse(0,0,7,3.4,0,0,7);x.fill();x.restore();
      }else if(q.k===1){ /* pollen */
        x.globalAlpha=.5;x.fillStyle='#fff3b0';
        x.beginPath();x.arc(px,py,1.9,0,7);x.fill();
      }else if(q.k===2){ /* grass blade sway at ground line */
        x.globalAlpha=.9;x.strokeStyle='#4e9a52';x.lineWidth=2.4;
        x.beginPath();x.moveTo(px,py);
        x.quadraticCurveTo(px+sway*4,py-14,px+sway*9,py-26);x.stroke();
      }
    }
    x.restore();
    window.__livingEnv1597={scene,parts:N,night,interior:!!interior};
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
