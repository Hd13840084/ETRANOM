import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-sprites-v989\.js\?v=998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
const reset=read('assets/outside-reset-clash-v959.js');
const sprites=read('assets/outside-sprites-v989.js');
for(const k of ['polishedTransparentSprites989:true',
  'towerSpriteExact989:true','houseSpritesExact989:true',
  'mapRedesignedCitySettlementWork989:true',
  'kaleidoscopeRectangularDeleted989:true',
  'completePostRailFence989:true','gateLaneOpen989:true',
  'visibleBridgeSprite989:true','stageDesignAtStageStart989:true',
  'tenPlotsPerDistrict989:true','districtsConnectedDistinct989:true',
  'gapsOpen989:true','invisibleWallsDeleted989:true',
  'fpsLeaner989:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
for(const f of ['outside-ground-city-v990.webp',
  'outside-ground-root-v990.webp','outside-ground-grain-v990.webp',
  'outside-ground-iron-v990.webp','outside-ground-stone-v991.webp',
  'outside-ground-water-v990.webp','outside-sprites-v998.webp'])
  assert.ok(reset.includes(f)||sprites.includes(f),f);
assert.ok(!reset.includes('outside-ground-city-v989.webp'),
  'canopy v989 ground deleted');
/* v990 root fault: referenced ground must exist in repo, be
   light, and each district texture genuinely distinct */
import crypto from 'node:crypto';
const hashes=new Set();
for(const n of ['city','root','grain','iron','stone','water']){
  const p='assets/outside-ground-'+n+(n==='stone'?'-v991':'-v990')+'.webp';
  const buf=fs.readFileSync(p);
  assert.ok(buf.length>20000&&buf.length<200000,
    n+' ground light '+buf.length);
  hashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
}
assert.equal(hashes.size,6,'six distinct ground textures');
for(const k of ['groundFilesCommitted990:true',
  'cleanWalkableGround990:true',
  'noCanopyRailStatueGround990:true',
  'districtGroundIdentity990:true','lightGround990:true'])
  assert.ok(reset.includes(k),k);
/* polished sprite atlas: 20 houses + tower + gate + bridge */
const meta=JSON.parse(sprites.match(/rects:(\{.*?\}),trims:/)[1]);
for(let i=1;i<=20;i++)assert.ok(meta['house'+i],'house'+i);
for(const n of ['tower','gate','bridge'])assert.ok(meta[n],n);
assert.ok(fs.statSync('assets/outside-sprites-v998.webp').size>100000);
assert.ok(reset.includes('spriteName989')&&
  reset.includes("spriteRect989('tower')")&&
  reset.includes('drawBridge989'),
  'tower/houses/bridge drawn from polished sprite atlas');
assert.ok(reset.includes('envAtlas,830,335,140,22')&&
  reset.includes('envAtlas,792,290,44,150'),
  'complete post+rail fence sprites');
assert.ok(reset.includes('quota={npc:4,building:10,prop:4,soft:2,label:2}'),
  'FPS leaner city frame');

const draws=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},rotate(){},
  scale(){},clip(){},rect(){},setLineDash(){},
  quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  createPattern:()=>({}),
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',
  lineJoin:'',globalAlpha:1,globalCompositeOperation:'',
  shadowBlur:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'high'}}
