/* v220 ژرفای خاکستر: dungeons, ancient tower, hidden ruins.
   Distinct ETRANOM rule: every clear feeds «ژرفا» (depth); depth unlocks
   hidden choices and raises dungeon rewards, it is not a generic dungeon list. */
const DUNGEONS=[['ریشه‌های سوخته','🕳️'],['معبد صدای گمشده','🌫️'],['قلعه آهن سرد','🏔️'],
['کشتی چشم طوفان','🌊'],['کوره آینه سوخته','🏜️'],['قلب تاریکی نورانی','🍄'],['قلب ساعت شهر','🕰️'],
['قلب مذاب زمین','🌋'],['قلب یخ ابدی','❄️'],['قلب شکاف آسمان','👑']];
const HIDDEN_RUINS=[['کتیبه سه شعله','شعله درست را به ترتیب بیدار کن.'],
['چاه پژواک','نام شهر را در چاه بگو.'],['آینه ریشه','تصویرت را پیش از سایه‌ات ببین.'],
['دروازه بی‌کلید','با دست خالی در بزن.'],['ستون ساعت خاموش','ثانیه‌ای که نیست را بشمار.']];
const DEEP_CAPS373={depth:1000000,keys:10000,clears:100000,hiddenDays:370};
function deepInt373(v,max){v=Math.floor(+v);return Number.isFinite(v)?Math.max(0,Math.min(max,v)):0}
function deepState(){if(!S.deep||typeof S.deep!=='object'||Array.isArray(S.deep))S.deep={};
const d=S.deep,clears={},best={},hidden={},today=typeof tehranDay==='function'?tehranDay():0;
if(d.clears&&typeof d.clears==='object'&&!Array.isArray(d.clears))
for(let r=1;r<=10;r++){const n=deepInt373(d.clears[r],DEEP_CAPS373.clears);if(n)clears[r]=n}
if(d.best&&typeof d.best==='object'&&!Array.isArray(d.best))
for(let r=1;r<=10;r++){const n=deepInt373(d.best[r],6);if(n)best[r]=n}
if(d.hidden&&typeof d.hidden==='object'&&!Array.isArray(d.hidden))
for(const[k,v]of Object.entries(d.hidden)){const m=/^d(\d{1,10})$/.exec(k);
if(m&&v){const day=+m[1];if(!today||(day<=today&&day>today-DEEP_CAPS373.hiddenDays))hidden[k]=1}}
d.clears=clears;d.best=best;d.hidden=hidden;
d.depth=deepInt373(d.depth,DEEP_CAPS373.depth);
d.keys=deepInt373(d.keys,DEEP_CAPS373.keys);
d.towerFloor=deepInt373(d.towerFloor,20);
d.towerBest=deepInt373(d.towerBest,20);
if(d.run&&(!Number.isInteger(d.run.r)||d.run.r<1||d.run.r>10||
!Number.isInteger(d.run.wave)||d.run.wave<1||d.run.wave>6))d.run=null;
return d} /* v373 bounded deep state: no billion depth/keys/clears, hidden pruned */
function deepSync(){const d=deepState();
if(supabase&&currentUser)return supabase.rpc('etranom_deep_sync_v373',
{p_depth:d.depth,p_keys:d.keys,p_tower_best:d.towerBest,
p_clears:d.clears,p_hidden:d.hidden}).then(()=>{},()=>{})}
window.__deepMirrorCaps373={...DEEP_CAPS373,rpc:'etranom_deep_sync_v373',directUpsert:false};
window.__ancientTower392={floorToFight:true,victoryOnlyAdvance:true,activeRunGuard:true};
function showDeep(){const d=deepState();let h='<h2>🕳️ ژرفای خاکستر</h2><div class="sub">'+
'ژرفای تو: <b>'+fa(d.depth)+'</b> — کلید برج باستانی: 🗝️ '+fa(d.keys)+
' — بهترین طبقه برج: '+fa(d.towerBest)+' از ۲۰<br>'+
'قانون خاص اترانوم: هر پاک‌سازی سیاه‌چال و هر راز پنهان «ژرفا» می‌دهد؛ ژرفای بیشتر پاداش سیاه‌چال و انتخاب‌های پنهان را باز می‌کند.</div>';
if(d.run)h+='<div class="item">⚔️ در سیاه‌چال <b>'+DUNGEONS[d.run.r-1][0]+
'</b> هستی؛ موج '+fa(d.run.wave)+' از ۶'+
'<div class="row"><button class="btn gold" onclick="deepWave()">⚔️ موج بعدی</button>'+
'<button class="btn" onclick="deepAbandon()">رها کردن</button></div></div>';
h+='<h3>🕳️ سیاه‌چال این منطقه (۶ موج، موج آخر باس)</h3>';
const info1248=typeof sceneInfo==='function'?sceneInfo():null;
const here1248=info1248&&info1248.kind==='hub'?info1248.r:Math.max(1,Math.min(10,Math.ceil(S.lv/10)));
DUNGEONS.forEach((g,i)=>{const r=i+1,req=r*10-9,locked=S.lv<req;
if(r!==here1248&&!(d.run&&d.run.r===r))return; /* v1248 deep gate: this region only */
h+=IT+g[1]+' <b>'+g[0]+'</b> — منطقه '+fa(r)+' '+REGIONS[r-1].name+' — سطح '+fa(req)+'+'+
' — پاک‌سازی: '+fa(d.clears[r]||0)+' — بهترین موج: '+fa(d.best[r]||0)+'/۶'+
(locked?'<br>🔒 سطح '+fa(req)+' لازم است.':
'<div class="row"><button class="btn gold" onclick="deepStart('+r+')">ورود به سیاه‌چال</button></div>')+'</div>'});
const day=tehranDay(),hi=day%HIDDEN_RUINS.length,hid='d'+day;
h+='<h3>🗿 راز پنهان امروز</h3>'+IT+'<b>'+HIDDEN_RUINS[hi][0]+'</b><br>'+
HIDDEN_RUINS[hi][1]+(d.hidden[hid]?'<br>✅ امروز حل شده است.':
'<div class="row"><button class="btn" onclick="deepHidden(0)">شعله و خاکستر</button>'+
'<button class="btn" onclick="deepHidden(1)">ریشه و پژواک</button>'+
'<button class="btn" onclick="deepHidden(2)">سکوت و سایه</button></div>')+'</div>';
openPanel(h+closeBtn)}
function deepStart(r){if(!Number.isInteger(r)||r<1||r>10)return toast('این سیاه‌چال وجود ندارد.');if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی.'); /* v443 no run/key spent into active battle */ const d=deepState(); /* v400 dungeon id guard */if(d.run)return toast('⚔️ اول سیاه‌چال فعلی را تمام یا رها کن؛ پیشرفت موج '+fa(d.run.wave)+' گم نمی‌شود.');if(S.lv<r*10-9)return toast('سطحت برای این سیاه‌چال کم است.'); /* v392 active run never silently overwritten */
d.run={r,wave:1};save();deepWave()}
function deepWave(){const d=deepState();if(!d.run)return showDeep();
const r=d.run.r,w=d.run.wave,reg=REGIONS[r-1];
const def=livingMonsterDef(r,Math.min(5,w),w===6?9:w===5?8:(w-1)%4);
startBattle({mob:def?def.name:(w===6?'نگهبان '+DUNGEONS[r-1][0]:reg.mob+' ژرفا'),
mobIcon:w===6?DUNGEONS[r-1][1]:reg.mobIcon,region:r,zi:Math.min(5,w),
mi:w===6?5:w===5?4:(w-1)%4,def,lv:Math.min(100,r*10-10+w*2),
name:DUNGEONS[r-1][0]+' — موج '+fa(w),deepRun:true})}
function deepAbandon(){const d=deepState();if(!d.run)return toast('سیاه‌چال فعالی نداری.'); /* v443 abandon feedback */ d.run=null;save();toast('سیاه‌چال را رها کردی؛ ژرفایت سر جایش است.');showDeep()}
function deepTower(){if(typeof sourceTower830==='function')return sourceTower830(); /* v850 one ancient tower, source rules only */ if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی؛ کلید برج هدر نمی‌رود.');const d=deepState(); /* v392 towerFloor is the floor to fight; only victory advances it, fleeing retries the same floor */
if(!d.towerFloor){if(d.keys<1)return toast('🗝️ کلید برج باستانی نداری؛ از باس‌ها می‌افتد.');
d.keys--;d.towerFloor=1}
save();
const tdef=livingMonsterDef(Math.min(10,Math.ceil(d.towerFloor/2)),5,d.towerFloor%5===0?9:8);
startBattle({mob:tdef?tdef.name:'نگهبان طبقه '+fa(d.towerFloor)+' برج باستانی',mobIcon:'🗼',
region:Math.min(10,Math.ceil(d.towerFloor/2)),zi:5,
mi:d.towerFloor%5===0?5:4,def:tdef,lv:Math.min(100,5+d.towerFloor*4),
name:'برج باستانی — طبقه '+fa(d.towerFloor),deepTower:true})}
function deepHidden(choice){const d=deepState(),day=tehranDay(),
hid='d'+day,answer=(day+HIDDEN_RUINS.length)%3;
if(![0,1,2].includes(choice))return toast('یکی از سه نشانه را انتخاب کن.');if(d.hidden[hid])return toast('راز امروز حل شده است.');if(choice===answer&&S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999&&d.depth>=DEEP_CAPS373.depth)return toast('تجربه و سکه و ژرفایت کامل‌اند؛ راز امروز هدر نمی‌رود.'); /* v442/v546 hidden reward waste guard uses xp cap */
if(choice!==answer)return toast('🗿 راز پاسخ نداد؛ نشانه‌ها را دوباره بخوان و فردا یا همین امروز دوباره بکوش.');
d.hidden[hid]=1;const depthGot=Math.min(2,Math.max(0,DEEP_CAPS373.depth-d.depth));d.depth=Math.min(DEEP_CAPS373.depth,d.depth+2);const coins=coinGot(100+Math.min(d.depth,500)*10); /* v400/v469 honest hidden reward */S.coins=Math.min(999999999,(S.coins||0)+coins);
const xpGot=gainXp(60);hud();save();deepSync();
toast('🗿 راز پنهان حل شد؛ ژرفا +'+fa(depthGot)+' و 🪙 '+fa(coins)+' و ⭐ '+fa(xpGot));showDeep()}
const _deepPrevHooks=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){const uid518=typeof accountId502==='function'?accountId502():null;const later518=(msg,ms)=>setTimeout(()=>{if(!uid518||(typeof accountCurrent502==='function'&&accountCurrent502(uid518)))toast(msg)},ms);if(_deepPrevHooks)_deepPrevHooks(mob,ee); /* v519 delayed deep toast owner-bound */
const d=deepState();
if(mob&&mob.region===1&&!mob.sourceTower&&ee&&(ee.rank==='boss')&&Math.random()<.12) /* v850 key only region-1 boss, never tower itself */{const keysBefore=d.keys;d.keys=Math.min(DEEP_CAPS373.keys,d.keys+1);
if(d.keys>keysBefore)later518('🗝️ کلید برج باستانی افتاد!',1100)} /* v546 key toast only when a key actually fits */
if(mob&&mob.deepRun&&d.run){const r=d.run.r,w=d.run.wave;
d.best[r]=Math.max(d.best[r]||0,w);
if(w>=6){d.clears[r]=Math.min(DEEP_CAPS373.clears,(d.clears[r]||0)+1);const depthGot=Math.min(3,Math.max(0,DEEP_CAPS373.depth-d.depth));d.depth=Math.min(DEEP_CAPS373.depth,d.depth+3);d.run=null;
const coins=coinGot(Math.round((300+r*150)*(1+Math.min(d.depth,500)*.01))); /* v400/v469 honest clear reward */
S.coins=Math.min(999999999,(S.coins||0)+coins);if(!S.loot)S.loot={};
const matGot=Math.min(3,Math.max(0,999999-(S.loot['r'+r]||0)));S.loot['r'+r]=Math.min(999999,(S.loot['r'+r]||0)+matGot);
later518('🕳️ سیاه‌چال '+DUNGEONS[r-1][0]+' پاک شد؛ ژرفا +'+fa(depthGot)+'، 🪙 '+fa(coins)+' و '+REGION_LOOT[r-1][1]+' '+REGION_LOOT[r-1][0]+' از '+REGIONS[r-1].name+' +'+fa(matGot),1200)}
else{d.run.wave=w+1;
later518('⚔️ موج '+fa(w)+' تمام شد؛ از ژرفای خاکستر موج بعدی را بزن.',1200)}
hud();save();deepSync()}
if(mob&&mob.deepTower){const cleared=d.towerFloor;d.towerBest=Math.max(d.towerBest,cleared);
if(cleared>=20){const depthGot=Math.min(5,Math.max(0,DEEP_CAPS373.depth-d.depth));d.depth=Math.min(DEEP_CAPS373.depth,d.depth+5);d.towerFloor=0;const coins=coinGot(5000);S.coins=Math.min(999999999,(S.coins||0)+coins); /* v469 honest tower reward */
later518('🗼 برج باستانی فتح شد؛ ژرفا +'+fa(depthGot)+' و 🪙 '+fa(coins),1200)}
else{d.towerFloor=cleared+1;later518('🗼 طبقه '+fa(cleared)+' فتح شد؛ ادامه از ژرفای خاکستر.',1200)}
hud();save();deepSync()}};
