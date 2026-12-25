import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const rt=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const v290=fs.readFileSync(new URL('../assets/live-faults-v290.js',import.meta.url),'utf8');
const chains=fs.readFileSync(new URL('../assets/region-chains-v867.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(idx.includes('content="2026-12-25-etranom-v1256"'),'meta v1256');
a(idx.includes("const BUILD='2026-12-25-etranom-v1256'"),'BUILD v1256');
a((idx.match(/\?v=1256/g)||[]).length===142,'142 assets v1256');
a(!idx.includes('?v=1255'),'no stale asset version');
/* session token root: memory session, one direct refresh, no retry loop */
for(const k of ['memorySession1256=session','memorySession1256=ses',
 'window.sessionToken1256','exactly one direct refresh, no loop',
 'await window.sessionToken1256()','__backend1256',
 "window.readRetry1250=function(fn1250){return fn1250()}"])
  a(idx.includes(k),k);
a(!idx.includes('await new Promise(r2=>setTimeout(r2,700));return fn1250()'),
  'no read retry loop');
/* exact Albion HUD static in index: city first paint, circular minimap TR */
for(const k of ['id="rt1255"','id="rtParty"','id="rtTarget"','id="rtSkills"',
 "rtCast1255('Q')","rtCast1255('W')","rtCast1255('E')","rtCast1255('R')",
 'rtRoll1255','rtPotion1255','rtFood1255','rtMount1255','rtAuto1255',
 '#mini{top:calc(10px','#mini canvas{width:148px!important;height:148px!important;border-radius:50%',
 '#status,#pot{display:none!important}','hudInCityFirstPaint1256:true'])
  a(idx.includes(k)||rt.includes(k),k);
a(rt.includes('static HUD already in city from first paint'),'module adopts static HUD');
/* FPS roots */
for(const k of ['setTimeout(r,0)); /* v1256 FPS3 root','aggroT1256',
 'overlayDirty1256','barT1256','skillCache1256','ocx1256'])
  a(idx.includes(k)||rt.includes(k),k);
a(!idx.includes('requestAnimationFrame(()=>setTimeout(r,0))'),'loader no rAF yield');
a(!idx.includes('_frame919-nearFrame942>=4'),'near label not frame-gated');
/* region guard nearest label + own panel */
a(v290.includes('nearest wins with its exact label'),'guard/gate nearest');
a(v290.includes("label:'✋ صحبت با نگهبان منطقه'"),'guard label');
a(chains.includes("b.id==='region-guard-1'"),'region1 guard panel');
/* animation frames still held, not applied */
a(rt.includes('animationFramesHeldForApproval:true'),'frames held');
console.log('live-faults-v1256 ok');
