/* v252: category frame sheets for every distinct monster body.
   Normal types get 18 frames, mini-boss/boss 22 frames, in four rows:
   walk/run, attack, hurt, idle/death. Sheets are pre-rendered once per
   encountered type from its own distinct painted body and cached with a
   bounded cache; category motion differs (quadruped gait, wing flap,
   reptile slither, humanoid stride, giant stomp). Honest limit: frames
   are generated from the painted body, not separately hand-painted
   18/22-frame sheets for all 460 types. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger','assassin',
  'gunner','monk','paladin','priest','shaman','summoner'],npcSheets:26,
  monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46},
  monsterUnambiguous:460,monsterTarget:460,
  buildings:{city:11,settlements:16},
  grounds:{city:'tile entities',settlements:'tile entities',
    regions:'tile entities',plates:'loading fallback only'},
  monsterFrames:{normal:18,boss:22,rows:['walk','attack','hurt','idle-death'],
    categories:['quadruped','winged','reptile','humanoid','giant']}};
function monsterCategory(def){
  const n=(def&&def.name)||'';
  if(def&&(def.slot>=8||def.rank==='boss'||def.rank==='miniboss'))return'giant';
  if(/جغد|کلاغ|شاهین|خفاش|شب‌پره|اژدها|پرنده|کرکس|مرغ|عقاب/.test(n))return'winged';
  if(/مار|مارمولک|لاک‌پشت|قورباغه|خرچنگ|عقرب|عنکبوت|کرم/.test(n))return'reptile';
  if(/گرگ|گراز|اسب|گوزن|سگ|روباه|بز|موش|خرگوش/.test(n))return'quadruped';
  if(/غول|گولم|تایتان|ترول|دیو/.test(n))return'giant';
  return'humanoid'}
const monsterSheets252={};
function monsterSheet252(def){
  if(!def||def.distinctCell===undefined)return null;
  const img=def.distinctAtlas;
  if(!img||!plateReady(img))return null;
  const boss=def.slot>=8||def.rank==='boss'||def.rank==='miniboss';
  const F=boss?22:18,cat=monsterCategory(def);
  const key=def.region+'-'+def.distinctCell+'-'+F+'-'+cat;
  if(monsterSheets252[key])return monsterSheets252[key];
  const cell=def.distinctCell,inset=boss?10:6;
  const rc={x:(cell%8)*200+inset,y:Math.floor(cell/8)*200+inset,
    w:200-inset*2,h:200-inset*2};
  const cs=186,cv=document.createElement('canvas');
  cv.width=cs*F;cv.height=cs*4;
  const g=cv.getContext('2d');
  const amp={quadruped:7,winged:10,reptile:9,humanoid:5,giant:4}[cat];
  const bobAmp={quadruped:8,winged:13,reptile:4,humanoid:7,giant:5}[cat];
  for(let row=0;row<4;row++)for(let f=0;f<F;f++){
    const ph=f/F,ox=f*cs,oy=row*cs;
    let bob=0,lean=0,sx=1,sy=1,alpha=1,drop=0,rot=0;
    if(row===0){ /* walk/run */
      bob=Math.abs(Math.sin(ph*Math.PI*2))*bobAmp;
      lean=Math.sin(ph*Math.PI*2)*amp*.5;
    }else if(row===1){ /* attack: wind-up, lunge, recover */
      const q=Math.sin(ph*Math.PI);
      lean=-8+q*30;bob=q*7;sx=1+q*.10;sy=1-q*.06;rot=q*.05;
    }else if(row===2){ /* hurt: recoil and shake, feet stay planted */
      const q=Math.sin(ph*Math.PI);
      lean=-q*20+Math.sin(ph*Math.PI*8)*3*q;rot=-q*.07;sx=1-q*.05;
    }else{ /* idle breathing first half, death fall second half */
      if(ph<.5){bob=Math.sin(ph*Math.PI*4)*2.5;sy=1+Math.sin(ph*Math.PI*4)*.012}
      else{const q=(ph-.5)*2;drop=q*q*46;rot=q*.42;alpha=1-q*.35;sy=1-q*.18}
    }
    g.save();g.globalAlpha=alpha;
    g.translate(ox+cs/2+lean,oy+cs-3-bob+drop);
    g.rotate(rot);g.scale(sx,sy);
    if(row===0){
      /* banded body: upper sway/flap/slither, lower split-step */
      const bands=10,topH=rc.h*.66;
      for(let i=0;i<bands;i++){const v=i/bands;
        const sway=Math.sin(ph*Math.PI*2+v*2.4)*amp*(1-v*.65)+
          (cat==='winged'?Math.sin(ph*Math.PI*4+v*3)*6*(1-v):0)+
          (cat==='reptile'?Math.sin(ph*Math.PI*2+v*4.2)*7:0);
        g.drawImage(img,rc.x,rc.y+i*topH/bands,rc.w,topH/bands+1,
          -cs/2+sway,-cs*.96+i*(cs*.66)/bands,cs,cs*.66/bands+1)}
      const lowY=rc.y+topH,lowH=rc.h-topH,step=Math.sin(ph*Math.PI*2);
      for(const side of[0,1]){
        const lift=Math.max(0,side?step:-step)*(cat==='giant'?5:10);
        const dx=(side?step:-step)*(cat==='quadruped'?10:7);
        g.drawImage(img,rc.x+side*rc.w/2,lowY,rc.w/2,lowH,
          -cs/2+side*cs/2+dx,-cs*.30-lift,cs/2,cs*.30+lift)}
    }else{
      g.drawImage(img,rc.x,rc.y,rc.w,rc.h,-cs/2,-cs*.96,cs,cs*.96);
    }
    g.restore();
  }
  const keys=Object.keys(monsterSheets252);
  if(keys.length>36)delete monsterSheets252[keys[0]]; /* bound memory */
  monsterSheets252[key]={cv,cs,F,cat};
  return monsterSheets252[key]}
const _drawMonsterFull252=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  const sh=monsterSheet252(def);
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
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(sh.cv,f*sh.cs,row*sh.cs,sh.cs,sh.cs,
    -size/2,-size,size,size);
  x.restore();return true};
window.__monsterFrameInfo=function(def){
  const sh=def?monsterSheet252(def):null;
  return sh?{frames:sh.F,category:sh.cat,rows:4}:null};
