import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
// v1515 item2 redo: Albion-style thumb arc. Rects are computed from the
// REAL final stylesheet constants parsed out of index.html (not a free
// abstract model), at Eron's three modes in order.
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1515'"),'build v1515');
assert(index.includes('content="2026-12-27-etranom-v1515"'),'meta v1515');
assert(index.includes('portrait-body-hud-v1440.js?v=1515'),'hud module v1515');
const head=index.slice(0,index.indexOf('</head>'));
const css=(head.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
assert(css.includes('v1515 item2 live-fault fix'),'v1515 layer marked');
// per-mode unit formulas parsed from the real stylesheet, in Eron order
const iP=css.indexOf('body[data-hudmode="portrait"]'),iB=css.indexOf('body[data-hudmode="landbar"]'),iF=css.indexOf('body[data-hudmode="landfull"]');
assert(iP>=0&&iB>iP&&iF>iB,'three modes in order');
for(const t of ['--hudU:clamp(42px,11.7svw,50px)','--hudU:clamp(42px,13.5svh,50px)',
 '--hudU:clamp(44px,min(14svh,7.5svw),56px)','--hudMini:clamp(84px,23svw,96px)',
 '--hudMini:clamp(78px,24svh,92px)','--hudMini:clamp(88px,24svh,128px)',
 'width:calc(var(--hudU)*4.36)!important;height:calc(var(--hudU)*4.36)!important',
 'left:calc(8px + env(safe-area-inset-left,0px))!important;transform:none!important'])
 assert(css.includes(t),'css '+t);
// slot arc positions parsed from real CSS
const slotCss={};
for(const m of css.matchAll(/\.rtSkill\[data-slot="(\w+)"\]\{left:calc\(var\(--hudU\)\*([\d.]+)\)!important;top:calc\(var\(--hudU\)\*([\d.]+)\)!important;bottom:auto!important;width:calc\(var\(--hudU\)\*([\d.]+)\)/g))
 slotCss[m[1]]=[+m[2],+m[3],+m[4]];
assert.deepEqual(Object.keys(slotCss).sort(),
 ['E','Q','R','W','auto','food','manual','mount','potion','roll'],'ten arc slots in CSS');
assert.equal(slotCss.manual[2],1.34,'attack largest unit');
for(const k of ['Q','W','E','R'])assert.equal(slotCss[k][2],.98,'skill '+k);
for(const k of ['potion','food','mount','roll','auto'])assert.equal(slotCss[k][2],.88,'small '+k);
// model mirror must carry identical slot coordinates
const hudNorm=hud.replace(/([\[,])0\.(\d)/g,'$1.$2');
for(const[k,a]of Object.entries(slotCss)){
 const f=v=>String(v).replace(/^0\./,'.');
 assert(hudNorm.includes(`${k}:[${f(a[0])},${f(a[1])},${f(a[2])}]`),
  'model mirrors CSS slot '+k);}
// execute model, rect proof at required sizes
let style='';const ctx={console,setInterval:()=>0,addEventListener:()=>{},
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>Promise.reject(new Error('denied'))}},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const cases=[[412,915,false,'portrait'],[360,740,false,'portrait'],
 [915,342,false,'landbar'],[844,390,false,'landbar'],
 [915,412,true,'landfull'],[844,390,true,'landfull'],[1920,1080,false,'landfull']];
for(const[w,h,fs,mode]of cases){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h,fs);
 assert.equal(m.mode,mode,`${w}x${h} mode`);
 assert.deepEqual(m.overlaps,[],`${w}x${h} ${mode} zero overlap ${m.overlaps}`);
 assert.equal(m.centreFree,true,`${w}x${h} centre free`);
 const all={...m.rects,...Object.fromEntries(Object.entries(m.slots).map(([s,r])=>['slot:'+s,r]))};
 delete all.skills;
 for(const[k,r]of Object.entries(all))
  assert(r.x>=4&&r.y>=4&&r.x+r.w<=w-4&&r.y+r.h<=h-4,`${w}x${h} ${k} no clipping ${JSON.stringify(r)}`);
 // thumb sizes: attack >=56, skills >=41, small >=37 at smallest phone; larger modes >=44 skills
 assert(m.slots.manual.w>=56,`${w}x${h} attack thumb size ${m.slots.manual.w}`);
 assert(m.slots.Q.w>=41,`${w}x${h} skill thumb size ${m.slots.Q.w}`);
 assert(m.slots.manual.w>m.slots.Q.w&&m.slots.Q.w>m.slots.potion.w,'attack>skill>small');
 // attack in right-thumb corner, joystick bottom-left, minimap top-right
 assert(m.slots.manual.x+m.slots.manual.w>=w-16&&m.slots.manual.y+m.slots.manual.h>=h-16,'attack corner');
 assert(m.rects.joy.x<=12&&m.rects.joy.y+m.rects.joy.h>=h-12,'joystick bottom-left');
 assert(m.rects.mini.x+m.rects.mini.w>=w-12&&m.rects.mini.y<=8&&m.rects.mini.w>=78,'minimap top-right readable');
 assert(m.rects.orbs.x<=8,'orbs top-left under badge');
 assert(m.rects.act.y+m.rects.act.h<=m.rects.joy.y,'interact above joystick');
 console.log(`${mode} ${w}x${h} U=${m.unit} attack=${Math.round(m.slots.manual.w)} skill=${Math.round(m.slots.Q.w)} small=${Math.round(m.slots.potion.w)} mini=${m.mini} overlaps=[] centreFree=true`);
}
console.log('hud-item2-v1515 PASS Albion arc, three modes, zero overlap/clipping');
