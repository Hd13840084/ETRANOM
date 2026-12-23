/* v224 پنل مدیریت خاکستر: server-checked role, double confirm for
   dangerous actions, every action written to the audit log server-side. */
const adminErr=e=>/v224|schema cache|Could not find/.test(String(e&&e.message||e))?
'پنل مدیریت هنوز روی سرور فعال نشده است.':String(e&&e.message||e).slice(0,140);
let adminCache=null,adminPending=null,adminBusy441=false; /* v441 admin double-tap lock */ /* v387 confirm actions keep hero/reason in memory, never inside onclick */
const admCap=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v)||0));
async function showAdmin(){openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2>'+
'<div class="item">⏳ در حال بررسی مجوز مدیریت روی سرور…</div>','admin');const tok486=panelToken486('admin'); /* v489 admin reply identity */
if(!window.supabase||!window.currentUser)
return openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2><div class="item">برای مدیریت باید آنلاین و وارد حساب باشی.</div>'+closeBtn,'admin');
try{const{data,error}=await supabase.rpc('etranom_v224_admin_status');
if(error)throw error;if(!accountCurrent502(tok486.user))return;adminCache=data; /* v509 stale admin cache dropped */
if(!panelCurrent486(tok486))return; /* v489 stale admin reply dropped */
if(!data||!data.is_admin)return openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2>'+
'<div class="item">🔒 این حساب مجوز مدیریت ندارد. مجوز فقط از پایگاه داده داده می‌شود و از داخل بازی قابل گرفتن نیست.</div>'+closeBtn,'admin');
let h='<h2>🛡️ پنل مدیریت خاکستر</h2><div class="sub">مدیر: <b>'+
escHtml(profileName)+'</b> — نقش: '+escHtml(String(data.role||'admin').slice(0,24))+
'<br>هر عمل خطرناک تأیید دوباره می‌خواهد و در گزارش حسابرسی سرور ثبت می‌شود.</div>';
h+='<h3>🪙 دادن سکه به قهرمان</h3><div class="row">'+
'<input id="admHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان">'+
'<input id="admCoins" class="tin" type="number" value="100" aria-label="سکه"></div>'+
'<div class="row"><button class="btn gold" onclick="adminConfirmGrant()">بررسی و تأیید دادن سکه</button></div>';
h+='<h3>🚫 مسدود و آزاد کردن قهرمان</h3><div class="row">'+
'<input id="admBanHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان">'+
'<input id="admBanReason" class="tin" maxlength="120" placeholder="دلیل مسدودی"></div>'+
'<div class="row"><button class="btn" onclick="adminConfirmBan(true)">مسدود کردن</button>'+
'<button class="btn" onclick="adminConfirmBan(false)">آزاد کردن</button></div>';
h+='<h3>👥 قهرمان‌های تازه</h3>'+((data.heroes||[]).length?
(data.heroes||[]).slice(0,50).map(v=>IT+'<b>'+escHtml(String(v.name||'').slice(0,24))+'</b> — سطح '+fa(Math.max(1,Math.min(100,admCap(v.level,100)||1)))+
' — '+escHtml(String(v.class_name||'').slice(0,24))+(v.banned?' — 🚫 مسدود':'')+'</div>').join(''):
'<div class="item">قهرمانی ثبت نشده است.</div>');
h+='<h3>📜 گزارش حسابرسی</h3>'+((data.audit||[]).length?
(data.audit||[]).slice(0,50).map(v=>IT+escHtml(String(v.action||'').slice(0,40))+' — '+escHtml(String(v.target||'').slice(0,24))+
' — '+escHtml(String(v.detail||'').slice(0,160))+'<br><small>'+escHtml(String(v.at||'').slice(0,32))+'</small></div>').join(''):
'<div class="item">هنوز عمل مدیریتی ثبت نشده است.</div>');
if(panelCurrent486(tok486))openPanel(h+closeBtn,'admin')}
catch(e){if(panelCurrent486(tok486))openPanel('<h2>🛡️ پنل مدیریت خاکستر</h2><div class="item">'+
escHtml(adminErr(e))+'</div>'+closeBtn,'admin')}}
function adminConfirmGrant(){const hero=($('admHero')||{}).value.trim(),
coins=Math.max(0,Math.min(1000000,parseInt(($('admCoins')||{}).value,10)||0));
if(hero.length<2||hero.length>20||!coins)return toast('نام قهرمان و مقدار سکه را درست بنویس.');
adminPending={kind:'grant',hero,coins,uid:accountId502()}; /* v509 confirm belongs to account */
openPanel('<h2>⚠️ تأیید عمل خطرناک</h2><div class="item">به قهرمان <b>'+
escHtml(hero)+'</b> مقدار <b>🪙 '+fa(coins)+'</b> داده شود؟'+
'<br>این عمل در گزارش حسابرسی ثبت می‌شود.</div>'+
'<div class="row"><button class="btn gold" onclick="adminGrantPending()">بله، انجام بده و ثبت کن</button>'+
'<button class="btn" onclick="showAdmin()">لغو</button></div>','admin')} /* v489 admin confirm identity */
function adminGrantPending(){const p=adminPending;adminPending=null;if(p&&p.kind==='grant'&&accountCurrent502(p.uid))adminGrant(p.hero,p.coins)}
async function adminGrant(hero,coins){const tok486=panelToken486('admin'); /* v489 admin action identity */if(adminBusy441)return toast('⏳ عمل مدیریت در حال انجام است؛ کمی صبر کن.');if(typeof hero!=='string'||hero.trim().length<2||hero.trim().length>20)return toast('نام دقیق قهرمان را بنویس.');hero=hero.trim();coins=Math.max(0,Math.min(1000000,Math.floor(+coins)||0));if(!coins)return toast('مقدار سکه را درست بنویس.');adminBusy441=true;try{const{error}=await
supabase.rpc('etranom_v224_admin_grant_coins',{p_hero_name:hero,p_coins:coins});
if(error)throw error;if(accountCurrent502(tok486.user))toast('🛡️ سکه داده و در حسابرسی ثبت شد.');if(panelCurrent486(tok486))showAdmin()}
catch(e){if(accountCurrent502(tok486.user))toast('🛡️ انجام نشد: '+adminErr(e))}finally{adminBusy441=false}}
function adminConfirmBan(ban){const hero=($('admBanHero')||{}).value.trim(),
reason=($('admBanReason')||{}).value.trim();
if(hero.length<2||hero.length>20)return toast('نام دقیق قهرمان را بنویس.');
adminPending={kind:'ban',hero,ban:!!ban,reason:reason.slice(0,120),uid:accountId502()}; /* v509 confirm belongs to account */
openPanel('<h2>⚠️ تأیید عمل خطرناک</h2><div class="item">قهرمان <b>'+
escHtml(hero)+'</b> '+(ban?'مسدود شود؟ دلیل: '+escHtml(reason||'—'):'آزاد شود؟')+
'<br>این عمل در گزارش حسابرسی ثبت می‌شود.</div>'+
'<div class="row"><button class="btn gold" onclick="adminBanPending()">بله، انجام بده و ثبت کن</button>'+
'<button class="btn" onclick="showAdmin()">لغو</button></div>','admin')} /* v489 admin confirm identity */
function adminBanPending(){const p=adminPending;adminPending=null;if(p&&p.kind==='ban'&&accountCurrent502(p.uid))adminBan(p.hero,p.ban,p.reason)}
async function adminBan(hero,ban,reason){const tok486=panelToken486('admin'); /* v489 admin action identity */if(adminBusy441)return toast('⏳ عمل مدیریت در حال انجام است؛ کمی صبر کن.');if(typeof hero!=='string'||hero.trim().length<2||hero.trim().length>20||typeof ban!=='boolean')return toast('نام دقیق قهرمان را بنویس.');hero=hero.trim();reason=String(reason||'').slice(0,120);adminBusy441=true;try{const{error}=await
supabase.rpc('etranom_v224_admin_ban',{p_hero_name:hero,p_ban:ban,p_reason:reason});
if(error)throw error;if(accountCurrent502(tok486.user))toast(ban?'🚫 قهرمان مسدود و ثبت شد.':'✅ قهرمان آزاد و ثبت شد.');
if(panelCurrent486(tok486))showAdmin()}catch(e){if(accountCurrent502(tok486.user))toast('🛡️ انجام نشد: '+adminErr(e))}finally{adminBusy441=false}}
