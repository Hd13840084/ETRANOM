import fs from 'node:fs';import vm from 'node:vm';
const src=fs.readFileSync('assets/outside-city-v996.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
/* extract shipped v1175 IIFE and run it with game stubs */
const start=src.indexOf('/* v1175 Dara carpenter');
ok(start>0,'v1175 block present');
const code=src.slice(start);
const HOUSE_TYPES=['کلبه چوبی','کلبه سنگی','خانه روستایی','خانه باغی','خانه کنار رود','خانه دوطبقه','خانه آجری','خانه جنگلی','خانه ساحلی','خانه تپه‌ای','عمارت چوبی','عمارت سنگی','خانه برج‌دار','ویلای باغ','عمارت اشرافی','قلعه کوچک','دژ خاکستر','قصر باغ','قصر سلطنتی','قصر تاج خاکستر'];
function run(state){
  const panel={innerHTML:''};
  const ctx={
    window:{},console,Date,Math,JSON,
    OUT_W:20480,OUT_H:8108,scene:'outside',
    hero:{x:10240,y:8108-420,actionT:0},
    DISTRICTS:[['جنگل و دریاچه'],['آبشار و باغ'],['تپه و معدن'],['خرابه و غار'],['دشت و مزرعه'],['ساحل و اسکله'],['رود و آسیاب'],['برج دیده‌بانی'],['باغ نورانی'],['تاج خاکستر']],
    HOUSE_TYPES,IT:'<div class="item">',closeBtn:'<button>بستن</button>',
    fa:n=>String(n),houseLevel:t=>1+(t-1)*5,houseCost:t=>200*t,
    houseStageName253:s=>['پی و زمین','اسکلت و ستون‌ها','دیوارها و پنجره‌ها','سقف و ورودی','نما، حیاط و تزئین'][s-1],
    houseStageMats:(t,s)=>[{key:'wood',name:'🪵 چوب',n:6+t*s*2},{key:'stone',name:'🪨 سنگ',n:4+t*s}],
    matHave:k=>k==='wood'?9:3,
    myPlot:()=>state.m,houseBuildState253:()=>state.b,
    openPanel:h=>{panel.innerHTML=h},
    showCarpenter:(d,p)=>{panel.innerHTML='<h2>🪚 نجار بیرون شهر</h2><div>یکی از ۲۰ ساختمان را انتخاب کن</div>'},
    showHouseBuild253:(d,p)=>{panel.innerHTML='<h2>🏗️ ساخت — مرحله ۲ از ۵</h2><div>پنل ساخت و لغو ساخت</div>'},
    npcPanel:()=>{panel.innerHTML='GENERIC'},
    findNear:()=>({type:'outsideWorkshop891'}),
    interact:()=>{panel.innerHTML='PREV'},
    document:{getElementById:()=>panel},
  };
  vm.createContext(ctx);vm.runInContext(code,ctx);
  return{ctx,panel};
}
/* no plot: Dara + Mehra exact catalogue 20x5 */
let r=run({m:null,b:null});
r.ctx.npcPanel({id:'outside-carpenter'});
ok(r.panel.innerHTML.includes('دارا — نجار'),'Dara own dialogue no plot');
ok((r.panel.innerHTML.match(/<details>/g)||[]).length===20,'catalogue exactly 20 houses');
ok((r.panel.innerHTML.match(/زمان ساخت/g)||[]).length>=100,'all 20x5 stage timers exact');
ok(r.panel.innerHTML.includes('قصر تاج خاکستر')&&r.panel.innerHTML.includes('مرحلهٔ 5'),'house20 stage5 listed');
ok(r.panel.innerHTML.includes('شرق دروازهٔ برگشت'),'workshop findable route');
r.ctx.npcPanel({id:'outside-architect'});
ok(r.panel.innerHTML.includes('مهرا — معمار')&&r.panel.innerHTML.includes('هنوز قطعه‌ای نداری'),'Mehra own dialogue no plot');
/* active build: delivered/bag/timer/builder/cancel refund */
const b={district:8,plot:20,type:1,stage:1,delivered:{wood:5,stone:2},complete:false,place:0,readyAt:Date.now()+90000};
r=run({m:{district:8,plot:20,type:0},b});
r.ctx.npcPanel({id:'outside-architect'});
ok(r.panel.innerHTML.includes('مرحلهٔ جاری'),'Mehra active current stage');
ok(r.panel.innerHTML.includes('تحویل‌شده و در کوله'),'Mehra delivered+bag amounts');
ok(r.panel.innerHTML.includes('داران، سازندهٔ خانه‌ات'),'builder named distinct from Dara');
ok(r.panel.innerHTML.includes('در حال ساخت است'),'live timer state');
ok(r.panel.innerHTML.includes('لغو ساخت')&&r.panel.innerHTML.includes('کامل برمی‌گردد'),'cancel exact refund');
r.ctx.npcPanel({id:'outside-carpenter'});
ok(r.panel.innerHTML.includes('دارا:')&&r.panel.innerHTML.includes('پنل ساخت'),'Dara active dialogue + stage panel');
r.ctx.interact();
ok(r.panel.innerHTML.includes('دارا:'),'workshop entrance opens Dara, not generic');
/* completed house: not "no plan", exact next upgrade */
r=run({m:{district:8,plot:20,type:1},b:{district:8,plot:20,type:1,stage:5,delivered:{},complete:true}});
r.ctx.npcPanel({id:'outside-architect'});
ok(r.panel.innerHTML.includes('هر پنج مرحله‌اش کامل شده'),'Mehra completed house truth');
ok(r.panel.innerHTML.includes('ارتقای بعدی پیش دارا')&&r.panel.innerHTML.includes('کلبه سنگی'),'exact next upgrade');
ok(!r.panel.innerHTML.includes('نقشه فعالی نداری'),'no false no-plan text');
/* carpenter list enrichment */
r=run({m:{district:8,plot:20,type:0},b:{district:8,plot:20,type:0,stage:5,delivered:{},complete:true}});
r.ctx.showCarpenter(8,20);
ok(r.panel.innerHTML.includes('دارا — نجار'),'list titled Dara');
ok((r.panel.innerHTML.match(/<details>/g)||[]).length===20,'list exact 20x5 details');
/* instant local actions preserved in shipped chain */
ok(src.includes("toast(full?")&&src.includes('deliverConfirm1062(d,p,moves'),'deliver instant local + background confirm');
ok(src.includes("showHouseBuild253(d,p);\n      houseConfirm1045('etranom_house_build_choose_v253'"),'choose instant panel + background confirm');
ok(src.includes('cancelHouseBuild962=function'),'cancel present');
/* version sync */
const assets=[...idx.matchAll(/\?v=(\d+)/g)].map(m=>m[1]);
ok(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1175"'),'meta v1175');
ok(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1175'"),'BUILD v1175');
ok(assets.filter(v=>v==='1175').length===142,'all 142 assets ?v=1175');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
