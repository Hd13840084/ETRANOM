/* v209 تالارهای خاکستر انجمن: halls grow by members' soul-link contributions,
   soldiers are echo constructs of members, daily ash-raid defense server-side.
   Flame hall = +atk/lv, stone hall = +def/lv for every member. */
const GUILD_HALLS={flame:{icon:'🔥',name:'تالار شعله',desc:'هر سطح: حملهٔ همهٔ اعضا +۱'},
stone:{icon:'🪨',name:'تالار سنگ',desc:'هر سطح: دفاع همهٔ اعضا +۱'},
echo:{icon:'🌀',name:'تالار پژواک',desc:'هر سطح: ظرفیت سرباز پژواکی +۵'},
soul:{icon:'💎',name:'تالار روح',desc:'هر سطح: قدرت دفاع خاکستر +۱۰'}};
function guildRaidDef(){const r=tehranDay()%10+1;return typeof livingMonsterDef==='function'?livingMonsterDef(r,5,8):null}
function guildRaidHtml(){const d=guildRaidDef();if(!d)return'';const sp=typeof battleSpriteHtml==='function'?battleSpriteHtml({mob:d.name,mobIcon:'🌋',def:d},'idle'):'🌋';
return IT+sp+'<b>موج خاکستر امروز</b> از '+REGIONS[d.region-1].name+' می‌آید و پیشتازش <b>'+d.name+'</b> است؛ سربازهای پژواکی باید پیش از رسیدن او به تالارها راهش را ببندند.</div>'}
function guildHallErr(e){const m=(e&&e.message)||'';return /function|relation|does not exist|schema cache/i.test(m)?'تالارهای خاکستر هنوز روی سرور فعال نشده؛ SQL نسخه v209 و v357 باید در Supabase اجرا شود.':(m||'خطای ناشناخته')}
async function guildHallRpc(fn,args){if(!supabase||!currentUser)throw new Error('برای تالارهای انجمن باید وارد حساب آنلاین باشی.');
const{data,error}=await supabase.rpc(fn,args);if(error)throw error;return data}
function guildHallApply(r){if(r&&r.hall){restoreExtraState({guildHall:r.hall});save()} /* v383 server hall sanitized */if(r&&r.state&&typeof mktApply==='function')mktApply({state:r.state})}
async function showGuildHalls(){const g=(typeof myGuild==='function')?myGuild():null;
if(!g){openPanel('<h2>🏰 تالارهای خاکستر انجمن</h2><div class="sub">اول عضو یک انجمن شو؛ از پنل اجتماع انجمن بساز یا دعوت بپذیر. بعد تالارهای خاکستر انجمنت اینجا ساخته می‌شود: اعضا با سکه و پوست خاکستر پیوند روحی می‌سازند، رهبر تالارها را ارتقا می‌دهد و سرباز پژواکی از پژواک اعضا ساخته می‌شود.</div>'+closeBtn,'guildhalls');return}
openPanel('<h2>🏰 تالارهای خاکستر «'+escHtml(g.name||'انجمن')+'»</h2><div class="sub">در حال خواندن از سرور…</div>','guildhalls');const tok486=panelToken486('guildhalls'); /* v492 guild-hall reply identity */
try{const hall=await guildHallRpc('etranom_guild_hall_get_v209',{p_leader:g.leaderId,p_name:g.name||'انجمن'});
if(accountCurrent502(tok486.user)){guildHallApply({hall});if(panelCurrent486(tok486))renderGuildHalls(g,S.guildHall)}} /* v503 stale guild-hall state dropped */
catch(e){if(panelCurrent486(tok486))openPanel('<h2>🏰 تالارهای خاکستر انجمن</h2><div class="item">⚠️ '+escHtml(guildHallErr(e))+'</div>'+closeBtn,'guildhalls')}}
function renderGuildHalls(g,h){const leader=currentUser&&g.leaderId===currentUser.id;
let out='<h2>🏰 تالارهای خاکستر «'+escHtml(h.name||g.name||'انجمن')+'»</h2>';
out+='<div class="sub">تالارها ساختمان معمولی نیستند؛ از پیوند روحی اعضا جان می‌گیرند. هر مشارکت سکه و پوست خاکستر پیوند روحی را ژرف‌تر می‌کند و سربازها پژواک خود اعضا هستند، نه سرباز مزدور.</div>';
out+=IT+'💰 خزانه: 🪙 '+fa(h.treasuryCoins||0)+' — پوست خاکستر '+fa(h.treasurySkin||0)+'<br>💎 پیوند روحی اعضا: '+fa(h.soulLink||0)+' &nbsp; 🛡️ قدرت دفاع خاکستر: '+fa(h.power||0)+'<br>🌀 سرباز پژواکی: '+fa(h.soldiers||0)+' از '+fa(5+(h.echo||0)*5)+' &nbsp; 🏆 دفاع‌ها: '+fa(h.defenseWins||0)+' برد، '+fa(h.defenseLosses||0)+' باخت</div>';
for(const[id,k]of Object.entries(GUILD_HALLS)){const lv=h[id]||0,costC=150*(lv+1)*(lv+1),costS=3*(lv+1);
out+=IT+k.icon+' <b>'+k.name+'</b> — سطح '+fa(lv)+' از ۱۰<br>'+k.desc+(lv<10?'<br>ارتقا: 🪙 '+fa(costC)+' و پوست خاکستر '+fa(costS)+' از خزانه':' — بالاترین سطح');
if(leader&&lv<10)out+='<div class="row"><button class="btn gold" onclick="upgradeGuildHall(\''+id+'\')">⬆️ ارتقای '+k.name+'</button></div>';
out+='</div>'}
const cat357=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(cat357)out+='<div class="row"><button class="btn gold" onclick="contributeGuildNamed()">🎁 پیشکش «'+escHtml(cat357.name)+'» به تالارها — پیوند روحی +۱۵ (ارزان‌ترین غنیمت نام‌دارت؛ گران‌تر دست نمی‌خورد)</button></div>';
out+='<div class="row"><button class="btn gold" onclick="contributeGuildHall(100,0)">💰 مشارکت 🪙 ۱۰۰ — پیوند روحی +۱۰</button>'+BTN+'contributeGuildHall(0,5)">🦴 مشارکت ۵ پوست خاکستر — پیوند +۱۰</button></div>';
if(leader)out+='<div class="row"><button class="btn gold" onclick="trainEchoSoldiers(1)">🌀 ساخت سرباز پژواکی — 🪙 ۴۰ و ۱ پوست از خزانه</button>'+BTN+'trainEchoSoldiers(5)">🌀 ساخت ۵ سرباز پژواکی</button></div>';
out+=guildRaidHtml();out+='<div class="row"><button class="btn" onclick="guildHallDefense()">🌋 دفاع خاکستر امروز — رویارویی با '+(guildRaidDef()?guildRaidDef().name:'موج خاکستر')+'</button></div>';
if(!leader)out+='<div class="sub">ارتقا و ساخت سرباز با رهبر انجمن است؛ تو با مشارکت پیوند روحی را ژرف‌تر می‌کنی.</div>';
openPanel(out+closeBtn,'guildhalls')}
async function guildHallAct(fn,args,okMsg){const g=myGuild();if(!g)return toast('عضو انجمن نیستی؛ تالار خاکستر انجمن می‌خواهد.'); /* v448 guild-hall feedback */ const tok486=panelToken486('guildhalls'); /* v492 guild-hall action identity */
try{const r=await guildHallRpc(fn,args);if(!accountCurrent502(tok486.user))return;guildHallApply(r);hud(); /* v503 stale guild-hall action dropped */
if(okMsg)toast(typeof okMsg==='function'?okMsg(r):okMsg);if(panelCurrent486(tok486))renderGuildHalls(g,S.guildHall)}
catch(e){if(accountCurrent502(tok486.user))toast('⚠️ '+guildHallErr(e))}}
function contributeGuildHall(coins,skin){if(!((coins===100&&skin===0)||(coins===0&&skin===5)))return toast('مقدار مشارکت درست نیست.');const g=myGuild();if(!g)return toast('عضو انجمن نیستی.'); /* v402 fixed contribution amounts only */
const _h=S.guildHall||{};if(coins>0&&(_h.treasuryCoins||0)>=999999999&&(_h.soulLink||0)>=1000000)return toast('خزانه و پیوند روحی به سقف رسیده‌اند؛ مشارکت هدر نمی‌رود.'); /* v433 guild-hall waste guards */
if(skin>0&&(_h.treasurySkin||0)>=999999&&(_h.soulLink||0)>=1000000)return toast('خزانه و پیوند روحی به سقف رسیده‌اند؛ مشارکت هدر نمی‌رود.');
if(coins>0&&S.coins<coins)return toast('سکه کافی نداری.');
if(skin>0&&S.skin<skin)return toast('پوست خاکستر کافی نداری.');
const soulBefore=(S.guildHall&&S.guildHall.soulLink)||0;guildHallAct('etranom_guild_hall_contribute_v209',{p_leader:g.leaderId,p_coins:coins,p_skin:skin},()=>'💎 مشارکت ثبت شد؛ پیوند روحی +'+fa(Math.max(0,((S.guildHall&&S.guildHall.soulLink)||0)-soulBefore))+'.')} /* v538 contribution soul actual near cap */
function upgradeGuildHall(id){if(!GUILD_HALLS[id])return toast('این تالار وجود ندارد.');const g=myGuild();if(!g)return toast('عضو انجمن نیستی.');if(S.guildHall&&(S.guildHall[id]||0)>=10)return toast('این تالار به بالاترین سطح رسیده است.'); /* v402 hall id guard */
const lvBefore=(S.guildHall&&S.guildHall[id])||0;guildHallAct('etranom_guild_hall_upgrade_v209',{p_leader:g.leaderId,p_hall:id},()=>GUILD_HALLS[id].icon+' '+GUILD_HALLS[id].name+' سطح '+fa((S.guildHall&&S.guildHall[id])||lvBefore)+' شد'+(((S.guildHall&&S.guildHall[id])||0)>lvBefore?'.':'؛ سطحی افزوده نشد.'))} /* v539 hall upgrade actual level */
function trainEchoSoldiers(n){if(n!==1&&n!==5)return toast('تعداد سرباز پژواکی درست نیست.');const g=myGuild();if(!g)return toast('عضو انجمن نیستی.');if(S.guildHall&&(S.guildHall.soldiers||0)>=5+(S.guildHall.echo||0)*5)return toast('ظرفیت سرباز پژواکی پر است؛ خزانه هدر نمی‌رود.'); /* v402 soldier count guard */
const soldiersBefore=(S.guildHall&&S.guildHall.soldiers)||0;guildHallAct('etranom_guild_hall_train_v209',{p_leader:g.leaderId,p_count:n},()=>'🌀 '+fa(Math.max(0,((S.guildHall&&S.guildHall.soldiers)||0)-soldiersBefore))+' سرباز پژواکی ساخته شد.')} /* v539 trained soldiers actual at capacity */
function guildHallDefense(){const g=myGuild();if(!g)return toast('عضو انجمن نیستی.');
const treasuryBefore=(S.guildHall&&S.guildHall.treasuryCoins)||0,soulBefore=(S.guildHall&&S.guildHall.soulLink)||0;guildHallAct('etranom_guild_hall_defense_v209',{p_leader:g.leaderId},
r=>{const d=guildRaidDef(),who=d?d.name:'موج خاکستر',cap=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v)||0)); /* v388 defense reply caps */
return r.won?'🏆 دفاع خاکستر برابر '+who+' پیروز شد! قدرت '+fa(cap(r.power,1000000))+' برابر موج '+fa(cap(r.raid,1000000))+' — خزانه +🪙 '+fa(Math.max(0,((S.guildHall&&S.guildHall.treasuryCoins)||0)-treasuryBefore))
:'🌋 '+who+' تالارها را شکست؛ '+fa(cap(r.lost,55))+' سرباز پژواکی از دست رفت. پیوند روحی +'+fa(Math.max(0,((S.guildHall&&S.guildHall.soulLink)||0)-soulBefore))+'.'})} /* v539 defense treasury/soul actual near caps */


function contributeGuildNamed(){const g=myGuild();if(!g)return toast('عضو انجمن نیستی.');if(S.guildHall&&(S.guildHall.soulLink||0)>=1000000)return toast('پیوند روحی به سقف رسیده؛ غنیمت هدر نمی‌رود.');
const cat=typeof cheapestNamedLoot==='function'?cheapestNamedLoot():null;
if(!cat)return toast('غنیمت نام‌داری برای پیشکش نداری.');
const soulBefore=(S.guildHall&&S.guildHall.soulLink)||0;guildHallAct('etranom_guild_hall_named_v357',{p_leader:g.leaderId,p_item:'named:'+cat.name},
()=>'🎁 «'+cat.name+'» پیشکش تالارها شد؛ پیوند روحی +'+fa(Math.max(0,((S.guildHall&&S.guildHall.soulLink)||0)-soulBefore))+'.')} /* v357/v538 named loot guild offering, cheapest only, actual near cap */
window.__namedOffering357={guild:true,home:true,cheapestOnly:true};
