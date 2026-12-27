import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const lf=fs.readFileSync(new URL('../assets/live-faults-v290.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1514'"),'build v1482');
assert(index.includes('content="2026-12-27-etranom-v1514"'),'meta v1482');
assert(index.includes('assets/main.js?v=1514'),'main v1482');
assert(index.includes('portrait-body-hud-v1440.js?v=1514'),'hud module v1482');
// final layer last in head, three modes present in Eron order
const head=index.slice(0,index.indexOf('</head>'));
const styles=[...head.matchAll(/<style[^>]*>/g)].map(m=>m[0]);
assert(styles[styles.length-1].includes('hudFinal1482'),'final HUD style last in head');
const css=(head.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
assert(css.length>9000,'final css present');
const iP=css.indexOf('body[data-hudmode="portrait"]'),iB=css.indexOf('body[data-hudmode="landbar"]'),iF=css.indexOf('body[data-hudmode="landfull"]');
assert(iP>=0&&iB>iP&&iF>iB,'three modes in order portrait/landbar/landfull');
for(const t of ['@media(orientation:portrait)','@media(orientation:landscape) and (max-height:399px)',
 '@media(orientation:landscape) and (min-height:400px)','--hudU:clamp(42px,11.7svw,50px)',
 '--hudU:clamp(42px,13.5svh,50px)','--hudU:clamp(44px,min(14svh,7.5svw),56px)',
 'background:none!important;top:calc(var(--quickTop)','body #rtSkills{position:fixed!important;background:none!important',
 'border-radius:50%!important','data-slot="manual"','data-slot="mount"','data-slot="potion"',
 'body #toast{position:fixed!important;top:var(--toastTop)','max-height:46px!important',
 'body #mini{display:block!important','white-space:pre!important','env(safe-area-inset-top'])
 assert(css.includes(t),'css '+t);
// real mode detection executed: orientation + fullscreen + height, live listeners
const modeSrc=(index.match(/\(function\(\)\{function hudMode1482\(\)\{[\s\S]*?visualViewport\.addEventListener\('resize',applyHudMode1482\)\}catch\(e\)\{\}\}\)\(\);/)||[])[0];
assert(modeSrc,'mode script present');
function runMode(w,h,fs){
 const listeners={};
 const ctx={innerWidth:w,innerHeight:h,console,
  document:{fullscreenElement:fs?{}:null,body:{dataset:{}},addEventListener:(t,f)=>listeners[t]=f},
  addEventListener:(t,f)=>listeners[t]=f,window:{}};
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(modeSrc,ctx);
 return{mode:ctx.__hudMode1482,listeners,ctx};
}
assert.equal(runMode(412,915,false).mode,'portrait');
assert.equal(runMode(360,740,false).mode,'portrait');
assert.equal(runMode(915,342,false).mode,'landbar','landscape browser bars');
assert.equal(runMode(844,390,false).mode,'landbar','landscape non-fullscreen short');
assert.equal(runMode(915,412,true).mode,'landfull','landscape fullscreen');
assert.equal(runMode(844,390,true).mode,'landfull','fullscreen overrides short height');
assert.equal(runMode(1920,959,false).mode,'landfull','desktop landscape');
const sw=runMode(412,915,false);
assert(sw.listeners.resize&&sw.listeners.orientationchange&&sw.listeners.fullscreenchange,'live switch listeners');
sw.ctx.innerWidth=915;sw.ctx.innerHeight=342;sw.listeners.resize();
assert.equal(sw.ctx.__hudMode1482,'landbar','switch portrait->landbar no reload');
sw.ctx.document.fullscreenElement={};sw.ctx.innerHeight=412;sw.listeners.fullscreenchange();
assert.equal(sw.ctx.__hudMode1482,'landfull','switch landbar->landfull no reload');
assert.equal(sw.ctx.document.body.dataset.hudmode,'landfull','body attribute switches');
// layout model per mode from portrait module (mirrors CSS constants)
let style='';const ctx={console,setInterval:()=>0,addEventListener:()=>{},
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>Promise.reject(new Error('denied'))}},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const cases=[[412,915,false,'portrait'],[360,740,false,'portrait'],
 [915,342,false,'landbar'],[844,390,false,'landbar'],[740,360,false,'landbar'],
 [915,412,true,'landfull'],[844,390,true,'landfull'],[1920,959,false,'landfull'],[1920,1080,false,'landfull']];
for(const [w,h,fs,mode] of cases){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h,fs);
 assert.equal(m.mode,mode,`${w}x${h} fs=${fs} mode`);
 assert.deepEqual(m.overlaps,[],`${w}x${h} ${mode} overlaps ${m.overlaps}`);
 assert.equal(m.centreFree,true,`${w}x${h} ${mode} centre free`);
 assert(m.hudPct<37 /* v1514 readable pills/badge, model counts hidden pills */,`${w}x${h} ${mode} hud footprint ${m.hudPct}`);
 for(const [k,r] of Object.entries({...m.rects,...Object.fromEntries(
   Object.entries(m.slots).map(([s,r])=>['slot:'+s,r]))}))
  assert(r.x>=4&&r.y>=4&&r.x+r.w<=w-4&&r.y+r.h<=h-4,
   `${w}x${h} ${mode} ${k} inside margin ${JSON.stringify(r)}`);
 const sk=Object.entries(m.slots);
 assert.equal(sk.length,10,'ten separate skill buttons');
 for(let i=0;i<sk.length;i++)for(let j=i+1;j<sk.length;j++){
  const a=sk[i][1],b=sk[j][1];
  assert(Math.hypot(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2)>=(a.w+b.w)/2-.5, /* v1514 circular buttons, clip-path touch */
   `${w}x${h} ${mode} slots ${sk[i][0]}/${sk[j][0]} overlap`);}
 assert(m.slots.manual.w>m.slots.Q.w,'manual golden-sword attack largest');
 assert(m.rects.mini.x+m.rects.mini.w>=w-12&&m.rects.mini.y<=8,'minimap circular top-right');
 assert(m.rects.joy.x<=12&&m.rects.joy.y+m.rects.joy.h>=h-12,'joystick bottom-left');
 assert(m.rects.act.y+m.rects.act.h<=m.rects.joy.y,'interact above joystick');
 console.log(`${mode} ${w}x${h} unit=${m.unit} mini=${m.mini} skills=${m.skill} hud=${m.hudPct}% overlaps=[] centreFree=true`);
}
// each button separate circular sprite element, own designed picture
const quickBtns=[...index.matchAll(/<button class="qb" data-p="(\w+)" data-icon="(\w+)">/g)];
assert.equal(quickBtns.length,4,'four separate quick buttons');
assert.equal(new Set(quickBtns.map(m=>m[1])).size,4,'quick buttons distinct');
for(const slot of ['Q','W','E','R','manual','roll','potion','food','mount','auto'])
 assert(danger.includes(`data-slot="`)&&(danger.includes(`'${slot}'`)||danger.includes(`"${slot}"`)),'slot render '+slot);
assert(index.includes("['rtManual1268','manual','sword'"),'hydrate manual own slot + golden sword');
assert(index.includes("uiIcon1259('sword','#ffd75e')")||danger.includes("uiIcon1259('sword','#ffd75e')"),'attack golden sword sprite');
assert(danger.includes('skillArt1259(s)'),'each skill own artwork');
assert(!css.includes('#rtSkills{background-image')&&!css.includes('#quick{background-image'),'no combined cluster image');
// badge ⟳ only actual < requested; equal never marked (live v1481 fault)
const fnSrc=main.match(/function badgeOlder1482\([^)]*\)\{[^}]*\}/)[0];
const badgeOlder1482=vm.runInNewContext(fnSrc+';badgeOlder1482');
assert.equal(badgeOlder1482('2026-12-27-etranom-v1482','v1482'),false,'equal no mark');
assert.equal(badgeOlder1482('2026-12-27-etranom-v1481','v1481'),false,'live v1481 equal no mark');
assert.equal(badgeOlder1482('2026-12-27-etranom-v1481','v1482'),true,'older marked');
assert.equal(badgeOlder1482('2026-12-27-etranom-v1483','v1482'),false,'newer no mark');
assert.equal(badgeOlder1482('2026-12-27-etranom-v1482',''),false,'no want no mark');
assert(main.includes('badgeOlder1482(BUILD,window.__badgeWant1220)'),'frame badge recomputes older from BUILD');
assert(lf.includes('buildN<_wantN1482'),'live-faults badge recomputes older');
assert(!lf.includes("__badgeWant1220||('v'+buildN))+' ⟳'"),'live-faults never badges want version');
// strict ceiling preserved: slow browser سقف — correct
const src=main.match(/function badgeText1481[\s\S]*?function smoothMs1481\(prev,raw\)\{[^}]*\}/)[0];
const {badgeText1481,snapHz1481}=vm.runInNewContext(src+';({badgeText1481,snapHz1481})');
assert.equal(badgeText1481(17,13,7,5.3,0,'v1482'),'FPS 17 ~13 ↓7\n5.3ms • توان 189 • سقف — • v1482');
assert.equal(snapHz1481(Array.from({length:120},(_,i)=>55+((i*37)%70))),0,'slow browser ceiling dash');
console.log('hud-three-modes-v1482 PASS portrait/landbar/landfull separate circular sprites, badge mark fixed');
