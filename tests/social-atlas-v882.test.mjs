import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/social-atlas-v882.js','utf8');
assert(html.includes('social-atlas-v882')&&html.includes('FPS — • v887'));
assert(html.includes('assets/social-atlas-v882.js?v=882'));
let panel='';
const panelObj={get innerHTML(){return panel},set innerHTML(v){panel=v}};
const sandbox={console,IT:'<div class="item">',
 COMPANIONS:{
  ember:{icon:'🦊',name:'روباه اخگر',role:'آسیب آتشین هر ۳ دور',cost:300},
  owl:{icon:'🦉',name:'جغد خاکستر',role:'درمان و مانا هر ۳ دور',cost:300},
  wisp:{icon:'🔮',name:'روح سنگی',role:'سپر خاکستر هر ۳ دور',cost:300}},
 MOUNTS:{
  ash_horse:['🐴','اسب خاکستر',1000,1.25,'سرعت +۲۵٪'],
  ember_wolf:['🐺','گرگ اخگر',5000,1.4,'سرعت +۴۰٪'],
  sky_ray:['🪽','سفره‌ماهی آسمان',20000,1.6,'سرعت +۶۰٪'],
  crown_drake:['🐉','اژدهای تاج خاکستر',100000,1.85,'سرعت +۸۵٪']},
 RENTAL_MOUNTS:{stable:['اسب اصطبل میرا'],farm:['اسب جنگل مزرعه'],
  cart:['گاری گوزن خارپوش']},
 GUILD_HALLS:{
  flame:{icon:'🔥',name:'تالار شعله',desc:'هر سطح حمله +۱'},
  stone:{icon:'🪨',name:'تالار سنگ',desc:'هر سطح دفاع +۱'},
  echo:{icon:'🌀',name:'تالار پژواک',desc:'ظرفیت سرباز +۵'},
  soul:{icon:'💎',name:'تالار روح',desc:'قدرت دفاع +۱۰'}},
 STORY:Array.from({length:10},(_,i)=>['فصل '+(i+1),'روایت '+(i+1),
  'راه نخست '+(i+1),'راه دوم '+(i+1)]),
 ACHIEVEMENTS:[
  ['first_blood','⚔️','نخستین خاکستر','۱ پیروزی',null,1,100],
  ['hunter100','🐺','شکارچی خاکستر','۱۰۰ پیروزی',null,100,1000],
  ['named5','🎁','گردآورنده غنیمت','۵ غنیمت متفاوت',null,5,800]],
 PROFESSIONS:{
  herb:['🌿','گیاه‌شناس خاکستر','معجون می‌سازد'],
  mine:['⛏️','معدن‌کار خاکستر','ماده می‌آورد'],
  hunt:['🏹','شکاربان خاکستر','پوست می‌آورد'],
  fish:['🎣','ماهیگیر خاکستر','جان و مانا برمی‌گرداند'],
  smith:['🔨','آهنگر خاکستر','لبه سلاح را تیز می‌کند'],
  scribe:['📜','کاتب پژواک','تجربه و پیوند می‌دهد']},
 S:{lv:12,ashBond:14,echoRating:1120,echoWins:8,echoLosses:2,
  friends:[{id:'friend-1',name:'آرش'}],
  party:{leaderId:'me-12345',members:[
   {id:'me-12345',name:'ارون'},{id:'friend-1',name:'آرش'}]},
  guild:{name:'فنریر خاکستر',leaderId:'me-12345',members:[
   {id:'me-12345',name:'ارون'},{id:'friend-1',name:'آرش'}]},
  guildHall:{flame:2,stone:1,echo:1,soul:0,treasuryCoins:700,
   treasurySkin:9,soulLink:45,power:30,soldiers:6,
   defenseWins:2,defenseLosses:1},
  ashHome:{lv:3,ember:80,used:12,capacity:40,
   storage:{'named:غنیمت دوم':1},trophies:{'غنیمت سوم':1}},
  plot:{district:2,plot:17,type:4},
  houseBuild:{district:2,plot:17,type:4,stage:2,complete:false},
  companion:{kind:'ember',bond:65,lv:7,xp:120,name:'اخگرک'},
  mounts:{owned:{ash_horse:1,ember_wolf:1},equipped:'ember_wolf'},
  mountRental:{kind:'stable',until:Date.now()+5*60000},
  story:{choices:{0:1,1:0}},
  counters:{wins:120,bosses:3,events:9},
  loot:{named:{'غنیمت نخست':2}},
  ach:{first_blood:123},prof:{herb:{lv:5,xp:40},mine:{lv:2,xp:10}},
  profVigor:80,deep:{depth:4}},
 onlineCount:()=>3,fa:n=>String(n),escHtml:s=>String(s),
 showOnline:()=>{panel='<h2>💬 اجتماع و گفتگوی جهانی</h2>'+
  '<h3>🏰 انجمن من</h3><div class="row closeRow"></div>'},
 $:id=>id==='panel'?panelObj:null};