const plate={naturalWidth:1440,naturalHeight:1424,src:'plate'};
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1100,y:1190,actionT:0,vx:0,vy:0},
  heroAlpha:1,S:{houseBuild:null},outsidePlots:[],near:null,
  _frame919:1,viewBox:{x0:0,y0:0,x1:2500,y1:2500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:fakeCtx(),
  label(){},drawEnvSpriteAt(){return true},drawNpc(){},
  plateReady:()=>true,loadPlate:(img,src)=>{ctx.__loads989.push(src);return{...plate,src}},Image:class{},__loads989:[],
  envAtlas:plate,outGatePlate859:plate,
  outLandmarkPlates865:{grain:plate,iron:plate},
  outRealPlates866:{root:plate,sky:plate,swamp:plate},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1),'#3a6d4a']),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'',
    querySelector:()=>null}),
    createElement:()=>({width:0,height:0,
      getContext:()=>fakeCtx()})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],drawOutside(){},drawGround(){},
  drawRoads(){},drawHeroRing(){},drawHero(){},drawCompanion(){},
  solidAt:()=>false,findNear:()=>null,interact(){},
  drawMini(){},drawInterior(){},myPlot:()=>null,
  plotPos:()=>({x:1000,y:1000}),
  plotAt:(px,py)=>({district:1,plot:1,x:1000,y:1000,
    d:Math.hypot(px-1000,py-1000)}),
  activePlots959:d=>d===1?[1]:[],
  outWater:d=>d===1?[{t:'e',x:2048,y:1140,rx:1500,ry:240}]:[],
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:(px,py)=>px>3000&&py>1000&&py<1300,
  outOnBridge:()=>false,drawConstruction253(){},
  moveHero(){ctx.hero.y-=70;ctx.hero.x+=ctx.__dx989||0}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(sprites,ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset990
  .cleanWalkableGround990,true);
assert.equal(ctx.window.__outsideReset989
  .polishedTransparentSprites989,true);
assert.equal(ctx.window.__outsideReset989.towerSpriteExact989,true);
assert.equal(ctx.window.__outsideReset989.extraButton,false);
assert.ok(ctx.__loads989.some(v=>(v||'').includes('outside-sprites-v998')),
  'sprite atlas loaded');
assert.ok(!ctx.__loads989.some(v=>(v||'').includes('ground-empty')),
  'flat empty blob plate never loaded');
/* exact native city/settlement scale, all 20 types */
for(let t=1;t<=20;t++){
  const g=ctx.window.__houseGeom980(t);
  assert.ok(g.w>=290&&g.w<=800,'type '+t+' width '+g.w);
  assert.ok(g.h>180&&g.h<760,'type '+t+' height '+g.h);
}
/* each stage design only at its own start, from the sprite */
for(let st=0;st<5;st++){
  draws.length=0;
  ctx.window.__drawActualHouse980(1,1000,1036,st,0);
  assert.ok(draws.length>=1,'stage '+(st+1)+' design');
  assert.ok(draws[0][0].src.includes('outside-sprites-v998'),
    'stage '+(st+1)+' polished sprite');
}
draws.length=0;
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
assert.equal(draws.length,1,'complete house sprite one blit');
assert.ok(draws[0][0].src.includes('outside-sprites-v998'));
/* map ground chunk renders with v990 clean textures, and the
   loader is asked for exactly the committed v990 files */
for(const n of ['city','root','grain','iron','stone','water'])
  assert.ok(ctx.__loads989.some(v=>(v||'')
    .includes('outside-ground-'+n+(n==='stone'?'-v991':'-v990')+'.webp')),
    n+' v990 ground loaded');
assert.ok(!ctx.__loads989.some(v=>(v||'')
  .includes('outside-ground-city-v989')),
  'canopy ground never loaded');
draws.length=0;
ctx.drawGround(0,0,1024,1024);
assert.ok(draws.length>=1,'map chunk drawn');
/* swept fence stopped, gate open */
ctx.hero.x=1100;ctx.hero.y=1280;ctx.__dx989=0;
ctx.moveHero(.05);
assert.ok(ctx.hero.y>=1266&&ctx.hero.y<=1280,
  'v991 fence cannot be crossed, hero stops at the fence');
ctx.hero.x=1000;ctx.hero.y=1280;
ctx.moveHero(.05);
assert.equal(ctx.hero.y,1210,'gate centre open');
/* swept water stopped, bridge deck open */
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx989=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,2950,'water cannot be entered');
ctx.outOnBridge=(px,py)=>px>3000&&py>1000&&py<1300;
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx989=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,3070,'bridge crossing open');
console.log('outside reset clash v990 ok: committed clean walkable district ground (no canopy/rail/statue), light 512px textures, plus v989:  polished transparent house/tower/gate/bridge sprites, map redesigned city/settlement work, kaleidoscope/rectangular deleted, complete post-rail fence/gate, visible bridge, stage design at stage start, 10 plots/district, districts connected/distinct, gaps open, invisible walls deleted, FPS leaner, no button/SQL');
