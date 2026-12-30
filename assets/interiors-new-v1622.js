/* v1622 ALL interiors redesigned from scratch (Eron 2026-12-28: delete
   every current interior, redesign each building one by one). Old plates
   replaced, old living/deep/redesign modules and atlases deleted. New
   plate per building: identity furniture exactly on the proven collision
   footprints, keeper/guest/service/door unchanged. This layer adds
   separate living entities: natural window light pools, identity motion
   (forge/oven/altar fire, cauldron bubbles, crystal sparkle, dust,
   steam, plant sway, bee motes, mine glints) — pre-rendered light
   sprite, no per-frame gradient, FPS-safe. No SQL, no extra button. */
(function(){
  const ID={
    guild:['#ffd75e','quest'],pvp:['#ff7a9a','arena'],stable:['#ffca7a','stall'],
    smith:['#ff9a4a','forge'],inn:['#ffd75e','inn'],alch:['#6affc9','alch'],
    clinic:['#7affa8','clinic'],ench:['#c99aff','ench'],temple:['#ffb04a','altar'],
    guard:['#9ac9ff','guard'],market:['#ffe27a','stalls'],
    'grain-mill':['#ffd75e','mill'],'grain-bakery':['#ffb04a','oven'],
    'grain-granary':['#ffca7a','store'],'grain-farmhouse':['#ffd75e','inn'],
    'grain-herbhouse':['#7affa8','herb'],'grain-barn':['#ffca7a','stall'],
    'root-hunters':['#ffca7a','guard'],'root-sawmill':['#9ac9ff','saw'],
    'root-carpenter':['#ffd75e','wood'],'root-apiary':['#ffe27a','hive'],
    'root-herbalist':['#6affc9','herb'],'iron-smelter':['#ff8a3d','forge'],
    'iron-mine':['#c99aff','mine'],'iron-stonecutter':['#d8dce2','stone'],
    'iron-hall':['#ffb04a','inn'],'iron-cartwright':['#ffca7a','cart']};
  const LIGHTS=[[228,440],[1180,440],[704,940]];
  let sprite=null;
  function lightSprite(){
    if(sprite)return sprite;
    sprite=document.createElement('canvas');sprite.width=sprite.height=128; /* v1823 FPS glow source halved, dest radius/alpha identical */
    const g=sprite.getContext('2d');
    const rg=g.createRadialGradient(64,64,1,64,64,63);
    rg.addColorStop(0,'rgba(255,255,255,.95)');
    rg.addColorStop(.12,'rgba(255,230,170,.72)');
    rg.addColorStop(.38,'rgba(255,190,100,.26)');
    rg.addColorStop(1,'rgba(255,170,80,0)');
    g.fillStyle=rg;g.fillRect(0,0,128,128);
    return sprite;
  }
  function flame(fx,fy,s,t,seed){
    const f=1+Math.sin(t*13+seed)*.16;
    x.save();x.translate(fx,fy);x.scale(s,s*f);
    x.fillStyle='rgba(255,122,40,.95)';x.beginPath();
    x.moveTo(0,-54);x.quadraticCurveTo(28,-8,17,23);
    x.quadraticCurveTo(0,40,-17,23);x.quadraticCurveTo(-28,-8,0,-54);x.fill();
    x.fillStyle='rgba(255,224,120,.98)';x.beginPath();
    x.ellipse(0,10,11,21,0,0,7);x.fill();
    x.fillStyle='#fff6d8';x.beginPath();x.ellipse(0,19,5,9,0,0,7);x.fill();
    x.restore();
  }
  const prevDraw=drawInterior;
  drawInterior=function(){
    prevDraw();
    if(typeof scene==='undefined'||scene!=='in'||!curB||!ID[curB.id])return;
    /* v1739 remaining interiors carry own living glow at measured
       places; generic fixed flames/lights would float wrong */
    if(window.__interiorsRemaining1739&&
       window.__interiorsRemaining1739.ids.includes(curB.id))return;
    const[col,kind]=ID[curB.id],t=(typeof T!=='undefined'?T:0);
    const sp=lightSprite();
    x.save();
    x.globalCompositeOperation='source-over'; /* v1822 FPS: profile1821 interior glow 773k dest px/frame in 'lighter' read-modify-write; same sprite/alpha/radius, standard blend */
    LIGHTS.forEach(([lx,ly],i)=>{
      const pulse=.84+.16*Math.sin(t*3.1+i*1.7),r=300*pulse;
      if(typeof viewBox!=='undefined'&&viewBox&&(lx+r<viewBox.x0||lx-r>viewBox.x1||ly+r<viewBox.y0||ly-r>viewBox.y1))return; /* v1822 off-view light never rastered */
      x.globalAlpha=.30*pulse;
      if(typeof viewBox!=='undefined'&&viewBox){const gx0=Math.max(lx-r,viewBox.x0),gy0=Math.max(ly-r,viewBox.y0),gx1=Math.min(lx+r,viewBox.x1),gy1=Math.min(ly+r,viewBox.y1);
        x.drawImage(sp,(gx0-(lx-r))/(2*r)*128,(gy0-(ly-r))/(2*r)*128,(gx1-gx0)/(2*r)*128,(gy1-gy0)/(2*r)*128,gx0,gy0,gx1-gx0,gy1-gy0)}
      else x.drawImage(sp,lx-r,ly-r,r*2,r*2);
      x.globalAlpha=.85;
      x.fillStyle='#fff3d0';x.beginPath();x.arc(lx,ly-120,7,0,7);x.fill();
    });
    x.globalCompositeOperation='source-over';x.globalAlpha=1;
    /* identity living motion, separate entities */
    if(kind==='forge'||kind==='oven'||kind==='altar'){
      flame(330,430,1.15,t,1);flame(1078,430,.9,t,4);
      for(let i=0;i<14;i++){const p=((t*.35+i/14)%1);
        x.globalAlpha=.8*(1-p);x.fillStyle='#ffb04a';
        x.beginPath();x.arc(330+Math.sin(i*7+t*2)*36,420-p*190,3.2,0,7);x.fill();}
      x.globalAlpha=1;
    }else if(kind==='alch'||kind==='herb'||kind==='clinic'){
      for(let i=0;i<12;i++){const p=((t*.22+i/12)%1);
        x.globalAlpha=.55*(1-p);x.strokeStyle=col;x.lineWidth=2;
        x.beginPath();x.arc(330+Math.sin(i*5+t)*30,470-p*220,5+p*9,0,7);x.stroke();}
      x.globalAlpha=1;
      for(let i=0;i<8;i++){const sway=Math.sin(t*1.6+i)*7;
        x.strokeStyle='rgba(90,190,110,.8)';x.lineWidth=4;x.beginPath();
        x.moveTo(180+i*18,1250);x.quadraticCurveTo(180+i*18+sway,1180,180+i*18+sway*1.6,1120);x.stroke();}
    }else if(kind==='ench'||kind==='mine'){
      for(let i=0;i<18;i++){const a=t*.7+i*2.4,r=90+((i*53)%260);
        x.globalAlpha=.35+.45*Math.abs(Math.sin(t*2+i));
        x.fillStyle=col;x.beginPath();
        x.arc(704+Math.cos(a)*r*.8,760+Math.sin(a)*r*.55,3.4,0,7);x.fill();}
      x.globalAlpha=1;
    }else if(kind==='hive'){
      for(let i=0;i<10;i++){const a=t*1.4+i*2.1;
        x.fillStyle='#ffe27a';x.beginPath();
        x.arc(430+Math.cos(a)*(70+i*13),700+Math.sin(a)*(46+i*8),3.6,0,7);x.fill();}
    }else if(kind==='mill'||kind==='saw'){
      x.save();x.translate(330,430);x.rotate(t*.55);
      x.strokeStyle='rgba(200,160,100,.85)';x.lineWidth=9;
      x.beginPath();x.arc(0,0,74,0,7);x.stroke();
      for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,0);
        x.lineTo(Math.cos(i*1.047)*74,Math.sin(i*1.047)*74);x.stroke();}
      x.restore();
    }
    /* dust motes in window light, every room alive */
    for(let i=0;i<16;i++){const p=((t*.05+i/16)%1);
      x.globalAlpha=.28*(1-p);x.fillStyle='#fff3d0';x.beginPath();
      x.arc(240+((i*173)%920)+Math.sin(t+i)*16,300+p*900,2.6,0,7);x.fill();}
    x.globalAlpha=1;x.restore();
  };
  window.__interiorsNew1622={rooms:Object.keys(ID).length};
})();
