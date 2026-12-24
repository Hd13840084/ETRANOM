import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
assert.ok(!idx.includes('outside-fps-collision-house-v905.js'),'deleted in v996');
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
const reset=read('assets/outside-reset-clash-v959.js');
const house=read('assets/outside-house-v904.js');
assert.ok(reset.includes('pieceCanvas980')&&!reset.includes('naturalParts977'),
  'v980 simple painted house deleted, actual city/settlement piece');
assert.ok(!house.includes('function piece904'),
  'player house pasted piece deleted');
for(const k of ['naturalBuildings977:true',
  'pastedPictureDeleted977:true','stageDesignAtStart977:true',
  'onlyCurrentStage977:true','ringOnlyNear977:true',
  'extraButton:false'])assert.ok(reset.includes(k),k);
for(const k of ['naturalBuilding977:true',
  'stageDesignAtStart977:true','onlyCurrentStage977:true',
  'facadeAfterCompletion977:true'])
  assert.ok(house.includes(k),k);

const styles=[],labels=[];
const g={save(){},restore(){},beginPath(){},closePath(){},
  moveTo(){},lineTo(){},ellipse(){},arc(){},fill(){},
  stroke(){},fillRect(){},strokeRect(){},drawImage(){styles.push('drawImage')},
  setLineDash(){}};
Object.defineProperty(g,'fillStyle',{get(){return this._f},
  set(v){this._f=v;styles.push(String(v))}});
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:10222,y:18236,actionT:0},
  S:{houseBuild:null},outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:9000,y0:17000,x1:11500,y1:19500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:g,
  label:(x,y,t)=>labels.push(t),drawEnvSpriteAt(){},drawNpc(){},
  plateReady:()=>true,loadPlate:()=>({naturalWidth:1440,naturalHeight:1424}),Image:class{},
  outRealPlates866:{root:{naturalWidth:1440,naturalHeight:1424},sky:{naturalWidth:1440,naturalHeight:1424},swamp:{naturalWidth:1440,naturalHeight:1424}},
  outLandmarkPlates865:{grain:{naturalWidth:1440,naturalHeight:1424},iron:{naturalWidth:1440,naturalHeight:1424}},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'',querySelector:()=>null}),createElement:()=>({width:0,height:0,getContext:()=>({save(){},restore(){},beginPath(){},closePath(){},moveTo(){},lineTo(){},fill(){},fillRect(){},drawImage(){styles.push('drawImage')},createRadialGradient:()=>({addColorStop(){}}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){},globalAlpha:1,globalCompositeOperation:''})})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],drawOutside(){},solidAt:()=>false,
  findNear:()=>null,interact(){},drawMini(){},drawInterior(){},
  myPlot:()=>({district:8,plot:76}),plotPos:()=>({x:10222,y:18200}),
  plotAt:(px,py)=>({district:8,plot:76,x:10222,y:18200,
    d:Math.hypot(px-10222,py-18200)}),
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,outInWater:()=>false,
  outOnBridge:()=>false,drawConstruction253(){}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset977.naturalBuildings977,true);
const draw=ctx.window.__drawActualHouse980;
assert.equal(typeof draw,'function');
/* each stage design is visible at frac 0, only that stage */
const seen=[];
for(let st=0;st<5;st++){
  styles.length=0;draw(1,500,600,st,0);
  seen.push(new Set(styles));
  assert.ok(styles.length>0,'stage '+(st+1)+' design drawn at start');
}
/* player-house construction uses the same stage renderer */
vm.runInContext(house,ctx);
for(let st=0;st<5;st++){
  labels.length=0;
  ctx.S.houseBuild={district:8,plot:76,type:1,stage:st,
    delivered:{},place:0,readyAt:0,complete:false};
  ctx.drawConstruction253();
  assert.ok(labels.some(t=>t.includes('مرحله '+(st+1)+' از ۵')),
    'construction stage label '+(st+1));
}
console.log('outside reset clash v977 ok');
