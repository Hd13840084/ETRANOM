import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v995/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=995/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['roadFootprintClip993:true','gateRoadSidesClipped993:true','archCorridorStone993:true','squareRoadJoins993:true','cityHeroGrounded993:true','clickBodyToEntrance993:true','joystickCancelsDestination993:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.ok(reset.includes('x.rotate(-Math.PI/2.72)'),'bridge deck axis on avenue');
assert.ok(!reset.includes('x.rotate(Math.PI/3.1)'),'diagonal bridge deleted');
assert.ok(reset.includes('__chunkPrefetch992'),'idle chunk prefetch');
assert.ok(reset.includes('y0:base-36'),'road clipped at ground footprint only');
assert.ok(!reset.includes('y0:base-h*.82'),'whole-projection road clip deleted');
assert.ok(reset.includes('OUT_H-560'),'gate sides in road blockers');
const draws=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},rotate(){},
  scale(){},clip(){},rect(){},roundRect(){},setLineDash(){},
  quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  createPattern:()=>({}),
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',
  lineJoin:'',globalAlpha:1,globalCompositeOperation:'',
  shadowBlur:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'high'}}
const plate={naturalWidth:1440,naturalHeight:1424,src:'plate'};
const spec11=['city',[315,175,575,390],.5];
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1000,y:1500,actionT:0,vx:0,vy:0},
  heroAlpha:1,S:{houseBuild:null},
  outsidePlots:[{district:1,plot:1,house_type:11}],
  near:null,_frame919:1,viewBox:{x0:0,y0:0,x1:2500,y1:2500},
  perfScale:1,entranceAnim:null,panelOpen:false,x:fakeCtx(),
  moveTarget:null,holdTarget:null,__travel991:[],
  travelTo:(...a)=>ctx.__travel991.push(a),
  label(){},drawEnvSpriteAt(){return true},drawNpc(){},
  plateReady:()=>true,
  loadPlate:(img,src)=>({...plate,src}),Image:class{},
  envAtlas:plate,outGatePlate859:plate,
  outLandmarkPlates865:{grain:plate,iron:plate},
  outRealPlots866:{},outRealPlates866:{root:plate,sky:plate,swamp:plate},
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
  outWater:()=>[],placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
  drawConstruction253(){},
  moveHero(){ctx.hero.x+=ctx.__dx991||0;
    ctx.hero.y+=ctx.__dy991||0}};
ctx.window=ctx;
ctx.__outsideCityDetail946={
  building:(d,q,side)=>({district:d,quarter:q,side,
    x:1800,baseY:1000,w:400,h:400,spec:spec11,
    name:'خانه تزئینی',ring:{x:1800,y:1042}}),
  quarters946:Array.from({length:50},
    ()=>({neighbours:[],courts:[],garden:[]}))};
ctx.__outsideQuarterHalls917={
  hall:(d,q)=>({district:d,quarter:q,x:2600,baseY:1000,
    w:400,h:400,spec:spec11,name:'تالار',
    ring:{x:2600,y:1042}}),
  props:()=>[]};

ctx.scene='city';
ctx.solidAt=(px,py)=>py<700; /* building body band */
ctx.joyVec={x:0,y:0};
ctx.freeTarget552=(px,py)=>({x:px,y:py});
ctx.SETTLEMENTS={};
ctx.placeBuildings=()=>[{id:'guild'}];
ctx.__physicalTable847={table:()=>({entranceX:600,
  body:{x0:400,x1:800,top:300,base:700}})};
vm.createContext(ctx);
vm.runInContext(read('assets/outside-sprites-v989.js'),ctx);
vm.runInContext(reset,ctx);
assert.ok(ctx.window.__outsideReset992.bridgeAxisOnAvenue992);
const npc={b:{id:'guild',npc:'تورن'},scene:'city',home:590,homeY:610,range:60};
const st=ctx.npcState(npc);
assert.ok(st.y>=700,'NPC grounded on open floor south of body, y='+st.y);
const st2=ctx.npcState(npc);
assert.equal(st2.y,st.y,'grounding cached/stable');
assert.ok(ctx.window.__outsideReset993.roadFootprintClip993);
/* road blockers: hall footprint band only + gate sides clipped */
const bl993=ctx.window.__outside991.roadBlockers991(0,0,20480,20000);
assert.ok(bl993.some(b=>Math.abs((b.x0+b.x1)/2-2600)<2&&b.y0===964),
  'hall road blocker is footprint band, street not cut');
assert.ok(bl993.some(b=>b.x1===20480/2-64&&b.y0===20000-560),
  'gate west side clipped from road');
assert.ok(bl993.some(b=>b.x0===20480/2+64&&b.y0===20000-560),
  'gate east side clipped, arch corridor open');
/* click on city body/roof -> measured entrance front */
let ft993=ctx.freeTarget552(600,400);
assert.equal(ft993.x,600);assert.ok(ft993.y>=754,'city click to entrance front '+ft993.y);
/* hero found inside city body is grounded at entrance front */
ctx.hero.x=600;ctx.hero.y=420;ctx.__dx991=0;ctx.__dy991=0;
ctx.moveHero(0.016);
assert.equal(ctx.hero.x,600);assert.ok(ctx.hero.y>=754,'hero grounded off roof y='+ctx.hero.y);
/* click on outside tower body -> tower entrance front */
ctx.scene='outside';ctx.solidAt=()=>false;
ft993=ctx.freeTarget552(9440-30,18920-200);
assert.equal(ft993.x,9440-34,'tower click to entrance front');
/* joystick cancels destination target/ring */
ctx.hero.x=1000;ctx.hero.y=1500;ctx.joyVec={x:1,y:0};
ctx.moveTarget={x:1800,y:1500};ctx.__dx991=4;ctx.__dy991=0;
ctx.moveHero(0.016);
assert.equal(ctx.moveTarget,null,'joystick cancels destination');
console.log('outside reset clash v993 ok: footprint road clip + gate sides/arch, square joins, city hero grounded/swept, click body to entrance, joystick cancels destination, no button/SQL');
