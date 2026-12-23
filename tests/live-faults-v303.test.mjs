import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-dead-layers-v310/);
assert.match(idx,/assets\/live-faults-v303\.js\?v=310/);
assert.ok(!idx.includes('?v=302'),'stale v302 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

/* badge/cache: bounded clean-URL retry, no visible cb */
const v290=fs.readFileSync('assets/live-faults-v290.js','utf8');
assert.match(v290,/tries<5/,'badge retry is not bounded');
assert.match(v290,/searchParams\.delete\('cb'\)/,'cb is not stripped');
assert.match(v290,/searchParams\.set\('cb'/,'badge cache-bust missing');
assert.match(v290,/staleIndexBoundedRetry:true/);

/* FPS/render adaptation */
assert.match(idx,/innerWidth\*innerHeight>1200000\?\.5:\.66/);
assert.match(idx,/430000:460000/);
assert.match(idx,/perfScale>\.3/);
assert.ok(!idx.includes('createRadialGradient(px+f.dx'),
  'per-foot gradient allocation remains');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert.match(env,/perfScale<\.3\?Math\.ceil\(base\/2\)/);
assert.ok(!env.includes('rgba(74,58,40,.55)'),'stacked env shadow remains');

/* hero ring + interaction ring */
assert.match(idx,/function drawHeroRing\(\)/);
assert.match(idx,/strokeStyle='#ffe14d';x\.lineWidth=4\.5/);
const city=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(city,/drawHeroRing\(\);drawHero/);
assert.match(city,/setLineDash\(\[10,7\]\)/,'interaction ring not dashed');
for(const f of ['assets/settlement-ground-v250.js',
  'assets/region-ground-v251.js','assets/outside-rich-v223.js'])
  assert.ok(fs.readFileSync(f,'utf8').includes('drawHeroRing()'),
    f+' lacks glued hero ring');

/* fountain/well broken-arc water, no geometric rings */
assert.ok(!idx.includes('Math.PI*.15,Math.PI*.85'),'fountain scratch arcs remain');
assert.ok(!idx.includes('x.globalAlpha=(1-q)*.32'));
assert.match(v290,/Math\.PI\*\.15,Math\.PI\*\.85/);

/* ground seams: mirrored patterns/tiles, soft path, no grid strokes */
assert.match(city,/mirrored 2x2 pattern tile/);
assert.match(city,/feather road\/plaza edges/);
const settle=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
assert.match(settle,/mirror alternate grid tiles/);
assert.match(settle,/soft path edge/);
assert.ok(!settle.includes("strokeStyle='rgba(58,42,26,.45)'"),
  'hard path outline remains');
assert.ok(!v290.includes('feather the 256px tile grid lines'),
  'tile-grid seam strokes remain');

/* readable fade, not ghost */
assert.ok(fs.readFileSync('assets/single-building-v286.js','utf8')
  .includes('globalAlpha=.58'));
assert.ok(fs.readFileSync('assets/city-faults-r8-v279.js','utf8')
  .includes('globalAlpha=.60'));
assert.ok(fs.readFileSync('assets/city-ground-syntax-v283.js','utf8')
  .includes('globalAlpha=.60'));
assert.ok(v290.includes('globalAlpha=.62'));

/* key tap by simulation steps; joystick screen-true snap */
assert.match(idx,/keyPulseSteps\[e\.code\]=18/);
assert.match(idx,/keyPulseSteps\[c\]--/);
assert.match(idx,/function joyVector303/);
assert.match(idx,/Math\.abs\(dx\)<Math\.abs\(dy\)\*\.46/);
assert.match(idx,/if\(m<\.14\)return\{x:0,y:0\}/);

/* reload position + auto-login retry */
assert.match(idx,/function stampPosition\(\)/);
assert.match(idx,/function restorePosition303\(\)/);
assert.match(idx,/S\.posUser!==currentUser\.id/);
assert.match(idx,/restorePosition303\(\);\nauthOpen=false/);
assert.match(idx,/attempt<3&&!session/);
assert.match(idx,/explicitInvalid/);
assert.match(idx,/!explicitInvalid&&notExpired/);

/* Execute the v303 asset: visual map, minimap labels, position interval */
const src=fs.readFileSync('assets/live-faults-v303.js','utf8');
new vm.Script(src,{filename:'live-faults-v303.js'});
const labels=[];let panelHtml='',intervalFn=null,intervalMs=0,stamps=0,saves=0;
const ctx={save(){},restore(){},strokeText:t=>labels.push(t),fillText(){}};
const REGIONS=Array.from({length:10},(_,i)=>({n:i+1,icon:'🔥',
  name:'منطقه نمونه '+(i+1),
  zones:['الف','ب','ج','د','ه'].map(z=>z+(i+1))}));
const sandbox={console,window:{},REGIONS,
  SETTLEMENTS:{grainfield:{name:'گرین‌فیلد',center:[1024,985],gate:[1024,300]},
    rootwood:{name:'روت‌وود',center:[1024,930],gate:[1905,1040]},
    ironhollow:{name:'آیرون‌هالو',center:[1024,930],gate:[190,1040]}},
  scene:'grainfield',hero:{x:1024,y:700},S:{px:1024,py:700,pscene:'grainfield'},
  authOpen:false,currentUser:{id:'u1'},battle:null,entranceAnim:null,
  fa:n=>String(n),closeBtn:'<button>بستن</button>',
  openPanel:h=>{panelHtml=h},showMap(){},
  drawMini(){},sceneSize:()=>({w:2048,h:2027}),sceneInfo:()=>null,
  FOUNTAIN:{x:1024,y:970},ZONE_GATES:[[1,1],[2,2],[3,3],[4,4],[5,5]],
  BOSS_ROOM_POS:{mini:[1024,470]},OUT_W:20480,OUT_H:20000,
  document:{getElementById:()=>({getContext:()=>ctx})},
  localStorage:{setItem(){}},
  stampPosition(){stamps++},save(){saves++},
  setInterval:(fn,ms)=>{intervalFn=fn;intervalMs=ms;return 1}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

sandbox.showMap();
for(const needle of ['<svg','شهر خاکستر','گرین‌فیلد','روت‌وود','آیرون‌هالو',
  'بیرون شهر','دروازه شمالی','دروازه جنوبی','دروازه غربی','دروازه شرقی',
  'فواره کریستال','چاه گرین‌فیلد','منطقه نمونه 10','ه10'])
  assert.ok(panelHtml.includes(needle),'map missing '+needle);
assert.ok(!/onclick="[^"]*(travel|goTo|teleport)/i.test(panelHtml),
  'map gained a travel/teleport button');

sandbox.drawMini();
assert.ok(labels.includes('چاه'),'minimap well label missing: '+labels);
assert.ok(labels.includes('دروازه'),'minimap gate label missing');
assert.ok(labels.includes('گرین‌فیلد'),'minimap settlement name missing');

assert.equal(intervalMs,3000);
intervalFn();
assert.equal(stamps,1,'moved position was not stamped locally');
intervalFn();
assert.equal(stamps,1,'unmoved position was stamped again');

assert.equal(sandbox.window.__liveFaults303.visualNamedWorldMap,true);
assert.equal(sandbox.window.__liveFaults303.travelTeleportButton,false);
assert.equal(sandbox.window.__liveFaults303.keyTapSimulationSteps,18);
assert.equal(sandbox.window.__liveFaults303.richCityDesignApplied,false);
assert.equal(sandbox.window.__liveFaults303.newSql,false);
assert.equal(sandbox.window.__liveFaults303.extraButton,false);
console.log('live-faults-v303 ok: badge/FPS/map/minimap/ring/fountain/seams/fade/key/joystick/reload/auto-login');
