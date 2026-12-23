/* v212 بیداری خاکستر: world boss is a sleeping ash titan; heroes chip its
   shared server HP, its dream-rage grows, rewards by contribution share.
   Distinct from generic world bosses: ash-dream phases + soul-shard tithe. */
const WB_BOSSES=[['🌋','تایتان خاکستر خفته',8],['🌑','مادر سایه‌های سوخته',2],['🦴','پادشاه استخوان‌های خاکستر',9],['🔥','قلب آتشین شهر سوخته',1]];
const wbCap=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v)||0)); /* v388 world-boss reply caps */
function wbWeek(){return Math.floor(tehranDay()/7)} /* v371 server computes same Tehran week; client value is display only */
function wbBoss(){return WB_BOSSES[wbWeek()%WB_BOSSES.length]}
function wbDef(){const b=wbBoss();return typeof livingMonsterDef==='function'?livingMonsterDef(b[2],5,9):null}
function wbSprite(state){const b=wbBoss(),d=wbDef();return d&&typeof battleSpriteHtml==='function'?battleSpriteHtml({mob:b[1],mobIcon:b[0],def:d},state||'idle'):b[0]}
async function wbRpc(fn,args){const uid502=accountId502();try{if(!supabase||!currentUser)throw new Error('login');
const r=await supabase.rpc(fn,args||{});if(r.error)throw r.error;return accountCurrent502(uid502)?r.data:null} /* v504 stale world-boss reply dropped */
catch(e){if(accountCurrent502(uid502))toast('🌋 بیداری خاکستر هنوز روی سرور فعال نشده است.');return null}}
async function showWorldBoss(){const tok486={kind:panelKind486,seq:panelSeq486,user:currentUser?currentUser.id:null};const b=wbBoss(); /* v492 world-boss reply identity: closing/switching while loading drops stale panel */
const wd=wbDef();let h='<h2>'+b[0]+' بیداری خاکستر — '+b[1]+'</h2>'+(wd?'<div class="sub">پیکر رؤیایی او از باس '+REGIONS[wd.region-1].name+' جان گرفته است: <b>'+wd.name+'</b></div>':'')+'<div class="sub">تایتان زیر شهر خفته است؛ هر ضربهٔ قهرمانان از جان مشترک سروری‌اش کم می‌کند. هرچه بیدارتر شود خشم رؤیایش بیشتر و سهم تکهٔ روح پاداش بزرگ‌تر می‌شود. پاداش بر اساس سهم مشارکت توست، نه ضربهٔ آخر. هفتهٔ تایتان نیمه‌شب پنجشنبه به وقت تهران تازه می‌شود و سهم هفتهٔ پیش تا پایان هفتهٔ تازه قابل گرفتن است.</div>';
const st=await wbRpc('etranom_wb_state_v212',{p_week:wbWeek()});
if(st){st={...st,hp:wbCap(st.hp,100000000),max_hp:wbCap(st.max_hp,100000000),phase:Math.max(1,Math.min(3,wbCap(st.phase,3)||1)),my_damage:wbCap(st.my_damage,100000000),my_hits:wbCap(st.my_hits,1000000)};
const pct=st.max_hp?Math.max(0,Math.min(100,Math.round(st.hp/st.max_hp*100))):100;
h+=wbSprite(st.dead?'dead':st.phase>=3?'attack':st.phase>=2?'hurt':'idle')+IT+'❤️ جان تایتان: '+fa(st.hp)+' / '+fa(st.max_hp)+' ('+fa(pct)+'٪) — فاز رؤیا: '+fa(st.phase)+' از ۳<br>⚔️ مشارکت تو: '+fa(st.my_damage||0)+' آسیب — ضربه‌ها: '+fa(st.my_hits||0)+(st.dead?'<br>🏆 تایتان این هفته شکست خورده است.':'')+'</div>';
if(!st.dead)h+='<div class="row"><button class="btn gold" onclick="wbStrike()">⚔️ ضربه به تایتان خفته</button></div>';
else if(!st.claimed)h+='<div class="row"><button class="btn gold" onclick="wbClaim()">🎁 گرفتن سهم پاداش</button></div>';
else h+='<div class="sub">سهم پاداش این هفته را گرفته‌ای؛ تایتان تازه هفتهٔ بعد بیدار می‌شود.</div>';
if(st.prev_claimable)h+='<div class="row"><button class="btn gold" onclick="wbClaimPrev()">🎁 گرفتن سهم پاداش هفتهٔ پیش</button></div>';
h+='<div class="sub">🏅 بیشترین مشارکت‌ها: '+((st.top||[]).slice(0,20).map(t=>escHtml(String(t.name||'').slice(0,24))+' '+fa(wbCap(t.damage,100000000))).join(' — ')||'هنوز کسی ضربه نزده')+'</div>'}
if(!st)h+=wbSprite('idle');
if(panelCurrent486(tok486))openPanel(h+closeBtn,'worldboss')}
async function wbStrike(){const tok486=panelToken486('worldboss');const he=heroStats(); /* v492 world-boss action identity */
const dmg=Math.max(1,Math.round((he.derived.physAtk+he.derived.magAtk)*(0.8+Math.random()*0.6)));
const r=await wbRpc('etranom_wb_strike_v212',{p_week:wbWeek(),p_damage:dmg,p_name:profileName});
if(!r)return toast('پاسخ تایتان نیامد؛ اینترنت را بررسی کن و دوباره بزن.');if(r.cooldown) /* v460 boss feedback */{toast('⏳ تایتان دارد تکان می‌خورد؛ چند ثانیه صبر کن.');return}
const phase=Math.max(1,Math.min(3,wbCap(r.phase,3)||1));
S.hp=Math.max(1,S.hp-Math.round(maxHp()*0.04*phase));hud();save();beep(520);
toast('🌋 '+fa(wbCap(r.damage,1000000))+' آسیب به تایتان زدی؛ خشم رؤیا فاز '+fa(phase)+' شد.');if(panelCurrent486(tok486))showWorldBoss()}
async function wbClaimPrev(){return wbClaim(wbWeek()-1)}
async function wbClaim(week){const tok486=panelToken486('worldboss'); /* v492 world-boss claim identity */const cur=wbWeek();if(week!=null&&week!==cur&&week!==cur-1)return toast('سهم این هفته قابل گرفتن نیست.'); /* v446 claim feedback */
if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999&&(((S.loot&&S.loot.shard)||0)>=999999))return toast('تجربه و سکه و تکه روحت کامل‌اند؛ سهم باس جهانی گرفته نمی‌شود تا هدر نرود.'); /* v446/v536 world-boss claim waste guard uses xp cap */
const r=await wbRpc('etranom_wb_claim_v212',{p_week:week==null?cur:week}); /* v403 current/previous week only */
if(!r)return toast('پاسخ سهم باس جهانی نیامد؛ سهمت هدر نرفته، دوباره بزن.');const coins /* v460 boss feedback */=Math.min(wbCap(r.coins,999999999),Math.max(0,999999999-(S.coins||0))),soul=Math.min(wbCap(r.soul,999999),Math.max(0,999999-(((S.loot&&S.loot.shard)||0)))); /* v447 honest capped claim */
S.coins=Math.min(999999999,(S.coins||0)+coins);if(!S.loot||typeof S.loot!=='object')S.loot={};
S.loot.shard=Math.min(999999,(S.loot.shard||0)+soul);const xp=gainXp(wbCap(r.xp,1000000));hud();save(); /* v536 world-boss xp actual through leveling/cap */
toast('🎁 سهم تو: 🪙 +'+fa(coins)+' — تکهٔ روح +'+fa(soul)+' — ⭐ +'+fa(xp));if(panelCurrent486(tok486))showWorldBoss()}
