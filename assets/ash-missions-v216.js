/* v216 دفتر خاکستر: varied daily/weekly missions, seeded rotation so no two
   days repeat the same set; ash-seal streak grows rewards. Not guild-board
   repetition: objectives span battle, services, fountain, market life. */
const MISSION_POOL=[
['battle','پیروزی در نبرد',3,'⚔️'],['fountain','نوشیدن از فواره کریستال',2,'⛲'],
['smith','تیزکردن سلاح پیش برام',1,'🔨'],['potion','گرفتن معجون',2,'🧪'],
['heal','درمان در درمانگاه نارا',1,'💚'],['bless','برکت معبد آتش سنا',1,'🔥'],
['ench','افسون سلاح پیش آمون',1,'🔮'],['sell','فروش پوست خاکستر',2,'💰'],
['mount','کرایه اسب از اصطبل میرا',1,'🐴'],['rest','استراحت در مسافرخانه الا',1,'🛏️'],
['hunt','تمرین شکار در آبادی',2,'🏹'],['bread','نان گرم تالا',2,'🍞'],
['named','گرفتن غنیمت نام‌دار هیولا',1,'🎁'],['trophy','نصب غنیمت در تالار خانه خاکستر',1,'🏆']]; /* v361 named loot missions */
function missionSeed(n){let h=2166136261;const s='etranom'+n;
for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function missionSet(period){let seed=missionSeed(period)||1;const idx=MISSION_POOL.map((_,i)=>i);
for(let i=idx.length-1;i>0;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;const j=seed%(i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}
return idx.slice(0,4).map(i=>MISSION_POOL[i])} /* v363 unsigned deterministic rotation, never undefined missions */
function missionDay(now){return tehranDay(now)} /* v364/v367 Asia/Tehran ledger resets at Tehran midnight */
function missionState(){const now=Date.now(),day=missionDay(now),utcDay=Math.floor(now/864e5),week=Math.floor(day/7),old=S.missions&&typeof S.missions==='object'?S.missions:null;
const legacyToday=old&&!old.tz&&old.day===utcDay&&day===utcDay+1; /* one-time UTC-day save migration between Tehran 00:00 and 03:30 */
if(legacyToday){old.day=day;old.week=week;old.tz=1}
if(!old||old.day!==day){const streak=old&&old.day===day-1?(old.streak||0):0,sameWeek=old&&old.week===week;
S.missions={day,week,tz:1,streak,prog:{},claimed:{},wprog:sameWeek&&old.wprog&&typeof old.wprog==='object'?old.wprog:{},wclaimed:sameWeek&&old.wclaimed&&typeof old.wclaimed==='object'?old.wclaimed:{}}} /* v362 weekly progress survives daily rollover */
else{S.missions.week=week;S.missions.tz=1;for(const k of['prog','claimed','wprog','wclaimed'])if(!S.missions[k]||typeof S.missions[k]!=='object')S.missions[k]={};if(!isFinite(S.missions.streak))S.missions.streak=0}
if(S.missions.prog&&S.missions.prog.arena){S.missions.prog.battle=Math.max(S.missions.prog.battle||0,S.missions.prog.arena);delete S.missions.prog.arena}if(S.missions.wprog&&S.missions.wprog.arena){S.missions.wprog.battle=Math.max(S.missions.wprog.battle||0,S.missions.wprog.arena);delete S.missions.wprog.arena}
/* v384 mission caps: forged save cannot pre-complete missions or inflate the
   seal streak; only real pool keys, progress capped at the objective */
{const prog={},wprog={},claimed={},wclaimed={};
for(const q of MISSION_POOL){const need=q[2];
if(isFinite(S.missions.prog[q[0]]))prog[q[0]]=Math.max(0,Math.min(need,Math.floor(S.missions.prog[q[0]])));
if(isFinite(S.missions.wprog[q[0]]))wprog[q[0]]=Math.max(0,Math.min(need*3,Math.floor(S.missions.wprog[q[0]])));
if(S.missions.claimed[q[0]])claimed[q[0]]=1;
if(S.missions.wclaimed[q[0]])wclaimed[q[0]]=1}
S.missions.prog=prog;S.missions.wprog=wprog;S.missions.claimed=claimed;S.missions.wclaimed=wclaimed;
S.missions.streak=Math.max(0,Math.min(3650,Math.floor(S.missions.streak)||0))}
return S.missions}
function missionEvent(key,amount){const m=missionState(),n=Math.max(1,Math.min(9,Math.floor(amount)||1));let changed=false;
for(const q of missionSet(m.day))if(q[0]===key&&(m.prog[key]||0)<q[2]){m.prog[key]=Math.min(q[2],(m.prog[key]||0)+n);changed=true;
if(m.prog[key]>=q[2])toast('📜 مأموریت روزانه «'+q[1]+'» کامل شد؛ از منو ← دفتر خاکستر جایزه بگیر.')}
for(const q of missionSet(m.week+9999))if(q[0]===key&&(m.wprog[key]||0)<q[2]*3){const before=m.wprog[key]||0;m.wprog[key]=Math.min(q[2]*3,before+n);changed=true;
if(before<q[2]*3&&m.wprog[key]>=q[2]*3)toast('📜 مأموریت هفتگی «'+q[1]+'» کامل شد؛ از منو ← دفتر خاکستر جایزه بگیر.')} /* v365 pack victory counts every pack member, capped at the objective */
if(changed)save()}
function showMissions(){const m=missionState();
let h='<h2>📜 دفتر خاکستر — مأموریت‌های متنوع</h2><div class="sub">هر روز چهار مأموریت متفاوت از دفتر خاکستر می‌آید و تکرار دیروز نیست؛ دفتر نیمه‌شب به وقت تهران تازه می‌شود. زنجیرهٔ مهر خاکستر: '+fa(m.streak)+' روز — جایزه با زنجیره بیشتر می‌شود.</div>';
h+='<div class="item"><b>روزانه</b></div>';
for(const q of missionSet(m.day)){const p=Math.min(m.prog[q[0]]||0,q[2]),done=p>=q[2],cl=m.claimed[q[0]];
h+=IT+q[3]+' '+q[1]+' — '+fa(p)+' از '+fa(q[2])+(cl?' ✅ جایزه گرفته شد':done?'<div class="row"><button class="btn gold" onclick="claimMission(\''+q[0]+'\',false)">🎁 جایزه روزانه</button></div>':'')+'</div>'}
h+='<div class="item"><b>هفتگی</b> (سه برابر روزانه)</div>';
for(const q of missionSet(m.week+9999)){const need=q[2]*3,p=Math.min(m.wprog[q[0]]||0,need),done=p>=need,cl=m.wclaimed[q[0]];
h+=IT+q[3]+' '+q[1]+' — '+fa(p)+' از '+fa(need)+(cl?' ✅ جایزه گرفته شد':done?'<div class="row"><button class="btn gold" onclick="claimMission(\''+q[0]+'\',true)">🎁 جایزه هفتگی</button></div>':'')+'</div>'}
openPanel(h+closeBtn)}
function claimMission(key,weekly){const m=missionState();
const set=weekly?missionSet(m.week+9999):missionSet(m.day),q=set.find(v=>v[0]===key);if(!q)return toast('این مأموریت در دفتر امروز نیست؛ دفتر تازه شده است.'); /* v455 mission feedback */
const prog=weekly?m.wprog:m.prog,claimed=weekly?m.wclaimed:m.claimed,need=q[2]*(weekly?3:1);
if((prog[key]||0)<need||claimed[key])return toast('این جایزه آماده نیست.');
if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999&&(weekly||m.streak>=3650||!missionSet(m.day).every(v=>v[0]===key||m.claimed[v[0]])))return toast('تجربه و سکه‌ات کامل‌اند؛ جایزه دفتر هدر نمی‌رود.'); /* v431/v535 mission claim waste guard uses xp cap, streak-completing daily still allowed */
claimed[key]=1;const mult=(weekly?4:1)*(1+Math.min(m.streak,7)*.1);
const coins=Math.round((60+S.lv*6)*mult),xp=Math.round((40+S.lv*4)*mult);
const coinsGot=Math.min(coins,Math.max(0,999999999-(S.coins||0)));S.coins=Math.min(999999999,(S.coins||0)+coins); /* v397 mission reward cap */if(!weekly&&missionSet(m.day).every(v=>m.claimed[v[0]]))m.streak=Math.min(3650,m.streak+1); /* v403 streak counts today's set only */
const xpGot=gainXp(xp); /* v535 mission xp is actual gain through leveling, not pre-level cap */hud();save();missionSync();beep(990);
toast('🎁 جایزه دفتر خاکستر: 🪙 '+fa(coinsGot)+' — ⭐ '+fa(xpGot));showMissions()}
async function missionSync(){try{if(supabase&&currentUser){const m=missionState();
await supabase.rpc('etranom_missions_sync_v216',{p_day:m.day,p_streak:m.streak,
p_done:Object.keys(m.claimed).length})}}catch(e){}}
