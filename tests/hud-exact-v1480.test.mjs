import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1517'"),'build v1481');
assert(index.includes('assets/main.js?v=1517'),'main v1481 (script+preload)');
assert(!index.includes('assets/main.js?v=1478'),'stale main query gone');
assert(index.includes('portrait-body-hud-v1440.js?v=1517'),'hud module v1481');
// real snap/smooth/badge functions executed
const src=main.match(/function badgeText1481[\s\S]*?function smoothMs1481\(prev,raw\)\{[^}]*\}/)[0];
const {badgeText1481,snapHz1481,smoothMs1481}=vm.runInNewContext(src+';({badgeText1481,snapHz1481,smoothMs1481})');
assert.equal(badgeText1481(60,58,58,5.9,60,'v1481'),'FPS 60 ~58 ↓58\n5.9ms • توان 169 • سقف 60 • v1481');
const rep=(v,n)=>Array.from({length:n},()=>v);
assert.equal(snapHz1481(rep(16.7,120)),60,'60Hz cluster');
assert.equal(snapHz1481(rep(8.33,120)),120,'120Hz cluster');
assert.equal(snapHz1481(rep(11.11,120)),90,'90Hz cluster');
// slow browser: min interval 21ms, varied frame times -> never false 46/48
const slow=Array.from({length:120},(_,i)=>21+((i*37)%70));
assert.equal(snapHz1481(slow),0,'slow browser no false ceiling');
assert.equal(snapHz1481(rep(21.7,120)),0,'46Hz cadence not snapped');
assert.equal(snapHz1481(rep(16.7,10)),0,'too few samples dash');
// smoothing: wild raw swings stay readable
let ms=5.9;for(const raw of [55,1.9,40,2,30]){const n=smoothMs1481(ms,raw);assert(Math.abs(n-ms)/ms<.06,'ms step bounded '+ms+'->'+n);ms=n}
assert(smoothMs1481(0,5.9)===5.9&&smoothMs1481(5.9,0)===5.9,'smooth guards');
assert(!main.includes('__dispMin1478'),'per-frame min-interval ceiling removed');
assert(main.includes('if(d.diag){try{const P=CanvasRenderingContext2D'),'diag wrappers gated');
// layout model incl desktop 1920x959 + phone sizes
let style=(index.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
const ctx={console,setInterval:()=>0,addEventListener:()=>{},
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>Promise.reject(new Error('denied'))}},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const sizes=[[1920,959],[1920,1080],[915,412],[915,342],[844,390],[740,360],[412,915],[360,740]];
for(const [w,h] of sizes){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h);
 assert.deepEqual(m.overlaps,[],`${w}x${h} overlaps ${m.overlaps}`);
 assert.equal(m.centreFree,true,`${w}x${h} centre free`);
 for(const [k,r] of Object.entries({...m.rects,...Object.fromEntries(
   Object.entries(m.slots).map(([s,r])=>['slot:'+s,r]))}))
  assert(r.x>=4&&r.y>=4&&r.x+r.w<=w-4&&r.y+r.h<=h-4,`${w}x${h} ${k} inside ${JSON.stringify(r)}`);
 const sk=Object.entries(m.slots);
 for(let i=0;i<sk.length;i++)for(let j=i+1;j<sk.length;j++){
  const a=sk[i][1],b=sk[j][1];
  assert(Math.hypot(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2)>=(a.w+b.w)/2-.5, /* v1517 circular buttons, clip-path touch */
   `${w}x${h} slots ${sk[i][0]}/${sk[j][0]} overlap`);}
 assert(m.slots.manual.w>m.slots.Q.w,'manual largest');
 console.log(`${w}x${h} unit=${m.unit} mini=${m.mini} skills=${m.skill} hud=${m.hudPct}% overlaps=[] centreFree=true`);
}
const desk=ctx.__portraitBodyHud1440.hudModel(1920,959);
assert(desk.mini>=110,'desktop minimap readable '+desk.mini);
assert(desk.rects.orbs.h>=46,'desktop orbs readable '+desk.rects.orbs.h);
assert(desk.rects.quick.w>=92,'desktop quick readable '+desk.rects.quick.w);
assert(desk.rects.skills.y+desk.rects.skills.h<=959-10,'skill bottom row margin');
// actual CSS cascade values (not only abstract model)
for(const t of ['--hudU:clamp(44px,min(14svh,7.5svw),56px)',
 '--hudMini:clamp(88px,24svh,128px)',
 '--badgeF:clamp(10px,2.6svh,13px)',
 '--quickRight:calc(16px + var(--hudMini))',
 'bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;margin:0!important;padding:0!important;box-sizing:border-box!important',
 'body #toast{position:fixed!important;top:var(--toastTop)!important;bottom:var(--toastBottom)!important;',
 'max-height:46px!important','border-radius:999px!important',
 'body #mini{display:block!important','white-space:pre!important'])
 assert(style.includes(t),'css '+t);
assert(main.includes("setTimeout(()=>e.style.opacity=0,2600)"),'toast auto-dismiss');
console.log('hud-exact-v1481 PASS desktop scale, exact rects, toast pill, ceiling snap, ms smooth');
