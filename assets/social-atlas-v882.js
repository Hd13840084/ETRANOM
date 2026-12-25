/* v882 complete social and companions atlas inside existing Ella inn
social panel. Derived read-only from current social/guild/home/
companion/mount/story/achievement/profession state; actions stay in
existing rows and physical places. No button, state or SQL. */
(function(){
 const q882=(v,min,max)=>Math.max(min,Math.min(max,Math.floor(+v)||0));
 const obj882=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const esc882=v=>escHtml(v==null?'':v);
 function cat882(icon,title,sub,body,open){
  return '<details'+(open?' open':'')+' style="margin:8px 0">'+
   '<summary style="cursor:pointer;font-weight:900;color:#ffe9a8">'+
   icon+' '+title+(sub?' — <span class="sub">'+sub+'</span>':'')+
   '</summary>'+body+'</details>';
 }
 function row882(icon,title,detail){
  return IT+icon+' <b>'+title+'</b>'+(detail?'<br>'+detail:'')+'</div>';
 }
 function friends882(){
  return (Array.isArray(S.friends)?S.friends:[])
   .filter(f=>f&&typeof f==='object').slice(0,50);
 }
 function group882(kind){
  const g=obj882(S[kind]);
  const members=(Array.isArray(g.members)?g.members:[])
   .filter(m=>m&&typeof m==='object').slice(0,kind==='guild'?30:5);
  return {...g,members};
 }
 function companion882(){
  const c=obj882(S.companion);
  const def=typeof COMPANIONS!=='undefined'?COMPANIONS[c.kind]:null;
  if(!def)return null;
  const bond=q882(c.bond,0,300),lv=Math.max(1,q882(c.lv,1,100));
  return {kind:c.kind,def,bond,lv,xp:q882(c.xp,0,5999),
   name:typeof c.name==='string'&&c.name.trim()?
    c.name.trim().slice(0,20):def.name,
   stage:bond>=120?'هم‌روح کامل':bond>=60?'پیوند ژرف':
    bond>=25?'پیوند گرم':'آشنایی تازه',
   power:Math.round(6+lv*1.6+bond*.12)};
 }
 function mounts882(){
  const m=obj882(S.mounts),owned=obj882(m.owned);
  const defs=typeof MOUNTS!=='undefined'?MOUNTS:{};
  return {defs,owned,equipped:defs[m.equipped]&&owned[m.equipped]?
   m.equipped:null};
 }
 function story882(){
  const choices=obj882(obj882(S.story).choices);
  const chapters=typeof STORY!=='undefined'&&Array.isArray(STORY)?STORY:[];
  return {chapters,choices,
   done:chapters.filter((_,i)=>choices[i]===0||choices[i]===1).length};
 }
 function achievements882(){
  const defs=typeof ACHIEVEMENTS!=='undefined'&&Array.isArray(ACHIEVEMENTS)?
   ACHIEVEMENTS:[];
  const claimed=obj882(S.ach),counters=obj882(S.counters);
  const named=new Set();
  for(const [name,qty] of Object.entries(obj882(obj882(S.loot).named)))
   if(qty>0)named.add(name);
  const home=obj882(S.ashHome);
  for(const key of Object.keys(obj882(home.storage)))
   if(key.startsWith('named:'))named.add(key.slice(6));
  for(const name of Object.keys(obj882(home.trophies)))named.add(name);
  const profMax=Math.max(0,...Object.values(obj882(S.prof))
   .map(p=>q882(obj882(p).lv,0,100)));
  const current=id=>id==='first_blood'||id==='hunter100'?
    q882(counters.wins,0,1000000):
   id==='boss10'?q882(counters.bosses,0,1000000):
   id==='lv10'||id==='lv50'||id==='lv100'?q882(S.lv,0,100):
   id==='depth10'?q882(obj882(S.deep).depth,0,1000000):
   id==='bond30'?q882(S.ashBond,0,100000):
   id==='prof5'?profMax:
   id==='quest20'?q882(counters.events,0,1000000):
   named.size;
  return defs.map(a=>({id:a[0],icon:a[1],name:a[2],goal:a[3],
   current:current(a[0]),target:q882(a[5],0,1000000),
   reward:q882(a[6],0,999999999),claimed:!!claimed[a[0]]}));
 }
 function professions882(){
  const defs=typeof PROFESSIONS!=='undefined'?PROFESSIONS:{};
  const state=obj882(S.prof);
  return Object.entries(defs).map(([id,def])=>{
   const p=obj882(state[id]);
   return {id,icon:def[0],name:def[1],desc:def[2],
    lv:Math.max(1,q882(p.lv,1,100)),xp:q882(p.xp,0,9999)};
  });
 }
 function summary882(){
  const friends=friends882(),party=group882('party'),
   guild=group882('guild'),companion=companion882(),
   mounts=mounts882(),story=story882(),ach=achievements882(),
   profs=professions882(),home=obj882(S.ashHome);
  const online=typeof onlineCount==='function'?q882(onlineCount(),0,100000):1;
  return row882('💬','خلاصه اجتماع و همراهان تو',
   'بازیکن آنلاین: '+fa(online)+' — دوست: '+fa(friends.length)+
   ' از ۵۰ — گروه: '+fa(party.members.length)+' از ۵ — انجمن: '+
   (guild.members.length?'«'+esc882(guild.name||'انجمن')+'» با '+
    fa(guild.members.length)+' از ۳۰ نفر':'نداری')+
   '<br>هم‌روح: '+(companion?esc882(companion.name)+'، سطح '+
    fa(companion.lv)+' و پیوند '+fa(companion.bond)+' از ۳۰۰':'نداری')+
   ' — مرکب روحی: '+fa(Object.keys(mounts.owned)
    .filter(k=>mounts.defs[k]).length)+' از ۴'+
   (mounts.equipped?'، سوار «'+esc882(mounts.defs[mounts.equipped][1])+'»':'')+
   '<br>خانه خاکستر: '+(S.ashHome?'سطح '+fa(q882(home.lv,1,10))+
    ' از ۱۰':'نداری')+' — روایت تاج: '+fa(story.done)+' از '+
   fa(story.chapters.length)+' فصل — دستاورد گرفته‌شده: '+
   fa(ach.filter(a=>a.claimed).length)+' از '+fa(ach.length)+
   ' — بالاترین حرفه: سطح '+fa(Math.max(1,...profs.map(p=>p.lv)))+
   '<br>این اطلس فقط راهنماست؛ دعوت و گفت‌وگو در همین مسافرخانه الا و هر کار دیگر در مکان فیزیکی خودش انجام می‌شود و دکمه تازه‌ای ندارد.');
 }
 function people882(){
  const friends=friends882(),party=group882('party'),
   guild=group882('guild');
  const names=members=>members.length?members.map(m=>
   esc882(m.name||'قهرمان خاکستر')).join('، '):'کسی نیست';
  return row882('🤝','دوستان خاکستر',
   fa(friends.length)+' از ۵۰ دوست داری'+(friends.length?': '+
    names(friends):'')+
   '<br>دوست از بازیکن آنلاین همین پنل افزوده می‌شود؛ آنلاین و آفلاین و مکانش در ردیف دوستان دیده می‌شود.')+
   row882('👥','گروه ماجراجویی',
    fa(party.members.length)+' از ۵ نفر'+(party.members.length?': '+
     names(party.members):'')+
    '<br>گروه با دعوت بازیکن آنلاین ساخته می‌شود و رهبر دعوت می‌فرستد؛ عضویت و خروج در ردیف‌های همین پنل است.')+
   row882('🏰','انجمن خاکستر',
    guild.members.length?'«'+esc882(guild.name||'انجمن')+'» — '+
     fa(guild.members.length)+' از ۳۰ نفر: '+names(guild.members):
     'هنوز انجمنی نداری؛ نام انجمن را در همین پنل بساز یا دعوت بپذیر.'+
    '<br>رهبر انجمن دعوت و ارتقای تالار و ساخت سرباز پژواکی را انجام می‌دهد؛ اعضا با مشارکت پیوند روحی می‌سازند.')+
   row882('💬','گفتگوی جهانی و رتبه‌بندی',
    'پیام جهانی حداکثر ۱۶۰ نویسه است و در مسافرخانه الا فرستاده می‌شود.'+
    '<br>رتبه‌بندی ۲۰ قهرمان برتر را با سطح و کلاس نشان می‌دهد؛ حضور آنلاین و مکان بازیکن‌ها روی نقشه و همین پنل دیده می‌شود.');
 }
 function guildHome882(){
  const guild=group882('guild'),hall=obj882(S.guildHall),
   home=obj882(S.ashHome),plot=obj882(S.plot),build=obj882(S.houseBuild);
  const halls=typeof GUILD_HALLS!=='undefined'?GUILD_HALLS:{};
  let html=row882('🏰','تالارهای خاکستر انجمن',
   guild.members.length?'انجمن «'+esc882(guild.name||'انجمن')+'» — خزانه 🪙 '+
    fa(q882(hall.treasuryCoins,0,999999999))+' و ماه‌سرا '+
    fa(q882(hall.treasurySkin,0,999999))+
    '<br>پیوند روحی: '+fa(q882(hall.soulLink,0,1000000))+
    ' — قدرت دفاع: '+fa(q882(hall.power,0,1000000))+
    ' — سرباز پژواکی: '+fa(q882(hall.soldiers,0,1000000))+
    ' از '+fa(5+q882(hall.echo,0,10)*5)+
    '<br>دفاع خاکستر: '+fa(q882(hall.defenseWins,0,1000000))+' برد و '+
    fa(q882(hall.defenseLosses,0,1000000))+' باخت':
    'اول عضو انجمن شو؛ بعد تالارها پیش تورن در انجمن ماجراجویان ساخته می‌شوند.');
  for(const [id,def] of Object.entries(halls))
   html+=row882(def.icon,esc882(def.name),
    'سطح '+fa(q882(hall[id],0,10))+' از ۱۰ — '+esc882(def.desc));
  html+=row882('🏠','خانه خاکستر و انبار روح',
   S.ashHome?'سطح '+fa(q882(home.lv,1,10))+' از ۱۰ — اخگر آتشدان '+
    fa(q882(home.ember,0,1000000))+' — انبار روح '+
    fa(q882(home.used,0,1000000))+' از '+fa(q882(home.capacity,0,1000000))+
    '<br>تالار غنیمت: '+fa(Object.keys(obj882(home.trophies)).length)+
    ' غنیمت متفاوت؛ هرکدام ظرفیت انبار روح +۲. باغ و استراحت روزانه کنار آتشدان است.':
    'خانه خاکستر نداری؛ بنیان و ساخت‌وساز پیش نیما و در زمین بیرون شهر است.')+
   row882('🏡','قطعه و خانه بیرون شهر',
    S.plot?'ناحیه '+fa(q882(plot.district,1,10))+'، قطعه '+
     (typeof plotFa959==='function'?plotFa959(plot.district,plot.plot):fa(q882(plot.plot,1,100)))+' از ۱۰ — نوع خانه '+fa(q882(plot.type,0,20))+
     (S.houseBuild?'<br>ساخت مرحله '+fa(q882(build.stage,0,5))+
      ' از ۵'+(build.complete?' و کامل است.':' و هنوز کامل نیست.'):
      '<br>ساخت خانه هنوز شروع نشده است.'):
     'قطعه‌ای نداری؛ بیرون شهر ۱۰ ناحیه و هر ناحیه ۱۰ زمین فعال دارد.');
  return html;
 }
 function companionMounts882(){
  const owned=companion882(),defs=typeof COMPANIONS!=='undefined'?
   COMPANIONS:{};
  let html='';
  for(const [id,def] of Object.entries(defs)){
   const mine=owned&&owned.kind===id;
   html+=row882(def.icon,esc882(mine?owned.name:def.name),
    esc882(def.role)+' — پیمان روحی 🪙 '+fa(q882(def.cost,0,999999999))+
    (mine?'<br>✅ هم‌روح توست — گونه: '+esc882(def.name)+
     ' — سطح '+fa(owned.lv)+' — تجربه '+fa(owned.xp)+
     ' — پیوند '+fa(owned.bond)+' از ۳۰۰ ('+owned.stage+
     ') — قدرت عمل '+fa(owned.power):
     '<br>پیمان و خوراندن و نام‌گذاری پیش میرا در اصطبل شهر است.'));
  }
  html+=row882('🦊','قانون هم‌روح',
   'فقط یک هم‌روح داری؛ دنبالت راه می‌رود و هر ۳ دور نبرد خودش عمل می‌کند.'+
   '<br>خوراک ماه‌سرا پیوند +۳، ماده منطقه +۲ و غنیمت نام‌دار +۳ می‌دهد؛ در پیوند ۳۰۰ خوراک هدر نمی‌رود.');
  const mounts=mounts882();
  for(const [id,def] of Object.entries(mounts.defs))
   html+=row882(def[0],esc882(def[1]),
    esc882(def[4])+' — پیمان روحی 🪙 '+fa(q882(def[2],0,999999999))+
    (mounts.equipped===id?'<br>✅ سوار همین مرکبی.':
     mounts.owned[id]?'<br>داری؛ سوار شدن پیش میرا در اصطبل است.':
     '<br>نداری؛ پیمان روحی پیش میرا در اصطبل است.'));
  const rental=obj882(S.mountRental),
   rentalDefs=typeof RENTAL_MOUNTS!=='undefined'?RENTAL_MOUNTS:{},
   remain=rentalDefs[rental.kind]&&rental.until>Date.now()?
    Math.ceil((rental.until-Date.now())/60000):0;
  html+=row882('🐴','مرکب کرایه‌ای',
   remain?'«'+esc882(rentalDefs[rental.kind][0])+'» فعال است و حدود '+
    fa(remain)+' دقیقه مانده است.':
    'کرایه فعالی نداری؛ اسب اصطبل میرا، اسب جنگل مزرعه و گاری گوزن خارپوش هرکدام پیکر و زمان جدا دارند.'+
   '<br>کرایه دوباره زمان را تا سقف ۱۰ دقیقه جلو می‌برد و مرکب روحی سوارشده را کوتاه نمی‌کند.');
  return html;
 }
 function storyAchProf882(){
  const story=story882(),ach=achievements882(),profs=professions882();
  let html=row882('📖','روایت تاج خاکستر',
   fa(story.done)+' از '+fa(story.chapters.length)+
   ' فصل انتخاب شده است؛ انتخاب هر فصل برای همیشه روی قهرمان می‌ماند و پیش سنا در معبد آتش خوانده می‌شود.');
  story.chapters.forEach((chapter,i)=>{
   const choice=story.choices[i];
   html+=row882(choice===0||choice===1?'✅':'🔒',esc882(chapter[0]),
    esc882(chapter[1])+(choice===0||choice===1?
     '<br>انتخاب تو: «'+esc882(chapter[choice+2])+'»':
     '<br>هنوز انتخاب نکرده‌ای؛ دو راه: «'+esc882(chapter[2])+
     '» یا «'+esc882(chapter[3])+'»'));
  });
  html+=row882('🏆','دستاوردهای خاکستر',
   fa(ach.filter(a=>a.claimed).length)+' از '+fa(ach.length)+
   ' پاداش گرفته شده؛ آماده‌ها پیش تورن در انجمن ماجراجویان گرفته می‌شوند.');
  for(const a of ach)
   html+=row882(a.icon,esc882(a.name),
    esc882(a.goal)+' — '+fa(a.current)+'/'+
    fa(a.target)+' — پاداش 🪙 '+fa(a.reward)+
    (a.claimed?'<br>✅ پاداش گرفته شده.':
     a.current>=a.target?'<br>🎁 آماده گرفتن پیش تورن است.':
     '<br>🔒 هنوز کامل نشده.'));
  html+=row882('🛠️','حرفه‌های خاکستر',
   'توان حرفه: ⚡ '+fa(q882(S.profVigor,0,100))+
   '/۱۰۰ — هر کار ۲۰ توان می‌خواهد و توان با گذر زمان برمی‌گردد.'+
   '<br>هر سطح حرفه پیوند خاکستر +۲ و ژرفا +۱ می‌دهد؛ کار حرفه پیش تورن است.');
  for(const p of profs)
   html+=row882(p.icon,esc882(p.name),
    'سطح '+fa(p.lv)+' — تجربه '+fa(p.xp)+'/'+fa(p.lv*100)+
    ' — '+esc882(p.desc));
  return html;
 }
 function places882(){
  return row882('🍺','الا — مسافرخانه شهر خاکستر',
   'اجتماع، گفتگوی جهانی، دوست، گروه، انجمن و رتبه‌بندی همین‌جاست.')+
   row882('🏰','تورن — انجمن ماجراجویان',
    'تالارهای انجمن، تاج دستاورد و حرفه‌های خاکستر پیش تورن است.')+
   row882('🐴','میرا — اصطبل شهر خاکستر',
    'هم‌روح و مرکب روحی و کرایه پیش میراست؛ مرکب و هم‌روح روی نقشه دنبالت راه می‌روند.')+
   row882('🏠','نیما و زمین بیرون شهر',
    'خانه خاکستر، انبار روح، تالار غنیمت و ساخت خانه پیش نیما و روی قطعه خودت است.')+
   row882('🕊️','رن — بازار و پیک خاکستر',
    'نامه و سکه و غنیمت نام‌دار نزد پیک رن امانت می‌ماند؛ تکه روح فرستاده نمی‌شود.')+
   row882('👑','سنا — معبد آتش',
    'روایت تاج و باس جهانی پیش سناست؛ انتخاب فصل‌ها از منو جابه‌جا نمی‌شود.')+
   row882('🌀','کای — تالار نبرد',
    'نبرد پژواک و نردبان پژواک پیش کای است؛ امتیاز پژواک تو '+
    fa(q882(S.echoRating,0,10000)||1000)+'، برد '+
    fa(q882(S.echoWins,0,1000000))+' و باخت '+
    fa(q882(S.echoLosses,0,1000000))+'.');
 }
 function atlasHtml882(){
  return '<div data-social-atlas-v882="1">'+
   cat882('💬','اطلس کامل اجتماع و همراهان',
    'دوست، گروه، انجمن، هم‌روح، مرکب و خانه',summary882(),true)+
   cat882('🤝','دوست و گروه و انجمن و گفت‌وگو',
    'سقف‌ها، رهبر، پیام جهانی و رتبه‌بندی',people882(),false)+
   cat882('🏰','تالار انجمن و خانه خاکستر',
    '۴ تالار، خزانه، سرباز، انبار روح و قطعه',guildHome882(),false)+
   cat882('🦊','هم‌روح و مرکب‌ها',
    '۳ هم‌روح، ۴ مرکب روحی و کرایه',companionMounts882(),false)+
   cat882('📖','روایت و دستاورد و حرفه',
    '۱۰ فصل، دستاوردها و ۶ حرفه',storyAchProf882(),false)+
   cat882('🗺️','مکان‌های اجتماع در جهان',
    'الا، تورن، میرا، نیما، رن، سنا و کای',places882(),false)+'</div>';
 }
 const prevShowOnline882=typeof showOnline==='function'?showOnline:null;
 if(false)showOnline=function /* v1247 atlas/ledger duplicate removed */(...args){
  const result=prevShowOnline882.apply(this,args);
  const pn=$('panel');
  if(pn&&pn.innerHTML.includes('اجتماع و گفتگوی جهانی')&&
     !pn.innerHTML.includes('data-social-atlas-v882')){
   const marker='<h3>🏰 انجمن من';
   pn.innerHTML=pn.innerHTML.includes(marker)?
    pn.innerHTML.replace(marker,atlasHtml882()+marker):
    pn.innerHTML.replace('<div class="row closeRow">',
     atlasHtml882()+'<div class="row closeRow">');
  }
  return result;
 };
 window.__socialAtlas882={
  categories:['summary','people','guild-home','companion-mounts',
   'story-achievements-professions','places'],
  friendCap:50,partyCap:5,guildCap:30,chatChars:160,leaderboard:20,
  guildHalls:4,companions:3,mounts:4,rentals:3,storyChapters:10,
  professions:6,viewingChangesNothing:true,physicalInn:true,
  extraButton:false,newSql:false,richCityV291Applied:false};
})();
