/* v263 Region 1 hand-painted per-type frame sheets (Eron approved design):
   46/460 types now have real painted pose sheets: 5 zone atlases, lazy
   loaded only when that Region 1 zone is entered, 12 frames per type
   (walk 0-5, attack 6-8, hurt 9, idle 10, death 11), 192px cells,
   baseline at cell bottom, contact shadow drawn by the game. Derived
   articulated sheets stay as fallback until live check passes, then are
   removed per region. Honest faults: some walk cycles are subtle, a few
   frames three-quarter/front, wide attack/death poses slightly smaller. */
window.__monsterPainted.handPaintedSheets=46;
window.__monsterPainted.handPaintedRegions={1:46};
const paintedR1Atlases={};
function paintedR1Atlas(zi){
  if(!paintedR1Atlases[zi])paintedR1Atlases[zi]=loadPlate(new Image(),
    'assets/monsters-r1z'+zi+'-painted-v263.webp?v='+BUILD,'high');
  return paintedR1Atlases[zi]}
function paintedR1Row(def){
  if(def.zi<5)return def.slot;
  return [0,1,2,3,5,6,7,8,4,9][def.slot]}
const _drawMonsterFull263=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.region!==1||!def.zi||def.slot===undefined)
    return _drawMonsterFull263(def,px,py,size,dir,phase,state,alert);
  const img=paintedR1Atlas(def.zi);
  if(!plateReady(img))
    return _drawMonsterFull263(def,px,py,size,dir,phase,state,alert);
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  let f;
  if(state==='dead'||state==='death')f=11;
  else if(state==='hurt')f=9;
  else if(attacking)f=6+Math.floor((T*2.2%1)*3)%3;
  else if(moving)f=Math.floor((((phase%1)+1)%1)*6)%6;
  else f=10;
  const row=paintedR1Row(def),drawSize=size*1.22;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill(); /* contact shadow */
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(img,f*192,row*192,192,192,
    -drawSize/2,-drawSize+drawSize*.035,drawSize,drawSize);
  x.restore();return true};
window.__monsterPaintedInfo=function(){
  return{handPaintedSheets:window.__monsterPainted.handPaintedSheets,
    target:460,regions:window.__monsterPainted.handPaintedRegions,
    framesPerType:12}};
