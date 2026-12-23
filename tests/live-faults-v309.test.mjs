import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
const src=fs.readFileSync('assets/live-faults-v309.js','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.match(idx,/assets\/live-faults-v309\.js\?v=3\d\d/);
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');
/* auth: HUD hidden until enter, form inert while checking */
assert.match(idx,/body class="auth-pending auth-checking"/);
assert.match(idx,/body\.auth-pending #cv/);
assert.match(idx,/classList\.remove\('auth-pending','auth-checking'\)/);
/* panel opens at top; settlement returns at the correct gate */
assert.match(idx,/pn\.scrollTop=0/);
assert.match(idx,/grainfield:\{name:'گرین‌فیلد'[^}]*returnTo:\[1024,1510\]/);
assert.match(idx,/rootwood:\{name:'روت‌وود'[^}]*returnTo:\[430,1040\]/);
assert.match(idx,/ironhollow:\{name:'آیرون‌هالو'[^}]*returnTo:\[1610,1040\]/);
/* canvas quality floor + joystick snap + solid ring + no scratch arcs */
assert.match(idx,/perfScale>\.18/); /* v389 */
assert.match(idx,/Math\.abs\(dx\)<Math\.abs\(dy\)\*\.62/);
assert.match(idx,/setLineDash\(\[\]\).*#ffe14d/s);
assert.ok(!idx.includes('Math.PI*.15,Math.PI*.85'));
const v290=fs.readFileSync('assets/live-faults-v290.js','utf8');
const v318=fs.readFileSync('assets/live-faults-v318.js','utf8');
assert.match(v318,/searchParams\.set\('cb'/,'badge cache-bust missing'); /* v389 server-checked */
assert.match(v290,/searchParams\.delete\('cb'\)/,'cb not cleaned');
const settle=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
assert.ok(!settle.includes('settleTile(g,2,b.x-190'),
  'rectangular grey apron remains');

new vm.Script(src,{filename:'live-faults-v309.js'});
const texts=[];let panelHtml='';
const ctx2d={save(){},restore(){},beginPath(){},ellipse(){},fill(){},
  stroke(){},moveTo(){},lineTo(){},closePath(){},fillRect(){},
  strokeRect(){},arc(){},translate(){},quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  strokeText:t=>texts.push(t),fillText:t=>texts.push(t),
  measureText:t=>({width:String(t).length*8}),drawImage(){}};
const miniEl={width:150,height:116,getContext:()=>ctx2d};
const REGIONS=Array.from({length:10},(_,i)=>({n:i+1,icon:'🔥',
  name:'منطقه نمونه '+(i+1),
  zones:['الف','ب','ج','د','ه'].map(z=>z+(i+1))}));
const sandbox={console,window:{},REGIONS,T:0,innerHeight:900,
  scene:'grainfield',hero:{x:1024,y:700},authOpen:false,curB:null,
  bossRoom:null,
  SETTLEMENTS:{grainfield:{name:'گرین‌فیلد',center:[1024,985,105],
      gate:[1024,300],centerLabel:'نوشیدن از چاه گرین‌فیلد',buildings:[]},
    rootwood:{name:'روت‌وود',center:[1024,930,95],gate:[1905,1040],
      centerLabel:'نوشیدن از چاه روت‌وود',buildings:[]},
    ironhollow:{name:'آیرون‌هالو',center:[1024,930,105],gate:[190,1040],
      centerLabel:'گرم شدن کنار آتش',buildings:[]}},
  fa:n=>String(n),closeBtn:'<button>بستن</button>',
  openPanel:h=>{panelHtml=h},showMap(){},drawMini(){},
  label(){},drawCityEntity(){},drawBuildingFront(){},
  drawBuildingFallback(){},drawSettlementCentre(){},
  colBuilding(){return true},
  sceneSize:()=>({w:2048,h:2027}),sceneInfo:()=>null,
  placeBuildings:()=>[],dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  FOUNTAIN:{x:1024,y:970},WALL_POLY:[[0,0],[10,0],[10,10]],
  GATES:[{id:'north',x:1024,y:340},{id:'south',x:1024,y:1680}],
  ZONE_GATES:[[1,1],[2,2],[3,3],[4,4],[5,5]],
  BOSS_ROOM_POS:{mini:[1024,470]},OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},()=>['x','#333']),
  districtRect:()=>({x:0,y:0,w:100,h:100}),
  plateReady:()=>true,cityBuildingBox:()=>({x:0,y:0,w:300,h:300,baseY:300}),
  CITY_BUILDING_CELL:{},SETTLE_BUILDING_CELL:{},
  cityBuildingsAtlas:{},settlementBuildingsAtlas:{},
  document:{getElementById:id=>id==='miniCv'?miniEl:{classList:{add(){}},style:{}},
    createElement:()=>({width:0,height:0,getContext:()=>ctx2d})},
  x:ctx2d,setInterval:()=>1};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

sandbox.showMap();
for(const needle of ['شهر خاکستر','گرین‌فیلد','روت‌وود','آیرون‌هالو',
  'چاه گرین‌فیلد','منطقه نمونه 10','viewBox="0 0 760 800"'])
  assert.ok(panelHtml.includes(needle),'map missing '+needle);
for(const old of ['جنگل ریشه‌ها','دشت گندم‌زار','آهن‌دره'])
  assert.ok(!panelHtml.includes(old),'old settlement name remains: '+old);
assert.ok(!/onclick="[^"]*(travel|goTo|teleport)/i.test(panelHtml));

sandbox.drawMini();
assert.equal(miniEl.width,300,'minimap not hi-res');
assert.ok(texts.includes('گرین‌فیلد'),'minimap settlement title missing');
assert.ok(texts.includes('چاه'),'minimap well label missing');
assert.equal(texts.filter(t=>t==='گرین‌فیلد').length,2,
  'minimap settlement name duplicated');

sandbox.scene='z3_2';
sandbox.sceneInfo=()=>({kind:'zone',r:3,zi:2});
texts.length=0;sandbox.drawMini();
assert.ok(texts.some(t=>t.includes('منطقه 3')),'minimap region name missing');
assert.ok(texts.includes('مینی‌باس'),'minimap dungeon label missing');

assert.equal(sandbox.window.__liveFaults309.worldMapTwoRows,true);
assert.equal(sandbox.window.__liveFaults309.richCityDesignApplied,false);
assert.equal(sandbox.window.__liveFaults309.extraButton,false);
console.log('live-faults-v309 ok: badge/auth/map/minimap/ring/fountain/wall/gate/fade/well/return');
