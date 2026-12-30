import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const src=fs.readFileSync('assets/npc-motion-v1806.js','utf8');
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1806.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1806"'),'index v1806');
ok(main.includes("BUILD='2026-12-30-etranom-v1806'"),'BUILD v1806');
ok(sw.includes("CACHE='etranom-assets-v1806'"),'sw v1806');
ok(idx.includes('npc-motion-v1806.js?v=1806'),'module tag');
ok(idx.indexOf('npc-motion-v1806')>idx.indexOf('sena-motion-v1805'),'loads after sena');
ok(man.version==='v1806'&&man.count===man.files.length,'manifest count');
ok(!man.files.some(f=>f.u.endsWith('.webm')),'no clips in preload');
ok(man.files.some(f=>f.u==='assets/npc-motion-v1806.js'),'module in manifest');
for(const f of man.files){const d=fs.readFileSync(f.u);
 ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
ok(man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'totalBytes');
const meta=JSON.parse(fs.readFileSync('/tmp/meta1806.json','utf8'));
let grand=0;
for(const npc of ['amon','mira','ella','liora']){let sum=0;
 for(const st of ['idle','walk','talk','work']){const c=meta[npc][st];
  ok(fs.existsSync(c.src)&&fs.statSync(c.src).size===c.bytes,'clip '+c.src);
  ok(src.includes(c.src),'ref '+c.src);sum+=c.bytes}
 console.log(npc,sum);grand+=sum}
console.log('grand16',grand);
ok(src.includes('performance.now()/1000'),'wall clock cycle');
ok(src.includes('heroHold:false'),'no hero hold freeze');
ok(!src.includes('heldAt'),'no hold state');
ok(src.includes('n.y-124'),'label glued above crown');
ok(!src.includes('contrast('),'no contrast filter black edges');
ok(src.includes('g.drawImage(rec.v,0,0,c.w,c.h);\n  g.drawImage(rec.v'),'alpha baked in cache');
ok(ash.includes('wallDist1750(px,py)<34'),'east parapet wall solid widened');
ok(ash.includes('wallDist1750(px,py)<32'),'swept wall guard widened');
// harness: cycles continuous regardless hero, all six
let clock=0;
const ctx={console,performance:{now:()=>clock*1000},window:{},document:{createElement:()=>({canPlayType:()=>'',getContext:()=>({})})},
 x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},translate(){},scale(){},drawImage(){},measureText:()=>({width:10}),roundRect(){},rect(){},stroke(){},moveTo(){},lineTo(){},closePath(){},fillText(){}},
 hero:{x:2750,y:640},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),label:()=>true,
 npcState:n=>({mode:'idle',x:0,y:0,dir:1}),drawNpc:()=>{},findNear:()=>null,
 scene:'city',curB:{id:'temple',npc:'سنا'},S:{quests:{}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const api=ctx.__npcMotion1806;ok(api&&api.npcs.length===6,'six applied npcs');
for(const [role,def] of Object.entries(api.defs)){
 const modes=new Set();let minx=1e9,maxx=-1e9;
 for(let t=0;t<40;t+=.25){const st=api.outsideAt(def,t);modes.add(st.mode);minx=Math.min(minx,st.x);maxx=Math.max(maxx,st.x)}
 ok(modes.has('idle')&&modes.has('walk')&&modes.has('talk'),'outside cycle '+role);
 ok(maxx-minx>=290,'outside real 300px walk '+role+' '+(maxx-minx));
 const im=new Set();for(let t=0;t<40;t+=.25)im.add(api.insideAt(def,t).mode);
 ok(im.has('idle')&&im.has('walk')&&im.has('work'),'inside cycle '+role);
 // hero glued to npc: state still advances over time
 clock=0;const a=ctx.npcState({b:{id:role},scene:'city'});
 clock=20;const b=ctx.npcState({b:{id:role},scene:'city'});
 ok(a.x!==b.x||a.mode!==b.mode,'continuous despite hero '+role);
}
console.log(total-fail+'/'+total);process.exit(fail?1:0);
