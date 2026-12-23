/* v233 monster frame sheets: 12 pre-rendered walk frames + attack frame per
   monster type, generated once from the full-body sprite and cached, feet
   planted (lower body split-step), no per-frame band warp, no live filter.
   Boss cells use a deeper inset so edge-clipped art is not shown. */
const monsterSheets={};
function monsterSheet(def){
  const key=def.region+'-'+def.cell+'-'+(def.variant||0);
  if(monsterSheets[key])return monsterSheets[key];
  const img=def.variant?monsterVariantAtlas(def.region):def.atlas;
  if(!img||!plateReady(img))return null;
  const boss=def.cell%6===5||def.slot>=8,inset=boss?16:7;
  const rc={x:(def.cell%6)*200+inset,y:Math.floor(def.cell/6)*200+inset,
    w:200-inset*2,h:200-inset*2};
  const F=12,cell=186,cv=document.createElement('canvas');
  cv.width=cell*F;cv.height=cell*2;
  const g=cv.getContext('2d');
  for(let f=0;f<F;f++){
    const ph=f/F,bob=Math.abs(Math.sin(ph*Math.PI))*7;
    const step=Math.sin(ph*Math.PI*2);
    /* upper body sway bands */
    const bands=10,topH=rc.h*.68;
    for(let i=0;i<bands;i++){const v=i/bands;
      const sway=Math.sin(ph*Math.PI*2+v*2.2)*5*(1-v*.7);
      g.drawImage(img,rc.x,rc.y+i*topH/bands,rc.w,topH/bands+1,
        f*cell+sway,cell-rc.h*.96-bob+i*(cell*.68)/bands,cell,cell*.68/bands+1)}
    /* lower body: left/right split-step, feet alternate contact */
    const lowY=rc.y+topH,lowH=rc.h-topH,dLowY=cell-rc.h*.96-bob+cell*.68;
    for(const side of[0,1]){
      const lift=Math.max(0,side?step:-step)*9;
      const dx=(side?step:-step)*7;
      g.drawImage(img,rc.x+side*rc.w/2,lowY,rc.w/2,lowH,
        f*cell+side*cell/2+dx,dLowY-lift,cell/2,cell*.28+lift)}
    /* attack row: lunge + squash */
    const aq=Math.sin(ph*Math.PI);
    g.save();g.translate(f*cell+cell/2,cell*2-4);
    g.scale(1+aq*.10,1-aq*.07);
    g.drawImage(img,rc.x,rc.y,rc.w,rc.h,-cell/2+aq*16,-cell*.96,cell,cell*.96);
    g.restore();
  }
  monsterSheets[key]={cv,cell,F};
  return monsterSheets[key];
}
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  const sh=monsterSheet(def);if(!sh)return false;
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  const f=moving?Math.floor(((phase%1)+1)%1*sh.F)%sh.F
    :attacking?Math.floor((T*2.2%1)*sh.F)%sh.F:0;
  const row=attacking?1:0;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  x.drawImage(sh.cv,f*sh.cell,row*sh.cell,sh.cell,sh.cell,
    -size/2,-size,size,size);
  x.restore();return true;
};