sandbox.window=sandbox;vm.createContext(sandbox);
const before=JSON.stringify(sandbox.S);
vm.runInContext(mod,sandbox);
sandbox.showOnline();
for(const text of ['اطلس کامل اجتماع و همراهان','بازیکن آنلاین: 3',
 'دوست: 1 از ۵۰','گروه: 2 از ۵','فنریر خاکستر',
 'هم‌روح: اخگرک، سطح 7 و پیوند 65 از ۳۰۰',
 'مرکب روحی: 2 از ۴','سوار «گرگ اخگر»','خانه خاکستر: سطح 3 از ۱۰',
 'روایت تاج: 2 از 10 فصل','دستاورد گرفته‌شده: 1 از 3',
 'بالاترین حرفه: سطح 5','دکمه تازه‌ای ندارد',
 'دوست و گروه و انجمن و گفت‌وگو','پیام جهانی حداکثر ۱۶۰ نویسه',
 'رتبه‌بندی ۲۰ قهرمان برتر','تالار انجمن و خانه خاکستر',
 'خزانه 🪙 700','سرباز پژواکی: 6 از 10','تالار شعله',
 'انبار روح 12 از 40','ناحیه 2، قطعه 17','ساخت مرحله 2 از ۵',
 'هم‌روح و مرکب‌ها','جغد خاکستر','روح سنگی','پیوند ژرف',
 'قدرت عمل 25','اسب خاکستر','اژدهای تاج خاکستر',
 'اسب اصطبل میرا','حدود 5 دقیقه','روایت و دستاورد و حرفه',
 'انتخاب تو: «راه دوم 1»','شکارچی خاکستر','120/100',
 'آماده گرفتن پیش تورن','گردآورنده غنیمت','3/5',
 'گیاه‌شناس خاکستر','کاتب پژواک','توان حرفه: ⚡ 80/۱۰۰',
 'مکان‌های اجتماع در جهان','الا — مسافرخانه','تورن — انجمن',
 'میرا — اصطبل','نیما و زمین بیرون شهر','رن — بازار و پیک',
 'سنا — معبد آتش','کای — تالار نبرد'])
 assert(panel.includes(text),'social atlas missing: '+text);
assert.equal((panel.match(/data-social-atlas-v882/g)||[]).length,1);
sandbox.showOnline();
assert.equal((panel.match(/data-social-atlas-v882/g)||[]).length,1);
assert.equal(JSON.stringify(sandbox.S),before,
 'viewing social atlas changed state');
assert.equal(sandbox.__socialAtlas882.categories.length,6);
assert.equal(sandbox.__socialAtlas882.friendCap,50);
assert.equal(sandbox.__socialAtlas882.partyCap,5);
assert.equal(sandbox.__socialAtlas882.guildCap,30);
assert.equal(sandbox.__socialAtlas882.companions,3);
assert.equal(sandbox.__socialAtlas882.mounts,4);
assert.equal(sandbox.__socialAtlas882.storyChapters,10);
assert.equal(sandbox.__socialAtlas882.professions,6);
assert.equal(sandbox.__socialAtlas882.viewingChangesNothing,true);
assert.equal(sandbox.__socialAtlas882.extraButton,false);
assert.equal(sandbox.__socialAtlas882.newSql,false);
console.log('social-atlas-v882 ok: complete Ella inn atlas, people/guild/home/companion/mount/story/places, no extra button');
