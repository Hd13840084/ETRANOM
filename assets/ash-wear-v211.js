/* v211 فرسودگی خاکستر: gear wears in battle; ash-tempering (آب‌دادن خاکستر)
   over-repairs into a temporary edge. Worn gear weakens atk/def. */
function wearState(){if(!S.wear||typeof S.wear!=='object')S.wear={weapon:100,armor:100,temper:0};
S.wear.weapon=clamp(Math.round(S.wear.weapon??100),0,100);
S.wear.armor=clamp(Math.round(S.wear.armor??100),0,100);
S.wear.temper=clamp(Math.round(S.wear.temper||0),0,500); /* v372 temper cap */return S.wear}
function wearFactor(v){return v<=0?.5:v<25?.75:v<50?.9:1}
function wearTick(action){const w=wearState(),before518={weapon:w.weapon,armor:w.armor};
if(action!=='pot'&&action!=='def')w.weapon=Math.max(0,w.weapon-1);
w.armor=Math.max(0,w.armor-1);
const uid518=typeof accountId502==='function'?accountId502():null;
const warn518=msg=>setTimeout(()=>{if(!uid518||(typeof accountCurrent502==='function'&&accountCurrent502(uid518)))toast(msg)},400);
if((before518.weapon>25&&w.weapon===25)||(before518.armor>25&&w.armor===25))warn518('⚠️ تجهیزات فرسوده شده؛ پیش برام تعمیرش کن.');
if((before518.weapon>0&&w.weapon===0)||(before518.armor>0&&w.armor===0))warn518('💥 تجهیزات شکست! قدرتش نصف شده؛ فوری تعمیر کن.');
wearSync()} /* v518/v519 wear warning once on crossing, owner-bound */
async function wearSync(){try{if(supabase&&currentUser){const w=wearState();
await supabase.rpc('etranom_wear_sync_v211',{p_weapon:w.weapon,p_armor:w.armor,p_temper:w.temper})}}catch(e){}}
function repairCost(v){return Math.ceil((100-v)*1.2)}
function showWear(){const w=wearState();
const bar=v=>'<div style="background:#0006;border-radius:8px;height:12px;overflow:hidden"><div style="height:100%;width:'+v+'%;background:'+(v<25?'#e5484d':v<50?'#f2b62e':'#57c785')+'"></div></div>';
let out='<h2>🔨 فرسودگی خاکستر تجهیزات</h2><div class="sub">خاکستر منطقه‌ها سلاح و زره را می‌خورد؛ هر دور نبرد فرسودگی می‌آورد. زیر ۵۰٪ قدرت کم می‌شود و در صفر نصف. برام با سکه تعمیر می‌کند و «آب‌دادن خاکستر» لبهٔ موقت می‌دهد.</div>';
out+=IT+'⚔️ سلاح: دوام '+fa(w.weapon)+' از ۱۰۰ — قدرت ×'+fa(Math.round(wearFactor(w.weapon)*100))+'٪'+bar(w.weapon)+
'<div class="row"><button class="btn gold" onclick="repairGear(\'weapon\')">🔨 تعمیر سلاح — 🪙 '+fa(repairCost(w.weapon))+'</button></div></div>';
out+=IT+'🛡️ زره: دوام '+fa(w.armor)+' از ۱۰۰ — قدرت ×'+fa(Math.round(wearFactor(w.armor)*100))+'٪'+bar(w.armor)+
'<div class="row"><button class="btn gold" onclick="repairGear(\'armor\')">🔨 تعمیر زره — 🪙 '+fa(repairCost(w.armor))+'</button></div></div>';
const cat356=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(cat356)out+=IT+'🎁 <b>آب‌دادن با غنیمت نام‌دار</b> — ارزان‌ترین غنیمتت «'+escHtml(cat356.name)+'» (ارزش نزد رن 🪙 '+fa(cat356.value)+'، داری '+fa(cat356.qty)+') در آب‌دادن می‌سوزد و لبهٔ حمله +۳ برای '+fa(namedTemperRounds(cat356.value))+' دور می‌دهد؛ غنیمت گران‌تر دست نمی‌خورد.'+'<div class="row"><button class="btn gold" onclick="temperNamedGear()">🎁 آب‌دادن با '+escHtml(cat356.name)+'</button></div></div>';
out+=IT+'🔥 آب‌دادن خاکستر: لبهٔ موقت حمله +۳ برای '+fa(w.temper)+' دور نبرد'+
'<div class="row"><button class="btn" onclick="temperGear()">🔥 آب‌دادن — 🪙 ۶۰ و ۲ پوست خاکستر، لبه +۱۰ دور</button></div></div>';
openPanel(out+closeBtn)}
function repairGear(k){if(k!=='weapon'&&k!=='armor')return toast('این تجهیزات برای تعمیر وجود ندارد.'); /* v452 repair feedback */const w=wearState();if(w[k]>=100) /* v399 repair key guard, no NaN coins */return toast('تعمیر لازم ندارد؛ دوام کامل است.');
const cost=repairCost(w[k]);if(S.coins<cost)return toast('سکه کافی نیست؛ تعمیر 🪙 '+fa(cost)+' می‌خواهد.');
S.coins-=cost;w[k]=100;hud();save();wearSync();beep(880);toast('🔨 تعمیر شد؛ دوام کامل.');showWear()}
function temperGear(){const w=wearState();if(w.temper>=500)return toast('لبهٔ سلاح به سقف رسیده؛ سکه و پوست هدر نمی‌رود.'); /* v421 temper cap guard */ if(S.coins<60||S.skin<2)return toast('آب‌دادن خاکستر 🪙 ۶۰ و ۲ پوست خاکستر می‌خواهد.');
S.coins-=60;S.skin-=2;const _rg=Math.min(10,Math.max(0,500-w.temper));w.temper=Math.min(500,w.temper+_rg);hud();save();wearSync();beep(990);
toast('🔥 سلاح در خاکستر آب داده شد؛ حمله +۳ برای '+fa(_rg)+' دور نبرد افزوده شد.');showWear()} /* v452 honest temper rounds */

function namedTemperRounds(v){return v>=150?40:v>=50?25:15}
function temperNamedGear(){const w=wearState();if(w.temper>=500)return toast('لبهٔ سلاح به سقف رسیده؛ غنیمت هدر نمی‌رود.');const cat=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(!cat)return toast('غنیمت نام‌داری برای آب‌دادن نداری.');
const rounds=namedTemperRounds(cat.value);
S.loot.named[cat.name]--;if(S.loot.named[cat.name]<=0)delete S.loot.named[cat.name];
const _rg=Math.min(rounds,Math.max(0,500-w.temper));w.temper=Math.min(500,w.temper+_rg);hud();save();wearSync();beep(990);
toast('🎁 سلاح با «'+cat.name+'» آب داده شد؛ حمله +۳ برای '+fa(_rg)+' دور نبرد افزوده شد.');showWear()} /* v356/v452 honest temper rounds */
window.__namedTemper356={cheapestOnly:true,roundsByValue:true};
