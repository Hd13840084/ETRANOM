import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-battle-sprite-row-v307/);
assert.ok(!idx.includes('?v=289'),'stale script cache version');
assert.match(idx,/assets\/live-faults-v290\.js\?v=307/);
assert.match(idx,/class="hud" id="mini"/,'minimap lacks HUD positioning class');
assert.match(idx,/@media \(pointer:coarse\) and \(max-width:640px\)/,'phone HUD compact layout missing');
assert.match(idx,/#status\{width:154px;min-width:0/,'phone status still overlaps pills');
assert.match(idx,/#fps,#placePill,#onlineBadge\{left:calc\(166px/,'pills still centered over status');
assert.match(idx,/\.qb\{width:38px;height:38px/,'phone quick buttons still oversized');
assert.match(idx,/#joy\{width:72px;height:72px/,'phone joystick still oversized');
assert.match(idx,/Math\.PI\*\.15,Math\.PI\*\.85/,'fountain waves are not broken arcs');
assert.ok(!idx.includes('x.globalAlpha=(1-q)*.32'),'geometric fountain rings remain');
const cityGround=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(cityGround,/near\.type!=='fountain'/,'fountain still draws detached ring above hero');
assert.ok(!cityGround.includes("p=[FOUNTAIN.x,FOUNTAIN.y+165]"),'detached fountain ring point remains');
assert.match(cityGround,/rgba\(84,104,63,\.26\)/,'grass blobs on stone still patchy');
assert.match(idx,/#mini\{position:fixed;z-index:11;display:block/);
assert.match(idx,/240000:320000/,'large-screen canvas budget missing');
assert.match(idx,/DPR=Math\.max\(\.16/,'DPR floor still defeats adaptation');
assert.match(idx,/keyPulseSteps\[e\.code\]=18/,'key tap is not simulation-step based');
assert.match(idx,/livingCooldownUntil=Date\.now\(\)\+20000/,'flee has no cooldown');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert.ok(!env.includes('for(const p of envPropsAround(px,py,300))'),
  'collision still sorts props on every probe');
const settle=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
const region=fs.readFileSync('assets/region-ground-v251.js','utf8');
assert.match(settle,/never a black\/transparent ground/);
assert.match(region,/Region 1 can never render black/);
const single=fs.readFileSync('assets/single-building-v286.js','utf8');
assert.match(single,/hero\.x>box\.x-18&&hero\.x<box\.x\+box\.w\+18/,
  'building fade still uses narrow footprint');
const v290=fs.readFileSync('assets/live-faults-v290.js','utf8');
for(const needle of ['staleIndexReloadOnce','settlementWellNotCityFountain',
  'wallTowerFade','groundSeamsSoftened','returnGateFirstClick',
  'zoneGatePriority','livingSafeSpawn','underLevelNoAggro',
  'fleeCooldownMs:20000','battleHudSynced'])
  assert.ok(v290.includes(needle),'missing '+needle);
assert.ok(!v290.includes("drawCityEntity(8,st.center"),
  'settlement centre still draws city fountain');

/* Execute the safe-zone / gate logic in isolation. */
const sandbox={console,window:{},BUILD:'2026-12-23-market-house-race-v293',
  document:{getElementById:()=>null},location:{search:'',href:'https://x/'},
  sessionStorage:{getItem:()=>null,setItem(){}},
  scene:'z1_4',hero:{x:1024,y:1520},S:{lv:2},battle:null,
  drawMini(){},drawSettlementCentre(){},drawCityEntity(){},
  drawSettlement(){},drawRegionScene(){},
  findNear:()=>null,updateLiving(){},battleAct(){},startBattle(){},
  hud(){},save(){},label(){},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  fa:n=>String(n),seededRand:s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},
  sceneInfo:()=>({kind:'zone',r:1,zi:4}),
  zoneObj:()=>({lv:7,lvMax:8}),SETTLEMENTS:{},REGIONS:[{zones:['a','b','c','d','e']}],
  ZONE_GATES:[],BOSS_ROOM_POS:{mini:[1024,470]},
  settleGroundCache:{},regionGroundCache:{},
  spawnLiving:()=>[],livingCooldownUntil:0,T:0,innerHeight:900,
  x:{save(){},restore(){},translate(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},moveTo(){},lineTo(){},closePath(){},fillRect(){}}};
vm.createContext(sandbox);
vm.runInContext(v290,sandbox);
assert.equal(sandbox.livingSafe290(),true,'zone spawn is not safe');
sandbox.hero={x:1024,y:900};
assert.equal(sandbox.livingSafe290(),true,'under-level hero still aggroed');
sandbox.S.lv=8;
assert.equal(sandbox.livingSafe290(),false,'level-appropriate hero wrongly safe');
sandbox.scene='grainfield';
sandbox.SETTLEMENTS={grainfield:{gate:[1024,300]}};
sandbox.hero={x:1024,y:560};
const near=sandbox.findNear();
assert.equal(near.type,'returnGate','return gate not first-click at spawn');
console.log('live-faults-v290 ok: badge/minimap/well/depth/seams/gates/living/FPS fixes');
