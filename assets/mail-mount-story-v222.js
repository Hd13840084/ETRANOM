/* v222 پیک خاکستر، مرکب‌های روحی و روایت تاج.
   Distinct: mail rides ash couriers and costs ash-bond trust, mounts are
   soul-bound echoes, story choices permanently mark the hero. */
const MOUNTS={
ash_horse:['🐴','چشم‌خور',1000,1.25,'دویدن همیشگی، سرعت +۲۵٪',[1,4,6]],
ember_wolf:['🐺','شیر‌تبر',5000,1.4,'سرعت +۴۰٪، رد آتشین',[8,1,0]],
sky_ray:['🪽','عنکبوت‌نگهبان',20000,1.6,'سرعت +۶۰٪، شناور بر خاکستر',[4,3,1]],
crown_drake:['🐉','زیتون‌فروزان',100000,1.85,'سرعت +۸۵٪، مرکب نهایی',[10,5,6]]};
const STORY=[
['فصل ۱: شهر خاکستر و جنگل سوخته','فوّاره شهر برای نخستین بار به جای آب، خاکستر می‌جوشد و از جنگل سوخته بوی ریشهٔ زنده می‌آید.','کنار مردم می‌ایستم','راز فوّاره و جنگل را می‌جویم'],
['فصل ۲: باتلاق پژواک','صدای خودت از مه، یک روز جلوتر صدایت می‌زند.','پاسخ می‌دهم','سکوت می‌کنم'],
['فصل ۳: کوهستان آهن سرد','پادشاه قله خاموش نامت را روی یخ نوشته است.','نام را پاک می‌کنم','نام را کامل می‌کنم'],
['فصل ۴: ساحل طوفان نمک','کشتی بی‌ملوان با پرچم شهر خاکستر برمی‌گردد.','سوار می‌شوم','کشتی را می‌سوزانم'],
['فصل ۵: بیابان شیشه‌ای','آینه سوخته چهره پیرت را نشان می‌دهد.','به پیرم گوش می‌دهم','آینه را می‌شکنم'],
['فصل ۶: جنگل قارچ نورانی','قارچ‌مادر خاطره‌ای از کودکی‌ات می‌خواهد.','خاطره را می‌دهم','خاطره را نگه می‌دارم'],
['فصل ۷: شهر ویران ساعت‌ها','آخرین ثانیه زنده در دست توست.','ثانیه را آزاد می‌کنم','ثانیه را نگه می‌دارم'],
['فصل ۸: آتشفشان قلب زمین','قلب زمین با ضربان قلب تو می‌زند.','هم‌ضربان می‌شوم','ضربان را قطع می‌کنم'],
['فصل ۹: تالار یخ ابدی','وایزرون تاج یخی را پیش پایت می‌گذارد.','تاج را برمی‌دارم','تاج را پس می‌زنم'],
['فصل ۱۰: شکاف آسمان و تاج خاکستر','کایرون می‌پرسد شهر خاکستر برای چه زنده بماند.','برای مردمش','برای حقیقتش']];
function mountDef(k){const v=MOUNTS[k];return v&&v[5]&&typeof livingMonsterDef==='function'?livingMonsterDef(v[5][0],v[5][1],v[5][2]):null}
function mountSprite(k){const v=MOUNTS[k];try{const d=mountDef(k);return d&&typeof battleSpriteHtml==='function'?battleSpriteHtml({mob:v[1],mobIcon:v[0],def:d},'idle'):v[0]}catch(e){return v[0]}} /* v654 mount sprite fault never blocks mail */
window.__mountSprite339={paintedBodies:true,emojiOnly:false};
/* v340: equipped/rented mount is a visible painted body on the map, not only speed.
   v342: each rental keeps its own named painted body and timer; renting
   never shortens an equipped soul mount, and dismounting never wipes a
   still-active rental. */
