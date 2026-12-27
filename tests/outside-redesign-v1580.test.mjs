import assert from 'node:assert';import fs from 'node:fs';
const mod=fs.readFileSync('assets/outside-redesign-v1580.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1581.json','utf8'));
// wired after outside city module, one version everywhere
assert(idx.indexOf('outside-redesign-v1580.js?v=1581')>
  idx.indexOf('outside-city-v996.js'),'module after v996');
assert(idx.includes('content="2026-12-28-etranom-v1581"'),'meta v1581');
assert(idx.includes('assets/main.js?v=1581'),'main tag v1581');
assert(main.includes("BUILD='2026-12-28-etranom-v1581'"),'BUILD v1581');
assert(man.count===392&&man.files.some(f=>
  f.u==='assets/outside-redesign-v1580.js'),'manifest whole content');
// stub canvas + globals, run module at forced night and day
let glows=0,fills=0;
const grad={addColorStop(){}};
globalThis.x={save(){},restore(){},beginPath(){},arc(){},ellipse(){},
  fill(){fills++},stroke(){},moveTo(){},lineTo(){},closePath(){},
  fillRect(){fills++},strokeRect(){},setTransform(){},translate(){},
  scale(){},createRadialGradient(){glows++;return grad},
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',globalAlpha:1,
  globalCompositeOperation:'source-over'};
globalThis.window=globalThis;globalThis.scene='outside';
globalThis.hero={x:10240,y:4054};
globalThis.W=1280;globalThis.H=720;globalThis.DPR=1;
let prevCalls=0;
globalThis.drawOutside=function(){prevCalls++};
const realNow=Date.now;
// night: hour 22 -> (22/24)*600=550s into cycle
Date.now=()=>550000;
eval(mod);
drawOutside({x:10240,y:4054,viewW:2400,viewH:1600,z:1});
const night=window.__outsideRedesign1580;
assert(prevCalls===1,'previous outside draw kept');
assert(night.dark===1,'complete dark night '+JSON.stringify(night));
assert(night.lamps>20,'bridge/road/plaza lamps visible '+night.lamps);
assert(night.windows>10,'house/hall windows lit '+night.windows);
assert(glows>40,'light glows drawn '+glows);
assert(!window.__outsideRedesign1580Error,'no module error');
// day: hour 12 -> 300s into cycle, lamps posts only, no darkness
Date.now=()=>300000;glows=0;
drawOutside({x:2048,y:2325,viewW:2400,viewH:1600,z:1});
const day=window.__outsideRedesign1580;
assert(day.dark===0,'bright day '+JSON.stringify(day));
assert(day.lamps>10,'lamp posts visible by day '+day.lamps);
Date.now=realNow;
console.log('outside-redesign-v1580 PASS night',JSON.stringify(night),
  'day',JSON.stringify(day),'manifest',man.count,
  (man.totalBytes/1048576).toFixed(1)+'MB');
