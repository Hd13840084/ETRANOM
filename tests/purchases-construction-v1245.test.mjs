import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const mapRoot=fs.readFileSync('assets/map-root-v820.js','utf8');
const outside=fs.readFileSync('assets/outside-city-v996.js','utf8');
const reset=fs.readFileSync('assets/outside-reset-clash-v959.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
/* sky indicator in base drawMini (first frame, every scene) */
ok(idx.includes('v1245 live v1244 sky indicator invisible in city'),'sky indicator root named');
ok(idx.includes("جزیره سمت '+_names1245[_side1245]+' پیداست"),'base minimap sky side+minutes');
ok(idx.includes('دروازهٔ شمالی ← بیرون شهر ← حلقهٔ'),'base minimap ring route');
ok(idx.includes('__skyMini1245At'),'early indicator timestamp');
ok(danger.includes('__skyMini1245At&&Date.now()'),'late wrapper no duplicate');
ok(idx.includes('sky window: minimap on time even at FPS2'),'minimap time-gated in window');
/* city FPS static layer */
ok(mapRoot.includes('function runStatic1245'),'static layer compositor');
ok(mapRoot.includes('no baked fade'),'hero fade not baked');
ok(mapRoot.includes('front pieces only'),'depth front pieces redraw live');
ok(mapRoot.includes("runStatic1245('city|'"),'city uses static layer');
ok(mapRoot.includes("runStatic1245(scene+'|'"),'settlements use static layer');
ok(mapRoot.includes('fountain water stays live'),'fountain stays live');
/* move journal: run shipped v1245 module */
const start=outside.indexOf('/* ===== v1245 item14');
ok(start>0,'v1245 module present');
ok(!reset.includes('save();syncBuild963(b)} /* v961'),'fire-and-forget move sync removed');
let rpcCalls=[],rpcPlan=[{ok:true}],journal=[],toasts=[];
const build={district:1,plot:1,type:1,stage:0,complete:false,place:0,readyAt:0};
const ctx={window:{},console,Math,JSON,Promise,setTimeout,
 S:{houseBuild:build},save(){},toast:m=>toasts.push(m),
 fa:n=>String(n),myPlot:()=>({district:1,plot:1}),
 showCarpenter(){},houseBuildState253:()=>build,
 houseRpc255:async(fn,args)=>{rpcCalls.push([fn,args]);
   return rpcPlan.length>1?rpcPlan.shift():rpcPlan[0]}};
ctx.window.__pending1062={
 add:r=>{r.id='j'+journal.length;journal.push(r);return r},
 set(){},remove:id=>{journal=journal.filter(r=>r.id!==id)},
 release(){},register:(k,fn)=>{ctx.window.__handler1245=fn}};
ctx.window.setHousePlace959=v=>{build.place=Math.max(-1,Math.min(1,Math.floor(+v)||0))};
ctx.chooseHouseType253=(d,p,t)=>{build.type=t;build.complete=false;build.place=0};
ctx.chooseHouseType=ctx.chooseHouseType253;
vm.createContext(ctx);vm.runInContext(outside.slice(start),ctx);
await ctx.window.setHousePlace959(1);
ok(build.place===1&&rpcCalls.length===1,'move instant + one confirm');
ok(rpcCalls[0][0]==='etranom_house_build_sync_v963'&&rpcCalls[0][1].p_place===1,'move sync args');
await ctx.window.setHousePlace959(1);
ok(rpcCalls.length===1,'double-tap move sends once');
/* deterministic refusal rolls back */
rpcPlan=[{ok:false,offline:false,missing:false}];
await new Promise(r=>setTimeout(r,750));
await ctx.window.setHousePlace959(-1);
ok(build.place===1,'refused move rolls back to old place');
ok(toasts.some(t=>t.includes('جای قبلی برگشت')),'rollback honest toast');
/* transient retries behind tap, then lands */
rpcPlan=[{ok:false,offline:true},{ok:true}];
const before=rpcCalls.length;
await new Promise(r=>setTimeout(r,750));
const p=ctx.window.setHousePlace959(-1);
ok(build.place===-1,'move applies before confirm reply');
await p;
ok(rpcCalls.length===before+2&&build.place===-1,'transient move retried and landed');
/* pre-plan placement kept on choose */
build.place=0;build.complete=true;rpcPlan=[{ok:true}];
await new Promise(r=>setTimeout(r,750));
await ctx.window.setHousePlace959(1); /* complete build: move+confirm */
build.complete=true;build.place=0; /* simulate fresh plan state */
ctx.chooseHouseType253(1,1,2);
await new Promise(r=>setTimeout(r,50));
ok(build.place===1,'pre-plan placement applied on choose');
ok(ctx.window.__v1245&&ctx.window.__v1245.item14,'v1245 marker');
/* existing instant layers preserved */
ok(outside.includes('__instantActions1045'),'instant purchases layer preserved');
ok(outside.includes('houseConfirm1045'),'house confirm journal preserved');
ok(outside.includes('cancelHouseBuild962'),'cancel preserved');
/* version sync */
const assets=[...idx.matchAll(/\?v=(\d+)/g)].map(m=>m[1]);
ok(idx.includes('etranom-build" content="2026-12-25-etranom-v1245"'),'meta v1245');
ok(idx.includes("BUILD='2026-12-25-etranom-v1245'"),'BUILD v1245');
ok(assets.filter(v=>v==='1245').length===142,'all 142 assets ?v=1245');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