const RENTAL_MOUNTS={
stable:['اسب اصطبل میرا',[1,4,6]],
farm:['اسب جنگل مزرعه',[6,4,6]],
cart:['گاری گوزن خارپوش',[1,2,7]]};
function rentalMount(){const r=S.mountRental;
return r&&RENTAL_MOUNTS[r.kind]&&r.until>Date.now()?r:null}
function syncMountTimer(){const m=mountState(),r=rentalMount();
S.mount=Math.max(m.equipped?Date.now()+864e7:0,r?r.until:0)}
function rentalFull(){const r=rentalMount();return !!(r&&r.until>=Date.now()+600000)} /* v427 rental cap waste guard */
function rentMount(kind){if(!RENTAL_MOUNTS[kind])return false;
const cur=rentalMount(); /* v416 re-renting extends remaining time instead of resetting it, capped at 10 minutes */
S.mountRental={kind,until:Math.min(Date.now()+600000,Math.max(Date.now(),cur?cur.until:0)+120000)};syncMountTimer();return true}
let mountPos=null;
function drawMount(){const m=mountState(),eq=m.equipped&&MOUNTS[m.equipped]?m.equipped:null;
const rental=eq?null:rentalMount(),rented=!!rental;
if(!eq&&!rented){mountPos=null;return}
const v=eq?MOUNTS[eq]:null,
d=eq?mountDef(eq):(typeof livingMonsterDef==='function'?
livingMonsterDef(...RENTAL_MOUNTS[rental.kind][1]):null);if(!d)return;
const tx=hero.x+hero.dir*82,ty=hero.y+22;
if(!mountPos||mountPos.scene!==scene||dist(mountPos.x,mountPos.y,tx,ty)>460)mountPos={x:tx,y:ty,phase:0,dir:hero.dir||1,moving:false,scene}; /* v684 mount never trails in from another map */
const dx=tx-mountPos.x,dy=ty-mountPos.y,dd=Math.hypot(dx,dy);
if(dd>8){const step=Math.min(dd,Math.max(120,hero.speed*1.2)*(typeof frameDt!=='undefined'?frameDt:.016)); /* v521 mount keeps up at low FPS */mountPos.x+=dx/dd*step;mountPos.y+=dy/dd*step;mountPos.phase+=step/110;mountPos.dir=dx>=0?1:-1;mountPos.moving=true}else mountPos.moving=false;
const _mountBody1891=typeof drawMonsterFull==='function'&&drawMonsterFull(d,mountPos.x,mountPos.y,104,mountPos.dir,mountPos.phase,mountPos.moving?'roam':'idle',0);
if(_mountBody1891&&typeof label==='function')label( /* v1891 flat mount deleted atlas: no ghost label */mountPos.x,mountPos.y-112,rented?RENTAL_MOUNTS[rental.kind][0]+' کرایه‌ای':v[1],'#ffe9a8',17,true)}
const _drawCompanion340=drawCompanion;
drawCompanion=function(){_drawCompanion340();drawMount()};
window.__mountMap340={visiblePaintedBody:true,rentalVisible:true};
window.__rentalMount342={namedPaintedRentals:Object.keys(RENTAL_MOUNTS),rentalTimerSeparate:true};
function mountState(){if(!S.mounts||typeof S.mounts!=='object'||Array.isArray(S.mounts))S.mounts={};
const owned={};if(S.mounts.owned&&typeof S.mounts.owned==='object')
for(const k of Object.keys(MOUNTS))if(S.mounts.owned[k])owned[k]=isFinite(S.mounts.owned[k])?Math.min(Date.now(),Math.max(1,Math.floor(S.mounts.owned[k]))):1;
S.mounts.owned=owned;
if(!S.mounts.equipped||!MOUNTS[S.mounts.equipped]||!owned[S.mounts.equipped])S.mounts.equipped=null;
return S.mounts}
window.__mountStoryCaps376={mounts:Object.keys(MOUNTS),equippedOwnedOnly:true,storyChapters:10};
function mountSpeedFactor(){const m=mountState();
return m.equipped&&MOUNTS[m.equipped]?MOUNTS[m.equipped][3]:1}
function storyState(){if(!S.story||typeof S.story!=='object'||Array.isArray(S.story))S.story={};
const choices={};if(S.story.choices&&typeof S.story.choices==='object')
for(let i=0;i<STORY.length;i++)if(S.story.choices[i]===0||S.story.choices[i]===1)choices[i]=S.story.choices[i];
S.story.choices=choices;return S.story}
const mailErr=e=>/session token missing|jwt|unauthorized/i.test(String(e&&e.message||e))?(window.__relogin1261&&window.__relogin1261(),'نشستت تمام شده؛ با همان ایمیل دوباره وارد شو تا نامه باز شود. قهرمانت دست‌نخورده می‌ماند.'):/v222|v358|schema cache|Could not find/.test(String(e&&e.message||e))?
'صندوق پستی موقتاً در دسترس نیست؛ کمی بعد دوباره تلاش کن.':String(e&&e.message||e).slice(0,120);
window.__namedMail358={namedAttachment:true,escrow:true,soulShardBound:true};
function mailNamedOptions(){const rows=Object.entries((S.loot&&S.loot.named)||{}).filter(([,q])=>q>0);window.__mailNamedKeys=rows.map(([n])=>n);return '<option value="-1">بدون غنیمت نام‌دار</option>'+rows.map(([n,q],i)=>'<option value="'+i+'">🎁 '+escHtml(n)+' — داری: '+fa(q)+'</option>').join('')} /* v358 named loot mail attachment, index avoids Persian name in option value */
let mailContext1248='mail';
async function showMailMountStory(context){ /* v1248 one system per NPC: mail Ren, mount Mira, story Sena */
if(['mail','mount','story'].includes(context))mailContext1248=context;
const ctx=mailContext1248,m=mountState(),st=storyState();
let h='';
if(ctx==='mail'){
 h='<h2>🕊️ پیک خاکستر — نامه پیش رن</h2><div class="sub">سکه و غنیمت همراه نامه نزد پیک امانت است.</div>'+
 '<h3>✉️ صندوق پستی</h3><div id="mailRows"><div class="item">⏳ در حال خواندن نامه‌ها…</div></div>'+
 '<div class="row"><input id="mailHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان گیرنده">'+
 '<input id="mailCoins" class="tin" type="number" min="0" value="0" aria-label="سکه همراه نامه"></div>'+
 ['<div class="row"><input id="mailText" class="tin" maxlength="240" placeholder="متن نامه"></div>',
 '<div class="row"><select id="mailNamed" class="tin" aria-label="غنیمت نام‌دار همراه نامه">'+mailNamedOptions()+'</select>',
 '<input id="mailNamedQty" class="tin" type="number" min="1" max="99" value="1" aria-label="تعداد غنیمت نام‌دار">',
 '<button class="btn gold fx" onclick="sendMail()">🕊️ فرستادن با پیک</button></div>'].join('');
}else if(ctx==='mount'){
 h='<h2>🐴 مرکب‌های روحی پیش میرا</h2>';
 Object.entries(MOUNTS).forEach(([k,v])=>{const owned=m.owned[k],eq=m.equipped===k;
 h+=IT+mountSprite(k)+'<b>'+v[1]+'</b> — '+v[4]+(eq?'<br>✅ سوار همین مرکبی.':
 owned?'<div class="row"><button class="btn gold" onclick="equipMount(\''+k+'\')">سوار شدن</button></div>':
 '<div class="row"><button class="btn gold" onclick="buyMount(\''+k+'\')">پیمان روحی 🪙 '+fa(v[2])+'</button></div>')+'</div>'});
 if(m.equipped)h+='<div class="row"><button class="btn" onclick="equipMount(null)">پیاده شدن</button></div>';
}else{
 const done=Object.keys(st.choices).length,next=STORY.findIndex((ch,i)=>st.choices[i]===undefined);
 h='<h2>👑 روایت تاج خاکستر پیش سنا</h2><div class="sub">فصل‌های کامل‌شده: '+fa(done)+' از ۱۰ — انتخاب هر فصل همیشگی است.</div>';
 if(next<0)h+=IT+'🏆 هر ۱۰ فصل روایت کامل شده است.</div>';
 else{const ch=STORY[next],req=next*10+1,locked=S.lv<req;
  h+=IT+'<b>'+ch[0]+'</b> — سطح '+fa(req)+'+<br>'+ch[1]+
  (locked?'<br>🔒 سطح '+fa(req)+' لازم است.':
  '<div class="row"><button class="btn" onclick="storyChoose('+next+',0)">'+ch[2]+'</button>'+
  '<button class="btn gold" onclick="storyChoose('+next+',1)">'+ch[3]+'</button></div>')+'</div>'}
}
openPanel(h+closeBtn,'mail');if(ctx==='mail')loadMail()}
async function loadMail(){const el=document.getElementById('mailRows');if(!el)return;const tok486=panelToken486('mail'); /* v493 mail reply identity */
if(!currentUser){el.innerHTML='<div class="item">برای صندوق پستی باید آنلاین و وارد حساب باشی.</div>';return} /* v1253 direct REST */
try{const{data,error}=await window.readRetry1250(()=>window.backendRpc1253('etranom_v222_mail_list'));
if(error)throw error;const rows=Array.isArray(data)?data.slice(0,100):[];
if(!accountCurrent502(tok486.user))return;window.__mailIds=rows.map(r=>r&&r.id);window.__mailRows=rows;window.__mailCache1250={uid:currentUser.id,at:Date.now(),rows}; /* v384/v505 claim by index; stale mail rows dropped */
const capC=v=>Math.max(0,Math.min(999999999,Math.floor(v)||0));
if(!panelCurrent486(tok486)||!el.isConnected)return;el.innerHTML=rows.length?rows.map((r,i)=>IT+'✉️ از <b>'+escHtml(r.sender_name)+
'</b> — '+escHtml(r.body)+(r.coins?'<br>🪙 همراه نامه: '+fa(capC(r.coins)):'')+(r.item_key?'<br>🎁 همراه نامه: '+escHtml(String(r.item_key).replace(/^named:/,'').slice(0,80))+' × '+fa(Math.max(1,Math.min(99,Math.floor(r.item_qty)||1))):'')+
(r.claimed?'<br>✅ گرفته شده.':'<div class="row"><button class="btn gold" onclick="claimMailIdx('+i+')">گرفتن نامه</button></div>')+'</div>').join(''):
'<div class="item">نامه‌ای نداری.</div>'}
catch(e){const c1250=window.__mailCache1250;if(panelCurrent486(tok486)&&el.isConnected&&c1250&&c1250.uid===currentUser.id&&c1250.rows.length){window.__mailIds=c1250.rows.map(r=>r&&r.id);window.__mailRows=c1250.rows;el.innerHTML='<div class="sub">آخرین نامه‌های خوانده‌شده؛ اتصال صندوق موقتاً کند است.</div>'+c1250.rows.map((r,i)=>IT+'✉️ از <b>'+escHtml(r.sender_name)+'</b> — '+escHtml(r.body)+(r.claimed?'<br>✅ گرفته شده.':'<div class="row"><button class="btn gold" onclick="claimMailIdx('+i+')">گرفتن نامه</button></div>')+'</div>').join('')}else if(panelCurrent486(tok486)&&el.isConnected)el.innerHTML='<div class="item">🕊️ '+escHtml(mailErr(e))+'</div>'}}
async function sendMail(){const tok486=panelToken486('mail');const hero= /* v493 mail send identity */($('mailHero')||{}).value.trim(),
body=($('mailText')||{}).value.trim(),
coins=Math.max(0,Math.min(999999999,parseInt(($('mailCoins')||{}).value,10)||0)),
namedIdx=parseInt(($('mailNamed')||{}).value,10),
namedName=namedIdx>=0?(window.__mailNamedKeys||[])[namedIdx]:null,
namedQty=namedName?Math.max(1,Math.min(99,parseInt(($('mailNamedQty')||{}).value,10)||1)):0;
if(hero.length<2||hero.length>20||!body||body.length>240)return toast('نام گیرنده و متن نامه را درست بنویس.');
if(typeof profileName!=='undefined'&&hero===profileName)return toast('به خودت نامه نمی‌فرستی؛ سکه و غنیمت نزد پیک گیر نمی‌کند.'); /* v446 no self-mail escrow loop */
if(coins>S.coins)return toast('سکه همراه نامه از سکه‌هایت بیشتر است.'); /* v404 mail guards */
if(namedName&&(((S.loot&&S.loot.named&&S.loot.named[namedName])||0)<namedQty))
return toast('🎁 از «'+namedName+'» این‌قدر در کوله نداری.');
try{const{data,error}=await window.backendRpc1253('etranom_mail_send_v358',
{p_hero_name:hero,p_body:body,p_coins:coins,
p_item:namedName?'named:'+namedName:null,p_qty:namedQty});if(error)throw error;if(!accountCurrent502(tok486.user))return; /* v505 stale mail-send state dropped */
if(data&&data.state&&typeof mktApply==='function')mktApply({state:data.state});
else if(data&&isFinite(data.coins))S.coins=Math.max(0,Math.min(999999999,Math.floor(data.coins)));hud();save();
toast('🕊️ پیک خاکستر نامه را برد'+(namedName?'؛ 🎁 «'+namedName+'» × '+fa(namedQty)+' نزد پیک امانت شد.':'.'));if(panelCurrent486(tok486))showMailMountStory('mail')}
catch(e){if(accountCurrent502(tok486.user))toast('🕊️ نامه نرفت: '+mailErr(e))}} /* v358/v505 */
function claimMailIdx(i){const id=(window.__mailIds||[])[i];if(id)claimMail(id);else toast('این نامه دیگر در صندوق نیست.')} /* v384/v446 claim feedback */
async function claimMail(id){const tok486=panelToken486('mail');const row= /* v493 mail claim identity */(window.__mailRows||[]).find(r=>r&&r.id===id),rowCoins=row?Math.max(0,Math.min(999999999,Math.floor(row.coins)||0)):0,rowName=row&&row.item_key?String(row.item_key).replace(/^named:/,'').slice(0,80):null,rowQty=rowName?Math.max(1,Math.min(99,Math.floor(row.item_qty)||1)):0;
if(rowCoins>999999999-(S.coins||0))return toast('سکه‌ات جا برای سکه همراه نامه ندارد؛ نامه گرفته نمی‌شود تا هدر نرود.'); /* v446 mail claim waste guard */
if(rowName&&rowQty>999999-(((S.loot&&S.loot.named&&S.loot.named[rowName])||0)))return toast('کوله‌ات جا برای غنیمت همراه نامه ندارد؛ نامه گرفته نمی‌شود تا هدر نرود.');
const coinsBefore=S.coins||0;try{const{data,error}=await
window.backendRpc1253('etranom_mail_claim_v358',{p_mail_id:id});if(error)throw error;if(!accountCurrent502(tok486.user))return; /* v505 stale mail-claim state dropped */
if(data&&data.state&&typeof mktApply==='function')mktApply({state:data.state});
else if(data&&isFinite(data.coins))S.coins=Math.max(0,Math.min(999999999,Math.floor(data.coins)));hud();save();
const coinsGot=Math.max(0,(S.coins||0)-coinsBefore); /* v447 honest mail claim amount */
toast('✉️ نامه گرفته شد'+(coinsGot?'؛ 🪙 +'+fa(coinsGot):'')+(data&&data.item_key?'؛ 🎁 «'+String(data.item_key).replace(/^named:/,'')+'» × '+fa(Math.max(1,Math.min(99,Math.floor(data.item_qty)||1)))+' وارد کوله شد.':'.'));if(panelCurrent486(tok486))showMailMountStory('mail')}
catch(e){if(accountCurrent502(tok486.user))toast('✉️ نامه گرفته نشد: '+mailErr(e))}} /* v358/v505 */
function buyMount(k){const m=mountState(),v=MOUNTS[k];if(!v)return toast('این مرکب وجود ندارد.');if(m.owned[k])return toast('این مرکب همین حالا مال توست؛ سکه هدر نمی‌رود.'); /* v439 mount feedback, no silent no-op */
if(S.coins<v[2])return toast('🪙 سکه‌ات برای پیمان این مرکب کم است.');
S.coins-=v[2];m.owned[k]=Date.now();m.equipped=k;syncMountTimer();
hud();save();toast(v[0]+' '+v[1]+' به روحت بسته شد و سوارش شدی.');
showMailMountStory('mount')}
function equipMount(k){const m=mountState();if(k&&!m.owned[k])return toast('این مرکب را نداری؛ اول پیمانش را ببند.'); /* v439 equip feedback */
m.equipped=k&&m.owned[k]?k:null;
syncMountTimer();hud();save();
toast(m.equipped?MOUNTS[k][0]+' سوار '+MOUNTS[k][1]+' شدی.':'پیاده شدی.');
showMailMountStory('mount')}
function storyChoose(i,choice){if(!Number.isInteger(i)||i<0||i>=STORY.length||(choice!==0&&choice!==1))return toast('این فصل روایت وجود ندارد.');const st=storyState(); /* v404 story guard, v446 invalid feedback */
if(st.choices[i]!==undefined||S.lv<i*10+1)return toast('این فصل آماده انتخاب نیست.');
const sideFull=choice?(S.ashBond||0)>=100000:!!(S.deep&&(S.deep.depth||0)>=1000000);
if(S.lv>=100&&(S.xp||0)>=1000000&&(S.coins||0)>=999999999&&sideFull)return toast('تجربه و سکه و پاداش جانبی کامل‌اند؛ انتخاب همیشگی فصل هدر نمی‌رود.'); /* v446/v535 story choice waste guard uses xp cap */
st.choices[i]=choice;const coins=Math.min(200+i*200,Math.max(0,999999999-(S.coins||0)));S.coins=Math.min(999999999,(S.coins||0)+coins); /* v397/v447 honest story reward */
let sideGot=0;if(choice){sideGot=Math.min(2,Math.max(0,100000-(S.ashBond||0)));S.ashBond=Math.min(100000,(S.ashBond||0)+sideGot)}else{if(!S.deep||typeof S.deep!=='object')S.deep={depth:0};sideGot=Math.min(1,Math.max(0,1000000-(S.deep.depth||0)));S.deep.depth=Math.min(1000000,(S.deep.depth||0)+sideGot)}
const xpGot=gainXp(100+i*50);hud();save(); /* v535 story xp actual even at level 100 until xp cap */
toast('📖 فصل ثبت شد؛ 🪙 +'+fa(coins)+(xpGot?' و ⭐ +'+fa(xpGot):'')+(choice?' و پیوند خاکستر +'+fa(sideGot):' و ژرفا +'+fa(sideGot)));
showMailMountStory('story')}

/* v654 mail panel always opens: mount/story fault falls back to mailbox */
const _showMailMountStory654=showMailMountStory;
showMailMountStory=async function(context){try{await _showMailMountStory654(context)}catch(e){openPanel('<h2>🕊️ پیک خاکستر</h2><div class="sub">صندوق پستی خاکستر؛ نامه و سکه همراه نزد پیک امانت است.</div><h3>✉️ صندوق پستی</h3><div id="mailRows"><div class="item">⏳ در حال خواندن نامه‌ها…</div></div><div class="row"><input id="mailHero" class="tin" maxlength="20" placeholder="نام دقیق قهرمان گیرنده"><input id="mailCoins" class="tin" type="number" min="0" value="0"></div><div class="row"><input id="mailText" class="tin" maxlength="240" placeholder="متن نامه"><button class="btn gold fx" onclick="sendMail()">🕊️ فرستادن با پیک</button></div>'+closeBtn,'mail');loadMail()}};
