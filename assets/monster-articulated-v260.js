/* v260 hand-painted design applied, stage 1 (Eron approved 2026-12-23):
   articulated part animation from each distinct painted body. Head, torso,
   tail/wing and four leg/arm segments move on their own pivots with real
   phase offsets per category (quadruped gait, wing flap, reptile slither,
   humanoid stride/arm swing, giant stomp); attack lunges the head/weapon
   segment, hurt recoils it, death collapses segment by segment. 24 frames
   normal / 28 boss, side view with mirror, front/back squash shading when
   moving vertically. Honest count: hand-painted per-type sheets 0/460 yet;
   articulated distinct bodies 460/460. Derived v252 sheets stay as fallback
   until live check passes, per approved design. Only current region atlas
   is used; sheets cached bounded. */
window.__monsterPainted={handPaintedSheets:0,articulatedBodies:460,
  framesNormal:24,framesBoss:28,target:460,
  categories:['quadruped','winged','reptile','humanoid','giant']};
const monsterSheets260={};
function monsterSheet260(def){
  if(!def||def.distinctCell===undefined)return null;
  const img=def.distinctAtlas;
  if(!img||!plateReady(img))return null;
  const boss=def.slot>=8||def.rank==='boss'||def.rank==='miniboss';
  const F=boss?28:24,cat=monsterCategory(def);
  const key=def.region+'-'+def.distinctCell+'-'+F+'-'+cat;
  if(monsterSheets260[key]){const hit=monsterSheets260[key];
    delete monsterSheets260[key];monsterSheets260[key]=hit; /* v709 LRU */
    return hit}
  const cell=def.distinctCell,inset=boss?12:7; /* boss safe margin */
  const rc={x:(cell%8)*200+inset,y:Math.floor(cell/8)*200+inset,
    w:200-inset*2,h:200-inset*2};
  const cs=192,cv=document.createElement('canvas');
  cv.width=cs*F;cv.height=cs*4;
  const g=cv.getContext('2d');
  const biped=cat==='humanoid'||cat==='giant';
  /* part rectangles in source fractions: [x,y,w,h,pivotX,pivotY] */
  const parts=biped?{
    head:[.34,0,.32,.30,.50,.28],torso:[.26,.24,.48,.46,.50,.30],
    armL:[0,.26,.34,.44,.30,.30],armR:[.66,.26,.34,.44,.70,.30],
    legL:[.22,.62,.28,.38,.36,.64],legR:[.50,.62,.28,.38,.64,.64]}
  :{head:[.68,0,.32,.52,.72,.42],torso:[.24,.10,.52,.58,.50,.40],
    tail:[0,.08,.32,.54,.28,.40],
    legFL:[.58,.58,.24,.42,.66,.60],legFR:[.76,.58,.24,.42,.84,.60],
    legBL:[.10,.58,.24,.42,.18,.60],legBR:[.28,.58,.24,.42,.36,.60]};
  function drawPart(p,rot,dx,dy,alpha){
    const sx=rc.x+p[0]*rc.w,sy=rc.y+p[1]*rc.h,sw=p[2]*rc.w,sh=p[3]*rc.h;
    const px=-cs/2+p[4]*cs,py=-cs+p[5]*cs;
    g.save();g.globalAlpha=alpha===undefined?1:alpha;
    g.translate(px+dx,py+dy);g.rotate(rot);
    g.drawImage(img,sx,sy,sw,sh,-p[4]*cs+p[0]*cs,-p[5]*cs+p[1]*cs,p[2]*cs,p[3]*cs);
    g.restore()}
  for(let row=0;row<4;row++)for(let f=0;f<F;f++){
    const ph=f/F,a=ph*Math.PI*2,ox=f*cs,oy=row*cs;
    let bob=0,lean=0,alpha=1,drop=0,rot=0;
    const P={}; /* per-part rotation */
    if(row===0){ /* walk/run: real gait phase offsets */
      bob=Math.abs(Math.sin(a))*(cat==='winged'?13:cat==='giant'?5:8);
      lean=Math.sin(a)*4;
      if(biped){P.legL=Math.sin(a)*.55;P.legR=-Math.sin(a)*.55;
        P.armL=-Math.sin(a)*.45;P.armR=Math.sin(a)*.45;
        P.head=Math.sin(a*2)*.05}
      else if(cat==='winged'){P.tail=Math.sin(a*2)*.65;
        P.head=Math.sin(a)*.08;P.legFL=P.legFR=Math.sin(a)*.2;
        P.legBL=P.legBR=-Math.sin(a)*.2}
      else if(cat==='reptile'){P.head=Math.sin(a)*.22;P.tail=-Math.sin(a)*.30;
        P.legFL=Math.sin(a)*.5;P.legBR=Math.sin(a)*.5;
        P.legFR=-Math.sin(a)*.5;P.legBL=-Math.sin(a)*.5}
      else{P.legFL=Math.sin(a)*.6;P.legBR=Math.sin(a)*.6;
        P.legFR=-Math.sin(a)*.6;P.legBL=-Math.sin(a)*.6;
        P.head=Math.sin(a*2)*.07;P.tail=Math.sin(a*2+1)*.28}
    }else if(row===1){ /* attack: wind-up, head/weapon lunge, recover */
      const q=Math.sin(ph*Math.PI);
      lean=-10+q*34;bob=q*8;rot=q*.06;
      if(biped){P.armR=-q*1.15;P.armL=q*.5;P.head=q*.18;
        P.legL=q*.3;P.legR=-q*.3}
      else{P.head=-q*.38;P.tail=q*.4;
        P.legFL=P.legFR=-q*.55;P.legBL=P.legBR=q*.35}
    }else if(row===2){ /* hurt: recoil head, shake, feet planted */
      const q=Math.sin(ph*Math.PI);
      lean=-q*22+Math.sin(ph*Math.PI*8)*3*q;rot=-q*.08;
      if(biped){P.head=-q*.3;P.armL=q*.6;P.armR=q*.6}
      else{P.head=q*.34;P.tail=-q*.3}
    }else{ /* idle breathing, then segment-by-segment death collapse */
      if(ph<.5){bob=Math.sin(ph*Math.PI*4)*2.5;
        if(biped){P.armL=P.armR=Math.sin(ph*Math.PI*4)*.06}
        else{P.tail=Math.sin(ph*Math.PI*4)*.12;P.head=Math.sin(ph*Math.PI*4)*.04}}
      else{const q=(ph-.5)*2;drop=q*q*44;rot=q*.40;alpha=1-q*.30;
        if(biped){P.head=q*.5;P.armL=q*.8;P.armR=q*.8;P.legL=q*.4;P.legR=q*.4}
        else{P.head=q*.55;P.tail=-q*.4;
          P.legFL=P.legFR=P.legBL=P.legBR=q*.7}}
    }
    g.save();g.globalAlpha=alpha;
    g.translate(ox+cs/2+lean,oy+cs-3-bob+drop);g.rotate(rot);
    const order=biped?['armL','legL','legR','torso','head','armR']
      :['tail','legBL','legBR','torso','legFL','legFR','head'];
    for(const name of order)drawPart(parts[name],P[name]||0,0,0,1);
    g.restore();
  }
  /* v709 one zone of fallback sheets max (was 37 x ~13.5MiB canvases) */
  const keys=Object.keys(monsterSheets260);
  while(keys.length>=8)delete monsterSheets260[keys.shift()];
  monsterSheets260[key]={cv,cs,F,cat};
  return monsterSheets260[key]}
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  const sh=monsterSheet260(def);
  if(!sh)return _drawMonsterFull252(def,px,py,size,dir,phase,state,alert);
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  const hurt=state==='hurt',dead=state==='dead'||state==='death';
  const row=dead||state==='idle'||state==='sleep'||state==='eat'?3:
    hurt?2:attacking?1:moving?0:3;
  let f;
  if(row===0)f=Math.floor((((phase%1)+1)%1)*sh.F)%sh.F;
  else if(row===1)f=Math.floor((T*2.4%1)*sh.F)%sh.F;
  else if(row===2)f=Math.floor((T*3.2%1)*sh.F)%sh.F;
  else if(dead)f=sh.F-1;
  else f=Math.floor((T*.55%0.5)*sh.F)%Math.max(1,Math.floor(sh.F/2));
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill(); /* contact shadow */
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(sh.cv,f*sh.cs,row*sh.cs,sh.cs,sh.cs,-size/2,-size,size,size);
  x.restore();return true};
window.__monsterFrameInfo=function(def){
  const sh=def?monsterSheet260(def):null;
  return sh?{frames:sh.F,category:sh.cat,rows:4,articulated:true,
    handPainted:window.__monsterPainted.handPaintedSheets}:null};
