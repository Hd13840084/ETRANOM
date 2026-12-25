/* v219 برج تغییر شغل + باس آینه‌ای + سلاح روح‌دار + نفرین/میراث + سنگ مهارت.
   Eron's own systems: 10-floor tower, choose item per floor, system suggests
   2-3 jobs from collected stats, 20-level lock; mirror boss = you +10%;
   soul weapon upgrades every 500 souls; cursed gear 50 battles then breaks
   destroying 10% of a random bonus; skill stones from bosses, fusion. */
const TOWER_ITEMS=[['⚔️','نیزار‌زار','str'],['🌀','لاک‌پشت‌پادشاه','agi'],['🔮','کویر‌تاب','int'],['✨','سرو‌جوشان','spi'],['❤️','یوز‌پرور','vit'],['🎯','سایه‌شکن','acc'],['💨','ساعت‌پیشوا','spd'],['🍀','ستاره‌زائر','luk']];
function towerState(){if(!S.tower||typeof S.tower!=='object')S.tower={floor:0,stats:{},lockUntil:0,choices:null};
const t=S.tower;t.floor=Math.max(0,Math.min(10,Math.floor(t.floor)||0));
t.lockUntil=Math.max(0,Math.min(100,Math.floor(t.lockUntil)||0)); /* v423 lock capped at level cap 100 */
if(!t.stats||typeof t.stats!=='object')t.stats={};
for(const k of Object.keys(t.stats))if(!TOWER_ITEMS.some(c=>c[2]===k)||!isFinite(t.stats[k]))delete t.stats[k];
else t.stats[k]=Math.max(0,Math.min(200,Math.floor(t.stats[k])));
if(t.choices&&(!Array.isArray(t.choices)||!t.choices.length))t.choices=null;return t}
window.__jobStateCaps375={souls:1000000,stones:10000,cursedLeft:50,towerFloor:10,lockUntil:100};
function showTower(){const t=towerState();
let h='<h2>🗼 برج تغییر شغل</h2><div class="sub">از صفر، ۱۰ طبقه. بعد از هر باس طبقه یک آیتم با آمار روشن انتخاب می‌کنی؛ بالای برج سیستم از آمار جمع‌شده‌ات ۲ تا ۳ شغل پیشنهاد می‌دهد. انتخاب نکردن هم آزاد است. بعدش تا ۲۰ سطح قفل است.</div>';
if(t.choices){h+='<div class="item"><b>آیتم طبقه '+fa(t.floor)+' را انتخاب کن:</b></div>';
t.choices.forEach((c,i)=>{h+=IT+c[0]+' '+c[1]+' — +'+fa(c[3])+' '+STAT_DEFS[c[2]][1]+
'<div class="row"><button class="btn gold" onclick="towerPick('+i+')">انتخاب</button></div></div>'})}
else if(t.floor>=10){const sug=towerSuggest();
h+='<div class="item"><b>پیشنهاد برج برای شغل تازه:</b></div>';
sug.forEach(cls=>{h+=IT+CLASS_STATS[cls].icon+' <b>'+CLASS_STATS[cls].name+'</b> — '+(CLASS_INFO[cls]?CLASS_INFO[cls].desc:'') /* v1248 no undefined in tower */+
'<div class="row"><button class="btn gold" onclick="towerChangeJob(\''+cls+'\')">شدن '+CLASS_STATS[cls].name+'</button></div></div>'});
h+='<div class="row"><button class="btn" onclick="towerChangeJob(null)">همین شغل می‌مانم</button></div>'}
else if(S.lv<t.lockUntil)h+='<div class="sub">🔒 برج تا سطح '+fa(t.lockUntil)+' قفل است.</div>';
else if(S.lv<10)h+='<div class="sub">🔒 از سطح ۱۰ باز می‌شود.</div>';
else{const gd=towerGuardian(t.floor);h+='<div class="item">🗼 نگهبان طبقه '+fa(t.floor+1)+': <b>'+(gd?gd.name:'نگهبان برج')+'</b>'+(gd?' از '+REGIONS[gd.region-1].name:'')+'</div><div class="row"><button class="btn gold" onclick="towerFight()">⚔️ نبرد طبقه '+fa(t.floor+1)+' از ۱۰</button></div>'}
h+='<div class="item">🪞 <b>باس آینه‌ای ارتقا</b> — پژواک آینه‌ای '+escHtml(profileName)+'، '+heroStats().className+' خودت با +۱۰٪ آمار؛ پیروزی حمله و دفاع +۳ می‌دهد.'+
'<div class="row"><button class="btn" onclick="mirrorFight()">🪞 روبه‌روی آینه بایست</button></div></div>';
const souls=S.souls||0;
h+=IT+'💎 <b>سلاح روح‌دار</b> — روح زندانی: '+fa(souls)+' — سطح سلاح: '+fa(Math.floor(souls/500))+' (هر ۵۰۰ روح +۱۲ حمله)</div>';
h+=IT+'☠️ <b>تجهیزات نفرین‌شده</b> — '+(S.cursed?'فعال، '+fa(S.cursed.left)+' نبرد مانده؛ شکستنش ۱۰٪ یک آمار را برای همیشه می‌سوزاند':'نداری؛ از باس‌ها با شانس کم می‌افتد')+'</div>';
h+=IT+'👑 <b>میراث پنهان</b> — '+(S.heritage?'داری؛ حمله +۲۵':'نداری؛ از باس اصلی منطقه با شانس بسیار کم')+'</div>';
h+=IT+'🪨 <b>سنگ مهارت</b> — داری: '+fa(S.skillStones||0)+' — مهارت باسی: '+fa(S.bossSkills||0)+
'<div class="row"><button class="btn" onclick="breakStone()">🪨 شکستن سنگ مهارت</button>'+
'<button class="btn" onclick="fuseSkills()">✨ ترکیب دو مهارت باسی</button></div></div>';
openPanel(h+closeBtn)}
function towerGuardian(floor){const r=Math.min(10,floor+1);return typeof livingMonsterDef==='function'?livingMonsterDef(r,5,floor%2?9:8):null}
function towerFight(){const t=towerState();if(t.choices)return toast('اول آیتم طبقه را انتخاب کن.');if(t.floor>=10)return toast('برج تمام شده؛ شغلت را انتخاب کن.');if(S.lv<t.lockUntil)return toast('برج تا سطح '+fa(t.lockUntil)+' قفل است.');if(S.lv<10)return toast('برج از سطح ۱۰ باز می‌شود.');const def=towerGuardian(t.floor); /* v398 tower fight guards */
startBattle({mob:def?def.name:'نگهبان طبقه '+fa(t.floor+1),mobIcon:'🗼',region:def?def.region:1,zi:5,mi:def&&def.slot===9?5:4,
def,lv:Math.max(10,S.lv),name:'برج تغییر شغل — طبقه '+fa(t.floor+1),tower:true})}
function towerWin(){const t=towerState();if(t.choices||t.floor>=10)return;t.floor=Math.min(10,t.floor+1); /* v398 win advances once, capped */
const pool=[...TOWER_ITEMS].sort(()=>Math.random()-.5).slice(0,4);
t.choices=pool.map(c=>[c[0],c[1],c[2],3+Math.floor(Math.random()*5)+t.floor]);
save();const uid518=typeof accountId502==='function'?accountId502():null;
setTimeout(()=>{if(uid518&&!(typeof accountCurrent502==='function'&&accountCurrent502(uid518)))return;
if(typeof battle!=='undefined'&&battle)return;if(panelOpen)return;showTower()},600)} /* v518 tower state advances immediately; delayed panel never hijacks battle/panel/account */
function towerPick(i){const t=towerState(),c=Array.isArray(t.choices)?t.choices[i]:null;if(!c||!TOWER_ITEMS.some(v=>v[2]===c[2])||!isFinite(c[3]))return toast('آیتم طبقه آماده انتخاب نیست.'); /* v436 tower pick guard */
t.stats[c[2]]=Math.min(200,(t.stats[c[2]]||0)+c[3]);t.choices=null;save();
toast(c[0]+' '+c[1]+' گرفته شد؛ +'+fa(c[3])+' '+STAT_DEFS[c[2]][1]+' در آمار جمع‌شدهٔ پیشنهاد شغل'); /* v422 tower item stats feed job suggestion */showTower()}
function towerSuggest(){const t=towerState(),top=Object.entries(t.stats).sort((a,b)=>b[1]-a[1]).map(e=>e[0]);
const map={str:['warrior','paladin'],agi:['assassin','ranger'],int:['wizard','summoner'],
spi:['priest','shaman'],vit:['warrior','monk'],acc:['gunner','ranger'],spd:['assassin','monk'],luk:['gunner','assassin']};
const out=[];for(const k of top)for(const c of(map[k]||[]))if(!out.includes(c)&&c!==S.cls)out.push(c);
return out.slice(0,3).length?out.slice(0,3):['warrior','wizard','ranger'].filter(c=>c!==S.cls).slice(0,2)} /* v445 fallback never suggests current class */
function towerChangeJob(cls){const t=towerState();if(t.choices||t.floor<10)return toast('اول هر ۱۰ طبقه برج را تمام کن.');if(cls&&cls===S.cls)cls=null; /* v445 same class = stay, spec never wiped */ if(cls&&!towerSuggest().includes(cls))return toast('این شغل پیشنهاد برج نیست.'); /* v398 job change only at top, suggested classes only */
if(cls){S.cls=cls;S.spec=''; /* v1248 spec reset is empty string like save */refreshHeroStats();S.hp=maxHp();S.mp=maxMp();
toast('🗼 شغلت عوض شد؛ حالا '+CLASS_STATS[cls].name+' هستی!')}
else toast('🗼 همین شغل ماندی.');
t.floor=0;t.stats={};t.choices=null;t.lockUntil=Math.min(100,S.lv+20); /* v423 20-level lock, never past cap */hud();save();showTower()}
function mirrorFight(){const he=heroStats();startBattle({mob:'پژواک آینه‌ای '+profileName+' — '+he.className,mobIcon:'🪞',
classSprite:he.cls,lv:S.lv,name:'آینهٔ ارتقا',mirror:true})}
function battleVictoryHooks(mob,ee){const uid518=typeof accountId502==='function'?accountId502():null;const later518=(msg,ms)=>setTimeout(()=>{if(!uid518||(typeof accountCurrent502==='function'&&accountCurrent502(uid518)))toast(msg)},ms);let _cursedJustDropped=false; /* v519 delayed reward toast owner-bound */const _soulBefore=Math.min(1000000,S.souls||0);S.souls=Math.min(1000000,_soulBefore+1);
if(S.souls>_soulBefore&&S.souls%500===0){const _sg=Math.min(12,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+12);toast(_sg?'💎 سلاح روح‌دار ارتقا یافت؛ حمله +'+fa(_sg):'💎 سلاح روح‌دار ارتقا یافت؛ حمله‌ات از پیش به سقف رسیده است.')} /* v444 honest soul cap feedback */ /* v434 soul upgrade only on crossing, not every win at cap */
if(mob&&mob.tower)towerWin(); /* v518 no delayed tower state mutation */
if(mob&&mob.mirror){const _ag=Math.min(3,Math.max(0,5000-(S.atkBonus||0))),_dg=Math.min(3,Math.max(0,5000-(S.defBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_ag);S.defBonus=Math.min(5000,(S.defBonus||0)+_dg);refreshHeroStats();
later518((!_ag&&!_dg)?'🪞 آینه شکست؛ حمله و دفاعت از پیش به سقف رسیده‌اند.':'🪞 آینه شکست؛ ارتقا گرفتی: حمله +'+fa(_ag)+' و دفاع +'+fa(_dg),600)} /* v437/v548 mirror actual atk/def near caps */
if(ee&&(ee.rank==='boss'||ee.rank==='miniboss')){
if(Math.random()<.12){const stonesBefore=S.skillStones||0;S.skillStones=Math.min(10000,stonesBefore+1);if(S.skillStones>stonesBefore)later518('🪨 سنگ مهارت باس افتاد!',700)} /* v548 stone toast only when it fits */
if(ee.rank==='boss'&&!S.cursed&&Math.random()<.08){_cursedJustDropped=true;const _cb=Math.min(60,Math.max(0,5000-(S.atkBonus||0)));S.cursed={left:50,bonus:_cb};S.atkBonus=Math.min(5000,(S.atkBonus||0)+60); /* v425 remember actual cursed bonus at cap */
later518('☠️ تجهیزات نفرین‌شده گرفتی؛ حمله +'+fa(_cb)+' برای ۵۰ نبرد، بعد می‌شکند!',800)} /* v444 honest cursed cap feedback */
if(ee.rank==='boss'&&!S.heritage&&Math.random()<.03){S.heritage=true;const _hg=Math.min(25,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+25);
later518(_hg?'👑 میراث پنهان گرفتی؛ حمله +'+fa(_hg)+' برای همیشه!':'👑 میراث پنهان گرفتی؛ حمله‌ات از پیش به سقف رسیده است.',900)}} /* v444 honest heritage cap feedback */
if(S.cursed&&!_cursedJustDropped){S.cursed.left--; /* v435 cursed gear lasts full 50 battles after drop */
if(S.cursed.left<=0){const _cb=Math.max(0,Math.min(60,Math.floor(S.cursed.bonus)||0));S.cursed=null;S.atkBonus=Math.max(0,(S.atkBonus||0)-_cb); /* v425 remove only actual bonus */
if(Math.random()<.5)S.atkBonus=Math.floor((S.atkBonus||0)*.9);else S.defBonus=Math.floor((S.defBonus||0)*.9);
refreshHeroStats();later518('💥 تجهیزات نفرین‌شده شکست و ۱۰٪ یک آمارت برای همیشه سوخت!',1000)}}}
function breakStone(){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ سنگ مهارت هدر نمی‌رود.'); /* v424 stone cap guard */ if((S.skillStones||0)<1)return toast('سنگ مهارت نداری؛ از باس‌ها می‌افتد.');
S.skillStones--;S.bossSkills=Math.min(10000,(S.bossSkills||0)+1);const _ag=Math.min(4,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_ag);refreshHeroStats();
hud();save();toast('🪨 سنگ شکست؛ مهارت باسی تازه و حمله +'+fa(_ag));showTower()} /* v549 break-stone atk actual near cap */
function fuseSkills(){if((S.atkBonus||0)>=5000)return toast('حمله‌ات به سقف رسیده؛ مهارت باسی هدر نمی‌رود.'); /* v424 fuse cap guard */ if((S.bossSkills||0)<2)return toast('دو مهارت باسی لازم است.');
S.bossSkills-=2;S.fusedSkills=Math.min(10000,(S.fusedSkills||0)+1);const _ag=Math.min(10,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_ag);refreshHeroStats();
hud();save();toast('✨ ترکیب مهارت انجام شد؛ مهارت قوی‌تر و حمله +'+fa(_ag)+'، امتیاز هر دو مهارت پایه صفر شد.');showTower()} /* v549 fuse atk actual near cap */
