/* v1584 interiors deep: all 11 Ash City + 16 settlement interiors keep
   their exact designed plate, identity furniture, keeper/guest,
   collision, depth and south door; this layer adds real sharp light
   (bright core, compact halo, pool on floor), living identity motion
   (fire, bubbles, crystal, sparks, steam, dust) as separate entities.
   Light sprite is pre-rendered once and reused: no per-frame gradient,
   no extra download, FPS-safe. No new SQL, no extra button. */
(function(){
  const ID={
    guild:['#ffd75e','quest'],pvp:['#ff7a9a','arena'],stable:['#ffca7a','stall'],
    smith:['#ff9a4a','forge'],inn:['#ffd75e','inn'],alch:['#6affc9','alch'],
    clinic:['#7affa8','clinic'],ench:['#c99aff','ench'],temple:['#ffb04a','altar'],
    guard:['#9ac9ff','guard'],market:['#ffe27a','stalls'],
    'grain-mill':['#ffd75e','mill'],'grain-bakery':['#ffb04a','forge'],
    'grain-granary':['#ffca7a','store'],'grain-farmhouse':['#ffd75e','inn'],
    'grain-herbhouse':['#7affa8','alch'],'grain-barn':['#ffca7a','stall'],
    'root-hunters':['#ffca7a','guard'],'root-sawmill':['#9ac9ff','mill'],
    'root-carpenter':['#ffd75e','store'],'root-apiary':['#ffe27a','alch'],
    'root-herbalist':['#6affc9','alch'],'iron-smelter':['#ff8a3d','forge'],
    'iron-mine':['#c99aff','ench'],'iron-stonecutter':['#d8dce2','store'],
    'iron-hall':['#ffb04a','inn'],'iron-cartwright':['#ffca7a','store']};
  const LIGHTS=[[180,330],[1228,330],[704,250],[180,980],[1228,980],[704,1500]];
  let sprite=null;
  function lightSprite(){
    if(sprite)return sprite;
    sprite=document.createElement('canvas');sprite.width=sprite.height=256;
    const g=sprite.getContext('2d');
    const rg=g.createRadialGradient(128,128,2,128,128,126);
    rg.addColorStop(0,'rgba(255,255,255,.95)');
    rg.addColorStop(.12,'rgba(255,230,170,.75)');
    rg.addColorStop(.38,'rgba(255,190,100,.28)');
    rg.addColorStop(1,'rgba(255,170,80,0)');
    g.fillStyle=rg;g.fillRect(0,0,256,256);
    return sprite;
  }
  function flame(fx,fy,s,t,seed){
    const f=1+Math.sin(t*13+seed)*.15;
    x.save();x.translate(fx,fy);x.scale(s,s*f);
    x.fillStyle='rgba(255,122,40,.95)';x.beginPath();
    x.moveTo(0,-52);x.quadraticCurveTo(27,-8,16,22);
    x.quadraticCurveTo(0,38,-16,22);x.quadraticCurveTo(-27,-8,0,-52);x.fill();
    x.fillStyle='rgba(255,224,120,.98)';x.beginPath();
    x.ellipse(0,10,11,20,0,0,7);x.fill();
    x.fillStyle='#fff6d8';x.beginPath();x.ellipse(0,18,5,9,0,0,7);x.fill();
    x.restore();
  }
  const prevDraw=drawInterior;
  drawInterior=function(){
    prevDraw();
    if(typeof scene==='undefined'||scene!=='in'||!curB||!ID[curB.id])return;
    const[col,kind]=ID[curB.id],t=(typeof T!=='undefined'?T:0);
    const sp=lightSprite();
    x.save();
    /* sharp real lights: pool on floor + compact halo + bright core */
    x.globalCompositeOperation='lighter';
    LIGHTS.forEach(([lx,ly],i)=>{
      const pulse=.82+.18*Math.sin(t*3.1+i*1.7);
      x.globalAlpha=.34*pulse;
      x.drawImage(sp,lx-210,ly-120,420,240); /* pool lying on floor */
      x.globalAlpha=.5*pulse;
      x.drawImage(sp,lx-95,ly-95,190,190);
      x.globalAlpha=.95;
      x.fillStyle='#fff3cf';x.beginPath();x.arc(lx,ly,7,0,7);x.fill();
      x.fillStyle=col;x.beginPath();x.arc(lx,ly,3.5,0,7);x.fill();
    });
    x.globalAlpha=1;x.globalCompositeOperation='source-over';
    /* living identity motion, separate entities */
    if(kind==='forge'||kind==='altar'){flame(704,330,1.35,t,1);flame(300,760,.75,t,4);flame(1108,760,.75,t,8)}
    if(kind==='inn')flame(704,360,.95,t,2);
    if(kind==='alch'||kind==='ench'){
      for(let i=0;i<8;i++){
        const ph=(t*.3+i/8)%1;
        x.fillStyle=col;x.globalAlpha=.7*(1-ph);
        x.beginPath();x.arc(704+Math.sin(i*7.3)*52,520-ph*190,4+ph*8,0,7);x.fill();
      }
      x.globalAlpha=1;
    }
    if(kind==='mill'){ /* turning wheel spokes */
      x.save();x.translate(704,330);x.rotate(t*.8);
      x.strokeStyle='rgba(255,230,180,.8)';x.lineWidth=7;
      for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,0);x.lineTo(0,-78);x.stroke()}
      x.restore();
    }
    /* sparks / steam / dust, calm and cheap */
    for(let i=0;i<16;i++){
      const ph=(t*.22+i/16)%1;
      const dx=240+((i*149)%928),dy=1500-ph*1150;
      x.globalAlpha=.35*(1-ph);
      x.fillStyle=kind==='forge'||kind==='altar'?'#ffca7a':'#fff0c8';
      x.beginPath();x.arc(dx+Math.sin(t*2+i)*14,dy,2.6,0,7);x.fill();
    }
    x.globalAlpha=1;x.restore();
  };
  window.__interiorsDeep1584={buildings:Object.keys(ID).length,city:11,
    settlements:16,sharpRealLight:true,livingIdentity:true,
    collisionKept:true,depthKept:true,doorKept:true,npcKept:true,
    extraDownload:false,newSql:false,extraButton:false};
})();
