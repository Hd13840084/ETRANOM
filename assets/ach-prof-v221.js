/* v221 تاج دستاورد و حرفه‌های خاکستر.
   Distinct: professions remember ash — mastery raises ash-bond and depth,
   achievements are claimed from real counters, never from a static list. */
const PROFESSIONS={
herb:['🌿','گیاه‌شناس خاکستر','معجون جان می‌سازد'],
mine:['⛏️','معدن‌کار خاکستر','مادهٔ نام‌دار منطقهٔ سطح تو را می‌آورد'],
hunt:['🏹','شکاربان خاکستر','پوست خاکستر می‌آورد'],
fish:['🎣','ماهیگیر خاکستر','از آب‌های اترانوم جان و مانا برمی‌گرداند'],
smith:['🔨','آهنگر خاکستر','لبه سلاح را تیز می‌کند'],
scribe:['📜','کاتب پژواک','تجربه و پیوند خاکستر می‌دهد']};
const ACHIEVEMENTS=[
['first_blood','⚔️','نخستین خاکستر','۱ پیروزی',c=>c.wins,1,100],
['hunter100','🐺','شکارچی خاکستر','۱۰۰ پیروزی در هر جای اترانوم',c=>c.wins,100,1000],
['boss10','👑','باس‌کش','۱۰ باس یا مینی‌باس',c=>c.bosses,10,2000],
['lv10','🌟','تخصص‌یافته','سطح ۱۰',()=>S.lv,10,500],
['lv50','🔥','نیمه راه تاج','سطح ۵۰',()=>S.lv,50,5000],
['lv100','👑','قهرمان تاج خاکستر','سطح ۱۰۰',()=>S.lv,100,20000],
['depth10','🕳️','ژرفارو','ژرفای ۱۰',()=>S.deep?S.deep.depth||0:0,10,1500],
['bond30','🏺','پیوند استوار','پیوند خاکستر ۳۰',()=>S.ashBond||0,30,1500],
['prof5','🛠️','استاد یک حرفه','یک حرفه سطح ۵',()=>Math.max(0,...Object.values(S.prof||{}).map(p=>p.lv||1)),5,2000],
['quest20','📜','یاور شهر','۲۰ رویداد مأموریت',c=>c.events,20,1000],
['named5','🎁','گردآورندهٔ غنیمت','۵ غنیمت نام‌دار متفاوت در کوله، انبار یا تالار خانه',()=>namedDistinctCount(),5,800],
['named15','🏆','موزهٔ خاکستر','۱۵ غنیمت نام‌دار متفاوت در کوله، انبار یا تالار خانه',()=>namedDistinctCount(),15,3000],
['named30','👑','گنجینهٔ تاج خاکستر','۳۰ غنیمت نام‌دار متفاوت در کوله، انبار یا تالار خانه',()=>namedDistinctCount(),30,9000]];
function namedDistinctCount(){const seen=new Set();
for(const[n,q]of Object.entries((S.loot&&S.loot.named)||{}))if(q>0)seen.add(n);
const h=S.ashHome||{};
for(const n of Object.keys(h.trophies||{}))seen.add(n);
for(const[k,q]of Object.entries(h.storage||{}))if(q>0&&k.startsWith('named:'))seen.add(k.slice(6));
return seen.size} /* v360 named loot collection achievements */
function counterState(){if(!S.counters||typeof S.counters!=='object')S.counters={};
const c=S.counters;c.wins=+c.wins||0;c.bosses=+c.bosses||0;c.events=+c.events||0;return c}
function profState(){if(!S.prof||typeof S.prof!=='object')S.prof={};
for(const k of Object.keys(PROFESSIONS))
if(!S.prof[k])S.prof[k]={lv:1,xp:0};
if(S.profVigor===undefined)S.profVigor=100;
const now=Date.now(),last=S.profVigorAt||now,gain=Math.floor(Math.max(0,now-last)/360000);
S.profVigor=Math.min(100,(+S.profVigor||0)+gain);
/* v370 keep the sub-6-minute remainder: opening the panel often must not
   discard regen progress; at full vigor the clock simply resets */
S.profVigorAt=S.profVigor>=100?now:last+gain*360000;return S.prof}
function achSync(){if(window.supabase&&window.currentUser)
return supabase.from('etranom_ach_prof_v221').upsert({user_id:currentUser.id,
counters:counterState(),achievements:S.ach||{},professions:profState(),
updated_at:new Date().toISOString()}).then(()=>{},()=>{})}
function showAchProf(){const c=counterState(),p=profState();
if(!S.ach||typeof S.ach!=='object')S.ach={};
let h='<h2>🏆 تاج دستاورد و حرفه‌های خاکستر</h2><div class="sub">'+
'پیروزی: '+fa(c.wins)+' — باس و مینی‌باس: '+fa(c.bosses)+
' — رویداد مأموریت: '+fa(c.events)+' — غنیمت نام‌دار متفاوت: 🎁 '+fa(namedDistinctCount())+' — توان حرفه: ⚡ '+fa(S.profVigor)+'/۱۰۰'+
'<br>حرفه‌های اترانوم حافظه خاکستر دارند: هر سطح حرفه پیوند خاکستر و ژرفا را هم جلو می‌برد.</div><h3>🏆 دستاوردها</h3>';
ACHIEVEMENTS.forEach(a=>{const cur=a[4](c),done=cur>=a[5],claimed=S.ach[a[0]];
h+=IT+a[1]+' <b>'+a[2]+'</b> — '+a[3]+' — '+fa(Math.min(cur,a[5]))+'/'+fa(a[5])+
(claimed?'<br>✅ پاداش گرفته شده.':done?
'<div class="row"><button class="btn gold" onclick="claimAch(\''+a[0]+'\')">گرفتن 🪙 '+fa(a[6])+'</button></div>':
'<br>🔒 هنوز کامل نشده.')+'</div>'});
h+='<h3>🛠️ حرفه‌ها (هر کار ۲۰ توان)</h3>';
Object.entries(PROFESSIONS).forEach(([k,v])=>{const pr=p[k],mr=Math.min(10,Math.ceil(S.lv/10)),desc=k==='mine'?'از '+REGIONS[mr-1].name+': '+REGION_LOOT[mr-1][1]+' '+REGION_LOOT[mr-1][0]+' +۲':v[2];
h+=IT+v[0]+' <b>'+v[1]+'</b> — سطح '+fa(pr.lv)+' — تجربه '+fa(pr.xp)+'/'+
fa(pr.lv*100)+'<br>'+desc+
'<div class="row"><button class="btn gold" onclick="doProfession(\''+k+'\')">کار کردن ⚡۲۰</button></div></div>'});
openPanel(h+closeBtn)}
function claimAch(id){const a=ACHIEVEMENTS.find(v=>v[0]===id),c=counterState();
if(!a||S.ach[id]||a[4](c)<a[5])return toast('این دستاورد آماده نیست.');
S.ach[id]=Date.now();S.coins+=a[6];hud();save();achSync();beep(990);
toast(a[1]+' دستاورد «'+a[2]+'» کامل شد؛ 🪙 '+fa(a[6]));showAchProf()}
function doProfession(k){const p=profState(),pr=p[k];if(!pr)return;
if(S.profVigor<20)return toast('⚡ توان حرفه کم است؛ با گذر زمان برمی‌گردد.');
S.profVigor-=20;pr.xp+=25;let msg='';
if(k==='herb'){S.pot++;msg='🧪 معجون جان +۱'}
else if(k==='mine'){if(!S.loot)S.loot={};const r=Math.min(10,Math.ceil(S.lv/10));
S.loot['r'+r]=(S.loot['r'+r]||0)+2;msg=REGION_LOOT[r-1][1]+' '+REGION_LOOT[r-1][0]+' از '+REGIONS[r-1].name+' +۲'}
else if(k==='hunt'){S.skin=(S.skin||0)+2;msg='🦴 پوست خاکستر +۲'}
else if(k==='fish'){S.hp=maxHp();S.mp=maxMp();msg='🎣 جان و مانا کامل شد'}
else if(k==='smith'){S.atkBonus=(S.atkBonus||0)+1;msg='🔨 حمله +۱ برای همیشه'}
else{S.ashBond=(S.ashBond||0)+1;gainXp(40);msg='📜 تجربه +۴۰ و پیوند خاکستر +۱'}
if(pr.xp>=pr.lv*100){pr.xp-=pr.lv*100;pr.lv++;
S.ashBond=(S.ashBond||0)+2;
if(S.deep)S.deep.depth=(S.deep.depth||0)+1;
msg+=' — 🎉 حرفه سطح '+fa(pr.lv)+' شد؛ پیوند +۲ و ژرفا +۱'}
refreshHeroStats();hud();save();achSync();toast(PROFESSIONS[k][0]+' '+msg);
showAchProf()}
const _achPrevHooks=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_achPrevHooks)_achPrevHooks(mob,ee);
const c=counterState();c.wins+=1+(mob&&mob.packMates?mob.packMates.length:0);
if(ee&&(ee.rank==='boss'||ee.rank==='miniboss'))c.bosses++;
save();achSync()};
const _achPrevEvent=typeof event==='function'?event:null;
if(_achPrevEvent)event=function(key){counterState().events++;save();return _achPrevEvent(key)};
