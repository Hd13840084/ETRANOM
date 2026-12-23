/* v220 ژرفای خاکستر: dungeons, ancient tower, hidden ruins.
   Distinct ETRANOM rule: every clear feeds «ژرفا» (depth); depth unlocks
   hidden choices and raises dungeon rewards, it is not a generic dungeon list. */
const DUNGEONS=[['ریشه‌های سوخته','🕳️'],['معبد صدای گمشده','🌫️'],['قلعه آهن سرد','🏔️'],
['کشتی چشم طوفان','🌊'],['کوره آینه سوخته','🏜️'],['قلب تاریکی نورانی','🍄'],['قلب ساعت شهر','🕰️'],
['قلب مذاب زمین','🌋'],['قلب یخ ابدی','❄️'],['قلب شکاف آسمان','👑']];
const HIDDEN_RUINS=[['کتیبه سه شعله','شعله درست را به ترتیب بیدار کن.'],
['چاه پژواک','نام شهر را در چاه بگو.'],['آینه ریشه','تصویرت را پیش از سایه‌ات ببین.'],
['دروازه بی‌کلید','با دست خالی در بزن.'],['ستون ساعت خاموش','ثانیه‌ای که نیست را بشمار.']];
function deepState(){if(!S.deep||typeof S.deep!=='object')S.deep={};
const d=S.deep;d.clears=d.clears||{};d.best=d.best||{};d.hidden=d.hidden||{};
d.depth=+d.depth||0;d.keys=+d.keys||0;d.towerFloor=+d.towerFloor||0;
d.towerBest=+d.towerBest||0;return d}
function deepSync(){const d=deepState();
if(window.supabase&&window.currentUser)return supabase.from('etranom_deep_progress_v220')
.upsert({user_id:currentUser.id,depth:d.depth,keys:d.keys,tower_best:d.towerBest,
clears:d.clears,hidden:d.hidden,updated_at:new Date().toISOString()})
.then(()=>{},()=>{})}
function showDeep(){const d=deepState();let h='<h2>🕳️ ژرفای خاکستر</h2><div class="sub">'+
'ژرفای تو: <b>'+fa(d.depth)+'</b> — کلید برج باستانی: 🗝️ '+fa(d.keys)+
' — بهترین طبقه برج: '+fa(d.towerBest)+' از ۲۰<br>'+
'قانون خاص اترانوم: هر پاک‌سازی سیاه‌چال و هر راز پنهان «ژرفا» می‌دهد؛ ژرفای بیشتر پاداش سیاه‌چال و انتخاب‌های پنهان را باز می‌کند.</div>';
if(d.run)h+='<div class="item">⚔️ در سیاه‌چال <b>'+DUNGEONS[d.run.r-1][0]+
'</b> هستی؛ موج '+fa(d.run.wave)+' از ۶'+
'<div class="row"><button class="btn gold" onclick="deepWave()">⚔️ موج بعدی</button>'+
'<button class="btn" onclick="deepAbandon()">رها کردن</button></div></div>';
h+='<h3>🕳️ سیاه‌چال منطقه‌ها (۶ موج، موج آخر باس)</h3>';
DUNGEONS.forEach((g,i)=>{const r=i+1,req=r*10-9,locked=S.lv<req;
h+=IT+g[1]+' <b>'+g[0]+'</b> — منطقه '+fa(r)+' '+REGIONS[r-1].name+' — سطح '+fa(req)+'+'+
' — پاک‌سازی: '+fa(d.clears[r]||0)+' — بهترین موج: '+fa(d.best[r]||0)+'/۶'+
(locked?'<br>🔒 سطح '+fa(req)+' لازم است.':
'<div class="row"><button class="btn gold" onclick="deepStart('+r+')">ورود به سیاه‌چال</button></div>')+'</div>'});
h+='<h3>🗼 برج باستانی (۲۰ طبقه)</h3>'+IT+'طبقه فعلی: '+fa(d.towerFloor)+
' — کلید: 🗝️ '+fa(d.keys)+' (از باس‌ها با شانس ۱۲٪ می‌افتد)'+
'<div class="row"><button class="btn gold" onclick="deepTower()">🗼 '+
(d.towerFloor?'ادامه طبقه '+fa(d.towerFloor+1):'ورود با یک کلید')+'</button></div></div>';
const day=Math.floor(Date.now()/864e5),hi=day%HIDDEN_RUINS.length,hid='d'+day;
h+='<h3>🗿 راز پنهان امروز</h3>'+IT+'<b>'+HIDDEN_RUINS[hi][0]+'</b><br>'+
HIDDEN_RUINS[hi][1]+(d.hidden[hid]?'<br>✅ امروز حل شده است.':
'<div class="row"><button class="btn" onclick="deepHidden(0)">شعله و خاکستر</button>'+
'<button class="btn" onclick="deepHidden(1)">ریشه و پژواک</button>'+
'<button class="btn" onclick="deepHidden(2)">سکوت و سایه</button></div>')+'</div>';
openPanel(h+closeBtn)}
function deepStart(r){const d=deepState();if(S.lv<r*10-9)return toast('سطحت برای این سیاه‌چال کم است.');
d.run={r,wave:1};save();deepWave()}
function deepWave(){const d=deepState();if(!d.run)return showDeep();
const r=d.run.r,w=d.run.wave,reg=REGIONS[r-1];
const def=livingMonsterDef(r,Math.min(5,w),w===6?9:w===5?8:(w-1)%4);
startBattle({mob:def?def.name:(w===6?'نگهبان '+DUNGEONS[r-1][0]:reg.mob+' ژرفا'),
mobIcon:w===6?DUNGEONS[r-1][1]:reg.mobIcon,region:r,zi:Math.min(5,w),
mi:w===6?5:w===5?4:(w-1)%4,def,lv:Math.min(100,r*10-10+w*2),
name:DUNGEONS[r-1][0]+' — موج '+fa(w),deepRun:true})}
function deepAbandon(){const d=deepState();d.run=null;save();toast('سیاه‌چال را رها کردی؛ ژرفایت سر جایش است.');showDeep()}
function deepTower(){const d=deepState();
if(!d.towerFloor){if(d.keys<1)return toast('🗝️ کلید برج باستانی نداری؛ از باس‌ها می‌افتد.');
d.keys--}
d.towerFloor=Math.min(20,d.towerFloor+1);save();
const tdef=livingMonsterDef(Math.min(10,Math.ceil(d.towerFloor/2)),5,d.towerFloor%5===0?9:8);
startBattle({mob:tdef?tdef.name:'نگهبان طبقه '+fa(d.towerFloor)+' برج باستانی',mobIcon:'🗼',
region:Math.min(10,Math.ceil(d.towerFloor/2)),zi:5,
mi:d.towerFloor%5===0?5:4,def:tdef,lv:Math.min(100,5+d.towerFloor*4),
name:'برج باستانی — طبقه '+fa(d.towerFloor),deepTower:true})}
function deepHidden(choice){const d=deepState(),day=Math.floor(Date.now()/864e5),
hid='d'+day,answer=(day+HIDDEN_RUINS.length)%3;
if(d.hidden[hid])return toast('راز امروز حل شده است.');
if(choice!==answer)return toast('🗿 راز پاسخ نداد؛ نشانه‌ها را دوباره بخوان و فردا یا همین امروز دوباره بکوش.');
d.hidden[hid]=1;d.depth+=2;const coins=100+d.depth*10;S.coins+=coins;
gainXp(60);hud();save();deepSync();
toast('🗿 راز پنهان حل شد؛ ژرفا +۲ و 🪙 '+fa(coins));showDeep()}
const _deepPrevHooks=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_deepPrevHooks)_deepPrevHooks(mob,ee);
const d=deepState();
if(ee&&(ee.rank==='boss')&&Math.random()<.12){d.keys++;
setTimeout(()=>toast('🗝️ کلید برج باستانی افتاد!'),1100)}
if(mob&&mob.deepRun&&d.run){const r=d.run.r,w=d.run.wave;
d.best[r]=Math.max(d.best[r]||0,w);
if(w>=6){d.clears[r]=(d.clears[r]||0)+1;d.depth+=3;d.run=null;
const coins=Math.round((300+r*150)*(1+d.depth*.01));
S.coins+=coins;if(!S.loot)S.loot={};
S.loot['r'+r]=(S.loot['r'+r]||0)+3;
setTimeout(()=>toast('🕳️ سیاه‌چال '+DUNGEONS[r-1][0]+' پاک شد؛ ژرفا +۳، 🪙 '+fa(coins)+' و '+REGION_LOOT[r-1][1]+' '+REGION_LOOT[r-1][0]+' از '+REGIONS[r-1].name+' +۳'),1200)}
else{d.run.wave=w+1;
setTimeout(()=>toast('⚔️ موج '+fa(w)+' تمام شد؛ از ژرفای خاکستر موج بعدی را بزن.'),1200)}
hud();save();deepSync()}
if(mob&&mob.deepTower){d.towerBest=Math.max(d.towerBest,d.towerFloor);
if(d.towerFloor>=20){d.depth+=5;d.towerFloor=0;S.coins+=5000;
setTimeout(()=>toast('🗼 برج باستانی فتح شد؛ ژرفا +۵ و 🪙 ۵٬۰۰۰'),1200)}
else setTimeout(()=>toast('🗼 طبقه '+fa(d.towerFloor)+' فتح شد؛ ادامه از ژرفای خاکستر.'),1200);
hud();save();deepSync()}};
