/* v221 تاج دستاورد و حرفه‌های خاکستر.
   Distinct: professions remember ash — mastery raises ash-bond and depth,
   achievements are claimed from real counters, never from a static list. */
const PROFESSIONS={
herb:['🌿','گیاه‌شناس خاکستر','غبار‌ملکه می‌سازد'],
mine:['⛏️','معدن‌کار خاکستر','مادهٔ نام‌دار منطقهٔ سطح تو را می‌آورد'],
hunt:['🏹','شکاربان خاکستر','ماه‌سرا می‌آورد'],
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
['prof5','🛠️','استاد یک حرفه','یک حرفه سطح ۵',()=>Math.max(0,...Object.values(S.prof&&typeof S.prof==='object'?S.prof:{}).map(p=>p&&typeof p==='object'?Math.max(0,Math.min(100,Math.floor(p.lv)||0)):0)),5,2000] /* v532 forged profession entry cannot break achievements */,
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
const ACH_CAPS374={counter:1000000,profLv:100,profXp:9999};
function achInt374(v,max,min=0){v=Math.floor(+v);return Number.isFinite(v)?Math.max(min,Math.min(max,v)):min}
function counterState(){if(!S.counters||typeof S.counters!=='object'||Array.isArray(S.counters))S.counters={};
const c=S.counters;c.wins=achInt374(c.wins,ACH_CAPS374.counter);
c.bosses=achInt374(c.bosses,ACH_CAPS374.counter);
c.events=achInt374(c.events,ACH_CAPS374.counter);return c}
function achievementState374(){if(!S.ach||typeof S.ach!=='object'||Array.isArray(S.ach))S.ach={};
const clean={};for(const a of ACHIEVEMENTS){const v=achInt374(S.ach[a[0]],4102444800000);
if(v)clean[a[0]]=v}S.ach=clean;return clean}
function profState(){if(!S.prof||typeof S.prof!=='object'||Array.isArray(S.prof))S.prof={};
for(const k of Object.keys(PROFESSIONS)){const pr=S.prof[k]&&typeof S.prof[k]==='object'&&!Array.isArray(S.prof[k])?S.prof[k]:{};
S.prof[k]={lv:achInt374(pr.lv,ACH_CAPS374.profLv,1),xp:achInt374(pr.xp,ACH_CAPS374.profXp)}}
if(S.profVigor===undefined)S.profVigor=100;
const now=Date.now(),last=S.profVigorAt||now,gain=Math.floor(Math.max(0,now-last)/360000);
S.profVigor=Math.max(0,Math.min(100,Math.floor(+S.profVigor||0)+gain)); /* v401 vigor clamped */
/* v370 keep the sub-6-minute remainder: opening the panel often must not
   discard regen progress; at full vigor the clock simply resets */
S.profVigorAt=S.profVigor>=100?now:last+gain*360000;return S.prof}
function achSync(){if(supabase&&currentUser)
return supabase.rpc('etranom_ach_prof_sync_v374',{p_counters:counterState(),
p_achievements:achievementState374(),p_professions:profState()}).then(()=>{},()=>{})}
window.__achMirrorCaps374={...ACH_CAPS374,rpc:'etranom_ach_prof_sync_v374',directUpsert:false};
function showAchProf(){const c=counterState(),p=profState();
achievementState374();
let h='<h2>🏆 تاج دستاورد و حرفه‌های خاکستر</h2><div class="sub">'+
'پیروزی: '+fa(c.wins)+' — باس و مینی‌باس: '+fa(c.bosses)+
' — رویداد مأموریت: '+fa(c.events)+' — غنیمت نام‌دار متفاوت: 🎁 '+fa(namedDistinctCount())+' — توان حرفه: ⚡ '+fa(S.profVigor)+'/۱۰۰'+
'<br>حرفه‌های اترانوم حافظه خاکستر دارند: هر سطح حرفه پیوند خاکستر و ژرفا را هم جلو می‌برد.</div><h3>🏆 دستاوردها</h3>';
const achRows1248=ACHIEVEMENTS.map(a=>({a,cur:a[4](c),done:a[4](c)>=a[5],claimed:S.ach[a[0]]}));
const achShow1248=[...achRows1248.filter(x=>x.done&&!x.claimed),
 ...achRows1248.filter(x=>!x.done).sort((x,y)=>(y.cur/y.a[5])-(x.cur/x.a[5])).slice(0,3)];
const achClaimed1248=achRows1248.filter(x=>x.claimed).length;
if(achClaimed1248)h+='<div class="sub">✅ پاداش گرفته‌شده: '+fa(achClaimed1248)+' از '+fa(ACHIEVEMENTS.length)+'</div>';
achShow1248.forEach(({a,cur,done,claimed})=>{ /* v1248 claimable + nearest only */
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
function claimAch(id){const a=ACHIEVEMENTS.find(v=>v[0]===id),c=counterState();achievementState374(); /* v401 claim state always exists */
if(!a||S.ach[id]||a[4](c)<a[5])return toast('این دستاورد آماده نیست.');
if((S.coins||0)>=999999999)return toast('سکه‌ات به سقف رسیده؛ جایزه دستاورد هدر نمی‌رود.'); /* v431 achievement claim waste guard */
S.ach[id]=Date.now();const _cg=Math.min(a[6],Math.max(0,999999999-(S.coins||0)));S.coins=Math.min(999999999,(S.coins||0)+_cg); /* v393/v451 honest achievement reward */hud();save();achSync();beep(990);
toast(a[1]+' دستاورد «'+a[2]+'» کامل شد؛ 🪙 +'+fa(_cg));showAchProf()}
function doProfession(k){const p=profState(),pr=p[k];if(!pr)return toast('این حرفه وجود ندارد.'); /* v451 profession feedback */
if(S.profVigor<20)return toast('⚡ توان حرفه کم است؛ با گذر زمان برمی‌گردد.');
if(pr.lv>=ACH_CAPS374.profLv){const _mr=Math.min(10,Math.ceil(S.lv/10)),_full={herb:(S.pot||0)>=9999,mine:((S.loot&&S.loot['r'+_mr])||0)>=999999,hunt:(S.skin||0)>=999999,fish:S.hp>=maxHp()&&S.mp>=maxMp(),smith:(S.atkBonus||0)>=5000,scribe:S.lv>=100&&(S.xp||0)>=1000000&&(S.ashBond||0)>=100000 /* v545 scribe guard uses xp cap */}[k];if(_full)return toast('این حرفه و محصولش کامل‌اند؛ توان حرفه هدر نمی‌رود.')} /* v430 profession waste guard */
S.profVigor-=20;pr.xp=Math.min(ACH_CAPS374.profXp,pr.xp+25);let msg='';
if(k==='herb'){const _g=Math.min(1,Math.max(0,9999-(S.pot||0)));S.pot=Math.min(9999,(S.pot||0)+_g);msg='🧪 غبار‌ملکه +'+fa(_g)} /* v451 honest profession output */
else if(k==='mine'){if(!S.loot)S.loot={};const r=Math.min(10,Math.ceil(S.lv/10));
const _g=Math.min(2,Math.max(0,999999-(S.loot['r'+r]||0)));S.loot['r'+r]=Math.min(999999,(S.loot['r'+r]||0)+_g);msg=REGION_LOOT[r-1][1]+' '+REGION_LOOT[r-1][0]+' از '+REGIONS[r-1].name+' +'+fa(_g)}
else if(k==='hunt'){const _g=Math.min(2,Math.max(0,999999-(S.skin||0)));S.skin=Math.min(999999,(S.skin||0)+_g);msg='🦴 ماه‌سرا +'+fa(_g)}
else if(k==='fish'){const _hg=Math.max(0,maxHp()-S.hp),_mg=Math.max(0,maxMp()-S.mp);S.hp=maxHp();S.mp=maxMp();msg='🎣 جان +'+fa(Math.round(_hg))+' و مانا +'+fa(Math.round(_mg))} /* v528 honest fishing restore */
else if(k==='smith'){const _g=Math.min(1,Math.max(0,5000-(S.atkBonus||0)));S.atkBonus=Math.min(5000,(S.atkBonus||0)+_g); /* v393/v451 honest profession output */msg='🔨 حمله +'+fa(_g)+' برای همیشه'}
else{const _g=Math.min(1,Math.max(0,100000-(S.ashBond||0)));S.ashBond=Math.min(100000,(S.ashBond||0)+_g);const _xg=gainXp(40);msg='📜 تجربه +'+fa(_xg)+' و پیوند خاکستر +'+fa(_g)} /* v528 honest scribe xp */
let leveled=false,bondGot526=0,depthGot526=0;
while(pr.lv<ACH_CAPS374.profLv&&pr.xp>=pr.lv*100){pr.xp-=pr.lv*100;pr.lv++;leveled=true;
const _bg=Math.min(2,Math.max(0,100000-(S.ashBond||0)));bondGot526+=_bg;S.ashBond=Math.min(100000,(S.ashBond||0)+_bg);
if(!S.deep||typeof S.deep!=='object'||Array.isArray(S.deep))S.deep={depth:0};
const _dg=Math.min(1,Math.max(0,1000000-(S.deep.depth||0)));depthGot526+=_dg;S.deep.depth=Math.min(1000000,(S.deep.depth||0)+_dg)}
if(leveled)msg+=' — 🎉 حرفه سطح '+fa(pr.lv)+' شد؛ پیوند +'+fa(bondGot526)+' و ژرفا +'+fa(depthGot526) /* v527 honest profession level rewards */
refreshHeroStats();hud();save();achSync();toast(PROFESSIONS[k][0]+' '+msg);
showAchProf()}
const _achPrevHooks=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
battleVictoryHooks=function(mob,ee){if(_achPrevHooks)_achPrevHooks(mob,ee);
const c=counterState();c.wins=Math.min(ACH_CAPS374.counter,c.wins+1+(mob&&mob.packMates?mob.packMates.length:0));
if(ee&&(ee.rank==='boss'||ee.rank==='miniboss'))c.bosses=Math.min(ACH_CAPS374.counter,c.bosses+1);
save();achSync()};
const _achPrevEvent=typeof event==='function'?event:null;
if(_achPrevEvent)event=function(key,amount){const c=counterState(),n=Math.max(1,Math.min(9,Math.floor(amount)||1));c.events=Math.min(ACH_CAPS374.counter,c.events+n);save();return _achPrevEvent(key,amount)}; /* v526 event amount reaches ledger and counters */
