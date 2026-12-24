import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
assert.ok(!idx.includes('outside-natural-v902.js'),'deleted in v996');
assert.match(idx,/map-root-v820\.js\?v=974/);
const reset=read('assets/outside-reset-clash-v959.js');
const natural=read('assets/outside-natural-v902.js');
const mapRoot=read('assets/map-root-v820.js');
for(const k of ['hallEntranceVisible974:true',
  'hallNeverQuotaDropped974:true','minimapSceneSync974:true',
  'buildingInteractRange974:true','extraButton:false',
  'plotsPerDistrict:10','fiveStageVisualBuild:true'])
  assert.ok(reset.includes(k),k);
/* entrance path reaches the street below the plot (q.y+440),
   not a dead end at q.y+166 */
assert.match(natural,/c\.height=880/);
assert.match(natural,/drawImage\(path,q\.x-34,q\.y\+34,68,440\)/);
/* Persian plates are RTL-isolated for measure + draw */
assert.match(mapRoot,/drawText974=\/\[\\u0600-\\u06FF\]\//);
assert.match(mapRoot,/fillText\(drawText974/);

const raf=[];
let miniDraws=0;
const hall={district:3,quarter:4,name:'تالار ریل کهنه',
  x:2600,baseY:3000,w:330,h:300,
  ring:{x:2000,y:3047},spec:['city',[0,0,1,1],.5,330]};
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:2000,y:3200,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:1200,y0:2600,x1:2300,y1:3500},
  perfScale:1,entranceAnim:null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},fillRect(){},strokeRect(){}},
  label(){},drawEnvSpriteAt(){},drawNpc(){},
  plateReady:()=>false,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},panelOpen:false,
  setInterval:()=>1,clearInterval(){},
  requestAnimationFrame:f=>{raf.push(f);return raf.length},
  drawMini(){miniDraws++},
  drawInterior(){ctx.__interior974=true},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},
  deliverHouseMats253:async()=>{},
  showHouseBuild253(){},
  buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],
  drawOutside(){ctx.__legacyDrawn=(ctx.__legacyDrawn||0)+1},
  solidAt:()=>false,
  findNear:()=>null,
  interact(){},
  myPlot:()=>null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:()=>null,
  placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
  __outsideQuarterHalls917:{
    hall:(d,q)=>d===1&&q===1?hall:
      {...hall,district:d,quarter:q,x:9000+d*100+q,
       baseY:9000,ring:{x:9000,y:9047}},
    props:()=>[]},
  __outsideCityDetail946:{
    building:(d,q,side)=>({x:2000+side*40+q*10,
      baseY:3200+q*10,w:300,h:280,
      ring:{x:2000+side*40,y:3240},name:'خانه تزئینی',
      spec:['city',[0,0,1,1],.5,300]}),
    quarters946:Array.from({length:50},
      ()=>({courts:[],garden:[],neighbours:[]}))},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset974.hallEntranceVisible974,true);
/* hall ring is 153px away (interact live) but its base is
   632px away and outside the viewBox building margin, with
   nearer decorative buildings filling the quota: the hall
   building must still be in the drawn set */
ctx.drawOutside({});ctx.__ents974=ctx.window.__outsideCleanEnts979;
assert.ok(ctx.__ents974.some(e=>e.x===2600&&e.y===3000&&e.keep974),
  'hall building never quota/camera dropped at its ring');
/* minimap redraws immediately on scene entry, both ways */
while(raf.length)raf.shift()();
assert.equal(miniDraws,1,'outside minimap sync');
ctx.scene='in';ctx.drawInterior();
while(raf.length)raf.shift()();
assert.equal(miniDraws,2,'interior minimap sync');
ctx.scene='outside';ctx.drawOutside({});ctx.__ents974=ctx.window.__outsideCleanEnts979;
while(raf.length)raf.shift()();
assert.equal(miniDraws,3,'exit minimap sync, no stale interior map');
/* tower interact beside the drawn body, beyond the old 260 */
ctx.hero.x=20480/2-800-34+150;ctx.hero.y=20000-1080+14;
ctx._frame919++;
assert.equal(ctx.findNear().type,'jobTower844');
console.log('outside reset clash v974 ok');
